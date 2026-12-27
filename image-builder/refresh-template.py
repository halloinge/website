"""Replace a kiosk in an already account-neutral template clone, preserving its OS and hardware."""
import sys, json
sys.path.insert(0, '/usr/src/app')
import preload as p
p.IMAGE = '/work/installer.img'
p.init()
with open('/baseline/manifest.json') as f:
    baseline = json.load(f)
with open('/work/kiosk.tar.gz.json') as f:
    target = json.load(f)
with p.get_partition('flash-boot').mount_context_manager() as boot:
    with open(boot + '/config.json') as f:
        config = json.load(f)
    assert not any(config.get(k) for k in ['applicationId', 'apiKey', 'deviceApiKey', 'uuid', 'deviceId']), 'Template has account data'
with p.get_partition('flash-rootA').mount_context_manager() as outer:
    inner = p.get_inner_image_path(outer)
    config = p.get_json('resin-boot', 'config.json', inner)
    assert not any(config.get(k) for k in ['applicationId', 'apiKey', 'deviceApiKey', 'uuid', 'deviceId']), 'Target has account data'
    driver = p.get_docker_storage_driver(p.get_rootA_file_contents(inner)['docker_service'])
    with p.get_partition('resin-data', inner).mount_context_manager() as data:
        with open(data + '/apps.json') as f:
            state = json.load(f)
        assert state == {'apps': {}, 'pinDevice': False}, 'Template has application state'
        daemon = p.start_docker_daemon(driver, p.fix_rce_docker(data))
        try:
            previous = json.loads(str(p.docker('image', 'inspect', baseline['imageTag'])))[0]
            assert previous['Id'] == baseline['imageId'], 'Previous image mismatch'
            p.docker('image', 'rm', baseline['imageTag'])
            p.docker('load', '--input', '/work/kiosk.tar.gz')
            current = json.loads(str(p.docker('image', 'inspect', target['imageTag'])))[0]
            assert current['Id'] == target['imageId'] and current['Architecture'] == 'amd64', 'New image mismatch'
        finally:
            daemon.terminate()
            daemon.wait()
print('Neutral template kiosk replaced; no account configuration added.')
