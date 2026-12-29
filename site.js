function openHash(h){const e=h&&document.getElementById(h);if(e){if(e.tagName==='DETAILS')e.open=true;e.scrollIntoView()}}
document.addEventListener('click',e=>{document.querySelectorAll('.dd[open]').forEach(d=>{if(!d.contains(e.target)||e.target.closest('a'))d.open=false})});
addEventListener('hashchange',()=>openHash(location.hash.slice(1)));openHash(location.hash.slice(1));