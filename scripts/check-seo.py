"""Check the actual production response, including public/private crawl policy.

Run against a built Worker, not the dev preview (which intentionally says noindex).
Usage: python3 scripts/check-seo.py --base-url http://localhost:3004
"""
import argparse
import json
import re
import urllib.request
import xml.etree.ElementTree as ET
from html.parser import HTMLParser

parser = argparse.ArgumentParser()
parser.add_argument('--base-url', required=True)
parser.add_argument('--canonical', default='https://twitchcafepj.com')
args = parser.parse_args()
base = args.base_url.rstrip('/')
canonical = args.canonical.rstrip('/')
public_paths = ['/', '/menu', '/story', '/gather', '/visit', '/work-from-cafe-pj']


def fetch(path, method='GET', headers=None):
    request = urllib.request.Request(base + path, method=method, headers=headers or {})
    with urllib.request.urlopen(request, timeout=30) as response:
        return response.read(), response.headers


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.meta = {}
        self.canonicals = []
        self.title = ''
        self.in_title = False
        self.h1_count = 0
        self.in_json = False
        self.json_text = ''
        self.structured = []
        self.in_main = False
        self.main_text = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'meta':
            key = attrs.get('name', attrs.get('property', ''))
            assert key not in self.meta or key == '', f'Duplicate metadata: {key}'
            self.meta[key] = attrs.get('content', '')
        if tag == 'link' and attrs.get('rel') == 'canonical':
            self.canonicals.append(attrs['href'])
        if tag == 'title':
            self.in_title = True
        if tag == 'h1':
            self.h1_count += 1
        if tag == 'main':
            self.in_main = True
        if tag == 'script' and attrs.get('type') == 'application/ld+json':
            self.in_json, self.json_text = True, ''

    def handle_endtag(self, tag):
        if tag == 'title':
            self.in_title = False
        if tag == 'main':
            self.in_main = False
        if tag == 'script' and self.in_json:
            self.structured.append(json.loads(self.json_text))
            self.in_json = False

    def handle_data(self, data):
        if self.in_title:
            self.title += data
        if self.in_json:
            self.json_text += data
        if self.in_main and not self.in_json:
            self.main_text.append(data)


titles = set()
for path in public_paths + ['/menu?category=espresso']:
    body, _ = fetch(path)
    page = Page()
    page.feed(body.decode('utf-8'))
    url = canonical + path.split('?')[0]
    assert page.canonicals == [url], (path, page.canonicals)
    assert 'noindex' not in page.meta['robots'], f'{path} is incorrectly noindex'
    assert 1 <= len(page.title) <= 60, (path, page.title)
    assert 80 <= len(page.meta['description']) <= 125, path
    assert page.h1_count == 1, (path, page.h1_count)
    assert page.meta['og:title'] == page.title, path
    assert page.meta['og:description'] == page.meta['description'], path
    assert page.meta['og:url'] == url, path
    assert page.meta['og:image'] == canonical + '/og/twitch-cafe.jpg?v=2', path
    assert page.meta['og:image:alt'], path
    assert page.meta['og:locale'] == 'en_MY', path
    assert page.meta['twitter:card'] == 'summary_large_image', path
    assert page.meta['twitter:image'] == page.meta['og:image'], path
    assert any(item.get('name') == 'Twitch Cafe PJ' for item in page.structured), path
    if path == '/work-from-cafe-pj':
        faqs = [item for item in page.structured if item.get('@type') == 'FAQPage']
        assert len(faqs) == 1 and len(faqs[0]['mainEntity']) == 5, faqs
        visible = ' '.join(page.main_text)
        for item in faqs[0]['mainEntity']:
            assert item['name'] in visible, item['name']
            assert item['acceptedAnswer']['text'] in visible, item['name']
    if '?' not in path:
        assert page.title not in titles, f'Duplicate page title: {page.title}'
        titles.add(page.title)
    print(f'{path}: unique metadata, canonical, indexable, sharing card and JSON-LD OK')

for path in ['/account', '/login', '/signup', '/forgot-password', '/reset-password']:
    page = Page()
    body, _ = fetch(path)
    page.feed(body.decode('utf-8'))
    assert 'noindex' in page.meta['robots'], f'{path} must remain noindex'
print('Account and password pages remain noindex.')

body, headers = fetch('/og/twitch-cafe.jpg?v=2')
assert headers['content-type'].startswith('image/jpeg') and body.startswith(b'\xff\xd8')
head_body, head_headers = fetch('/og/twitch-cafe.jpg', method='HEAD')
assert not head_body and int(head_headers['content-length']) == len(body)
logo, logo_headers = fetch('/assets/twitch-cafe-logo.svg')
assert logo_headers['content-type'].startswith('image/svg+xml')
assert ET.fromstring(logo).attrib['viewBox'] == '0 0 512 512'
print('Social JPEG GET/HEAD and square business logo OK.')

body, _ = fetch('/sitemap.xml')
tree = ET.fromstring(body)
urls = [node.text for node in tree.findall('{*}url/{*}loc')]
assert set(urls) == {canonical + path for path in public_paths}, urls
assert len(urls) == len(public_paths)
robots = fetch('/robots.txt')[0].decode('utf-8')
assert f'Sitemap: {canonical}/sitemap.xml' in robots
assert not re.search(r'^Disallow:\s*/\s*$', robots, flags=re.MULTILINE)
assert 'Disallow: /account' in robots and 'Disallow: /api/' in robots
llms = fetch('/llms.txt')[0].decode('utf-8')
assert '## Pages' in llms and 'The Hub Coffee Roasters' in llms
for path in public_paths:
    assert f']({canonical}{path})' in llms, path
for path in ['/account', '/login', '/signup', '/atelier', '/nocturne']:
    assert f']({canonical}{path})' not in llms, path
print('Sitemap lists exactly six public pages; robots.txt and llms.txt agree.')
