# 편성(2027 양식 시트 「학년도」 시트)과 학기 날짜·학사일정(설정·학사일정 탭) → data/plan_2027.json, data/settings.json
import os, json, urllib.request
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
U = 'https://script.google.com/macros/s/AKfycbwW_Q7a6Bo-d7R-WkmeBObeO50aNnJj0hALXDH_qjAvKa_7nZxz9jG7DysskeoXvQiT/exec'
get = lambda a: json.loads(urllib.request.urlopen(U + '?action=' + a, timeout=90).read().decode('utf-8'))
p = get('plan')
if not p.get('ok') or not p.get('rows'): raise SystemExit('편성을 받지 못함: ' + str(p)[:300])
json.dump(p, open(os.path.join(ROOT, 'data', 'plan_2027.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
s = get('settings')
if not s.get('ok'): raise SystemExit('설정을 받지 못함: ' + str(s)[:300])
json.dump(s, open(os.path.join(ROOT, 'data', 'settings.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('plan', len(p['rows']), '+', len(p['ca']), '| settings', s['settings'])
q = get('sisu')
if q.get('ok'): json.dump(q, open(os.path.join(ROOT, 'data', 'sisu.json'), 'w', encoding='utf-8'), ensure_ascii=False)
print('sisu', 'ok' if q.get('ok') else q)
l = get('links')
if l.get('ok'): json.dump(l, open(os.path.join(ROOT, 'data', 'links.json'), 'w', encoding='utf-8'), ensure_ascii=False)
print('links', len(l.get('rows') or []) if l.get('ok') else l)
