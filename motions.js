// Cada quadro tem uma área própria para manter os pés no mesmo ponto da cena.
export const mediaPose={Sites:'browse',Livros:'read',YouTube:'watch'}
export const activities={
 sit:['Sentar','Pausa rápida! Olhe para longe da tela por alguns segundos.'],
 read:['Ler um livro','Estou lendo sobre tipos. Quer comparar uma interface com um alias?'],
 watch:['Ver um vídeo','Quando aparecer um exemplo, pause e tente prever o resultado.'],
 browse:['Navegar','Vou abrir o Playground. Vamos testar uma ideia?'],
 blade:['Sabre de luz','Hora de separar os tipos! O operador typeof ajuda a distinguir texto de número.'],
 stars:['Lançar estrelas','Uma estrela por cada bug que você resolveu hoje!']
}
const still=['yumi-poses',1254,1254]
const rest=['atividades',1254,1254]
const magic=['magia',1024,1536]
const bunny=['yumi-bunny',1024,1536]
const study=['yumi-bunny-study',1254,1254]
const special=['yumi-bunny-fx',1024,1536]
const row=(centers,y,w,h)=>centers.map(c=>[c-w/2,y,w,h])
const sequence=(sheet,frames,scale=1,order=[0,1,2],delay=[1200,400,900])=>({sheet,frames,scale,order,delay})
const classic={
 idle:sequence(still,[[34,0,376,624]],1,[0]),
 sit:sequence(rest,row([234,626,1018],4,300,414),.8,[0,1,2,1],[1080,340,680,325]),
 watch:sequence(rest,row([234,626,1018],420,304,410),.8,[0,1,2],[1350,510,910]),
 browse:sequence(rest,row([228,620,1013],834,306,414),.8,[0,1,2,1],[820,245,600,265]),
 read:sequence(magic,row([176,510,844],0,290,475)),
 blade:sequence(magic,row([173,503,843],480,300,500),1,[0,1,2,1],[610,245,900,236]),
 stars:sequence(magic,row([175,501,843],995,318,496),1,[0,1,2],[760,275,1050])
}
const front=row([188,509,826],0,270,507)
const bunnyLook={
 idle:sequence(bunny,front,1,[0,1],[4300,400]),
 wave:sequence(bunny,front,1,[1,0,1,0],[860,3250,560,2180]),
 cheer:sequence(bunny,front,1,[2,1,0],[950,740,2240]),
 walk:sequence(bunny,[...row([182,499,823],512,290,490),...row([182,499,823],1019,290,492)],1,[]),
 sit:sequence(special,row([192,512,832],0,280,494),.8,[0,1,2,1],[1380,210,490,210]),
 read:sequence(study,row([236,628,1020],0,280,418),.8),
 watch:sequence(study,row([236,628,1020],418,280,418),.8,[0,1,2],[1230,570,900]),
 browse:sequence(study,row([236,628,1020],836,280,418),.8,[0,1,2,1],[800,210,640,310]),
 blade:sequence(special,row([192,512,832],503,320,512),1,[0,1,2,1],[560,230,980,240]),
 stars:sequence(special,row([192,512,832],1024,320,512),1,[0,1,2],[740,290,1100])
}
bunnyLook.content=bunnyLook.cheer
bunnyLook.point=bunnyLook.wave

function sprite([name,w,h],rect,cls){
 return `<svg class="${cls}" aria-hidden="true" viewBox="${rect.join(' ')}" overflow="hidden"><image href="assets/${name}.png" width="${w}" height="${h}"/></svg>`
}
export function portrait(look){
 return look==='bunny'?sprite(bunny,[93,0,190,190],'portrait'):sprite(still,[105,0,234,234],'portrait')
}
export function thumbnail(look,key='idle'){
 const {sheet,frames}=(look==='bunny'?bunnyLook:classic)[key]
 return sprite(sheet,frames[key==='blade'||key==='stars'?2:0],'preview-art')
}
export class MotionPlayer{
 constructor(root){
  this.root=root
  this.actor=root.querySelector('.actor')
 }
 stop(){
  clearTimeout(this.timer)
  this.current=null
 }
 show(key,quiet){
  const action=this.root.dataset.look==='bunny'?bunnyLook[key]:key!=='idle'&&classic[key]
  if(action && this.current===action && quiet===this.quiet)return
  this.stop()
  this.actor.classList.toggle('has-action',!!action)
  delete this.root.dataset.cel
  if(!action){
   for(const img of this.actor.querySelectorAll('image[data-src]:not([href])'))img.setAttribute('href',img.dataset.src)
   return
  }
  this.current=action
  this.quiet=quiet
  const {sheet,frames,scale,order,delay}=action
  if(sheet!==this.sheet){
   this.sheet=sheet
   this.svg?.remove()
   this.actor.insertAdjacentHTML('beforeend',sprite(sheet,frames[0],'action-art'))
   this.svg=this.actor.querySelector('.action-art')
   if(sheet===bunny) {
    // Sobrepõe apenas as pálpebras do segundo quadro ao rosto em repouso.
    this.svg.insertAdjacentHTML('beforeend',`<svg x="159" y="111" width="60" height="21" viewBox="481 111 60 21" overflow="hidden" class="eyelids"><image width="1024" height="1536" href="assets/yumi-bunny.png"/></svg><g class="lips"><path fill="#70233d" d="M179 142h4v2h10v-2h5v3h-3v3h-3v2h-7v-2h-3v-3h-3z"/><path fill="#f88698" d="M185 147h7v2h-7z"/></g>`)
   }
  }
  this.svg.style.height=scale*100+'%'
  const advance=i=>{
   this.frame(order[i]??0)
   if(!quiet&&order.length>1)this.timer=setTimeout(()=>advance((i+1)%order.length),delay[i])
  }
  advance(0)
 }
 frame(index){
  const frame=this.current.frames[index]
  this.svg.setAttribute('viewBox',frame.join(' '))
  this.svg.style.width=this.current.scale*100*(frame[2]/frame[3])*(624/376)+'%'
  this.root.dataset.cel=index
 }
}
