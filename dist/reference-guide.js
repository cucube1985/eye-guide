import references from './data/references.js';
import topics from './data/topics.js';
import {assets} from './data/illustrations.js';
import {referenceGalleryHTML} from './image-gallery.js';

const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const referencePage=id=>references.find(p=>p.id===id);
export const isReferenceRoute=id=>id==='reference'||!!referencePage(id);
export function referenceNavigationHTML(currentId){
  return `<details class="nav-group reference-nav" ${isReferenceRoute(currentId)?'open':''}><summary><span class="nav-symbol" aria-hidden="true">▤</span>참고<span class="nav-count">${references.length}</span></summary><div class="nav-items"><a class="nav-item ${currentId==='reference'?'active':''}" href="#/reference" ${currentId==='reference'?'aria-current="page"':''}>해부학 그림 모아보기</a>${references.map(p=>`<a class="nav-item ${currentId===p.id?'active':''}" href="#/${p.id}" ${currentId===p.id?'aria-current="page"':''}>${escape(p.shortTitle)}</a>`).join('')}</div></details>`;
}
const cards=currentId=>`<nav class="reference-links" aria-label="해부학 참고 항목">${references.map(p=>`<a href="#/${p.id}" ${currentId===p.id?'aria-current="page"':''}>${escape(p.shortTitle)}</a>`).join('')}</nav>`;
const sourceNote=()=>`<details class="reference-source-note"><summary>그림의 출처와 이용 안내</summary><p>OpenStax의 공개 이용 허락 도판과 저작권 보호기간이 만료된 Gray·Sobotta의 고전 도판을 사용했습니다. 고전 그림은 일부 용어가 현재와 다르므로 한국어 설명을 함께 보세요. 사람마다 구조와 모습에 차이가 있습니다.</p><p>Ciba/Netter 도판은 별도 재사용 허락이 필요합니다. <a href="https://www.netterimages.com/" target="_blank" rel="noopener noreferrer">Netter 공식 그림 자료 ↗</a> · <a href="https://www.elsevier.support/netterimages/answer/how-do-i-obtain-a-copyright-or-license-for-a-netter-imageillustration" target="_blank" rel="noopener noreferrer">이용허락 안내 ↗</a></p></details>`;
export function referenceArticleHTML(id){
  const page=referencePage(id);
  if(!page)return `<article class="reference-guide"><a class="back-link" href="#/">← 전체 안내로</a><header class="article-heading"><span class="article-tag">참고 · ANATOMY</span><h1>눈과 안면부 해부학</h1><p class="article-summary">눈꺼풀과 안구, 눈을 둘러싼 구조를 그림으로 살펴보세요.</p></header><div class="reference-card-grid">${references.map(p=>{const a=assets[p.figures[0].assetId];return `<a class="reference-card" href="#/${p.id}"><img src="${escape(a.src)}" width="${a.width}" height="${a.height}" alt="" loading="lazy"><h2>${escape(p.title)}</h2><p>${escape(p.intro)}</p><span>그림과 용어 보기 ↗</span></a>`;}).join('')}</div>${sourceNote()}</article>`;
  const related=(page.related||[]).map(id=>topics.find(t=>t.id===id)).filter(Boolean);
  return `<article class="reference-guide"><div class="article-actions"><a class="back-link" href="#/reference">← 해부학 그림 모아보기</a><button class="secondary-button" id="print-reference">인쇄</button></div><header class="article-heading"><span class="article-tag">참고 · ANATOMY</span><h1>${escape(page.title)}</h1><p class="article-summary">${escape(page.intro)}</p></header>${cards(id)}${page.figures.map((f,i)=>`<div class="reference-plate">${referenceGalleryHTML({heading:f.heading,intro:f.intro,items:[{assetId:f.assetId}]},`reference-figure-${i}`)}<section class="reference-terms" aria-labelledby="reference-terms-${i}"><h2 id="reference-terms-${i}">그림 속 용어 · 한국어로 보기</h2><dl>${f.terms.map(([en,ko,meaning])=>`<div><dt>${escape(ko)}<small>${escape(en)}</small></dt><dd>${escape(meaning)}</dd></div>`).join('')}</dl></section></div>`).join('')}${related.length?`<section class="related"><h2>함께 읽을 질환 안내</h2><div class="related-links">${related.map(t=>`<a href="#/${t.id}">${escape(t.title)} ↗</a>`).join('')}</div></section>`:''}${sourceNote()}</article>`;
}
