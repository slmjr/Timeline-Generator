// Optional offline smoke test. Requires Playwright and a local Chromium browser.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { pathToFileURL } = require('node:url');
const { resolve } = require('node:path');
const { readFile } = require('node:fs/promises');

async function run() {
  const browser = await chromium.launch({ channel: process.env.TIMELINE_BROWSER || 'chrome' });
  try {
    const url = pathToFileURL(resolve(__dirname, '../index.html')).href;
    const page = await browser.newPage({ viewport: { width: 1366, height: 800 }, colorScheme: 'light' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) });
    page.on('request', request => { if (/^https?:/.test(request.url())) errors.push(request.url()) });
    page.setDefaultTimeout(3500);
    await page.context().setOffline(true);
    const get = sel => page.locator(sel).first();
    const click = sel => get(sel).click();
    const text = sel => get(sel).innerText();
    const fill = (sel, value) => get(sel).fill(value);
    const count = sel => page.locator(sel).count();
    const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem('timelineGenerator.v2')));
    const setFile = (name, content) => get('#timelineFileInput').setInputFiles({
      name, mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(content))
    });
    const view = name => click('.view-button[data-view='+name+']');
    const add = async (title,date,precision='auto',end='') => {
      await click('#addEventShortcut');
      await fill('#eventTitle',title);
      await fill('#eventDate',date);
      await get('#eventPrecision').selectOption(precision);
      if (end) await fill('#eventEndDate',end);
      await click('#eventForm [type=submit]');
      await get('#toolPanel').waitFor({state:'hidden'});
    };
    await page.goto(url);
    assert.equal(await saved(),null);
    assert.equal(await count('.event-card'),12);
    await click('[data-jump="2021"]');
    await page.waitForFunction(() => document.querySelector('[aria-current]')?.dataset.jump==='2021');
    await click('[data-category=travel]');
    assert.equal(await count('.event-card'),3);
    await click('#storyBtn');
    assert.equal(await text('#storyIndex'),'1 / 3');
    await page.keyboard.press('ArrowRight');
    assert.equal(await text('#storyIndex'),'2 / 3');
    assert.equal(await get('#playBtn').getAttribute('aria-label'),'Play');
    await page.keyboard.press('Escape');
    await click('[data-clear=all]');
    await click('#milestonesBtn');
    assert.equal(await count('.event-card'),5);
    await click('#milestonesBtn');
    await view('atlas');
    await click('.atlas-event.cluster');
    assert.equal(await get('#atlasZoomRange').inputValue(),'1');
    await click('#fitBtn');
    assert.equal(await get('#atlasZoomRange').inputValue(),'0');
    await view('chronology');
    await fill('#quickSearch','No such memory');
    assert(await get('#noResults').isVisible());
    await click('#resetBtn');
    assert.equal(await saved(),null);
    await add('First memory','2017-06-15');
    assert.equal((await saved()).events.length,1);
    await click('#renameBtn');
    await fill('#projectName','Test archive');
    await click('.cover-preview.plain');
    await click('#saveNameBtn');
    await add('Month','August 2017');
    await add('Year','2018');
    await add('Around','circa 2019');
    await add('Undated','','unknown');
    await add('Range','2016','auto','2019');
    await page.reload();
    assert.equal(await text('#timelineHeading'),'Test archive');
    assert.deepEqual((await saved()).events.map(e=>e.precision),['year','day','month','year','approximate','unknown']);
    await click('.event-card');
    await fill('#editTitle','Discard this change');
    await click('#editForm .button[data-dismiss]');
    assert.equal((await saved()).events[0].title,'Range');
    await click('.event-card');
    await fill('#editTitle','Edited');
    await click('#saveEditBtn');
    await click('.event-card');
    page.once('dialog', dialog => dialog.accept());
    await click('#deleteEventBtn');
    assert.equal(await count('.event-card'),5);
    await click('#undoBtn');
    assert.equal((await saved()).events[0].title,'Edited');
    await click('#redoBtn');
    assert.equal(await count('.event-card'),5);
    await click('#undoBtn');
    await click('#exploreHeaderBtn');
    await fill('#filterFrom','2017');
    await fill('#filterTo','2017');
    await click('#closePanelBtn');
    assert.equal(await count('.event-card'),3);
    await click('[data-clear=all]');
    await view('lanes');
    assert.equal(await count('.lane-event'),6);
    await view('chronology');
    console.log('Passed: sample isolation, story, navigation, dates, editing, filters, persistence, history.');
    const openImport = () => click('.tool-rail [data-open-panel=import]');
    await openImport();
    await fill('#bulkText','Pasted | 2019 | Note | Work\nSkip | wrong\nDeselect | 2018');
    await click('#previewBulkBtn');
    assert.equal(await count('.candidate'),2);
    await page.locator('.candidate-check').last().uncheck();
    await fill('.candidate-title','Reviewed');
    await fill('.candidate-date','not a date');
    await click('#importCandidatesBtn');
    assert.equal((await saved()).events.length,6);
    await fill('.candidate-date','2020-02-29');
    await click('#importCandidatesBtn');
    assert.equal((await saved()).events.length,7);
    for (const fixture of ['timeline-sample.csv','calendar-sample.ics','journal-sample.md']) {
      await openImport();
      const journal = fixture.endsWith('.md');
      await get(journal?'#journalFileInput':'#timelineFileInput').setInputFiles(resolve(__dirname, '../tests/fixtures/'+fixture));
      if (journal) await click('#extractJournalBtn');
      await get('#reviewDialog').waitFor();
      assert.equal(await count('.candidate'),journal?3:fixture.endsWith('.csv')?2:1);
      await click('#importCandidatesBtn');
    }
    const original = await saved();
    assert.equal(original.events.length,13);
    assert(original.events.find(e=>e.title==='Reviewed').source.excerpt);
    let backup;
    for (const format of ['markdown','csv','json']) {
      await click('#exportBtn');
      const download = page.waitForEvent('download');
      await click('[data-export='+format+']');
      const data = await readFile(await (await download).path(),'utf8');
      assert(data.includes('Reviewed'));
      if (format==='json') backup=JSON.parse(data);
    }
    assert.deepEqual(backup.events,original.events);
    assert.equal(backup.settings.cover,'plain');
    await openImport();
    await setFile('backup.json',backup);
    await click('#mergeBtn');
    assert.equal(await count('.candidate-check:checked'),0);
    await get('.candidate-check').check();
    await click('#importCandidatesBtn');
    assert.equal(new Set((await saved()).events.map(e=>e.id)).size,14);
    await openImport();
    await setFile('backup.json',backup);
    await click('#restoreBtn');
    assert.deepEqual((await saved()).events,original.events);
    assert.equal(await get('body').getAttribute('data-cover'),'plain');
    await click('#undoBtn');
    assert.equal((await saved()).events.length,14);
    await click('#redoBtn');
    assert.equal((await saved()).events.length,13);
    await view('lanes');
    await fill('#quickSearch','Reviewed');
    await page.pdf();
    assert.equal(await count('.event-card'),1);
    assert.equal(await text('.event-card h3'),'Reviewed');
    await view('chronology');
    await click('[data-clear=all]');
    console.log('Passed: reviewed imports, local extraction, duplicate IDs, exports, filtered print, backup restore & undo.');
    const history = {project:{name:'Long history'},events:[
      ...Array.from({length:43},(_,i)=>({title:'Event '+i,date:String(1900+i*2),category:'work'})),
      {title:'Not dated',dateLabel:'Unknown date',precision:'unknown'},
      ...Array.from({length:8},(_,i)=>({title:'Similar date '+i,date:'2002-01-0'+(i+1),category:'work'})),
      {title:'Matching date',date:'2002-01-01',category:'work'}
    ]};
    await openImport();
    await setFile('history.json',history);
    await click('#restoreBtn');
    await view('lanes');
    assert.equal(await count('.lane-event'),history.events.length);
    await view('atlas');
    await get('#atlasViewport').focus();
    for (let level=1;level<=4;level++){
      await page.keyboard.press('+');
      assert.equal(await get('#atlasZoomRange').inputValue(),String(level));
    }
    const collisions = await page.locator('.atlas-event').evaluateAll(nodes=>{
      const rects=nodes.map(node=>node.getBoundingClientRect());
      return rects.some((a,i)=>rects.slice(i+1).some(b=>a.left<b.right&&b.left<a.right&&a.top<b.bottom&&b.top<a.bottom));
    });
    assert.equal(collisions,false);
    await click('.atlas-event.cluster');
    assert.equal(await count('.atlas-cluster-item'),2);
    await page.keyboard.press('Escape');
    await click('#fitBtn');
    await view('chronology');
    await click('#moreBtn');
    await click('#themeBtn');
    assert.equal(await get('html').getAttribute('data-theme'),'dark');
    await page.setViewportSize({width:390,height:844});
    await click('#storyBtn');
    await page.keyboard.press('Escape');
    await add('Phone entry','2025');
    await page.reload();
    assert.equal((await saved()).events.length,history.events.length+1);
    assert.equal(await get('html').getAttribute('data-theme'),'dark');
    for(const width of [320,390,620,768,900,1024,1440]){
      await page.setViewportSize({width,height:780});
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Overflow at '+width);
    }
    await page.evaluate(()=>{
      localStorage.removeItem('timelineGenerator.v2');
      localStorage.setItem('timelineGenerator',JSON.stringify({events:[{title:'Legacy event',date:'2000'}]}));
    });
    await page.reload();
    assert.equal((await saved()).events[0].title,'Legacy event');
    await page.evaluate(()=>localStorage.setItem('timelineGenerator.v2','broken data'));
    await page.reload();
    assert.equal(await page.evaluate(()=>localStorage.getItem('timelineGenerator.v2')),'broken data');
    assert.deepEqual(errors,[]);
    console.log('Passed: long timelines, dense Atlas, theme, mobile, legacy migration, corrupt storage and zero online requests.');
  } finally {
    await browser.close();
  }
}
run().catch(error=>{console.error(error);process.exitCode=1});
