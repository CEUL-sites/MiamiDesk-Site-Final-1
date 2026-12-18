import test from 'node:test';
import assert from 'node:assert/strict';
import {buildContactProperties,makeJob,inquiryNote} from '../netlify/functions/_shared/hubspotSync.mjs';
test('Buyer brief keeps seller data and stores separate acquisition requirements',()=>{
 const job=makeJob('buyer-mandate',{email:'test@example.invalid',priceRange:'buyer budget',timeline:'buyer window',propertyAddress:'search area',city:'Madrid',brief:'4 units'},'qa');
 const p=buildContactProperties(job,{hp_inquiry_categories:'south_florida_seller',hp_selling_timeline:'sell now',hp_value_band:'seller value'});
 for(const key of ['hp_property_address','hp_property_city','hp_selling_timeline','hp_value_band']) assert.equal(p[key],undefined);
 assert.match(inquiryNote(job),/4 units/);
 assert.match(inquiryNote(job),/buyer budget/);
 assert.equal(buildContactProperties(job,{hp_inquiry_categories:'buyer'}).hp_selling_timeline,'buyer window');
});

import {consultationPlan} from '../netlify/functions/_shared/consultationPlan.mjs';
test('Follow-up planning respects suppression, incomplete leads and reminders',()=>{
 const job={category:'buyer',fields:{email:'test@example.invalid',appointmentStatus:'time_requested'}};
 assert.equal(consultationPlan(job,{suppressed:true}).length,1);
 assert.equal(consultationPlan({...job,fields:{}}).length,1);
 assert.match(consultationPlan(job).join(' '),/availability/);
 assert.doesNotMatch(consultationPlan(job,{confirmed:true}).join(' '),/reminder|availability/);
 assert.match(consultationPlan(job,{confirmed:true,reminderConsent:true}).join(' '),/reminder/);
});
