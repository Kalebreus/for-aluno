import { basic } from './content/basic.js'
import { middle } from './content/middle.js'
import { advanced } from './content/advanced.js'
import { setup } from './content/setup.js'
import { types2 } from './content/types2.js'
import { inference } from './content/inference.js'
import { checking } from './content/checking.js'
import { tuples } from './content/tuples.js'
import { anyType } from './content/any.js'
import { functions, messageCode } from './content/functions.js'
import { unions } from './content/unions.js'
import { aliases, assignmentExample, initialIds, newId } from './content/aliases.js'
import { checkerPanel, mountChecker } from './checker.js'
import { practice } from './content/practice.js'
import { resources } from './content/resources.js'
import { icon } from './icons.js'
import { tutor, initTutor, dismissTutor, nextFact, speak, react, setMotion, switchYumi, selectMaterial } from './yumi.js'

import { startRotation,names } from './rotation.js'
import { activities, thumbnail } from './motions.js'

const $ = (s, el=document) => el.querySelector(s)
const $$ = (s, el=document) => [...el.querySelectorAll(s)]
const main = $('#conteudo')
const dialog = $('#dialog')
main.insertAdjacentHTML('afterend',tutor())
const key = 'for-aluno:typescript:v1'
const modules = [basic[0],setup,basic[1],types2,inference,checking,tuples,anyType,functions,unions,aliases,basic[2],...middle,...advanced,...practice]
const artIds = [0,'setup',1,'types2','inferencia','verificacao','tuplas','any','funcoes','unions','aliases',2,3,4,5,6,7,8,9,10,11]
const lessons = modules.flatMap((m,mi)=>m.lessons.map((l,li)=>({...l, mi, li, id:mi*4+li})))
const levels = ['Básico','Intermediário','Avançado']
const views = [['inicio','house','Início'],['trilha','map','Minha trilha'],['biblioteca','library-big','Biblioteca'],['conquistas','trophy','Conquistas']]
const escape = value => String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]))
const rich = text => escape(text).replace(/`([^`\n]+)`/g,'<code>$1</code>').replace(/\n/g,'<br>')
const clean = text=>text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
const pad = n=>String(n).padStart(2,'0')
const link = (url,content,classes='')=>`<a class="${classes}" href="${escape(url)}" target="_blank" rel="noreferrer noopener">${content}</a>`
const initial = ()=>({name:'Aluno',done:[],saved:[],stars:{},notes:{},days:[],answers:{},drafts:{},last:null,theme:0,quiet:false})
let data=initial(), persisted=true
try {Object.assign(data,JSON.parse(localStorage.getItem(key)||'{}'))} catch {persisted=false}
// Os identificadores das capas acompanham os módulos mesmo quando a ordem muda.
const previousIds=Array.isArray(data.moduleIds)?data.moduleIds:[0,1,2,3,4,5,6,7,8]
if(previousIds.join()!==artIds.join()){
 const remap=index=>artIds.indexOf(previousIds[index])
 const move=id=>id==null?null:remap(Math.floor(id/4))*4+id%4
 data.done=data.done.map(move)
 data.last=move(data.last)
 data.saved=data.saved.map(key=>{
   const id=Number(key.slice(1))
   if(key[0]==='m')return 'm'+remap(id)
   return key[0]==='l'?'l'+move(id):key
 })
 for(const field of ['answers','stars','drafts','notes']){
   data[field]=Object.fromEntries(Object.entries(data[field]).map(([id,value])=>[move(Number(id)),value]))
 }
 data.moduleIds=artIds
 if(persisted)try{localStorage.setItem(key,JSON.stringify(data))}catch{persisted=false}
}
let toastTimer, route, item, tab, filter, search='', rail=0, currentLesson
const save=()=>{
  try {localStorage.setItem(key,JSON.stringify(data));persisted=true}
  catch {persisted=false;notice('O navegador não permitiu salvar os dados.')}
}
function notice(message){
  const el=$('#toast')
  clearTimeout(toastTimer)
  el.textContent=message
  el.classList.add('active')
  toastTimer=setTimeout(()=>el.classList.remove('active'),3300)
}
let countdown
const rotation=startRotation(({current},previous)=>{
 if(!previous)return
 switchYumi(current)
 if(dialog.open&&$('.actions-grid')){
  const focus=dialog.querySelector(':focus')?.dataset
  animationMenu()
  const selector=focus?.move?'[data-move="'+focus.move+'"]':focus?.look?'[data-look="'+focus.look+'"]':'[data-action="close"]'
  dialog.querySelector(selector)?.focus({preventScroll:true})
 }
})
dialog.addEventListener('close',()=>clearInterval(countdown))
const done=id=>data.done.includes(id)
const saved=id=>data.saved.includes(id)
const count=mi=>modules[mi].lessons.filter((l,i)=>done(mi*4+i)).length
const progress=()=>Math.round(data.done.length*100/lessons.length)
const minutes=mi=>modules[mi].lessons.reduce((s,l)=>s+l.minutes,0)
const correct=()=>lessons.filter(l=>data.answers[l.id]===l.quiz.correct).length
const completedModules=()=>modules.filter((m,i)=>count(i)===4).length
function dayKey(d=new Date()){return [d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-')}
function streak(){
  let d=new Date(), n=0
  if(!data.days.includes(dayKey(d)))d.setDate(d.getDate()-1)
  while(data.days.includes(dayKey(d))) {n++;d.setDate(d.getDate()-1)}
  return n
}
function resume(){
  const last=data.last
  if(lessons[last] && !done(last))return last
  const next=lessons.find(l=>!done(l.id))
  return next?.id??0
}
function bar(percent){
  return `<div class="track" role="progressbar" aria-label="Progresso" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}"><span style="width:${percent}%"></span></div>`
}
function brand(){
  return `<a class="logo" href="#inicio" aria-label="For Aluno, página inicial"><img src="assets/cap.svg" width="45" height="36" alt=""><span>For <em>Aluno</em></span></a>`
}
function avatar(){
  return `<img class="student theme${data.theme}" src="assets/student.svg" width="42" height="42" alt="">`
}
function header(){
  const n=streak()
  const active=['aula','modulo'].includes(route)?'trilha':route
  $('#top').innerHTML=`<div class="wrap nav-bar">${brand()}
    <nav aria-label="Menu principal">${views.map(([id,ic,label])=>`<a href="#${id}" ${active===id?'aria-current="page"':''}>${icon(ic)}<span>${label}</span></a>`).join('')}</nav>
    <div class="user-nav"><button data-action="streak" class="streak" title="Sequência de estudos"><img width="22" height="25" src="assets/flame.svg" alt="">${n} ${n===1?'dia':'dias'}</button>
    <div class="profile"><button data-action="profile" class="profile-button" aria-label="Menu de ${escape(data.name)}" aria-expanded="false">${avatar()}${icon('chevron-down',17)}</button>
    <div class="dropdown" hidden>
      <strong>${escape(data.name)}</strong>
      <button data-action="edit">${icon('user-round',18)}Meu perfil</button>
      <a href="#favoritos">${icon('bookmark',18)}Favoritos</a>
      <button data-action="animations" aria-haspopup="dialog">${icon('sparkles',18)}Duas Yumis</button>
      <button data-action="settings">${icon('settings',18)}Preferências</button>
    </div></div></div></div>`
}
function hero(){
  const pct=progress()
  return `<section class="hero" aria-label="Curso de TypeScript">
    <div class="dust" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    <div class="course-info">
      <h1><span class="ts" aria-hidden="true">TS</span>TypeScript</h1>
      <p>Do básico ao avançado em ${modules.length} módulos</p>
      <div class="course-stats"><div><span>${data.done.length} de ${lessons.length} aulas concluídas</span><b>${pct}%</b></div>${bar(pct)}</div>
      <a href="#aula/${resume()+1}" class="button primary">${icon(pct===100?'rotate-ccw':'play',19,pct===100?'':'solid')}${pct===100?'Revisar trilha':data.last!==null||pct?'Continuar estudando':'Começar a estudar'}</a>
    </div>
    <div class="garden" aria-hidden="true"></div>
  </section>`
}
function bookmark(id,labels=['Favoritar','Remover dos favoritos'],cls=''){
  const active=saved(id)
  return `<button class="bookmark ${cls} ${active?'marked':''}" aria-label="${labels[Number(active)]}" aria-pressed="${active}" title="${labels[Number(active)]}" data-action="bookmark" data-id="${id}">${icon('bookmark',19,active?'solid':'')}<span>${active?'Favoritado':'Favoritar'}</span></button>`
}
function art(i){
 const cover=artIds[i]
 const extra=cover>=9
 const x=typeof cover==='string'?0:cover%3*50
 const y=typeof cover==='string'||extra?0:Math.floor(cover/3)*50
 return `<div class="art art-${cover}${extra?' expanded':''}" style="--x:${x}%;--y:${y}%" aria-hidden="true">${extra?'<span></span>':''}</div>`
}
const stat=(name,label)=>`<span class="stat">${icon(name,17)}${label}</span>`
function moduleCard(i){
  const mod=modules[i], pct=count(i)*25
  return `<article class="module-card panel">
    <a href="#modulo/${i+1}" class="course-link" data-fact="${escape(mod.lessons[0].fact)}">
      ${art(i)}
      <div class="card-info">
        <div class="card-top"><span class="eyebrow">Módulo ${pad(i+1)}</span>${pct===100?`<span class="tag complete">${icon('circle-check',15)} Concluído</span>`:`<span class="tag level${levels.indexOf(mod.level)}">${mod.level}</span>`}</div>
        <h3>${mod.title}</h3>
        <div class="meta">${stat('book-open','4 aulas')}<i></i>${stat('clock-3',minutes(i)+' min')}</div>
        <div class="little-progress">${bar(pct)}<b>${pct}%</b></div>
      </div>
    </a>
    ${bookmark('m'+i,['Favoritar módulo '+(i+1),'Remover módulo dos favoritos'])}
  </article>`
}
function home(){
  return hero()+`<section class="home-section" aria-label="Módulos">
    <div class="section-head">
      <h2>Módulos da trilha</h2>
      <div class="rail-actions"><a href="#trilha" class="text-link">Ver todos</a><div class="paging">
      <button class="round" data-action="prev" aria-label="Módulos anteriores" disabled>${icon('chevron-left',20)}</button>
      <button class="round" data-action="next" aria-label="Próximos módulos">${icon('chevron-right',20)}</button>
      </div></div>
    </div>
    <div class="rail">${modules.map((m,i)=>moduleCard(i)).join('')}</div>
  </section>
  <section class="home-section shelf">
    <div class="section-head"><h2>Biblioteca</h2><a href="#biblioteca" class="text-link">Ver biblioteca</a></div>
    <div class="grid">${resources.slice(0,3).map(resourceCard).join('')}</div>
  </section>`
}
function heading(title,sub='',extras=''){
  return `<div class="view-title scenery"><div><h1>${title}</h1>${sub?`<p>${sub}</p>`:''}</div>${extras}<div class="garden" aria-hidden="true"></div></div>`
}
function filters(labels,placeholder){
 return `<div class="filter-bar"><div class="chips">${labels.map(label=>`<button aria-pressed="${filter===label}" data-action="filter" data-value="${label}">${label}</button>`).join('')}</div><label class="search">${icon('search')}<input type="search" id="search" aria-label="${placeholder}" placeholder="${placeholder}" value="${escape(search)}"></label></div>
 <div id="results" class="grid">${results()}</div>`
}
function results(){
 const match=text=>clean(text).includes(clean(search.trim()))
 const list=route==='trilha'?modules.map((m,i)=>(filter==='Todos'||filter===m.level)&&match(m.title+' '+m.description+' '+m.lessons.map(l=>l.title).join(' '))?moduleCard(i):''):
  resources.map((r,i)=>(filter==='Todos'||filter===r.type)&&match(r.title+' '+r.author+' '+r.description)?resourceCard(r,i):'')
 return list.join('')||`<div class="no-data">${icon('search',36)}<h2>Nenhum resultado</h2><p>Experimente outro termo ou filtre por outra categoria.</p><button class="secondary button" data-action="clear">Limpar filtros</button></div>`
}
function trail(){
 return heading('Minha trilha',`TypeScript · ${data.done.length} de ${lessons.length} aulas concluídas`,`<a class="button primary" href="#aula/${resume()+1}">${icon('play',17,'solid')}${progress()===100?'Revisar':data.last!==null?'Continuar':'Começar'}</a>`)+filters(['Todos',...levels],'Buscar módulo ou aula')
}
const resourceTypes={Sites:['globe','Site'],Livros:['book-open','Livro'],YouTube:['youtube','YouTube']}
function resourceCard(r,i){
 const [ic,label]=resourceTypes[r.type]
 return `<article class="panel resource" data-resource="${r.type}">
   <div class="res-top"><span class="tile ${r.type}">${icon(ic,25)}</span><span>${label} · ${r.lang}</span>${bookmark('r'+i,['Favoritar '+escape(r.title),'Remover material dos favoritos'])}</div>
   ${link(r.url,`<h3>${escape(r.title)}${icon('external-link',17)}</h3><p>${escape(r.description)}</p><span>${escape(r.author)}</span>`)}
  </article>`
}
function library(){
 return heading('Biblioteca','Sites, livros e canais para aprofundar seus estudos.')+filters(['Todos',...Object.keys(resourceTypes)],'Buscar material ou autor')
}
function crumb(entries){
 return `<nav class="crumb" aria-label="Navegação da página">${entries.map(([path,label],i)=>i===entries.length-1?`<span>${escape(label)}</span>`:`<a href="#${path}">${escape(label)}</a>${icon('chevron-right',15)}`).join('')}</nav>`
}
function lessonLink(l){
 return `<a class="lesson-link ${done(l.id)?'completed':''} ${item===l.id&&route==='aula'?'current':''}" href="#aula/${l.id+1}">
   <span class="step">${done(l.id)?icon('check',20):pad(l.li+1)}</span><span><strong>${escape(l.title)}</strong><small>${l.minutes} min${done(l.id)?' · Concluída':''}</small></span>${icon('chevron-right',19)}
   </a>`
}
function favorites(){
 const favs=modules.map((m,i)=>saved('m'+i)?moduleCard(i):'').join('')
 const lt=lessons.filter(l=>saved('l'+l.id)).map(lessonLink).join('')
 const rs=resources.map((r,i)=>saved('r'+i)?resourceCard(r,i):'').join('')
 return heading('Favoritos')+(!favs&&!lt&&!rs?`<div class="no-data">${icon('bookmark',38)}<h2>Seus favoritos ficam aqui</h2><p>Use o marcador nos módulos, aulas e materiais para encontrá-los depois.</p><a href="#trilha" class="button secondary">Explorar trilha</a></div>`:
 [ ['Módulos',favs,'grid'], ['Aulas',lt,'panel'], ['Biblioteca',rs,'grid'] ].map(([t,html,cls])=>html?`<section class="home-section"><h2>${t}</h2><div class="${cls}">${html}</div></section>`:'').join(''))
}
function modulePage(){
 const m=modules[item], ids=lessons.filter(l=>l.mi===item), total=count(item)
 return crumb([['trilha','Minha trilha'],['','Módulo '+pad(item+1)]])+`<section class="module-summary panel">${art(item)}
   <div class="module-details"><span class="eyebrow">Módulo ${pad(item+1)} · ${m.level}</span><h1>${m.title}</h1><p>${escape(m.description)}</p>
     <div class="meta">${stat('book-open',total+' de 4 aulas')}${stat('clock-3',minutes(item)+' min')}</div>
     <div class="controls"><a class="button primary" href="#aula/${(ids.find(l=>!done(l.id))||ids[0]).id+1}">${icon('play',16,'solid')}${total===4?'Revisar módulo':total?'Continuar módulo':'Iniciar módulo'}</a>
     ${bookmark('m'+item,undefined,'with-label')}</div>
   </div>
 </section>
 <section class="home-section"><div class="section-head"><h2>Aulas do módulo</h2><span class="text-link">${total*25}%</span></div>
 <div class="panel lesson-list">${ids.map(lessonLink).join('')}</div>
 </section>${item<modules.length-1?`<a href="#modulo/${item+2}" class="nextmod button secondary">Próximo módulo ${icon('chevron-right',18)}</a>`:''}`
}

function achievements(){
 const levelProgress=level=>{
  const group=modules.filter(m=>m.level===level)
  return [group.filter(m=>count(modules.indexOf(m))===4).length,group.length]
 }
 const badges=[
  ['star','Primeiro passo','Conclua uma aula.',data.done.length,1],
  ['book-open','Página virada','Termine um módulo.',completedModules(),1],
  ['lightbulb','De olho nos tipos','Acerte 5 perguntas.',correct(),5],
  ['code-xml','Fundamentos','Conclua os módulos básicos.',...levelProgress('Básico')],
  ['layers-3','Explorador','Conclua os módulos intermediários.',...levelProgress('Intermediário')],
  ['calendar-days','Dedicação','Estude em 7 dias diferentes.',data.days.length,7],
  ['award','Na prática','Conclua o catálogo de livros.',count(modules.indexOf(advanced[2])),4],
  ['clipboard-check','Plano em ação','Conclua o projeto integrador.',count(modules.indexOf(practice[2])),4],
  ['trophy','Mestre em TypeScript','Conclua a trilha inteira.',data.done.length,lessons.length],
  ['gem','Precisão','Acerte todas as perguntas.',correct(),lessons.length],
 ]
 return heading('Conquistas',`${badges.filter(b=>b[3]>=b[4]).length} de ${badges.length} conquistas desbloqueadas`)+
  `<div class="stats panel">${[[data.done.length,'Aulas concluídas'],[completedModules(),'Módulos completos'],[correct(),'Acertos'],[streak(),'Dias em sequência']].map(([n,t])=>`<div><b>${n}</b><span>${t}</span></div>`).join('')}</div>
   <div class="grid">${badges.map(([ic,t,desc,amount,goal])=>`<article class="panel badge ${amount>=goal?'won':''}">
     <div class="tile">${icon(ic,29)}</div><div><h3>${t}</h3><p>${desc}</p>
     <div class="little-progress">${bar(Math.min(100,amount*100/goal))}<b>${Math.min(goal,amount)}/${goal}</b></div></div>
   </article>`).join('')}</div>`
}
function playground(code){
 return 'https://www.typescriptlang.org/pt/play/'+(window.LZString?'#code/'+window.LZString.compressToEncodedURIComponent(code):'')
}
const usesLocalFiles=()=>modules[currentLesson.mi]===advanced[1]&&currentLesson.li===0
function withContext(code,section,isSolution=false){
 const mod=modules[currentLesson.mi]
 if(mod.level==='Básico'||usesLocalFiles()||(isSolution&&mod.level==='Intermediário'))return code
 const cumulative=mod===advanced[2]||mod===practice[2]
 const blocks=lessons.slice(cumulative?item-currentLesson.li:item,item+1).flatMap(l=>
   l.sections.slice(0,l.id===item?section:undefined)
     .filter(s=>s.code && (!s.language||s.language==='TypeScript')).map(s=>s.code))
 return [...blocks,code].join('\n\n')
}
function codeBlock(code,lang='TypeScript',section){
 const syntax=lang==='Terminal'?'bash':lang.toLowerCase()
 const label=syntax==='bash'?'Terminal':lang
 const grammar=window.Prism?.languages[syntax]
 const highlighted=grammar?window.Prism.highlight(code,grammar,syntax):escape(code)
 return `<div class="snippet">
   <div><span>${label}</span>${syntax==='typescript' && !usesLocalFiles()?link(playground(withContext(code,section,section===undefined)),'Playground '+icon('external-link',15)):''}
   <button data-action="copy" title="Copiar código">${icon('copy',16)}Copiar</button></div>
   <pre tabindex="0"><code>${highlighted}</code></pre></div>`
}
// Seis casos fixos. Cada combinação pode ser conferida no Playground.
const labValues=['"concluida"','"concluído"','42']
function comparison(explicit=false,value=0){
 const annotation=explicit?': "pendente" | "concluído"':''
 const source=`let estado${annotation} = "pendente";\nestado = ${labValues[value]};`
 const accepted=value===1||(!explicit&&value===0)
 const explanation=value===2?'O valor 42 é um número. As duas declarações exigem texto.'
  :value===1?'O texto "concluído" atende às duas declarações.'
  :explicit?'A união só aceita "pendente" ou "concluído". A grafia muda o valor.'
  :'O tipo inferido é string. A palavra "concluida" passa na verificação e falha no filtro do aplicativo.'
 return `<pre tabindex="0"><code>${escape(source)}</code></pre>
  <div class="lab-result ${accepted?'accepted':'rejected'}">
    ${icon(accepted?'circle-check':'circle-x',19)}
    <div><strong>${accepted?'O TypeScript aceita':'Erro de tipo'}</strong>${explanation}</div>
  </div>
  ${link(playground(source),'Conferir no Playground '+icon('external-link',15),'text-link')}`
}
function labChoices(id,label,choices){
 return `<div class="lab-choices" role="group" aria-labelledby="label-${id}" id="${id}">
   <b id="label-${id}">${label}</b>${choices.map((choice,i)=>`<button type="button" data-action="compare" data-index="${i}" aria-pressed="${i===0}">${escape(choice)}</button>`).join('')}
 </div>`
}
function typeLab(){
 return `<div class="type-lab" data-lab="inference" aria-labelledby="lab-heading" role="group">
  <h3 id="lab-heading">${icon('square-terminal',22)}Compare as declarações</h3>
  <p>Troque a declaração ou o valor e observe o que o compilador aceita.</p>
  ${labChoices('declaration','Tipo',['Inferido','Explícito'])}
  ${labChoices('assignment','Valor',labValues)}
  <div class="lab-output" aria-live="polite" aria-atomic="true">${comparison()}</div>
 </div>`
}
const comparisons={
 inference:(mode,index)=>comparison(mode===1,index),
 any:anyComparison,
 calls:callComparison,
 unions:unionComparison,
 aliases:aliasComparison
}
function changeComparison(button){
 const group=button.closest('.lab-choices')
 for(const option of group.querySelectorAll('button'))option.setAttribute('aria-pressed',String(option===button))
 const lab=group.closest('.type-lab')
 const [mode,value]=$$('.lab-choices [aria-pressed="true"]',lab).map(option=>Number(option.dataset.index))
 $('.lab-output',lab).innerHTML=comparisons[lab.dataset.lab](mode,value)
}
const badgeInputs=[42,'Beto',null]
function anyComparison(mode=0,index=0){
 const input=badgeInputs[index], isText=typeof input==='string', guarded=mode===2
 const guard=guarded?'  if (typeof entrada !== "string") return "VISITANTE";\n':''
 const code=`function cracha(entrada: ${mode===0?'any':'unknown'}) {
${guard}  return entrada.toUpperCase();
}
console.log(cracha(${JSON.stringify(input)}));`
 const analysis=[
  'O tipo any permite chamar o método sem conferir a entrada.',
  'O parâmetro pode receber qualquer valor. Mesmo se você passar "Beto", o compilador exige que a função confira o tipo antes de chamar o método.',
  'Depois do teste com typeof, só textos chegam ao método.'
 ]
 const output=isText?input.toUpperCase():'VISITANTE'
 const safe=isText||guarded
 const runtime=isText?'O método transforma o nome em letras maiúsculas.'
   :guarded?'A função devolve o texto padrão antes de chamar o método.'
   :input===null?'Não é possível ler uma propriedade de null.':'O número 42 não tem o método toUpperCase.'
 const result=(ok,title,detail)=>`<div class="lab-result ${ok?'accepted':'rejected'}">
   ${icon(ok?'circle-check':'circle-x',19)}<div><strong>${escape(title)}</strong>${escape(detail)}</div>
 </div>`
 return `<pre tabindex="0"><code>${escape(code)}</code></pre>
  ${result(mode!==1,'TypeScript · '+(mode===1?'Erro TS18046':'Sem erro de tipo'),analysis[mode])}
  ${result(safe,'JavaScript · '+(safe?'Saída "'+output+'"':'TypeError'),runtime)}
  ${link(playground(code),'Conferir no Playground '+icon('external-link',15),'text-link')}`
}
function anyLab(){
 return `<div class="type-lab any-lab" data-lab="any" role="group" aria-labelledby="badge-heading">
   <h3 id="badge-heading">${icon('square-terminal',22)}O que sai no crachá?</h3>
   <p>Escolha o tipo e a entrada. Compare a análise do TypeScript com o que aconteceria se o JavaScript rodasse, mesmo com um erro de tipo.</p>
   ${labChoices('badge-type','Tipo',['any','unknown','unknown + typeof'])}
   ${labChoices('badge-input','Entrada',badgeInputs.map(input=>JSON.stringify(input)))}
   <div class="lab-output" aria-live="polite" aria-atomic="true">${anyComparison()}</div>
 </div>`
}
const callNames=['Beto','Ana',42]
const callStates=[false,true,'false',undefined]
function callComparison(nameIndex=0,stateIndex=0){
 const name=callNames[nameIndex], state=callStates[stateIndex]
 const args=(state===undefined?[name]:[name,state]).map(value=>JSON.stringify(value))
 const call='recado('+args.join(', ')+')'
 const code=messageCode+'\n\nconsole.log('+call+');'
 let error,detail,invalid
 if(state===undefined){
  error='TS2554 · Falta um argumento'
  detail='A função exige dois argumentos. Informe também se a aula foi concluída.'
 }else if(typeof name!=='string'){
  invalid=0
  error='TS2345 · Confira o primeiro argumento'
  detail='O parâmetro nome espera texto. Escolha o nome do aluno em vez do número 42.'
 }else if(typeof state!=='boolean'){
  invalid=1
  error='TS2345 · Confira o segundo argumento'
  detail='O valor "false" é texto. Para indicar uma aula pendente, use false sem aspas.'
 }else{
  detail=(state?'Parabéns, ':'Continue, ')+name+'!'
 }
 const highlighted=args.map((arg,i)=>i===invalid?`<mark>${escape(arg)}</mark>`:escape(arg)).join(', ')
 return `<pre tabindex="0"><code>recado(${highlighted})</code></pre>
   <div class="lab-result ${error?'rejected':'accepted'}">
     ${icon(error?'circle-x':'circle-check',19)}
     <div><strong>${error||'Retorno · string'}</strong>${escape(detail)}</div>
   </div>
   ${link(playground(code),'Conferir no Playground '+icon('external-link',15),'text-link')}`
}
function callLab(){
 return `<div class="type-lab call-lab" data-lab="calls" role="group" aria-labelledby="call-heading">
   <h3 id="call-heading">${icon('square-terminal',22)}Que recado a Yumi vai enviar?</h3>
   ${labChoices('call-name','nome: string',callNames.map(name=>JSON.stringify(name)))}
   ${labChoices('call-state','concluiu: boolean',callStates.map(state=>state===undefined?'Omitir':JSON.stringify(state)))}
   <div class="lab-output" aria-live="polite" aria-atomic="true">${callComparison()}</div>
 </div>`
}
const quickOptions=['15','25','"livre"']
const unionTypes=[['number','string'],['number','"livre"'],quickOptions]
const unionValues=[10,15,25,0,'25','livre',true]
function unionComparison(typeIndex=0,valueIndex=0){
 const types=unionTypes[typeIndex],value=unionValues[valueIndex]
 const literal=JSON.stringify(value)
 const match=types.find(t=>t===typeof value||t===literal)
 const onMenu=quickOptions.includes(literal)
 const code=`type Opcao = ${types.join(' | ')};\nconst escolha: Opcao = ${literal};`
 const typeInfo=!match?`O valor ${literal} não corresponde a nenhuma das alternativas.`
   :match===literal?`A união inclui o literal ${literal}.`
   :`O valor ${literal} tem o tipo ${match}, uma das alternativas da união.`
 const menuInfo=onMenu?(value==='livre'?'Sessão sem alarme.':`Sessão de ${value} minutos.`)
   :value==='25'?'O botão usa o número 25. Com aspas, o valor é texto.'
   :'O menu só oferece 15, 25 e "livre".'
 return `<pre tabindex="0"><code>${escape(code)}</code></pre>
   <div class="lab-result ${match?'accepted':'rejected'}">
    ${icon(match?'circle-check':'circle-x',19)}
    <div><strong>TypeScript · ${match?'Valor aceito':'Erro TS2322'}</strong>${escape(typeInfo)}</div>
   </div>
   <div class="lab-result ${onMenu?'accepted':'unavailable'}">
    ${icon('clock-3',19)}
    <div><strong>Menu rápido · ${onMenu?'Opção disponível':'Indisponível'}</strong>${escape(menuInfo)}</div>
   </div>
   ${link(playground(code),'Conferir no Playground '+icon('external-link',15),'text-link')}`
}
function unionLab(){
 return `<div class="type-lab union-lab" data-lab="unions" role="group" aria-labelledby="union-heading">
   <h3 id="union-heading">${icon('clock-3',22)}Qual união representa o menu?</h3>
   ${labChoices('union-type','Tipo',unionTypes.map(types=>types.join(' | ')))}
   ${labChoices('union-value','Valor',unionValues.map(value=>JSON.stringify(value)))}
   <div class="lab-output" aria-live="polite" aria-atomic="true">${unionComparison()}</div>
 </div>`
}
const aliasTargets=['idCustomer','idProduct']
const aliasValues=[newId,101,'00198',true]
function aliasComparison(targetIndex=0,valueIndex=0){
 const target=aliasTargets[targetIndex],value=aliasValues[valueIndex]
 const accepted=typeof value==='string'||typeof value==='number'
 const detail=accepted?'As duas variáveis usam o mesmo tipo. A atribuição altera apenas '+target+'.'
   :'O tipo id aceita números e textos. O valor true é booleano. A prévia mostra o que ocorreria se o JavaScript fosse executado.'
 const records=initialIds.map((before,i)=>{
   const selected=i===targetIndex
   const after=selected?value:before
   return `<div class="alias-record${selected?' selected':''}">
     <div><strong>${i===0?'Cliente':'Produto'}</strong><span>${selected?'Alterado':'Sem mudança'}</span></div>
     <dl><dt>Antes</dt><dd>${escape(JSON.stringify(before))}</dd>
         <dt>Depois</dt><dd>${escape(JSON.stringify(after))}</dd></dl>
   </div>`
 }).join('')
 return `<pre tabindex="0"><code>${target} = ${escape(JSON.stringify(value))};</code></pre>
   <div class="lab-result ${accepted?'accepted':'rejected'}">
    ${icon(accepted?'circle-check':'circle-x',19)}
    <div><strong>TypeScript · ${accepted?'Atribuição aceita':'Erro TS2322'}</strong>${escape(detail)}</div>
   </div>
   <div class="alias-records" role="group" aria-label="Prévia em JavaScript">${records}</div>
   ${link(playground(assignmentExample(target,value)),'Conferir no Playground '+icon('external-link',15),'text-link')}`
}
function aliasLab(){
 return `<div class="type-lab alias-lab" data-lab="aliases" role="group" aria-labelledby="alias-heading">
   <h3 id="alias-heading">${icon('square-terminal',22)}Cliente ou produto?</h3>
   <p>Altere a última atribuição do exemplo. Cada teste começa com os mesmos dois códigos.</p>
   ${labChoices('alias-target','Variável',aliasTargets)}
   ${labChoices('alias-value','Valor',aliasValues.map(value=>JSON.stringify(value)))}
   <div class="lab-output" aria-live="polite" aria-atomic="true">${aliasComparison()}</div>
 </div>`
}
function tupleComparison({swapped=false,short=false}={}){
 const values=swapped?[25,'Beto']:['Beto',25]
 if(!short)values.push(true)
 const types=['string','number','boolean']
 const literal='['+values.map(value=>JSON.stringify(value)).join(', ')+']'
 const code=`const lista: (string | number | boolean)[] = ${literal};\nconst sessao: [string, number, boolean] = ${literal};`
 const positions=types.map((type,i)=>{
   const missing=i>=values.length
   const matches=typeof values[i]===type
   return `<li class="${matches?'fits':'mismatch'}">
     <span>Índice ${i}</span>
     <strong>${missing?'Ausente':escape(JSON.stringify(values[i]))}</strong>
     <small>${icon(matches?'check':'x',15)}${type}</small>
   </li>`
 }).join('')
 const errors=[]
 if(swapped)errors.push('O índice 0 pede texto e o índice 1 pede um número.')
 if(short)errors.push('Falta o booleano no índice 2.')
 const result=(name,explanation,ok)=>`<div class="lab-result ${ok?'accepted':'rejected'}">
   ${icon(ok?'circle-check':'circle-x',18)}
   <div><strong>${name} · ${ok?'Sem erro':'Erro de tipo'}</strong>${explanation}</div>
 </div>`
 return `<ol class="tuple-slots" start="0" aria-label="Valores e tipos esperados pela tupla">${positions}</ol>
  ${result('Array','Todos os valores pertencem aos tipos permitidos, em qualquer ordem.',true)}
  ${result('Tupla',errors.length?errors.join(' '):'Os três valores estão nas posições esperadas.',!errors.length)}
  ${link(playground(code),'Comparar no Playground '+icon('external-link',15),'text-link')}`
}
function tupleLab(){
 return `<div class="type-lab tuple-lab" role="group" aria-labelledby="tuple-heading">
   <h3 id="tuple-heading">${icon('layers-3',22)}Array ou tupla?</h3>
   <p>Troque os valores ou remova o último item. Compare o que cada tipo aceita para a mesma lista.</p>
   <div class="lab-choices">
    <button type="button" data-action="tuple-swap" aria-pressed="false">Inverter nome e minutos</button>
    <button type="button" data-action="tuple-remove">Remover último item</button>
   </div>
   <div class="lab-output" aria-live="polite" aria-atomic="true">${tupleComparison()}</div>
 </div>`
}
function changeTuple(button){
 const lab=button.closest('.tuple-lab')
 const flip=$('[data-action="tuple-swap"]',lab)
 const remove=$('[data-action="tuple-remove"]',lab)
 if(button===flip)flip.setAttribute('aria-pressed',String(flip.getAttribute('aria-pressed')!=='true'))
 if(button===remove)remove.dataset.short=String(remove.dataset.short!=='true')
 const short=remove.dataset.short==='true'
 remove.textContent=short?'Repor último item':'Remover último item'
 $('.lab-output',lab).innerHTML=tupleComparison({swapped:flip.getAttribute('aria-pressed')==='true',short})
}
function quizBlock(){
 const q=currentLesson.quiz, picked=data.answers[item]
 const pass=picked===q.correct
 return `<h2>Teste seus conhecimentos</h2>
  <p>${rich(q.question)}</p>
  ${q.options.map((o,i)=>`<button data-action="answer" data-option="${i}" class="option ${picked===i?(pass?'right':'wrong'):''}" aria-pressed="${picked===i}"><b>${'ABC'[i]}</b><span>${rich(o)}</span>${picked===i?icon(pass?'check':'x'):''}</button>`).join('')}
  ${picked!==undefined?`<div role="status" class="feedback ${pass?'right':'wrong'}"><b>${pass?'Resposta certa!':'Tente novamente.'}</b> ${rich(q.why)}</div>`:''}`
}
function completion(full=false){
 const complete=done(item)
 if(full&&!complete&&item<lessons.length-1)return `<button type="button" class="button primary" data-action="advance">${icon('check',18)}Concluir e avançar</button>`
 return `<button class="finish button ${complete?'checked':full?'primary':'secondary'}" data-action="finish" aria-pressed="${complete}" title="${complete?'Desmarcar conclusão':'Marcar aula como concluída'}">${icon(complete?'circle-check':'check',18)}${complete?'Concluído':full?'Concluir aula':'Marcar como concluído'}</button>`
}
function lessonBody(){
 const l=currentLesson
 const draft=data.drafts[item]??l.starter??''
 return `<div class="explanation">
   <p class="intro">${rich(l.intro)}</p>
   ${l.sections.map((s,idx)=>`<section>
     <h2>${rich(s.heading)}</h2><p>${rich(s.body)}</p>
     ${s.code?codeBlock(s.code,s.language,idx):''}
     ${s.explain?`<p>${rich(s.explain)}</p>`:''}
     ${s.compareTypes?typeLab():''}
     ${s.compareTuple?tupleLab():''}
     ${s.compareAny?anyLab():''}
     ${s.compareCalls?callLab():''}
     ${s.compareUnions?unionLab():''}
     ${s.compareAliases?aliasLab():''}
   </section>`).join('')}
   <section class="practice">
     <h2>Agora é sua vez</h2>
     <p>${rich(l.exercise)}</p>
     <label for="draft">Seu código</label>
     <textarea id="draft" spellcheck="false" autocapitalize="off" rows="${l.starter?Math.max(5,l.starter.split('\n').length):5}" placeholder="// Escreva sua solução em TypeScript">${escape(draft)}</textarea>
     ${l.starter?checkerPanel():''}
     <div class="practice-tools"><small id="draft-status">${data.drafts[item]?'Rascunho salvo neste navegador.':''}</small>${usesLocalFiles()?'Use os dois arquivos locais desta aula.':link(playground(withContext(draft,undefined,true)),'Testar no Playground '+icon('external-link',16),'text-link try-code')}</div>
     <details><summary>Ver uma solução</summary>${codeBlock(l.solution)}</details>
   </section>
   <section id="quiz">${quizBlock()}</section>
   <section><h2>Links e códigos da aula</h2>
     ${l.links.map(r=>link(r.url,icon('external-link',17)+escape(r.title),'reference')).join('')}
   </section>
  </div>
  <div class="end-controls">${completion(true)}${item+1<lessons.length?`<a class="button secondary" href="#aula/${item+2}">${done(item)?'Próxima aula':'Avançar sem concluir'} ${icon('chevron-right',18)}</a>`:`<a class="button secondary" href="#conquistas">Ver conquistas</a>`}</div>`
}
function discussion(){
 return `<div class="discussion">
   <h2>Comentários</h2>
   <p>Registre suas dúvidas e descobertas. Os comentários ficam privados neste navegador.</p>
   <form id="note-form">
    <textarea aria-label="Seu comentário" name="note" rows="4" required maxlength="2400" placeholder="Adicionar um comentário…"></textarea>
    <button class="button primary">${icon('message-circle',18)}Comentar</button>
   </form>
   ${(data.notes[item]||[]).map((n,i)=>`<article>${avatar()}<div><b>${escape(data.name)}</b><small>${new Date(n.time).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'})}</small><p>${escape(n.text)}</p></div><button class="round" data-action="delete-note" data-index="${i}" aria-label="Excluir comentário">${icon('trash-2',16)}</button></article>`).join('')}
 </div>`
}
function lessonPage(){
 currentLesson=lessons[item]
 const l=currentLesson,m=modules[l.mi]
 data.last=item
 save()
 const numNotes=(data.notes[item]||[]).length
 return crumb([['trilha','Minha trilha'],['modulo/'+(l.mi+1),'Módulo '+pad(l.mi+1)],['','Aula '+pad(l.li+1)]])+`<div class="learning">
   <article class="panel reading">
     <div class="eyebrow">Aula ${pad(l.li+1)} · ${l.minutes} min</div>
     <h1>${escape(l.title)}</h1>
     <div class="controls lesson-tools">${completion()}${bookmark('l'+item,undefined,'with-label')}
       <button data-action="rate" class="secondary button">${icon('star',18,data.stars[item]?'rating solid':'')}${data.stars[item]?data.stars[item]+'/5':'Avaliar'}</button>
     </div>
     <div class="tabs"><button data-action="tab" data-tab="info" aria-pressed="${tab==='info'}">Informações</button><button data-action="tab" data-tab="comments" aria-pressed="${tab==='comments'}">Comentários${numNotes?' ('+numNotes+')':''}</button></div>
     <div id="tab">${tab==='info'?lessonBody():discussion()}</div>
   </article>
   <aside>
    <div class="panel lesson-nav">
      <a class="aside-title" href="#modulo/${l.mi+1}"><span class="eyebrow">Módulo ${pad(l.mi+1)}</span><strong>${m.title}</strong>${bar(count(l.mi)*25)}</a>
      ${lessons.filter(p=>p.mi===l.mi).map(lessonLink).join('')}
    </div>
    <div class="helper garden" aria-hidden="true"></div>
   </aside>
  </div>`
}
function updateRail(){
 const el=$('.rail')
 if(!el)return
 const unit=el.children[1].offsetLeft-el.children[0].offsetLeft
 if(!unit)return
 rail=Math.round(el.scrollLeft/unit)
 $('[data-action="prev"]').disabled=el.scrollLeft<3
 $('[data-action="next"]').disabled=el.scrollLeft+el.clientWidth>=el.scrollWidth-3
}
function scrollRail(n,behavior='smooth'){
 const el=$('.rail')
 if(!el)return
 const unit=el.children[1].offsetLeft-el.children[0].offsetLeft
 if(unit) el.scrollTo({left:n*unit,behavior:data.quiet?'instant':behavior})
}
const pages={inicio:home,trilha:trail,biblioteca:library,conquistas:achievements,modulo:modulePage,aula:lessonPage,favoritos:favorites}
function render(top=true){
 if(dialog.open)dialog.close()
 dismissTutor()
 const [slug,n]=location.hash.slice(1).split('/')
 if(top){
   item=Number(n)-1
   route=Object.hasOwn(pages,slug)?slug:'inicio'
   if((route==='modulo'&&!modules[item])||(route==='aula'&&!lessons[item]))route='trilha'
   filter='Todos';search='';tab='info'
   if(route==='inicio')rail=Math.floor(resume()/4)
 }
 document.documentElement.classList.toggle('still',data.quiet)
 header()
 main.className='wrap '+route
 main.innerHTML=pages[route]()
 mountChecker()
 const title=$('h1',main)?.textContent||'Favoritos'
 document.title=(route==='inicio'?'TypeScript':title)+' · For Aluno'
 if(route==='inicio'){
  const el=$('.rail')
  el.addEventListener('scroll',updateRail,{passive:true})
  scrollRail(rail,'instant');updateRail()
 }
 const start=route==='aula'?item:route==='modulo'?item*4:resume()
 const facts=lessons.slice(start).concat(lessons.slice(0,start)).map(l=>l.fact)
 if(top){window.scrollTo(0,0);main.focus({preventScroll:true})}
 initTutor(facts,progress(),notice,{route,item,paused:data.quiet,done:data.done.length,stars:data.saved.length,tab,top,filter,look:rotation.active})
}
function modal(title,content){
 dialog.innerHTML=`<div class="modal-head"><h2 id="dialog-title">${title}</h2><button data-action="close" class="round" aria-label="Fechar">${icon('x',20)}</button></div>${content}`
 if(!dialog.open)dialog.showModal()
}
function toggleProfile(force){
 const menu=$('.dropdown')
 const open=force??menu.hidden
 menu.hidden=!open
 $('.profile-button').setAttribute('aria-expanded',String(open))
}
function rate(){
 modal('Avaliar aula',`<p>Como foi estudar “${escape(currentLesson.title)}”?</p><div class="ratings">${[1,2,3,4,5].map(n=>`<button aria-label="${n} ${n===1?'estrela':'estrelas'}" data-action="score" data-score="${n}">${icon('star',32,n<=data.stars[item]?'solid rating':'')}</button>`).join('')}</div>`)
}
function openProfile(){
 modal('Meu perfil',`<form id="user-form">
   <label for="name">Seu nome</label><input id="name" name="name" type="text" maxlength="30" required value="${escape(data.name)}">
   <fieldset><legend>Cor do avatar</legend>${['Violeta','Azul','Rosa','Verde'].map((color,i)=>`<label><input name="theme" type="radio" aria-label="${color}" value="${i}" ${data.theme===i?'checked':''}><img alt="" src="assets/student.svg" class="student theme${i}"></label>`).join('')}</fieldset>
   <button class="button primary">Salvar perfil</button>
 </form>`)
}
function animationMenu(){
 const looks=['bunny','classic']
 clearInterval(countdown)
 modal('Duas Yumis',`
  <p>As mentoras trocam de lugar a cada 30 minutos. <br>Próxima troca em <b id="remaining" role="timer">${rotation.remaining()}</b>.</p>
  <div class="outfits" role="group" aria-label="Escolher mentora">
   ${looks.map(key=>`<button type="button" aria-pressed="${rotation.active===key}" data-action="look" data-look="${key}">${thumbnail(key)}<span>${names[key]}<small>${rotation.active===key?'Com você':'Trocar agora'}</small></span></button>`).join('')}
  </div>
  <h3 id="actions-heading">Animações da ${names[rotation.active]}</h3>
  <div class="actions-grid" role="group" aria-labelledby="actions-heading">
   ${Object.entries(activities).map(([key,[label]])=>`<button type="button" data-action="perform" data-move="${key}">${thumbnail(rotation.active,key)}<span>${label}</span></button>`).join('')}
  </div>
  ${data.quiet||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'<p class="motion-note">Movimentos pausados. Você pode escolher uma pose estática.</p>':''}
 `)
 countdown=setInterval(()=>{
  const label=$('#remaining')
  if(!dialog.open||!label)clearInterval(countdown)
  else label.textContent=rotation.remaining()
 },1000)
}
function openSettings(){
 modal('Preferências',`<label class="motion"><input type="checkbox" id="quiet" ${data.quiet?'checked':''}> Pausar a caminhada e as animações da Yumi</label>
  <p>Seu progresso, favoritos, comentários e rascunhos ficam armazenados neste navegador.</p>
  <button class="button secondary" data-action="ask-reset">Reiniciar progresso</button>`)
}
function updateResults(){
 $$('.chips button').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.value===filter)))
 $('#results').innerHTML=results()
}
function finish(advance=false){
 if(advance&&done(item))return
 const completing=!done(item)
 if(completing){
   data.done.push(item)
   if(!data.days.includes(dayKey()))data.days.push(dayKey())
 }else data.done=data.done.filter(id=>id!==item)
 save()
 if(advance){
   location.hash='aula/'+(item+2)
   notice(count(currentLesson.mi)===4?'Módulo completo! Vamos ao próximo.':'Aula concluída! Progresso salvo.')
   return
 }
 render(false)
 if(completing)react(count(currentLesson.mi)===4?'stars':'cheer',progress()===100?'Trilha completa! Você foi até o fim!':count(currentLesson.mi)===4?'Módulo completo! Parabéns por terminar as quatro aulas.':'Boa! Você concluiu mais uma aula.')
 if(completing)notice(progress()===100?'Parabéns! Você concluiu a trilha de TypeScript.':count(currentLesson.mi)===4?'Módulo completo! Veja suas conquistas.':'Aula concluída! Seu progresso foi atualizado.')
 else notice('Aula marcada como pendente.')
}
function mark(btn){
 const {id}=btn.dataset
 data.saved=saved(id)?data.saved.filter(a=>a!==id):[...data.saved,id]
 save()
 if(route==='favoritos')render(false)
 else{
  const label=saved(id)?'Remover dos favoritos':'Favoritar'
  btn.classList.toggle('marked',saved(id))
  btn.title=label
  btn.setAttribute('aria-label',label)
  btn.setAttribute('aria-pressed',String(saved(id)))
  btn.innerHTML=icon('bookmark',19,saved(id)?'solid':'')+'<span>'+(saved(id)?'Favoritado':'Favoritar')+'</span>'
 }
 if(saved(id))react('wave',id[0]==='r'?'Guardei essa indicação nos seus favoritos.':'Agora dá para revisar pelos Favoritos.',btn.closest('.module-card,.resource'))
 notice(saved(id)?'Salvo em Favoritos.':'Removido dos favoritos.')
}
async function copyCode(btn){
 const code=$('code',btn.closest('.snippet'))
 try {await navigator.clipboard.writeText(code.textContent);notice('Código copiado.')}
 catch {
   const selection=window.getSelection()
   selection.selectAllChildren(code)
   let ok=false
   try {ok=document.execCommand('copy')} catch{}
   notice(ok?'Código copiado.':'Código selecionado. Use a opção Copiar.')
 }
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-action]'),a=e.target.closest('a')
 if(a?.classList.contains('skip')){e.preventDefault();main.focus();return}
 if(!e.target.closest('.profile-button'))toggleProfile(false)
 if(a?.hash && a.getAttribute('href')===location.hash){e.preventDefault();render();return}
 if(!btn)return
 const d=btn.dataset
 switch(d.action){
   case 'prev':scrollRail(rail-1);break
   case 'next':scrollRail(rail+1);break
   case 'profile':toggleProfile();break
   case 'bookmark':mark(btn);break
   case 'edit':openProfile();break
   case 'settings':openSettings();break
   case 'animations':animationMenu();break
   case 'look':
     dialog.close()
     if(rotation.active===d.look)break
     // A escolha manual antecipa o próximo turno.
   case 'swap':
     rotation.swap()
     notice(names[rotation.active]+' assumiu pelos próximos 30 minutos.')
     break
   case 'perform':
     dialog.close()
     react(d.move,activities[d.move][1])
     break
   case 'ask-reset':
     modal('Reiniciar progresso?',`<p>As aulas ficarão pendentes. A sequência, as respostas e as conquistas serão apagadas. Seus favoritos, comentários, avaliações e rascunhos serão mantidos.</p><div class="controls"><button data-action="close" class="button secondary">Cancelar</button><button data-action="reset" class="button primary">Reiniciar</button></div>`)
     break
   case 'reset':
     Object.assign(data,{done:[],days:[],answers:{},last:null})
     save()
     dialog.close()
     if(route!=='inicio')location.hash='inicio'
     else render()
     notice('Progresso reiniciado.')
     break
   case 'streak':{
     const n=streak()
     modal('Sequência de estudos',`<div class="streak-detail"><img src="assets/flame.svg" width="48" alt="">${n} ${n===1?'dia':'dias'}</div><p>${data.days.includes(dayKey())?'Você já estudou hoje! Volte amanhã para continuar.':'Conclua uma aula hoje para '+(n?'manter':'iniciar')+' sua sequência.'}</p><a class="button primary" href="#conquistas">Ver conquistas</a>`)
     break
   }
   case 'close':dialog.close();break
   case 'filter':filter=d.value;updateResults();react(route==='biblioteca'?selectMaterial(filter):'point',({Livros:'Que tal um capítulo por dia?',Sites:'O Playground deixa você testar os exemplos na hora.',YouTube:'Pause o vídeo e escreva o código comigo!',Básico:'Comece por variáveis e tipos.',Intermediário:'Vamos explorar classes e genéricos?',Avançado:'No projeto integrador, você vai construir um plano de estudos.'})[filter]||'Vamos escolher o próximo assunto?');break
   case 'clear':filter='Todos';search='';$('#search').value='';updateResults();if(route==='biblioteca')selectMaterial(filter);break
   case 'pause-yumi':
     data.quiet=!data.quiet
     setMotion(data.quiet)
     save()
     notice(data.quiet?'Movimentos da Yumi pausados.':'A Yumi voltou a passear.')
     break
   case 'fact':nextFact();break
   case 'clock':nextFact(true);break
   case 'voice':speak();break
   case 'rate':rate();break
   case 'score':data.stars[item]=+d.score;save();render(false);notice('Avaliação salva.');break
   case 'copy':copyCode(btn);react('point','Experimente mudar um valor e prever o resultado.');break
   case 'compare':changeComparison(btn);break
   case 'tuple-swap':
   case 'tuple-remove':changeTuple(btn);break
   case 'advance':finish(true);break
   case 'finish':finish();break
   case 'tab':tab=d.tab;render(false);break
   case 'delete-note':
    modal('Excluir comentário?',`<p>Essa ação é permanente.</p><div class="controls"><button class="button secondary" data-action="close">Cancelar</button><button class="button primary" data-action="remove" data-index="${d.index}">Excluir</button></div>`);break
   case 'remove':data.notes[item].splice(+d.index,1);save();render(false);notice('Comentário excluído.');break
   case 'answer':
     data.answers[item]=+d.option
     save()
     $('#quiz').innerHTML=quizBlock()
     if(+d.option===currentLesson.quiz.correct)react('cheer','Resposta certa! Você mandou bem.')
     else react('read','Vamos tentar de novo? Leia a explicação antes de escolher.')
     $('#quiz [aria-pressed="true"]').focus({preventScroll:true})
     break
 }
})
document.addEventListener('input',e=>{
 const el=e.target
 if(el.id==='search'){search=el.value;updateResults()}
 if(el.id==='draft'){
   data.drafts[item]=el.value
   save()
   $('#draft-status').textContent=persisted&&el.value?'Rascunho salvo neste navegador.':''
   if($('.try-code'))$('.try-code').href=playground(withContext(el.value,undefined,true))
 }
 if(el.id==='quiet'){
   data.quiet=el.checked
   setMotion(data.quiet);save()
 }
})
document.addEventListener('submit',e=>{
 e.preventDefault()
 const form=e.target,values=new FormData(form)
 if(form.id==='user-form'){
   data.name=values.get('name').trim()||'Aluno'
   data.theme=+values.get('theme')
   save();render(false);notice('Perfil atualizado.')
 } else if(form.id==='note-form'){
   const text=values.get('note').trim()
   if(!text){notice('Escreva o comentário antes de salvar.');return}
   data.notes[item]??=[]
   data.notes[item].unshift({text,time:Date.now()})
   save();render(false);notice('Comentário salvo.')
 }
})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleProfile(false)})
window.addEventListener('hashchange',()=>render())
window.addEventListener('resize',updateRail)
window.addEventListener('pagehide',dismissTutor)
window.addEventListener('pageshow',e=>{if(e.persisted)render(false)})
render()
if(!persisted)notice('Seu navegador desativou o armazenamento local.')
