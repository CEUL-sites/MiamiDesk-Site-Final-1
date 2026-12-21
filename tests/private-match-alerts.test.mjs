import { test } from 'node:test';
import assert from 'node:assert/strict';
import { privateMatchAlertKey } from '../netlify/functions/_shared/privateMatchAlertKey.mjs';
const request = {listPath:'private_property',formRenderedAt:'1797775000000'};
const key = (fields,form='global-desk-listing',stamp=fields.formRenderedAt,contact='e:agent@example.test') =>
  privateMatchAlertKey(form, fields, stamp, contact);
test('same request gets the same key on native and backup delivery',()=>{
  const native=key(request);
  assert.match(native,/^private-match:/);
  assert.equal(native,key({listPath:request.listPath},'global-desk-listing',request.formRenderedAt));
});
test('two back-to-back property requests are not suppressed',()=>{
  assert.notEqual(key(request),key({...request,formRenderedAt:'1797775006010'}));
});
test('a campaign and a private review are separate even if started at the same instant',()=>{
  assert.notEqual(key(request),key({...request,listPath:'private_campaign'}));
});
test('buyer briefs work in both site languages but legacy referrals retain their original key',()=>{
  const fields={sourcePage:'global-desk-agent-search',referralType:'International buyer search',formRenderedAt:request.formRenderedAt};
  for (const form of ['referral-intake','referral-intake-es']) assert.match(key(fields,form),/^private-match:/);
  assert.equal(key({...fields,referralType:'Client referral'},'referral-intake'),null);
});
test('qualified contact and valid timestamp required, ordinary forms untouched',()=>{
  assert.equal(key(request,'global-desk-listing','invalid'),null);
  assert.equal(key(request,'global-desk-listing',request.formRenderedAt,null),null);
  assert.equal(key(request,'seller-consultation'),null);
  assert.equal(key({...request,listPath:'listing-exclusive'}),null);
});
