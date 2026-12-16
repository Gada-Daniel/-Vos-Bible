
function avbGameVideo(game,index){
 const scenes=[
  ["💰","🔨","🏆"],["🏃","📖","⚡"],["🤫","🚫","🎯"],["❓","📜","✅"],["⚖️","📖","👨‍⚖️"],["🎤","💡","👏"]
 ][index]||["📖","✨","🏆"];
 return '<section class="avb-video-card"><div class="avb-video-screen"><div class="avb-video-badge">▶ MINI-VIDÉO EXPLICATIVE</div><div class="avb-video-scenes">'+scenes.map((x,i)=>'<span style="--scene-delay:'+i+'">'+x+'</span>').join("")+'</div><div class="avb-video-caption">Comment jouer · '+game.t+'</div></div><p>Découvre le principe du jeu en animation, puis consulte les règles détaillées ci-dessous.</p></section>';
}
// ✏️ MODIFIE ICI : titres, règles, équipes, objectifs
const J=[
{e:"🔨",t:"Les enchères bibliques",cat:"equipe",i:"Misez sur ce que votre équipe peut réussir… et tenez votre promesse !",r:["Chaque équipe reçoit 50 crédits pour commencer. Je vous annonce un défi biblique, puis vous misez le nombre de crédits que vous voulez, sans dépasser votre budget.","L’équipe qui mise le plus haut relève le défi. Elle a 30 secondes pour réussir.","Vous réussissez ? Votre mise devient vos points. Vous échouez ? Vous perdez les crédits misés. Les crédits non utilisés restent dans votre budget."],q:"Par équipes",o:"Tenir ses promesses et garder un maximum de points"},
{e:"🏃",t:"Le relais biblique",cat:"equipe",i:"Vite, mais sans se répéter !",r:[["Mettez-vous en file par équipe. Je donne une catégorie biblique : personnages, villes, livres ou miracles, par exemple.","À tour de rôle, chaque joueur doit donner une réponse différente de celles déjà citées par son équipe. Tu as 5 secondes pour répondre.","Si tu te trompes, répètes une réponse ou dépasses les 5 secondes, tu es éliminé personnellement. Ton équipe continue avec les joueurs encore en course.","Les joueurs continuent le relais jusqu'à ce qu'une équipe n'ait plus de joueur en course ou que le tour se termine. Chaque équipe encore en jeu à la fin gagne 10 points ; la dernière équipe avec un joueur encore en course gagne 5 points bonus."]],q:"Par équipes, en relais",o:"Ne jamais répéter une réponse"},
{e:"🚫",t:"Le verset interdit",cat:"equipe",i:"Fais deviner sans dire les mots interdits.",r:["Un joueur de chaque équipe tire une carte et doit faire deviner le mot à son équipe en 60 secondes.","Décrivez ou mimez le mot, mais ne prononcez aucun des mots interdits. Ne donnez pas non plus la première lettre et n’épelez pas le mot.","Chaque mot trouvé rapporte 10 points. Une carte passée ou un mot interdit rapporte 0 point."],q:"Un joueur fait deviner, son équipe répond",o:"Faire deviner sans les mots interdits"},
{e:"❓",t:"C’est écrit ou pas ?",cat:"equipe",i:"MODE EXTRÊME : citations longues, versets mélangés, faux proverbes et pièges inspirés des codes TikTok. Une seule partie inventée suffit à rendre toute l’affirmation FAUSSE.",r:["Chaque manche affiche une affirmation longue composée de plusieurs idées. Certaines sont fidèles à un passage biblique ; d’autres mélangent un vrai verset avec une expression inventée, une mauvaise attribution ou un clin d’œil aux tendances TikTok.","Votre équipe doit juger l’affirmation dans son intégralité : choisissez « ÉCRIT » uniquement si tout le contenu est fidèle au texte biblique. Si un seul détail est ajouté, modifié ou attribué au mauvais livre, choisissez « PAS ÉCRIT ».","Les formulations sont volontairement proches de la Bible. Ne vous fiez ni au vocabulaire religieux, ni au ton solennel, ni aux mots qui semblent familiers. Après chaque réponse, l’animateur révèle la référence et explique le piège."],q:"Par équipes · difficulté maximale",o:"Détecter la moindre falsification dans des affirmations bibliques complexes",m:"phrases",x:[
["L’Éternel est mon berger : je ne manquerai de rien.",true,"VRAI — Psaume 23:1. Un seul verset est cité, sans mélange avec un autre passage."],
["L’Éternel est ma lumière et mon salut : de qui aurais-je crainte ?",true,"VRAI — Psaume 27:1. Un seul verset est cité, sans mélange avec un autre passage."],
["Ne vous inquiétez de rien ; mais en toute chose faites connaître vos besoins à Dieu.",true,"VRAI — Philippiens 4:6. Un seul verset est cité, sans mélange avec un autre passage."],
["Une réponse douce calme la fureur, mais une parole dure excite la colère.",true,"VRAI — Proverbes 15:1. Un seul verset est cité, sans mélange avec un autre passage."],
["L’amour est patient, il est plein de bonté ; l’amour n’est point envieux.",true,"VRAI — 1 Corinthiens 13:4. Un seul verset est cité, sans mélange avec un autre passage."],
["Que votre parole soit toujours accompagnée de grâce, assaisonnée de sel.",true,"VRAI — Colossiens 4:6. Un seul verset est cité, sans mélange avec un autre passage."],
["L’homme regarde à ce qui frappe les yeux, mais l’Éternel regarde au cœur.",true,"VRAI — 1 Samuel 16:7. Un seul verset est cité, sans mélange avec un autre passage."],
["Demandez, et l’on vous donnera ; cherchez, et vous trouverez ; frappez, et l’on vous ouvrira.",true,"VRAI — Matthieu 7:7. Un seul verset est cité, sans mélange avec un autre passage."],
["Il y a plus de bonheur à donner qu’à recevoir.",true,"VRAI — Actes 20:35. Un seul verset est cité, sans mélange avec un autre passage."],
["Si nous confessons nos péchés, il est fidèle et juste pour nous les pardonner.",true,"VRAI — 1 Jean 1:9. Un seul verset est cité, sans mélange avec un autre passage."],
["Mieux vaut la fin d’une chose que son commencement ; mieux vaut un esprit patient qu’un esprit hautain.",true,"VRAI — Ecclésiaste 7:8. Un seul verset est cité, sans mélange avec un autre passage."],
["La foi sans les œuvres est morte.",true,"VRAI — Jacques 2:26. Un seul verset est cité, sans mélange avec un autre passage."],
["L’Éternel est mon berger : je ne manquerai de rien ; demandez, et l’on vous donnera.",false,"FAUX — Psaume 23:1 + Matthieu 7:7. Deux versets différents sont assemblés dans une seule affirmation. Même si chaque extrait est biblique, leur combinaison compte comme FAUSSE."],
["L’Éternel est ma lumière et mon salut ; une réponse douce calme la fureur.",false,"FAUX — Psaume 27:1 + Proverbes 15:1. Deux versets différents sont assemblés dans une seule affirmation. Même si chaque extrait est biblique, leur combinaison compte comme FAUSSE."],
["Ne vous inquiétez de rien ; l’amour est patient et plein de bonté.",false,"FAUX — Philippiens 4:6 + 1 Corinthiens 13:4. Deux versets différents sont assemblés dans une seule affirmation. Même si chaque extrait est biblique, leur combinaison compte comme FAUSSE."],
["Que votre parole soit accompagnée de grâce ; il y a plus de bonheur à donner qu’à recevoir.",false,"FAUX — Colossiens 4:6 + Actes 20:35. Deux versets différents sont assemblés dans une seule affirmation. Même si chaque extrait est biblique, leur combinaison compte comme FAUSSE."],
["L’homme regarde à ce qui frappe les yeux ; si nous confessons nos péchés, Dieu nous les pardonne.",false,"FAUX — 1 Samuel 16:7 + 1 Jean 1:9. Deux versets différents sont assemblés dans une seule affirmation. Même si chaque extrait est biblique, leur combinaison compte comme FAUSSE."],
["Demandez, et l’on vous donnera ; mieux vaut la fin d’une chose que son commencement.",false,"FAUX — Matthieu 7:7 + Ecclésiaste 7:8. Deux versets différents sont assemblés dans une seule affirmation. Même si chaque extrait est biblique, leur combinaison compte comme FAUSSE."],
["Il y a plus de bonheur à donner qu’à recevoir ; la foi sans les œuvres est morte.",false,"FAUX — Actes 20:35 + Jacques 2:26. Deux versets différents sont assemblés dans une seule affirmation. Même si chaque extrait est biblique, leur combinaison compte comme FAUSSE."],
["L’amour est patient ; l’Éternel est mon berger et je ne manquerai de rien.",false,"FAUX — 1 Corinthiens 13:4 + Psaume 23:1. Deux versets différents sont assemblés dans une seule affirmation. Même si chaque extrait est biblique, leur combinaison compte comme FAUSSE."],
["Une réponse douce calme la fureur ; l’Éternel est ma lumière et mon salut.",false,"FAUX — Proverbes 15:1 + Psaume 27:1. Deux versets différents sont assemblés dans une seule affirmation. Même si chaque extrait est biblique, leur combinaison compte comme FAUSSE."],
["Que votre parole soit accompagnée de grâce ; mieux vaut un esprit patient qu’un esprit hautain.",false,"FAUX — Colossiens 4:6 + Ecclésiaste 7:8. Deux versets différents sont assemblés dans une seule affirmation. Même si chaque extrait est biblique, leur combinaison compte comme FAUSSE."],
["Ne vous inquiétez de rien ; la foi sans les œuvres est morte.",false,"FAUX — Philippiens 4:6 + Jacques 2:26. Deux versets différents sont assemblés dans une seule affirmation. Même si chaque extrait est biblique, leur combinaison compte comme FAUSSE."],
["Si nous confessons nos péchés, il est fidèle et juste pour nous les pardonner ; demandez, et l’on vous donnera.",false,"FAUX — 1 Jean 1:9 + Matthieu 7:7. Deux versets différents sont assemblés dans une seule affirmation. Même si chaque extrait est biblique, leur combinaison compte comme FAUSSE."]
]},
{e:"⚖️",t:"Le tribunal",cat:"equipe",i:"Accuse ou défends, avec des versets !",r:["Je vous présente une situation ou une question biblique. Une équipe joue l’accusation, l’autre joue la défense.","Chaque équipe prépare ses arguments et doit les appuyer avec des versets bibliques. Vous devrez expliquer pourquoi votre position est la bonne.","Le jury écoute les deux équipes, puis choisit l’argumentation la plus convaincante. Alors, défendez bien votre point de vue !"],q:"Une équipe accuse, une défend, un jury juge",o:"Convaincre le jury avec des versets"},
{e:"🎤",t:"Le prêche improvisé",cat:"equipe",i:"Un mot au hasard, une mini-prédication !",r:["Je tire un mot au hasard et je te le donne. Tu as 30 secondes pour préparer ton idée.","Ensuite, tu as 1 minute pour faire une mini-prédication devant tout le monde.","Explique le lien entre le mot et la Bible, puis cite au moins un verset. Pas besoin d’être parfait : sois clair et fais passer ton message !"],q:"Un participant à la fois",o:"Relier un mot à un enseignement et à un verset",p:[["30 s",30],["1 min",60]],m:"mots",x:["la foi","la grâce","le pardon","la repentance","l’espérance","l’amour","la prière","la louange","l’adoration","le sacrifice","l’alliance","la promesse","la vérité","la sagesse","l’obéissance","la persévérance","la tentation","la délivrance","la guérison","le salut","la résurrection","le royaume de Dieu","le Saint-Esprit","la nouvelle naissance","le fruit de l’Esprit","le bon berger","la brebis perdue","le fils prodigue","le bon Samaritain","David et Goliath","Moïse","Noé","Abraham","Joseph","Daniel dans la fosse aux lions","Esther","Ruth","Jonas","Jean-Baptiste","Pierre","Paul","Marie de Magdala","Jérusalem","Bethléem","Jéricho","le désert","la mer Rouge","le Jourdain","le mont Sinaï","Golgotha","la crèche","l’arche de Noé","l’arche de l’alliance","la manne","le bâton de Moïse","la fronde de David","la couronne d’épines","la croix","le tombeau vide","la Pentecôte","la multiplication des pains","la tempête apaisée","la marche sur l’eau","la parabole du semeur","la tour de Babel","les dix commandements","les murailles de Jéricho","la vallée des ossements","la lumière du monde","le sel de la terre","la porte étroite","le cep et les sarments","l’armure de Dieu"]},
{e:"⚡",t:"QUIZ LIVE",cat:"individuel",i:"Un quiz biblique en direct : réponds vite, marque des points et grimpe dans le classement individuel.",r:["Chacun joue individuellement sur son téléphone. Quand je lance le QUIZ LIVE, les questions apparaissent sur vos écrans.","Pour chaque question, choisis une réponse et valide-la avant la fin du chronomètre. Tu n’as droit qu’à une seule réponse.","Une bonne réponse rapporte des points. Plus tu réponds vite, plus tu peux gagner un bonus. Le classement individuel se met à jour pendant le jeu."],q:"Tous les participants inscrits, chacun sur son téléphone",o:"Répondre correctement et rapidement"},
{e:"🧩",t:"Le Classement mystère",cat:"equipe",i:"Replace cinq événements bibliques dans le bon ordre chronologique !",r:["Chaque équipe prend un téléphone. Je vous présente cinq événements bibliques dans le désordre.","En 45 secondes, remettez les cinq événements dans le bon ordre. Vous pouvez changer votre classement avant de valider.","Attention : une seule réponse par équipe et par manche. Il y a 3 manches ; chaque événement bien placé rapporte 2 points, soit 30 points maximum."],q:"Par équipes, un téléphone par équipe",o:"Retrouver l’ordre chronologique de cinq événements en 3 manches",p:[["45 s",45]]},
{e:"🎧",t:"Blind Test Gospel",cat:"equipe",i:"Reconnais les chants gospel avant les autres équipes et sois le premier à buzzer !",r:["Nous allons écouter 10 extraits de chants gospel. Gardez votre buzzer près de vous !","Quand vous reconnaissez un chant, appuyez sur le bouton BUZZER de votre téléphone. La première équipe à buzzer a 5 secondes pour donner le titre ou le nom de l’artiste.","Bonne réponse : 10 points. Si elle se trompe, l’animateur réinitialise le buzzer et les autres équipes peuvent tenter leur chance : la bonne réponse rapporte alors 5 points."],q:"Par équipes, avec les buzzers sur vos téléphones",o:"Reconnaître le plus de chants gospel sur 10 extraits",p:[["5 s",5]]},
{e:"🎭",t:"La scène biblique mystère",cat:"equipe",i:"Mime une scène de la Bible sans parler et fais-la deviner !",r:["Je choisis une scène biblique et je l’envoie en privé à l’équipe qui doit la mimer. Seuls les joueurs désignés voient la scène sur leur téléphone.","Vous avez 30 secondes pour vous préparer, puis 1 minute pour faire deviner la scène. Vous pouvez utiliser vos gestes, mais vous ne devez ni parler ni faire de bruit.","Les autres équipes essaient de deviner. La première équipe qui donne la bonne réponse gagne 10 points."],q:"Par équipes, avec cartes envoyées depuis l’administration",o:"Faire deviner une scène biblique par le mime",p:[["30 s",30],["1 min",60]]},
{e:"🧩",t:"Le verset à trous",cat:"individuel",i:"Retrouve les mots manquants dans des versets bibliques et marque des points en solo.",r:["Chacun joue individuellement sur son téléphone. Un verset apparaît avec plusieurs mots cachés : retrouve les mots manquants !","Selon la consigne, tu dois choisir les bons mots ou les écrire. Tu dois envoyer ta réponse avant la fin du chronomètre.","Si tous les mots sont corrects, tu gagnes 10 points. Un bonus de rapidité peut s’ajouter si je l’ai activé."],q:"Individuellement, chacun sur son téléphone",o:"Retrouver les mots manquants dans les versets bibliques",p:[["20 s",20]]}
];
let v="home",k=0;const done=new Set(),$=id=>document.getElementById(id),N=J.length;
const COL=["#ff9a00","#22d3ee","#a3e635","#f472b6","#facc15","#fb7185"];
let teams=[];try{teams=JSON.parse(localStorage.getItem("avb")||"[]")}catch(e){}
if(!teams.length)teams=[1,2,3].map(n=>({n:"Équipe "+n,s:0}));
const save=()=>{try{localStorage.setItem("avb",JSON.stringify(teams))}catch(e){}};
let teamDbPromise=null;
async function getTeamDb(){const cfg=window.AVB_SUPABASE||{};if(!cfg.url||!cfg.anonKey)throw Error("Supabase non configuré");if(!teamDbPromise)teamDbPromise=import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm").then(m=>m.createClient(cfg.url,cfg.anonKey,{auth:{persistSession:true,autoRefreshToken:true}}));return teamDbPromise}
let sharedChannel=null,sharedBusy=false;
async function loadSharedTeams(){if(sharedBusy)return;sharedBusy=true;try{const c=await getTeamDb(),[r,s]=await Promise.all([c.from("teams").select("id,name,color,created_at").eq("event_id","avb-live").order("created_at"),c.from("team_scores").select("team_id,points").eq("event_id","avb-live")]);if(r.error)throw r.error;if(!r.data?.length)return;if(s.error)throw s.error;const totals=new Map();s.data.forEach(x=>totals.set(x.team_id,(totals.get(x.team_id)||0)+Number(x.points||0)));teams=r.data.map(x=>({id:x.id,n:x.name,s:Number(totals.get(x.id)||0)}));save();if(!$("sc").hidden)drawSc();drawCs();}catch(e){console.warn("Synchronisation des équipes et scores indisponible",e)}finally{sharedBusy=false}}
async function startSharedSync(){try{const c=await getTeamDb();await loadSharedTeams();if(sharedChannel)await c.removeChannel(sharedChannel);sharedChannel=c.channel("avb-main-shared").on("postgres_changes",{event:"*",schema:"public",table:"teams",filter:"event_id=eq.avb-live"},loadSharedTeams).on("postgres_changes",{event:"*",schema:"public",table:"team_scores",filter:"event_id=eq.avb-live"},loadSharedTeams).subscribe();}catch(e){console.warn("Synchronisation temps réel indisponible",e)}}
startSharedSync();
const PUBLIC_DRAW_API=(window.AVB_SUPABASE?.url||"")+"/functions/v1/avb-games";
async function publicDrawCall(action,type){const cfg=window.AVB_SUPABASE||{};const r=await fetch(PUBLIC_DRAW_API,{method:"POST",headers:{"Content-Type":"application/json","apikey":cfg.anonKey||""},body:JSON.stringify({action,draw_type:type})});const d=await r.json();if(!r.ok||d.error)throw Error(d.error||"Tirage indisponible");return d}
async function loadPublicDraw(type){try{const d=await publicDrawCall("public-draw-state",type);const el=$("public-draw-count-"+type);if(el)el.textContent=d.remaining+" jeu(x) restant(s) sur "+d.total;const b=document.querySelector('[data-public-draw="'+type+'"]');if(b){b.disabled=d.remaining===0;b.textContent=d.remaining?"🎲 Tirer un jeu "+(type==="team"?"collectif":"individuel"):"Pioche épuisée";}}catch(e){const el=$("public-draw-count-"+type);if(el)el.textContent=e.message}}
async function publicDraw(type){const b=document.querySelector('[data-public-draw="'+type+'"]'),wheel=$("public-wheel-"+type);if(!b||b.disabled||b.dataset.busy)return;b.dataset.busy="1";b.disabled=true;wheel.classList.add("spinning");$("public-draw-result-"+type).textContent="La roue tourne…";$("public-draw-status").textContent="Le tirage est en cours…";try{await new Promise(r=>setTimeout(r,1400));const d=await publicDrawCall("public-draw",type);wheel.classList.remove("spinning");wheel.textContent=d.selected.icon;$("public-draw-result-"+type).textContent=d.selected.title;$("public-draw-status").textContent="🎉 Le jeu tiré est : "+d.selected.title+". Il est maintenant retiré de cette pioche.";await loadPublicDraw(type)}catch(e){wheel.classList.remove("spinning");$("public-draw-status").textContent=e.message;await loadPublicDraw(type)}finally{delete b.dataset.busy}}

let t=900,lastSet=900,run=false,iv=null,ac=null;
const fmt=x=>String(Math.floor(x/60)).padStart(2,"0")+":"+String(x%60).padStart(2,"0");
function beep(n){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();for(let i=0;i<n;i++){const o=ac.createOscillator(),g=ac.createGain(),b=ac.currentTime+i*.45;o.frequency.value=880;o.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(.5,b);g.gain.exponentialRampToValueAtTime(.001,b+.35);o.start(b);o.stop(b+.4)}}catch(e){}}

// 🔊 Ambiance sonore globale — sons synthétisés, sans fichiers audio externes.
(function(){
 const KEY="avb-sounds-enabled";
 let enabled=true;
 try{enabled=localStorage.getItem(KEY)!=="off"}catch(e){}
 let ctx=null;
 const patterns={
  click:[[520,0,.045,"sine",.045]],
  nav:[[440,0,.07,"sine",.045],[660,.055,.09,"sine",.035]],
  photo:[[660,0,.08,"sine",.04],[880,.07,.12,"sine",.035]],
  notification:[[740,0,.12,"sine",.06],[988,.14,.16,"sine",.055],[1175,.34,.2,"sine",.045]],
  success:[[523,0,.12,"sine",.06],[659,.12,.12,"sine",.06],[784,.24,.22,"sine",.06]],
  error:[[260,0,.16,"triangle",.055],[190,.16,.22,"triangle",.05]]
 };
 function play(type){
  if(!enabled)return;
  try{
   const AC=window.AudioContext||window.webkitAudioContext;
   if(!AC)return;
   ctx=ctx||new AC();
   if(ctx.state==="suspended")ctx.resume();
   (patterns[type]||patterns.click).forEach(([freq,delay,duration,wave,volume])=>{
    const osc=ctx.createOscillator(),gain=ctx.createGain(),start=ctx.currentTime+delay;
    osc.type=wave;osc.frequency.setValueAtTime(freq,start);
    gain.gain.setValueAtTime(.0001,start);
    gain.gain.exponentialRampToValueAtTime(volume,start+.012);
    gain.gain.exponentialRampToValueAtTime(.0001,start+duration);
    osc.connect(gain);gain.connect(ctx.destination);osc.start(start);osc.stop(start+duration+.02);
   });
  }catch(e){}
 }
 function setEnabled(value){
  enabled=!!value;
  try{localStorage.setItem(KEY,enabled?"on":"off")}catch(e){}
  const button=document.getElementById("avb-sound-toggle");
  if(button){button.textContent=enabled?"🔊 Sons activés":"🔇 Sons désactivés";button.setAttribute("aria-pressed",String(enabled));}
 }
 function mount(){
  if(document.getElementById("avb-sound-toggle"))return;
  const button=document.createElement("button");
  button.id="avb-sound-toggle";button.type="button";button.className="avb-sound-toggle";
  button.addEventListener("click",()=>{setEnabled(!enabled);if(enabled)play("success")});
  const toolbar=document.getElementById("top");
  if(toolbar)toolbar.appendChild(button);else document.body.appendChild(button);
  setEnabled(enabled);
 }
 window.AVBSound={play,setEnabled,isEnabled:()=>enabled};
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount,{once:true});else mount();
 document.addEventListener("click",event=>{
  const target=event.target.closest&&event.target.closest("button,a,[role=button],.avb-photo-open");
  if(!target||target.id==="avb-sound-toggle"||target.disabled)return;
  const kind=target.matches(".avb-photo-open")?"photo":
   target.matches("[data-g],.gc,.tile")?"nav":
   target.matches("[data-a=reveal]")?"success":
   target.matches("[data-a=draw]")?"photo":"click";
  play(kind);
 },true);
})();
function snd(ok){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();(ok?[[660,0],[880,.16]]:[[220,0],[160,.2]]).forEach(([f,d])=>{const o=ac.createOscillator(),g=ac.createGain(),b=ac.currentTime+d;o.type=ok?"sine":"sawtooth";o.frequency.value=f;o.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(.4,b);g.gain.exponentialRampToValueAtTime(.001,b+.3);o.start(b);o.stop(b+.35)})}catch(e){}}
let q=0,shown=false,word="";
function paint(){const el=$("tm");if(!el)return;el.textContent=fmt(t);const c=$("cb");c.classList.toggle("warn",run&&t<=10&&t>0);c.classList.toggle("end",t===0);$("tg").textContent=run?"⏸ Pause":t===0?"↺ Relancer":"▶ Lancer"}
let countdownTimers=[];
function clearCountdown(){countdownTimers.forEach(clearTimeout);countdownTimers=[];const layer=$("avb-countdown");if(layer){layer.classList.remove("show");layer.setAttribute("aria-hidden","true")}}
function stop(){run=false;clearInterval(iv);clearCountdown()}
function setT(x){stop();t=lastSet=x;paint()}
function resetT(){stop();t=lastSet=900}
function startTimerNow(){run=true;iv=setInterval(()=>{t--;if(t<=0){t=0;stop();beep(3)}paint()},1000);paint()}
function startCountdown(){
 let layer=$("avb-countdown");
 if(!layer){layer=document.createElement("div");layer.id="avb-countdown";layer.setAttribute("aria-hidden","true");layer.innerHTML='<div class="avb-countdown-card"><span class="avb-countdown-kicker">PRÉPAREZ-VOUS</span><strong id="avb-countdown-number">3</strong><span class="avb-countdown-caption">Le chrono démarre…</span></div>';document.body.appendChild(layer)}
 const number=$("avb-countdown-number");layer.classList.add("show");layer.setAttribute("aria-hidden","false");
 const sequence=["3","2","1","GO !"];
 sequence.forEach((value,index)=>countdownTimers.push(setTimeout(()=>{
   if(!layer.classList.contains("show"))return;
   number.textContent=value;number.classList.remove("pop");void number.offsetWidth;number.classList.add("pop");
   if(index<3){try{beep(1)}catch(e){}}
   else{const caption=layer.querySelector(".avb-countdown-caption");if(caption)caption.textContent="C'EST PARTI !";try{beep(2)}catch(e){};countdownTimers.push(setTimeout(()=>{clearCountdown();startTimerNow()},650))}
 },index*850)));
}
function toggle(){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}
 if(run){stop();paint()}else{if(t===0)t=lastSet;clearCountdown();startCountdown()}}
function openSc(o){const s=$("sc");s.hidden=!o;if(o)drawSc();else{save();if(v==="end")render()}}
function drawSc(){$("sc").innerHTML=`<div class="ovh"><h2>🏅 Scores</h2><button class="tb" data-a="scx">✕ Fermer</button></div><div class="tg">${teams.map((x,i)=>`<div class="tc" style="--c:${COL[i%6]}"><input class="nm" data-n="${i}" value="${E(x.n)}"><div class="sv">${x.s}</div><div class="sb"><button data-sc="${i}" data-d="-1">−</button><button data-sc="${i}" data-d="1">+</button></div></div>`).join("")}</div><div class="rk" id="pk" style="text-align:center"></div><div class="ovf"><button class="tb" data-sc="pick">🎲 Qui commence ?</button><button class="tb" data-sc="add">＋ Équipe</button><button class="tb" data-sc="del">－ Équipe</button><button class="tb" data-sc="zero">↺ Scores à 0</button></div>`}
async function scAct(i,d){if(i==="pick"){$("pk").textContent="🎯 "+teams[Math.floor(Math.random()*teams.length)].n;return}if(i==="add"||i==="del"){alert("La création et la suppression d’équipes se gèrent dans le tableau administrateur pour garder les deux espaces synchronisés.");return}if(i==="zero"){if(!confirm("Remettre tous les compteurs d’équipes à zéro ?"))return;try{const c=await getTeamDb(),session=await c.auth.getSession();if(!session.data.session)throw Error("Connecte-toi d’abord dans le tableau administrateur sur cet appareil.");for(const team of teams){const r=await c.rpc("avb_reset_team_score",{p_team_id:team.id});if(r.error)throw r.error;}await loadSharedTeams();}catch(e){alert(e.message||"Impossible de remettre les scores à zéro.")}return}const team=teams[+i];if(!team?.id)return;try{const c=await getTeamDb(),session=await c.auth.getSession();if(!session.data.session)throw Error("Pour modifier les scores partagés, connecte-toi d’abord au tableau administrateur sur cet appareil.");const r=await c.rpc("avb_adjust_team_score",{p_team_id:team.id,p_delta:Number(d),p_reason:"Modification depuis le site principal"});if(r.error)throw r.error;await loadSharedTeams();}catch(e){alert(e.message||"Impossible de synchroniser le score.")}}
document.addEventListener("input",e=>{if(e.target.dataset.n!==undefined){teams[+e.target.dataset.n].n=e.target.value;save()}});
document.addEventListener("change",async e=>{if(e.target.dataset.n===undefined)return;const team=teams[+e.target.dataset.n];if(!team?.id)return;try{const c=await getTeamDb(),session=await c.auth.getSession();if(!session.data.session)throw Error("Connecte-toi d’abord dans le tableau administrateur sur cet appareil.");const r=await c.from("teams").update({name:team.n}).eq("id",team.id).eq("event_id","avb-live");if(r.error)throw r.error;await loadSharedTeams();}catch(err){alert("Le nom n’a pas pu être synchronisé : "+(err.message||""));await loadSharedTeams();}});
const E=x=>String(x).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const saveD=()=>{try{localStorage.setItem("avb_d",JSON.stringify([...done]))}catch(e){}};
try{JSON.parse(localStorage.getItem("avb_d")||"[]").forEach(n=>done.add(n))}catch(e){}
const hist=()=>{try{return JSON.parse(localStorage.getItem("avb_h")||"[]")}catch(e){return[]}};
function saveSes(){try{const H=hist();H.push({d:Date.now(),t:teams.map(x=>({n:x.n,s:x.s}))});localStorage.setItem("avb_h",JSON.stringify(H.slice(-10)))}catch(e){}}
function land(){return '<div class="land"><header class="lh"><b class="brand"><img src="assets/logo-epbomi.png" alt="EPBOMI"><span>À VOS BIBLES VLB</span></b><nav><button class="tb" data-a="jeux">🎮 Les 11 jeux</button><a class="tb" href="https://gada-daniel.github.io/-Vos-Bible/pioche.html">🎲 Pioche au hasard</a><button class="tb" data-a="concept">📖 Les concepts</button><button class="tb" data-a="sc">🏅 Scores</button><button class="tb event-open" data-event-open>📱 Espace événement</button><a class="tb avb-admin-toolbar" href="admin/">🔐 Espace Admin</a></nav></header><section class="hub"><span class="eyebrow">EPBOMI · JEUNESSE VLB</span><h1>À VOS <em>BIBLES</em></h1><p>La Parole prend vie. À vous de jouer.</p><div class="hub-grid"><button class="hub-card" data-a="jeux"><span>🎮</span><b>Les 11 jeux</b><small>Accéder directement aux jeux bibliques</small><strong>Ouvrir les jeux →</strong></button><a class="hub-card draw-hub-card" href="https://gada-daniel.github.io/-Vos-Bible/pioche.html"><span>🎲</span><b>Pioche au hasard</b><small>Tire un jeu individuel ou collectif sans répétition</small><strong>Faire un tirage →</strong></a><button class="hub-card" data-a="concept"><span>📖</span><b>Les concepts</b><small>Découvrir le principe et le déroulement</small><strong>Voir les concepts →</strong></button><button class="hub-card" data-a="sc"><span>🏅</span><b>Les scores</b><small>Consulter et gérer les points des équipes</small><strong>Voir les scores →</strong></button><button class="hub-card" data-event-open><span>📱</span><b>Espace événement</b><small>Créer une session et rejoindre l’espace mobile</small><strong>Ouvrir l’espace →</strong></button></div><div class="hub-progress">'+done.size+' / '+N+' jeux joués cette séance</div></section><footer class="lf">À Vos Bibles VLB · EPBOMI</footer></div>'}
const GS=!!window.gsap&&!(window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches);
if(GS){document.body.classList.add("gs");if(window.ScrollTrigger)gsap.registerPlugin(ScrollTrigger)}
const Y=()=>innerWidth<800?24:48;
function pop(sel,o){const el=document.querySelectorAll(sel);if(el.length)gsap.fromTo(el,{y:Y(),opacity:0,scale:.94},Object.assign({y:0,opacity:1,scale:1,duration:.7,ease:"power3.out",stagger:.08,clearProps:"transform,opacity"},o||{}))}
function burst(n){const c=document.createElement("div");c.className="confetti";document.body.appendChild(c);for(let i=0;i<n;i++){const q=document.createElement("i");q.style.cssText=`left:50%;top:62%;background:${COL[i%6]};animation:none`;c.appendChild(q);const x=(Math.random()-.5)*innerWidth*1.3,up=innerHeight*(.2+Math.random()*.5);gsap.timeline({delay:Math.random()*.25}).to(q,{x:x*.6,y:-up,rotation:Math.random()*540,duration:.7+Math.random()*.4,ease:"power2.out"}).to(q,{x:x,y:innerHeight,rotation:"+="+(300+Math.random()*500),duration:1.8+Math.random()*1.2,ease:"power1.in"})}setTimeout(()=>c.remove(),4800)}
function homeIn(){if(!GS)return;gsap.fromTo(".lh",{y:-70,opacity:0},{y:0,opacity:1,duration:.8,ease:"power3.out",clearProps:"transform,opacity"});pop(".hero > *",{delay:.25,stagger:.12});
if(window.ScrollTrigger){const sel=".gc,.facts div,.hs div,.sec h2";gsap.set(sel,{opacity:0,y:60});ScrollTrigger.batch(sel,{start:"top 92%",once:true,onEnter:b=>gsap.to(b,{opacity:1,y:0,duration:.8,ease:"power3.out",stagger:.1,overwrite:true,clearProps:"transform,opacity"})})}}
let lk="";
function anim(){if(!GS)return;const key=v+":"+k,nw=key!==lk;lk=key;
if(!nw){if(v==="play"){gsap.from(".big",{y:24,opacity:0,duration:.45,ease:"power3.out",clearProps:"all"});gsap.from(".ans.ok,.ans.ko",{scale:.5,opacity:0,duration:.55,ease:"back.out(2.2)",clearProps:"all"})}return}
if(v==="home"){homeIn();return}
gsap.fromTo("#view > section",{opacity:0,y:30,scale:.98},{opacity:1,y:0,scale:1,duration:.55,ease:"power3.out",clearProps:"transform,opacity"});
if(v==="menu")pop(".tile",{delay:.15});
if(v==="intro"){gsap.from(".art",{scale:.3,rotation:-30,opacity:0,duration:1,ease:"back.out(1.6)"});pop(".panel > *",{delay:.2})}
if(v==="rules"){gsap.from(".ico",{scale:0,rotation:-90,duration:.7,ease:"back.out(2)"});pop("ol li",{delay:.2,stagger:.1});pop(".side .box",{delay:.3})}
if(v==="end"){const c=document.querySelector(".end .confetti");if(c)c.remove();gsap.from(".crown",{scale:0,rotation:-200,duration:1.1,ease:"back.out(1.8)"});pop(".rk",{delay:.5});burst(120)}}
if(GS){const sel=".gc,.tile,.btn:not(.enter)",H=el=>el.matches(".btn")?{y:-4,scale:1.04}:{y:-10,scale:1.03};
document.addEventListener("pointerover",e=>{if(e.pointerType!=="mouse")return;const el=e.target.closest(sel);if(!el||el.contains(e.relatedTarget))return;gsap.to(el,Object.assign({duration:.35,ease:"power2.out",overwrite:"auto"},H(el)));const ic=el.querySelector(".gi,.te");if(ic)gsap.fromTo(ic,{rotation:-14},{rotation:0,duration:.9,ease:"elastic.out(1,.3)"})});
document.addEventListener("pointerout",e=>{if(e.pointerType!=="mouse")return;const el=e.target.closest(sel);if(!el||el.contains(e.relatedTarget))return;gsap.to(el,{y:0,scale:1,duration:.35,ease:"power2.out",overwrite:"auto"})});
document.addEventListener("pointerdown",e=>{const b=e.target.closest&&e.target.closest(".btn:not(.enter),.tb");if(b)gsap.to(b,{scale:.93,duration:.1,overwrite:"auto"})});
const up=e=>{const b=e.target.closest&&e.target.closest(".btn:not(.enter),.tb");if(b)gsap.to(b,{scale:b.matches(".btn")&&b.matches(":hover")?1.04:1,duration:.6,ease:"elastic.out(1,.4)",overwrite:"auto"})};
document.addEventListener("pointerup",up);document.addEventListener("pointercancel",up)}
let cm=false;
function drawCs(){const c=$("cs");if(!cm||v==="home"||v==="end"){c.hidden=true;return}c.hidden=false;const m=Math.max(...teams.map(x=>x.s));c.innerHTML=teams.map((x,i)=>`<div class="cc" style="--c:${COL[i%6]}"><button data-sc="${i}" data-d="-1" aria-label="Retirer un point">−</button><span><b>${E(x.n)}${x.s===m&&m>0?" 👑":""}</b><em>${x.s}</em></span><button data-sc="${i}" data-d="1" aria-label="Ajouter un point">+</button></div>`).join("")}
function toggleCm(){cm=!cm;document.body.classList.toggle("cm",cm);$("cm").textContent=cm?"✕ Quitter le concours":"🏆 Mode concours";try{if(cm)document.documentElement.requestFullscreen();else if(document.fullscreenElement)document.exitFullscreen()}catch(e){}drawCs()}
function render(){document.body.dataset.v=v;if(GS){gsap.killTweensOf(".art,.crown,.ico");if(window.ScrollTrigger)ScrollTrigger.getAll().forEach(t=>t.kill())}
const g=J[k];let h="";
$("top").hidden=v==="home";
$("foot").hidden=!(v==="intro"||v==="rules"||v==="play");
$("nx").hidden=v!=="rules";$("pl").hidden=!(v==="rules"&&g.m);
$("nx").textContent=k===N-1?"Terminer ✓":"Jeu suivant →";
$("dots").innerHTML=J.map((_,n)=>`<button class="dot ${(v==="intro"||v==="rules")&&n===k?"on":done.has(n)?"done":""}" data-g="${n}" aria-label="Jeu ${n+1}"></button>`).join("");
if(v==="home")h=land();
if(v==="jeux")h='<section class="library-page"><div class="page-heading"><button class="tb" data-a="home">← Accueil</button><div><span class="eyebrow">À VOS BIBLES VLB</span><h1>Les jeux</h1><p>Choisis une catégorie, puis un jeu pour découvrir ses règles.</p></div></div>'+["equipe","individuel"].map(cat=>'<section class="game-category"><div class="category-heading"><h2>'+(cat==="equipe"?"👥 Jeux d’équipe":"👤 Jeux individuels")+'</h2><span>'+J.filter(g=>g.cat===cat).length+' jeu(x)</span></div><div class="cards">'+J.map((g,n)=>g.cat===cat?'<button class="gc" data-g="'+n+'"><i class="tl">'+(done.has(n)?"✓ Joué":"Jeu "+(n+1))+'</i><span class="gi">'+g.e+'</span><b>'+g.t+'</b><small>'+g.i+'</small></button>':"").join("")+'</div></section>').join("")+'</section>';
if(v==="draw")h='<section class="library-page draw-public-page"><div class="page-heading"><button class="tb" data-a="home">← Accueil</button><div><span class="eyebrow">À VOS BIBLES VLB</span><h1>🎲 Pioche au hasard</h1><p>Choisis ta catégorie et laisse le hasard décider. Un jeu déjà tiré ne peut pas ressortir avant la réinitialisation par l’administration.</p></div></div><div class="draw-public-grid"><article class="draw-public-card"><span>🎯</span><h2>Pioche individuelle</h2><p id="public-draw-count-individual">Chargement…</p><div class="public-wheel" id="public-wheel-individual">🎯</div><h3 id="public-draw-result-individual">Prêt à tirer ?</h3><button class="btn" data-public-draw="individual">🎲 Tirer un jeu individuel</button></article><article class="draw-public-card"><span>👥</span><h2>Pioche collective</h2><p id="public-draw-count-team">Chargement…</p><div class="public-wheel" id="public-wheel-team">👥</div><h3 id="public-draw-result-team">Prêt à tirer ?</h3><button class="btn" data-public-draw="team">🎲 Tirer un jeu collectif</button></article></div><p class="draw-public-status" id="public-draw-status" aria-live="polite"></p></section>';if(v==="concept")h='<section class="library-page"><div class="page-heading"><button class="tb" data-a="home">← Accueil</button><div><span class="eyebrow">À VOS BIBLES VLB</span><h1>Les concepts</h1><p>Le format de la soirée et les objectifs des jeux.</p></div></div><div class="concept-grid"><article class="concept-card"><b>11 jeux bibliques</b><p>Onze jeux pour apprendre, mémoriser et mettre ses connaissances bibliques à l’épreuve.</p></article><article class="concept-card"><b>En équipe</b><p>Les participants jouent ensemble, relèvent des défis et cumulent des points.</p></article><article class="concept-card"><b>Un animateur</b><p>L’animateur présente les défis, explique les règles et rythme la soirée.</p></article><article class="concept-card"><b>Un classement</b><p>Les scores permettent de suivre les résultats et de désigner l’équipe gagnante.</p></article></div></section>';
if(v==="menu")h=`<section class="menu"><h2 class="logo2">À VOS BIBLES</h2><div class="pill">Choisissez un jeu</div><div class="grid">${["equipe","individuel"].map(cat=>`<section class="game-category"><h3>${cat==="equipe"?"👥 Jeux d’équipe":"👤 Jeux individuels"}</h3><div class="grid">${J.map((x,n)=>x.cat===cat?`<button class="tile ${done.has(n)?"done":""}" data-g="${n}"><i class="tl">Jeu ${n+1}</i><span class="te">${x.e}</span><b>${x.t}</b></button>`:"").join("")}</div></section>`).join("")}</div></section>`;
if(v==="intro")h=`<section class="intro"><div class="art">${g.e}</div><div class="panel"><span class="pill">Jeu ${k+1} / ${N}</span><h2 class="ttl">${g.t}</h2><p>${g.i}</p>${avbGameVideo(g,k)}<button class="btn" data-a="next">Découvrir les règles →</button></div></section>`;
if(v==="rules")h=`<section class="rules"><div class="head"><span class="ico">${g.e}</span><h2>${g.t}</h2><span class="pill">Jeu ${k+1} / ${N}</span></div><div class="cols"><div class="box"><span class="tag">📋 Règles du jeu</span><ol>${g.r.map(x=>`<li>${x}</li>`).join("")}</ol></div><div class="side"><div class="box"><span class="tag">▶ Déroulement</span><ul><li>👥 ${g.q}</li><li>⏱ Durée : 15 minutes</li><li>🎯 <b>Objectif</b> : ${g.o}</li></ul></div><div class="box chrono" id="cb"><span class="tag">⏱ Chrono</span><button class="tb tfx" data-a="tf">✕ Fermer</button><div class="tm" id="tm" data-a="tf">15:00</div><div class="cbtns"><button class="btn" id="tg" data-a="tog">▶ Lancer</button><button class="btn ghost" data-a="rst">↺</button><button class="btn ghost" data-a="tf">⛶</button>${[["15 min",900]].concat(g.p||[]).map(p=>`<button class="btn ghost" data-p="${p[1]}">${p[0]}</button>`).join("")}</div></div></div></div></section>`;
if(v==="end")h=`<section class="end">${GS?"":`<div class="confetti">${Array.from({length:40},(_,i)=>`<i style="left:${Math.random()*100}%;background:${COL[i%6]};animation-delay:${Math.random()*3}s"></i>`).join("")}</div>`}<div class="crown">🏆</div><h1 class="logo"><span>BRAVO !</span></h1>${teams.map((x,i)=>({...x,c:COL[i%6]})).sort((a,b)=>b.s-a.s).map((x,n)=>`<div class="rk">${["🥇","🥈","🥉"][n]||"▪"} ${E(x.n)} : <b style="color:${x.c}">${x.s}</b></div>`).join("")}<div class="cta"><button class="btn" data-a="menu">Retour au menu</button><button class="btn ghost" data-a="newsess">Nouvelle séance</button></div></section>`;
if(v==="play"){if(g.m==="phrases"){const x=g.x[q%g.x.length];h=`<section class="play"><div class="pill">${q%g.x.length+1} / ${g.x.length}</div><div class="big">« ${x[0]} »</div><div class="ans ${shown?(x[1]?"ok":"ko"):""}">${shown?(x[1]?"✅ C’est écrit ! "+x[2]:"❌ Inventé ! "+x[2]):"&nbsp;"}</div><div class="pbtn"><button class="btn ghost" data-a="pprev">←</button><button class="btn" data-a="reveal">👁 Voir la réponse</button><button class="btn ghost" data-a="pnext">→</button></div></section>`}else h=`<section class="play"><div class="pill">🎤 Mot du prêche</div><div class="big word">${word||"?"}</div><div class="pbtn"><button class="btn" type="button" data-a="draw-word" id="avb-draw-word">🎲 Tirer un mot</button></div><div class="box chrono" id="cb" style="max-width:760px;margin:36px auto 0"><span class="tag">⏱ Chrono</span><button class="tb tfx" data-a="tf">✕ Fermer</button><div class="tm" id="tm" data-a="tf">00:30</div><div class="cbtns"><button class="btn" id="tg" data-a="tog">▶ Lancer</button><button class="btn ghost" data-a="tf">⛶</button>${[["30 s",30],["1 min",60]].map(p=>`<button class="btn ghost" data-p="${p[1]}">${p[0]}</button>`).join("")}</div></div></section>`}
if(v==="play"&&g.m!=="phrases"&&g.m!=="mots")h='<section class="play avb-game-launch-wait"><div class="art">'+g.e+'</div><div class="pill">🎮 INTERFACE DE JEU EN DIRECT</div><h2>'+E(g.t)+'</h2><p>Cette partie se pilote depuis le centre de pilotage de l’administration. L’animateur prépare la manche et la lance ; le grand écran et les téléphones des participants se synchronisent automatiquement.</p><p class="avb-game-wait-status">En attente du lancement par l’animateur…</p><a class="btn" href="admin/">Ouvrir le centre de pilotage</a></section>';
$("view").innerHTML=h;if(v==="rules"||(v==="play"&&g.m==="mots"))paint();if(v==="draw"){loadPublicDraw("individual");loadPublicDraw("team")}drawCs();anim();
}
function go(a){stop();
if(a==="menu")v="menu";else if(a==="home")v="home";else if(a==="jeux")v="jeux";else if(a==="concept")v="concept";else if(a==="draw-page")v="draw";else if(a==="play"){v="play";q=0;shown=false;word="";if(J[k].m==="mots")t=lastSet=30}
else if(a==="next"){if(v==="home")v="jeux";else if(v==="intro")v="rules";else if(v==="rules"){done.add(k);saveD();if(k<N-1){k++;v="intro";resetT()}else{v="end";saveSes()}}else if(v==="end")v="menu"}
else if(a==="back"){if(v==="play")v="rules";else if(v==="rules")v="intro";else if(v==="intro")v="menu";else if(v==="menu")v="home";else if(v==="end"){v="rules"}}
render();
}
document.addEventListener("click",e=>{const p=e.target.closest(".draw-hub-card, a[href*=\"pioche.html\"]");if(p){e.preventDefault();e.stopImmediatePropagation();window.location.assign("https://gada-daniel.github.io/-Vos-Bible/pioche.html");}},true);
 document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("#avb-draw-word,[data-a=draw-word]");if(!b)return;e.preventDefault();e.stopImmediatePropagation();const G=J[k];if(!G||G.m!=="mots")return;const pool=Array.isArray(G.x)?G.x.filter(x=>String(x)!==String(word)):[];const choices=pool.length?pool:G.x;if(!Array.isArray(choices)||!choices.length)return;word=choices[Math.floor(Math.random()*choices.length)];stop();t=lastSet=30;beep(1);render();},true);
document.onclick=e=>{const drawBtn=e.target.closest("[data-public-draw]");if(drawBtn){publicDraw(drawBtn.dataset.publicDraw);return}const b=e.target.closest("[data-a],[data-g],[data-p],[data-sc],[data-s]");if(!b)return;
if(b.dataset.p){setT(+b.dataset.p);return}
if(b.dataset.sc!==undefined){scAct(b.dataset.sc,b.dataset.d);return}
if(b.dataset.s){const t=document.getElementById(b.dataset.s);if(t)t.scrollIntoView({behavior:"smooth"});return}
const a=b.dataset.a;if(a==="newsess"){done.clear();teams.forEach(x=>x.s=0);saveD();save();k=0;v="menu";render();return}const G=J[k],L=G.x?G.x.length:0;
if(a==="tf"){const c=$("cb");if(c)c.classList.toggle("full");return}
if(a==="reveal"){shown=true;snd(G.x[q%L][1]);render();if(GS&&G.x[q%L][1])burst(28);return}
if(a==="pnext"||a==="pprev"){q=(q+(a==="pnext"?1:L-1))%L;shown=false;render();return}
if(a==="draw-word"||a==="draw"){const pool=Array.isArray(G.x)?G.x.filter(x=>String(x)!==String(word)):[];const choices=pool.length?pool:G.x;if(!Array.isArray(choices)||!choices.length){word="Aucun mot disponible";render();return}word=choices[Math.floor(Math.random()*choices.length)];stop();t=lastSet=30;beep(1);render();return}
if(a==="tog"){toggle();return}if(a==="rst"){setT(lastSet);return}if(a==="sc"){openSc(true);return}if(a==="scx"){openSc(false);return}
if(b.dataset.g!==undefined){if(+b.dataset.g===6){location.href="quiz/";return}k=+b.dataset.g;v="intro";resetT();render()}else go(a)};
document.onkeydown=e=>{if(e.target.tagName==="INPUT")return;const o=!$("sc").hidden;if(e.key==="Escape"){const c=$("cb");if(c&&c.classList.contains("full")){c.classList.remove("full");return}o?openSc(false):go("menu");return}if(o)return;
if(v==="play"){const G=J[k];if(e.key==="ArrowRight"||e.key==="Enter"){e.preventDefault();document.querySelector(G.m==="mots"?"[data-a=draw]":shown?"[data-a=pnext]":"[data-a=reveal]").click();return}if(e.key===" "){e.preventDefault();if(G.m==="mots")toggle();return}}
if(e.key===" "){e.preventDefault();if(v==="rules")toggle();else if(v!=="menu")go("next")}if(e.key==="ArrowRight"||e.key==="Enter"){e.preventDefault();if(v!=="menu")go("next")}if(e.key==="ArrowLeft")go("back");if(e.key==="s"||e.key==="S")openSc(true);if(e.key==="c"||e.key==="C")toggleCm();if(e.key==="t"||e.key==="T"){const c=$("cb");if(c)c.classList.toggle("full")}};
$("fs").onclick=()=>{try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}catch(e){}};
$("cm").onclick=toggleCm;
render();
