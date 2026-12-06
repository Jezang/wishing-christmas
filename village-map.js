(()=>{'use strict';
const root=document.getElementById('villageMap');if(!root)return;
const status=document.getElementById('vmStatus');
const actions=new Set(['makeCard','snowGame','musicHouse','pgNav']);
const sections=new Set(['btTitle','svShowcase','guide']);
for(const btn of root.querySelectorAll('[data-vm-target]'))btn.addEventListener('click',()=>{
 const id=btn.dataset.vmTarget,target=document.getElementById(id);status.textContent='';
 if(!target){status.textContent='ยังเปิดสถานที่นี้ไม่ได้ กรุณารีเฟรชหน้าเว็บ';return}
 if(actions.has(id)){if(typeof target.onclick!=='function'){status.textContent='กำลังเชื่อมต่อกิจกรรม กรุณาลองอีกครั้ง';return}target.click();return}
 if(sections.has(id)){target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('cv-motion-off')?'instant':'smooth',block:'start'})}
});
})();