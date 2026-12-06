(()=>{'use strict';
const allowed=['wish','card','snowman','game','playlist','advent1','advent5','advent25'];
let year='',earned=new Set(),volatile=false,adventCount=0;
const yearNow=()=>new Intl.DateTimeFormat('en-GB',{year:'numeric',timeZone:'Asia/Bangkok'}).format(new Date());
const key=()=> 'christmasPassportV1:'+year;
function load(){const next=yearNow();if(next!==year){year=next;earned=new Set();volatile=false;adventCount=0}try{const list=JSON.parse(localStorage.getItem(key())||'[]');if(Array.isArray(list))for(const id of list)if(allowed.includes(id))earned.add(id)}catch{volatile=true}}
function readAdvent(){try{const list=JSON.parse(localStorage.getItem('christmasAdventV1:'+year)||'[]');return Array.isArray(list)?new Set(list.filter(n=>Number.isInteger(n)&&n>=1&&n<=25)).size:0}catch{return 0}}
function snapshot(){load();const count=Math.max(adventCount,readAdvent());const stamps=new Set(earned);if(count>=1)stamps.add('advent1');if(count>=5)stamps.add('advent5');if(count===25)stamps.add('advent25');return{year,stamps:[...stamps],adventCount:count,volatile}}
function changed(){document.dispatchEvent(new Event('christmas:passport-changed'))}
function record(id){if(!allowed.slice(0,5).includes(id))return false;load();if(earned.has(id))return false;earned.add(id);try{localStorage.setItem(key(),JSON.stringify([...earned]));}catch{volatile=true}changed();return true}
function recordAdvent(count){load();if(!Number.isInteger(count)||count<0||count>25)return;adventCount=Math.max(count,adventCount);changed()}
window.christmasPassport=Object.freeze({snapshot,record,recordAdvent});
window.addEventListener('storage',e=>{if(!e.key||e.key.startsWith('christmasPassportV1:')||e.key.startsWith('christmasAdventV1:'))changed()});
window.addEventListener('focus',changed);
})();