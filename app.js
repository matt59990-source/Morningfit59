'use strict';
const EX=[
{id:'squat',code:'J',name:'Squat / fente statique',muscle:'Quadriceps · fessiers',group:'Jambes',min:10,max:20,rest:120,unit:'rép.',equip:'Poids du corps',setup:'Debout, pieds à largeur confortable, sol stable. Pour la fente, place un pied devant l’autre.',how:['Descends en pliant les hanches et les genoux dans une amplitude confortable.','Garde le dos neutre et les genoux dans l’axe des pieds.','Remonte en poussant le sol. En fente, fais toutes les répétitions de chaque côté ; saisis le nombre du côté le plus faible.'],easy:'Squat avec amplitude réduite, puis squat classique.',hard:'Passe au squat avec pause, puis à la fente statique et enfin à la fente avec pause. Ne progresse que si l’équilibre et la technique restent bons.',variants:['Squat amplitude réduite','Squat classique','Squat avec pause','Fente statique','Fente avec pause'],defaultLoad:'Squat classique'},
{id:'push',code:'P',name:'Pompes',muscle:'Pectoraux · triceps',group:'Pectoraux',min:6,max:15,rest:120,unit:'rép.',equip:'Poids du corps',setup:'Mains légèrement plus larges que les épaules, corps aligné, appui stable au sol ou au mur.',how:['Contracte abdominaux et fessiers.','Descends de façon contrôlée, coudes orientés légèrement vers l’arrière.','Pousse en conservant la même position gainée.'],easy:'Pompes contre un mur ou sur les genoux.',hard:'Passe progressivement aux pompes classiques, puis aux pompes avec pause basse ou mains rapprochées.',variants:['Pompes au mur','Pompes sur les genoux','Pompes classiques','Pompes avec pause','Pompes mains rapprochées'],defaultLoad:'Pompes sur les genoux'},
{id:'row',code:'D',name:'Tirage auto-résisté',muscle:'Dos · biceps',group:'Dos',min:8,max:15,rest:120,unit:'rép. / côté',perSide:true,equip:'Aucun matériel',setup:'Debout ou assis au sol. Tends un bras vers l’avant et saisis doucement son avant-bras avec la main opposée.',how:['Le bras qui travaille tire son coude vers les côtes. L’autre main oppose une résistance progressive et contrôlée vers l’avant.','Reviens lentement vers le départ, sans à-coup ni torsion du buste et sans bloquer la respiration.','Répète des deux côtés avec un effort similaire. Une série correspond aux deux côtés ; saisis les répétitions du côté le plus faible.'],easy:'Commence avec une auto-résistance légère. Le mouvement doit rester fluide.',hard:'Augmente graduellement la force opposée par l’autre main, sans mouvement brusque. L’effort est estimé et moins mesurable qu’un vrai tirage chargé.',variants:['Auto-résistance légère','Auto-résistance modérée','Auto-résistance soutenue'],defaultLoad:'Auto-résistance modérée'},
{id:'hinge',code:'F',name:'Pont fessier au sol',muscle:'Fessiers · chaîne postérieure',group:'Chaîne postérieure',min:10,max:20,rest:120,unit:'rép.',equip:'Poids du corps',setup:'Allongé sur le dos, genoux fléchis, pieds à plat, bras au sol.',how:['Serre les fessiers et pousse les talons dans le sol.','Soulève le bassin jusqu’à aligner les épaules, les hanches et les genoux, sans cambrer.','Redescends lentement. Dans la variante une jambe, réalise les deux côtés et saisis le nombre du côté le plus faible.'],easy:'Pont fessier à deux jambes, amplitude confortable.',hard:'Ajoute une pause en haut, puis passe au pont sur une jambe. Éloigne légèrement les talons pour solliciter davantage les ischio-jambiers si le mouvement reste confortable.',variants:['Pont à deux jambes','Pont avec pause','Pont une jambe','Pont une jambe avec pause'],defaultLoad:'Pont à deux jambes'},
{id:'press',code:'E',name:'Pompes en V (pike)',muscle:'Épaules · triceps',group:'Épaules',min:6,max:12,rest:120,unit:'rép.',equip:'Poids du corps',setup:'Mains et pieds sur le sol, hanches hautes, corps en V inversé. Garde une position confortable pour les poignets.',how:['Plie progressivement les coudes en amenant la tête entre les mains sans toucher le sol.','Pousse le sol pour remonter, sans accélérer ni cambrer.','Garde les hanches hautes et ne force pas l’amplitude si tu débutes.'],easy:'Pompes en V avec genoux fléchis et petite amplitude, ou pompes au mur si nécessaire.',hard:'Augmente l’amplitude progressivement, puis ajoute une pause contrôlée dans la position basse.',variants:['Pompes en V petite amplitude','Pompes en V classiques','Pompes en V avec pause'],defaultLoad:'Pompes en V petite amplitude'},
{id:'core',code:'A',name:'Roue abdominale',muscle:'Abdominaux · gainage',group:'Abdominaux',min:5,max:12,rest:90,unit:'rép.',equip:'Roue abdominale',setup:'À genoux sur un sol stable et confortable, roue sous les épaules. Garde le bassin légèrement rentré.',how:['Déroule la roue lentement sur une courte distance.','Garde le tronc gainé, sans laisser le bassin tomber ni le dos se creuser.','Reviens en contrôlant le mouvement, sans tirer sur le bas du dos.'],easy:'Dead bug : allongé sur le dos, abaisse bras et jambe opposés en gardant le bas du dos stable. Compte une répétition de chaque côté.',hard:'Augmente graduellement la distance parcourue, à genoux, sans augmenter brutalement l’amplitude. Ne passe pas à la version debout.',variants:['Dead bug','Roue · petite amplitude','Roue · amplitude moyenne','Roue · amplitude confortable'],defaultLoad:'Roue · petite amplitude'}
];
const SRC=[
['ACSM · recommandations 2026','https://pmc.ncbi.nlm.nih.gov/articles/PMC12965823/','Synthèse de revues : résistance progressive, entraînement à domicile, volume hebdomadaire.'],
['Robinson et al. · 2024','https://pubmed.ncbi.nlm.nih.gov/38970765/','Proximité de l’échec et hypertrophie : travailler assez près de la limite, sans nécessité d’échec systématique.'],
['Ramos-Campo et al. · 2024','https://pubmed.ncbi.nlm.nih.gov/38595233/','Full body et split : résultats comparables lorsque le volume est équivalent.'],
['Singer et al. · 2024','https://pubmed.ncbi.nlm.nih.gov/39205815/','Repos entre séries : avantage modeste au-delà de 60 secondes ; aucune nécessité de précipiter les séries.'],
['Lopez et al. · 2021','https://pubmed.ncbi.nlm.nih.gov/33433148/','Des résistances légères à fortes peuvent stimuler l’hypertrophie si l’effort est adapté.'],
['Kikuchi & Nakazato · 2017','https://pubmed.ncbi.nlm.nih.gov/29541130/','Chez de jeunes hommes, des pompes avec une difficulté adaptée ont produit une hypertrophie comparable au développé couché léger sur huit semaines.']
];
const NAV=[['home','⌂','Aujourd’hui'],['session','▸','Séance'],['progress','▥','Progrès']];
const ROUTES=['home','session','progress','program','settings'];
const KEY='morningfit-v1';
const DEFAULT={version:1,settings:{name:'',days:[1,3,5],sets:'auto',rest:120},sessions:[],draft:null,measures:[]};
const fresh=()=>JSON.parse(JSON.stringify(DEFAULT));
const esc=(x)=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=(n,lo,hi)=>Math.max(lo,Math.min(hi,Number(n)||lo));
const id=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const E=(key)=>EX.find(x=>x.id===key);
const dateKey=d=>{d=new Date(d);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const fmtDate=d=>new Date(d).toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'short'});
const shortDate=d=>new Date(d).toLocaleDateString('fr-FR',{day:'numeric',month:'short'});
const today=()=>dateKey(new Date());
const weekStart=(d=new Date())=>{const x=new Date(d);x.setHours(0,0,0,0);x.setDate(x.getDate()-((x.getDay()+6)%7));return x};
const plusDays=(x,n)=>{let d=new Date(x);d.setDate(d.getDate()+n);return d};
const inWeek=(s,w=weekStart())=>new Date(s.finished)>=w&&new Date(s.finished)<plusDays(w,7);
const totalSets=s=>Object.values(s.logs||{}).reduce((a,v)=>a+v.length,0);
const totalReps=s=>Object.values(s.logs||{}).flat().reduce((a,v)=>a+v.reps,0);
const plannedSets=st=>{
 if(st.settings.sets!=='auto')return Number(st.settings.sets);
 const valid=st.sessions.filter(s=>s.complete&&EX.every(ex=>currentLogs(s,ex.id).length>=2));
 if(valid.length<6)return 2;
 const recent=valid.slice(-2).flatMap(s=>EX.flatMap(ex=>currentLogs(s,ex.id)));
 return recent.filter(l=>l.rir<=1).length>recent.length/2?2:3;
};
const completeSessions=st=>st.sessions.filter(s=>s.complete);
const estimate=(n)=>n===2?'25–35 min':n===3?'35–50 min':'45–65 min';
const isCurrentVariant=(key,value)=>E(key)?.variants?.includes(value);
const visibleVariant=(key,value)=>isCurrentVariant(key,value)?value:'Ancienne variante (archive)';
const currentLogs=(s,key)=>(s.logs[key]||[]).filter(l=>isCurrentVariant(key,l.load));
const getLast=(st,key)=>[...st.sessions].reverse().map(s=>(s.logs[key]||[]).filter(l=>isCurrentVariant(key,l.load))).find(logs=>logs.length)||[];
const isUnilateral=(key,variant)=>key==='row'||(key==='squat'&&variant.startsWith('Fente'))||(key==='hinge'&&variant.includes('une jambe'))||(key==='core'&&variant==='Dead bug');
const nextVariant=(ex,load)=>ex.variants[Math.min(ex.variants.length-1,Math.max(0,ex.variants.indexOf(load))+1)];
const previousVariant=(ex,load)=>ex.variants[Math.max(0,ex.variants.indexOf(load)-1)];
const historyFor=(st,ex)=>[...st.sessions].reverse().map(s=>({session:s,logs:currentLogs(s,ex.id)})).filter(s=>s.logs.length);
const mean=ls=>ls.reduce((a,l)=>a+l.reps,0)/ls.length;
const allAtTop=(h,ex,load)=>h&&h.logs.length>=h.session.target&&h.logs.every(l=>l.load===load&&l.reps>=ex.max&&l.rir>=2);
const advice=(st,ex)=>{
 const history=historyFor(st,ex),last=history[0];
 if(!last)return {title:'Point de départ',text:'Fais le mouvement proprement, en gardant de la marge.',load:ex.defaultLoad,reps:ex.min,kind:'start'};
 const load=last.logs.at(-1).load,ls=last.logs.filter(l=>l.load===load),base=Math.round(mean(ls));
 const hard=ls.filter(l=>l.rir<=1),low=hard.filter(l=>l.reps<ex.min);
 if(low.length>=1&&previousVariant(ex,load)!==load)return {title:'Un palier plus accessible',text:'Le coach facilite le mouvement pour garder une bonne technique.',load:previousVariant(ex,load),reps:ex.min,kind:'easier'};
 if(allAtTop(last,ex,load)&&(allAtTop(history[1],ex,load)||ls.every(l=>l.rir>=4))&&nextVariant(ex,load)!==load)return {title:'Niveau supérieur',text:'Tu maîtrises cette variante. On passe au palier suivant, avec moins de répétitions.',load:nextVariant(ex,load),reps:ex.min,kind:'level'};
 if(hard.length>ls.length/2)return {title:'On consolide',text:'Le coach réduit un peu la cible pour conserver de la marge.',load,reps:num(base-1,1,ex.max),kind:'easier'};
 if(ls.every(l=>l.rir>=2))return {title:base<ex.max?'Un petit progrès':'Niveau à consolider',text:base<ex.max?'Objectif : une répétition de plus si tu te sens bien.':'Garde cette variante et confirme ta maîtrise.',load,reps:num(base+1,1,ex.max),kind:base<ex.max?'up':'steady'};
 return {title:'On stabilise',text:'On garde le niveau pour mieux maîtriser le mouvement.',load,reps:num(base,1,ex.max),kind:'steady'};
};
const setPlan=(st,d,ex)=>{
 const co=advice(st,ex),ls=(d.logs[ex.id]||[]).filter(l=>isCurrentVariant(ex.id,l.load)),last=ls.at(-1);
 if(!last)return co;
 if(last.rir<=1&&last.reps<ex.min&&previousVariant(ex,last.load)!==last.load)return {title:'On simplifie',text:'Une variante plus accessible pour cette série.',load:previousVariant(ex,last.load),reps:ex.min,kind:'easier'};
 const adjust=last.rir<=1?-1:0;
 return {title:last.rir<=1?'On ajuste la cible':'Même mouvement',text:last.rir<=1?'Privilégie une série propre avec de la marge.':'Garde le mouvement contrôlé.',load:last.load,reps:num(last.reps+adjust,1,ex.max),kind:last.rir<=1?'easier':'steady'};
};
const restFor=(st,ex,effort)=>Math.min(240,Math.max(90,(ex.id==='core'?st.settings.rest-30:st.settings.rest)+(effort<=1?30:0)));
const timeLabel=seconds=>String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');
const levelLabel=(ex,load)=>'Niveau '+(ex.variants.indexOf(load)+1)+' / '+ex.variants.length;
const effortLabel=rir=>rir>=4?'Facile':rir<=1?'Difficile':'Bien dosé';
const currentPlanRows=(st,d=null)=>EX.map(ex=>({ex,plan:d?setPlan(st,d,ex):advice(st,ex)}));
function validateData(raw){
 if(!raw||raw.version!==1||!Array.isArray(raw.sessions)||!Array.isArray(raw.measures))throw Error('Format de sauvegarde incorrect.');
 const st=fresh(), s=raw.settings||{};
 st.settings={name:String(s.name||'').slice(0,50),days:Array.isArray(s.days)?[...new Set(s.days.filter(d=>Number.isInteger(d)&&d>=0&&d<=6))].slice(0,3):[1,3,5],sets:['auto','2','3','4'].includes(String(s.sets))?String(s.sets):'auto',rest:[90,120,150].includes(Number(s.rest))?Number(s.rest):120};
 if(st.settings.days.length<2)st.settings.days=[1,3,5];
 const logsOf=logs=>{const out={};for(const ex of EX){if(Array.isArray(logs?.[ex.id]))out[ex.id]=logs[ex.id].filter(x=>x&&Number.isInteger(x.reps)&&x.reps>=1&&x.reps<=100&&Number.isInteger(x.rir)&&x.rir>=0&&x.rir<=4).slice(0,4).map(x=>({reps:x.reps,rir:x.rir,load:String(x.load||'').slice(0,100)}));else out[ex.id]=[]}return out};
 const cleanDate=x=>typeof x==='string'&&Number.isFinite(Date.parse(x));
 st.sessions=raw.sessions.filter(x=>x&&cleanDate(x.started)&&cleanDate(x.finished)).slice(-3000).map(x=>({id:String(x.id||id()),started:x.started,finished:x.finished,complete:Boolean(x.complete),target:num(x.target,2,4),logs:logsOf(x.logs),skipped:Array.isArray(x.skipped)?x.skipped.filter(k=>!!E(k)):[],note:String(x.note||'').slice(0,500)})).sort((a,b)=>a.finished.localeCompare(b.finished));
 st.measures=raw.measures.filter(x=>x&&cleanDate(x.date)).slice(-1000).map(x=>({id:String(x.id||id()),date:x.date,weight:Number(x.weight)>0?Number(x.weight):null,arm:Number(x.arm)>0?Number(x.arm):null,chest:Number(x.chest)>0?Number(x.chest):null,thigh:Number(x.thigh)>0?Number(x.thigh):null}));
 if(raw.draft&&cleanDate(raw.draft.started)){let x=raw.draft;st.draft={id:String(x.id||id()),started:x.started,target:num(x.target,2,4),phase:x.phase==='warmup'?'warmup':'active',index:num(x.index,0,6),logs:logsOf(x.logs),skipped:Array.isArray(x.skipped)?x.skipped.filter(k=>!!E(k)):[],restEnd:Number(x.restEnd)||0,restLength:num(x.restLength||120,30,300),note:String(x.note||'').slice(0,500)};}
 return st;
}
function load(){try{const raw=localStorage.getItem(KEY);return raw?validateData(JSON.parse(raw)):fresh()}catch(e){return fresh()}}
let state=typeof localStorage!=='undefined'?load():fresh(),page='home',toastTimer,viewEx='squat',rir=2,measuring=false,timerBeep=false;
let app,modal,mc,advancedOpen=false;
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));return true}catch(e){toast('Stockage indisponible : exporte tes données avant de fermer.');return false}}
function toast(msg){const t=document.querySelector('#toast');if(!t)return;t.textContent=msg;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),3700)}
function nav(p){if(!ROUTES.includes(p))return;if(p!=='settings')advancedOpen=false;page=p;render();window.scrollTo({top:0,behavior:'instant'});}
function navHtml(){return NAV.map(([p,i,l])=>'<button class="nav-btn '+(page===p?'active':'')+'" data-nav="'+p+'" '+(page===p?'aria-current="page"':'')+'><span class="nav-icon" aria-hidden="true">'+i+'</span><span>'+l+'</span></button>').join('')}
function pageTitle(title,sub){return '<div class="page-title"><div><h1>'+title+'</h1><p class="muted">'+sub+'</p></div></div>'}
function render(){
 document.getElementById('desktop-nav').innerHTML=navHtml();document.getElementById('mobile-nav').innerHTML=navHtml();
 app.innerHTML=({home:home,session:session,progress:progress,program:program,settings:settings}[page])();tick();updateOfflineStatus();
}
function weekHtml(){const w=weekStart();const dn=['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'];return '<div class="week-grid">'+dn.map((n,i)=>{const d=plusDays(w,i),k=dateKey(d),done=state.sessions.some(s=>s.complete&&dateKey(s.finished)===k),partial=!done&&state.sessions.some(s=>dateKey(s.finished)===k),plan=state.settings.days.includes(d.getDay());return '<div class="day '+(plan?'plan ':'')+(done?'done ':'')+(k===today()?'today':'')+'" aria-label="'+n+' '+d.getDate()+' '+(done?'séance terminée':partial?'séance partielle':plan?'séance prévue':'repos')+'"><span class="day-name">'+n+'</span><b>'+d.getDate()+'</b><span class="status-dot" style="'+(partial?'background:#a1bcb0':'')+'"></span></div>'}).join('')+'</div>'}
function exerciseRows(n=plannedSets(state),d=null){return currentPlanRows(state,d).map(({ex,plan})=>'<div class="exercise-row"><div class="exercise-id">'+ex.code+'</div><div class="desc"><h3>'+esc(plan.load)+'</h3><p>'+ex.group+' · '+levelLabel(ex,plan.load)+'</p></div><div class="exercise-count">'+n+' × '+plan.reps+'<br><span class="muted small">'+(isUnilateral(ex.id,plan.load)?'par côté':'rép.')+'</span></div></div>').join('')}
function home(){
 const n=plannedSets(state),weekly=state.sessions.filter(s=>inWeek(s)),done=weekly.filter(s=>s.complete).length,goal=state.settings.days.length,all=completeSessions(state).length,planned=state.settings.days.includes(new Date().getDay()),doneToday=weekly.some(s=>s.complete&&dateKey(s.finished)===today()),draft=state.draft;
 const title=draft?'On reprend ?':doneToday?'Bien joué !':planned?'C’est parti !':'Prêt pour une séance ?';
 const htext=draft?'Retrouve ta séance exactement où tu t’es arrêté.':doneToday?'Ta séance est enregistrée. Place à la récupération.':planned?'Ton coach a préparé les exercices et les répétitions selon ton évolution.':'Tu peux décaler une séance. Pense à garder du temps pour récupérer.';
 return pageTitle('Salut'+(state.settings.name?', '+esc(state.settings.name):'')+' !',new Date().toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}))+
 '<div class="stack"><section class="card hero"><div class="hero-content"><div><span class="eyebrow accent">Coach automatique</span><h2>'+title+'</h2><p>'+htext+'</p><div class="tagrow"><span class="pill">'+estimate(draft?.target||n)+'</span><span class="pill">'+(draft?.target||n)+' séries · 6 mouvements</span></div><button class="primary" data-action="'+(draft?'resume':'start')+'">'+(draft?'Reprendre':doneToday?'Nouvelle séance':'Commencer ma séance')+' <span aria-hidden="true">▶</span></button></div><div class="ring" style="--percent:'+Math.min(100,done/goal*100)+'%"><div class="ring-content"><b>'+done+'/'+goal+'</b><small>cette semaine</small></div></div></div></section>'+
 '<div class="metric-grid"><div class="metric"><b>'+all+'</b><span>Séances terminées</span></div><div class="metric"><b>'+weekly.reduce((a,s)=>a+totalSets(s),0)+'</b><span>Séries cette semaine</span></div><div class="metric"><b>'+currentPlanRows(state).filter(x=>x.plan.kind==='level'||x.plan.kind==='up').length+'</b><span>Objectifs en hausse</span></div></div>'+
 '<section class="card"><div class="section-title"><h2>Ta semaine</h2><span class="muted small">'+done+' / '+goal+' séances</span></div>'+weekHtml()+'</section>'+
 '<section class="card"><div class="section-title"><h2>'+ (draft?'Ta séance en cours':'Ta prochaine séance')+'</h2><button class="ghost" data-nav="program">Le programme</button></div><div class="workout-list">'+exerciseRows(draft?.target||n,draft)+'</div></section></div>';
}
function startSession(){
 if(state.draft){nav('session');return}
 if(state.sessions.some(s=>s.complete&&dateKey(s.finished)===today())){openModal('<h2>Deuxième séance aujourd’hui ?</h2><p>Une seconde séance complète est rarement utile. Il vaut mieux récupérer avant de solliciter à nouveau les mêmes muscles.</p><div class="dialog-footer"><button class="secondary" data-action="close">Annuler</button><button class="primary" data-action="force-start">Continuer</button></div>');return}
 newSession();
}
function newSession(){state.draft={id:id(),started:new Date().toISOString(),target:plannedSets(state),phase:'warmup',index:0,logs:Object.fromEntries(EX.map(e=>[e.id,[]])),skipped:[],restEnd:0,restLength:state.settings.rest,note:''};save();nav('session')}
function warmup(d){return pageTitle('Prêt ?','Échauffement · 5 minutes')+'<section class="card stack"><h2>Prépare tes mouvements</h2><ol class="warmup-list" style="margin:0;padding:0"><li>2 minutes : marche dynamique, mobilisation douce des épaules et des hanches.</li><li>1 minute : squats sans charge et charnières de hanches lentes.</li><li>2 minutes : quelques pompes faciles, ponts fessiers et mouvements des épaules.</li></ol><div class="hint"><h3>Avant de démarrer</h3><p>Vérifie que le sol est stable, la roue en bon état et que tu as assez d’espace. Pas d’exercice douloureux ; adapte ou passe le mouvement.</p></div><button class="primary full" data-action="warmup-done">Je suis échauffé · commencer</button><button class="ghost" data-action="cancel-draft">Annuler cette séance</button></section><section class="card" style="margin-top:16px"><h2>La séance du jour</h2><div class="workout-list">'+exerciseRows(d.target,d)+'</div></section>'}
function session(){
 const d=state.draft;
 if(!d)return pageTitle('Ta séance','Le coach prépare tes séries selon tes résultats.')+'<section class="card hero"><h2>Prêt à bouger ?</h2><p>'+plannedSets(state)+' séries · '+estimate(plannedSets(state))+' · poids du corps et roue.</p><button class="primary full" data-action="start">Commencer ▶</button></section><section class="card" style="margin-top:16px"><h2>Objectifs du jour</h2>'+exerciseRows()+'</section>';
 if(d.phase==='warmup')return warmup(d);
 if(d.index>=EX.length)return finishView(d);
 const ex=EX[d.index],logs=d.logs[ex.id],set=logs.length+1,done=totalSets(d),total=d.target*EX.length,co=setPlan(state,d,ex),load=co.load,resting=d.restEnd>Date.now();
 const previous=getLast(state,ex.id),nextInfo='Série '+set+' / '+d.target;
 const header='<div class="session-head"><div><span class="eyebrow accent">Séance guidée</span><h1 style="font-size:1.75rem;margin-top:3px">'+(resting?'Souffle un instant.':'À toi de jouer.')+'</h1></div><button class="ghost" data-action="pause">Pause</button></div><div class="session-steps"><div class="progress-head"><span>'+done+' / '+total+' séries</span><span>Mouvement '+(d.index+1)+' / 6</span></div><div class="bar"><div class="bar-fill" style="width:'+Math.min(100,done/total*100)+'%"></div></div><div class="movement-track">'+EX.map((e,i)=>'<span class="'+(i<d.index?'complete':i===d.index?'current':'')+'" title="'+esc(e.group)+'">'+(i<d.index?'✓':e.code)+'</span>').join('')+'</div></div>';
 if(resting){
  const remaining=Math.max(0,Math.ceil((d.restEnd-Date.now())/1000)),pct=Math.min(100,remaining/Math.max(1,d.restLength)*100);
  return '<div class="stack coach-session">'+header+'<section class="card rest-card"><div class="rest-top"><span class="pill good">✓ Série enregistrée</span><h2>Récupération</h2><p>Le chrono passe automatiquement à la série suivante.</p></div><div class="rest-ring" id="rest-ring" style="--remaining:'+pct+'%"><div class="rest-inner"><b id="timer-value" role="timer">'+timeLabel(remaining)+'</b><small>Temps restant</small></div></div><div class="rest-next"><span class="eyebrow">Ensuite</span><strong>'+esc(load)+'</strong><span>'+nextInfo+' · '+co.reps+' répétitions'+(isUnilateral(ex.id,load)?' / côté':'')+'</span></div><button class="secondary full" data-action="add-rest" data-value="30">+ 30 s de récupération</button><button class="ghost full" data-action="skip-rest">Je suis prêt à reprendre</button></section></div>';
 }
 return '<div class="stack coach-session">'+header+'<section class="card session-card coach-card"><div class="row between"><span class="pill good" id="level-display">'+levelLabel(ex,load)+'</span><button class="ghost" data-action="guide" data-key="'+ex.id+'">Technique</button></div><div class="exercise-focus"><span class="eyebrow">'+ex.group+' · '+nextInfo+'</span><h2 id="variant-display">'+esc(load)+'</h2><div class="step-count" aria-label="'+nextInfo+'">'+Array.from({length:d.target},(_,i)=>'<span class="'+(i<logs.length?'done':i===logs.length?'current':'')+'"></span>').join('')+'</div><div class="rep-target"><b id="target-display">'+co.reps+'</b><span id="target-unit">'+(isUnilateral(ex.id,load)?'répétitions / côté':'répétitions')+'</span></div><div class="coach-tip"><strong>'+co.title+'</strong><p>'+co.text+'</p></div></div>'+
 '<form id="set-form" class="coach-form"><details class="session-adjust"><summary>Adapter si besoin</summary><div class="adjust-body"><label for="reps" id="reps-label">Répétitions réalisées'+(isUnilateral(ex.id,load)?' / côté':'')+'</label><div class="rep-input"><button type="button" data-action="rep" data-value="-1" aria-label="Diminuer les répétitions">−</button><input id="reps" type="number" min="1" max="100" step="1" inputmode="numeric" value="'+co.reps+'"><button type="button" data-action="rep" data-value="1" aria-label="Augmenter les répétitions">+</button></div><label for="load">Variante du mouvement</label><select id="load">'+ex.variants.map(v=>'<option value="'+esc(v)+'" '+(v===load?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select><p class="form-note" id="unilateral-note" '+(isUnilateral(ex.id,load)?'':'hidden')+'>Réalise les deux côtés, saisis les répétitions du côté le plus faible.</p><small class="muted">Modifie seulement si tu changes de variante ou si tu réalises un autre nombre.</small></div></details><div class="effort-heading"><h3>Série réalisée ?</h3><span>Choisis ton ressenti pour l’enregistrer.</span></div><div class="effort-options" role="group" aria-label="Ressenti de la série"><button type="button" class="effort easy" data-action="effort" data-value="4"><span class="effort-face" aria-hidden="true">☺</span><b>Facile</b><small>4+ en réserve</small></button><button type="button" class="effort balanced" data-action="effort" data-value="2"><span class="effort-face" aria-hidden="true">✓</span><b>Bien dosé</b><small>2–3 en réserve</small></button><button type="button" class="effort hard" data-action="effort" data-value="1"><span class="effort-face" aria-hidden="true">!</span><b>Difficile</b><small>0–1 en réserve</small></button></div><p class="form-note effort-note">Si tu as fait moins ou plus que la cible, utilise « Adapter » avant de valider. Arrête le mouvement en cas de douleur.</p></form>'+
 (logs.length?'<div class="set-list">'+logs.map((l,i)=>'<div class="set-entry"><span>✓ Série '+(i+1)+' · '+l.reps+' rép.</span><span class="muted">'+esc(visibleVariant(ex.id,l.load))+' · '+effortLabel(l.rir)+'</span></div>').join('')+'</div>':'')+
 '</section><details class="card quiet-options"><summary>Options de séance</summary><div class="two-actions"><button class="secondary" data-action="skip-exercise">Passer l’exercice</button><button class="secondary" data-action="stop">Terminer plus tôt</button></div></details></div>';
}
function finishView(d){
 const full=EX.every(e=>d.logs[e.id].length===d.target);
 const improvements=EX.flatMap(ex=>{const ls=currentLogs(d,ex.id);if(!ls.length)return [];const best=ls.at(-1),past=state.sessions.flatMap(s=>currentLogs(s,ex.id)).filter(l=>l.load===best.load);return past.length&&ls.some(l=>l.load===best.load&&l.reps>Math.max(...past.map(p=>p.reps)))?[ex.group]:[]});
 return pageTitle(full?'Bien joué !':'Bilan de séance','Ta prochaine séance tiendra compte de tes résultats.')+'<section class="card hero stack finish-card"><div class="finish-trophy" aria-hidden="true">✓</div><span class="eyebrow accent">'+(full?'Mission accomplie':'Séance adaptée')+'</span><h2>'+totalSets(d)+' séries · '+totalReps(d)+' répétitions</h2><p>'+EX.filter(e=>d.logs[e.id].length>0).length+' mouvements travaillés sur 6. '+(full?'Place à la récupération.':'Chaque série compte.')+'</p>'+(improvements.length?'<div class="coach-tip"><strong>Meilleure série !</strong><p>'+improvements.join(' · ')+'</p></div>':'')+'<button class="primary full" data-action="save-session">Terminer et enregistrer ✓</button><details class="session-adjust"><summary>Ajouter une note</summary><textarea id="finish-note" rows="3" maxlength="500" placeholder="Énergie, difficulté…">'+esc(d.note)+'</textarea></details><button class="ghost full" data-action="cancel-draft">Abandonner sans enregistrer</button></section><section class="card" style="margin-top:16px"><h2>Récapitulatif</h2>'+EX.map(e=>'<div class="exercise-row"><div class="desc"><h3>'+e.group+'</h3><p>'+(d.logs[e.id].length?d.logs[e.id].map(x=>x.reps+' rép.').join(' · '):'Non réalisé')+'</p></div><span class="pill '+(d.logs[e.id].length===d.target?'good':'')+'">'+d.logs[e.id].length+'/'+d.target+'</span></div>').join('')+'</section>';
}
function refreshSetDisplay(){
 const d=state.draft;if(!d||d.index>=EX.length)return;const ex=EX[d.index],load=document.getElementById('load')?.value,reps=document.getElementById('reps')?.value;if(!load)return;
 const one=isUnilateral(ex.id,load),update=(id,value)=>{const el=document.getElementById(id);if(el)el.textContent=value};
 update('variant-display',load);update('level-display',levelLabel(ex,load));update('target-display',reps||'—');update('target-unit',one?'répétitions / côté':'répétitions');update('reps-label','Répétitions réalisées'+(one?' / côté':''));
 const note=document.getElementById('unilateral-note');if(note)note.hidden=!one;
}
function recordSet(effort){
 const d=state.draft;if(!d||d.phase!=='active'||d.index>=EX.length||d.restEnd>Date.now())return;
 const ex=EX[d.index],reps=Number(document.querySelector('#reps')?.value),loadVal=document.querySelector('#load')?.value;
 if(!Number.isInteger(reps)||reps<1||reps>100||!isCurrentVariant(ex.id,loadVal)||![1,2,4].includes(effort)){toast('Vérifie les répétitions réalisées.');return}
 const list=d.logs[ex.id];if(list.length>=d.target)return;
 list.push({reps,rir:effort,load:loadVal});const seconds=restFor(state,ex,effort);
 if(list.length===d.target)d.index++;
 if(d.index<EX.length){d.restEnd=Date.now()+seconds*1000;d.restLength=seconds;timerBeep=false}else d.restEnd=0;
 save();render();window.scrollTo({top:0,behavior:'instant'});
}
function tick(){
 if(!state.draft)return;let d=state.draft;if(d.restEnd){const t=Math.max(0,Math.ceil((d.restEnd-Date.now())/1000)),el=document.getElementById('timer-value'),ring=document.getElementById('rest-ring');if(el)el.textContent=timeLabel(t);if(ring)ring.style.setProperty('--remaining',Math.min(100,t/Math.max(1,d.restLength)*100)+'%');
 if(t<=0){d.restEnd=0;save();if(!timerBeep){timerBeep=true;try{navigator.vibrate?.(150)}catch(e){}if(page==='session'){render();toast('Repos terminé !')}}}
 }}

function saveSession(){
 let d=state.draft;if(!d)return;const note=document.getElementById('finish-note')?.value||d.note||'';if(totalSets(d)===0){state.draft=null;save();nav('home');toast('Aucune série enregistrée.');return}
 state.sessions.push({...d,finished:new Date().toISOString(),complete:EX.every(ex=>d.logs[ex.id].length===d.target),note:note.slice(0,500)});state.draft=null;save();nav('progress');toast('Séance enregistrée !')
}
function progress(){
 const all=state.sessions,done=completeSessions(state),w=weekStart(),weekly=all.filter(s=>inWeek(s,w)),series=weekly.reduce((a,s)=>a+totalSets(s),0),selected=E(viewEx)||EX[0],history=all.filter(s=>currentLogs(s,selected.id).length).slice(-8),last=history.at(-1),lastLogs=last?currentLogs(last,selected.id):[],bars=history.map(s=>({date:shortDate(s.finished),value:Math.max(...currentLogs(s,selected.id).map(x=>x.reps)),load:currentLogs(s,selected.id).at(-1).load})),max=Math.max(1,...bars.map(b=>b.value)),measure=state.measures.at(-1);
 return pageTitle('Progrès','La régularité et la surcharge progressive, semaine après semaine.')+
 '<div class="stack"><div class="metric-grid"><div class="metric"><b>'+done.length+'</b><span>Séances complètes</span></div><div class="metric"><b>'+all.reduce((a,s)=>a+totalSets(s),0)+'</b><span>Séries enregistrées</span></div><div class="metric"><b>'+series+'</b><span>Séries cette semaine</span></div></div><div class="grid"><section class="card"><div class="section-title"><h2>Progression par exercice</h2></div><label for="progress-ex">Mouvement</label><select id="progress-ex">'+EX.map(ex=>'<option value="'+ex.id+'" '+(ex.id===selected.id?'selected':'')+'>'+ex.name+'</option>').join('')+'</select>'+
 (history.length?'<div style="margin-top:15px"><div class="row between"><div><span class="eyebrow">Meilleure série récente</span><div style="font-size:2rem;font-weight:840;letter-spacing:-.06em">'+Math.max(...lastLogs.map(x=>x.reps))+' <span class="small muted">rép.</span></div></div><span class="pill">'+esc(lastLogs.at(-1).load)+'</span></div><div class="spark" aria-label="Meilleures séries par séance">'+bars.map(b=>'<div class="spark-col"><b>'+b.value+'</b><div class="spark-bar" style="--height:'+Math.max(4,b.value/max*70)+'%" title="'+esc(b.load)+'"></div><small>'+esc(b.date)+'</small></div>').join('')+'</div><p class="footer-note">Seules les variantes de ton programme actuel apparaissent ici. Tes séances antérieures restent dans l’historique. Compare uniquement les variantes identiques.</p><div class="hint" style="margin-top:14px"><h3>'+advice(state,selected).title+'</h3><p>'+advice(state,selected).text+'</p></div></div>':'<div class="empty" style="margin-top:15px"><h3>Ton point de départ</h3><p>Enregistre une séance pour afficher ta progression réelle.</p><button class="ghost" data-nav="session">Faire une séance</button></div>')+
 '</section><section class="card"><div class="section-title"><h2>Volume de la semaine</h2><span class="small muted">Séries directes</span></div>'+EX.map(ex=>{const n=weekly.reduce((a,s)=>a+(s.logs[ex.id]?.length||0),0),target=plannedSets(state)*state.settings.days.length;return '<div style="margin:13px 0"><div class="row between"><span>'+ex.group+'</span><span class="small muted">'+n+' / '+target+'</span></div><div class="micro-progress"><span style="width:'+Math.min(100,n/target*100)+'%"></span></div></div>'}).join('')+'<p class="footer-note">Les mouvements sollicitent aussi des muscles secondaires. Ces chiffres ne sont pas un comptage exact de toutes les séries par muscle.</p></section></div>'+
 '<section class="card"><div class="section-title"><h2>Historique</h2><span class="muted small">'+all.length+' séance'+(all.length>1?'s':'')+'</span></div>'+(all.length?[...all].reverse().map(s=>'<div class="history-item"><div class="exercise-id">'+(s.complete?'✓':'~')+'</div><div class="desc"><h3>'+esc(fmtDate(s.finished))+'</h3><p>'+totalSets(s)+' séries · '+totalReps(s)+' rép. · '+(s.complete?'Complète':'Partielle')+'</p></div><button class="secondary" data-action="history-detail" data-key="'+esc(s.id)+'">Détails</button></div>').join(''):'<div class="empty">Aucune séance enregistrée pour le moment.</div>')+'</section>'+
 '<section class="card"><div class="section-title"><h2>Mensurations</h2><button class="secondary" data-action="measure">Ajouter</button></div>'+(measure?'<div class="metric-grid" style="margin-top:10px">'+[['weight','Poids','kg'],['arm','Bras','cm'],['chest','Poitrine','cm'],['thigh','Cuisse','cm']].filter(v=>measure[v[0]]).map(v=>'<div class="metric"><b>'+measure[v[0]]+'<span style="display:inline;font-size:.7rem"> '+v[2]+'</span></b><span>'+v[1]+'</span></div>').join('')+'</div><p class="footer-note">Dernière mesure : '+esc(shortDate(measure.date))+'</p>'+ (state.measures.length>1?'<button class="ghost" data-action="measure-history">Voir les mesures précédentes</button>':''):'<p class="muted">Facultatif : mesure une fois toutes les 2 à 4 semaines, dans les mêmes conditions. Cela complète les données d’entraînement.</p>')+'</section></div>';
}
function variantGuide(ex,load){
 const special={
 'Squat amplitude réduite':'Descends seulement aussi bas que tu peux sans gêne et avec les talons au sol.',
 'Squat avec pause':'Marque une courte pause en bas du mouvement, puis remonte sans rebond.',
 'Fente statique':'Place un pied devant l’autre. Fléchis les deux genoux, remonte en poussant le sol. Fais les deux côtés.',
 'Fente avec pause':'Réalise une fente statique et marque une courte pause en bas. Fais les deux côtés.',
 'Pompes au mur':'Mains sur un mur stable, pieds à distance confortable. Plie les coudes puis pousse le mur.',
 'Pompes sur les genoux':'Genoux au sol, corps aligné des genoux aux épaules, abdos engagés.',
 'Pompes avec pause':'Marque une courte pause en bas, sans t’allonger au sol, avant de remonter.',
 'Pompes mains rapprochées':'Rapproche légèrement les mains sans forcer les poignets ; garde les coudes près du corps.',
 'Pont avec pause':'Marque une courte pause en haut, fessiers contractés, sans cambrer.',
 'Pont une jambe':'Un pied au sol, l’autre décollé. Garde le bassin horizontal. Fais les deux côtés.',
 'Pont une jambe avec pause':'Même pont sur une jambe, avec une courte pause en haut. Fais les deux côtés.',
 'Pompes en V petite amplitude':'Plie légèrement les coudes et augmente l’amplitude seulement au fil de ta maîtrise.',
 'Pompes en V avec pause':'Marque une courte pause dans une amplitude confortable, tête sans contact au sol.',
 'Roue · petite amplitude':'À genoux : avance seulement de quelques centimètres, garde le bassin rentré.',
 'Roue · amplitude moyenne':'À genoux : augmente doucement la distance parcourue, sans creuser le dos.',
 'Roue · amplitude confortable':'À genoux : utilise uniquement l’amplitude que tu maîtrises, sans cambrer.'
 };
 if(load==='Dead bug')return '<div class="tagrow"><span class="pill good">Abdominaux · sans matériel</span></div><p style="margin-top:12px">Allonge-toi sur le dos, bras levés et genoux fléchis. Abaisse doucement le bras et la jambe opposés en gardant le bas du dos stable, puis alterne. Compte une répétition par côté.</p><p class="footer-note">Ne force pas l’amplitude et arrête si tu ressens une douleur.</p>';
 return (special[load]?'<div class="hint"><h3>Ta variante du jour</h3><p>'+special[load]+'</p></div>':'')+guideHtml(ex);
}
function guideHtml(ex){
 return '<div class="tagrow"><span class="pill good">'+ex.muscle+'</span><span class="pill">'+ex.equip+'</span></div><p class="muted" style="margin-top:10px"><strong>Placement :</strong> '+ex.setup+'</p><ul class="list-clean">'+ex.how.map(x=>'<li>'+x+'</li>').join('')+'</ul><div class="hint"><h3>Plus facile</h3><p>'+ex.easy+'</p><h3 style="margin-top:9px">Progresser</h3><p>'+ex.hard+'</p></div><p class="footer-note">Amplitude confortable et mouvement contrôlé. Arrête si douleur, vertige ou gêne inhabituelle.</p>';
}
function program(){
 const n=plannedSets(state),count=completeSessions(state).length,goal=state.settings.days.length;
 return pageTitle('Programme','Une seule routine. Des progrès mesurables.')+'<div class="stack"><section class="card hero"><span class="eyebrow accent">Cycle flexible · 8 à 12 semaines</span><h2 style="margin-top:9px">Construire, répéter, progresser.</h2><p style="margin-top:10px">'+goal+' séances par semaine · '+n+' séries par exercice · '+estimate(n)+'. Reprends les mêmes mouvements à chaque entraînement, en adaptant la résistance au niveau réel.</p><div class="tagrow"><span class="pill good">Mode '+(state.settings.sets==='auto'?'automatique':state.settings.sets+' séries')+'</span><span class="pill">RIR 1–3</span><span class="pill">Repos '+state.settings.rest+' s</span></div></section><div class="grid"><section class="card"><h2>Phase 1 · maîtriser</h2><p class="muted" style="margin:9px 0">Les six premières séances complètes : 2 séries par exercice, 2–3 répétitions restantes. Apprends les positions et établis ton niveau de départ.</p><div class="bar"><div class="bar-fill" style="width:'+Math.min(100,count/6*100)+'%"></div></div><div class="row between" style="margin-top:6px"><span class="small muted">'+Math.min(6,count)+' / 6 séances</span><span class="pill '+(count>=6?'good':'')+'">'+(count>=6?'Acquise':'En cours')+'</span></div></section><section class="card"><h2>Phase 2 · développer</h2><p class="muted" style="margin:9px 0">Le coach peut passer à 3 séries après six séances complètes du programme. Il revient à 2 si les dernières séances sont majoritairement difficiles. Tu peux conserver un volume fixe dans les réglages.</p><span class="pill '+(count>=6?'good':'')+'">'+(count>=6?'Active en mode auto':'Après 6 séances')+'</span><p class="footer-note">Le réglage manuel permet de rester à 2 séries ou passer à 4 selon ta récupération.</p></section></div><section class="card"><h2>Les 6 exercices</h2><p class="muted" style="margin-top:7px">Appuie sur un mouvement pour voir la technique et ses variantes.</p>'+EX.map(ex=>'<details class="exercise-guide"><summary><div class="row"><div class="exercise-id">'+ex.code+'</div><div><h3>'+ex.name+'</h3><span class="muted small">'+ex.min+'–'+ex.max+' '+ex.unit+' · '+ex.muscle+'</span></div></div></summary><div class="guide-content">'+guideHtml(ex)+'</div></details>').join('')+'</section>'+
 '<section class="card"><h2>La règle qui fait progresser</h2><div class="mini-list" style="margin-top:14px"><div class="hint"><h3>1. Choisis une résistance adaptée</h3><p>Si tu peux dépasser facilement la plage, augmente la difficulté. Si tu n’atteins pas le bas de la plage sans perdre la technique, réduis-la.</p></div><div class="hint"><h3>2. Ajoute des répétitions</h3><p>Essaie d’améliorer une série par rapport à la dernière séance, à résistance identique, seulement si la marge d’effort reste suffisante.</p></div><div class="hint"><h3>3. Augmente la difficulté</h3><p>Le coach propose la variante suivante lorsque tu atteins le haut de la plage avec de la marge sur deux séances, ou sur une séance très facile.</p></div><div class="hint"><h3>4. Récupère</h3><p>En cas de fatigue persistante, de courbatures importantes ou de performance en baisse, réduis temporairement le volume ou prends un jour de repos supplémentaire.</p></div></div></section><section class="card"><h2>Pour favoriser la prise de muscle</h2><ul class="list-clean"><li>Dors suffisamment et laisse au moins un jour de récupération si possible entre les séances complètes.</li><li>Mange suffisamment, avec des repas équilibrés et une source de protéines régulière. Évite les restrictions alimentaires agressives.</li><li>Les performances peuvent s’améliorer avant que la masse musculaire change visiblement. Évalue les résultats sur plusieurs semaines, pas sur quelques jours.</li></ul></section><section class="card"><h2>Pourquoi ce programme ?</h2><p class="muted" style="margin:8px 0 10px">Les données soutiennent la résistance progressive, y compris au poids du corps. Les pompes sont notamment efficaces pour les pectoraux et les triceps. Sans matériel de tirage, le dos et les biceps sont plus difficiles à charger : le tirage auto-résisté est une solution pratique, mais son efficacité et sa progression sont moins bien établies qu’un tirage avec charge.</p><div class="source-list">'+SRC.map(([t,u,desc])=>'<a href="'+u+'" target="_blank" rel="noopener noreferrer"><strong>'+t+'</strong><br><span class="muted small">'+desc+'</span></a>').join('')+'</div><p class="footer-note">Recommandations générales pour adultes en bonne santé, pas un programme médical personnalisé. Les plages de répétitions et phases sont des choix pratiques, pas des seuils absolus.</p></section></div>';
}
function settings(){
 const s=state.settings;const dn=['D','L','M','M','J','V','S'],labels=['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'];
 return pageTitle('Réglages','Fais de MorningFit ton compagnon d’entraînement.')+'<div class="stack"><section class="card hero"><span class="eyebrow accent">Coach automatique</span><h2>Tu t’entraînes, je m’adapte.</h2><p>Le niveau, les répétitions et le repos s’ajustent à tes séries. Tes données restent sur ton appareil.</p><div class="tagrow"><span class="pill">'+s.days.length+' jours / semaine</span><span class="pill">'+plannedSets(state)+' séries</span><span class="pill">Repos adapté</span></div></section><details class="card quiet-options" id="advanced-settings" '+(advancedOpen?'open':'')+'><summary>Personnaliser mon coach</summary><div class="settings-row"><label for="user-name">Prénom (facultatif)</label><div class="row"><input id="user-name" maxlength="50" value="'+esc(s.name)+'" placeholder="Ton prénom"><button class="secondary" data-action="save-name">OK</button></div></div><div class="settings-row"><h3>Jours d’entraînement</h3><p>Choisis 2 ou 3 jours, idéalement non consécutifs.</p><div class="choice days">'+[1,2,3,4,5,6,0].map(d=>'<button class="'+(s.days.includes(d)?'active':'')+'" data-action="day" data-value="'+d+'" aria-label="'+labels[d]+'" aria-pressed="'+s.days.includes(d)+'">'+dn[d]+'</button>').join('')+'</div><p class="footer-note">'+s.days.length+' jours par semaine · '+(s.days.some(d=>s.days.includes((d+1)%7))?'Jours consécutifs choisis : prévois une récupération suffisante.':'Bonne répartition pour récupérer.')+'</p></div><div class="settings-row"><h3>Séries par exercice</h3><p>Automatique : 2 séries au début, jusqu’à 3 après 6 séances complètes si l’effort le permet. Le coach réduit le volume lorsque les dernières séances sont très difficiles.</p><div class="choice" style="grid-template-columns:repeat(4,1fr)">'+[['auto','Auto'],['2','2'],['3','3'],['4','4']].map(([v,l])=>'<button class="'+(s.sets===v?'active':'')+'" data-action="sets" data-value="'+v+'" aria-pressed="'+(s.sets===v)+'">'+l+'</button>').join('')+'</div><p class="footer-note">Un changement ne modifie pas une séance déjà démarrée.</p></div><div class="settings-row"><h3>Repos entre les séries</h3><p>Base de récupération : le coach ajoute 30 secondes si la série a été difficile. La roue utilise un repos de base plus court.</p><div class="choice">'+[90,120,150].map(v=>'<button class="'+(s.rest===v?'active':'')+'" data-action="rest" data-value="'+v+'" aria-pressed="'+(s.rest===v)+'">'+v+' s</button>').join('')+'</div></div></details><section class="card"><div class="row between"><h2>Programme et technique</h2><button class="secondary" data-nav="program">Consulter</button></div></section><section class="card"><h2>Sur ton iPhone</h2><p class="muted" style="margin:8px 0 15px">Ouvre cette application dans Safari. Appuie sur Partager, puis « Sur l’écran d’accueil », active « Ouvrir comme app web » si proposé, et ajoute MorningFit.</p><p class="footer-note">Après une première ouverture en ligne, attends que le mode hors connexion soit prêt sur cet appareil. Tes entraînements sont enregistrés localement. <span id="offline-status">Vérification du mode hors connexion…</span></p></section><section class="card"><h2>Mes données</h2><p class="muted" style="margin:7px 0 15px">Séances et mesures restent dans ce navigateur. Elles ne sont pas synchronisées entre appareils. Exporte régulièrement une sauvegarde.</p><div class="two-actions"><button class="secondary" data-action="export">Exporter JSON</button><button class="secondary" data-action="import">Importer JSON</button></div><button class="secondary full" style="margin-top:10px" data-action="csv">Exporter les séries (CSV)</button><input id="import-file" class="sr-only" type="file" accept=".json,application/json"><div class="settings-row"><button class="danger-btn full" data-action="reset">Effacer toutes mes données</button></div></section><section class="card"><h2>Informations</h2><p class="muted" style="margin-top:8px">MorningFit · Force & Muscle. Version 4 · Coach adaptatif, poids du corps et roue abdominale uniquement. Mises à jour automatiques en ligne. Programme et références scientifiques dans l’onglet Programme.</p></section></div>';
}
function openModal(html){mc.innerHTML=html;if(!modal.open)modal.showModal()}
function closeModal(){if(modal.open)modal.close()}
function confirmAction(title,text,action,key='',button='Confirmer'){openModal('<h2>'+esc(title)+'</h2><p>'+esc(text)+'</p><div class="dialog-footer"><button class="secondary" data-action="close">Annuler</button><button class="danger-btn" data-action="'+action+'" data-key="'+esc(key)+'">'+esc(button)+'</button></div>')}
function historyDetail(key){let s=state.sessions.find(x=>x.id===key);if(!s)return;openModal('<h2>'+esc(fmtDate(s.finished))+'</h2><p>'+totalSets(s)+' séries · '+totalReps(s)+' répétitions · '+(s.complete?'Complète':'Partielle')+'</p>'+EX.map(ex=>'<div class="settings-row"><h3>'+ex.name+'</h3>'+(s.logs[ex.id]?.length?s.logs[ex.id].map((x,i)=>'<p class="small">Série '+(i+1)+' : '+x.reps+' rép. · RIR '+x.rir+' · '+esc(visibleVariant(ex.id,x.load))+'</p>').join(''):'<p>Non réalisé</p>')+'</div>').join('')+(s.note?'<p style="white-space:pre-wrap"><strong>Note : </strong>'+esc(s.note)+'</p>':'')+'<div class="dialog-footer"><button class="secondary" data-action="close">Fermer</button><button class="danger-btn" data-action="delete-session" data-key="'+esc(key)+'">Supprimer</button></div>')}
function measureForm(){openModal('<h2>Nouvelle mesure</h2><p>Renseigne uniquement les valeurs que tu souhaites suivre.</p><form id="measure-form" class="fields"><div class="form-grid">'+[['weight','Poids (kg)','20','350'],['arm','Bras relâché (cm)','5','100'],['chest','Poitrine (cm)','20','250'],['thigh','Cuisse (cm)','10','150']].map(([k,l,min,max])=>'<div><label for="m-'+k+'">'+l+'</label><input id="m-'+k+'" type="number" step="0.1" min="'+min+'" max="'+max+'" inputmode="decimal" placeholder="Facultatif"></div>').join('')+'</div><button type="submit" class="primary full">Enregistrer</button><button type="button" class="secondary full" data-action="close">Annuler</button></form>')}
function measureSave(){const m={id:id(),date:new Date().toISOString()};let valid=false;for(const k of ['weight','arm','chest','thigh']){let val=document.getElementById('m-'+k).value;m[k]=val?Number(val):null;if(m[k]>0)valid=true}if(!valid){toast('Ajoute au moins une valeur.');return}state.measures.push(m);save();closeModal();render();toast('Mesure enregistrée')}
function exportFile(name,type,content){const blob=new Blob([content],{type}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000)}
function exportCSV(){const cells=x=>'"'+String(x??'').replace(/"/g,'""')+'"';const safe=x=>{let s=String(x??'');return /^[=+\-@\t\r]/.test(s)?"'"+s:s};const lines=[['Date','Exercice','Série','Répétitions','RIR','Résistance','Séance complète']];for(const s of state.sessions)for(const e of EX)s.logs[e.id].forEach((l,i)=>lines.push([dateKey(s.finished),e.name,i+1,l.reps,l.rir,safe(l.load),s.complete?'Oui':'Non']));exportFile('morningfit-series-'+today()+'.csv','text/csv;charset=utf-8','\ufeff'+lines.map(r=>r.map(cells).join(';')).join('\n'))}
function action(a,k,v,btn){
 switch(a){
 case 'start':startSession();break;case 'resume':nav('session');break;case 'force-start':closeModal();newSession();break;
 case 'warmup-done':state.draft.phase='active';rir=2;save();render();break;
 case 'pause':save();nav('home');toast('Séance sauvegardée.');break;
 case 'rep':{let e=document.getElementById('reps');e.value=num(Number(e.value)+Number(v),1,100);refreshSetDisplay();break}
 case 'effort':recordSet(Number(v));break;
 case 'add-rest':{let d=state.draft;if(!d?.restEnd)return;const end=Math.min(Date.now()+300000,d.restEnd+Number(v)*1000);d.restLength=Math.min(300,d.restLength+Math.max(0,Math.round((end-d.restEnd)/1000)));d.restEnd=end;save();tick();break}
 case 'skip-rest':state.draft.restEnd=0;save();render();break;
 case 'guide':{let e=E(k);if(e){const load=document.getElementById('load')?.value||setPlan(state,state.draft,e).load;openModal('<h2>'+esc(load)+'</h2>'+variantGuide(e,load)+'<div class="dialog-footer"><button class="primary" data-action="close">Compris</button></div>');}break}
 case 'skip-exercise':confirmAction('Passer ce mouvement ?','Les séries déjà faites restent enregistrées. Tu pourras reprendre le mouvement à la prochaine séance.','confirm-skip','','Passer');break;
 case 'confirm-skip':{let d=state.draft;if(d.index<EX.length){d.skipped.push(EX[d.index].id);d.index++;d.restEnd=0;rir=2;save();closeModal();render()}break}
 case 'stop':confirmAction('Terminer la séance ?','Les séries réalisées seront conservées si tu enregistres le bilan.','confirm-stop','','Voir le bilan');break;
 case 'confirm-stop':state.draft.index=EX.length;state.draft.restEnd=0;save();closeModal();render();break;
 case 'cancel-draft':confirmAction('Abandonner la séance ?','Les séries de la séance en cours ne seront pas ajoutées à ton historique.','discard','','Abandonner');break;
 case 'discard':state.draft=null;save();closeModal();nav('home');toast('Séance abandonnée.');break;
 case 'save-session':saveSession();break;
 case 'history-detail':historyDetail(k);break;
 case 'delete-session':confirmAction('Supprimer cette séance ?','Cette action retire définitivement ses séries de l’historique.','confirm-delete',k,'Supprimer');break;
 case 'confirm-delete':state.sessions=state.sessions.filter(s=>s.id!==k);save();closeModal();render();toast('Séance supprimée');break;
 case 'measure':measureForm();break;
 case 'measure-history':openModal('<h2>Historique des mesures</h2>'+[...state.measures].reverse().map(m=>'<div class="settings-row"><h3>'+esc(shortDate(m.date))+'</h3><p>'+[['weight','Poids','kg'],['arm','Bras','cm'],['chest','Poitrine','cm'],['thigh','Cuisse','cm']].filter(x=>m[x[0]]).map(x=>x[1]+' '+m[x[0]]+' '+x[2]).join(' · ')+'</p></div>').join('')+'<div class="dialog-footer"><button class="secondary" data-action="close">Fermer</button></div>');break;
 case 'save-name':state.settings.name=document.getElementById('user-name').value.trim().slice(0,50);save();toast('Prénom enregistré');break;
 case 'day':{let d=Number(v),arr=state.settings.days;if(arr.includes(d)){if(arr.length<=2){toast('Choisis au moins deux jours. Retire un jour après en avoir ajouté un autre.');return}state.settings.days=arr.filter(x=>x!==d)}else if(arr.length>=3){toast('Retire d’abord un jour pour en choisir un autre.');return}else state.settings.days=[...arr,d];save();render();break}
 case 'sets':state.settings.sets=v;save();render();toast('Programme mis à jour');break;
 case 'rest':state.settings.rest=Number(v);save();render();toast('Repos modifié');break;
 case 'export':exportFile('morningfit-sauvegarde-'+today()+'.json','application/json',JSON.stringify(state,null,2));break;
 case 'csv':exportCSV();break;
 case 'import':document.getElementById('import-file').click();break;
 case 'reset':confirmAction('Effacer toutes les données ?','Toutes les séances, mesures et réglages seront effacés de cet appareil. Fais une sauvegarde au préalable.','confirm-reset','','Tout effacer');break;
 case 'confirm-reset':state=fresh();save();closeModal();nav('home');toast('Données effacées');break;
 case 'close':closeModal();break;
 }
}
function init(){
 app=document.getElementById('app');modal=document.getElementById('modal');mc=document.getElementById('modal-content');render();
 document.addEventListener('click',e=>{const btn=e.target.closest('button');if(!btn)return;if(btn.dataset.nav){nav(btn.dataset.nav);return}if(btn.dataset.action)action(btn.dataset.action,btn.dataset.key,btn.dataset.value,btn)});
 document.addEventListener('submit',e=>{if(e.target.id==='set-form'){e.preventDefault();toast('Choisis ton ressenti pour enregistrer.');}if(e.target.id==='measure-form'){e.preventDefault();measureSave()}});
 document.addEventListener('change',async e=>{if(e.target.id==='load'&&state.draft){refreshSetDisplay();}if(e.target.id==='progress-ex'){viewEx=e.target.value;render()}if(e.target.id==='import-file'){const file=e.target.files?.[0];if(!file)return;try{if(file.size>5e6)throw Error('Fichier trop volumineux.');let st=validateData(JSON.parse(await file.text()));openModal('<h2>Restaurer la sauvegarde ?</h2><p>La sauvegarde contient '+st.sessions.length+' séances et '+st.measures.length+' mesures. Elle remplacera les données locales actuelles.</p><div class="dialog-footer"><button class="secondary" data-action="close">Annuler</button><button class="primary" id="confirm-import">Restaurer</button></div>');document.getElementById('confirm-import').onclick=()=>{state=st;save();closeModal();nav('home');toast('Sauvegarde restaurée !')}}catch(err){toast('Import refusé : '+err.message)}e.target.value=''}});
 document.addEventListener('input',e=>{if(e.target.id==='reps')refreshSetDisplay()});
 document.addEventListener('toggle',e=>{if(e.target.id==='advanced-settings')advancedOpen=e.target.open;},true);
 setInterval(tick,250);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){tick();if(page==='home')render()}});
}
if(typeof document!=='undefined')document.addEventListener('DOMContentLoaded',init);
if(typeof module!=='undefined')module.exports={EX,fresh,validateData,plannedSets,advice,setPlan,restFor,timeLabel,totalSets,totalReps,inWeek,weekStart,plusDays,dateKey};

function updateOfflineStatus(){
 const status=document.getElementById('offline-status');
 if(!status)return;
 if(!('serviceWorker' in navigator)){status.textContent='Ce navigateur ne prend pas en charge le mode hors connexion.';return;}
 navigator.serviceWorker.getRegistration().then(reg=>{
  if(reg?.active)status.textContent='Mode hors connexion prêt ✓';
  else if(reg)status.textContent='Mise en cache en cours : laisse cette page ouverte avec Internet.';
  else status.textContent='Connexion requise pour préparer le mode hors connexion.';
 }).catch(()=>{status.textContent='Le mode hors connexion n’a pas pu être vérifié.'});
}
if(typeof window!=='undefined'&&'serviceWorker' in navigator){
 let knownController=Boolean(navigator.serviceWorker.controller),reloading=false,registration=null;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{
  if(knownController&&!reloading){reloading=true;window.location.reload();return;}
  knownController=true;updateOfflineStatus();
 });
 window.addEventListener('load',async()=>{
  try{
   registration=await navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'});
   if(navigator.onLine)registration.update().catch(()=>{});
   await navigator.serviceWorker.ready;updateOfflineStatus();
  }catch(error){updateOfflineStatus();}
 });
 document.addEventListener('visibilitychange',()=>{
  if(!document.hidden&&navigator.onLine&&registration)registration.update().catch(()=>{});
 });
 window.addEventListener('online',()=>{if(registration)registration.update().catch(()=>{});});
}
