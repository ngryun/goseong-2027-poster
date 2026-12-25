// Scalable emblems. Policy names, body copy and ordering come from posters.js.
function mark(file,description,fragment='') {
  return `<img class="mark" src="collection/marks/${file}.svg${fragment}" alt="${description}">`;
}
const landscape = (p,fragment='') => mark(p.no+'-'+['rock','sun','lake','wave','village'][Number(p.no)-1],p.place,fragment);
const office = '강원특별자치도고성교육지원청';
const child = '<img src="assets/symbol.png" alt="고성교육 아이">';
const imprint = `<footer class="imprint">${child}${office}</footer>`;

function listPoster(heading,footer,goals=aims) {
  return `<div class="mono landscape-list">
  <header>
    ${heading}
    <h2>5대 기본방향</h2>
    <p>${subtitle}</p>
    ${goals}
  </header>
  ${rows(p=>`<div class="cut">${landscape(p)}<b>${p.place}</b></div>
    <div class="writing"><div class="line"><i>${p.no}</i>${topic(p)}</div>
    <p>${p.text}</p><div class="verse">${p.simile}</div></div>`)}
  ${footer}
</div>`;
}

const yearLine = '<div class="year">2027 고성교육</div>';
const officeLine = `<footer class="imprint name-only">${office}</footer>`;
posterTypes.emblem = () => listPoster(mark('pavilion','청간정과 바다')+yearLine,imprint);
posterTypes.aInline = () => listPoster(`<div class="identity">${child}${yearLine}</div>`,officeLine,goalLine(slogan));
posterTypes.aStacked = () => listPoster(child+yearLine,officeLine,goalLine(slogan));

const radialHeading = (p,fragment) => `${landscape(p,fragment)}
  <div class="line"><div class="topic"><small><i>${p.no}</i>${p.motto}</small><strong>${p.name}</strong></div></div>`;
function aroundPoster(fragment='',goals=aims,heading=radialHeading,layout='') {
  return `<div class="mono radial ${layout}">
  <header>
    <div class="year">2027</div><h2>${title}</h2>
    <p>${subtitle}</p>${goals}
  </header>
  <div class="hub">${child}</div>
  ${rows(p=>`${heading(p,fragment)}<p>${p.text}</p>${locationLine(p)}`)}
  <footer class="imprint">${office}</footer>
</div>`;
}
posterTypes.around = () => aroundPoster();
posterTypes.bBlue = () => aroundPoster('',goalLine(slogan));
posterTypes.bMarks = posterTypes.bTitles = () => aroundPoster('#color');
posterTypes.bBrand = () => aroundPoster('#brand',goalLine(slogan));
posterTypes.bSolid = () => aroundPoster('#solid',goalLine(slogan));

// B6 keeps the original one-line indicator, with v14's three text colors.
const v14Indicator = indicator.replace(/변화|희망|고성/g,word=>`<em>${word}</em>`);
const numberedPoster = () => aroundPoster('',goalLine(`<span>${v14Indicator}</span>`),p=>
  `<div class="vista"><i>${p.no}</i>${landscape(p)}</div>
   <div class="line">${topic(p)}</div>`,'numbered');
for (const id of ['bFocus','bLight','bMist','bMotto','bFive']) posterTypes[id] = numberedPoster;

posterTypes.shore = () => `<div class="mono">
  <header>
    <div class="year">2027 고성교육</div><h2>5대 기본방향</h2><p>${subtitle}</p>
    ${mark('horizon','청간정 앞바다와 마을의 수평선','#reverse')}
  </header>
  ${aims}
  ${rows(p=>`<i>${p.no}</i>${topic(p)}<div class="writing">
    <p>${p.text}</p>${locationLine(p)}</div>`)}
  ${imprint}
</div>`;
