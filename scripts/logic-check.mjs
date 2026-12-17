import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const root=new URL('../',import.meta.url);
const source=await readFile(new URL('src/app.js',root),'utf8');
const makeStorage=()=>{const values=new Map();return{getItem:key=>values.get(key)??null,setItem:(key,value)=>values.set(key,String(value)),removeItem:key=>values.delete(key)}};
const documentStub={addEventListener(){}};
const expose='\nreturn {parseHumanDate,normalizeEvent,normalizeState,parseBulk,parseCSV,parseICS,localJournalExtraction,safeEndpoint,callAIExtraction,eventMoment,endOfPeriod,lastDate,dedupeCandidates,niceAtlasStep,clusterAtlasEvents};';
const localStore=makeStorage(),sessionStore=makeStorage();
const logic=new Function('localStorage','sessionStorage','document',source+expose)(localStore,sessionStore,documentStub);

assert.deepEqual(logic.parseHumanDate('circa 1998'),{date:'1998-01-01',precision:'approximate',label:'circa 1998'});
assert.deepEqual(logic.parseHumanDate('Unknown date'),{date:'',precision:'unknown',label:'Unknown date'});
assert.equal(logic.parseHumanDate('2023-02-29'),null);
assert.equal(logic.parseHumanDate('not a date'),null);
assert.equal(logic.parseHumanDate('2024-04-05T23:10:00.000Z').date,'2024-04-05');
assert.equal(logic.normalizeEvent(null),null);
assert.equal(logic.parseHumanDate('','unknown').precision,'unknown');
assert.equal(logic.parseHumanDate('0004-02-29').date,'0004-02-29');
assert.equal(logic.parseHumanDate('0099-02-29'),null);
assert.equal(logic.endOfPeriod('2024-02-01','February 2024'),'2024-02-29');
assert.equal(logic.lastDate(logic.normalizeEvent({title:'Period',date:'2019',endDate:'2022'})),'2022-12-31');
assert.equal(logic.normalizeState({settings:{atlasCenter:null}}).settings.atlasCenter,null);
const repeat={title:'Repeated',date:'2023',id:'same'};
const repeated=logic.normalizeState({events:[repeat,repeat]});
assert.equal(new Set(repeated.events.map(e=>e.id)).size,2);
assert.equal(logic.dedupeCandidates([{title:'卒業',date:'2025'},{title:'入学',date:'2025'}]).length,2);
assert.equal(logic.normalizeEvent({title:'Undated memory',dateLabel:'Unknown date',precision:'unknown'}).precision,'unknown');
assert.equal(logic.normalizeState({settings:{view:'broken',atlasZoom:99}}).settings.view,'chronology');
assert.equal(logic.normalizeState({settings:{view:'atlas',atlasZoom:99}}).settings.atlasZoom,4);

const pasted=logic.parseBulk('Valid | June 2010 | Note | Education\nInvalid | not a date | Omit | Work','fixture');
assert.equal(pasted.length,1);
assert.equal(pasted[0].category,'education');

const csv=await readFile(new URL('tests/fixtures/timeline-sample.csv',root),'utf8');
const csvEvents=logic.parseCSV(csv,'timeline-sample.csv');
assert.equal(csvEvents.length,2);
assert.equal(csvEvents[0].importance,5);
assert.deepEqual(csvEvents[0].tags,['art','milestone']);

const ics=await readFile(new URL('tests/fixtures/calendar-sample.ics',root),'utf8');
assert.equal(logic.parseICS(ics,'calendar-sample.ics')[0].date,'2025-05-06');

const journal=await readFile(new URL('tests/fixtures/journal-sample.md',root),'utf8');
const journalEvents=logic.localJournalExtraction([{name:'journal-sample.md',text:journal}]);
assert.equal(journalEvents.length,3);
assert.ok(journalEvents.some(event=>event.title.startsWith('Moved into a new apartment')));
assert.ok(journalEvents.every(event=>event.source.kind==='local'));

assert.equal(logic.safeEndpoint('https://example.com/v1/chat/completions'),true);
assert.equal(logic.safeEndpoint('http://127.0.0.1:8080/v1/chat/completions'),true);
assert.equal(logic.safeEndpoint('http://example.com/v1/chat/completions'),false);

const atlasEvents=[
  {id:'a',title:'First',date:'2001-01-01',category:'personal',importance:3,isMilestone:false,isChapter:false},
  {id:'b',title:'Second',date:'2003-06-01',category:'personal',importance:5,isMilestone:true,isChapter:false},
  {id:'c',title:'Work',date:'2003-06-01',category:'work',importance:3,isMilestone:false,isChapter:false}
];
assert.equal(logic.eventMoment(atlasEvents[0]),2001);
assert.equal(logic.niceAtlasStep(82),20);
const wholeLifeClusters=logic.clusterAtlasEvents(atlasEvents,{level:0,minYear:2000});
assert.equal(wholeLifeClusters.length,2);
assert.equal(wholeLifeClusters.find(cluster=>cluster.category==='personal').lead.id,'b');
assert.equal(logic.clusterAtlasEvents(atlasEvents,{level:4,minYear:2000}).length,3);
const january=['2022-01-01','2022-01-01','2022-01-02'].map(date=>({...atlasEvents[0],date}));
assert.deepEqual(logic.clusterAtlasEvents(january,{level:4,minYear:2020}).map(g=>g.items.length),[2,1]);

sessionStore.setItem('timelineGenerator.provider.v1',JSON.stringify({type:'openai',endpoint:'https://api.openai.com/v1/chat/completions',model:'test-model',remember:false}));
sessionStore.setItem('timelineGenerator.provider.v1.openai.key','test-key');
let capturedRequest;
const originalFetch=globalThis.fetch;
try{
  globalThis.fetch=async(endpoint,options)=>{capturedRequest={endpoint,options};return{ok:true,json:async()=>({choices:[{message:{content:'[{"title":"Changed careers","date":"2021","dateLabel":"2021","precision":"year","description":"A supported transition.","category":"work","importance":4,"confidence":0.9,"sourceFile":"journal.md","sourceExcerpt":"In 2021 I changed careers."}]'}}]})}};
  const proposed=await logic.callAIExtraction([{name:'journal.md',text:'In 2021 I changed careers.'}]);
  const requestBody=JSON.parse(capturedRequest.options.body);
  assert.equal(capturedRequest.endpoint,'https://api.openai.com/v1/chat/completions');
  assert.equal(capturedRequest.options.headers.Authorization,'Bearer test-key');
  assert.equal(requestBody.model,'test-model');
  assert.ok(requestBody.messages[1].content.includes('In 2021 I changed careers.'));
  assert.equal(proposed[0].title,'Changed careers');
  assert.equal(proposed[0].source.kind,'ai');
}finally{
  globalThis.fetch=originalFetch;
}

console.log('Logic checks passed: dates, imports, journal extraction, Atlas clustering, provider routing, and endpoint safety.');
