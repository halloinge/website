"""Operator-only OCI export/load using balena-preload's pinned filesystem tools.
No Balena login or account configuration is used to construct a template.
"""
import sys, os, json
from contextlib import contextmanager
sys.path.insert(0, '/usr/src/app')
import preload as p

@contextmanager
def engine(driver, mountpoint):
    daemon = p.start_docker_daemon(driver, p.fix_rce_docker(mountpoint))
    try:
        yield
    finally:
        daemon.terminate()
        daemon.wait()

mode, image, archive, tag = sys.argv[1:]
os.environ['DOCKER_TMPDIR'] = '/work/docker-tmp'
os.makedirs('/work/docker-tmp', exist_ok=True)
p.IMAGE = image
p.init()
initial_files = set(os.listdir(os.path.dirname(image)))
if mode == 'export':
    # The input must be a disposable copy of an unbooted verified installer.
    with p.get_partition('flash-rootA').mount_context_manager() as outer:
        inner = p.get_inner_image_path(outer)
        driver = p.get_docker_storage_driver(p.get_rootA_file_contents(inner)['docker_service'])
        with p.get_partition('resin-data', inner).mount_context_manager() as data:
            with open(data + '/apps.json') as f:
                apps = json.load(f)['apps']
            assert len(apps) == 1
            releases = next(iter(apps.values()))['releases']
            assert len(releases) == 1
            services = next(iter(releases.values()))['services']
            assert list(services) == ['next-pwa']
            with engine(driver, data):
                ref = services['next-pwa']['image']
                info = json.loads(str(p.docker('image', 'inspect', ref)))[0]
                assert info['Architecture'] == 'amd64'
                p.docker('tag', ref, tag)
                p.docker('save', '--output', archive, tag)
                with open(archive + '.json', 'w') as f:
                    json.dump({'imageId': info['Id'], 'imageTag': tag}, f)
elif mode == 'seed':
    def seed(_app_data, image=None):
        driver = p.get_docker_storage_driver(p.get_rootA_file_contents(image)['docker_service'])
        with p.get_partition('resin-data', image).mount_context_manager() as data:
            assert not os.path.exists(data + '/apps.json')
            with engine(driver, data):
                p.docker('load', '--input', archive)
                info = json.loads(str(p.docker('image', 'inspect', tag)))[0]
                with open(archive + '.json') as f:
                    assert info['Id'] == json.load(f)['imageId']
            with open(data + '/apps.json', 'w') as f:
                json.dump({'apps': {}, 'pinDevice': False}, f)
    p.start_dockerd_and_wait_for_stdin = seed
    # Room for the application and hardware. Once per software version.
    p.main_preload({'apps': {}, 'pinDevice': False}, 3 * 1024**3, '/splash/balena-logo.png')
    # balena-preload may leave a full-size resize scratch file beside the image.
    # Remove only newly created scratch files after successful seeding.
    for name in set(os.listdir(os.path.dirname(image))) - initial_files:
        candidate = os.path.join(os.path.dirname(image), name)
        if name.startswith('tmp') and os.path.isfile(candidate):
            os.unlink(candidate)
else:
    raise ValueError('Unknown mode')
