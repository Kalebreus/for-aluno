import {icon} from './icons.js'
import {MotionPlayer,mediaPose} from './motions.js'

// Frames are registered at the soles of the boots, with a separate facial layer.
const poses={
 idle:[222,0],wave:[614,0],point:[1006,0],
 read:[222,627],cheer:[614,627],content:[1006,627]
}
const steps=[[204,8],[574,8],[940,8],[203,520],[574,520],[941,520],[1310,520]]
const round=Math.round, clamp=(n,min,max)=>Math.max(min,Math.min(n,max))
const between=(a,b,p)=>a+(b-a)*p
const box=el=>el?.getBoundingClientRect()
const find=s=>document.querySelector(s)
const width=()=>document.documentElement.clientWidth||window.innerWidth
const height=()=>window.innerHeight
const small=()=>width()<=700
const floor=()=>width()<=760?Math.min(height()-76,box(find('.nav-bar nav'))?.top||height()-76):height()-10
const routePose={inicio:'idle',biblioteca:'read',trilha:'point',modulo:'point',aula:'read',favoritos:'wave',conquistas:'cheer'}
const material='[data-resource],.biblioteca .chips [data-value],a.reference,a.try-code'
const targets='.module-card,.resource,.badge,.snippet'
const interaction='button,a,textarea,input,select,summary,[contenteditable]'
const w=window
const raf=fn=>w.requestAnimationFrame(fn)
const now=()=>w.performance.now()

export class Companion {
 constructor(root, report){
  this.player=new MotionPlayer(root)
  this.report=report
  this.root=root
  this.actor=root.querySelector('.sprite')
  this.bubble=root.querySelector('.balloon')
  this.image=root.querySelector('.cel')
  this.face=root.querySelector('.face')
  this.walk=root.querySelector('.walk-art')
  this.freeze=root.querySelector('.freeze')
  this.pref=w.matchMedia?.('(prefers-reduced-motion: reduce)')
  this.pref?.addEventListener?.('change',()=>this.setPaused(this.userPaused))
  this.watch()
 }
 watch(){
  let pending=0
  const reposition=()=>{
   if(!this.active||pending)return
   pending=raf(()=>{
    pending=0
    if(!this.active)return
    const location=this.home()
    if(this.lastHome===location.kind || this.quiet || this.preview) this.snap(location)
    else this.go(location,this.defaultPose)
    this.lastHome=location.kind
    this.schedule(5200)
   })
  }
  w.addEventListener('resize',reposition)
  w.addEventListener('scroll',reposition,{passive:true})
  w.visualViewport?.addEventListener('resize',reposition)
  document.fonts?.ready.then(reposition)
  document.addEventListener('visibilitychange',()=>{
   if(!this.active)return
   if(document.hidden){this.cancel();this.stopWalking();this.player.stop()}
   else reposition()
  })
  // Hover, keyboard navigation and taps all use the same material activity.
  const study=e=>{
   if(!this.active||document.hidden||find('dialog[open]'))return
   const el=e.target.closest?.(material)
   if(!el)return
   const kind=el.dataset.resource||el.dataset.value||(el.matches('a')?'Sites':'')
   const pose=mediaPose[kind]
   if(!pose)return
   clearTimeout(this.releaseTimer)
   if(this.preview===el)return
   this.cancel()
   this.heldUntil=0
   this.preview=el
   this.snap(this.home(),pose)
   if(e.type==='pointerdown'&&e.pointerType==='touch')this.releaseTimer=setTimeout(()=>this.release(),4400)
  }
  const relax=e=>{
   if(!this.preview||!this.preview.contains(e.target)||this.preview.contains(e.relatedTarget))return
   clearTimeout(this.releaseTimer)
   this.releaseTimer=setTimeout(()=>this.release(),620)
  }
  for(const event of ['pointerover','focusin','pointerdown'])document.addEventListener(event,study)
  for(const event of ['pointerout','focusout'])document.addEventListener(event,relax)
  document.addEventListener('pointerover',e=>{
   if(this.blocked()||e.pointerType==='touch'||this.held()||e.target.closest('button'))return
   const tile=e.target.closest(targets)
   if(!tile||tile.contains(e.relatedTarget))return
   clearTimeout(this.hoverTimer)
   this.hoverTimer=setTimeout(()=>{
    if(this.blocked()||this.held()||!tile.isConnected||!tile.matches(':hover'))return
    this.visit(tile)
   },820)
  })
  document.addEventListener('click',e=>{
   if(this.blocked()||e.target.closest(interaction))return
   const area=e.target.closest('.hero,.scenery,.helper')
   if(!area)return
   const r=box(area), spot=this.home()
   if(!spot.scene)return
   const left=r.left+Math.max(spot.h*.35,small()?0:r.width*.415)
   const right=r.right-spot.h*.34
   spot.x=clamp(e.clientX,left,right)
   this.cancel()
   this.go({...spot,bubble:false},'wave',()=>{
    this.spark()
    this.returnAfter(1400)
   })
  })
  document.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&this.active){this.heldUntil=0;this.snap(this.home());this.schedule(4600)}
  })
  document.addEventListener('focusin',e=>{
   if(!this.active)return
   if(e.target.closest('input,textarea,select,pre')){
    this.heldUntil=0;this.snap(this.home());this.schedule(6800)
   }
  })
  this.root.addEventListener('pointerenter',()=>{this.over=true})
  this.root.addEventListener('pointerleave',()=>{this.over=false})
  this.root.addEventListener('pointercancel',()=>{this.over=false})
 }
 release(){
  clearTimeout(this.releaseTimer)
  this.preview=null
  if(this.active&&!this.held()){
   this.snap(this.home())
   this.schedule(6400)
  }
 }
 filterBy(type){
  this.defaultPose=mediaPose[type]||routePose.biblioteca
  this.release()
  return this.defaultPose
 }
 held(){return this.heldUntil>now() || this.root.classList.contains('speaking')}
 blocked(){
  return !this.active||this.preview?.isConnected||this.quiet||document.hidden||find('dialog[open]')||this.over||
   document.activeElement?.matches('input,textarea,select,pre,[contenteditable]')||
   (this.root.contains(document.activeElement)&&document.activeElement?.matches(':focus-visible'))
 }
 enter(context){
  this.active=true
  this.route=context.route
  this.root.dataset.look=context.look==='bunny'?'bunny':'classic'
  this.defaultPose=routePose[this.route]||'wave'
  if(this.route==='biblioteca'&&mediaPose[context.filter])this.defaultPose=mediaPose[context.filter]
  if(this.route==='conquistas'&&!context.done)this.defaultPose='wave'
  this.turn=0
  this.heldUntil=0
  this.over=false
  this.setPaused(context.paused)
  if(this.route==='inicio'&&!this.quiet)this.pose('wave')
  this.schedule(6400)
 }
 leave(){
  this.active=false
  this.release()
  this.player.stop()
  this.cancel()
  this.stopWalking()
  clearTimeout(this.hoverTimer)
  clearTimeout(this.hide)
  clearTimeout(this.burstTimer)
  this.root.classList.remove('celebrating')
  this.root.querySelector('.balloon').classList.remove('open')
 }
 setPaused(value){
  this.userPaused=value
  this.quiet=!!(value||this.pref?.matches)
  const title=value?'Retomar movimentos da Yumi':'Pausar movimentos da Yumi'
  this.freeze.title=title
  this.freeze.setAttribute('aria-label',title)
  this.freeze.setAttribute('aria-pressed',String(value))
  this.freeze.innerHTML=icon(value?'play':'pause',15,'solid')
  this.heldUntil=0
  this.cancel()
  this.snap(this.home())
  this.schedule(3800)
 }
 home(){
  const W=width(), H=height()
  const hero=box(find('.hero')), banner=box(find('.scenery')), desk=box(find('.helper'))
  let r=hero||banner||desk
  if(r&&r.height>0){
   const compact=small()||!!desk
   const tall=hero&&!small()
   let h=desk?Math.min(180,r.width*.55,r.height*.85):tall?Math.min(r.height*.88,r.width*.36):small()?Math.min(r.width*.6,hero?202:180):Math.min(r.height*.88,202)
   let y=r.bottom-(desk?12:small()?18:r.height*.052)
   let x=r.right-(desk?h*.34+7:small()?Math.min(r.width*.19,h*.4):W<=930?r.width*.155:r.width*.202)
   if(y-h*.64>0&&y<=floor()+8 && r.width>0){
    return {x,y,h,bubble:true,scene:r,kind:desk?'desk':hero?'home':'garden',compact}
   }
  }
  const art=box(find('.module-summary .art'))
  if(art&&art.bottom>135&&art.bottom<=floor()+6){
   return {x:art.left+art.width*.158,y:art.bottom-7,h:Math.min(169,art.height*.78,art.width*.37),kind:'art',compact:true}
  }
  const margin=box(find('main'))?.left||0
  const h=clamp((margin-12)/.56,small()?74:94,138)
  const delta=Math.max(h*.32+4,Math.min(106,margin*.5))
  const y=Math.max(h+5,floor()-6)
  const collision=(x)=>[.2,.5,.8].some(k=>document.elementsFromPoint?.(x,y-h*k)?.some(el=>!this.root.contains(el)&&el.matches(interaction)))
  const x=collision(W-delta)&&!collision(delta)?delta:W-delta
  return {x,y,h,kind:'edge',compact:true}
 }
 destination(tile){
  if(tile.matches('.snippet')){
   const r=box(tile)
   if(width()<890||r.height<90||r.top<40||r.top+122>floor()||r.right+68>width())return
   return {x:r.right+27,y:r.top+112,h:85,kind:'visit',compact:true,tile}
  }
  const isCard=tile.matches('.module-card'), isBook=tile.matches('.resource')
  const r=box(isCard?tile.querySelector('.art'):tile)
  if(!r||r.width<90||r.left<-6||r.right>width()+6)return
  let h=clamp(r.width*.31,78,116)
  let y=isCard?r.bottom-6:r.top+3
  let x=isCard?r.left+r.width*.16:r.left+r.width*(isBook?.61:.76)
  if(y>floor()||y<h+5)return
  if(tile.closest('.rail')){
   const rail=box(tile.closest('.rail'))
   if(r.left<rail.left-5||r.right>rail.right+5)return
  }
  return {x,y,h,kind:'visit',compact:true,tile}
 }
 handover(look){
  const partner=this.root.querySelector('.partner')
  const figure=this.root.querySelector('.actor')
  this.root.dataset.look=look
  this.pose(this.root.dataset.frame||this.defaultPose,this.actor.classList.contains('turned'))
  if(document.hidden||this.quiet||!figure.animate)return
  if(this.bubble.classList.contains('open')&&!this.frame){
   const a=box(figure),b=box(partner)
   const dx=b.left+b.width/2-a.left-a.width/2,dy=b.top+b.height/2-a.top-a.height/2
   const timing={duration:630,easing:'cubic-bezier(.22,.72,.23,1)'}
   figure.animate([{transform:`translate(${dx}px,${dy}px) scale(.16)`,opacity:.2},
    {transform:`translate(${dx*.45}px,${dy*.5-25}px) scale(.62)`,opacity:1},
    {transform:'none',opacity:1}],timing)
   partner.animate([{transform:`translate(${-dx}px,${-dy}px) scale(1.8)`,opacity:.1},
    {transform:'none',opacity:1}],timing)
  }else figure.animate([{opacity:.2},{opacity:1}],{duration:400})
 }
 pose(key,flip=false){
  const name=key==='content'?'idle':key
  this.root.dataset.pose=name
  this.actor.classList.toggle('turned',flip)
  this.root.dataset.frame=key
  this.player.show(key,this.quiet)
  if(name==='walk')return
  const [cx,top]=poses[key]||poses.idle
  this.image.setAttribute('transform',`translate(${188-cx} ${-top})`)
  this.face.setAttribute('transform',`translate(${cx-222} ${top+(key==='read'?7:0)})`)
 }
 place(p,lift=0){
  this.position=p
  const size=round(p.h)
  this.actor.style.height=size+'px'
  this.actor.style.width=round(size*376/624)+'px'
  this.actor.style.transform=`translate3d(${round(p.x)}px,${round(p.y)}px,0) translate(-50%,-100%)`
  this.actor.style.setProperty('--lift',round(lift)+'px')
  this.actor.style.setProperty('--shade',String(Math.max(.04,.23-lift*.004)))
 }
 placeBubble(spot,show){
  const b=this.bubble
  const W=width(), narrow=W<=760
  b.classList.toggle('open',!!show)
  b.classList.toggle('small',!!spot.compact||W<=940)
  this.root.classList.toggle('docked',spot.kind==='edge')
  if(!show)return
  let gap=spot.h*.212+20
  let minX=12,maxX=W-12
  if(spot.scene){
   const r=spot.scene
   minX=r.left+(spot.kind==='desk'?8:small()?14:r.width*.414)
   maxX=r.right-8
  }
  let size=spot.kind==='desk'?198:small()?236:spot.kind==='home'?clamp(W*.206,230,278):246
  let isLeft=spot.x>W*.5
  if(spot.scene)isLeft=true
  const room=isLeft?spot.x-gap-minX:maxX-spot.x-gap
  size=clamp(Math.floor(room),Math.min(156,W-24),size)
  if(!spot.scene)size=Math.min(size,W-26)
  const x=clamp(isLeft?spot.x-gap-size:spot.x+gap,10,Math.min(W-10,maxX)-size)
  b.style.width=size+'px'
  b.classList.toggle('mini',size<192)
  b.classList.toggle('reverse',!isLeft)
  const bh=b.offsetHeight||120
  const minY=Math.max(6,spot.scene?spot.y-spot.h-1:6)
  let y=spot.y-spot.h*(spot.kind==='home'&&!narrow?.824:.9)
  if(!spot.scene)y=spot.y-bh-spot.h*.07
  y=clamp(y,Math.min(minY,spot.y-bh-2),Math.min(spot.y-4,floor())-bh)
  b.style.transform=`translate3d(${round(x)}px,${round(Math.max(6,y))}px,0)`
  b.style.setProperty('--tip',clamp(spot.y-spot.h*.67-y,28,Math.max(30,bh-28))+'px')
 }
 snap(p,key){
  if(!key)key=(this.preview?.isConnected||this.held())&&!this.frame?this.root.dataset.frame:this.defaultPose
  this.stopWalking()
  this.lastHome=p.kind
  this.place(p)
  this.pose(key)
  this.placeBubble(p,p.bubble||this.held())
 }
 stopWalking(){
  w.cancelAnimationFrame(this.frame)
  this.frame=0
  this.root.classList.remove('in-transit')
  this.marked?.classList.remove('yumi-visiting')
  this.marked=null
  this.root.classList.remove('at-object')
 }
 // Walking cels advance by distance. A change of level adds a short airborne arc.
 go(end,pose,arrived){
  this.stopWalking()
  const start=this.position
  const dx=end.x-start.x, dy=end.y-start.y
  const distance=Math.hypot(dx,dy)
  const land=()=>{
   this.frame=0
   this.root.classList.remove('in-transit')
   this.place(end)
   this.pose(pose,!!end.tile&&pose==='point'&&!end.tile.matches('.snippet'))
   this.placeBubble(end,end.bubble||this.held())
   if(end.tile){this.root.classList.add('at-object');this.marked=end.tile;end.tile.classList.add('yumi-visiting')}
   arrived?.()
  }
  if(this.quiet||distance<8){land();return}
  this.root.classList.add('in-transit')
  this.placeBubble(end,false)
  const period=clamp(distance*1000/Math.max(155,(end.h+start.h)*.56),440,2300)
  const hop=Math.abs(dy)>48?Math.min(52,Math.abs(dy)*.22,Math.max(0,Math.min(start.y-start.h,end.y-end.h))):0
  const startTime=now()
  const stepsTaken=Math.max(4,round(period/106))
  let lastStep=-1
  this.pose('walk',dx>0)
  const step=t=>{
   const bunny=this.root.dataset.look==='bunny'
   const phase=clamp((t-startTime)/period,0,1)
   if(phase>=1){land();return}
   const p=phase*.76+.24*(phase*phase*(3-2*phase))
   const stride=phase*stepsTaken
   const frame=Math.floor(stride)%(bunny?6:steps.length)
   if(lastStep!==frame){
    lastStep=frame
    if(bunny)this.player.frame(frame)
    else{
     const [cx,y]=steps[frame]
     this.walk.setAttribute('viewBox',`${cx-145} ${y} 290 480`)
    }
   }
   const z=between(start.h,end.h,p)
   const lift=4*hop*p*(1-p)+Math.abs(Math.sin(stride*Math.PI/3.5))*z*.017
   this.place({x:between(start.x,end.x,p),y:between(start.y,end.y,p),h:z,kind:'moving'},lift)
   this.frame=raf(step)
  }
  this.frame=raf(step)
 }
 cancel(){clearTimeout(this.timer);clearTimeout(this.back)}
 schedule(delay){
  this.cancel()
  if(this.active&&!this.quiet&&!this.preview?.isConnected)this.timer=setTimeout(()=>this.explore(),delay)
 }
 returnAfter(delay){
  clearTimeout(this.back)
  this.back=setTimeout(()=>{
   if(!this.active||this.quiet)return
   if(this.held()||this.over){this.returnAfter(1200);return}
   const tile=this.marked
   this.go(this.home(),this.defaultPose,()=>{
    if(tile?.isConnected&&this.report&&this.position.scene&&!this.held()&&!this.blocked()){
     this.report(tile)
     this.placeBubble(this.position,true)
    }
    this.schedule(9800)
   })
  },delay)
 }
 visit(tile){
  const p=this.destination(tile)
  if(!p)return false
  this.cancel()
  const pose=mediaPose[tile.dataset.resource]||(tile.matches('.won')?'cheer':'point')
  this.go(p,pose,()=>{
   if(pose==='cheer')this.spark()
   this.returnAfter(2300)
  })
  return true
 }
 explore(){
  if(this.blocked()||this.held()){this.schedule(2100);return}
  const base=this.home()
  this.turn++
  const tiles=[...document.querySelectorAll(targets)].filter(el=>this.destination(el))
  if(tiles.length&&(this.turn%2===0||base.kind==='edge')){
    if(this.visit(tiles[Math.floor(this.turn/2)%tiles.length]))return
  }
  let next={...base,bubble:false}
  if(base.scene){
   const r=base.scene
   next.x=r.left+r.width*(small()||base.kind==='desk'?.29:this.turn%4===1?.585:.67)
  }else if(base.kind==='art'){
   const r=box(find('.module-summary .art'))
   next.x=r.right-r.width*.16
  }else {
   next.x=base.x>width()/2?Math.max(base.h*.4,30):width()-base.h*.4
  }
  const gesture=this.route==='biblioteca'?this.defaultPose:this.turn%4===1?'sit':this.route==='aula'?'read':'wave'
  this.go(next,gesture,()=>{
   if(this.turn%4===3&&gesture==='wave')this.pose('content')
   this.returnAfter(gesture==='sit'?3600:2100)
  })
 }
 spark(){
  if(this.quiet)return
  this.root.classList.remove('celebrating')
  void this.root.offsetWidth
  this.root.classList.add('celebrating')
  clearTimeout(this.burstTimer)
  this.burstTimer=setTimeout(()=>this.root.classList.remove('celebrating'),1500)
 }
 hold(ms){
  this.heldUntil=now()+ms
  clearTimeout(this.back)
  const p=this.position
  if(this.frame)this.snap(this.home())
  else this.placeBubble(p,true)
  this.schedule(ms+1800)
  clearTimeout(this.hide)
  this.hide=setTimeout(()=>{
   if(this.active&&!this.held()&&!this.position.bubble){
    this.placeBubble(this.position,false)
    if(!this.quiet)this.returnAfter(50)
   }
  },ms+200)
 }
 respond(key,anchor){
  clearTimeout(this.releaseTimer)
  this.preview=null
  const p=this.home()
  this.cancel()
  this.snap(p,key)
  this.hold(p.scene?8000:5100)
  if(['cheer','wave','stars'].includes(key))this.spark()
  if(anchor&&!this.quiet&&anchor.isConnected){
   anchor.classList.add('yumi-visiting')
   setTimeout(()=>anchor.classList.remove('yumi-visiting'),1600)
  }
 }
}
