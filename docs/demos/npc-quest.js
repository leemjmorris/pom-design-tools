'use strict';
(() => {
  const $=id=>document.getElementById(id);
  const rewards=new Set(['sample-reward-token','sample-reward-note']);
  let validated=null;
  function report(text,error=false){$('status').textContent=text;$('status').classList.toggle('error',error);}
  function validate(){
    const quantityText=$('quantity').value;
    const record={schema:'public-demo/npc-quest/1',npcName:$('npc-name').value,title:$('quest-title').value,dialogue:$('dialogue').value,reward:{reference:$('reward-id').value,quantity:Number(quantityText)}};
    const errors=[];
    if(!record.npcName.trim())errors.push('npcName: enter an NPC display name.');
    if(!record.title.trim())errors.push('title: enter a quest title.');
    if(!record.dialogue.trim())errors.push('dialogue: enter dialogue text.');
    if(!rewards.has(record.reward.reference))errors.push('reward.reference: unknown sample reward "'+record.reward.reference+'". Choose an exact identifier from the sample catalogue.');
    if(!quantityText||!Number.isInteger(record.reward.quantity)||record.reward.quantity<1||record.reward.quantity>99)errors.push('reward.quantity: enter an integer from 1 to 99.');
    $('reward-id').setAttribute('aria-invalid',String(!rewards.has(record.reward.reference)));
    if(errors.length){validated=null;$('export').disabled=true;report('Validation failed. No output is eligible for export.',true);$('result').textContent=errors.join('\n');return false;}
    validated=record;$('export').disabled=false;report('Valid demo record. Reward reference resolved; no reward has been delivered.');$('result').textContent=JSON.stringify(record,null,2);return true;
  }
  $('quest-form').noValidate=true;
  $('quest-form').addEventListener('submit',event=>{event.preventDefault();validate();});
  $('quest-form').addEventListener('input',()=>{validated=null;$('export').disabled=true;$('result').textContent='Inputs changed. Validate again to produce a current output.';report('Not validated after editing.');$('reward-id').removeAttribute('aria-invalid');});
  $('correct').onclick=()=>{$('reward-id').value='sample-reward-token';validated=null;$('export').disabled=true;$('reward-id').removeAttribute('aria-invalid');$('result').textContent='Reference corrected to sample-reward-token. Validate again.';report('Known reference selected. Press Validate quest.');};
  $('export').onclick=()=>{if(!validate()||!validated)return;const url=URL.createObjectURL(new Blob([JSON.stringify(validated,null,2)+'\n'],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='npc-quest-demo.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);report('Validated demo JSON download requested. No production files or game state were changed.');};
})();
