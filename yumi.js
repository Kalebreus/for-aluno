import {icon} from './icons.js'

const heart = '<svg aria-hidden="true" class="pixel-heart" viewBox="0 0 13 11" shape-rendering="crispEdges"><path fill="#b62a6a" d="M1 1h1V0h3v1h1v1h1V1h1V0h3v1h1v1h1v3h-1v1h-1v1h-1v1H9v1H8v1H7v1H6v-1H5V9H4V8H3V7H2V6H1V5H0V2h1z"/><path fill="#ff5083" d="M1 2h1V1h3v1h1v1h1V2h1V1h3v1h1v3h-2v1H9v1H8v1H7v1H6V8H5V7H4V6H3V5H2V4H1z"/><path fill="#ffbdc7" d="M2 2h2v1H3v1H2z"/></svg>'
import { Companion } from './stage.js'
import { portrait } from './motions.js'
import { names,other } from './rotation.js'

export function tutor(){
 return `<aside class="tutor" data-pose="wave" aria-label="Yumi, sua tutora">
   <button type="button" class="sprite" data-action="fact" title="Toque na Yumi para uma curiosidade" aria-label="Yumi, conte uma curiosidade">
    <span class="shade"></span>
    <span class="actor">
     <svg class="still-art" viewBox="0 0 376 624" aria-hidden="true">
      <g class="cel" transform="translate(-426 0)">
       <image width="1254" height="1254" data-src="assets/yumi-poses.png" />
       <g class="face" transform="translate(392 0)" shape-rendering="crispEdges">
        <g class="eyelids">
         <path fill="#ffc4b8" d="M170 154l15-11 13 3 10 7-2 16-18 6-11-8zM219 145l13-11 24-2-4 21-15 9-14-2z"/>
         <path fill="#f7ab9f" d="M175 156l15-6 13 4-20 3zM225 145l12-6 14 1-10 3z"/>
         <path fill="#31132e" d="M173 158h7v3h9v-2h8v-2h6v3h-4v3h-9v2h-11v-3h-5zm50-9h10v-2h9v-4h7v-3h5v4h-3v4h-5v2h-7v3h-14z"/>
        </g>
        <g class="lips">
          <path fill="#ffc4b8" d="M207 176l26-4 2 16-8 11-16-5z"/>
          <path fill="#741f40" d="M211 180h5v2h6v-2h5v-2h4v3h-3v2h-5v2h-9v-2h-3z"/>
        </g>
       </g>
      </g>
     </svg>
     <svg class="walk-art" viewBox="59 8 290 480" aria-hidden="true"><image width="1536" height="1024" data-src="assets/passos.png"/></svg>
    </span>
    <span class="burst" aria-hidden="true">${heart}${heart}${heart}</span>
   </button>
   <div class="balloon">
    <div class="speaker"><span>Yumi ${heart}</span>
      <button class="sound clock" type="button" data-action="clock" title="Que horas são?" aria-label="Que horas são?">${icon('clock-3',17)}</button>
      <button class="sound voice" type="button" data-action="voice" title="Ouvir a Yumi" aria-label="Ouvir a Yumi">${icon('volume-2',18)}</button>
      <button class="sound freeze" type="button" data-action="pause-yumi" aria-label="Pausar movimentos da Yumi" title="Pausar movimentos da Yumi">${icon('pause',15)}</button>
    </div>
    <button class="phrase" type="button" data-action="fact" title="Próxima curiosidade"><span id="speech"></span><i aria-hidden="true"></i></button>
    <div class="yumi-tools">
     <button type="button" class="wardrobe" data-action="animations" aria-haspopup="dialog">${icon('sparkles',14)} Animações</button>
     <button type="button" class="partner" data-action="swap"></button>
    </div>
   </div>
 </aside>`
}

function time() {
 const d = new Date()
 const hour = d.getHours(), min = d.getMinutes()
 const greeting = hour>=18 || hour<5 ? 'Boa noite' : hour<12?'Bom dia':'Boa tarde'
 const formatted = [hour,min].map(n=>String(n).padStart(2,'0')).join(':')
 const said = hour===0?'meia-noite':hour===12?'meio-dia':hour===1?'uma hora':hour+' horas'
 return {hour,greeting,formatted,said:said+(min?' e '+(min===1?'um minuto':min+' minutos'):'')}
}

let index=-1, facts=[], timer, clockTimer, lastUtterance, onFail, welcome
const line=()=>document.querySelector('#speech')
const speaking=()=>!!document.querySelector('.speaking')
function showTime(){
 if(!line()) return
 const {hour,greeting,formatted}=time()
 line().innerHTML=`${greeting}! ${[0,1,12].includes(hour)?'É':'São'} <b>${formatted}</b>.<br>${welcome}`
}
function animate(ms){
 const box=document.querySelector('.tutor')
 if (!box) return
 box.classList.remove('react')
 void box.offsetWidth
 box.classList.add('react')
 clearTimeout(timer)
 box.classList.add('talking')
 timer=setTimeout(()=>box.classList.remove('talking'),ms)
}
function stop(){
 lastUtterance=null
 if(speaking() && 'speechSynthesis' in window) window.speechSynthesis.cancel()
 clearTimeout(timer)
 document.querySelector('.tutor')?.classList.remove('speaking','talking')
 const btn=document.querySelector('.voice')
 if(btn){
   btn.innerHTML=icon('volume-2',18)
   btn.title='Ouvir a Yumi'
   btn.setAttribute('aria-label',btn.title)
 }
}

let guide
function say(message){
 if(speaking())stop()
 index=-2
 line().textContent=message
}
function describe(tile){
 const link=tile.querySelector('.course-link')
 if(link) say(link.dataset.fact)
 else if(tile.matches('.snippet'))say('Experimente prever o resultado antes de executar o código.')
 else if(tile.matches('.badge'))say(tile.classList.contains('won')?'Essa conquista já é sua!':tile.querySelector('p').textContent)
 else if(tile.matches('.resource')){
   const pick=tile.querySelector('h3').textContent
   say('Que tal explorar “'+pick+'”?')
 }
}
export function dismissTutor(){
 stop()
 clearInterval(clockTimer)
 guide?.leave()
}
export function initTutor(list,progress,notify,context){
 if(!guide||guide.root!==document.querySelector('.tutor'))guide=new Companion(document.querySelector('.tutor'),describe)
 facts=list
 index=-1
 onFail=notify
 welcome=progress===100?'Trilha completa! Que tal revisar?':progress?'Vamos continuar de onde paramos?':'Vamos aprender TypeScript juntos?'
 const {route,done,stars,tab,item}=context
 const greetings={
  trilha:'Veja os módulos em ordem ou escolha um assunto para revisar.',
  biblioteca:'Escolha um site, livro ou vídeo para estudarmos juntos!',
  modulo:`O módulo ${item+1} tem quatro aulas. Vamos estudar?`,
  favoritos:stars?'Aqui estão os materiais que você guardou.':'Marque uma aula ou um livro para guardar nos favoritos.',
  conquistas:done?`Parabéns! Você já concluiu ${done} ${done===1?'aula':'aulas'}.`:'Conclua sua primeira aula para ganhar uma medalha.',
  aula:tab==='comments'?'Anote suas dúvidas aqui e reveja depois.':facts[0]
 }
 if(route==='inicio')showTime()
 else if(route==='aula'&&tab!=='comments'){index=0;line().textContent=facts[0]}
 else say(greetings[route])
 guide.enter(context)
 if(context.look)labelPair(context.look)
 clockTimer=setInterval(()=>{if(index===-1 && !speaking() && !document.hidden) showTime()},5000)
}
export function selectMaterial(type){
 return guide.filterBy(type)
}
function labelPair(look){
 const next=other(look)
 const button=guide.root.querySelector('.partner')
 button.dataset.yumi=next
 button.title=names[next]+' · Trocar agora'
 button.setAttribute('aria-label','Trocar agora com a '+names[next])
 button.innerHTML=portrait(next)+icon('refresh-cw',12)
 guide.root.setAttribute('aria-label',names[look]+', sua mentora')
 guide.actor.setAttribute('aria-label',names[look]+', conte uma curiosidade')
 guide.root.querySelector('.speaker>span').title=names[look]
}
export function switchYumi(look){
 if(!guide?.active)return
 labelPair(look)
 guide.handover(look)
}
export function setMotion(paused){
 document.documentElement.classList.toggle('still',paused)
 guide?.setPaused(paused)
}
export function react(pose,words,anchor){
 if(!guide)return
 say(words)
 guide.respond(pose,anchor)
 animate(1200)
}
export function nextFact(clock=false){
 const resume=speaking()
 stop()
 index=clock?-1:(index<0||index===facts.length-1?0:index+1)
 if(index===-1)showTime()
 else line().textContent=facts[index]
 guide.respond(clock?'wave':'point')
 animate(1350)
 if(resume||clock)speak()
}

export function speak(){
 if(speaking()) {stop();return}
 guide.hold(13000)
 if(index===-1)showTime()
 if(!('speechSynthesis' in window) || !window.SpeechSynthesisUtterance){
   onFail('Este navegador não tem voz disponível. Acompanhe pelo balão.')
   return
 }
 const {formatted,said}=time()
 const txt=line().textContent.replace(formatted+'.',said+'. ').replaceAll('`','')
 const u=new window.SpeechSynthesisUtterance(txt)
 const voices=window.speechSynthesis.getVoices().filter(v=>v.lang.replace('_','-').toLowerCase()==='pt-br')
 u.lang='pt-BR'
 const bestVoice=voices.find(v=>/maria|francisca|luciana|vit[oó]ria|female|fernanda|thalita/i.test(v.name))||voices[0]
 if(bestVoice)u.voice=bestVoice
 u.rate=1.02;u.pitch=1.12
 lastUtterance=u
 u.onend=()=>{if(lastUtterance===u)stop()}
 u.onerror=()=>{if(lastUtterance===u){stop();onFail('Voz indisponível. Confira as vozes em português do dispositivo.')}}
 const btn=document.querySelector('.voice')
 btn.innerHTML=icon('square',15,'solid')
 btn.title='Parar de ouvir'
 btn.setAttribute('aria-label',btn.title)
 document.querySelector('.tutor').classList.add('speaking')
 animate(13000)
 window.speechSynthesis.speak(u)
 setTimeout(()=>{if(lastUtterance===u)stop()},18000)
}
