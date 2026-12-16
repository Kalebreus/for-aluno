// Ferramenta opcional para atualizar os arquivos estáticos do compilador.
const fs = require('node:fs')
const path = require('node:path')
const esbuild = require('esbuild')
const lib = path.dirname(require.resolve('typescript'))
const out = path.join(__dirname, '..', 'assets', 'typescript')
const read = relative => fs.readFileSync(path.join(lib, relative), 'utf8')
const files = {}
function collect(name) {
  if(Object.hasOwn(files, name))return
  const source = read(name)
  files[name] = source
  for(const match of source.matchAll(/\/\/\/ <reference lib="([^"]+)"/g))collect('lib.'+match[1]+'.d.ts')
}
collect('lib.es2022.full.d.ts')
const messages = JSON.parse(read('pt-br/diagnosticMessages.generated.json'))
const compiler = esbuild.transformSync(read('typescript.js'),{
  minify:true, target:'es2020', legalComments:'inline', charset:'utf8'
}).code
fs.mkdirSync(out, {recursive:true})
for(const name of ['LICENSE.txt','ThirdPartyNoticeText.txt']){
  fs.writeFileSync(path.join(out,name),read('../'+name).replace(/\r\n/g,'\n').replace(/[ \t]+$/gm,'').trimEnd()+'\n')
}
const version = require('typescript').version
const notice = '/*! Microsoft TypeScript '+version+' · Apache-2.0 · Minificado com esbuild. Consulte LICENSE.txt e ThirdPartyNoticeText.txt. */\n'
fs.writeFileSync(path.join(out,'checker.min.js'),notice+compiler+
  '\nself.tsFiles='+JSON.stringify(files)+';\nself.tsMessages='+JSON.stringify(messages)+';\n')
console.log('TypeScript',version,'·',Object.keys(files).length,'bibliotecas')
