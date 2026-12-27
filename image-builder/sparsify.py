"""Deallocate verified zero blocks in a generated template without changing bytes."""
import sys, os, struct, fcntl, ctypes, hashlib, errno
filename = sys.argv[1]
libc = ctypes.CDLL(None, use_errno=True)
if sys.platform not in ('darwin', 'linux'):
    print('Sparse-file optimization unavailable on this platform')
    sys.exit(0)
reclaimed = 0
with open(filename, 'r+b', buffering=0) as file:
    original = hashlib.sha256()
    while True:
        offset = file.tell()
        block = file.read(8 * 1024**2)
        if not block:
            break
        original.update(block)
        if len(block) % 4096 or block != bytes(len(block)):
            continue
        try:
            if sys.platform == 'darwin':
                fcntl.fcntl(file.fileno(), 99, struct.pack('IIqq', 0, 0, offset, len(block)))
            else:
                result = libc.fallocate(file.fileno(), 3, ctypes.c_longlong(offset), ctypes.c_longlong(len(block)))
                if result:
                    raise OSError(ctypes.get_errno(), 'fallocate')
            reclaimed += len(block)
        except OSError as error:
            if error.errno not in (errno.ENOSYS, errno.EOPNOTSUPP, errno.EINVAL):
                raise
    os.fsync(file.fileno())
    file.seek(0)
    check = hashlib.sha256()
    while True:
        block = file.read(8 * 1024**2)
        if not block:
            break
        check.update(block)
    assert check.digest() == original.digest(), 'Image checksum changed'
print(f'Zero blocks deallocated: {reclaimed} bytes; image checksum unchanged')
