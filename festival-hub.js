(()=>{'use strict';
const root=document.getElementById('festivalZones');if(!root)return;
function reveal(hash){if(!hash||hash[0]!=='#')return null;let id;try{id=decodeURIComponent(hash.slice(1))}catch{return null}const target=document.getElementById(id);if(!target)return null;const zone=target.closest('details.festival-zone');if(!zone||!root.contains(zone))return null;zone.open=true;return target}
document.addEventListener('click',e=>{const link=e.target.closest?.('a[href^="#"]');if(link&&!e.defaultPrevented&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey&&(e.button===undefined||e.button===0))reveal(link.getAttribute('href'))},true);
window.addEventListener('hashchange',()=>{const target=reveal(location.hash);if(target)requestAnimationFrame(()=>target.scrollIntoView({block:'start',behavior:'instant'}))});
const initial=reveal(location.hash);if(initial)requestAnimationFrame(()=>initial.scrollIntoView({block:'start',behavior:'instant'}));
})();