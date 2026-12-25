const notes = {
  bFive: ['다섯 방향의 문구 강조', 'B6 · 문구 비교', '다섯 방향의 제목 위 문구를 같은 크기와 색으로 맞췄습니다.',
    '‘배움이 단단한’과 같은 글자 크기와 굵기, 짙은 파랑을 나머지 네 문구에도 적용했습니다.',
    '가장 긴 ‘협력하며 소통하는’까지 한 줄로 배치했습니다. 제목과 본문은 기존 위치를 유지했습니다.'],
  bMotto: ['배움이 단단한', 'B6 · 학력 문구 비교', '‘학력’ 위의 ‘배움이 단단한’만 조금 키우고 파랑을 더 선명하게 조정했습니다.',
    '글자 크기를 18에서 20으로 올리고 파란색을 조금 더 짙게 했습니다.',
    '‘학력’의 크기와 위치, 나머지 네 방향의 문구는 B6-3과 같습니다.'],
  bMist: ['옅은 반원', 'B6 · 반원 비교', '풍경 뒤의 하늘색과 반원 테두리를 한층 밝게 조정했습니다.',
    '파란 번호와 풍경이 먼저 보이도록 다섯 반원의 안쪽은 흰색에 가까운 하늘색으로, 윤곽선은 옅은 파랑으로 바꿨습니다.',
    '그림과 번호의 크기, 상단 비전과 지표, 하단의 산과 해는 B6-2와 같습니다.'],
  bLight: ['하단 수정안', 'B6 · 하단 비교', '기관명 양옆에 옅은 선으로 산과 해를 그렸습니다.',
    '하단의 겹친 물결과 갈매기를 덜어내고 산등성이와 해를 가는 선으로 남겼습니다. 기관명은 한 단계 가벼운 글씨로 바꾸고 자간을 넓혔습니다.',
    '상단의 비전과 지표, 다섯 풍경과 중앙의 ‘아이’는 기존 B6와 같습니다.'],
  bFocus: ['비전과 다섯 풍경', 'B안 · 단색 수정안', '파란 번호로 다섯 방향을 구분하고, 산과 바다 사이에 교육지원청 이름을 넣었습니다.',
    '비전인 ‘평화로 여는 미래교육’을 크고 굵게 썼습니다. 지표는 v14 원안처럼 ‘변화’, ‘희망’, ‘고성’에만 색을 넣어 한 줄로 배치했습니다.',
    '풍경을 감싸는 반원과 01~05 번호가 각 방향의 시작을 알립니다. 중앙의 고성교육 ‘아이’는 원래 색을 유지했습니다.'],
  bBlue: ['단색안', 'B안 · 단색', '파란 풍경 아래에 방향 이름과 본문, 지명을 모았습니다.',
    '흰 바탕에 제목과 번호, 다섯 풍경을 같은 파랑으로 그렸습니다. 상단 지표와 중앙 고성교육 ‘아이’는 고유 색상을 살렸습니다.',
    '비전 옆에 두 줄짜리 지표 BI가 들어가도록 상단 여백을 조정했습니다. 다섯 풍경의 위치와 크기는 처음 B안과 같습니다.'],
  bBrand: ['풍경에 두 가지 색', 'B안 · 지표 BI 색상', '남색 풍경에 연둣빛 소나무와 붉은 해를 넣었습니다.',
    '지표에서 ‘고성’의 남색을 가져와 바위와 건물, 물결을 그렸습니다. 나무와 산은 ‘희망’의 연두로, 해와 갈매기는 ‘변화’의 빨강으로 표현했습니다.',
    '제목의 숫자 5와 다섯 방향의 번호를 같은 빨강으로 연결했습니다. 지표와 중앙 ‘아이’는 원본 BI 그대로입니다.'],
  bSolid: ['한 풍경에 한 색', 'B안 · 지표 BI 색상', '남색 바위를 중심으로 빨강과 연두를 번갈아 배치했습니다.',
    '학력은 남색, 진로교육과 미래교육은 빨강, 포용교육과 교육공동체는 연두입니다. 같은 색의 풍경이 마주 보도록 배치했습니다.',
    '그림의 색이 잘 드러나도록 다섯 방향의 번호와 제목에는 모두 남색을 썼습니다.'],
  aInline: ['BI와 연도를 한 줄에', 'A안 · 가로 배치', '고성교육 ‘아이’와 연도를 한 줄에 묶고 제목을 키웠습니다.',
    '상단에는 ‘아이’와 2027 고성교육을 나란히 두었습니다. 청간정은 해돋이를 상징하는 진로교육에만 남겼습니다.',
    '지표에는 원안의 두 줄짜리 BI를 쓰고, 왼쪽 비전과 높이를 맞췄습니다.'],
  aStacked: ['BI를 제목 위에', 'A안 · 중앙 배치', '‘아이’를 가운데 놓고 양쪽 가로선으로 연도를 강조했습니다.',
    '기존 A안에서 청간정이 있던 자리에 ‘아이’를 놓았습니다. 비전 옆에는 원안의 지표 BI를 넣었습니다.',
    '상단에 BI, 연도, 제목이 차례로 놓입니다. A1과 비교해 제목으로 시선이 이어지는지 살펴보세요.'],
  bMarks: ['그림만 다섯 색', 'B안 · 그림 강조', '풍경에만 다섯 색을 넣고 글자는 기존 파랑을 유지했습니다.',
    '파란 바위, 주황빛 해돋이, 붉은 호수, 청록의 파도, 초록 마을로 다섯 방향을 구분했습니다. 각 그림 아래 제목은 한 가지 파란색입니다.',
    '그림이 먼저 눈에 들어옵니다. 그림과 제목을 한 묶음으로 보려면 B2와 비교해 보세요.'],
  bTitles: ['그림과 제목에 다섯 색', 'B안 · 제목 강조', '풍경의 색을 번호와 방향 이름에 한 톤 짙게 넣었습니다.',
    '그림과 이름이 같은 계열의 색이라 다섯 방향을 각각 찾기 쉽습니다. 본문과 지명은 짙은 남색으로 통일해 색을 쓰는 범위를 줄였습니다.',
    '색이 옅은 해돋이와 파도는 흰 배경에서도 이름을 읽기 쉽도록 글자 색을 더 짙게 잡았습니다.'],
  emblem: ['청간정과 다섯 풍경', '명조체 · 미색 바탕', '청간정 아래 제목을 두고 풍경마다 설명을 나란히 놓았습니다.',
    '청간정의 처마를 따라 얇은 이중선을 그렸습니다. 제목은 글자 사이를 넓게 두고, 다섯 그림은 같은 폭과 선 굵기로 맞췄습니다.',
    '그림과 글을 함께 읽기에 좋습니다. 제목이 멀리서 얼마나 잘 보이는지는 C안과 비교해 보세요.'],
  around: ['기존 단색 B안', '고딕체 · 흰 바탕', '한 가지 파랑으로 다섯 방향이 ‘아이’를 둘러쌉니다.',
    '원본의 시계 방향 순서를 유지하고 테두리와 연결선을 뺐습니다. 그림마다 아래에 제목과 설명을 모았습니다.',
    '한 줄에 담을 수 있는 글자 수가 적습니다. 긴 문장까지 읽을 수 있는 교실이나 복도에 어울립니다.'],
  shore: ['하나의 수평선', '고딕체 · 파란 바탕', '한 줄로 이어진 고성의 해안선을 흰색으로 비웠습니다.',
    '위쪽에는 제목과 풍경을 크게 두고, 아래쪽에는 다섯 방향을 번호순으로 정리했습니다. 제목이 멀리서도 눈에 띕니다.',
    '하나의 풍경에서 각 방향에 해당하는 장소를 찾을 때는 본문 아래의 지명을 함께 읽어 주세요.'],
  paper: ['겹겹이 펼친 풍경', '복도 · 게시판', '색종이의 물결을 따라 그림과 설명을 한 줄에 놓았습니다.',
    '왼쪽 그림에서 오른쪽 제목과 설명으로 곧장 읽힙니다. 다섯 줄의 출발점이 같아서 원하는 방향을 찾기 좋습니다.',
    '위아래 순서가 뚜렷합니다. 다섯 방향의 동등함을 보여줄 때는 02와 비교해 보세요.'],
  islands: ['아이 곁의 다섯 풍경', '교실 · 도서관', '아이를 중심에 두고 원형 테두리를 걷어냈습니다.',
    '원본의 시계 방향 순서와 다섯 색을 살렸습니다. 각 풍경의 윤곽이 드러나고 가운데에는 두 아이가 바다를 바라봅니다.',
    '그림 주변에 설명을 둘러 놓아 글줄이 짧습니다. 가까이에서 읽는 자리에 잘 맞습니다.'],
  photos: ['고성의 다섯 얼굴', '현관 · 지역 전시', '고성의 실제 사진을 바위와 파도, 지붕 모양으로 잘랐습니다.',
    '사진 안에 교육 방향을 크게 넣었습니다. 각 사진 바로 밑에서 장소 이름과 그 풍경을 고른 뜻을 확인할 수 있습니다.',
    '사진 아래의 어두운 부분이 글자와 충분히 구분되는지 실제 출력물에서 확인해 주세요.'],
  coast: ['한 폭의 해안선', '학교 로비 · 설명회', '두 아이의 눈앞에 다섯 풍경을 한 장면으로 펼쳤습니다.',
    '해안 풍경을 크게 보여준 뒤 짙은 녹색 띠에 비전과 지표를 모았습니다. 그 아래에서 번호순으로 다섯 약속을 읽습니다.',
    '그림 속 장소와 방향을 하나씩 짝지으려면 아래의 지명을 함께 읽어야 합니다.'],
  ink: ['관동의 아침', '회의실 · 기념 전시', '산수화의 여백에 명조체로 다섯 약속을 적었습니다.',
    '산과 바다가 이어지는 오른쪽을 비워 두고 왼쪽 글머리를 가지런히 맞췄습니다. 붉은 번호와 지명이 읽을 자리를 짚어 줍니다.',
    '다섯 색의 구별이 약해지는 만큼 제목과 번호로 방향을 찾게 됩니다.'],
  night: ['동해의 별자리', '전자 게시판 · 모니터', '등대 위 다섯 별을 따라 왼쪽과 오른쪽을 번갈아 읽습니다.',
    '밤하늘 위에서 다섯 가지 색으로 쓴 제목이 눈에 띕니다. 별을 이은 선이 다음에 읽을 곳을 가리킵니다.',
    '어두운 바탕이 넓습니다. 종이에 대량 인쇄할 때는 01이나 02도 함께 검토해 보세요.'],
  original: ['원안', '원형 포스터 · v14', '다섯 색의 원으로 방향을 구분하고 아래에 같은 색으로 설명을 붙였습니다.',
    '색으로 구분한 원을 시계 방향으로 읽고 아래에서 같은 색 카드를 찾아 세부 내용을 읽습니다.',
    '각 제목이 두 번 나옵니다. 위쪽 그림과 아래쪽 설명을 한 자리에 모은 A안과 비교해 보세요.']
};
const ids = Object.keys(notes);
const revisions = ['aInline','aStacked'];
const brandVersions = ['bBrand','bSolid'];
const bVariants = ['bBlue',...brandVersions,'bMarks','bTitles'];
const versions = ['bFive','bMotto','bMist','bLight','bFocus','bBlue','around',...revisions,'emblem',...brandVersions,'bMarks','bTitles','shore'];
const earlier = ids.filter(id=>!versions.includes(id)&&id!=='original');
const codes = {aInline:'A1',aStacked:'A2',bMarks:'B1',bTitles:'B2',bBrand:'B3',bSolid:'B4',bBlue:'B5',bFocus:'B6',bLight:'B6-2',bMist:'B6-3',bMotto:'B6-4',bFive:'B6-5',emblem:'A',around:'B',shore:'C',original:'v14'};
const $ = id => document.getElementById(id);
const num = id => codes[id] ?? String(earlier.indexOf(id)+1).padStart(2,'0');
const icon = id => `<svg class="ico" aria-hidden="true"><use href="#${id}"/></svg>`;
const label = id => num(id)+'　'+notes[id][0];

function tile(id) {
  const against=revisions.includes(id)?'기존 A와 비교':bVariants.includes(id)?'기존 B와 비교':'원본과 비교';
  return `<div class="tile"><div aria-hidden="true">${posterFrame(id)}</div>
    <button class="overlay" data-open="${id}" aria-label="${label(id)} 크게 보기">${icon('zoom')}</button></div>
    <div class="tile-caption"><h2><span>${num(id)}</span>${notes[id][0]}</h2>
    ${id==='original'?'':`<button class="quiet" data-pair="${id}" aria-label="${label(id)} ${against}">${icon('compare')}${against}</button>`}</div>
    <p>${notes[id][2]}</p>`;
}
const observer = new ResizeObserver(entries => {
  for (const {target,contentRect} of entries) {
    if (contentRect.width) target.style.setProperty('--scale',contentRect.width/1000);
  }
});
function fit(root) {
  root.querySelectorAll('.paper-frame').forEach(el=>observer.observe(el));
}
const tiles = list => list.map(id=>'<div>'+tile(id)+'</div>').join('');
$('gallery').innerHTML = tiles(['bFive','bMotto']);
for(const [section,grid,list] of [
  ['brandSet','brandGallery',[...brandVersions,'around']],
  ['aSet','aGallery',[...revisions,'emblem']],
  ['bSet','bGallery',['bMarks','bTitles','around']],
  ['blueSet','blues',['emblem','around','shore']],
  ['earlier','color',earlier]
]){
  $(section).addEventListener('toggle',()=>{
    if (!$(section).open || $(grid).childElementCount) return;
    $(grid).innerHTML = tiles(list);
    fit($(grid));
  });
}
$('baseline').innerHTML = tile('original');
fit(document.body);

const viewer=$('viewer'), viewport=$('viewport');
let right='bFive', left='bMotto', pair=false, zoom=false;
function selector(id,side) {
  return `<select data-side="${side}" aria-label="${side==='left'?'왼쪽 포스터':'선택한 포스터'}">${ids.map(k=>
    `<option value="${k}" ${k===id?'selected':''}>${label(k)}</option>`).join('')}</select>`;
}

function toggleZoom(value,board) {
  zoom=value;
  viewport.classList.toggle('zoomed',zoom);
  $('zoomBtn').innerHTML=zoom ? icon('fit')+'화면 맞춤' : icon('zoom')+'확대';
  viewport.scrollTo(0,0);
  if (board) {
    // Keep the chosen poster in view even when the other sheet is wider than the screen.
    const box=board.getBoundingClientRect(), windowBox=viewport.getBoundingClientRect();
    const x=box.left-windowBox.left-Math.max(0,(windowBox.width-box.width)/2);
    viewport.scrollTo(x,box.top-windowBox.top-12);
  }
}

function render(side='left') {
  const [title,where,,benefit,tradeoff] = notes[right];
  viewer.classList.toggle('pair',pair);
  $('mode').innerHTML=pair ? icon('single')+'한 장씩 보기' : icon('compare')+'두 장 비교';
  viewport.querySelectorAll('.paper-frame').forEach(el=>observer.unobserve(el));
  const board=(id,side)=>`<div class="board">${pair?selector(id,side):''}${posterFrame(id)}</div>`;
  viewport.innerHTML=`<div class="spread">
    ${pair?board(left,'left'):''}${board(right,'right')}
    ${pair?'':`<aside>
      ${selector(right,'right')}
      <div class="annotation"><p class="kicker">${where}</p><h2>${title}</h2>
      <p>${benefit}</p><h3>살펴볼 점</h3><p>${tradeoff}</p></div>
      <button class="action blue" data-pair="${right}" data-left="${right==='original'?'emblem':'original'}">${icon('compare')}${right==='original'?'A안과 비교':'원본과 비교'}</button>
    </aside>`}
  </div>`;
  fit(viewport);
  $('status').textContent=(pair?'비교　':'')+label(right);
  toggleZoom(zoom,viewport.querySelector(side==='left'?'.board':'.board:last-of-type'));
}

function openPoster(id,compare=false,against) {
  right=id;
  left=against ?? (revisions.includes(id)||id==='original'?'emblem':bVariants.includes(id)?'around':'original');
  pair=compare;zoom=false;
  if(!viewer.open) viewer.showModal();
  render();
}
function move(step) {
  const series=earlier.includes(right)?earlier:versions;
  const options=series.filter(id=>!pair||id!==left);
  const i=right==='original'?(step>0?-1:0):options.indexOf(right);
  right=options[(i+step+options.length)%options.length];
  render('right');
}
document.addEventListener('click',e=>{
  const open=e.target.closest('[data-open]'), compare=e.target.closest('[data-pair]');
  if(open) openPoster(open.dataset.open);
  else if(compare) openPoster(compare.dataset.pair,true,compare.dataset.left);
});
$('mode').onclick=()=>{
  if(!pair&&left===right) left=right==='original'?'emblem':'original';
  pair=!pair;zoom=false;render();
};
$('zoomBtn').onclick=()=>toggleZoom(!zoom,viewport.querySelector('.board:last-of-type'));
viewport.addEventListener('click',e=>{if(e.target.closest('.paper-frame'))toggleZoom(!zoom,e.target.closest('.board'))});
$('previous').onclick=()=>move(-1);
$('nextBtn').onclick=()=>move(1);
viewport.addEventListener('change',e=>{
  const {value,dataset:{side}}=e.target;
  if(side==='left'){if(right===value)right=left;left=value}
  else {if(left===value)left=right;right=value}
  render(side);
  viewport.querySelector(`select[data-side="${side}"]`).focus({preventScroll:true});
});
viewer.addEventListener('keydown',e=>{
  if(e.target.tagName==='SELECT'||e.altKey||e.metaKey||e.ctrlKey) return;
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault();move(e.key==='ArrowLeft'?-1:1);
  }
});
let start;
viewport.addEventListener('touchstart',e=>{
  start=!zoom && e.touches.length===1 ? e.touches[0] : null;
},{passive:true});
viewport.addEventListener('touchend',e=>{
  if(!start||zoom)return;
  const dx=e.changedTouches[0].clientX-start.clientX;
  if(Math.abs(dx)>65 && Math.abs(e.changedTouches[0].clientY-start.clientY)<40) move(dx<0?1:-1);
  start=null;
});
viewer.addEventListener('close',()=>{
  viewport.querySelectorAll('.paper-frame').forEach(el=>observer.unobserve(el));
  viewport.replaceChildren();
});

// Use the same typeset pages in the gallery and on paper.
function printPages(list) {
  $('prints').innerHTML=list.map(posterFrame).join('');
}
window.addEventListener('beforeprint',()=>{
  if(!$('prints').children.length) printPages(viewer.open?(pair?[left,right]:[right]):['bFive']);
});
window.addEventListener('afterprint',()=>$('prints').replaceChildren());
$('printBtn').onclick=()=>window.print();
