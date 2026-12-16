// Analisa um único arquivo virtual com as bibliotecas do navegador.
// O texto do aluno nunca é executado nem usado como URL.
importScripts('./assets/typescript/checker.min.js')
ts.setLocalizedDiagnosticMessages(self.tsMessages)

const lessonFile = '/exercicio.ts'
const options = {
  strict: true, noEmit: true, noUncheckedIndexedAccess: true,
  skipLibCheck: true, target: ts.ScriptTarget.ES2022,
  module: ts.ModuleKind.ESNext, moduleDetection: ts.ModuleDetectionKind.Force
}
const files = new Map(Object.entries(self.tsFiles).map(([name,contents])=>['/'+name,contents]))
delete self.tsFiles
let version = 0
const service = ts.createLanguageService({
  getCompilationSettings: () => options,
  getScriptFileNames: () => [lessonFile],
  getScriptVersion: file => file===lessonFile ? String(version) : '1',
  getScriptSnapshot(file) {
    const contents=files.get(file)
    return contents===undefined ? undefined : ts.ScriptSnapshot.fromString(contents)
  },
  getCurrentDirectory: () => '/',
  getDefaultLibFileName: () => '/lib.es2022.full.d.ts',
  fileExists: file => files.has(file),
  readFile: file => files.get(file),
  readDirectory: () => []
})

function describe(issue) {
  const start=issue.start??0
  const {line,character}=issue.file.getLineAndCharacterOfPosition(start)
  const message=ts.flattenDiagnosticMessageText(issue.messageText,' ')
  return {
    code:issue.code, line:line+1, column:character+1, start,
    end:start+(issue.length??0), message:message.slice(0,600)
  }
}

self.onmessage = ({data:{id,source}}) => {
  try {
    files.set(lessonFile,source)
    version++
    const syntax=service.getSyntacticDiagnostics(lessonFile)
    const issues=syntax.length ? syntax : service.getSemanticDiagnostics(lessonFile)
    self.postMessage({id,count:issues.length,issues:issues.slice(0,5).map(describe)})
  } catch {
    self.postMessage({id,failed:true})
  }
}
self.postMessage({ready:true})
