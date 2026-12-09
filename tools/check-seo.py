"""Run from the site root with python3 tools/check-seo.py."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit
import json
import re
import subprocess
import xml.etree.ElementTree as ET

base = 'https://www.theengagecraft.com'
urls = [n.text for n in ET.parse('sitemap.xml').findall('.//{*}loc')]
assert len(urls) == len(set(urls))
assert base + '/sitemap.xml' in Path('robots.txt').read_text()
titles, descriptions, links, ids = set(), set(), [], {}

class Page(HTMLParser):
    def __init__(self, source):
        super().__init__()
        self.tags = []
        self.feed(source)

    def handle_starttag(self, tag, attrs):
        self.tags.append((tag,dict(attrs)))

    def select(self, tagname, **attrs):
        return [a for tag,a in self.tags if tag == tagname and
                all(a.get(k)==v for k,v in attrs.items())]

for url in urls:
    assert url.startswith(base+'/')
    slug = url[len(base)+1:] or 'index'
    source = Path(slug+'.html').read_text()
    page = Page(source)
    assert len(page.select('h1')) == 1, slug
    assert [a['href'] for a in page.select('link',rel='canonical')] == [url], slug
    assert [a['content'] for a in page.select('meta',property='og:url')] == [url]
    assert 'noindex' not in page.select('meta',name='robots')[0]['content']
    titles.add(re.findall('<title>(.*?)</title>',source)[0])
    descriptions.add(page.select('meta',name='description')[0]['content'])
    ids[url] = {a['id'] for tag,a in page.tags if 'id' in a}
    for attrs,body in re.findall(r'<script([^>]*)>(.*?)</script>',source,re.S):
        if 'json' in attrs:
            json.loads(body)
        elif body.strip():
            subprocess.run(['node','--check'], input=body,text=True,check=True)
    for tag,a in page.tags:
        path = a.get('href') or a.get('src')
        if not path:
            continue
        dest = urlsplit(urljoin(url,path))
        if dest.hostname!='www.theengagecraft.com':
            continue
        if tag=='a':
            links.append((slug,base+(dest.path or '/'),dest.fragment))
        elif tag=='img' or a.get('rel') in ('stylesheet','icon','apple-touch-icon'):
            assert Path(dest.path.lstrip('/')).is_file(), (slug,path)
    if slug=='roster':
        data=json.loads(re.search(r'id="roster-data">(.*?)</script>',source,re.S)[1])
        assert {a['href'] for a in page.select('a') if 'data-id' in a} == {'/'+c['slug'] for c in data}
        assert all(c['name'] in source.split('<main')[1].split('</main>')[0] for c in data)
assert len(titles)==len(descriptions)==len(urls)
for src,target,fragment in links:
    assert target in ids and (not fragment or fragment in ids[target]), (src,target,fragment)
for slug in ['ai','work','pitch','portfolio','pvt-inc','pvt-sarkar']:
    assert 'noindex' in Path(slug+'.html').read_text() and base+'/'+slug not in urls
print(f'Passed: {len(urls)} public pages, {len(links)} internal links, metadata, local assets, JSON, JS syntax and six noindex pages.')
