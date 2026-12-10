// ✏️ MODIFIE ICI : titres, règles, équipes, objectifs
const J=[
{e:"🔨",t:"Les enchères bibliques",i:"Misez sur ce que votre équipe peut réussir… et tenez votre promesse !",r:["Chaque équipe reçoit un budget fictif.","L’animateur propose un défi biblique.","Les équipes misent sur ce qu’elles pensent pouvoir réussir.","L’équipe qui gagne l’enchère doit relever le défi.","Promesse tenue = points gagnés. Sinon, la mise est perdue."],q:"Par équipes",o:"Tenir ses promesses et garder un maximum de points"},
{e:"🏃",t:"Le relais biblique",i:"Vite, mais sans se répéter !",r:["Les équipes se mettent en file.","Chacun son tour donne une réponse biblique : personnage, livre, lieu…","Interdit de répéter une réponse déjà donnée par son équipe.","La meilleure équipe gagne."],q:"Par équipes, en relais",o:"Ne jamais répéter une réponse"},
{e:"🚫",t:"Le verset interdit",i:"Fais deviner sans dire les mots interdits.",r:["Un joueur tire une carte.","Il fait deviner le personnage ou l’histoire biblique à son équipe.","Il ne doit prononcer aucun mot interdit de sa carte.","Bonne réponse = 1 point."],q:"Un joueur fait deviner, son équipe répond",o:"Faire deviner sans les mots interdits"},
{e:"❓",t:"C’est écrit ou pas ?",i:"Dans la Bible ou inventé ? Attention aux citations détournées !",r:["L’animateur lit une phrase.","Les équipes décident : écrit dans la Bible, ou inventé ?","Chaque équipe donne sa réponse.","Bonne réponse = 1 point."],q:"Par équipes",o:"Démasquer les fausses citations"},
{e:"⚖️",t:"Le tribunal",i:"Accuse ou défends, avec des versets !",r:["Une situation est présentée.","Une équipe accuse, l’autre défend.","Les deux argumentent avec des versets bibliques.","Le jury écoute et rend son verdict."],q:"Une équipe accuse, une défend, un jury juge",o:"Convaincre le jury avec des versets"},
{e:"🎤",t:"Le prêche improvisé",i:"Un mot au hasard, une mini-prédication !",r:["Tire un mot au hasard : miroir, téléphone, chaussure, argent…","Tu as 30 secondes pour réfléchir.","Puis 1 minute pour improviser ta mini-prédication.","Relie le mot à un enseignement biblique et à un verset."],q:"Un participant à la fois",o:"Relier un mot à un enseignement et à un verset"}
];
let v="home",k=0;const done=new Set(),$=id=>document.getElementById(id),N=J.length;
function render(){
const g=J[k];let h="";
$("top").hidden=v==="home";
$("foot").hidden=!(v==="intro"||v==="rules");
$("nx").hidden=v!=="rules";
$("nx").textContent=k===N-1?"Terminer ✓":"Jeu suivant →";
$("dots").innerHTML=J.map((_,n)=>`<button class="dot ${(v==="intro"||v==="rules")&&n===k?"on":done.has(n)?"done":""}" data-g="${n}" aria-label="Jeu ${n+1}"></button>`).join("");
if(v==="home")h=`<section class="home"><div class="crown">👑</div><h1 class="logo"><span>À VOS</span><span>BIBLE</span></h1><div class="book">📖</div><button class="btn" data-a="menu">▶ Commencer</button></section>`;
if(v==="menu")h=`<section class="menu"><h2 class="logo2">À VOS BIBLE</h2><div class="pill">Choisissez un jeu</div><div class="grid">${J.map((x,n)=>`<button class="tile ${done.has(n)?"done":""}" data-g="${n}"><span class="te">${x.e}</span><b>${x.t}</b></button>`).join("")}</div></section>`;
if(v==="intro")h=`<section class="intro"><div class="art">${g.e}</div><div class="panel"><span class="pill">Jeu ${k+1} / ${N}</span><h2 class="ttl">${g.t}</h2><p>${g.i}</p><button class="btn" data-a="next">Découvrir les règles →</button></div></section>`;
if(v==="rules")h=`<section class="rules"><div class="head"><span class="ico">${g.e}</span><h2>${g.t}</h2><span class="pill">Jeu ${k+1} / ${N}</span></div><div class="cols"><div class="box"><span class="tag">📋 Règles du jeu</span><ol>${g.r.map(x=>`<li>${x}</li>`).join("")}</ol></div><div class="box"><span class="tag">▶ Déroulement</span><ul><li>👥 ${g.q}</li><li>⏱ Durée : 15 minutes</li><li>🎯 <b>Objectif</b> : ${g.o}</li></ul></div></div></section>`;
if(v==="end")h=`<section class="end"><div class="crown">🏆</div><h1 class="logo"><span>BRAVO !</span></h1><p style="font-size:clamp(20px,3vw,44px);color:var(--soft)">Place au décompte des points.</p><button class="btn" data-a="menu">Retour au menu</button></section>`;
$("view").innerHTML=h;
}
function go(a){
if(a==="menu")v="menu";
else if(a==="next"){if(v==="home")v="menu";else if(v==="intro")v="rules";else if(v==="rules"){done.add(k);if(k<N-1){k++;v="intro"}else v="end"}else if(v==="end")v="menu"}
else if(a==="back"){if(v==="rules")v="intro";else if(v==="intro")v="menu";else if(v==="menu")v="home";else if(v==="end"){v="rules"}}
render();
}
document.onclick=e=>{const b=e.target.closest("[data-a],[data-g]");if(!b)return;if(b.dataset.g!==undefined){k=+b.dataset.g;v="intro";render()}else go(b.dataset.a)};
document.onkeydown=e=>{if(e.key==="ArrowRight"||e.key===" "||e.key==="Enter"){e.preventDefault();if(v!=="menu")go("next")}if(e.key==="ArrowLeft")go("back");if(e.key==="Escape")go("menu")};
$("fs").onclick=()=>{try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}catch(e){}};
render();
