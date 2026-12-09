"""Verify the deployed sitemap, redirects, titles and canonical URLs."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.request import urlopen
from xml.etree import ElementTree as ET
import re
import sys

base = 'https://www.theengagecraft.com/'
def fetch(url):
    with urlopen(url, timeout=15) as response:
        if response.geturl() != url or response.status != 200:
            raise ValueError(f'{response.status} at {response.geturl()}')
        return response.read().decode('utf-8')

def locations(xml):
    return {n.text for n in ET.fromstring(xml).findall('.//{*}loc')}

def check(url):
    try:
        page = fetch(url)
        local = Path((url[len(base):] or 'index')+'.html').read_text()
        title = re.search(r'<title>.*?</title>',local)[0]
        if title not in page or f'rel="canonical" href="{url}"' not in page:
            raise ValueError('Title or canonical differs from local version')
        print('OK',url)
        return True
    except Exception as exc:
        print('CHECK',url,exc)
        return False

expected = locations(Path('sitemap.xml').read_text())
try:
    live = locations(fetch(base+'sitemap.xml'))
    if expected != live:
        print('Missing from live sitemap',sorted(expected-live))
        print('Unexpected URLs',sorted(live-expected))
    robots_ok = base+'sitemap.xml' in fetch(base+'robots.txt')
    if not robots_ok:
        print('Missing sitemap in robots.txt')
except Exception as exc:
    sys.exit(f'Cannot verify sitemap or robots.txt: {exc}')
with ThreadPoolExecutor(max_workers=3) as pool:
    checks = list(pool.map(check,sorted(expected)))
sys.exit(0 if all(checks) and expected == live and robots_ok else 1)
