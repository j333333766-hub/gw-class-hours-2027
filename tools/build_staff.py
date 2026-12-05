# 교원현황표 보호 화면(staff.html) 만들기: 옛 gw-staff 화면(tools/staff_template.html)을 그대로 쓰고,
# 데이터만 「로그인 → 연동 서버 staff_data(교원 인사 역할만) → 별도 비공개 시트」에서 받아 온다. 이 파일에는 개인 자료가 없다.
import os
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.dirname(here)
t = open(os.path.join(here, 'staff_template.html'), encoding='utf-8').read()
head, rest = t.split('<script>\nconst DATA=__DATA__;', 1)
code, tail = rest.rsplit('</script>', 1)
code = 'const DATA=window.STAFF_DATA;' + code
CAL = 'https://script.google.com/macros/s/AKfycbwW_Q7a6Bo-d7R-WkmeBObeO50aNnJj0hALXDH_qjAvKa_7nZxz9jG7DysskeoXvQiT/exec'
head = head.replace('<head>', '<head><meta name="robots" content="noindex, nofollow">', 1)
head = head.replace('</style></head><body>', '''#gate{max-width:520px;margin:60px auto;background:var(--card,#fff);border-radius:16px;padding:28px 26px;box-shadow:0 10px 30px rgba(20,40,90,.12);font-size:15px;line-height:1.7}
#gate a{color:var(--blue,#1f6fd6);font-weight:700}
.backbar{display:flex;gap:14px;align-items:center;font-size:13px;margin:6px 0 0}.backbar a{color:inherit;opacity:.8}
</style></head><body>''', 1)
head = head.replace('<main>', '<div id="gate">교원 인사 권한을 확인하는 중입니다…</div>\n<main hidden>', 1)
head = head.replace(' <nav id="nav"></nav>', ' <div class="backbar"><a href="./#m/insa">← 교직원 홈 교원 인사</a><a id="sheetLink" href="#" target="_blank" rel="noopener" hidden>원본 시트 열기 ↗</a></div>\n <nav id="nav"></nav>', 1)
loader = '''<script type="text/plain" id="staffCode">%s</script>
<script type="module">
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { getAuth, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
const app=initializeApp({apiKey:'AIzaSyDQCGNSR5iAl4Q83JXfF5sDXNCV357ox2I',authDomain:'guwol-staff-home.firebaseapp.com',projectId:'guwol-staff-home',appId:'1:276175836227:web:a54ad23197eab7c6f970f6'});
const gate=document.getElementById('gate'); let done=false;
setTimeout(()=>{if(!done&&document.getElementById('gate'))gate.innerHTML+='<br><small>확인이 늦어지고 있습니다. <a href="./">교직원 홈</a>에서 「🔑 로그인」 한 뒤 🔒 교원 인사 메뉴에서 다시 열어 주세요.</small>'},10000);
onAuthStateChanged(getAuth(app),async u=>{
  if(done)return;
  if(!u){gate.innerHTML='로그인이 필요합니다. <a href="./">교직원 홈</a> 오른쪽 위 「🔑 로그인」으로 로그인한 뒤 🔒 교원 인사 메뉴에서 다시 열어 주세요.';return}
  try{const r=await fetch('%s',{method:'POST',body:JSON.stringify({action:'staff_data',idToken:await u.getIdToken()})});const j=await r.json();
    if(!j.ok)throw new Error(j.msg||'불러오지 못했습니다');
    done=true;window.STAFF_DATA=j.data;gate.remove();document.querySelector('main').hidden=false;
    const sl=document.getElementById('sheetLink');if(j.sheetUrl){sl.href=j.sheetUrl;sl.hidden=false}
    const s=document.createElement('script');s.textContent=document.getElementById('staffCode').textContent;document.body.appendChild(s);
    const fill=()=>document.querySelectorAll('[data-note]:not([data-f])').forEach(el=>{el.innerHTML=(j.data.notes||{})[el.dataset.note]||'';el.dataset.f=1});
    fill();new MutationObserver(fill).observe(document.body,{childList:true,subtree:true});
  }catch(e){gate.innerHTML='열 수 없습니다: '+String(e.message).replace(/</g,'&lt;')+'<br><a href="./">교직원 홈으로</a>'}
});
</script>''' % (code, CAL)
open(os.path.join(root, 'staff.html'), 'w', encoding='utf-8').write(head + loader + tail)
print('staff.html', len(head + loader + tail))
