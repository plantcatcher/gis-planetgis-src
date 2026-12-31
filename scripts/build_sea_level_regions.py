"""Build optional 1′ regional grids and unclipped 10′ probe strips.

NOAA ETOPO1 Ice Surface, grid registered. Run build_sea_level_dial.py first
to populate the ETOPO10 cache, then python3 scripts/build_sea_level_regions.py.
"""
import json
from pathlib import Path
import urllib.request
import zipfile
import zlib

import numpy as np

DATA = Path(__file__).resolve().parents[1] / 'public/maps/sea-level-dial/data'
CACHE = Path('/tmp/geodata')
URL = ('https://www.ngdc.noaa.gov/mgg/global/relief/ETOPO1/data/'
       'ice_surface/grid_registered/binary/etopo1_ice_g_i2.zip')


def write(name, grid):
    blob = zlib.compress(grid.astype('<i2', copy=False).tobytes(), 9)
    (DATA / (name + '.bin.z')).write_bytes(blob)
    print(name, grid.shape, grid.min(), grid.max(), len(blob))


def main():
    archive = CACHE / 'etopo1.zip'
    CACHE.mkdir(exist_ok=True)
    if not archive.exists():
        urllib.request.urlretrieve(URL, archive.with_suffix('.part'))
        archive.with_suffix('.part').replace(archive)
    with zipfile.ZipFile(archive) as z:
        grid = np.frombuffer(z.read('etopo1_ice_g_i2.bin'), '<i2').reshape(10801, 21601)
    for region in json.loads((DATA / 'regions.json').read_text()):
        rows = slice((90 - region['north']) * 60, (90 - region['south']) * 60 + 1)
        # 180° and −180° are the same sample. Wrap across Beringia only once.
        cols = np.arange((180 + region['west']) * 60, (180 + region['east']) * 60 + 1) % 21600
        write(region['id'], grid[rows, cols])
    raw = np.fromfile(CACHE / 'etopo10_ice.bin', '<i2').reshape(1081, 2161)[36:913]
    display = zlib.decompress((DATA / 'elev.bin.z').read_bytes())
    assert raw.clip(-1200, 3000).tobytes() == display
    for i in range(0, len(raw), 100):
        # Only the saturated cells need supplemental measurements.
        strip = raw[i:i + 100]
        write('probe-' + str(i // 100), np.where((strip <= -1200) | (strip >= 3000), strip, 0))


if __name__ == '__main__':
    main()
