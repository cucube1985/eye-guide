import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import topics from '../dist/data/topics.js';
import {assets,topicImages} from '../dist/data/illustrations.js';
import {imageGalleryHTML} from '../dist/image-gallery.js';

function dimensions(bytes){
  if(/^GIF8[79]a$/.test(bytes.subarray(0,6).toString()))return [bytes.readUInt16LE(6),bytes.readUInt16LE(8)];
  if(bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])))return [bytes.readUInt32BE(16),bytes.readUInt32BE(20)];
  if(bytes[0]===255&&bytes[1]===216){
    let offset=2;
    while(offset<bytes.length-9){
      if(bytes[offset++]!==255)continue;
      while(bytes[offset]===255)offset++;
      const marker=bytes[offset++];
      if(marker===0xd9||marker===0xda)break;
      if(marker===1||(marker>=0xd0&&marker<=0xd7))continue;
      const length=bytes.readUInt16BE(offset);
      if([0xc0,0xc1,0xc2,0xc3,0xc5,0xc6,0xc7,0xc9,0xca,0xcb,0xcd,0xce,0xcf].includes(marker))return [bytes.readUInt16BE(offset+5),bytes.readUInt16BE(offset+3)];
      if(length<2)break;offset+=length;
    }
  }
  throw new Error('Unsupported or invalid image file');
}
function gifFrameCount(bytes){
  let offset=13+((bytes[10]&128)?3*(2**((bytes[10]&7)+1)):0),frames=0;
  const skipBlocks=()=>{while(offset<bytes.length){const length=bytes[offset++];if(!length)return;offset+=length;}throw Error('Truncated GIF blocks');};
  while(offset<bytes.length){
    const block=bytes[offset++];
    if(block===0x3b)return frames;
    if(block===0x21){offset++;skipBlocks();}
    else if(block===0x2c){frames++;const packed=bytes[offset+8];offset+=9;if(packed&128)offset+=3*(2**((packed&7)+1));offset++;skipBlocks();}
    else throw Error('Invalid GIF block');
  }
  throw Error('GIF trailer missing');
}
let placements=0;
for(const asset of Object.values(assets)){
  const bytes=await readFile('dist/'+asset.src.replace(/^\.\//,''));
  assert.equal(createHash('sha256').update(bytes).digest('hex'),asset.sha256,`${asset.id}: asset hash changed`);
  assert.deepEqual(dimensions(bytes),[asset.width,asset.height],`${asset.id}: image dimensions differ`);
  assert.ok(bytes.length<5*1048576,`${asset.id}: unnecessarily large image`);
  if(asset.animated){
    assert.equal(gifFrameCount(bytes),asset.animationFrames,`${asset.id}: GIF frames changed`);
    assert.ok(asset.animationFrames>1,`${asset.id}: animation is static`);
    assert.match(asset.posterSrc,/^\.\/images\/[a-z0-9-]+\.png$/);
    const poster=await readFile('dist/'+asset.posterSrc.replace(/^\.\//,''));
    assert.equal(createHash('sha256').update(poster).digest('hex'),asset.posterSha256,`${asset.id}: poster changed`);
    assert.deepEqual(dimensions(poster),[asset.width,asset.height]);
  }
  for(const key of ['author','originalTitle','license','licenseUrl','sourceUrl','checked','changes','alt','caption'])assert.ok(asset[key],`${asset.id}: missing attribution or explanation ${key}`);
}
for(const t of topics){
  assert.ok(topicImages[t.id]?.items.length||topicImages[t.id]?.visualId,`${t.id}: no visual`);
  const html=imageGalleryHTML(t.id);
  assert.equal((html.match(/<figure\b/g)||[]).length,topicImages[t.id].items.length);
  assert.equal((html.match(/<img\b/g)||[]).length,topicImages[t.id].items.length);
  assert.ok(!/<img[^>]+src="https?:/i.test(html),'Serve licensed copies locally');
  if(topicImages[t.id].items.length){assert.match(html,/class="image-credit"/);assert.match(html,/data-image-id=/);}
  if(topicImages[t.id].visualId)assert.match(html,/class="education-credit"/);
  placements+=topicImages[t.id].items.length;
  for(const group of topicImages[t.id].sectionGroups || []){
    assert.ok(t.sections.some(s=>s.title===group.sectionTitle),`${t.id}: figure section missing`);
    const sectionHTML=imageGalleryHTML(t.id,group.sectionTitle);
    const expected=topicImages[t.id].sectionGroups.filter(g=>g.sectionTitle===group.sectionTitle).reduce((n,g)=>n+g.items.length,0);
    assert.equal((sectionHTML.match(/<figure\b/g)||[]).length,expected,`${t.id}: section figures not rendered`);
    assert.match(sectionHTML,group.items.length?/class="image-credit"/:/class="education-credit"/);
    placements+=group.items.length;
  }
}
const credits=await readFile('IMAGE_CREDITS.md','utf8');
for(const a of Object.values(assets)){assert.ok(credits.includes(a.sourceUrl));assert.ok(credits.includes(a.license));}
console.log(`PASS: ${Object.keys(assets).length} licensed images, ${placements} placements in ${topics.length} guides, credits, file integrity and dimensions`);
for(const topic of topics){
  const cartoon=await readFile(`dist/images/cards/${topic.id}.svg`,'utf8');
  assert.match(cartoon,/<svg[^>]+viewBox="0 0 320 180"/);
  assert.ok(cartoon.includes(topic.title.replaceAll('&','&amp;').replaceAll('<','&lt;')),`${topic.id}: card artwork title mismatch`);
  assert.ok(!/<(?:script|foreignObject)\b|https?:\/\/(?!www\.w3\.org\/2000\/svg)/.test(cartoon),`${topic.id}: unexpected remote or active SVG content`);
}
console.log(`PASS: ${topics.length} local cartoon card images, topic mapping and SVG structure`);
