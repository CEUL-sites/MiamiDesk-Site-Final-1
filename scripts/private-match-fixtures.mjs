// Local simulator only. No live data, authentication, webhooks or third-party feeds.
// Models the record checks to repeat on the server after verification is connected.
const day = 86400000;
export function examples(now) {
  return [
    ["DEMO-M01","Madrid","España Spain","apartment",675000,"EUR",2],
    ["DEMO-M02","Madrid","España Spain","apartment",925000,"EUR",3],
    ["DEMO-V01","Marbella","España Spain","villa",1850000,"EUR",4],
    ["DEMO-P01","Panamá","Panama Panamá","penthouse",790000,"USD",3],
  ].map(([ref,city,country,type,price,currency,beds])=>({
    ref,city,country,type,price,currency,beds,source:"partner-direct",active:true,
    authorized:true,reviewed:true,agentShareable:true,partnerCooperation:true,
    authorizationUntil:now+day,availabilityUntil:now+day
  }));
}
const normalize = text => String(text).toLowerCase().normalize("NFD").replace(/\p{M}/gu,"");
export function searchExamples(criteria, records, now) {
  const tokens = normalize(criteria.location || "").split(/[\s,]+/).filter(Boolean);
  return records.filter(item =>
    item.source==="partner-direct" && item.active===true && item.authorized===true &&
    item.reviewed===true && item.agentShareable===true && item.partnerCooperation===true &&
    Number.isFinite(item.authorizationUntil) && item.authorizationUntil>now &&
    Number.isFinite(item.availabilityUntil) && item.availabilityUntil>now &&
    tokens.every(word=>normalize(item.city+" "+item.country).includes(word)) &&
    (!criteria.type || item.type===criteria.type) &&
    item.currency===criteria.currency && (!criteria.amount || item.price<=Number(criteria.amount)) &&
    (!criteria.beds || item.beds>=Number(criteria.beds))
  ).map(({ref,city,type,price,currency,beds})=>({ref,city,type,price,currency,beds}));
}

// Separate evidence for a referral-only relationship. Never infer this from
// general partner cooperation, representation terms, or a checkbox on intake.
export function referralEvidence(now) {
  return ["DEMO-M01","DEMO-V01"].map((ref,i)=>({
    ref, kind:"referral-only", writtenId:"SAMPLE-"+ref, signed:true,
    payer:i===0?"Demo Madrid":"Demo Marbella", payerVerified:true, authorityVerified:true,
    commitment:"brokerage-referral-on-qualifying-close", payee:"referring-brokerage",
    scope:"new-referred-buyer", scopeVerified:true, propertyRef:ref,
    from:now-day, until:now+30*day, revoked:false
  }));
}
export function confirmed(item,term,now) {
  return Boolean(term && term.kind==="referral-only" && term.ref===item.ref && term.propertyRef===item.ref &&
    term.writtenId?.trim() && term.signed===true && term.authorityVerified===true &&
    term.payer?.trim() && term.payerVerified===true && term.payee==="referring-brokerage" &&
    term.commitment==="brokerage-referral-on-qualifying-close" &&
    term.scope==="new-referred-buyer" && term.scopeVerified===true && term.revoked===false &&
    Number.isFinite(term.from) && Number.isFinite(term.until) && term.from<=now && now<term.until);
}
export function directory(records,terms,now,onlyConfirmed) {
  return records.filter(item=>searchExamples({currency:item.currency},[item],now).length===1)
    .flatMap(item=>{
      const evidence = terms.filter(t=>t.ref===item.ref);
      const term = evidence.length===1 ? evidence[0] : null;
      const valid = confirmed(item,term,now);
      if (valid!==onlyConfirmed) return [];
      return [{ref:item.ref,city:item.city,type:item.type,beds:item.beds,confirmed:valid,
        ...(valid ? {payer:term.payer,until:term.until} : {})}];
    });
}
