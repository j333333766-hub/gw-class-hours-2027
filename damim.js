// 담임 배정 계산(이름 없음, 공개 파일). 고정한 사람은 그대로 두고 나머지를 매번 새로 나눈다.
// P: [{n,s 교과,x 성별,h:[1지망,2지망,3지망],k 'want'|'none'|'no', fix:0~3|null}], cap: [학급 수×3], rules: Gemini가 요청사항에서 뽑은 조건
export const subj=s=>{s=String(s||'');for(const[r,k]of[[/사회|지리/,'사회'],[/과학|물리|화학|생물|지구/,'과학'],[/도덕|윤리/,'도덕'],[/기술|가정/,'기술·가정']])if(r.test(s))return k;return s||'미정'};
export function broken(r,g,P){ // 조건 하나를 몇 번 어겼는지. g(이름)=학년(0이면 담임 아님)
  const T=(r.teachers||[]).map(g),G=r.grades?.length?r.grades:[1,2,3],on=T.filter(Boolean);
  const cnt=(q,f)=>P.filter(p=>g(p.n)===q&&f(p)).length,f=/^subject/.test(r.type)?p=>subj(p.s)===subj(r.subject):p=>p.x===r.gender;
  switch(r.type){case'grade_only':return on.filter(x=>!G.includes(x)).length;case'grade_avoid':return on.filter(x=>G.includes(x)).length;
    case'homeroom_must':return T.length-on.length;case'homeroom_no':return on.length;case'same_grade':return Math.max(0,new Set(on).size-1);
    case'diff_grade':return on.length-new Set(on).size;case'subject_min':case'gender_min':return G.reduce((a,q)=>a+Math.max(0,r.n-cnt(q,f)),0);
    case'subject_max':case'gender_max':return G.reduce((a,q)=>a+Math.max(0,cnt(q,f)-r.n),0)}return 0}
export function solve(P,cap,rules=[],seen=[],W={}){
  const free=P.filter(p=>p.fix==null),A=P.map(p=>p.fix||0),idx=new Map(P.map((p,i)=>[p.n,i])),S=P.map(p=>subj(p.s)),w={hope:1,subject:1,gender:1,...W};
  const seats=cap.reduce((a,b)=>a+b,0)||1,g=n=>A[idx.get(n)]||0,room=q=>cap[q-1]-A.filter(x=>x===q).length;let J;
  const cost=()=>{let c=0;const by={},m=[0,0,0,0],n=[0,0,0,0];
    P.forEach((p,i)=>{const q=A[i];n[q]++;if(p.fix==null){if(q){const r=p.h.indexOf(q);c+=w.hope*(p.h.length?[0,4,9][r]??14:3)+(p.k==='no'?40:p.k==='none'?12:0)+J[i][q]}else if(p.k==='want')c+=45}
      if(q){(by[S[i]]??=[0,0,0,0])[q]++;if(p.x==='남')m[q]++}});
    const all=n[1]+n[2]+n[3]||1,M=m[1]+m[2]+m[3];
    for(const k in by){const t=by[k][1]+by[k][2]+by[k][3];for(let q=1;q<4;q++)c+=w.subject*5*(by[k][q]-t*cap[q-1]/seats)**2}
    for(let q=1;q<4;q++){c+=w.gender*4*(m[q]-M*n[q]/all)**2;const e=Math.max(0,cap[q-1]-n[q]);c+=60*e+6*e*e}
    for(const r of rules){const b=broken(r,g,P);if(b)c+=b*(r.hard===false?18:400)}return c};
  const F=free.map(p=>idx.get(p.n)),rnd=n=>Math.floor(Math.random()*n),key=()=>F.map(i=>A[i]).join('');let best=null;
  for(let t=0;t<7;t++){const j=2.5+t*2;J=P.map(()=>[0,0,0,0].map(()=>Math.random()*j));F.forEach(i=>A[i]=0);
    F.slice().sort(()=>Math.random()-.5).sort((a,b)=>(P[a].k!=='want')-(P[b].k!=='want')).forEach(i=>{const o=[1,2,3].filter(q=>room(q)>0);if(o.length)A[i]=o[rnd(o.length)]});
    let c=cost(),bc=c,B=A.slice();const N=F.length?14000:0;
    for(let k=0;k<N;k++){const H=30*(1-k/N)**2+.05,i=F[rnd(F.length)],a=A[i];let u=-1,b;
      if(Math.random()<.35){b=rnd(4);if(b===a||b&&room(b)<=0)continue}else{u=F[rnd(F.length)];b=A[u];if(b===a)continue}
      A[i]=b;if(u>=0)A[u]=a;const d=cost();if(d<=c||Math.random()<Math.exp((c-d)/H)){c=d;if(c<bc){bc=c;B=A.slice()}}else{A[i]=a;if(u>=0)A[u]=b}}
    B.forEach((x,i)=>A[i]=x);best={g:Object.fromEntries(F.map(i=>[P[i].n,A[i]])),key:key()};if(!seen.includes(best.key))break}
  return best}
