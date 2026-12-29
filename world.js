'use strict';
(()=>{
/* First screening. All capacities are historic park-wide figures from the 2025 profile. */
const D=LC.d,R=LC.ru,ru9=LC.lang==='ru',get9=id=>document.getElementById(id),list9=s=>Array.from(document.querySelectorAll(s));
const text9=(k,s)=>get9(k).textContent=s;
const pretty9=(v,loc=LC.hl)=>Number(v).toLocaleString(loc==='zh-Hans'?'zh-CN':loc==='hi'?'hi-IN':loc==='tt'?'ru-RU':loc,{maximumFractionDigits:3});
const switch9=(b,on)=>b.setAttribute('aria-pressed',String(on));
const phase9=[
 [[5,2,120,125,2.5,2],[20,8,400,480,9,7]],
 [[2.5,.8,45,50,1,1],[9,2.4,140,130,3,2]],
 [[3,1.5,55,120,1.5,1.2],[9,4,175,300,5,4]],
 [[4,1.2,75,180,8,6],[12,4.5,235,620,28,21]]
];
const reserve9=[17.01,3.5,null,700,4,10];
const diff9=(v,i)=>v===null||reserve9[i]===null?null:Math.round((v-reserve9[i])*1000)/1000;
const table9=(values)=>{
 let keys=[0,1,3,4,5].filter(i=>values[i]!==null);
 if(!keys.length)return '';
 return `<table class="contrast9"><thead><tr>${['',D.request,D.free,D.diff].map(x=>'<th scope="col">'+x+'</th>').join('')}</tr></thead><tbody>${keys.map(i=>{let dv=diff9(values[i],i);return `<tr><th scope="row">${D.names[i]}<span>${D.units[i]}</span></th><td>${pretty9(values[i])}</td><td>${pretty9(reserve9[i])}</td><td class="${dv>0?'warn9':''}">${dv>0?'+'+pretty9(dv):'—'}</td></tr>`}).join('')}</tbody></table>`
};
function scan9(vals){
 const gaps=vals.map(diff9);
 const diffs=LC.lang==='tt'?gaps.map((v,i)=>v>0?pretty9(v)+' '+['га җир','МВт электр куәте','хезмәткәр','м³/сәг газ','м³/сәг су','м³/сәг агынты су агызу мөмкинлеге'][i]:'').filter(Boolean):gaps.map((v,i)=>v>0?(i===0||i===1?'':D.names[i]+' ')+pretty9(v)+' '+D.units[i]:'').filter(Boolean);
 const lines=[gaps[0]>0?D.actions[0]:'',gaps.slice(1).some(x=>x>0)?D.actions[1]:''].filter(Boolean);
 const fit=LC.lang==='zh'?D.gap+diffs.map(s=>s.replace(/[\u00a0 ]/gu,'')).join('、'):D.gap+' — '+diffs.join(' · ');
 return [diffs.length?fit:D.inRange,lines.length?lines.join(LC.lang==='zh'?'':' '):D.near]
}
const sectors9=['machinery','logistics','packaging','dairy'],photos9=['campus','hub','packaging','dairy'];
function briefURL9(k){return 'projects/brief/'+LC.lang+'-'+sectors9[k]+'.pdf'}
function modelPhoto9(k){return 'images/'+photos9[k]+'.webp'}
function linkedSector9(){return location.hash.startsWith('#major-')?sectors9.indexOf(location.hash.slice(7)):-1}
let sector9=linkedSector9()>=0?linkedSector9():LC.preset,phaseIndex9=1;
function scope9(){
 const vals=phase9[sector9][phaseIndex9];
 const photo=get9('phasePicture');if(photo.dataset.shown!==String(sector9)){
  const src=modelPhoto9(sector9);
  photo.dataset.shown=String(sector9);
  if(photo.getAttribute('src')!==src)photo.src=src;
  photo.alt=D.imgAlt[sector9]+(LC.lang==='zh'?'。':LC.lang==='hi'?'। ':'. ')+D.alt;
  const sheet=get9('sheet9');sheet.href=briefURL9(sector9);
  sheet.download='Tulyachi-'+sectors9[sector9]+'-'+LC.lang+'.pdf'
 }
 if(ru9)text9('majorHead','Нужны '+pretty9(vals[0])+' га и '+pretty9(vals[1])+' МВт?');
 list9('[data-sector9]').forEach(x=>switch9(x,Number(x.dataset.sector9)===sector9));
 list9('[data-phase9],[data-pin9]').forEach(x=>switch9(x,Number(x.dataset.phase9??x.dataset.pin9)===phaseIndex9));
 text9('track9',D.pt[sector9]);text9('pilot9',D.pilots[sector9]);
 get9('phaseData9').innerHTML=vals.slice(0,3).map((v,i)=>'<div><b>'+pretty9(v)+(i===2?'':' <small>'+D.units[i]+'</small>')+'</b><span>'+D.names[i]+'</span></div>').join('');
 const [headline,prose]=scan9(vals);text9('match9',headline);text9('route9',prose);
 get9('compare9').innerHTML=table9(vals);
}
list9('[data-sector9]').forEach(x=>x.onclick=()=>{sector9=Number(x.dataset.sector9);scope9();
 const next='#major-'+sectors9[sector9];
 try{history.replaceState(null,'',next)}catch{if(location.hash!==next)location.hash=next}
 swapLinks9()});
list9('[data-phase9],[data-pin9]').forEach(x=>x.onclick=()=>{phaseIndex9=Number(x.dataset.phase9??x.dataset.pin9);scope9()});scope9();
const lang9=document.querySelector('details.lang9');
const swapLinks9=()=>{
 const tag=location.hash;
 let dest=/^#(major|major-(machinery|logistics|packaging|dairy)|sites|capital|catalog|atlas|district|team|letter|contacts|maidan|park|flagships|garden|capacity|support9|brief|site-[a-z]+|life-(map|home|lines|culture|work)|park-[1-7]|map-[1-5]|zone-[1-5]|place-(park|aug|rose|nav|alan|zyuri)|(income|idea)-([1-9]|1[0-3]))$/.test(tag)?tag:'';
 const rt={'#contacts':'#letter','#capacity':'#major','#sites':'#park','#garden':'#idea-5','#capital':'#catalog','#team':'#support9','#maidan':'#idea-12','#flagships':'#district'};
 list9('[data-locale]').forEach(a=>{
 const target=a.dataset.locale;const id=target==='ru'?({'#contacts':'#letter'}[dest]||dest):rt[dest]||dest;
 a.dataset.base9=a.dataset.base9||a.getAttribute('href').split('#')[0];
 const route=dest==='#sites'?'#sites':id;
 a.setAttribute('href',a.dataset.base9+route);
 });
};
swapLinks9();window.addEventListener('hashchange',swapLinks9);
function anchorSector9(){
 const idx=linkedSector9();if(idx<0)return;
 if(idx!==sector9){sector9=idx;scope9()}
 get9('major').scrollIntoView({block:'start',behavior:'instant'})
}
window.addEventListener('hashchange',anchorSector9);anchorSector9();
lang9.addEventListener('toggle',()=>{if(lang9.open)swapLinks9()});
document.addEventListener('pointerdown',e=>{if(!lang9.contains(e.target))lang9.open=false});
document.addEventListener('keydown',e=>{if(lang9.open&&e.key==='Escape'){e.preventDefault();lang9.open=false;lang9.querySelector('summary').focus()}});
const clip9=(t,n=640)=>t.trim().replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g,' ').slice(0,n);
const current9=()=>[0,1].map(k=>reserve9.map((_,j)=>{const a=get9('r9-'+k+'-'+j);return a.value===''?null:Number(a.value)}));
const brief9=get9('brief9');
const flag9=()=>list9('#help9 input:checked').map(e=>Number(e.value));
let activeBrief9={example:false,base:'',ruBase:'',note:'',ruNote:'',kind:null};
function recalc9(){
 const v=current9();let ok=true;
 for(let j=0;j<6;j++){
 const partial=v[0][j],total=v[1][j];
 for(let k=0;k<2;k++){
 const input=get9('r9-'+k+'-'+j);
 const invalid=!input.validity.valid||(k===1&&partial!==null&&total!==null&&partial>total);
 input.setAttribute('aria-invalid',String(invalid));if(invalid)ok=false;
 }}
 const tables=ok?v.map((values,k)=>{let code=table9(values);return code?'<div class="topSpec9">'+D.phase[k]+'</div>'+code:''}).join(''):'';
 get9('specCheck9').innerHTML=tables?tables+'<p>'+D.basis+'</p>':'';
 text9('err9',ok?'':D.invalid);text9('switchEg9',v.flat().some(t=>t!==null)?D.remove:D.use);
 return ok;
}
function fillFigures9(load){
 list9('#spec9 input[type="number"]').forEach((a,i)=>{a.value=load?phase9[sector9][i%2][Math.floor(i/2)]:''});activeBrief9.example=load;recalc9()
}
get9('switchEg9').onclick=()=>fillFigures9(!current9().flat().some(t=>t!==null));
get9('spec9').oninput=recalc9;
function clear9(){
 activeBrief9={example:false,base:'',ruBase:'',note:'',ruNote:'',kind:null};
 ['what9','goal9','target9','cap9','draft9'].forEach(id=>get9(id).value='');
 list9('#help9 input').forEach(x=>x.checked=false);
 fillFigures9(false);get9('spec9').open=false;text9('limit9','')
}
function resetStage9(){
 get9('setup9').hidden=false;get9('review9').hidden=true;text9('briefTitle9',D.brief);text9('briefNote9',D.note);
 brief9.scrollTop=0
}
function startBrief9({kind='own',base='',ruBase='',note='',ruNote='',tasks=[],values=false,details=false,agenda=null}={}){
 const same=activeBrief9.kind===kind;
 if(!same){
 clear9();Object.assign(activeBrief9,{kind,base,ruBase,note,ruNote,agenda});
 if(agenda!==null)get9('goal9').value=D.agenda[agenda];
 get9('what9').value=base;
 list9('#help9 input').forEach((c,j)=>c.checked=tasks.includes(j));
 if(values)fillFigures9(true);get9('spec9').open=details;
 }else Object.assign(activeBrief9,{note,ruNote});
 resetStage9();if(!brief9.open)brief9.showModal();
 if(details){get9('spec9').open=true;if(!values)brief9.scrollTop=Math.max(0,get9('spec9').getBoundingClientRect().top-brief9.getBoundingClientRect().top-78)}
}
list9('[data-adapt9]').forEach(b=>b.onclick=()=>startBrief9({kind:'site',tasks:[0,1],details:true}));
list9('[data-personal9]').forEach(b=>b.onclick=()=>startBrief9());
list9('[data-example9]').forEach(b=>b.onclick=()=>startBrief9({kind:'example'+sector9,base:D.pt[sector9],ruBase:R.pt[sector9],agenda:sector9,tasks:[0,1,2],details:true,values:true}));
get9('reset9').onclick=()=>{clear9();resetStage9();get9('what9').focus()};
get9('edit9').onclick=resetStage9;
list9('[data-dismiss9]').forEach(b=>b.onclick=()=>get9(b.dataset.dismiss9).close());
brief9.addEventListener('click',e=>{if(e.target!==brief9)return;let r=brief9.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)brief9.close()});

function letterTT9(){
 const topic=clip9(get9('what9').value),goal=clip9(get9('goal9').value),kind=activeBrief9.kind||'';
 const tags=flag9().filter(i=>!coveredServices15(kind,topic&&topic===activeBrief9.base).includes(i)),place=kind.startsWith('plot'),peer=/^(plant|map)/.test(kind);
 const items=['уңайлы урын сайларга','челтәрләргә тоташу шартларын белешергә','хезмәткәрләр табарга һәм укытырга','сатып алучылар белән очрашырга','республикадан нинди ярдәм алып буласын ачыкларга'];
 if(tags.includes(3))items[3]='бергә эшләрдәй оешмалар белән очрашырга';

 const group=parts=>parts.length>1?parts.slice(0,-1).join(', ')+' һәм '+parts.at(-1):parts[0]||'';
 const capLine=s=>s.charAt(0).toUpperCase()+s.slice(1);
 const lines=['Исәнмесез!',''];
 if(place&&topic===activeBrief9.base)lines.push('«Теләче» сәнәгать паркы планында 0'+kind.slice(4)+' дип билгеләнгән урын безне кызыксындыра.');
 else if(peer&&topic===activeBrief9.base){
   if(kind==='map5')lines.push('Иске Җөридәге терлекчелек комплексы хуҗасы белән элемтәгә керергә булыша алмассызмы?');
   else if(kind==='map0')lines.push('«Теләче» сәнәгать паркында эш башларга уйлыйбыз.');
   else lines.push((kind==='map1'?topic:'«'+topic+'»')+' вәкилләре белән очрашырга булыша алмассызмы?');
 }
 else if(kind.startsWith('parcel-')&&topic===activeBrief9.base){
   const opening={'life-work':'Теләче районында яңа эш урыннары булдырырга уйлыйбыз.','life-home':'Хезмәткәрләребез гаиләләре белән Теләчегә күченергә уйлый.','site-land':'Теләче районында эш башларга җир эзлибез.','site-rooms':'Теләчедә остаханә ачарга телибез.','site-farm':'Иске Җөридәге терлекчелек комплексы белән кызыксынабыз.','site-future':'«Лидер» мәйданчыгында эш башлау мөмкинлеге турында белешергә телибез.'};
   lines.push(opening[kind.slice(7)]||topic);
 }
 else if(topic)lines.push('Теләче районында яңа эш башларга ниятлибез.','Проектыбыз — '+topic.replace(/[.]$/,'')+'.');
 else if(!goal)lines.push('Теләче районында эш башларга ниятлибез.');
 if(goal)lines.push(goal);
 if(tags.length)lines.push(capLine(group(tags.map(i=>items[i])))+' булышсагыз иде.');
 if(activeBrief9.note)lines.push('',activeBrief9.note);
 const when=clip9(get9('target9').value),budget=clip9(get9('cap9').value);
 if(when)lines.push('Эш башларга ниятләгән вакытыбыз — '+when);
 if(budget)lines.push('Салырга җыенган акчабыз — '+budget);
 if(activeBrief9.example)lines.push('',D.assume+'.');
 current9().forEach((xs,k)=>{
  const facts=xs.map((v,j)=>v===null?'':pretty9(v)+' '+['га җир','МВт электр куәте','хезмәткәр','м³/сәг газ','м³/сәг су','м³/сәг агынты су агызу мөмкинлеге'][j]).filter(Boolean);
  if(facts.length)lines.push((k?'Тулы куәткә эшли башлагач барлыгы ':'Беренче чиратта ')+group(facts)+' кирәк булачак.');
 });
 lines.push('',D.visitor,'Җавапны татарча алырга телибез.','Рәхмәт!');
 return lines.join('\n')
}

// Omit only the requests already covered explicitly by a selected topic.
function coveredServices15(kind,original){
 if(!original)return [];
 if(/^(plant[0-6]|map[1-4]|catalog\d+)$/.test(kind))return [3];
 if(kind==='parcel-life-work')return [2];
 if(kind.startsWith('plot')||kind==='parcel-site-land')return [0,1];
 if(kind==='parcel-site-rooms'||kind==='map5')return [0];
 return [];
}
// Each draft addresses the district on behalf of the visitor. Free text stays verbatim.
function investorLetter14(){
 const from=activeBrief9,lang=LC.lang,topic=clip9(get9('what9').value),goal=clip9(get9('goal9').value),when=clip9(get9('target9').value),budget=clip9(get9('cap9').value);
 const kind=from.kind||'',original=topic&&topic===from.base,flags=flag9();
 const area=original&&kind.startsWith('plot'),parcel=original&&kind.startsWith('parcel-');
 const meeting=original&&(/^(plant[0-6]|map[1-4])$/.test(kind));
 const park=original&&kind==='map0',farm=original&&kind==='map5',catalog=original&&kind.startsWith('catalog');
 const out=[D.hello,''];
 const values=current9();
 const selected=ids=>flags.filter(i=>!ids.includes(i));
 const needs=(names,exclude,joiner,tail)=>{const a=selected(exclude).map(i=>names[i]);return a.length>1?a.slice(0,-1).join(joiner)+(lang==='en'&&a.length>2?',':'')+tail+a.at(-1):a[0]||''};
 const omit=coveredServices15(kind,original);
 const group=(a,j,t)=>needs(a,omit,j,t);
 const hasModel=from.example&&values.flat().some(v=>v!==null);
 const label=(key,val)=>{if(val)out.push(key+' — '+val)};
 const figures=render=>{for(const [phase,items] of values.entries()){
   const lines=items.map((v,j)=>v===null?'':render(pretty9(v),j)).filter(Boolean);
   if(lines.length)out.push(D.phase[phase]+' · '+lines.join(lang==='zh'?'，':' · '));
 }};
 const note=from.note;
 const problem=()=>{if(goal)out.push(goal);if(note)out.push(note)};
 if(lang==='en'){
  if(area)out.push('We’re interested in area 0'+kind.slice(4)+' on the Tulyachi Industrial Park plan.');
  else if(meeting)out.push('Could you put us in touch with '+(kind==='map1'?'the team at the ':'')+topic+'?');
  else if(farm)out.push('Could you put us in touch with the owner of the livestock site at Starye Zyuri?');
  else if(park)out.push('We’re considering Tulyachi Industrial Park for a new facility.');
  else if(catalog)out.push('We’re interested in the “'+topic+'” project on your website.');
  else if(!parcel){
   out.push('We’re considering investing in Tulyachi District.');
   if(topic)label('Project',topic);
  }
  problem();
  const req=group(['site selection','utility connections','staff recruitment and training','introductions to potential customers and suppliers','regional support programmes'],', ',' and ');
  if(req)out.push('We’d appreciate your help with '+req+'.');
  label(D.when,when);label(D.amount,budget);
  if(hasModel)out.push('We’ve used your online example as a starting point for discussion.');
  figures((v,i)=>i===2?v+' staff':D.names[i]+' '+v+' '+D.units[i]);
  out.push('',D.visitor,'We’d prefer to correspond in English.','Thank you.');
 }else if(lang==='zh'){
  if(area)out.push('我们有意了解图利亚奇工业园示意图中标注为“0'+kind.slice(4)+'”的地块。');
  else if(meeting)out.push('我们希望与'+(/^[A-Za-z]/.test(topic)?' '+topic+' ':topic)+'洽谈合作，能否帮忙安排会面？');
  else if(park)out.push('我们正在考察图利亚奇工业园的投资条件。');
  else if(farm)out.push('我们有意了解旧久里村养殖场的情况，请协助联系业主。');
  else if(catalog)out.push('我们对贵区网站介绍的“'+topic+'”项目感兴趣。');
  else if(!parcel){
   out.push('我们正在评估在图利亚奇区投资的可行性。');
   if(topic)out.push('拟投资项目为“'+topic+'”。');
  }
  problem();
  const req=group(['比选厂址','核实水电气接入条件','联系招聘和培训机构','对接当地供应商及采购商','了解适用的扶持政策'],'、','，并');
  if(req)out.push('希望贵区协助我们'+req+'。');
  if(when)label('计划投产时间',when);if(budget)label('预计投资额',budget);
  if(hasModel)out.push('以下需求参考了贵区网站的示例，供初步洽谈使用。');
  figures((v,i)=>D.names[i]+v+D.units[i]);
  out.push('',D.visitor,'如方便，请用中文回复。谢谢！');
 }else if(lang==='tr'){
  if(area)out.push('Tülyaçi Sanayi Parkı planında 0'+kind.slice(4)+' ile gösterilen alan hakkında bilgi almak istiyoruz.');
  else if(meeting)out.push('Bizi '+topic+' yetkilileriyle tanıştırabilir misiniz?');
  else if(park)out.push('Yeni tesisimiz için Tülyaçi Sanayi Parkı’nı değerlendiriyoruz.');
  else if(farm)out.push('Starıye Zyuri’deki hayvancılık tesisinin sahibiyle görüşmek istiyoruz.');
  else if(catalog)out.push('İnternet sitenizde yer alan “'+topic+'” projesiyle ilgileniyoruz.');
  else if(!parcel){
   out.push('Tülyaçi’de yatırım yapmayı planlıyoruz.');
   if(topic)label('Projemiz',topic);
  }
  problem();
  const req=group(['yatırım yeri seçimi','altyapı bağlantıları','personel alımı ve eğitimi','yerel firmalarla görüşme','yatırım destekleri'],', ',' ve ');
  if(req)out.push(req[0].toLocaleUpperCase('tr-TR')+req.slice(1)+' konusunda desteğinizi rica ederiz.');
  label(D.when,when);label(D.amount,budget);
  if(hasModel)out.push('Ön görüşme için sitenizdeki örnek rakamlardan yararlandık.');
  figures((v,i)=>i===2?v+' kişi':D.names[i]+' '+v+' '+D.units[i]);
  out.push('',D.visitor,'Yazışmalarımızı mümkünse Türkçe sürdürmek isteriz.','Teşekkür ederiz.','Saygılarımızla,');
 }else if(lang==='hi'){
  if(area)out.push('हमें तुल्याची औद्योगिक पार्क के नक्शे पर 0'+kind.slice(4)+' से चिह्नित जगह के बारे में जानकारी चाहिए।');
  else if(meeting)out.push('क्या आप '+topic+' की टीम से हमारी मुलाकात करा सकते हैं?');
  else if(park)out.push('हम तुल्याची औद्योगिक पार्क में अपनी इकाई लगाने पर विचार कर रहे हैं।');
  else if(farm)out.push('हम स्तारिये ज़्यूरी के पशुपालन फ़ार्म के मालिक से बात करना चाहते हैं।');
  else if(catalog)out.push('आपकी वेबसाइट पर दी गई “'+topic+'” परियोजना में हमारी रुचि है।');
  else if(!parcel){
   out.push('हम तुल्याची में निवेश की संभावना पर विचार कर रहे हैं।');
   if(topic)label('योजना',topic);
  }
  problem();
  const req=group(['जगह चुनने','कनेक्शन लेने','भर्ती और प्रशिक्षण की व्यवस्था करने','स्थानीय कंपनियों से मिलने','सरकारी योजनाएँ समझने'],', ',' और ');
  if(req)out.push('हमें '+req+' में आपकी मदद चाहिए।');
  label(D.when,when);label(D.amount,budget);
  if(hasModel)out.push('वेबसाइट से लिए गए उदाहरण के आँकड़े');
  const phases=[0,1].filter(k=>values[k].some(v=>v!==null));
  if(phases.length){
   out.push(phases.map(k=>D.phase[k]).join(' → '));
   D.names.forEach((n,i)=>{
    if(phases.every(k=>values[k][i]===null))return;
    out.push(n+' '+phases.map(k=>values[k][i]===null?'—':pretty9(values[k][i])).join(' → ')+(i===2?'':' '+(i===0?'ha':D.units[i])));
   });
  }
  out.push('',D.visitor,'हो सके तो जवाब हिंदी में दें।','धन्यवाद।');
 }
 return out.join('\n')
}
function projectEnquiry14(n,a,c){
 const peers={'Local growers':'local growers','Tulyachi District office':'the Tulyachi District office','Tulyachi plant nursery':'the Tulyachi plant nursery','Giniyatullin horse farm':'the Giniyatullin horse farm'};
 const inContext={
  en:{...peers,'Haulier and gardening association':'a local haulier, a gardening association'},
  hi:{'स्थानीय किसान':'स्थानीय किसानों','ट्रांसपोर्टर और बागवानों का समूह':'ट्रांसपोर्टर, बागवानों के समूह'},
  tr:{'İlçe yönetimi':'ilçe yönetimi','Tülyaçi fidanlığı':'Tülyaçi Fidanlığı','Nakliyeci ve bahçe sahipleri':'bir nakliyeci, bahçe sahipleri'},
  tt:{'Район командасы':'район җитәкчелеге','Ташучы һәм бакчачылык ширкәте':'йөк ташучы, бакчачылык ширкәте'}
 }[LC.lang]||{};
 const names=c.candidates.map(([s])=>Object.hasOwn(inContext,s)?inContext[s]:s).flatMap(s=>s.split(', '));
 const p=a.issue?'':rub9(a.profit);
 const conj={en:' and ',zh:'、',tr:' ve ',hi:' और ',tt:' һәм '}[LC.lang];
 const people=names.slice(0,-1).join(LC.lang==='zh'?'、':', ')+conj+names.at(-1);
 switch(LC.lang){
  case 'zh':return '能否协助我们与'+people+'等潜在合作方洽谈？'+(p?'根据网站模型初步测算，年息税折旧摊销前利润约为'+pretty9(a.profit)+'卢布，供讨论参考。':'');
  case 'hi':return 'क्या आप हमारी मुलाकात '+people+' से करा सकते हैं?'+(p?' वेबसाइट के कैलकुलेटर के अनुसार सालाना EBITDA का अनुमान '+p+' है।':'');
  case 'tr':return people+' ile görüşmemize yardımcı olabilir misiniz?'+(p?' Sitenizdeki hesaplama aracına göre yıllık FAVÖK tahminimiz '+p+'.':'');
  case 'en':return 'Could you introduce us to '+people+'?'+(p?' Using the calculator on your website, we estimate annual EBITDA at '+p+'.':'');
  default:return people+' белән очрашырга булышсагыз иде.'+(p?' Сайтта исәпләп карадык. Еллык нәтиҗә якынча '+p+' була.':'');
 }
}

function message9(russian){
 if(!russian&&LC.lang==='tt')return letterTT9();
 if(!russian&&!ru9)return investorLetter14();
 const b=activeBrief9,c=russian?R:D,topic=clip9(get9('what9').value),goal=clip9(get9('goal9').value);
 const kind=b.kind||'',same=b.base&&b.base===topic,head=same&&russian?b.ruBase:topic;
 const meet=same&&/^(plant[0-6]|map[1-4])$/.test(kind);
 const out=russian?['Для команды района · язык ответа — '+LC.ruLang]:[c.hello,''];
 if(head)out.push((meet?'Просьба организовать встречу':same&&kind==='map5'?'Просьба связать с владельцем животноводческого комплекса':same&&kind==='map0'?'Площадка':same&&kind.startsWith('plot')?'Место':same&&kind.startsWith('parcel-')?'Тема':'Проект')+' — '+head);
 if(goal)out.push(russian&&b.agenda!=null&&goal===D.agenda[b.agenda]?R.agenda[b.agenda]:goal);
 if(b.note)out.push(russian?b.ruNote:b.note);
 const verbs=['выбрать участок','подключить сети','организовать подбор и обучение сотрудников','найти партнёров','уточнить меры поддержки'];
 const skip=coveredServices15(kind,same);
 const todo=flag9().filter(j=>!skip.includes(j)).map(x=>verbs[x]);
 if(todo.length)out.push('Просим помочь '+(todo.length===1?todo[0]:todo.slice(0,-1).join(', ')+(todo.length>1&&todo.at(-1).includes(' и ')?', а также ':' и ')+todo.at(-1))+'.');
 const when=clip9(get9('target9').value),budget=clip9(get9('cap9').value);
 if(when)out.push('Планируемый запуск — '+when);
 if(budget)out.push('Инвестиции — '+budget);
 const vals=current9(),ph=[0,1].filter(k=>vals[k].some(v=>v!==null));
 if(ph.length){
  out.push('',(b.example?'Пример с сайта · ':'')+ph.map(k=>c.phase[k]).join(' → '));
  c.names.forEach((name,i)=>{
   if(ph.every(k=>vals[k][i]===null))return;
   out.push(name+' '+ph.map(k=>vals[k][i]==null?'—':pretty9(vals[k][i],'ru')+' '+c.units[i]).join(' → '))
  });
 }
 if(!russian)out.push('',c.visitor);
 else if(!goal&&!head&&!b.note&&!todo.length)out.push('Хотим обсудить размещение проекта в Тюлячинском районе.');
 return out.join('\n')
}


function compose9(){
 const draft=get9('draft9').value.trim(),s=draft.toWellFormed?.()??draft,link=get9('toMail9');
 const url='mailto:telache@tatar.ru?subject='+encodeURIComponent(D.inquiry)+'&body='+encodeURIComponent(s);
 if(!s||url.length>7900){link.removeAttribute('href');link.hidden=true;text9('limit9',s?D.long:'')}
 else{link.hidden=false;link.href=url;text9('limit9','')}
 ['save9','copy9','print9'].forEach(id=>get9(id).disabled=!s)
}
get9('preview9').onclick=()=>{
 if(!recalc9()){get9('spec9').open=true;get9('spec9').querySelector('[aria-invalid="true"]')?.focus();return}
 get9('draft9').value=message9(false)+(ru9?'':'\n\n──────────\n\n'+message9(true));
 text9('briefTitle9',D.draft);text9('briefNote9',D.two);get9('setup9').hidden=true;get9('review9').hidden=false;compose9();brief9.scrollTop=0;get9('edit9').focus({preventScroll:true})
};
get9('draft9').oninput=compose9;
get9('copy9').onclick=async()=>{const t=get9('draft9');try{await navigator.clipboard.writeText(t.value);text9('limit9',D.copied)}catch{t.focus();t.select();text9('limit9',D.manual)}};
function file9(text,name){
 const link=document.createElement('a'),u=URL.createObjectURL(new Blob(['\ufeff',text],{type:'text/plain;charset=utf-8'}));link.href=u;link.download=name;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(u),1500)
}
get9('save9').onclick=()=>file9(get9('draft9').value,'Tulyachi-'+LC.lang+'.txt');
function printOnly9(source){
 const sheet=get9('printSheet9');sheet.replaceChildren();
 const h=document.createElement('h2');h.textContent=D.brand+' · '+D.inquiry;sheet.append(h);
 const to=document.createElement('p');to.textContent='telache@tatar.ru    ·    +7 (84360) 2-19-43';sheet.append(to);
 const p=document.createElement('div');p.textContent=source;sheet.append(p);
 document.body.classList.add('paperMode9');window.print()
}
window.addEventListener('afterprint',()=>{document.body.classList.remove('paperMode9');get9('printSheet9').replaceChildren()});
get9('print9').onclick=()=>printOnly9(get9('draft9').value);
function briefRoute9(){if(location.hash==='#brief'&&!brief9.open)startBrief9()}
window.addEventListener('hashchange',briefRoute9);briefRoute9();
brief9.addEventListener('close',()=>{if(location.hash==='#brief')try{history.replaceState(null,'','#major')}catch{location.hash='major'}});


const districtEconomy=(()=>{
const f=(label,value,max=10000000,min=0,step=1)=>({label,value,min,max,step});
const mo=(v)=>f('Постоянные расходы, ₽/мес.',v,50000000);
const start=v=>f('Вложения на запуск, ₽',v,5000000000);
const onSale=(label,value,max)=>f(label,value,max,0,1);
const percent=(label,value)=>f(label,value,100,0,0.1);
const mul=(qty,price,perUnit,fixed)=>[qty*price,qty*perUnit,fixed];
const sellFields=(label,n,price,goods,pack,shipping,returns,launch)=>[
 onSale(label,n,50000),f('Цена продажи, ₽',price,50000,0,.01),f('Готовый товар, ₽/шт.',goods,50000,0,.01),f('Коробка и сборка, ₽',pack,50000,0,.01),f('Доставка, ₽/заказ',shipping,50000,0,.01),percent('Комиссия площадки, %',24),percent('Реклама от цены, %',12),f('Потери и возвраты, ₽/заказ',returns,50000,0,.01),mo(18000),start(launch)];
const orders=([q,p,g,k,s,c,a,l,fix])=>mul(q*12,p,g+k+s+p*(c+a)/100+l,fix*12);
const marketplace={run:orders,unit:'заказов/мес.',range:1200,
 validate:([,,,,,c,a])=>c+a>100?'Комиссия и реклама вместе превышают цену продажи. Проверьте доли.':'',
 policy:'Из цены заказа вычитаем товар, сборку, доставку, комиссии, рекламу и резерв на возвраты. Берём средние продажи за месяц и умножаем на 12. Изготовитель включает сырьё и переработку в цену готового товара. Комиссии и реклама считаются от полной цены. Повторные продажи отдельно не прибавляем.',
 fixed:'Хранение, учёт, время менеджера и обслуживание витрины.',
 launch:'Первая закупка, упаковка, съёмка и деньги до выплаты продавцу. Собственный завод по переработке не учтён.'};
const picks=[
 {unit:'мес. из 12',range:12,presets:[7,11,12],
 fields:[onSale('Оплаченных месяцев в году',11,12),f('Сдаваемая площадь, м²',1200,100000,1),f('Ставка, ₽/м² в месяц',600,50000),f('Расходы на занятый м², ₽/мес.',70,50000),mo(245000),start(66000000)],
 run:([q,a,p,c,b])=>mul(q*a,p,c,b*12),
 policy:'За каждый оплаченный месяц арендатор платит за всю сдаваемую площадь. Из ставки вычитаем обслуживание занятого метра. Постоянные расходы идут все 12 месяцев, в том числе в простой.',
 fixed:'Земля в аренде, дежурная смена, охрана, страхование и содержание здания.',
 launch:'Проектирование, здание, сети и подготовка площадки. Производственную линию оплачивает арендатор.'},
 {unit:'боксов',range:4,limit:v=>v[1],presets:[2,3,4],
 fields:[onSale('Боксов с арендатором',3,50),f('Боксов в здании',4,50,1),f('Площадь одного, м²',120,3000,1),f('Аренда, ₽/м² в месяц',780,50000),f('На занятый м², ₽/мес.',95,50000),mo(160000),start(8400000)],
 run:([q,k,a,p,c,b])=>mul(q*a*12,p,c,b*12),
 policy:'Считаем одинаковые боксы, которые оплачивают весь год. Из платы за занятые метры вычитаем их обслуживание. За общие зоны и пустующие боксы оператор платит круглый год.',
 fixed:'Плата за весь корпус, охрана, отопление общих зон, уборка и управление.',
 launch:'Переоборудование существующего корпуса, перегородки, учёт ресурсов и освещение. Покупка здания не заложена.'},
 {unit:'заказов/мес.',range:24,presets:[6,10,14],
 fields:[onSale('Оплаченных ремонтов в месяц',10,500),f('Счёт за один ремонт, ₽',69000),f('Материалы и детали, ₽',21500),f('Подрядчики и выезд, ₽',9500),mo(290000),start(3600000)],
 run:([q,p,c,d,m])=>mul(q*12,p,c+d,m*12),
 policy:'Средний счёт включает запчасти. Из каждого оплаченного ремонта вычитаем стоимость деталей, дорогу и работу подрядчиков. Штатный мастер включён в постоянные расходы. Экономия клиента от сокращения простоя в выручку не входит.',
 fixed:'Оплата мастера с начислениями, аренда бокса, энергия и обслуживание оборудования.',
 launch:'Оснащение рабочего места, измерительный инструмент, запас деталей и оборотные средства. Сложные работы отдаём подрядчику.'},
 {unit:'оборотов/мес.',range:5000,presets:[1800,2700,3600],
 fields:[onSale('Оплаченных оборотов в месяц',2700,200000),f('Цена оборота, ₽',98,5000,0,.01),f('Проверка и мойка, ₽',21,5000,0,.01),f('Обратный рейс на ящик, ₽',15,5000,0,.01),percent('Утрата за оборот, %',.8),f('Замена одного ящика, ₽',1150,100000),mo(120000),start(2200000)],
 run:([q,p,c,d,l,r,b])=>mul(q*12,p,c+d+l*r/100,b*12),
 policy:'Один оплаченный оборот — одна выдача с последующим закрытием заказа. На каждый ящик относим обратную перевозку, проверку, мойку и ожидаемую потерю тары. Резерв равен цене замены, умноженной на долю утрат.',
 fixed:'Площадка, учёт выдачи, зарплата диспетчера и постоянные платежи.',
 launch:'Первый парк ящиков, маркировка и оборудование пункта. Число ящиков зависит от срока возврата.'},
 {...marketplace,presets:[240,500,900],fields:sellFields('Наборов с горшком в месяц',500,549,135,35,119,16,240000)},
 {...marketplace,presets:[180,300,600],fields:sellFields('Флаконов по 250 мл в месяц',300,399,85,19,80,12,175000)},
 {unit:'т/год',range:2400,presets:[800,1200,1800],
 fields:[onSale('Принято на хранение за год, т',1200,50000),f('Хранение одной партии, мес.',3,12,0),f('Ставка хранения, ₽/т в месяц',1250,100000),f('Стоимость фасовки для клиента, ₽/т',4800,100000),percent('Отбраковка по массе, %',8),f('Расходы хранения, ₽/т в месяц',480,100000),f('На фасовку годной тонны, ₽',2400,100000),mo(385000),start(7500000)],
 run:([q,m,p,t,x,c,s,b])=>mul(q,m*p+t*(1-x/100),m*c+s*(1-x/100),b*12),
 policy:'Оператор берёт плату за хранение всей принятой массы и за фасовку только годной части. Урожай остаётся у хозяйства. Доход от его продажи не учитываем. Хранилище оплачиваем круглый год.',
 fixed:'Аренда готового склада, дежурный персонал и базовая мощность. Обработка и энергия на тонну идут отдельно.',
 launch:'Доработка помещения, сортировка, весы и фасовочная линия. Строительство нового склада не входит.'},
 {unit:'гостей/рейс',range:30,limit:v=>v[1],presets:[16,24,30],
 fields:[onSale('Платных мест на один выезд',24,100),f('Мест для гостей в автобусе',30,100,1),f('Билет, ₽/чел.',3200,100000),f('Выездов в год',36,365,1),f('Обед, ₽/чел.',690,100000),f('Программа, ₽/чел.',630,100000),percent('Продажа билета, %',10),f('Автобус и гид, ₽/рейс',27000),mo(18000),start(300000)],
 run:([q,seats,p,k,f,e,r,a,b])=>mul(q*k,p,f+e+r*p/100,a*k+b*12),
 policy:'На каждом выезде число оплаченных мест одинаково. Вычитаем обеды, программу и комиссию за билет. Автобус и гид оплачиваются за каждый запланированный рейс даже при недоборе. Цена не включает ночлег.',
 fixed:'Заказ автобуса с гидом по числу рейсов и ежемесячные расходы на бронирование, связь и координацию.',
 launch:'Подготовка маршрута, первые авансы исполнителям и запуск продаж. Транспорт берём у перевозчика.'},
 {unit:'договоров',range:16,presets:[5,8,12],
 fields:[onSale('Ферм на обслуживании',8,500),f('Абонплата за ферму, ₽/мес.',39000),f('Выездов на ферму в месяц',1,30,1),f('Дорога и расходники за визит, ₽',11500),f('Резерв на ферму, ₽/мес.',2500),mo(180000),start(2400000)],
 run:([q,p,k,c,r,b])=>mul(q*12,p,k*c+r,b*12),
 policy:'За каждый объект платят помесячно. Из платы вычитаем стоимость выездов и резерв на срочные работы. Крупные запчасти клиент покупает отдельно. Выручка фермы за молоко в расчёт сервиса не входит.',
 fixed:'Зарплата инженера с начислениями, дежурство, содержание автомобиля и аренда базы.',
 launch:'Сервисный автомобиль, диагностика, инструмент и резерв расходных материалов.'},
 {unit:'порций/день',range:320,presets:[90,140,200],
 fields:[onSale('Обедов за рабочий день',140,5000),f('Цена порции, ₽',280,10000,0,.01),f('Продукты, ₽/порцию',118,10000,0,.01),f('Упаковка и списания, ₽/порцию',22,10000,0,.01),f('Дней доставки в месяц',22,30,1),f('Все рейсы в день, ₽',2400),mo(288000),start(1600000)],
 run:([q,p,c,w,d,t,b])=>mul(q*d*12,p,c+w,(b+d*t)*12),
 policy:'Считаем одинаковый объём в дни доставки. Из цены вычитаем продукты, упаковку и списания. Рейсы оплачиваются за день, даже если заказов мало. Банкетные заказы и туристов в выручку не включаем.',
 fixed:'Ежедневные рейсы и постоянные расходы кухни на команду, аренду, коммунальные услуги и учёт.',
 launch:'Дооснащение действующей кухни, термобоксы и первая закупка. Доставку заказываем у перевозчика.'},
 {unit:'выездов/мес. в сезон',range:120,presets:[40,65,90],
 fields:[onSale('Выездов в месяц в сезон',65,600),f('Месяцев сезона',6,12,1),f('Выездов в месяц вне сезона',24,600),f('Чек с деталями, ₽',11700),f('Рукав и фитинги, ₽',5150),f('Дорога и расходники, ₽',1250),mo(180000),start(3600000)],
 run:([q,s,w,p,c,d,m])=>mul(q*s+w*(12-s),p,c+d,m*12),
 policy:'Отдельно считаем выезды в сезон и оставшиеся месяцы. В чек входят работа и деталь. На один вызов списываем рукав, соединения, топливо и расходники. Автомобиль и команда обходятся в деньги весь год.',
 fixed:'Зарплата мастера с начислениями, содержание машины, хранение и приём заказов.',
 launch:'Подержанный фургон, пресс, оснащение и начальный запас ходовых соединений.'},
 {unit:'% обычных ночей',range:100,presets:[25,35,50],
 fields:[onSale('Загрузка в обычные ночи, %',35,100),f('Тёплых домиков',6,30,1),f('Ночь в домике, ₽',7500,500000),f('Ночей на праздники',2,15),f('Свадеб с ночёвкой',12,50),f('Аренда площадки за свадьбу, ₽',90000),f('Расходы площадки на свадьбу, ₽',55000),percent('Комиссия за проживание, %',12),f('Расходы на занятую ночь, ₽',2300),f('Постоянные расходы, ₽/год',4200000,200000000),start(26000000)],
 run:([q,k,p,e,b,a,w,fee,c,fix])=>{
   const sold=k*(e+b+(365-e-b)*q/100);
   return [sold*p+b*a,sold*(p*fee/100+c)+b*w,fix];
 },
 policy:'В каждую ночь праздника или свадьбы заняты все домики. В прочие даты действует выбранный процент. Плата за павильон учитывается отдельно от номеров, без выручки кухни. Праздники и свадьбы не совпадают. Отель работает 365 дней.',
 fixed:'Дежурная команда, обслуживание территории и павильона, отопление, реклама и текущий уход.',
 launch:'Домики, павильон, мебель и внутренние сети. Землю и подвод коммуникаций до участка нужно оценить отдельно.'},
 {unit:'малых мешков/рейс',range:85,limit:v=>Math.min(500,Math.floor((v[10]-25*v[1])/10)),presets:[15,35,60],
 fields:[onSale('Мешков 10 кг на рейс',35,500),f('Мешков 25 кг на тот же рейс',15,200),f('Цена мешка 10 кг, ₽',490,100000),f('Цена мешка 25 кг, ₽',890,100000),f('Закупка в мешке 10 кг, ₽',265,100000),f('Закупка в мешке 25 кг, ₽',495,100000),f('Сборка и погрузка за мешок, ₽',22,10000),f('Рейс в СНТ, ₽',6000),f('Рейсов за весь сезон',25,1000,1),f('Доставка по одному адресу, ₽',240,50000),f('Лимит товара за рейс, кг',1500,5000,10),mo(12000),start(325000)],
 run:([q,y,p,s,c,d,b,t,k,solo,limit,m])=>[(q*p+y*s)*k,(q*c+y*d+(q+y)*b)*k,t*k+12*m],
 policy:'Машина привозит предзаказы в одну точку в СНТ. Число больших мешков на рейс задаём отдельно. Каждый рейс оплачивается целиком. Для сравнения считаем тот же объём по одному мешку на адрес за счёт продавца.',
 fixed:'Оплата всех рейсов за сезон плюс хранение, учёт и приём заказов круглый год. Лимит загрузки задаём с запасом на тару и поддоны.',
 launch:'Первая закупка у изготовителя, место под склад и аванс перевозчику. Стоимость собственной переработки и машины в пример не заложена.'}
];
const cents=n=>Math.round((n+Number.EPSILON)*100)/100;
function base(n){return picks[n].fields.map(x=>x.value)}
function cap(n,v){const p=picks[n];return p.limit?p.limit(v):p.fields[0].max}
function problems(n,v){
 const p=picks[n];
 if(!p||!Array.isArray(v)||v.length!==p.fields.length)return 'Не хватает данных.';
 for(let i=0;i<v.length;i++){
   const h=p.fields[i];if(!Number.isFinite(v[i])||v[i]<h.min||v[i]>h.max||Math.abs(v[i]/h.step-Math.round(v[i]/h.step))>.00001)
   return 'Проверьте поле «'+h.label+'». Значение от '+h.min.toLocaleString('ru')+' до '+h.max.toLocaleString('ru')+(h.step===1?', целое число.':'.');
 }
 if(v[0]>cap(n,v))return n===12?'Вес мешков больше лимита машины. Уменьшите партию или укажите доступный вес.':n===1?'Занятых боксов больше, чем всего в здании.':'Платных мест больше, чем мест для гостей в автобусе.';
 return p.validate?p.validate(v):'';
}
function calc(n,v){
 const issue=problems(n,v);if(issue)return {issue};
 const p=picks[n],q=v[0],max=cap(n,v);
 const line=q=>{
  const [income,cost,fixed]=p.run([q,...v.slice(1)]).map(cents);
  return {income,cost,fixed,total:cents(cost+fixed),profit:cents(income-cost-fixed)};
 };
 const totals=line(q),budget=v[v.length-1],sensitivity=cents(line(1).profit-line(0).profit);
 let threshold=null,ceiling=null;
 if(line(0).profit>=0&&line(max).profit<0){let a=0,b=max;while(a<b){const m=Math.ceil((a+b)/2);if(line(m).profit>=0)a=m;else b=m-1}ceiling=a;}
 if(line(0).profit>=0)threshold=0;
 else if(sensitivity>0&&line(max).profit>=0){
  let a=1,b=max;while(a<b){const m=Math.floor((a+b)/2);if(line(m).profit>=0)b=m;else a=m+1}threshold=a;
 }
 const payback=totals.profit>0&&budget>0?budget/totals.profit:null;
 let minPrice=null,priceIdx=[2,3,1,1,1,1,3,2,1,1,3,2,2][n];
 if(v[priceIdx]>=0){
   const profitAt=price=>{const z=v.slice();z[priceIdx]=price;const [sale,cost,fixed]=p.run(z);return sale-cost-fixed};
   const a=profitAt(0),b=profitAt(1)-a;
   if(b>0.000001){
    const step=p.fields[priceIdx].step;
    minPrice=cents(Math.max(0,Math.ceil(-a/b/step-0.000001)*step));
    if(cents(profitAt(minPrice))<0)minPrice=cents(minPrice+step);
   }
 }
 const series=p.presets.map(num=>Math.min(max,num)).map(num=>({q:num,profit:line(num).profit}));
 return {...totals,threshold,ceiling,q,max,budget,payback,series,sensitivity,priceIdx,minPrice,
  margin:totals.income>0?totals.profit/totals.income*100:null}
}
return {picks,calc,base,cap,problems};
})();


function makePark(stage,selectPlot){
 const canvas=$('ground'),ctx=canvas.getContext('2d',{alpha:true}),pad=$('plotPins'),pins=all('#plotPins button');
 if(!ctx)return null;
 const TAU=Math.PI*2,pi=Math.PI,clamp=(x,min,max)=>Math.max(min,Math.min(x,max));
 let seed=91064;
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const rand=(a,b)=>a+rnd()*(b-a);
 const pick=arr=>arr[Math.floor(rnd()*arr.length)];
 const rect=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
 const plate=[[0,0],[426,-1],[1229,8],[1282,44],[1304,96],[1306,183],[1261,222],[1214,210],[1184,262],[1209,327],[1190,347],[1093,352],[904,328],[650,320],[631,303],[488,150],[453,90],[400,93],[381,123],[77,128],[22,71]];
 const curb=[[384,-244],[503,-243],[503,-116],[387,-117]],little=[[400,92],[452,96],[445,148],[452,188],[378,189],[363,153]];
 const zones=[
  [[[63,10],[104,13],[101,91],[59,92]],[[104,13],[187,13],[189,88],[101,91]],[[187,13],[227,16],[227,88],[189,88]]],
  [[[953,31],[1148,26],[1152,142],[956,147]]],
  [[[1164,19],[1235,19],[1238,140],[1167,141]]],
  [[[900,203],[930,204],[933,320],[906,326]],[[930,204],[963,204],[966,334],[933,320]]],
  [[[995,189],[1100,186],[1100,200],[996,202]]]
 ];
 const centers=[[143,54],[1034,89],[1201,72],[932,260],[1062,194]];
 const fences=[[[63,10],[299,15],[420,14],[407,78],[382,91],[59,92],[63,10]],[[266,17],[265,88]],[[299,15],[297,88]],[[490,142],[491,19],[719,16],[721,26],[938,29],[942,156],[645,154],[588,160],[522,151],[490,142]],[[524,151],[527,34],[588,29],[588,160]],[[641,16],[645,154]],[[719,16],[722,162]],[[620,203],[623,289],[666,291],[666,308],[897,310],[900,203],[620,203]],[[666,207],[666,291]],[[744,208],[745,311]],[[967,201],[968,324],[1103,341],[1100,201],[995,201]],[[1152,193],[1238,194],[1240,216],[1155,232],[1152,193]]];
 const mainroad=[[-1200,-38],[0,-43],[666,-48],[1220,-52],[2300,-62]],entry=[[435,-167],[435,-14],[428,52],[428,86],[449,94],[487,141],[536,166],[582,176],[1254,175],[1252,59],[1250,-53]];
 const inner=[[-12,107],[55,100],[391,98],[428,86]];
 const stream=[[-202,-140],[-60,-24],[-3,76],[21,109],[31,93],[60,140],[109,150],[134,179],[205,205],[231,186],[257,213],[266,207],[283,198],[336,220],[363,207],[407,242],[453,253],[491,302],[560,344],[627,405],[677,411],[774,434],[821,456],[865,501],[902,469],[944,421],[984,437],[1050,447],[1135,426],[1183,396],[1228,393],[1254,359],[1260,336],[1306,342],[1330,335],[1457,511],[2000,530]];
 let width,height,factor,co,si,squash,depth,s,dx,dy,rz;
 let picked=0,hint=0,mode3='volume',cam={zoom:1,a:27,p:.80,x:656,y:44},anim=0;
 const down=new Map();let moved=false,start=null,clickPoints=[];
 function init(){
  const box=stage.getBoundingClientRect();
  if(!box.width||!box.height)return;
  width=box.width;height=box.height;
  factor=clamp(Math.max(2,window.devicePixelRatio||1),1,3);
  if(width>1400)factor=Math.min(2,factor);
  const w=Math.round(width*factor),h=Math.round(height*factor);
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  ctx.setTransform(factor,0,0,factor,0,0);draw();
 }
 function projection(){
  co=Math.cos(cam.a*pi/180);si=Math.sin(cam.a*pi/180);squash=cam.p;
  depth=Math.sqrt(1-squash*squash)*1.42;
  s=Math.min(width/1450,height/(cam.p>.97?748:800))*cam.zoom;
  dx=width*.51-s*(cam.x*co+cam.y*si);
  dy=height*(width<=440?.50:.48)-s*(cam.y*co-cam.x*si)*squash;rz=s*depth
 }
 function P(x,y,z=0){return [dx+(x*co+y*si)*s,dy+(y*co-x*si)*s*squash-z*rz]}
 function path(a,z=0,close=true){
  ctx.beginPath();
  for(let i=0;i<a.length;i++){const [x,y,j]=a[i];const u=dx+(x*co+y*si)*s,v=dy+(y*co-x*si)*s*squash-(j===undefined?z:j)*rz;if(i===0)ctx.moveTo(u,v);else ctx.lineTo(u,v)}
  if(close)ctx.closePath()
 }
 function paint(color,border,w=1){
  if(color){ctx.fillStyle=color;ctx.fill()}
  if(border){ctx.lineWidth=w*s;ctx.strokeStyle=border;ctx.stroke()}
 }
 const fill=(a,c,z=0,border,w)=>{path(a,z);paint(c,border,w)};
 function line(a,c,w=1,z=0,ds){
  path(a,z,false);
  if(ds)ctx.setLineDash(ds.map(d=>d*s));paint(null,c,w);if(ds)ctx.setLineDash([])
 }
 const box=(x,y,w,d,c,z=0,border,l)=>fill(rect(x,y,w,d),c,z,border,l);
 function oval(x,y,h,rx,ry,c,ang=0,edge,w){
  const [u,v]=P(x,y,h);ctx.beginPath();ctx.ellipse(u,v,rx*s,ry*s,ang,0,TAU);paint(c,edge,w)
 }
 function gradient(x,y,x1,y1,cols){
  const a=ctx.createLinearGradient(x,y,x1,y1);cols.forEach((c,i)=>a.addColorStop(i/(cols.length-1),c));return a
 }
 const groundGrad=(x,y,w,d,cols)=>gradient(...P(x,y),...P(x+w,y+d),cols);
 function screenShadow(a,rx,ry,color,blur){
   ctx.save();ctx.translate(s*rx,s*ry);ctx.shadowBlur=blur*s*factor;ctx.shadowColor=color;ctx.shadowOffsetX=0;ctx.shadowOffsetY=0;fill(a,color);ctx.restore()
 }
 function texture(poly,space,c,w,skew=0,z=0){
  const x=poly.map(p=>p[0]),y=poly.map(p=>p[1]),minX=Math.min(...x),maxX=Math.max(...x),minY=Math.min(...y)-2,maxY=Math.max(...y)+2;
  ctx.save();path(poly,z);ctx.clip();
  ctx.beginPath();
  for(let i=minX-Math.abs(skew);i<maxX+Math.abs(skew);i+=space){ctx.moveTo(...P(i,minY,z));ctx.lineTo(...P(i+skew,maxY,z))}
  paint(null,c,w);ctx.restore()
 }
 function surroundings(){
  const field=(poly,c,skip,color,ww=1,sl=2)=>{fill(poly,c);if(skip)texture(poly,skip,color,ww,sl)};
  field([[-550,-520],[1950,-510],[1950,920],[-550,930]],'#ebefdf');
  field([[-620,-560],[704,-560],[704,-92],[-620,-79]],groundGrad(20,-75,120,-310,['#ccd9bf','#ebecda']),8,'#a4b99e57',1.8,35);
  field([[-510,-55],[-65,-49],[77,216],[-160,493],[-545,427]],'#e4e6cc',7,'#c7c7a69e',1.4,-130);
  field([[1330,-530],[1740,-540],[1844,180],[1411,268],[1343,62]],'#dce5ca',10,'#b3c2a887',2,-70);
  field([[82,188],[357,257],[609,417],[850,509],[884,821],[27,700],[-82,484]],groundGrad(10,164,0,310,['#e2dac0','#f0ead4']),6,'#cbb79466',1.3,-160);
  field([[860,565],[1326,357],[1489,635],[905,722]],'#d6e0c3',8,'#a0b79658',1.8,95);
  for(let i=0;i<16;i++){
   let x=724+i*37;
   const a=[[x,-223],[x+33,-224],[x+33,-113-i*.4],[x,-112-i*.4]];
   fill(a,i%3===1?'#e7e7d4':'#dce4ce',0,'#f8f6ea',2)
  }
  line([[709,-420],[713,-49]],'#f7f7ed',14);
  line([[1246,-550],[1250,-54]],'#f7f7ed',16);
  line([[710,-287],[1250,-294]],'#f7f7ed',12);
  for(let i=0;i<26;i++){
   let a=[];for(let x=-270;x<1850;x+=16)a.push([x,264+Math.sin(x*.006+6)*67+Math.sin(x*.002+6)*106+Math.sin(x*.017+i*.07)*7+i*14]);
   line(a,'#9b926722',1.05)
  }
  function water(w,c){
   ctx.beginPath();ctx.moveTo(...P(...stream[0]));
   for(let i=1;i<stream.length-1;i++){
    const [x,y]=stream[i],q=stream[i+1];ctx.quadraticCurveTo(...P(x,y),...P((x+q[0])/2,(y+q[1])/2))
   }
   paint(null,c,w)
  }
  water(25,'#bbcfa855');water(13,'#b3caa98c');water(7.5,'#eaf1dd');water(5.5,'#92bec9');water(1.7,'#b8dadd');
  // The park, including the separate small parcel across the road.
  const lots=[curb,little,plate];
  for(const a of lots){
   screenShadow(a,7,10,'#475e5e37',16);
   fill(a,'#99ac95',-7,'#819795',1.1);fill(a,'#bdc9b8',-4);
   fill(a,groundGrad(360,-35,46,325,['#dae1cb','#bccfb0']),0,'#537362',2.4);
   line([...a,a[0]],'#f9faf3',3,2)
  }
  for(const a of fences){
   fill(a,groundGrad(...a[0],80,90,['#e4e4db','#d4d7cf']),0,'#a8b5a7',1.1);
   line(a,'#ffffffcd',1.35,1.5)
  }
  // Paved yards
  for(let [x,y,w,d] of [[225,18,80,74],[375,15,43,76],[330,68,76,23],[493,57,92,69],[588,20,50,136],[651,21,80,128],[728,34,93,119],[625,213,110,66],[1024,215,69,106],[938,152,229,14]])box(x,y,w,d,'#c2cac8');
  for(let i=0;i<9;i++)box(306+i*7.5,23,6,36,i%2?'#8b9b9b':'#9eabaa');
  for(let i=0;i<8;i++)box(507+8*i,29,6,22,'#f6f7ec');
  line(mainroad,'#c3d6af',78);line(mainroad,'#e9ecdb',40);line(mainroad,'#c2cbbc',35);
  const road=(a,z)=>{line(a,'#f4f3e8',z+5);line(a,'#9bacb0',z+2);line(a,'#95a4a8',z);line(a,'#e2e8e4',.9,0,[10,7])};
  road(inner,13);road(entry,16);
  line([[390,62],[390,95]],'#a6b0af',10);
  line([[248,76],[248,96]],'#a6b0af',9);
  line([[607,114],[607,224]],'#a6b0af',13);
  line([[856,147],[856,177]],'#a6b0af',14);
  line([[1239,187],[1248,189],[1264,160]],'#b2bcb6',12);
  line([[438,-47],[438,-197]],'#e4e6d8',10);
  line(mainroad,'#748594',29);line(mainroad,'#fcfff3',25.5);line(mainroad,'#748594',23.8);
  line(mainroad,'#f8eee0',1.55,0,[18,12]);
  // Land contours exactly parallel to the published schematic
  clickPoints=[];
  zones.forEach((a,i)=>{
   const sel=picked===i+1,hot=hint===i+1;
   clickPoints[i]=[];
   for(const p of a){
    const c=sel?'#164bec':hot?'#ff8b38':'#ff793d';
    fill(p,'#ffefe0',0,sel?'#1235c1':'#ed6731',3);
    const top=sel?5:1.75;
    fill(p,c,top,'#fff9ec',1.9);texture(p,9,sel?'#7395fb':'#ffb37b',2.1,33,top);
    line([...p,p[0]],sel?'#0c39b9':'#e45720',1.8,top);
    clickPoints[i].push(p.map(([x,y])=>P(x,y,top)))
   }
  });
  line([...plate,plate[0]],'#173989a8',1.65,0,[7,4]);
  line([...curb,curb[0]],'#173989a8',1.65,0,[7,4])
 }
 const objects=[];
 function add(kind,x,y,w,d,h,option){objects.push({kind,x,y,w,d,h,option,cx:x+w/2,cy:y+d/2})}
 const hall=(x,y,w,d,h,type='blue')=>add('hall',x,y,w,d,h,type);
 hall(230,23,19,55,18);hall(276,22,18,53,18);
 hall(361,16,42,19,17);hall(370,64,28,19,15);
 hall(501,65,21,30,17,'white');hall(529,63,48,53,27);
 hall(533,121,45,19,14,'white');
 hall(598,32,14,69,18,'glass');hall(615,32,14,69,18,'glass');
 hall(652,30,39,122,27,'blue');
 hall(701,45,13,70,16,'glass');hall(721,37,14,67,16,'glass');
 hall(743,29,34,123,24,'white');
 hall(815,53,21,69,16,'glass');
 hall(629,222,21,65,20,'white');hall(682,212,24,66,21,'white');
 hall(751,219,16,79,16,'white');
 for(let i=0;i<5;i++)hall(1029+13*i,221,11,96,12,'glass');
 hall(1157,200,39,16,13,'white');
 hall(390,143,12,25,11,'small');
 hall(405,54,10,12,10,'small');
 for(const [x,y] of [[416,-203],[444,-181],[468,-151]])add('tank',x,y,12,12,35,'white');
 for(let k=0;k<8;k++)add('crate',334+k*5,72,3,11,5,k%4===0?'#687c9a':'#56656f');
 for(let k=0;k<10;k++)add('crate',499+k*8,23,6,19,6,'#ebefe9');
 for(let k=0;k<5;k++)add('crate',846+k*10,49,9,52,5,k%2?'#a48c6a':'#a08a6b');
 for(const [x,y,rot] of [[244,98,1],[586,136,0],[680,179,1],[794,73,0],[1105,-55,1],[555,-43,1],[173,-37,1],[368,50,1],[447,20,0],[1201,180,1]])add('truck',x,y,rot?25:7,rot?7:25,8,rot);
 for(let i=0;i<6;i++)add('car',250+(i%3)*7,23+Math.floor(i/3)*16,4.4,11,4,i%2?'#fcfdef':'#546f94');
 for(let i=0;i<9;i++)add('car',497+i*7,145+Math.max(0,6-i)*(-3),4.3,10,4,i%3===1?'#eff4ed':i%3===2?'#d3553e':'#44526b');
 const forest=['#83a269','#8eae76','#698b64','#9bb772','#628868','#82a26d','#97ac64','#739966'];
 function tree(x,y,q=1){
  const r=q*rand(5,9.5),hh=rand(1.88,2.85)*r;
  const local=pick(forest),round=rnd()>.25;
  const canopy=[];for(let j=0;j<7;j++)canopy.push([rand(-.55,.55)*r,rand(-.28,.26)*hh,rand(.37,.69)*r]);
  add('tree',x,y,0,0,hh,{r,local,round,canopy})
 }
 for(let x=-70;x<1380;x+=rand(8,15)){
  if(Math.abs(x-436)<22||Math.abs(x-1249)<20)continue;
  const y=-43-x*.008;
  tree(x,rand(19,31)+y,rand(.82,1.3));if(rnd()<.48)tree(x,rand(29,36)+y,.72);
  tree(x,y-rand(21,36),rand(1.05,1.5));if(rnd()<.55)tree(x,y-rand(36,46),1.22)
 }
 for(let i=0;i<17;i++)tree(528+i*12,-150+i*.15,.78);
 for(let i=0;i<21;i++)tree(1253+rand(14,32),15+9*i,.83);
 for(let i=0;i<56;i++){
  const t=stream[4+Math.floor(rnd()*(stream.length-8))];tree(t[0]+rand(-22,25),t[1]+rand(11,28),rand(.67,1.2))
 }
 for(let i=0;i<14;i++)tree(132+rand(-43,44),146+rand(0,10),rand(.65,1.05));
 for(let k=0;k<22;k++)tree(803+rand(-15,76),247+rand(-25,40),rand(.62,.95));
 for(let i=0;i<20;i++)tree(1136+rand(-17,42),295+rand(-14,28),rand(.5,.8));
 function shade(point,n){return point.replace(/\w\w/g,v=>Math.min(255,Math.max(0,parseInt(v,16)+n)).toString(16).padStart(2,'0'))}
 function wall(x,y,x1,y1,h,h1,c,ground=0){
  fill([[x,y,ground],[x1,y1,ground],[x1,y1,h1],[x,y,h]],c)
 }
 function prism(x,y,w,d,h,t,side='#a4b3b9',front='#d2dcde',bottom=0){
   wall(x,y,x,y+d,h,h,side,bottom);wall(x,y+d,x+w,y+d,h,h,front,bottom);
   box(x,y,w,d,t,h)
 }
 function building(o){
  const {x,y,w,d,h,option:t}=o;
  const blue=t==='blue',glass=t==='glass',roof=blue?'#325fbb':glass?'#9dbbc4':'#f9fcff',steel='#5a7287';
  const face='#e6eceb',side='#afc0c9';
  prism(x,y,w,d,h,roof,side,face);
  wall(x,y,x,y+d,2,2,steel);wall(x,y+d,x+w,y+d,2,2,steel);
  if(!glass){
   const count=Math.floor(d/10);for(let j=0;j<count;j++){
    const yy=y+2.5+j*(d-4)/count;
    wall(x,yy,x,yy+(d-4)/count*.77,h*.71,h*.71,'#506c88',h*.46);
    line([[x,yy,1],[x,yy,h]],'#d9e3e5',.85)
   }
   for(let j=1;j<w-2;j+=4)wall(x+j,y+d,x+j+3,y+d,h*.74,h*.74,'#6d879e',h*.53);
   wall(x+w*.58,y+d,x+w*.89,y+d,h*.48,h*.48,'#344e65');
   line([[x,y,h-1],[x,y+d,h-1],[x+w,y+d,h-1]],blue?'#28477c':steel,1.6);
  }
  const ridge=Math.min(w*.16,5.5);
  if(glass){
   const count=8;
   let end=[];
   for(let j=0;j<=count;j++)end.push([x+w*j/count,y+d,h+Math.sin(j*pi/count)*5.5]);
   fill(end,'#cedfe2');
   for(let j=0;j<count;j++){
    const a=end[j],b=end[j+1];
    fill([[a[0],y,a[2]],[b[0],y,b[2]],b,a],['#76929e','#8daab9','#a8c1c9','#cde1e0','#eff4ee','#cdded9','#bfcfd0','#b1c9c4'][j])
   }
   for(let i=2;i<d;i+=6)line(end.map(p=>[p[0],y+i,p[2]]),'#f9fcf4aa',.84);
  }else{
   const a=[x-1,y-1,h],b=[x+w*.48,y-1,h+ridge],c=[x+w+1,y-1,h],A=[x-1,y+d+1,h],B=[x+w*.48,y+d+1,h+ridge],C=[x+w+1,y+d+1,h];
   fill([A,B,C],'#ecf0ee');
   fill([a,b,B,A],blue?'#2a56a9':'#dce6ee');fill([b,c,C,B],blue?'#5c88d5':'#ffffff');
   for(let i=2;i<d;i+=3.4)line([[x-1,y+i,h],[x+w*.48,y+i,h+ridge],[x+w+1,y+i,h]],blue?'#e2ecff46':'#a7bacc7d',.6);
   line([b,B],blue?'#d4e7fc':'#91a7b9',1);line([a,A,B,C,c],blue?'#274b85':'#879bac',1);
   if(w>24&&d>36){
    for(let i=8;i<d-8;i+=24)prism(x+w*.44,y+i,3,4,h+ridge+2,'#fbfff6','#738d9f','#a0b1bd',h+ridge)
   }
  }
 }
 function trunk(o){
  let {x,y,h,option:{r,local,round,canopy}}=o;
  const [a,b]=P(x,y,h*.64),ry=r*s+rz*h*(round?.10:.17);
  if(depth>.05)line([[x,y,0],[x,y,h*.55]],'#746848',2.3);
  ctx.beginPath();ctx.ellipse(a,b,r*s,ry,0,0,TAU);
  paint(shade(local,-28));
  if(s<.31){oval(x-1,y-2,h*.85,r*.85,r*.82,local);return}
  for(let i=0;i<canopy.length;i++){
    let [xx,yy,rad]=canopy[i];ctx.beginPath();
    ctx.ellipse(a+xx*s,b+yy*rz*.71,rad*s,rad*s,0,0,TAU);paint(i%2?local:shade(local,-9))
  }
  ctx.beginPath();ctx.ellipse(a-r*s*.15,b-ry*.31,r*s*.82,ry*.67,0,0,TAU);
  paint(gradient(a-r*s,b-ry,a+r*s*.45,b+ry*.35,[shade(local,39),local,shade(local,-12)]))
 }
 function drawBuildingShadow(o){
  const {x,y,h,w,d,kind:k}=o;
  const X=h*.74,Y=h*.86;
  if(k==='tree'){const r=o.option.r;oval(x+X*.48,y+Y*.42,0,r*1.5,r*.84,'#304d4140',.32)}
  else if(k==='tank')oval(x+X*.45,y+Y*.55,0,h*.59,w*.5,'#364c5c42',.42);
  else{
   fill([[x,y],[x+w,y],[x+w+X,y+Y],[x+w+X,y+d+Y],[x+X,y+d+Y],[x,y+d]],'#283e5b40');
   box(x-1.6,y-2,w+5,d+6,'#2d455331');
   if(k==='hall')line([[x,y],[x,y+d],[x+w,y+d]],'#4e615736',5.5)
  }
 }
 function drawObject(o){
  const {x,y,w,d,h,kind:kind,option:t}=o;
  if(kind==='tree')return trunk(o);
  if(kind==='hall')return building(o);
  if(kind==='truck'){
   prism(x,y,w,d,h*.56,'#153e56','#435561','#415866');
   prism(x,y,t?6:w,t?d:6,h,'#fa7141','#c15439','#ef7755',h*.56);
   prism(x+(t?7:0),y+(t?0:7),t?w-7:w,t?d:d-7,h,'#fffdec','#b6c4ce','#d8e1e2',h*.56);
   return
  }
  if(kind==='tank'){
   line([[x,y,0],[x,y,h*.60]],'#788ea2',4.4);
   line([[x,y,h*.53],[x,y,h]],'#5b7ea2',12);
   line([[x,y,h*.60],[x,y,h*.86]],'#bbcbcf',12.1);
   oval(x,y,h,6,6*squash,'#fbfcfb',0,'#567ba4',1.3);
   return
  }
  prism(x,y,w,d,h,t,'#6c8191','#99a8af')
 }
 function invisible(o){
  const [x,y]=P(o.cx,o.cy);
  const size=(o.w+o.d+o.h*2+10)*s;
  return x<-size||x>width+size||y<-size||y>height+size
 }
 function draw(){
  if(!width||mode3==='photo')return;
  projection();
  ctx.clearRect(0,0,width,height);
  ctx.lineJoin='round';ctx.lineCap='round';
  surroundings();
  const scene=objects.filter(o=>!invisible(o));
  for (const o of scene)drawBuildingShadow(o);
  scene.sort((a,b)=>((a.cy-b.cy)*co-(a.cx-b.cx)*si));
  for(const o of scene)drawObject(o);
  pins.forEach((b,i)=>{
   const [x,y]=P(...centers[i]);
   const sh=width<500?22:34;
   const xshift=width<550&&i===4?12:0;
   b.style.left=(x+xshift)+'px';b.style.top=y+'px';
   b.hidden=(x<-8||x>width+8||y<8||y>height+12)||(width<520&&cam.zoom>1.17&&y<86&&x<273&&picked!==i+1);
   b.style.setProperty('--pin',sh+'px');
   toggle(b,picked===i+1)
  });
  $('siteModel').classList.toggle('zoom',cam.zoom>1.01);$('mapMore').disabled=cam.zoom>2.96;$('mapLess').disabled=cam.zoom<1.01
 }
 function inPolygon(x,y,points){
  let inside=false;
  for(let i=0,j=points.length-1;i<points.length;j=i++){
    const [u,v]=points[i],[a,b]=points[j];
    if((v>y)!==(b>y)&&x<(a-u)*(y-v)/(b-v)+u)inside=!inside
  }return inside
 }
 function at(x,y){return clickPoints.findIndex(shapes=>shapes.some(p=>inPolygon(x,y,p)))+1}
 function fly(target){
   cancelAnimationFrame(anim);
   const from={...cam},ts=performance.now();
   if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){Object.assign(cam,target);draw();return}
   const run=t=>{
    const f=clamp((t-ts)/440,0,1),k=1-(1-f)**3;
    for(const a in target)cam[a]=from[a]+k*(target[a]-from[a]);
    draw();if(f<1)anim=requestAnimationFrame(run)
   };anim=requestAnimationFrame(run)
 }
 function home(){
  fly({zoom:1,x:658,y:44,a:mode3==='plan'?15.7:27,p:mode3==='plan'?1:.80})
 }
 function zoom(z){
   const n=clamp(cam.zoom*z,1,3);
   if(n<1.02){home();return}
   let x=cam.x,y=cam.y;
   if(picked&&cam.zoom<1.1)[x,y]=centers[picked-1];
   fly({zoom:n,x,y})
 }
 function highlightPlot(id,focus=true){
  picked=id;hint=0;
  if(id&&mode3==='photo')changeMode('volume');
  if(id&&focus){let [x,y]=centers[id-1];fly({zoom:1.68,x:x*.82+656*.18,y:y*.80+40})}
  else if(!id&&focus)home();else draw()
 }
 function changeMode(mode){
   mode3=mode;const photo=mode==='photo';
   stage.classList.toggle('aerial',photo);
   $('modelUI').hidden=photo;pad.hidden=photo;
   $('plateKey').hidden=photo;$('photoTools').hidden=!photo;
   all('[data-scene]').forEach(e=>toggle(e,e.dataset.scene===mode));
   if(!photo)home();else cancelAnimationFrame(anim)
 }
 function pos(e){const a=canvas.getBoundingClientRect();return [e.clientX-a.left,e.clientY-a.top]}
 function dragStart(){
  const arr=[...down.values()];if(!arr.length)return;
  const [a,b]=arr[0],[c,d]=arr[1]||arr[0];start={x:(a+c)/2,y:(b+d)/2,camera:{...cam},span:Math.hypot(a-c,b-d),scale:s}
 }
 canvas.addEventListener('pointerdown',e=>{
  if(e.button!==0)return;
  cancelAnimationFrame(anim);down.set(e.pointerId,pos(e));if(down.size===1)moved=false;else moved=true;
  canvas.setPointerCapture(e.pointerId);dragStart()
 });
 canvas.addEventListener('pointermove',e=>{
  const [x,y]=pos(e);
  if(!down.has(e.pointerId)){
    if(e.pointerType==='touch'||down.size)return;const id=at(x,y);
    canvas.style.cursor=id?'pointer':cam.zoom>1.02?'grab':'default';if(id!==hint){hint=id;draw()}
    return
  }
  down.set(e.pointerId,[x,y]);
  const arr=[...down.values()],[a,b]=arr[0],[c,d]=arr[1]||arr[0];
  const vx=(a+c)*.5-start.x,vy=(b+d)*.5-start.y;
  if(Math.hypot(vx,vy)>4)moved=true;
  if(!moved)return;
  const z=start.camera;
  if(arr.length>1&&start.span)cam.zoom=clamp(z.zoom*Math.hypot(a-c,b-d)/start.span,1,3);
  if(cam.zoom<=1.01){cam.x=656;cam.y=44;draw();return}
  cam.x=clamp(z.x-(vx*co-vy*si/squash)/start.scale,120,1210);
  cam.y=clamp(z.y-(vx*si+vy*co/squash)/start.scale,-180,330);
  canvas.style.cursor='grabbing';draw()
 });
 function end(e){
   if(!down.has(e.pointerId))return;down.delete(e.pointerId);
   if(!moved&&e.type==='pointerup'){
    let id=at(...pos(e));if(id)selectPlot(id)
   }
   canvas.style.cursor='';dragStart()
 }
 for(let k of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(k,end);
 canvas.addEventListener('pointerleave',()=>{if(hint){hint=0;draw()}});
 canvas.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();zoom(e.deltaY<0?1.18:.85)},{passive:false});
 $('mapMore').onclick=()=>zoom(1.5);$('mapLess').onclick=()=>zoom(1/1.5);
 $('mapHome').onclick=home;
 pins.forEach((b,i)=>{b.onpointerenter=()=>{hint=i+1;draw()};b.onpointerleave=()=>{hint=0;draw()};b.onclick=()=>selectPlot(i+1)});
 all('[data-scene]').forEach(e=>e.onclick=()=>changeMode(e.dataset.scene));
 const observer=new ResizeObserver(init);observer.observe(stage);init();return {highlightPlot,changeMode,home}
}


/* International editions. Keep the engine and interactive site model in sync with the district edition. */
const $=get9,all=list9,toggle=switch9;
const mToggle=$('menuToggle9'),navMenu=$('mainLinks');
function mobile9(open){navMenu.classList.toggle('open',open);mToggle.setAttribute('aria-expanded',String(open))}
mToggle.onclick=()=>mobile9(mToggle.getAttribute('aria-expanded')!=='true');
document.addEventListener('click',e=>{if(!mToggle.contains(e.target))mobile9(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&navMenu.classList.contains('open')){mobile9(false);mToggle.focus()}});
function remember9(mark){
 if(location.hash!=='#'+mark){
 try{history.replaceState(null,'','#'+mark)}catch{location.hash=mark}
 }
 swapLinks9()
}
const spots9=['park','rose','nav','aug','alan','zyuri'],firmTitles9=all('[data-firm] strong').map(x=>x.textContent);
const maps9=['firm/70000001066245192','firm/70000001100744368','firm/70000001083932344','geo/70030076128028545','geo/70030076128028676','geo/70030076128028527'];
const placesRu9=['Промпарк «Тюлячи»','Питомник «Тюлячи»','«Навруз»','«Август-Тюлячи»','«Алан»','Старые Зюри'];
function spot9(key,refresh=true){
 let j=spots9.indexOf(key);if(j===-1)return;
 all('[data-point],[data-spot]').forEach(x=>{let on=(x.dataset.point||x.dataset.spot)===key;x.classList.toggle('is-active',on);switch9(x,on)});
 text9('placeName',D.ptNames[j]);text9('placeRole',D.roles[j]);$('openMap').href='https://2gis.ru/'+maps9[j];$('parkMapLink').hidden=j!==0;
 text9('pointMeet',j===0||j===5?D.done:D.meet);
 $('pointMeet').onclick=()=>startBrief9({kind:'map'+j,base:D.ptNames[j],ruBase:placesRu9[j],tasks:j===0?[0,1]:j===5?[0]:[3]});
 if(refresh)remember9('place-'+key)
}
all('[data-point],[data-spot]').forEach(x=>{
 x.onclick=()=>spot9(x.dataset.point||x.dataset.spot);
 if(x.dataset.point)x.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();spot9(x.dataset.point)}}
});
spot9('park',false);
let chosenFirm9=0;
const firmNamesRu9=['Кряж','ЛМР Пласт','Авангард-Строй','СК Полимер','Богородские розы теплицы','Созидание · производство резиновой крошки','Трейд-К'];
function firm9(n,go=true){
 chosenFirm9=n;all('[data-firm]').forEach((b,j)=>switch9(b,n===j));
 $('oneFirm9').hidden=false;text9('residentName',firmTitles9[n]);text9('residentOffer',D.stories[n]||D.focus[n]);$('reportSource').hidden=!D.stories[n];
 const set=[[3,0],[2,3,4,9],[0,1,9],[2,3],[4,7],[3,0],[0,3]][n];
 $('related9').innerHTML=set.map(k=>'<a class="under9" href="#idea-'+(k+1)+'">'+D.cards[k].title+'</a>').join('');
 $('meetFirm').onclick=()=>startBrief9({kind:'plant'+n,base:firmTitles9[n],ruBase:firmNamesRu9[n],tasks:[3]});
 if(go)remember9('park-'+(n+1));
}
all('[data-firm]').forEach((b,n)=>b.onclick=()=>{firm9(n);$('oneFirm9').scrollIntoView({block:'nearest'})});
let land9=2,scene9=null;
function pick9(j,manual=true){
 land9=j;
 all('[data-z9],[data-plot]').forEach(b=>switch9(b,+(b.dataset.z9||b.dataset.plot)===j));
 text9('zoneName9',D.zNames[j-1]);text9('zoneText9',D.zInfo[j-1]);
 scene9?.highlightPlot(j,manual);
 if(manual)remember9('map-'+j);
}
all('[data-z9]').forEach(b=>b.onclick=()=>pick9(+b.dataset.z9));
$('askZone9').onclick=()=>startBrief9({kind:'plot'+land9,base:LC.lang==='zh'?D.park+' · 0'+land9+'号区域':LC.lang==='tt'?'Парктагы 0'+land9+' нче кишәрлек':D.park+' · '+D.zone+' 0'+land9,ruBase:'Промпарк «Тюлячи» · зона 0'+land9+' по схеме на сайте',tasks:[0,1],note:D.zInfo[land9-1],ruNote:['Можно ли начать на одном из трёх участков и зарезервировать смежный участок для расширения?','Какая часть участка подходит для строительства? Достаточно ли места для заезда и разворота фур?','Какие нужны отступы от границы? Где ближайшие точки подключения электричества и воды?','Можно ли объединить два участка? Кому принадлежит полоса между ними?','Просим уточнить ширину зоны, право проезда и возможность строительства.'][land9-1]});
function initPark9(){
 if(scene9||$('siteModel').classList.contains('still'))return;
 try{scene9=makePark($('viewport'),pick9)}catch(err){console.warn('Park illustration',err)}
 if(!scene9){$('siteModel').classList.add('still');$('modelUI').hidden=true;$('plotPins').hidden=true}
 pick9(land9,false)
}
pick9(2,false);
if('IntersectionObserver' in window){
 const ready=new IntersectionObserver(events=>{if(events.some(r=>r.isIntersecting)){initPark9();ready.disconnect()}},{rootMargin:'620px'});ready.observe($('siteModel'))
}else if(typeof ResizeObserver==='function')initPark9();
const rub9=x=>pretty9(Math.round(x*100)/100)+' ₽';
const page9=$('page9'),projectData9=D.cards;
let index9=-1,filter9=0,picture9=0;
const selection9=projectData9.map(()=>0),volumes9=projectData9.map((d,i)=>[districtEconomy.base(i),d.altern?.slice()]),arr9=i=>volumes9[i][selection9[i]],calc9=i=>districtEconomy.calc(i,arr9(i));
function changed9(n){return selection9[n]!==0||arr9(n).some((v,j)=>v!==districtEconomy.picks[n].fields[j].value)}
function catEntry9(n){
 const row=document.querySelector('[data-project9="'+n+'"]'),z=calc9(n),c=projectData9[n];
 row.querySelector('.rowLabel9').textContent=D.types[c.group]+(changed9(n)?' · '+D.changed:'');
 const v=row.querySelectorAll('b');v[0].textContent=z.issue?'—':rub9(z.budget);
 v[1].textContent=z.issue?'—':rub9(z.profit);v[1].classList.toggle('negative9',z.profit<0);
 row.querySelector('img').src='images/thumb-'+c.frames[selection9[n]];
}
function chooseCat9(g){
 filter9=g;all('[data-g9]').forEach(b=>switch9(b,+b.dataset.g9===g));all('[data-kind]').forEach(a=>a.hidden=g>0&&+a.dataset.kind!==g)
}
all('[data-g9]').forEach(b=>b.onclick=()=>chooseCat9(+b.dataset.g9));
function field9(n,j){
 if(selection9[n]&&n===4&&!j)return D.newMode[0];
 if(selection9[n]&&n===5&&j===1)return D.newMode[1];
 return projectData9[n].fields[j]
}
function modeName9(n){return D.modes.slice(n===4?0:2,n===4?2:4)}
function showFrame9(k){
 picture9=k;const d=projectData9[index9];$('view9').src='images/'+d.frames[k];$('view9').alt=d.title+' · '+D.vis+' '+(k+1);all('[data-pic9]').forEach(b=>switch9(b,+b.dataset.pic9===k))
}
const fieldControls9=(n,c,v)=>districtEconomy.picks[n].fields.map((f,j)=>`<label><span>${field9(n,j)}</span><input type="number" id="amt${j}" inputmode="${f.step===1?'numeric':'decimal'}" data-money9="${j}" value="${Number.isFinite(v[j])?v[j]:''}" min="${f.min}" max="${f.max}" step="${f.step}"></label>`).join('');
function showCard9(n,withNumbers=false,keep=false){
 index9=n;
 const c=projectData9[n],v=arr9(n),p=districtEconomy.picks[n];
 const top=page9.scrollTop;
 $('card9').innerHTML=`<div class="largeCard9">
 <div class="image9"><img id="view9" src="images/${c.frames[selection9[n]]}" width="1200" height="800" alt="${c.title}"><div class="imgTools9"><span>${D.vis}</span><div>${c.frames.map((f,k)=>`<button data-pic9="${k}" aria-label="${D.views9} ${k+1}">${k+1}</button>`).join('')}</div></div></div>
 <div class="launch9">
 <span class="cap9">${D.types[c.group]} · ${D.example}</span>
 <h2 id="name9">${c.title}</h2><p>${c.desc}</p>
 ${c.altern?'<div class="modeBtns9">'+modeName9(n).map((tag,j)=>'<button data-pack9="'+j+'" aria-pressed="'+(selection9[n]===j)+'">'+tag+'</button>').join('')+'</div>':''}
 <div class="labelResult9">${D.money[2]}</div><strong id="result9" aria-live="polite"></strong>
 <div class="vol9"><label for="drag9">${field9(n,0)}</label><b id="val9"></b></div>
 <input class="drag9" id="drag9" type="range" min="0" max="${p.range}" step="1" value="${p.fields[0].value}">
 <div class="adjustment9" id="cut9"></div><div class="adjustment9" id="init9"></div></div></div>
 <p class="muted9 cashWarning9">${D.noteMoney}</p>
 <details id="more9"><summary>${D.inputs}</summary><div class="calGrid9"><div>
 <p>${D.inputsNote}</p><div class="moneyFields9">${fieldControls9(n,c,v)}</div><button class="under9" id="restore9">${D.resetInputs}</button></div>
 <div class="numbers9"><div id="breakdown9"></div><strong>${D.scenarios}</strong><div id="variations9"></div><div id="logistics9"></div></div>
 </div></details>
 <div class="worldPeers"><h3>${D.assess}</h3><div class="peerGrid9">${c.candidates.map(([name,link,desc])=>`<div><a href="${link}" ${link.startsWith('http')?'target="_blank" rel="noopener noreferrer"':''}>${name}</a><p>${desc}</p></div>`).join('')}</div>
 <p class="muted9">${D.exampleSite}</p></div>
 ${[4,5,12].includes(n)?'<details class="secret9"><summary>'+D.origin+'</summary><p>'+D.hiddenOrigin+'</p></details>':''}
 <div class="first9"><strong>${D.next}</strong><p>${c.first}</p></div>
 <div class="cardActs9"><button id="peerAsk9" class="primary9">${D.askProject}</button><button class="under9" id="localPrint9">${D.print}</button><a href="projects/${LC.lang}/${c.slug}.pdf" class="under9" download="Tulyachi-${c.slug}-${LC.lang}.pdf">${D.modelPdf}</a></div>`;
 if(!page9.open){
  lang9.open=false;
  page9.querySelector('.dialogBar9').insertBefore(lang9,page9.querySelector('.dismiss9'));
  page9.showModal()
 }
 showFrame9(selection9[n]);
 all('[data-pic9]').forEach(b=>b.onclick=()=>showFrame9(+b.dataset.pic9));
 all('[data-pack9]').forEach(b=>b.onclick=()=>{let m=+b.dataset.pack9;if(selection9[n]===m)return;selection9[n]=m;showCard9(n,$('more9').open,true);document.querySelector('[data-pack9="'+m+'"]').focus({preventScroll:true})});
 $('drag9').oninput=e=>setQty9(+e.target.value);
 all('[data-money9]').forEach(a=>a.oninput=()=>{v[+a.dataset.money9]=a.valueAsNumber;refresh9(n)});
 $('restore9').onclick=()=>{volumes9[n][selection9[n]]=selection9[n]?c.altern.slice():districtEconomy.base(n);showCard9(n,true,true)};
 $('peerAsk9').onclick=()=>{let a=calc9(n),cs=c.ruNames.join(', ');
 startBrief9({kind:'catalog'+n,base:c.title,ruBase:c.ru,tasks:[3],note:projectEnquiry14(n,a,c),ruNote:'Просьба организовать встречу с возможными партнёрами. Список для обсуждения — '+cs+'. '+(a.issue?'':'Результат по модели до налогов, процентов и амортизации за год — '+pretty9(a.profit,'ru')+' ₽.')})};
 $('localPrint9').onclick=()=>paperCard9(n);
 $('more9').open=withNumbers;refresh9(n);
 page9.scrollTop=keep?top:0;
 if(withNumbers&&!keep)$('more9').scrollIntoView({block:'start'});
}

function setQty9(q){arr9(index9)[0]=q;$('amt0').value=q;refresh9(index9)}
function floor9(a){
 if(a.ceiling!==null)return D.ceiling+' '+pretty9(a.ceiling);
 return a.threshold===null?D.fail:pretty9(a.threshold)
}
function invalidNote9(n,v){
 if(v[0]>districtEconomy.cap(n,v))return D.over[n===12?2:n===1?0:1];
 if([4,5].includes(n)&&v[5]+v[6]>100)return D.over[3];
 return D.invalidMoney
}
function refresh9(n){
 const v=arr9(n),a=calc9(n),p=districtEconomy.picks[n],drag=$('drag9'),max=districtEconomy.cap(n,v);
 if(Number.isFinite(max))drag.max=Math.max(1,p.limit?max:Math.min(max,Math.max(p.range,v[0]||0)));
 drag.disabled=!Number.isFinite(max)||max<1;
 drag.value=Number.isFinite(v[0])?v[0]:0;
 drag.style.setProperty('--pos9',(Number(drag.value)/Number(drag.max)*100)+'%');
 text9('val9',Number.isFinite(v[0])?pretty9(v[0]):'—');
 text9('result9',a.issue?'—':rub9(a.profit));$('result9').classList.toggle('negative9',a.profit<0);
 text9('cut9',a.issue?invalidNote9(n,v):D.money[5]+' · '+floor9(a));$('cut9').classList.toggle('warn9',!!a.issue);
 text9('init9',a.issue?'':D.money[0]+' · '+rub9(a.budget));
 all('[data-money9]').forEach(x=>{let j=+x.dataset.money9;
 x.setAttribute('aria-invalid',String(!x.validity.valid||!Number.isFinite(v[j])||(j===0&&v[0]>max)||([4,5].includes(n)&&[5,6].includes(j)&&v[5]+v[6]>100)))
 });
 catEntry9(n);
 $('localPrint9').disabled=!!a.issue;
 if(a.issue){text9('breakdown9',invalidNote9(n,v));$('variations9').replaceChildren();text9('logistics9','');return}
 $('breakdown9').innerHTML=[[1,rub9(a.income)],[3,rub9(a.cost)],[4,rub9(a.fixed)],[2,rub9(a.profit)],[6,a.payback===null?'—':pretty9(Math.round(a.payback*10)/10)]].map(([i,v])=>'<div class="investLine"><span>'+D.money[i]+'</span><b>'+v+'</b></div>').join('');
 const previous=$('variations9').contains(document.activeElement)?document.activeElement.dataset.sense9:undefined;
 $('variations9').innerHTML=a.series.filter((e,j,r)=>r.findIndex(x=>x.q===e.q)===j).map(z=>`<button data-sense9="${z.q}" aria-pressed="${z.q===v[0]}"><span>${pretty9(z.q)}</span><b class="${z.profit<0?'negative9':''}">${rub9(z.profit)}</b></button>`).join('');
 all('[data-sense9]').forEach(b=>{b.onclick=()=>setQty9(+b.dataset.sense9);if(previous===b.dataset.sense9)b.focus({preventScroll:true})});
 text9('logistics9',n===12?loadSummary14(pretty9(v[0]*10+v[1]*25),rub9(a.profit+(v[7]-v[9]*(v[0]+v[1]))*v[8])):'');
}
function loadSummary14(kg,profit){
 switch(LC.lang){
  case 'zh':return '每车装运'+kg+'公斤。改为逐户配送，预计年 EBITDA 为'+profit+'。';
  case 'hi':return 'एक फेरे में '+kg+' किलो। हर पते पर अलग डिलीवरी करने पर सालाना कमाई का अनुमान '+profit+' है।';
  case 'en':return 'Load per trip is '+kg+' kg. Annual EBITDA with individual deliveries would be '+profit+'.';
  case 'tr':return 'Her seferde '+kg+' kg taşınır. Siparişler ayrı adreslere teslim edilirse yıllık FAVÖK '+profit+' olur.';
  default:return 'Бер рейста '+kg+' кг ашлама илтәбез. '+D.courier+' — '+profit;
 }
}
function paperCard9(n){
 const c=projectData9[n],v=arr9(n),a=calc9(n);
 if(a.issue)return;
 const sheet=$('printSheet9');sheet.replaceChildren();
 function put(tag,msg){let el=document.createElement(tag);el.textContent=msg;sheet.append(el)}
 put('div',D.brand+' · '+D.example);put('h2',c.title);
 const pic=new Image();pic.src=$('view9').src;pic.className='prPic9';sheet.append(pic);
 put('p',D.vis+' · '+c.desc);
 put('h3',D.money[2]+' — '+rub9(a.profit));put('p',D.noteMoney);
 put('div',[[0,a.budget],[1,a.income],[3,a.cost],[4,a.fixed]].map(([j,x])=>D.money[j]+' — '+rub9(x)).join('\n'));
 put('p',v.map((x,j)=>field9(n,j)+' — '+pretty9(x)).join('  ·  '));
 put('h3',D.assess);put('div',c.candidates.map(p=>p[0]+' — '+p[2]).join('\n'));put('p',D.exampleSite);
 put('h3',D.next);put('p',c.first);put('div','telache@tatar.ru   ·   +7 (84360) 2-19-43\n'+D.credit.join('meteorum.io'));
 document.body.classList.add('paperMode9');window.print()
}
page9.addEventListener('close',()=>{
 if(page9.open)return;
 lang9.open=false;
 document.querySelector('.wideNav .action9').prepend(lang9);
 if(/^#(idea|income)-/.test(location.hash)){
 const prev=index9;
 remember9('catalog');
 if(filter9&&projectData9[prev].group!==filter9)chooseCat9(0);
 const b=document.querySelector('[data-project9="'+prev+'"]');
 b?.focus({preventScroll:true});b?.scrollIntoView({block:'nearest'});
}});
$('back9').onclick=()=>page9.close();
page9.addEventListener('click',e=>{if(e.target!==page9)return;let r=page9.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)page9.close()});
function showRegion9(id,scroll=false){
 const rows=D.extras??[],row=rows.find(x=>x[0]===id);
 if(!row)return false;
 const [route,category,pic,caption,title,desc,action,target,ruTitle,ruText,tasks]=row,section=route.startsWith('life-')?'life':'sites';
 const root=$(section+'TT'),image=root.querySelector('img');
 image.alt=caption;image.src='images/'+pic;
 image.classList.toggle('isMap',route==='life-map');
 root.querySelector('figcaption').textContent=caption;
 root.querySelector('h3').textContent=title;
 root.querySelector('p').textContent=desc;
 const go=root.querySelector('.ttGo'),ask=root.querySelector('.ttAsk'),direct=target.startsWith('#');
 go.hidden=!direct;ask.hidden=direct;
 if(direct){go.href=target;go.textContent=action}
 else{
  ask.textContent=action;
  ask.onclick=()=>startBrief9({kind:'parcel-'+route,base:title,ruBase:ruTitle,note:target,ruNote:ruText,tasks:route==="life-home"||route==="site-farm"?[]:tasks})
 }
 root.querySelectorAll('[data-tt-place]').forEach(item=>switch9(item,item.dataset.ttPlace===route));
 if(scroll)root.scrollIntoView({block:'start'});
 return true
}
if(D.extras){
 showRegion9(D.extras.find(x=>x[0].startsWith('life-'))[0]);showRegion9('site-land');
 all('[data-tt-place]').forEach(item=>item.onclick=()=>{
  const id=item.dataset.ttPlace;
  if(showRegion9(id))remember9(id)
 })
}

function routeW9(){
 let s=location.hash.slice(1);
 const id=s.match(/^(idea|income)-([1-9]|1[0-3])$/);
 if(id){showCard9(+id[2]-1,id[1]==='income');return}
 if(page9.open)page9.close();
 if(s==='brief')return;
 if(D.extras){
  if(s==='sites')s='site-land';
  if(showRegion9(s,true))return;
 }
 if(/^place-(park|rose|nav|aug|alan|zyuri)$/.test(s)){spot9(s.slice(6),false);s='atlas'}
 if(/^park-[1-7]$/.test(s)){firm9(+s.slice(5)-1,false);s='oneFirm9'}
 if(/^(map|zone)-[1-5]$/.test(s)){initPark9();pick9(Number(s.slice(-1)));s='park'}
 if(s==='support9')$('support9').open=true;
 if(s==='maidan'||s==='garden'){remember9(s==='maidan'?'idea-12':'idea-5');routeW9();return}
 const ali={sites:'park',team:'support9',contacts:'letter',capital:'catalog'};
 if(s)$(ali[s]||s)?.scrollIntoView({block:'start'})
}
window.addEventListener('hashchange',routeW9);
window.addEventListener('click',e=>{const a=e.target.closest('a');if(a?.hash&&a.hash===location.hash&&a.getAttribute('href').startsWith('#'))routeW9()});
routeW9();


})();
