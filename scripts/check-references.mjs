import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import references from '../dist/data/references.js';
import {assets} from '../dist/data/illustrations.js';
import {referenceArticleHTML,isReferenceRoute} from '../dist/reference-guide.js';
import {navigationHTML} from '../dist/views.js';
import {parseGuideRoute} from '../dist/guide-links.js';

assert.deepEqual(references,JSON.parse(await readFile('content/references.json','utf8')));
assert.equal(new Set(references.map(p=>p.id)).size,references.length);
assert.ok(!isReferenceRoute('reference-does-not-exist'));
assert.match(referenceArticleHTML('reference'),/눈과 안면부 해부학/);
for(const page of references){
  assert.ok(isReferenceRoute(parseGuideRoute(`#/${page.id}`).topicId));
  const html=referenceArticleHTML(page.id),nav=navigationHTML(page.id,()=> '');
  assert.equal((html.match(/<figure\b/g)||[]).length,page.figures.length);
  assert.ok(nav.includes(`href="#/${page.id}" aria-current="page"`));
  assert.ok(nav.includes('class="nav-group reference-nav" open'));
  assert.ok(!/<img[^>]+src="https?:/i.test(html));
  for(const f of page.figures){assert.ok(assets[f.assetId]);assert.match(html,new RegExp(assets[f.assetId].src.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')));assert.ok(f.terms.every(t=>t.length===3&&t.every(Boolean)));}
}
for(const file of ['dist/reference-guide.js','dist/data/references.js'])execFileSync(process.execPath,['--check',file]);
console.log(`PASS: ${references.length} anatomy references, active navigation, local illustrations, Korean terms and related routes`);
