# ibiz(공모사업 통합운영제)에서 수집한 data.json + 첨부 manifest → data/gongmo_2027.json
# 사용: python -I -X utf8 tools/gongmo_build.py <ibiz_data.json> <attach_manifest.json>
import json, os, re, sys
D = lambda *p: os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), *p)
d = json.load(open(sys.argv[1], encoding='utf-8'))
att = json.load(open(sys.argv[2], encoding='utf-8')) if len(sys.argv) > 2 else []
LBL = {'교육청운영계획서': '운영계획', '공모신청서(학교용-서식)': '신청서 서식', '심사용공모계획서(학교용-서식)': '심사용 계획서 서식', '참고자료': '참고자료'}
cl = lambda v: re.sub(r'\s*\n\s*', ' · ', (v or '')).strip(' ·')
out = []
for it in d['list']:
    f = it['fields']; pid = it['pid']
    out.append({
        'pid': pid, 'title': it['title'], 'grp': '상한' if pid.startswith('상한') else ('동학' if pid.startswith('동학') else '기타'),
        'id': it['href'].rsplit('/', 1)[-1], 'dept': f.get('주관부서', ''), 'man': f.get('담당자', ''), 'tel': f.get('연락처', ''),
        'term': f.get('공모기간', ''), 'st': f.get('상태', ''), 'target': f.get('대상학교', ''),
        'recruit': cl(f.get('모집학교수(예정)', '')), 'unit': f.get('공모단위', ''), 'amount': f.get('교별지원액', ''),
        'cnt': cl(it.get('cnt', '')), 'summary': (f.get('사업개요', '') or '').strip(),
        'files': [[LBL.get(a['label'], a['label']), a['name']] for a in att if a['pid'] == pid]})
json.dump({'at': '2026-12-14', 'src': 'https://ibiz.allim2.kr/pub', 'rows': out}, open(D('data', 'gongmo_2027.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print(len(out))
