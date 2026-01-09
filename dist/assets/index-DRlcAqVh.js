(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const c of i.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&n(c)}).observe(document,{childList:!0,subtree:!0});function e(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(a){if(a.ep)return;a.ep=!0;const i=e(a);fetch(a.href,i)}})();async function s(){try{const o=await(await fetch("/artworks.json")).json();r(o)}catch(t){console.error("Error loading artworks:",t),document.getElementById("gallery-grid").innerHTML=`
      <div style="grid-column: 1 / -1; text-align: center; padding: 2rem;">
        <p style="color: var(--text-secondary);">Loading artworks...</p>
      </div>
    `}}function r(t){const o=document.getElementById("gallery-grid");if(t.length===0){o.innerHTML=`
      <div style="grid-column: 1 / -1; text-align: center; padding: 2rem;">
        <p style="color: var(--text-secondary);">No artworks available at the moment.</p>
      </div>
    `;return}o.innerHTML=t.map(e=>`
    <div class="artwork-card" onclick="openArtworkModal('${e.id}')">
      <img src="${e.image}" alt="${e.title}" class="artwork-image" 
           onerror="this.src='/images/placeholder.jpg'">
      <div class="artwork-info">
        <h3 class="artwork-title">${e.title}</h3>
        <p class="artwork-medium">${e.medium}</p>
        <p class="artwork-dimensions">${e.dimensions}</p>
        <p class="artwork-price">${e.price}</p>
      </div>
    </div>
  `).join("")}window.openArtworkModal=async function(t){try{const n=(await(await fetch("/artworks.json")).json()).find(c=>c.id===t);if(!n)return;const a=document.getElementById("artwork-modal"),i=document.getElementById("modal-body");i.innerHTML=`
      <div class="modal-artwork">
        <div>
          <img src="${n.image}" alt="${n.title}" class="modal-image" 
               onerror="this.src='/images/placeholder.jpg'">
        </div>
        <div class="modal-details">
          <h3>${n.title}</h3>
          <div class="artwork-meta">
            <p><strong>Medium:</strong> ${n.medium}</p>
            <p><strong>Dimensions:</strong> ${n.dimensions}</p>
            <p><strong>Status:</strong> ${n.available?"Available":"Sold"}</p>
          </div>
          <div class="artwork-description">
            <p>${n.description}</p>
          </div>
          <p class="artwork-price">${n.price}</p>
          ${n.available?`
            <button class="btn-primary" onclick="contactAboutArtwork('${n.title}')">
              Inquire About This Piece
            </button>
          `:`
            <button class="btn-primary" disabled style="opacity: 0.5;">
              Sold
            </button>
          `}
        </div>
      </div>
    `,a.style.display="block"}catch(o){console.error("Error loading artwork details:",o)}};window.contactAboutArtwork=function(t){const o=document.createElement("div");o.className="contact-modal",o.innerHTML=`
    <div class="contact-modal-content">
      <span class="contact-modal-close">&times;</span>
      <h3>Contact About "${t}"</h3>
      <p>Get in touch to inquire about this piece:</p>
      <div class="contact-options">
        <button class="contact-btn email-btn" onclick="openEmailContact('${t}')">
          <i class="fas fa-envelope"></i>
          Send Email
        </button>
        <button class="contact-btn instagram-btn" onclick="openInstagram()">
          <i class="fas fa-camera"></i>
          Instagram
        </button>
      </div>
      <div class="contact-info">
        <p><strong>Instagram:</strong> @glastronautilus</p>
        <p><strong>Email:</strong> findthefrequency@example.com</p>
      </div>
    </div>
  `,document.body.appendChild(o),o.style.display="block",o.querySelector(".contact-modal-close").onclick=()=>{document.body.removeChild(o)},o.onclick=e=>{e.target===o&&document.body.removeChild(o)}};window.openEmailContact=function(t){const o=`Inquiry about "${t}"`,e=`Hi Alex! 

I'm interested in learning more about the original oil painting "${t}". Could you please provide more details about pricing, availability, and shipping?

Thanks!`;window.location.href=`mailto:oplandart@gmail.com?subject=${encodeURIComponent(o)}&body=${encodeURIComponent(e)}`};window.openInstagram=function(){window.open("https://www.instagram.com/oplandart/","_blank")};window.openAboutModal=function(){const t=document.getElementById("about-modal");t.style.display="block"};window.closeAboutModal=function(){const t=document.getElementById("about-modal");t.style.display="none"};window.openContactModal=function(){const t=document.createElement("div");t.className="contact-modal",t.innerHTML=`
    <div class="contact-modal-content">
      <span class="contact-modal-close">&times;</span>
      <h3>Get In Touch</h3>
      <p>Interested in purchasing an original oil painting? Let's connect!</p>
      <div class="contact-options">
        <button class="contact-btn email-btn" onclick="openEmail()">
          <i class="fas fa-envelope"></i>
          Send Email
        </button>
        <button class="contact-btn instagram-btn" onclick="openInstagram()">
          <i class="fas fa-camera"></i>
          Instagram
        </button>
      </div>
      <div class="contact-info">
        <div class="contact-item">
          <span class="contact-label">Location:</span>
          <span>Dallas, TX</span>
        </div>
      </div>
    </div>
  `,document.body.appendChild(t),t.style.display="block",t.querySelector(".contact-modal-close").onclick=()=>{document.body.removeChild(t)},t.onclick=o=>{o.target===t&&document.body.removeChild(t)}};window.openGeneralEmail=function(){const t="Inquiry from Alex Opland Art Website",o=`Hi Alex!

I found your art through the Alex Opland Art website and would love to connect. 

[Please tell me what you're interested in - commissioning work, purchasing existing pieces, or just saying hello!]

Looking forward to hearing from you!`;window.location.href=`mailto:oplandart@gmail.com?subject=${encodeURIComponent(t)}&body=${encodeURIComponent(o)}`};document.addEventListener("DOMContentLoaded",function(){const t=document.getElementById("artwork-modal");document.querySelector(".modal-close").addEventListener("click",function(){t.style.display="none"}),window.addEventListener("click",function(e){e.target===t&&(t.style.display="none");const n=document.getElementById("about-modal");e.target===n&&(n.style.display="none")}),s()});document.addEventListener("DOMContentLoaded",function(){document.querySelectorAll('a[href^="#"]').forEach(t=>{t.addEventListener("click",function(o){o.preventDefault();const e=document.querySelector(this.getAttribute("href"));e&&e.scrollIntoView({behavior:"smooth"})})})});
