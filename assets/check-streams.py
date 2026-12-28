# python3 assets/check-streams.py : tests every station, opens .pls/.m3u playlists,
# puts the address that works first in data.js, and lists the stations that failed.
import os, re, urllib.request
os.chdir(os.path.dirname(os.path.abspath(__file__)))

def probe(url, depth=0):
    try:
        r = urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'MiRADIO'}), timeout=8)
        kind = r.headers.get('Content-Type', '').lower()
        if depth < 2 and (re.search(r'\.(pls|m3u)\b', url) or 'scpls' in kind or 'mpegurl' in kind):
            for found in re.findall(r'^(?:File\d+=)?(https?://\S+)', r.read(20000).decode('utf-8', 'ignore'), re.M):
                good = probe(found, depth + 1)
                if good: return good
            return None
        return url if kind.startswith(('audio/', 'application/ogg')) else None
    except Exception as e:
        return url if 'ICY 200' in str(e) else None  # older SHOUTcast servers

data = open('data.js', encoding='utf-8').read()
head, rest = data.split('const STATIONS = `')
body, tail = rest.split('`', 1)
lines, failed = [], []
for line in body.split('\n'):
    name, urls = line.split('|')
    urls = urls.split()
    good = next(filter(None, map(probe, urls)), None)
    print('OK    ' if good else 'FAILED', name, flush=True)
    if good: urls = [good] + [u for u in urls if u != good]
    else: failed.append(name)
    lines.append(name + '|' + ' '.join(urls))
open('data.js', 'w', encoding='utf-8').write(head + 'const STATIONS = `' + '\n'.join(lines) + '`' + tail)
print('\n%d of %d stations answered.' % (len(lines) - len(failed), len(lines)))
for name in failed: print('  needs a new link:', name)
