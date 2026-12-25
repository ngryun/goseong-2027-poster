// 시안에서 공통으로 쓰는 문구. 원본과의 대조를 위해 번호순으로 관리한다.
const policies = [
  ['배움이 단단한', '학력', '기초·기본학력을 튼튼히 다지고 배움의 즐거움을 키워, 스스로 학습하며 삶을 가꾸어 갈 수 있는 힘을 기릅니다.', '서낭바위·주상절리', '오랜 시간 다져진 바위처럼', 'seonang_band'],
  ['꿈이 빛나는', '진로교육', '모든 학생이 자신의 꿈과 소질을 발견하고, 지역과 연계한 진로체험으로 저마다의 빛나는 길을 열어 갑니다.', '청간정·해맞이봉', '동해 위로 떠오르는 해처럼', 'cheonggan'],
  ['모두를 보듬는', '포용교육', '학습·정서·복지·다문화 등 학생 누구나 존중받으며 함께 어우러지도록 세심하게 살피고 따뜻하게 지원합니다.', '화진포·송지호', '바다와 민물을 품은 호수처럼', 'hwajinpo'],
  ['변화를 이끄는', '미래교육', 'AI·디지털 역량과 바른 인성을 고루 갖추어, 변화 속에서도 주도적으로 미래를 열어 가는 인재를 키웁니다.', '동해의 파도', '해안을 새로 빚어 가는 파도처럼', 'wave'],
  ['협력하며 소통하는', '교육공동체', '학생·교직원·학부모·지역사회가 서로 협력하며 소통하고, 함께 책임지고 함께 키우는 고성교육을 실현합니다.', '왕곡마을·금강소나무', '함께 살아온 마을, 함께 선 숲처럼', 'wanggok']
].map(([motto, name, text, place, simile, photo],i) => ({motto, name, text, place, simile, photo, no:'0'+(i+1)}));

const subtitle = '고성의 아이들과 지역을 위한 다섯 가지 약속';
const title = '고성교육 <span>5대 기본방향</span>';
const indicator = '변화하는 학교 희망주는 고성교육';
const slogan = `<img src="assets/slogan.png" alt="${indicator}">`;
const goalLine = content => `<div class="aims"><div><b>비전</b>평화로 여는 미래교육</div><div><b>지표</b>${content}</div></div>`;
const aims = goalLine(indicator);
const signature = `<footer class="sign">${slogan}<div><img src="assets/symbol.png" alt="고성교육 아이">강원특별자치도고성교육지원청</div></footer>`;
const credits = '<p class="credits">사진 &nbsp; 서낭바위·파도 고성군 환경과·문화관광 &nbsp; / &nbsp; 청간정·화진포 강원특별자치도·한국문화정보원 &nbsp; / &nbsp; 왕곡마을 국가유산청 국가유산포털 &nbsp; · &nbsp; 공공누리 제1유형</p>';

function rows(render) {
  return '<div class="directions">'+policies.map(p =>
    '<section class="field n'+p.no[1]+'">'+render(p)+'</section>').join('')+'</div>';
}
const topic = p => `<div class="topic"><small>${p.motto}</small><strong>${p.name}</strong></div>`;
const locationLine = p => `<div class="place"><b>${p.place}</b><span>${p.simile}</span></div>`;
const sheetArt = n => `<div class="spot spot${n}" aria-hidden="true"><img src="collection/art/islands.png" alt=""></div>`;
const photoArt = p => `<img class="scene" src="about/img/ph_${p.photo}.jpg" alt="">`;

function paper() {
  return `<header><div class="eyebrow"><b>2027</b>${subtitle}</div>
    <h2>${title}</h2>${aims}</header>
    <div class="cutouts">
      <img class="art" src="collection/art/paper.png" alt="색종이로 겹겹이 빚은 바위와 해돋이, 호수와 파도, 마을">
      ${rows(p => `<div class="copy"><div class="line"><i>${p.no}</i>${topic(p)}</div>
      <p>${p.text}</p>${locationLine(p)}</div>`)}
    </div>${signature}`;
}

function islands() {
  return `<header><div class="eyebrow"><b>2027</b>${subtitle}</div>
    <h2>${title}</h2>${aims}</header>
    <div class="walk">
      <svg viewBox="0 0 1000 1110" aria-hidden="true">
        <path d="M160 213Q207 116 375 105 M625 105Q793 116 840 213 M160 593Q148 713 195 754 M840 593Q852 713 805 754 M412 795Q500 835 588 795" fill="none" stroke="#92bdce" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="2 9"/>
      </svg>
      <div class="kids"><img class="insignia" src="assets/symbol.png" alt="고성교육 아이">${sheetArt(6)}</div>
      ${rows(p => `${sheetArt(p.no[1])}<div class="line"><i>${p.no}</i>${topic(p)}</div>
        <p>${p.text}</p>${locationLine(p)}`)}
    </div>${signature}`;
}

function coast() {
  return `<header><div class="eyebrow"><b>2027</b>${subtitle}</div>
    <h2>${title}</h2></header>
    <img class="panorama" src="collection/art/coast.png" alt="고성의 다섯 풍경이 어우러진 해안에서 바다를 바라보는 두 아이">
    ${aims}${rows(p => `<i>${p.no}</i>${topic(p)}
      <div class="body"><p>${p.text}</p>${locationLine(p)}</div>`)}${signature}`;
}

function ink() {
  return `<img class="art" src="collection/art/ink.png" alt="동해의 일출과 소나무, 해안 절벽을 그린 수묵화">
    <header><div class="eyebrow"><b>2027</b>${subtitle}</div>
    <h2>${title}</h2>${aims}</header>
    ${rows(p => `<div class="line"><i>${p.no}</i>${topic(p)}</div>
      <p>${p.text}</p>${locationLine(p)}`)}${signature}`;
}

function photos() {
  return `<div class="directions">
    <header><div class="date">2027</div>
      <h2>고성교육 <span>5대<br>기본방향</span></h2>
      <p>고성의 아이들과 지역을 위한<br>다섯 가지 약속</p>${aims}</header>
    ${policies.map(p => `<section class="field n${p.no[1]}">
      <div class="landmark">${photoArt(p)}${topic(p)}</div>
      <div class="caption"><i>${p.no}</i>${locationLine(p)}</div><p>${p.text}</p>
    </section>`).join('')}
  </div>${credits}${signature}`;
}

function night() {
  // A line across the central gutter joins the five stars without crossing type.
  const points = [[482,273],[518,421],[482,569],[518,717],[482,865]];
  return `<img class="art" src="collection/art/night.png" alt="별 아래에서 바다를 비추는 등대">
    <header><div class="eyebrow"><b>2027</b>${subtitle}</div><h2>${title}</h2>${aims}</header>
    <svg class="sky" viewBox="0 0 1000 1060" aria-hidden="true">
      <polyline points="${points.join(' ')}" fill="none" stroke="#b5cced" stroke-width="1.5" opacity=".68"/>
      ${Array.from({length:84},(_,i)=>`<circle cx="${(i*479+65)%982+9}" cy="${(i*157+13)%1022+14}" r="${i%5===2?1.7:.95}" fill="#faedbc" opacity="${.18+i%4*.15}"/>`).join('')}
      ${points.map(([x,y],i)=>`<g class="n${i+1}" transform="translate(${x},${y})">
        <path class="spark" d="M0 -29Q2 -3 22 0Q2 3 0 29Q-2 3 -22 0Q-2 -3 0 -29Z"/>
        <path transform="rotate(45) scale(.53)" fill="#fff" d="M0 -26Q2 -3 22 0Q2 3 0 26Q-2 3 -22 0Q-2 -3 0 -26Z"/>
      </g>`).join('')}
    </svg>
    ${rows(p => `<div class="line"><i>${p.no}</i>${topic(p)}</div><p>${p.text}</p>${locationLine(p)}`)}${signature}`;
}

const posterTypes = {
  paper, islands, photos, coast, ink, night,
  original: () => '<img src="2027_고성교육_5대기본방향_포스터_v14_비전강조.png" alt="2027 고성교육 5대 기본방향 v14 원안">'
};
function posterFrame(id) {
  return `<div class="paper-frame"><article class="sheet ${id}">${posterTypes[id]()}</article></div>`;
}
