import{a as h,S as y,i as p}from"./assets/vendor-BNibzuFn.js";(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))l(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const i of t.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&l(i)}).observe(document,{childList:!0,subtree:!0});function s(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function l(e){if(e.ep)return;e.ep=!0;const t=s(e);fetch(e.href,t)}})();function g(r){return h("https://pixabay.com/api/",{params:{key:"52541066-61f39c635ccb9e2a2a197a680",q:r,image_type:"photo",orientation:"horizontal",safesearch:"true"}})}function L(r){const o=document.querySelector(".gallery"),s=r.map(({webformatURL:e,largeImageURL:t,tags:i,likes:u,views:d,comments:m,downloads:f})=>`<li class="gallery-item">
  <a class="gallery-link" href="${t}">
    <img
      class="gallery-image"
      src="${e}"
      alt="${i}"
    />
  </a>
  <ul class = "discription">
  <li class = "item"><h2 class = "title">Likes</h2>${u}</li>
  <li class = "item"><h2 class = "title">Views</h2>${d}</li>
  <li class = "item"><h2 class = "title">Comments</h2>${m}</li>
  <li class = "item"><h2 class = "title">Downloads</h2>${f}</li>
  </ul>
</li>`).join("");o.innerHTML=s;let l=new y(".gallery a",{captions:!0,captionsData:"alt",captionDelay:250,captionPosition:"bottom"});l.on("show.simplelightbox",function(e){console.log(`Open: ${e.target.querySelector("img").alt}`)}),l.refresh()}function q(){const r=document.querySelector(".gallery");r.innerHTML=""}function S(){document.querySelector(".loader").classList.remove("hidden")}function n(){document.querySelector(".loader").classList.add("hidden")}const b=document.querySelector(".form"),c=document.querySelector("input");b.addEventListener("submit",P);let a;function P(r){r.preventDefault(),S(),a=r.target.elements["search-text"].value.toLowerCase().trim(),a===""?alert("Please fill in all required fields"):g(a).then(o=>{o.data.hits.length===0?(n(),q(),c.value="",p.error({message:"Sorry, there are no images matching your search query. Please try again!"})):(n(),L(o.data.hits),c.value="")}).catch(console.error())}
//# sourceMappingURL=index.js.map
