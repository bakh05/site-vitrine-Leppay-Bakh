const NUM="221763348279";
const CATS=[
["hammer","Outillage","Marteaux, pinces, clés et outils électriques.",["Marteau","Tournevis","Pince","Clé à molette","Perceuse","Meuleuse","Mètre ruban","Niveau"]],
["bolt","Visserie & fixation","Tout pour assembler et fixer.",["Vis","Boulons","Clous","Chevilles","Rivets","Colle","Chaîne","Cadenas"]],
["drop","Plomberie & eau","Tuyaux, robinets et filtres à eau.",["Tuyau PVC","Robinet","Raccords","Filtre à eau","Flexible","Siphon","Colle PVC","Réservoir"]],
["zap","Électricité","Câbles, prises, éclairage.",["Câble","Prises","Interrupteurs","Disjoncteur","Ampoules LED","Rallonge","Gaine","Ruban isolant"]],
["roller","Peinture","Peintures et accessoires de finition.",["Peinture","Enduit","Pinceaux","Rouleaux","Diluant","Bâche","Ruban de masquage"]],
["bricks","Matériaux","Pour le gros œuvre et la finition.",["Ciment","Fer à béton","Carrelage","Sable","Tôle","Grillage","Brouette","Truelle"]],
["lock","Serrurerie & sécurité","Protégez portes, fenêtres et entrepôts.",["Serrure","Verrou","Poignée","Charnières","Cadenas","Gants","Casque","Lunettes"]]
];
const ICONS={hammer:`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="m15 12-8.5 8.5c-.83.83-2.17.83-3 0a2.12 2.12 0 0 1 0-3L12 9"/><path d="M17.64 15 22 10.64"/><path d="m20.91 11.7-1.25-1.25c-.6-.6-.93-1.4-.93-2.25v-.86L16.01 4.6a5.56 5.56 0 0 0-3.94-1.64H9l.92.82A6.18 6.18 0 0 1 12 8.4v1.56l2 2h2.47l2.26 1.91"/></svg>`,bolt:`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 20 7v10l-8 5-8-5V7z"/><circle cx="12" cy="12" r="3"/></svg>`,drop:`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.7s6 6.2 6 10.6a6 6 0 0 1-12 0C6 8.9 12 2.7 12 2.7z"/></svg>`,zap:`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>`,roller:`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="16" height="6" rx="2"/><path d="M10 16v-2a2 2 0 0 1 2-2h8a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="8" y="16" width="4" height="6" rx="1"/></svg>`,bricks:`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="1"/><path d="M3 12h18M9 4v8M15 12v8"/></svg>`,lock:`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`};
const cart={};
const $=id=>document.getElementById(id);
function renderCats(){
  $("cats").innerHTML=CATS.map(c=>`<div class="card"><div class="ic">${ICONS[c[0]]}</div><h3>${c[1]}</h3><div class="sub" style="margin:0">${c[2]}</div><div class="items">${c[3].map(i=>`<button class="chip${cart[i]?" on":""}" data-i="${i}">${i}</button>`).join("")}</div></div>`).join("");
}
function renderList(){
  const k=Object.keys(cart);
  $("list").innerHTML=k.length?k.map(i=>`<li><span>${i}</span><span class="q"><button data-m="${i}" aria-label="Moins">−</button><b>${cart[i]}</b><button data-p="${i}" aria-label="Plus">+</button></span></li>`).join(""):`<li class="empty">Votre liste est vide. Choisissez des articles ci-dessus.</li>`;
}
function refresh(){renderCats();renderList()}
document.addEventListener("click",e=>{
  const t=e.target;
  if(t.dataset.i){cart[t.dataset.i]=(cart[t.dataset.i]||0)+1;refresh()}
  else if(t.dataset.p){cart[t.dataset.p]++;renderList()}
  else if(t.dataset.m){if(--cart[t.dataset.m]<=0)delete cart[t.dataset.m];refresh()}
});
$("send").onclick=()=>{
  const k=Object.keys(cart);
  if(!k.length){$("list").innerHTML=`<li class="empty">Ajoutez au moins un article avant d’envoyer.</li>`;return}
  const nom=$("nom").value.trim(),note=$("note").value.trim();
  let m="Bonjour LEPPAY BAKH, je souhaite :\n"+k.map(i=>`• ${i} × ${cart[i]}`).join("\n");
  if(note)m+="\n\nPrécisions : "+note;
  if(nom)m+="\n\nNom : "+nom;
  window.open("https://wa.me/"+NUM+"?text="+encodeURIComponent(m),"_blank");
};
refresh();
document.querySelectorAll(".gal img").forEach(i=>i.onclick=()=>{const l=$("lb");l.firstElementChild.src=i.src;l.classList.add("on")});
$("lb").onclick=()=>$("lb").classList.remove("on");
const navEl=$("nav"),bg=$("burger");
bg.onclick=()=>{const o=navEl.classList.toggle("open");bg.setAttribute("aria-expanded",o)};
navEl.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{navEl.classList.remove("open");bg.setAttribute("aria-expanded","false")}));
if("IntersectionObserver"in window){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){navEl.querySelectorAll("a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id))}}),{rootMargin:"-40% 0px -55% 0px"});
 ["rayons","galerie","commande","boutique-en-ligne","infos"].forEach(id=>{const s=$(id);if(s)io.observe(s)});
}
const SHOP_URL="https://VOTRE-BOUTIQUE.com";
document.querySelectorAll("[data-shop]").forEach(a=>a.href=SHOP_URL);
