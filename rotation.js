export const shiftLength=30*60*1000
export const names={bunny:'Yumi Coelha',classic:'Yumi Clássica'}
export const other=key=>key==='bunny'?'classic':'bunny'
const storageKey='for-aluno:yumis:v1'

// O primeiro acesso inicia o revezamento. Abas em segundo plano podem perder
// vários turnos, então calculamos a dupla a partir da data de início.
export function shiftAt(start,time=Date.now()){
 const elapsed=Math.max(0,time-start.at)
 const index=Math.floor(elapsed/shiftLength)
 const current=index%2?other(start.first):start.first
 return {current,next:other(current),until:start.at+(index+1)*shiftLength}
}
export function startRotation(onChange){
 let start,shift,timer
 function record(first){
  start={first,at:Date.now()}
  try{localStorage.setItem(storageKey,JSON.stringify(start))}catch{}
 }
 function sync(){
  clearTimeout(timer)
  const before=shift
  shift=shiftAt(start)
  timer=setTimeout(sync,Math.max(1,shift.until-Date.now()))
  if(before?.current!==shift.current||before?.until!==shift.until)onChange(shift,before)
 }
 function restore(){
  let saved
  try{saved=JSON.parse(localStorage.getItem(storageKey))}catch{}
  if(saved&&Object.hasOwn(names,saved.first)&&Number.isFinite(saved.at)&&saved.at<=Date.now())start=saved
  else if(!start||start.at>Date.now())record('bunny')
  sync()
 }
 window.addEventListener('pageshow',restore)
 window.addEventListener('storage',e=>{if(e.key===storageKey)restore()})
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)restore()})
 restore()
 return {
  get active(){return shift.current},
  get upcoming(){return shift.next},
  remaining(){
   const seconds=Math.max(0,Math.ceil((shift.until-Date.now())/1000))
   return [Math.floor(seconds/60),seconds%60].map(value=>String(value).padStart(2,'0')).join(':')
  },
  swap(){record(shift.next);sync()}
 }
}
