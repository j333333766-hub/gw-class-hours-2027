# 창체 일정(2027 양식 시트 「일정」 탭, 연동 서버가 교시 단위로 펼침) → data/chang.csv
import os, json, csv, urllib.request
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
U = 'https://script.google.com/macros/s/AKfycbwW_Q7a6Bo-d7R-WkmeBObeO50aNnJj0hALXDH_qjAvKa_7nZxz9jG7DysskeoXvQiT/exec'
j = json.loads(urllib.request.urlopen(U + '?action=chang', timeout=90).read().decode('utf-8'))
if not j.get('ok'): raise SystemExit('창체 일정을 받지 못함: ' + str(j))
with open(os.path.join(ROOT, 'data', 'chang.csv'), 'w', encoding='utf-8', newline='') as f:
    w = csv.writer(f)
    w.writerow(['2027 창체 일정(양식 시트 일정 탭에서 자동)'])
    w.writerow(['학기', '주관부서', '창체활동', '', '날짜', '요일', '교시', '1학년', '2학년', '3학년', '', '임장'])
    for r in j['rows']:
        d = r[3]
        w.writerow([r[0], r[1], r[2], '', f'{d[:4]}-{d[4:6]}-{d[6:]}', r[4], r[5], r[6], r[7], r[8], '', r[9]])
print('chang.csv', len(j['rows']), 'rows')
