import{a as g,S as L,i as c}from"./assets/vendor-D8hBcPQM.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))l(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const s of t.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&l(s)}).observe(document,{childList:!0,subtree:!0});function i(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function l(e){if(e.ep)return;e.ep=!0;const t=i(e);fetch(e.href,t)}})();function S(o){return g("https://pixabay.com/api/",{params:{key:"52541066-61f39c635ccb9e2a2a197a680",q:o,image_type:"photo",orientation:"horizontal",safesearch:"true"}}).then(i=>i.data.hits).catch(i=>{throw console.error(i),i})}let a;const d=document.querySelector(".loader"),h=document.querySelector(".gallery");function b(o){const r=o.map(({webformatURL:i,largeImageURL:l,tags:e,likes:t,views:s,comments:y,downloads:p})=>`<li class="gallery-item">
  <a class="gallery-link" href="${l}">
    <img
      class="gallery-image"
      src="${i}"
      alt="${e}"
    />
  </a>
  <ul class = "discription">
  <li class = "item"><h2 class = "title">Likes</h2>${t}</li>
  <li class = "item"><h2 class = "title">Views</h2>${s}</li>
  <li class = "item"><h2 class = "title">Comments</h2>${y}</li>
  <li class = "item"><h2 class = "title">Downloads</h2>${p}</li>
  </ul>
</li>`).join("");h.innerHTML=r,a?a.refresh():(a=new L(".gallery a",{captions:!0,captionsData:"alt",captionDelay:250,captionPosition:"bottom"}),a.on("show.simplelightbox",function(i){console.log(`Open: ${i.target.querySelector("img").alt}`)}))}function m(){h.innerHTML=""}function q(){d.classList.remove("hidden")}function n(){d.classList.add("hidden")}const w=document.querySelector(".form"),f=document.querySelector("input");w.addEventListener("submit",P);let u;function P(o){if(o.preventDefault(),q(),u=o.target.elements["search-text"].value.toLowerCase().trim(),u===""){n(),c.warning({message:"Please fill in all required fields"});return}else S(u).then(r=>{r.length===0?(n(),m(),f.value="",c.error({message:"Sorry, there are no images matching your search query. Please try again!"})):(n(),b(r),f.value="")}).catch(r=>{n(),m(),c.error({message:`Sorry, ${r}!`})})}
//# sourceMappingURL=index.js.map
