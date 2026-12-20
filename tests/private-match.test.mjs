import test from "node:test";
import assert from "node:assert/strict";
import {directory, examples, referralEvidence, searchExamples} from "../scripts/private-match-fixtures.mjs";
import {handler} from "../netlify/functions/agent-inventory.ts";

const now = Date.UTC(2026,11,20);
const items = examples(now);
const terms = referralEvidence(now);
const one = items[0], valid = terms[0];
test("inventory endpoint denies even browser claims of verification and a preview flag", async () => {
  for(const body of [{},{verified:true,role:"agent",preview:true},{view:"referral",confirmed:true}]){
    const res=await handler({httpMethod:"POST",body:JSON.stringify(body)});
    assert.equal(res.statusCode,403);
    assert.deepEqual(JSON.parse(res.body),{error:"verified_agent_required"});
    assert.match(res.headers["Cache-Control"],/no-store/);
  }
});
test("private partner eligibility fails closed on either path",()=>{
  for (const patch of [{source:"feed"},{active:false},{authorized:false},{reviewed:false},
    {agentShareable:false},{partnerCooperation:false},{authorizationUntil:now},{availabilityUntil:now-1},{availabilityUntil:undefined}]){
    const restricted=[{...one,...patch}];
    assert.deepEqual(searchExamples({currency:"EUR"},restricted,now),[]);
    for (const confirmed of [true,false])assert.deepEqual(directory(restricted,terms,now,confirmed),[]);
  }
});
test("buyer fit uses destination, type, currency, maximum and minimum bedrooms only",()=>{
  const criteria={location:"madrid, España",type:"apartment",currency:"EUR",amount:700000,beds:2};
  const fit=q=>searchExamples({...criteria,...q},items,now);
  assert.deepEqual(fit({}).map(r=>r.ref),["DEMO-M01"]);
  for(const q of [{beds:3},{currency:"USD"},{location:"Panama"},{type:"villa"},{amount:600000}])assert.deepEqual(fit(q),[]);
  assert.deepEqual(fit({}),searchExamples(criteria,items.map(r=>({...r,cooperationOffered:true,fee:9,referral:true})),now));
  assert.deepEqual(Object.keys(fit({})[0]).sort(),["beds","city","currency","price","ref","type"]);
});
test("only separate, signed, scoped and current referral evidence counts",()=>{
  const yes=proof=>directory([one],proof,now,true);
  assert.equal(yes([valid]).length,1);
  assert.deepEqual(yes([valid,valid]),[]);
  for (const patch of [{kind:"representation"},{writtenId:""},{signed:false},{authorityVerified:false},
    {payerVerified:false},{payer:""},{scopeVerified:false},{scope:""},{propertyRef:"different"},{payee:"other"},
    {commitment:"buyer-brokerage"},{from:now+1},{until:now},{until:now-1},{revoked:true},{revoked:undefined}]){
    const evidence=[{...valid,...patch}];
    assert.deepEqual(yes(evidence),[]);
    const pending=directory([one],evidence,now,false);
    assert.equal(pending.length,1);
    assert(!("payer" in pending[0]));
  }
  assert.deepEqual(directory([{...one,cooperationOffered:true}],[],now,true),[]);
});
