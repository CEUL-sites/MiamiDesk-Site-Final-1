// Planning only. Never dispatch messages or enroll a contact from this module.
export function consultationPlan({fields,category}, {suppressed=false,confirmed=false,reminderConsent=false}={}) {
 const steps = ['Review '+category+' inquiry and check for duplicate tasks'];
 if (suppressed || !fields.email) return steps;
 steps.push('Check prior acknowledgment before replying to the requested service');
 if (confirmed) {
  if(reminderConsent)steps.push('Check calendar reminder before sending any reminder');
 } else if(fields.appointmentStatus==='time_requested') {
  steps.push('Offer availability by email in the requested time zone');
 }
 if(fields.phone && fields.messagingConsent==='yes') steps.push('Verify channel preference and current messaging permission');
 return steps;
}
