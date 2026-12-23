import {icon} from './icons.js'

const welcome='O TypeScript verifica este arquivo no navegador, sem executar seu código.'
const tips={
  2322:'Compare o tipo do valor com o tipo declarado pela variável.',
  2345:'Compare o argumento da chamada com o parâmetro da função.',
  2362:'Confira o valor à esquerda do operador. Se ele também puder ser texto, trate esse caso antes da conta.',
  2366:'Verifique o retorno de cada caminho, inclusive quando a condição do if é falsa.',
  2493:'Os índices começam em zero. Em uma tupla com três itens, o último índice é 2.',
  2540:'Crie um novo registro com o valor atualizado para preservar o original.',
  2551:'Confira a grafia na declaração do objeto.',
  2554:'Conte os argumentos da chamada e confira quais parâmetros são obrigatórios.',
  2741:'Procure a propriedade obrigatória que falta no objeto.',
  7006:'Indique o tipo que o parâmetro deve receber. Pense nas operações feitas com ele.',
  18046:'Antes de acessar o valor, confira seu tipo. Para objetos, descarte null e verifique a presença da propriedade.'
}

export function checkerPanel(){
  return `<section class="checker" aria-label="Verificação estática">
    <div class="checker-tools">
      <h3>${icon('code-xml',20)}Verificação de tipos</h3>
      <button type="button" aria-pressed="false" class="button secondary check-toggle">Ativar verificação</button>
    </div>
    <p class="check-status" role="status"></p>
    <div class="check-problems"></div>
  </section>`
}

let worker,ready=false,revision=0,timer,timeout,panel,draft
function status(message,kind='info'){
  if(!panel)return
  panel.dataset.state=kind
  panel.querySelector('.check-status').textContent=message
  panel.querySelector('.check-problems').replaceChildren()
}
function syncToggle(){
  const toggle=panel.querySelector('.check-toggle')
  toggle.textContent=worker?'Pausar verificação':'Ativar verificação'
  toggle.setAttribute('aria-pressed',String(!!worker))
}
function disconnect(){
  revision++
  clearTimeout(timer)
  clearTimeout(timeout)
  worker?.terminate()
  worker=null
  ready=false
  if(panel)syncToggle()
}
function fail(){
  disconnect()
  status('A verificação local ficou indisponível. Tente ativá-la de novo ou abra seu código no Playground.','problem')
}
function showResults(result){
  if(!panel||result.id!==revision)return
  clearTimeout(timeout)
  if(result.failed){fail();return}
  if(!result.count){
    status('Nenhum erro de tipo ou de sintaxe encontrado. Confira o resultado no Playground.','valid')
    return
  }
  const summary=result.count===1?'1 problema encontrado':result.count+' problemas encontrados'
  status(summary+(result.count>5?' · Mostrando os cinco primeiros.':'.')+' Selecione um erro para localizá-lo.','problem')
  const list=panel.querySelector('.check-problems')
  for(const issue of result.issues){
    const button=document.createElement('button')
    button.type='button'
    const heading=document.createElement('strong')
    heading.textContent=`TS${issue.code} · Linha ${issue.line}, coluna ${issue.column}`
    const message=document.createElement('span')
    message.textContent=issue.message
    button.append(heading,message)
    if(tips[issue.code]){
      const hint=document.createElement('small')
      hint.textContent=tips[issue.code]
      button.append(hint)
    }
    button.addEventListener('click',()=>{
      draft.focus()
      draft.setSelectionRange(issue.start,issue.end)
      const lineHeight=parseFloat(getComputedStyle(draft).lineHeight)
      draft.scrollTop=Math.max(0,(issue.line-1)*lineHeight-draft.clientHeight/2)
    })
    list.append(button)
  }
}
function queueCheck(delay=300){
  const id=++revision
  clearTimeout(timer)
  if(!worker||!panel||!ready)return
  clearTimeout(timeout)
  const source=draft.value
  if(!source.trim()){status('Digite seu código para iniciar a análise.');return}
  if(source.length>20000){status('Use até 20 mil caracteres por exercício na verificação local.','problem');return}
  status('Verificando o código…')
  timer=setTimeout(()=>{
    timeout=setTimeout(fail,15000)
    worker.postMessage({id,source})
  },delay)
}
function start(){
  try{
    const current=new Worker(new URL('./type-worker.js',import.meta.url))
    worker=current
    syncToggle()
    status('Carregando o TypeScript…')
    timeout=setTimeout(fail,45000)
    current.onmessage=({data})=>{
      if(current!==worker)return
      if(data.ready){
        clearTimeout(timeout)
        ready=true
        queueCheck(0)
      }else showResults(data)
    }
    current.onerror=current.onmessageerror=()=>{if(current===worker)fail()}
  }catch{fail()}
}
export function mountChecker(){
  panel=document.querySelector('.checker')
  draft=panel?document.querySelector('#draft'):null
  if(!panel){disconnect();return}
  syncToggle()
  panel.querySelector('.check-toggle').addEventListener('click',()=>{
    if(!worker){start();return}
    disconnect()
    status(welcome)
  })
  draft.addEventListener('input',()=>queueCheck())
  if(ready)queueCheck(0)
  else status(worker?'Carregando o TypeScript…':welcome)
}
window.addEventListener('pagehide',disconnect)
