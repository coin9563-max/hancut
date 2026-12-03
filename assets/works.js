const P=[
 {id:'moa',n:6,t:'모아타운 공동주택',k:'(주)담 종합건축사사무소 · 공동주택 계획안 · 서울',r:'모델링 · 렌더링 · 후보정',c:'housing',s:'L',d:'(주)담 종합건축사사무소 의뢰로 작업한 서울 모아타운 공동주택 계획안. 야간 조감도와 주간 투시도, 단지 내 산책로 컷, 같은 뷰의 외장 재료 대안까지 작업했습니다.'},
 {id:'seongsan',n:9,t:'성산동 630-16 근린생활시설',k:'우동우 건축사사무소 · 2026',r:'프리랜서 · 모델링 · D5 렌더링',c:'public',s:'',d:'들쭉날쭉 쌓인 패널 입면의 근린생활시설. 가로 시점 외관과 주변 맥락, 철골 계단, 출입부, 내부 공간까지 렌더링했습니다.'},
 {id:'deau',n:4,t:"D'EAU HANNAM",k:'SLA · 한남동 · 2026',r:'인턴 · 모델링 · 렌더링',c:'public',s:'',d:'한남동 리테일 공간 계획. 가로에서 본 입구와 곡면 스크린이 감싸는 내부 장면을 렌더링했습니다.'},
 {id:'mungyeong',n:6,t:'문경시 체육시설 설계공모',k:'이진미 교수 연구실 RA · 2025',r:'모델링 · 렌더링',c:'public',s:'',d:'문경시 체육시설 설계공모 작업. 대지와 주변 맥락 속 목재 매스를 여러 시점의 조감도와 투시도로 렌더링했습니다.'},
 {id:'goean',n:3,t:'괴안동 126-7 다가구주택',k:'우동우 건축사사무소 · 2024',r:'프리랜서 · 모델링 · D5 렌더링',c:'housing',s:'',d:'경사지에 앉은 흰 다가구 주택. 여러 방향에서 매스와 테라스를 확인하는 렌더입니다.'},
 {id:'seogyo',n:3,v:['wdw_sg'],t:'서교동 근린생활시설',k:'우동우 건축사사무소 · 2026',r:'프리랜서 · 모델링 · D5 렌더링 · 영상',c:'public video',s:'',d:'벽돌 입면의 근린생활시설. 주변 건물 사이를 지나가는 카메라로 외관 영상을 만들었습니다.'},
 {id:'thila',n:0,v:['salm_v2'],t:'틸라 Thila',k:'삶것 건축사사무소 · 서울 마포구 상수동 · 2024',r:'인턴 · 모델링 · 렌더링 · 영상',c:'public video',s:'',d:'서울 마포구 상수동의 건물 틸라(Thila). 삶것 건축사사무소 인턴으로 모델링과 렌더링을 맡고 프로젝트 소개 영상을 만들었습니다.'},
 {id:'sajik',n:0,v:['salm_v1'],t:'사직동 근린생활시설',k:'삶것 건축사사무소 · 서울 종로구 사직동 · 2024',r:'인턴 · 모델링 · 렌더링 · 영상',c:'public video',s:'',d:'Sajik Mixed-use Building. 클라이언트 재단법인 동아시아문화센터의 근린생활시설 프로젝트로, 모델링과 렌더링을 맡고 프로젝트 소개 영상을 만들었습니다.'},
 {id:'wolpi',n:3,v:['wdw_wp'],t:'안산 월피동 계획안',k:'우동우 건축사사무소 · 2024',r:'프리랜서 · 모델링 · D5 렌더링 · 영상',c:'public video',s:'M',d:'층마다 어긋나는 흰 매스와 붉은 계단. 계획안 최종본의 외관과 필로티 렌더, 영상입니다.'},
 {id:'uman',n:3,v:['wdw_um'],t:'우만동 555-5 근린생활시설',k:'우동우 건축사사무소 · 2024',r:'프리랜서 · 모델링 · D5 렌더링 · 영상',c:'public video',s:'M',d:'모퉁이 대지의 근린생활시설. 입면의 세로 루버와 저층부 개구를 렌더와 영상으로 정리했습니다.'},
 {id:'neue',n:2,t:'Neue Nationalgalerie',k:'재현 렌더 · 설계 Mies van der Rohe · 독일 베를린',r:'모델링 · 렌더링',c:'mood',s:'M',d:'실제 건물을 모델링부터 다시 세워 렌더링한 스터디. 같은 뷰를 노을과 한낮 두 시간대로 비교했습니다.'},
 {id:'hemero',n:1,t:'Hemeroscopium House',k:'재현 렌더 · 설계 Ensamble Studio · 스페인 마드리드',r:'모델링 · 렌더링',c:'mood',s:'M',d:'실제 건물을 모델링부터 다시 세워 렌더링한 스터디. 거대한 콘크리트 보가 엇갈려 쌓인 구조와 초원 위 오후 빛을 담았습니다.'},
 {id:'challenge',n:8,t:'지인 설계안 렌더 지원 · 2024',k:'',r:'Rhino · D5 Render · Photoshop',c:'mood',s:'L',d:'지인의 설계안을 받아 렌더를 맡은 작업. 안개, 시간대, 재질을 바꿔 가며 한 장면의 분위기를 끝까지 다듬었습니다.'},
 {id:'d5',n:12,t:'D5 세미나 시연 장면',k:'D5 Render Student Ambassador · 2025',r:'세미나 시연 · 과제 장면',c:'mood',s:'',d:'D5 Render 세미나에서 시연하고 학생들과 함께 만든 장면들. 주택, 실내, 도시 가로까지 재질과 빛을 다룹니다.'},
 {id:'inbetween',n:5,t:'업무시설 · 서울 중구 · 2023',k:'',r:'설계 · 모델링 · 렌더링',c:'public',s:'',d:'인쇄 골목 사이에 세운 업무시설. 골목 눈높이 투시도와 아트리움 내부, 야간 외관을 렌더링했습니다.'},
 {id:'alley',n:5,t:'집합주거 · 서울 관악구 · 2025',k:'',r:'설계 · 모델링 · 렌더링',c:'housing',s:'',d:'골목을 품은 집합주거. 중정 조감, 공용 마당, 세대 내부의 생활 장면을 담았습니다.'},
 {id:'stopover',n:5,t:'주민센터 · 서울 종로구 부암동 · 2022',k:'',r:'설계 · 모델링 · 렌더링',c:'public',s:'',d:'산자락 동네의 주민센터. 정면 투시도와 목조 내부, 골목 입구, 민원실 장면을 렌더링했습니다.'},
 {id:'lowtide',n:9,t:'어촌 빈집 재생 · 전남 고흥 · 2026',k:'',r:'2인 팀 (팀장) · 설계 · 렌더링',c:'public',s:'M',d:'비어 가는 어촌 마을의 빈집을 공동 시설로 바꾸는 제안. 마을 조감과 주민이 머무는 장면을 그렸습니다.'},
 {id:'spare',n:6,t:'학교 리노베이션 집합주거 · 서울 성동구 · 2023',k:'',r:'설계 · 모델링 · 렌더링',c:'housing',s:'M',d:'폐교 부지를 고쳐 쓰는 실험 집합주거. 숲 사이 브리지와 공용 복도, 입면 컷입니다.'}
];
P.forEach(p=>{p.v=p.v||[];p.items=[...p.v.map(v=>({v,src:`vid/${v}.mp4`,th:`vid/${v}.jpg`})),...Array.from({length:p.n},(_,j)=>({src:`img/p/${p.id}${j}.jpg`,th:`img/p/${p.id}${j}_s.jpg`}))];p.cover=p.n?`img/p/${p.id}0_s.jpg`:`vid/${p.v[0]}.jpg`});
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
window.HANCUT={P,esc};
(()=>{
const V=document.createElement('div');V.className='vw';V.id='vw';V.setAttribute('role','dialog');V.setAttribute('aria-modal','true');V.setAttribute('aria-labelledby','vwT');
V.innerHTML='<div class="vtop"><div><b id="vwT"></b><span id="vwK"></span></div><button type="button" class="x" id="vwX" aria-label="닫기">×</button></div><div class="stage"><button type="button" class="nv" id="vwP" aria-label="이전 컷">‹</button><img id="vwI" alt=""><video id="vwV" controls playsinline preload="metadata" hidden></video><button type="button" class="nv" id="vwN" aria-label="다음 컷">›</button></div><div class="vbot"><p id="vwD"></p><span class="en" id="vwC"></span></div><div class="thumbs" id="vwS"></div>';
document.body.appendChild(V);
const $=id=>document.getElementById(id),vI=$('vwI'),vV=$('vwV'),vS=$('vwS');
let cur=null,ci=0,last=null;
const show=i=>{const L=cur.items.length;ci=(i+L)%L;const it=cur.items[ci];vV.pause();
  if(it.v){vI.hidden=true;vV.hidden=false;vV.poster=it.th;vV.src=it.src}else{vV.hidden=true;vV.removeAttribute('src');vV.load();vI.hidden=false;vI.src=it.src;vI.alt=`${cur.t} 렌더 ${ci+1}`}
  $('vwC').textContent=`${it.v?'영상':'CUT'} ${ci+1} / ${L}`;
  vS.querySelectorAll('button').forEach((b,j)=>{b.classList.toggle('on',j===ci);if(j===ci)b.scrollIntoView({block:'nearest',inline:'center'})})};
const open=id=>{cur=P.find(p=>p.id===id);if(!cur)return;last=document.activeElement;$('vwT').textContent=cur.t;$('vwK').textContent=[cur.k,cur.r].filter(Boolean).join(' · ');$('vwD').textContent=cur.d;
  vS.innerHTML=cur.items.map((it,j)=>`<button type="button" aria-label="${it.v?'영상':'컷'} ${j+1}"><img src="${it.th}" alt="" loading="lazy">${it.v?'<span class="play sm" aria-hidden="true">▶</span>':''}</button>`).join('');
  V.classList.add('on');document.body.style.overflow='hidden';show(0);$('vwX').focus()};
const close=()=>{vV.pause();V.classList.remove('on');document.body.style.overflow='';last&&last.focus()};
vS.addEventListener('click',e=>{const b=e.target.closest('button');if(b)show([...vS.children].indexOf(b))});
$('vwP').addEventListener('click',()=>show(ci-1));$('vwN').addEventListener('click',()=>show(ci+1));$('vwX').addEventListener('click',close);
addEventListener('keydown',e=>{if(!V.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='ArrowRight')show(ci+1);if(e.key==='ArrowLeft')show(ci-1)});
let tx=null;vI.addEventListener('touchstart',e=>{tx=e.touches[0].clientX},{passive:true});vI.addEventListener('touchend',e=>{if(tx===null)return;const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>40)show(ci+(d<0?1:-1));tx=null});
/* render a grid: el, list of ids (or null for all) */
HANCUT.render=(el,ids)=>{const list=ids?ids.map(i=>P.find(p=>p.id===i)).filter(Boolean):P;
  el.innerHTML=list.map(p=>`<button type="button" class="wk" data-id="${p.id}" data-c="${p.c}"><img src="${p.cover}" alt="${esc(p.t)} 대표 렌더" loading="lazy">${p.v.length?'<span class="play" aria-hidden="true">▶</span>':''}<span class="wcap"><b>${esc(p.t)}</b>${p.k?`<span>${esc(p.k)}</span>`:''}</span></button>`).join('');
  el.addEventListener('click',e=>{const b=e.target.closest('.wk');if(b)open(b.dataset.id)})};
HANCUT.open=open;
})();
