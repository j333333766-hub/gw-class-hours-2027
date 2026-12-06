// 2026학년도 진로상담부·학년부 행사(근거 자료) 떠 있는 창 — 수업시수표·교직원 홈 학사일정 탭 공용
(function(){
  const CSS=`#ev26{margin:0;padding:0;position:fixed;z-index:90;top:80px;right:20px;width:min(980px,calc(100vw - 30px));height:min(560px,calc(100vh - 100px));background:#fff;border:1px solid #cbd5e1;border-radius:12px;box-shadow:0 18px 50px rgba(15,23,42,.28);display:flex;flex-direction:column;resize:both;overflow:hidden;font-family:inherit}
#ev26[hidden]{display:none}
#ev26 .eh{background:#14215a;color:#fff;padding:8px 12px;display:flex;align-items:center;gap:10px;cursor:move;user-select:none;flex:none}
#ev26 .eh b{font-size:14.5px}#ev26 .eh small{opacity:.75;font-size:12px;flex:1}
#ev26 .eh button{border:0;background:rgba(255,255,255,.15);color:#fff;width:26px;height:26px;border-radius:7px;font-size:17px;cursor:pointer}
#ev26 .ef{display:flex;gap:6px;padding:8px 12px;border-bottom:1px solid #e5e7eb;flex:none;flex-wrap:wrap;align-items:center;font-size:13px}
#ev26 .ef button{font:inherit;font-size:12.5px;border:1px solid #d6dbe6;background:#fff;border-radius:7px;padding:3px 10px;cursor:pointer}
#ev26 .ef button.on{background:#2f5bea;color:#fff;border-color:#2f5bea}
#ev26 .eb{overflow:auto;flex:1;padding:0 12px 12px}
#ev26 table{border-collapse:collapse;width:100%;font-size:13px;margin-top:8px}
#ev26 th,#ev26 td{border:1px solid #e5e7eb;padding:5px 7px;text-align:left;vertical-align:top;white-space:normal;word-break:keep-all}
#ev26 th{background:#f5f7fc;position:sticky;top:0;font-weight:700;white-space:nowrap}
#ev26 td.e-d,#ev26 td.e-p{white-space:nowrap}#ev26 td.e-g{white-space:nowrap;text-align:center}
#ev26 .dp{display:inline-block;border-radius:6px;padding:0 6px;font-size:12px;font-weight:700;white-space:nowrap}
#ev26 .src{font-size:11.5px;color:#64748b;margin-top:8px}`;
  let D=null,F='all';
  const E=x=>String(x??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
  const DC={'진로상담부':'#dcfce7;color:#166534','1학년부':'#dbeafe;color:#1e40af','2학년부':'#ffedd5;color:#9a3412','3학년부':'#ede9fe;color:#5b21b6'};
  function dlabel(s){const a=s.split('~'),f=x=>{const [y,m,d]=x.length>5?x.split('-').map(Number):[2026,...x.split('-').map(Number)];return `${m}/${d}(${'일월화수목금토'[new Date(y,m-1,d).getDay()]})`};return a.map(f).join('~')}
  function draw(){const el=document.getElementById('ev26');if(!D)return;
    const rows=D.rows.filter(r=>F==='all'||r[3].includes(F));
    el.querySelector('.eb').innerHTML=`<table><tr>${D.cols.map(c=>`<th>${E(c)}</th>`).join('')}</tr>`+rows.map(r=>`<tr><td class="e-d">${E(dlabel(r[0]))}</td><td class="e-p">${E(r[1])}</td><td>${E(r[2])}</td><td class="e-g">${E(r[3])}</td><td><span class="dp" style="background:${DC[r[4]]||'#f1f5f9;color:#334155'}">${E(r[4])}</span></td><td>${E(r[5])}</td><td class="e-p">${E(r[6])}</td></tr>`).join('')+'</table>'+
      `<div class="src">${rows.length}건 · 출처: ${E(D.source)} · 정리 ${E(D.made)}</div>`;
    el.querySelectorAll('.ef button').forEach(b=>b.classList.toggle('on',b.dataset.f===F))}
  function build(){const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
    const el=document.createElement('div');el.id='ev26';el.hidden=true;
    el.innerHTML=`<div class="eh"><b>📜 2026학년도 행사</b><small>진로상담부·학년부 주관 — 2027 계획의 근거 자료</small><button aria-label="닫기">×</button></div>
      <div class="ef">대상 <button data-f="all">전체</button><button data-f="1">1학년</button><button data-f="2">2학년</button><button data-f="3">3학년</button></div><div class="eb">불러오는 중…</div>`;
    document.body.appendChild(el);
    el.querySelector('.eh button').onclick=()=>{el.hidden=true};
    el.querySelectorAll('.ef button').forEach(b=>b.onclick=()=>{F=b.dataset.f;draw()});
    const h=el.querySelector('.eh');let sx,sy,ox,oy,drag=false;
    h.addEventListener('pointerdown',ev=>{if(ev.target.closest('button'))return;drag=true;sx=ev.clientX;sy=ev.clientY;const r=el.getBoundingClientRect();ox=r.left;oy=r.top;el.style.right='auto';el.style.left=ox+'px';h.setPointerCapture(ev.pointerId)});
    h.addEventListener('pointermove',ev=>{if(!drag)return;el.style.left=Math.min(Math.max(-el.offsetWidth+80,ox+ev.clientX-sx),innerWidth-80)+'px';el.style.top=Math.min(Math.max(0,oy+ev.clientY-sy),innerHeight-40)+'px'});
    h.addEventListener('pointerup',()=>{drag=false});
    return el}
  window.openEv2026=async function(){const el=document.getElementById('ev26')||build();el.hidden=!el.hidden;if(el.hidden)return;
    if(!D){try{D=await (await fetch('data/events_2026.json?t='+Date.now())).json()}catch(e){el.querySelector('.eb').textContent='불러오지 못했습니다: '+e.message;return}}draw()};
})();
