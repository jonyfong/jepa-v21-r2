"""Check the R2 static publication and downloadable handoff for consistency.

This is a publication check, not a model validation.
Run: python tests/check_r2_sync.py
"""
from pathlib import Path
import io
import json
import re
import urllib.parse
import zipfile

DIST = Path(__file__).resolve().parents[1] / 'dist'
OLD = b'jepa-research-350m.workspace-725597.chatgpt.site'
BASE = 'https://jonyfong.github.io/jepa-v21-r2/'
TEXT = {'.html', '.json', '.js', '.md', '.txt', '.csv', '.css', '.py', '.cjs', '.jsonl', '.xml', '.rels'}


def parse(s):
    return json.loads(s)


def check_text(data, name):
    assert OLD not in data, f'old host: {name}'
    text = data.decode('utf-8')
    if name.endswith('.json'):
        parse(text)
    count = 0
    for url in re.findall(re.escape(BASE) + r'''[^\s"'<>，。；）\]\\]*''', text):
        count += 1
        path = urllib.parse.unquote(urllib.parse.urlsplit(url.rstrip('),.;')).path)
        assert path.startswith('/jepa-v21-r2/'), (name, url)
        rel = path.removeprefix('/jepa-v21-r2/').strip('/')
        assert not rel or (DIST / rel).exists(), (name, url)
    return count


def main():
    r2 = parse((DIST / 'R2.json').read_text())
    index = parse((DIST / 'ai-index.json').read_text())
    checks = r2['checks']
    assert index['r2_checks'] == checks
    assert len(checks) == 45 and len({c['id'] for c in checks}) == 45
    assert len({c['parent'] for c in checks}) == 27
    assert all(c['local_status'] == '待验证' for c in checks)
    assert all(c['parent'] in index['items'] and all(ref in index['references'] for ref in c['references']) for c in checks)
    by_id = {c['id']: c for c in checks}
    assert '不能据此证明容量相变' in by_id['A11']['verify']
    assert '等训练词元' in by_id['A12']['approach'] and '等总计算量' in by_id['A12']['approach']
    for cid, xid in [('A11', 'X19'), ('A12', 'X10')]:
        assert by_id[cid] in parse((DIST / f'ai/{xid}.json').read_text())['r2_checks']
    for filename in ('R2.html', 'R2.md', 'preflight.md'):
        s = (DIST / filename).read_text()
        for cid in ('A11', 'A12'):
            for field in ('problem', 'approach', 'verify'):
                assert by_id[cid][field] in s, (filename, cid, field)
    files = urls = 0
    for f in DIST.rglob('*'):
        if not f.is_file():
            continue
        if f.suffix in TEXT:
            urls += check_text(f.read_bytes(), str(f)); files += 1
        elif f.suffix in ('.zip', '.xlsx'):
            with zipfile.ZipFile(f) as z:
                assert z.testzip() is None, str(f)
                for n in z.namelist():
                    if Path(n).suffix in TEXT:
                        urls += check_text(z.read(n), f'{f}:{n}'); files += 1
                    elif n.endswith('.xlsx') and not n.startswith('archive/'):
                        with zipfile.ZipFile(io.BytesIO(z.read(n))) as x:
                            assert x.testzip() is None, n
                            for m in x.namelist():
                                if Path(m).suffix in TEXT:
                                    urls += check_text(x.read(m), f'{f}:{n}:{m}'); files += 1
                if f.name == 'jepa-workflows.zip':
                    assert parse(z.read('R2.json'))['checks'] == checks
                    for cid, xid in [('A11', 'X19'), ('A12', 'X10')]:
                        assert by_id[cid] in parse(z.read(f'ai/{xid}.json'))['r2_checks']
    print(f'PASS: {files} text entries, {urls} internal URLs, 45 pending checks, and ZIP consistency')

if __name__ == '__main__':
    main()
