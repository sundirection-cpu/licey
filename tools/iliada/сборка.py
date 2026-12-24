"""Собирает ../../iliada.js из песнь1.py (версия 1.0, 2026-12-24)."""
import json, re, importlib.util, pathlib, collections
here = pathlib.Path(__file__).parent
spec = importlib.util.spec_from_file_location('p1', here/'песнь1.py'); P = importlib.util.module_from_spec(spec); spec.loader.exec_module(P)
lines = [l for l in (here/'песнь1.txt').read_text().split('\n') if l.strip()]
assert len(lines) == 611
NOT = {('горе', 139)}  # «горе тому» = беда, не «вверх»
forms, mean = {}, []
for i, (fs, m) in enumerate(P.GLOSS):
    mean.append(m)
    for f in fs.split('|'):
        assert f not in forms, 'повтор: ' + f
        forms[f] = i
used = collections.Counter(); out = []
for n, l in enumerate(lines, 1):
    for w in re.findall(r'[А-Яа-яЁё-]+', l):
        k = w.lower()
        if k in forms and (k, n) not in NOT: used[k] += 1
starts = [p[0] for p in P.PARTS]
parts = []
for i, (a, h, r) in enumerate(P.PARTS):
    b = starts[i+1] - 1 if i+1 < len(starts) else 611
    parts.append({'a': a, 'h': h, 'r': r, 'l': lines[a-1:b]})
unused = [f for f in forms if not used[f]]
print('слов в словаре', len(mean), 'форм', len(forms), 'не встретились:', unused)
data = {'t': P.TITLE, 'intro': P.INTRO, 'parts': parts, 'g': mean, 'f': forms, 'not': [f'{k}@{n}' for k, n in NOT]}
(here.parent.parent/'iliada.js').write_text('// собирается tools/iliada/сборка.py, руками не править\nconst ILIADA=' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n')
print('ok', (here.parent.parent/'iliada.js').stat().st_size)
