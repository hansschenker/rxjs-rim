import { readFileSync } from 'node:fs';
const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const verify = (model,evidence,derivations)=>{
const assert=(v,m)=>{if(!v)throw Error(m)};
const uniq=(xs)=>new Set(xs).size===xs.length;
const byId=new Map(evidence.nodes.map(n=>[n.id,n]));
assert(model.schemaVersion==="0.1.0"&&model.rxjsVersion===evidence.rxjsVersion,"Version mismatch");
assert(model.cases.length===4&&uniq(model.cases.map(c=>c.id)),"Four distinct cases required");
assert(uniq(model.cases.map(c=>c.intention.strategy)),"Four distinct strategies required");
assert(uniq(evidence.nodes.map(n=>n.id)),"Duplicate evidence node");
for(const e of evidence.edges)assert(byId.has(e.from)&&byId.has(e.to),"Dangling evidence edge");
assert(derivations.cases.length===4&&uniq(derivations.cases.map(d=>d.caseId)),"Derivation count");
const has=(from,relation,to)=>evidence.edges.some(e=>e.from===from&&e.relation===relation&&e.to===to);
for(const c of model.cases){
const i=c.intention,d=derivations.cases.find(d=>d.caseId===c.id);
const clauseIds=[...c.business.given,...c.business.when,...c.business.then].map(x=>x.id);
assert(uniq(clauseIds),c.id+" duplicate BDD clause");
const traced=[...i.parameterization,...i.trace,...i.constraints,...c.obligations];
for(const t of traced)assert(t.clauseIds.length>0&&t.clauseIds.every(id=>clauseIds.includes(id)),c.id+" invalid trace");
assert(uniq(i.trace.map(t=>t.decision))&&i.trace.length===3,c.id+" incomplete decision trace");
assert(c.obligations.every(o=>o.status==="not-run"),"Runtime obligations must not claim verification");
assert(has(i.family,"contains",i.strategy),c.id+" strategy/family");
assert(i.topology.external==="1 → 1"&&i.topology.input==="first-order"&&i.topology.output==="first-order",c.id+" topology");
assert(JSON.stringify(i.topology.patterns)===JSON.stringify(["Dynamic Expansion","Flattening"]),c.id+" patterns");
assert(d&&d.strategy===i.strategy,c.id+" missing derivation");
const keys=i.parameterization.map(p=>p.category);
assert(uniq(keys),c.id+" duplicate parameters");
for(const p of i.parameterization){
assert(byId.has("parameter:"+p.category),c.id+" unknown parameter");
if(p.category==="sel")assert(p.value.kind==="binding"&&c.domainBindings.some(b=>b.name===p.value.ref&&b.role==="producer"),c.id+" invalid producer");
if(p.category==="max")assert(p.value.kind==="integer"&&Number.isInteger(p.value.value)&&p.value.value>0,c.id+" invalid capacity");
}
assert((i.strategy==="CON.Overlap")===keys.includes("max"),c.id+" bounded-overlap fixture parameter");
const matches=evidence.variants.filter(v=>v.strategy===i.strategy&&v.topology===d.lookupTopology&&v.input===i.topology.input&&v.output===i.topology.output&&v.required.every(k=>keys.includes(k))&&keys.every(k=>[...v.required,...v.optional].includes(k)));
assert(matches.length===1&&matches[0].id===d.ruleId&&matches[0].implementation===d.implementation,c.id+" candidate mismatch");
assert(i.topology.patterns.includes(d.lookupTopology),c.id+" lookup topology");
const op="implementation:"+d.implementation;
assert(has(op,"realizes",i.strategy),c.id+" missing realization");
for(const t of i.topology.patterns)assert(has(op,"hasTopology","topology:"+t),c.id+" missing topology edge");
const contract=evidence.contracts.find(x=>x.implementation===d.implementation);
assert(contract&&d.operatorBddScenarios.every(name=>contract.scenarios.some(s=>s.name===name&&s.excerpt.startsWith("Scenario: "+name+"\n"))),c.id+" contract evidence");
const sel=i.parameterization.find(p=>p.category==="sel").value.ref;
const max=i.parameterization.find(p=>p.category==="max");
assert(d.expression===d.implementation+"("+sel+(max?", "+max.value.value:"")+")",c.id+" expression drift");
}
return {cases:model.cases.length,derivations:derivations.cases.length,strategies:model.cases.map(c=>c.intention.strategy),runtimeObligations:model.cases.reduce((n,c)=>n+c.obligations.length,0),runtimeTestsExecuted:0};
};
console.log(JSON.stringify({status:'reference-checks-passed',...verify(read('./examples/concurrency.rim.json'),read('./evidence/concurrency.json'),read('./examples/concurrency.derivations.json'))},null,2));
