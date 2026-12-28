import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const code=readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];
const el={},data=new Map();
const dom={getElementById:id=>el[id]??={}};
const ctx=vm.createContext({document:dom,localStorage:{getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v)},structuredClone});
vm.runInContext(code,ctx);
const a=ctx.demo();
ctx.validate(a);
assert.equal(a.schedule.length,22);
assert.equal(a.schedule.at(-1).process,'Closing meeting');
for(const update of [{evidence:'E-015'},{owner:''},{due:''},{status:'Closed'},{status:'No action'}]){
 let d=structuredClone(a); Object.assign(d.findings[0],update);assert.throws(()=>ctx.validate(d));
}
const d=structuredClone(a);d.schedule[1].start='09:10';assert.throws(()=>ctx.validate(d));
Object.assign(a.findings[0],{status:'Closed',verification:'Sampled next three lots',verifier:'Reviewer',verified:a.plan.date,correction:'Record restored',cause:'Checklist gap',action:'Added release review'});
ctx.validate(a);
a.plan.name='<Demo>';
ctx.commit(a,'Created',true);
assert.ok(el.content.innerHTML.includes('&lt;Demo&gt;'));
ctx.commit(a,'Imported',true);
assert.equal(JSON.parse([...data.values()][0]).length,2);
vm.runInNewContext(code,{document:dom,localStorage:ctx.localStorage});
assert.equal(el.choose.hidden,false);
console.log('PASS schedule, overlapping sessions, evidence references, NCR closure, text encoding, import and reload');
