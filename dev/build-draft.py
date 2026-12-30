# python3 dev/build-draft.py -> proto/preview/hadi-life-draft.html (fragment; the publish skeleton wraps it) + dev-index.html (local doctype wrapper)
# CSS is Kazim Life's draft CSS re-keyed to the water blue of «أنهارٌ تفور»; body = _body.html; script = _script.js
import pathlib, re
ROOT = pathlib.Path(__file__).resolve().parent.parent; D = ROOT / 'proto' / 'preview'
src = (pathlib.Path.home() / 'Desktop/projects/kazim-life/proto/preview/kazim-life-draft.html').read_text(encoding='utf-8').split('\n')
css = '\n'.join(src[5:226]); assert css.startswith('<style>') and css.rstrip().endswith('</style>')
i = css.find('/* Layout'); j = css.find('*/', i) + 2
css = css[:i] + """/* Layout: one RTL scroll film in the grammar of the ten sister sites: night bands carry pinned canvas scenes,
   vellum bands carry the reading. Re-keyed for al-Hadi (ع): a blue-black night and the water blue of «أنهارٌ تفور»
   (what he showed Salih b. Sa'id in the inn of the paupers, al-Kafi 1:498), gold for verses and the disc.
   His cloak is white wool (holy.js 'hadi'): «جبّة صوف» is the one garment the early books name on him (al-Kafi 1:499).
   Single committed dark look, like its sisters. */""" + css[j:]
R = [('--night: #0a0b08', '--night: #060a10'), ('--night2: #0f110c', '--night2: #0a1019'), ('--night3: #161a12', '--night3: #101a28'),
     ('--acc: #6e7a34', '--acc: #2f7fb3'), ('--acc-hi: #c3cf8c', '--acc-hi: #9fd4f3'), ('--acc-deep: #1a1f10', '--acc-deep: #0d1d2b'), ('--cloak: #555c34', '--cloak: #d6cfba'),
     ('--paper: #ece4cf', '--paper: #ece8dc'), ('--on-paper: #1b1c17', '--on-paper: #171a1d'), ('--on-paper-dim: #575a4c', '--on-paper-dim: #535a61'),
     ('--paper-line: rgba(110, 122, 52, .34)', '--paper-line: rgba(47, 127, 179, .34)'), ('--paper-acc: #4f5a22', '--paper-acc: #1d5a85'),
     ('rgba(195, 207, 140,', 'rgba(159, 212, 243,'), ('rgba(110, 122, 52,', 'rgba(47, 127, 179,'), ('rgba(10, 11, 8,', 'rgba(6, 10, 16,'), ('#1c2113', '#0f1c2a')]
for a, b in R:
    assert a in css, a
    css = css.replace(a, b)
head = '\n'.join(src[:5]).replace('مسودة سيرة الكاظم (ع)', 'مسودة سيرة الهادي (ع)'); assert 'الهادي' in head
segs = sum(len([x for x in l.split(' || ')[1].split('…') if x.strip()]) for l in (ROOT / 'dev/sources_quotes.txt').read_text(encoding='utf-8').strip().split('\n') if ' || ' in l)
ar = lambda n: ''.join('٠١٢٣٤٥٦٧٨٩'[int(d)] for d in str(n))
rd = lambda n: (D / n).read_text(encoding='utf-8').rstrip('\n')
m = rd('_map.html')
for k, f in (('{{MAP_ROAD}}', '_map_road.html'), ('{{MAP_NADHR}}', '_map_nadhr.html'), ('{{MAP_FAMOUS}}', '_map_famous.html')): m = m.replace(k, rd(f))
cnt = [0]
def num(_): cnt[0] += 1; return '<span class="n">' + ar(cnt[0]) + '</span>'
m = re.sub(r'<span class="n">[^<]*</span>', num, m)          # chapters are numbered here, so a fragment can be added or dropped freely
body = rd('_body.html') + '\n'
for k, v in (('{{MAP}}', m), ('{{NCH}}', ar(cnt[0] - 6)), ('{{SRCROWS}}', rd('_srcrows.html')), ('{{OPEN8}}', rd('_open8.html')), ('{{CARDS}}', rd('_cards.html')), ('{{SEGS}}', ar(segs))): body = body.replace(k, v)
assert '{{' not in body, re.findall(r'\{\{[A-Z0-9_]+\}\}', body)
js = (D / '_script.js').read_text(encoding='utf-8')
frag = head + '\n' + css + '\n\n' + body + '\n<script src="holy.js"></script>\n<script>\n' + js + '</script>\n'
(D / 'hadi-life-draft.html').write_text(frag, encoding='utf-8')
(D / 'dev-index.html').write_text('<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n</head>\n<body>\n' + frag + '\n</body>\n</html>\n', encoding='utf-8')
print('draft', len(frag), 'bytes;', segs, 'segments')
