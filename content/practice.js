export const practice = [
  {
    title: 'TypeScript no navegador',
    description: 'Crie elementos, trate eventos e salve preferências com validação em tempo de execução.',
    level: 'Avançado',
    lessons: [
      {
        title: 'Acesso seguro ao DOM',
        minutes: 10,
        intro: 'O DOM é a árvore de objetos que representa uma página. Vamos criar uma pequena área de estudo usando apenas TypeScript e consultar os elementos com segurança. No Playground, clique em Run e acompanhe as mensagens no console. Cada aula deste módulo começa em uma aba limpa.',
        sections: [
          {
            heading: 'Crie elementos com os tipos certos',
            body: 'O navegador fornece `document` para criar e consultar nós. Quando o argumento de `createElement` é o nome literal de uma tag conhecida, o TypeScript usa essa informação para inferir a interface específica. Por exemplo, `input` produz um `HTMLInputElement` com a propriedade `value`.',
            code: `const painel = document.createElement("section")
const rotulo = document.createElement("label")
const campo = document.createElement("input")

rotulo.textContent = "Tema de hoje "
campo.name = "tema"
campo.value = "Tipos genéricos"
rotulo.append(campo)
painel.append(rotulo)

console.log(painel.querySelector("input")?.value) // Tipos genéricos`,
            explain: 'O rótulo envolve o campo e lhe dá um nome acessível. A árvore ainda está fora da página. Podemos trabalhar com ela em memória, inclusive em um ambiente que só mostre o console.'
          },
          {
            heading: 'Diferencie ausência e incompatibilidade',
            body: 'Uma consulta com seletor CSS pode devolver `null`. Um seletor por atributo também pode encontrar elementos de várias classes. Verifique em tempo de execução se o resultado é realmente um campo antes de ler seu valor.',
            code: `function lerTema(raiz: ParentNode): string {
  const encontrado = raiz.querySelector('[name="tema"]')
  if (!(encontrado instanceof HTMLInputElement)) {
    return "Campo indisponível"
  }
  return encontrado.value.trim() || "Sem tema"
}

console.log(lerTema(painel)) // Tipos genéricos
console.log(lerTema(document.createElement("div"))) // Campo indisponível`,
            explain: 'O teste com `instanceof` também descarta `null`. Já a anotação `querySelector<HTMLInputElement>` informa uma expectativa ao compilador, sem verificar a classe do nó encontrado.'
          },
          {
            heading: 'Mostre uma entrada como texto',
            body: 'Um tema pode incluir sinais como os usados em `Array<string>`. Para mostrar o conteúdo digitado, atribua a string a `textContent`. Dessa forma o navegador trata os sinais como parte do texto, sem tentar interpretá-los como marcação HTML.',
            code: `campo.value = "Array<string>"
const resumo = document.createElement("p")
resumo.textContent = "Aula de " + lerTema(painel)
painel.append(resumo)
console.log(resumo.textContent) // Aula de Array<string>
console.log(resumo.childElementCount) // 0`,
            explain: 'O parágrafo tem um nó de texto e nenhum elemento filho. Em uma página sua, `document.body.append(painel)` também o tornaria visível.'
          }
        ],
        exercise: 'Crie `trocarTema(raiz, texto)`. Ela deve encontrar o campo pelo atributo `name`, recusar textos vazios depois de `trim` e devolver um booleano indicando se gravou a mudança. Teste uma tentativa inválida e outra válida.',
        solution: `function trocarTema(raiz: ParentNode, texto: string): boolean {
  const alvo = raiz.querySelector('[name="tema"]')
  const limpo = texto.trim()
  if (!(alvo instanceof HTMLInputElement) || !limpo) return false
  alvo.value = limpo
  return true
}

console.log(trocarTema(painel, "   ")) // false
console.log(trocarTema(painel, "  Tuplas  ")) // true
console.log(lerTema(painel)) // Tuplas`,
        quiz: {
          question: 'O que o teste encontrado instanceof HTMLInputElement garante no ramo verdadeiro?',
          options: ['Que o campo tem texto preenchido.', 'Que o resultado é uma instância de HTMLInputElement.', 'Que o elemento está visível na tela.'],
          correct: 1,
          why: 'O teste verifica a classe do objeto em execução. Visibilidade e conteúdo dependem de verificações separadas.'
        },
        links: [
          { title: 'MDN · document.createElement', url: 'https://developer.mozilla.org/pt-BR/docs/Web/API/Document/createElement' },
          { title: 'MDN · Element.querySelector', url: 'https://developer.mozilla.org/pt-BR/docs/Web/API/Element/querySelector' }
        ],
        fact: 'Uma árvore de elementos pode ser consultada antes de entrar na página.'
      },
      {
        title: 'Eventos tipados e propagação',
        minutes: 11,
        intro: 'Um botão de estudo mostra quantas revisões você fez. O clique pode atingir o texto dentro do botão ou o próprio botão. Vamos observar o caminho do evento e fazer a contagem funcionar nos dois casos.',
        sections: [
          {
            heading: 'Deixe o navegador informar o evento',
            body: 'Ao usar `addEventListener` com um nome literal, o TypeScript consulta o mapa de eventos da interface. Um evento `keydown` permite acessar `key`. Usamos uma função anônima e deixamos o compilador inferir o tipo do parâmetro.',
            code: `const busca = document.createElement("input")
busca.value = "Generics"

busca.addEventListener("keydown", evento => {
  if (evento.key === "Enter") console.log("Busca", busca.value)
})

busca.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }))`,
            explain: 'A chamada `dispatchEvent` simula o evento e executa os ouvintes de forma síncrona. Ela permite observar a lógica sem digitar. Eventos criados pelo programa não reproduzem todas as ações padrão de um teclado real.'
          },
          {
            heading: 'Distingua a origem do ouvinte',
            body: 'O alvo original do evento aparece em `target`. Já `currentTarget` indica onde o ouvinte em execução foi instalado. Em um clique que se propaga a partir de um elemento interno, esses valores podem ser diferentes.',
            code: `const botao = document.createElement("button")
botao.type = "button"
const texto = document.createElement("span")
texto.textContent = "Revisar"
botao.append(texto)

let revisoes = 0
function contar(evento: MouseEvent): void {
  const atual = evento.currentTarget
  if (!(atual instanceof HTMLButtonElement)) return
  revisoes += 1
  texto.textContent = "Revisões: " + revisoes
  console.log(evento.target === texto, atual === botao)
}

botao.addEventListener("click", contar)
texto.click() // true, true
botao.click() // false, true
console.log(revisoes) // 2`,
            explain: 'O clique no elemento interno sobe pela árvore até o botão. Essa fase se chama borbulhamento. Em ambos os casos quem recebe o ouvinte é o botão, mesmo que a origem do evento mude.'
          },
          {
            heading: 'Encerre uma assinatura',
            body: 'Um componente que sai da tela pode precisar cancelar suas assinaturas, especialmente quando há ouvintes no documento ou em outros objetos duradouros. Guarde a referência da função para removê-la com o mesmo tipo de evento e a mesma opção de captura.',
            code: `botao.removeEventListener("click", contar)
botao.click()
console.log(revisoes) // Continua em 2`,
            explain: 'Criar uma segunda função com o mesmo corpo não recria a identidade da primeira. Para um ouvinte que deve executar apenas uma vez, também é possível passar a opção `{ once: true }`.'
          }
        ],
        exercise: 'Adicione um ouvinte de clique que zere `revisoes` e atualize o rótulo apenas no primeiro clique. Simule dois cliques e confira no console quantas vezes a função foi chamada.',
        solution: `let chamadas = 0
botao.addEventListener("click", () => {
  chamadas += 1
  revisoes = 0
  texto.textContent = "Revisões: 0"
}, { once: true })

botao.click()
botao.click()
console.log(chamadas, revisoes) // 1, 0`,
        quiz: {
          question: 'Um clique no span chegou ao ouvinte instalado no botão. O que currentTarget representa dentro desse ouvinte?',
          options: ['O span.', 'O documento inteiro.', 'O botão.'],
          correct: 2,
          why: 'O ouvinte que está executando pertence ao botão. O span foi a origem do clique e está em target.'
        },
        links: [
          { title: 'MDN · addEventListener', url: 'https://developer.mozilla.org/pt-BR/docs/Web/API/EventTarget/addEventListener' },
          { title: 'MDN · Event.currentTarget', url: 'https://developer.mozilla.org/pt-BR/docs/Web/API/Event/currentTarget' }
        ],
        fact: 'A opção once remove o ouvinte depois da primeira chamada.'
      },
      {
        title: 'Formulários e validação de entrada',
        minutes: 12,
        intro: 'Um estudante quer definir uma meta diária de 5 a 90 minutos. Vamos montar o formulário com rótulos, processar o envio e explicar como corrigir uma entrada inválida.',
        sections: [
          {
            heading: 'Prepare o formulário',
            body: 'Crie um campo numérico com limites e um botão de envio. O atributo `name` identifica a entrada ao montar um `FormData`. Um parágrafo com `role="status"` permite que tecnologias assistivas acompanhem as atualizações do resultado.',
            code: `const formulario = document.createElement("form")
const etiqueta = document.createElement("label")
const minutos = document.createElement("input")
const confirmar = document.createElement("button")
const aviso = document.createElement("p")

etiqueta.textContent = "Minutos por dia "
minutos.type = "number"
minutos.name = "duracao"
minutos.min = "5"
minutos.max = "90"
minutos.step = "1"
minutos.required = true
confirmar.type = "submit"
confirmar.textContent = "Definir meta"
aviso.setAttribute("role", "status")
etiqueta.append(minutos)
formulario.append(etiqueta, confirmar, aviso)`,
            explain: 'Os limites de um campo HTML são propriedades de texto. O valor convertido para número fica em `valueAsNumber`. Para um campo vazio, ele pode ser `NaN`.'
          },
          {
            heading: 'Separe a regra da interface',
            body: 'Use uma função pura para a regra de duração. O teste de inteiro elimina frações e valores especiais como `NaN`. Depois confira as duas extremidades inclusivas.',
            code: `function duracaoValida(n: number): boolean {
  return Number.isInteger(n) && n >= 5 && n <= 90
}

console.log(duracaoValida(minutos.valueAsNumber)) // false
console.log(duracaoValida(5), duracaoValida(90)) // true, true`,
            explain: 'Por estar isolada, a função pode ser testada sem criar um formulário. É importante repetir regras relevantes no servidor se os dados forem enviados para uma API.'
          },
          {
            heading: 'Trate o envio, inclusive pelo teclado',
            body: 'Escute `submit` no formulário para atender tanto ao botão quanto ao envio por teclado. `preventDefault` cancela a navegação padrão. Neste exemplo, despachamos o evento diretamente para exercitar o tratamento de erro no console, inclusive com um valor que a validação nativa bloquearia.',
            code: `formulario.addEventListener("submit", evento => {
  evento.preventDefault()
  const n = minutos.valueAsNumber
  aviso.textContent = duracaoValida(n)
    ? "Meta de " + n + " minutos"
    : "Use um número inteiro de 5 a 90."
})

function simularEnvio(valor: string): void {
  minutos.value = valor
  formulario.dispatchEvent(new Event("submit", { cancelable: true }))
  console.log(aviso.textContent)
}

simularEnvio("4") // Use um número inteiro de 5 a 90.
simularEnvio("25") // Meta de 25 minutos
console.log(new FormData(formulario).get("duracao")) // "25"`,
            explain: 'Um envio real por botão ou por `requestSubmit()` passa pela validação nativa. Já o evento criado manualmente chama os ouvintes sem executar essa etapa. Observe que `FormData` devolveu texto para o campo numérico.'
          }
        ],
        exercise: 'Implemente `lerMeta` a partir de um `FormData`. O método `get` pode devolver uma string, um arquivo ou `null`. Devolva um número válido ou `null`. Teste o formulário preenchido e uma entrada sem a chave esperada.',
        solution: `function lerMeta(dados: FormData): number | null {
  const bruto = dados.get("duracao")
  if (typeof bruto !== "string" || bruto.trim() === "") return null
  const valor = Number(bruto)
  return duracaoValida(valor) ? valor : null
}

console.log(lerMeta(new FormData(formulario))) // 25
console.log(lerMeta(new FormData())) // null`,
        quiz: {
          question: 'O que a propriedade valueAsNumber devolve para este campo numérico vazio?',
          options: ['NaN.', 'Uma string vazia.', 'O mínimo configurado no campo.'],
          correct: 0,
          why: 'Sem um número válido, valueAsNumber produz NaN. O teste Number.isInteger já recusa esse valor.'
        },
        links: [
          { title: 'MDN · HTMLInputElement.valueAsNumber', url: 'https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/valueAsNumber' },
          { title: 'MDN · FormData', url: 'https://developer.mozilla.org/pt-BR/docs/Web/API/FormData' }
        ],
        fact: 'O método requestSubmit executa a validação nativa do formulário antes do envio.'
      },
      {
        title: 'Armazenamento local e JSON',
        minutes: 13,
        intro: 'Vamos salvar a meta de estudo para o próximo acesso. O armazenamento pode estar bloqueado, especialmente em uma área de demonstração. O programa precisa continuar útil mesmo quando a gravação falhar.',
        sections: [
          {
            heading: 'Descreva um registro com versão',
            body: 'O `localStorage` guarda pares de chave e valor em formato de texto. Use um nome próprio para a aplicação e uma versão no registro. Assim, uma alteração futura no formato poderá ser detectada durante a leitura.',
            code: `type Preferencias = { versao: 1; minutos: number }
const chave = "for-aluno:exemplo:meta:v1"
const padrao: Preferencias = { versao: 1, minutos: 25 }

function ehPreferencia(dado: unknown): dado is Preferencias {
  return typeof dado === "object" && dado !== null
    && "versao" in dado && dado.versao === 1
    && "minutos" in dado && typeof dado.minutos === "number"
    && Number.isInteger(dado.minutos)
    && dado.minutos >= 5 && dado.minutos <= 90
}

console.log(JSON.stringify(padrao)) // {"versao":1,"minutos":25}`,
            explain: 'Armazene preferências pequenas e sem dados sigilosos. Scripts da mesma origem podem ter acesso ao mesmo espaço de armazenamento.'
          },
          {
            heading: 'Valide o texto recuperado',
            body: 'Uma chave ausente resulta em `null`. Um texto malformado lança uma exceção em `JSON.parse`. Mesmo um JSON válido pode seguir um contrato antigo. Trate cada caso antes de liberar os dados para o restante do programa.',
            code: `function decodificar(texto: string | null): Preferencias {
  if (texto === null) return padrao
  try {
    const dado: unknown = JSON.parse(texto)
    return ehPreferencia(dado) ? dado : padrao
  } catch {
    return padrao
  }
}

console.log(decodificar(null).minutos) // 25
console.log(decodificar("{").minutos) // 25
console.log(decodificar('{"versao":1,"minutos":40}').minutos) // 40`,
            explain: 'A função só decide o valor que a interface vai usar. Ela mantém intacto o texto armazenado, o que permite uma migração ou recuperação posterior.'
          },
          {
            heading: 'Separe acesso e conversão',
            body: 'Proteger apenas `JSON.parse` deixa de fora os erros de permissão e de cota. Coloque o acesso a `window.localStorage` dentro do `try`. Em caso de falha, use a configuração em memória e informe o que aconteceu.',
            code: `let atual: Preferencias = padrao
try {
  atual = decodificar(window.localStorage.getItem(chave))
} catch {
  console.log("Leitura indisponível. Usando a meta padrão.")
}

function salvarMeta(meta: Preferencias): boolean {
  try {
    window.localStorage.setItem(chave, JSON.stringify(meta))
    return true
  } catch {
    return false
  }
}

console.log("Meta inicial", atual.minutos)
atual = { versao: 1, minutos: 35 }
console.log(salvarMeta(atual) ? "Meta salva" : "Só nesta sessão")`,
            explain: 'Quando o ambiente permite gravação, rode outra vez e veja a meta inicial de 35 minutos. A persistência depende da origem e das políticas de privacidade do navegador. As operações são síncronas e convém evitar gravações grandes ou frequentes.'
          }
        ],
        exercise: 'Crie `restaurarMeta` para voltar à configuração padrão em memória e remover apenas a chave deste exemplo. Informe com um booleano se a remoção no armazenamento foi possível.',
        solution: `function restaurarMeta(): boolean {
  atual = padrao
  try {
    window.localStorage.removeItem(chave)
    return true
  } catch {
    return false
  }
}

console.log(restaurarMeta(), atual.minutos) // A meta volta a 25`,
        quiz: {
          question: 'O texto salvo é um JSON válido, mas tem versao igual a 2. O que decodificar devolve?',
          options: ['A versão 2 sem alterações.', 'A configuração padrão da versão 1.', 'Uma exceção de sintaxe.'],
          correct: 1,
          why: 'A leitura do JSON funciona. A guarda de tipo recusa a versão desconhecida, e a função escolhe o padrão.'
        },
        links: [
          { title: 'MDN · Window.localStorage', url: 'https://developer.mozilla.org/pt-BR/docs/Web/API/Window/localStorage' },
          { title: 'MDN · JSON.parse', url: 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse' }
        ],
        fact: 'O localStorage guarda texto e pode ser bloqueado pelas configurações de privacidade.'
      }
    ]
  },
  {
    title: 'Testes automatizados',
    description: 'Transforme regras em verificações repetíveis, de funções puras a tarefas assíncronas.',
    level: 'Avançado',
    lessons: [
      {
        title: 'Do contrato ao primeiro teste',
        minutes: 10,
        intro: 'Uma aula vale 10 pontos e uma revisão vale 3. Como garantir que uma mudança no cálculo preserve essa regra? Vamos construir testes com TypeScript puro. Abra uma aba limpa do Playground para cada aula e execute os trechos em sequência.',
        sections: [
          {
            heading: 'Especifique o comportamento observável',
            body: 'O contrato de uma função inclui os tipos aceitos, as condições de uso e o resultado prometido. Aqui aceitamos contagens inteiras não negativas. Esperamos a soma dos pontos por atividade. A anotação `number` sozinha não expressa todas essas condições.',
            code: `type Atividades = { aulas: number; revisoes: number }

function pontos(dados: Atividades): number {
  return dados.aulas * 10 + dados.revisoes * 3
}

console.log(pontos({ aulas: 2, revisoes: 1 })) // 23`,
            explain: 'A função é pura. O resultado depende dos argumentos e a chamada não muda dados externos. Ela pressupõe contagens válidas. Na próxima aula vamos testar uma regra que também rejeita entradas inválidas.'
          },
          {
            heading: 'Expresse a expectativa em código',
            body: 'Uma asserção compara o resultado obtido com o esperado e sinaliza uma falha quando eles divergem. Use uma mensagem que explique a regra verificada. A comparação com `Object.is` atende a estes valores primitivos.',
            code: `function conferir<T>(obtido: T, esperado: T, caso: string): void {
  if (!Object.is(obtido, esperado)) {
    throw new Error(caso + ": esperava " + esperado + ", recebi " + obtido)
  }
  console.log("Passou", caso)
}

// Preparação
const semana: Atividades = { aulas: 2, revisoes: 1 }
// Ação
const soma = pontos(semana)
// Verificação
conferir(soma, 23, "Duas aulas e uma revisão")`,
            explain: 'Escolha o resultado esperado com base na regra. Repetir dentro do teste a mesma fórmula da implementação pode duplicar o erro que o teste deveria detectar. Para objetos, Object.is compara identidade, então confira os campos relevantes separadamente.'
          },
          {
            heading: 'Prove que o teste detecta uma mudança',
            body: 'Teste uma atividade por vez para localizar falhas com precisão. Depois faça um ensaio no Playground. Troque o valor de cada revisão de 3 para 4 na função, execute e examine a primeira mensagem de erro. Restaure a regra e execute novamente.',
            code: `conferir(pontos({ aulas: 1, revisoes: 0 }), 10, "Uma aula")
conferir(pontos({ aulas: 0, revisoes: 1 }), 3, "Uma revisão")`,
            explain: 'Neste formato, lançar uma exceção interrompe a execução no primeiro problema. Na aula sobre testes parametrizados vamos coletar todas as divergências antes de informar o resultado.'
          }
        ],
        exercise: 'Acrescente um caso para uma semana sem atividades e outro para três revisões. Verifique também que `pontos` preserva a quantidade de revisões do objeto fornecido.',
        solution: `conferir(pontos({ aulas: 0, revisoes: 0 }), 0, "Semana vazia")
const somenteRevisoes: Atividades = { aulas: 0, revisoes: 3 }
conferir(pontos(somenteRevisoes), 9, "Três revisões")
conferir(somenteRevisoes.revisoes, 3, "Entrada preservada")`,
        quiz: {
          question: 'Qual expectativa ajuda a detectar uma fórmula errada em pontos?',
          options: ['Calcular o esperado chamando pontos outra vez.', 'Conferir somente se o resultado tem tipo number.', 'Fixar 23 como resultado de duas aulas e uma revisão.'],
          correct: 2,
          why: 'O número 23 foi obtido de forma independente usando a regra de pontuação. Ele permite identificar um cálculo incorreto que ainda devolva um número.'
        },
        links: [
          { title: 'TypeScript Playground', url: 'https://www.typescriptlang.org/pt/play/' },
          { title: 'MDN · Object.is', url: 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Object/is' }
        ],
        fact: 'Object.is considera NaN igual a NaN e distingue os valores 0 e -0.'
      },
      {
        title: 'Valores-limite e entradas inválidas',
        minutes: 11,
        intro: 'Uma sessão de revisão só pode durar de 5 a 90 minutos inteiros. Os enganos mais comuns costumam aparecer onde uma entrada passa de aceita a recusada. Escolha os casos de teste antes de escrever a condição.',
        sections: [
          {
            heading: 'Divida o domínio em grupos',
            body: 'Em uma partição de equivalência, agrupamos entradas para as quais esperamos o mesmo comportamento. Neste problema, há valores abaixo do mínimo, valores aceitos e valores acima do máximo. As frações e os valores numéricos especiais precisam de atenção própria.',
            code: `function aceitaDuracao(n: number): boolean {
  return Number.isInteger(n) && n >= 5 && n <= 90
}

function testarDuracao(n: number, aceita: boolean): void {
  if (aceitaDuracao(n) !== aceita) {
    throw new Error("Regra incorreta para " + String(n))
  }
  console.log("Passou", n)
}

testarDuracao(1, false)
testarDuracao(25, true)
testarDuracao(120, false)`,
            explain: 'Um representante por grupo ajuda a começar, mas esses três exemplos passariam mesmo se alguém trocasse `>= 5` por `> 5`. Precisamos observar as fronteiras.'
          },
          {
            heading: 'Teste os vizinhos do limite',
            body: 'Como o domínio aceito é inteiro, escolha o valor de cada extremidade, seu antecessor e seu sucessor. Isso revela comparações estritas indevidas e intervalos deslocados em uma unidade.',
            code: `testarDuracao(4, false)
testarDuracao(5, true)
testarDuracao(6, true)

testarDuracao(89, true)
testarDuracao(90, true)
testarDuracao(91, false)`,
            explain: 'Troque temporariamente `<= 90` por `< 90`. O caso 90 falha. Os casos 89 e 91 ainda passam, o que localiza o erro na inclusão do limite superior.'
          },
          {
            heading: 'Investigue o tipo number',
            body: 'Uma fração dentro do intervalo ajuda a revelar a ausência de `Number.isInteger`. Uma entrada mal convertida pode resultar em `NaN`. Verifique os dois comportamentos e inclua também um valor infinito.',
            code: `testarDuracao(30.5, false)
testarDuracao(Number("trinta"), false)
testarDuracao(Infinity, false)`,
            explain: 'Uma bateria de testes cobre apenas as situações escolhidas. Registre o motivo de cada grupo de entradas para que a próxima pessoa saiba o que ainda precisa investigar.'
          }
        ],
        exercise: 'Crie `aceitaNota` para notas inteiras de 0 a 10, inclusive. Teste os dois extremos, os vizinhos externos e uma fração que ficaria dentro do intervalo.',
        solution: `function aceitaNota(n: number): boolean {
  return Number.isInteger(n) && n >= 0 && n <= 10
}

function testarNota(n: number, esperado: boolean): void {
  if (aceitaNota(n) !== esperado) throw new Error("Nota: " + n)
}

testarNota(-1, false)
testarNota(0, true)
testarNota(10, true)
testarNota(11, false)
testarNota(7.5, false)
console.log("Notas verificadas")`,
        quiz: {
          question: 'Qual caso distingue a condição n >= 5 da condição n > 5?',
          options: ['5.', '4.', '6.'],
          correct: 0,
          why: 'As duas condições recusam 4 e aceitam 6. Exatamente no valor 5, apenas a condição inclusiva aceita a entrada.'
        },
        links: [
          { title: 'TypeScript Playground', url: 'https://www.typescriptlang.org/pt/play/' },
          { title: 'MDN · Number.isInteger', url: 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Number/isInteger' }
        ],
        fact: 'O número 5.0 passa em Number.isInteger porque seu valor não tem parte fracionária.'
      },
      {
        title: 'Testes parametrizados',
        minutes: 12,
        intro: 'Uma tela mostra o percentual de aulas concluídas. Precisamos verificar arredondamento, curso vazio, progresso parcial e conclusão. Uma tabela tipada permite aplicar a mesma verificação a todos esses casos.',
        sections: [
          {
            heading: 'Defina as colunas da tabela',
            body: 'Neste contrato, as contagens são inteiras e satisfazem `0 ≤ feitas ≤ total`. Um curso sem aulas mostra 0%. Para os demais, arredondamos o percentual ao inteiro mais próximo. A expressão `satisfies` verifica o formato dos registros preservando a inferência da expressão.',
            code: `type Caso = {
  nome: string
  feitas: number
  total: number
  esperado: number
}

const casos = [
  { nome: "Vazio", feitas: 0, total: 0, esperado: 0 },
  { nome: "Início", feitas: 0, total: 8, esperado: 0 },
  { nome: "Um terço", feitas: 1, total: 3, esperado: 33 },
  { nome: "Dois terços", feitas: 2, total: 3, esperado: 67 },
  { nome: "Completo", feitas: 8, total: 8, esperado: 100 }
] satisfies Caso[]`,
            explain: 'Se um registro usar `esperado: "33"`, o compilador vai indicar o tipo incompatível. Uma expectativa numericamente errada, porém, só aparece ao confrontar o resultado com a regra.'
          },
          {
            heading: 'Execute a mesma regra em cada linha',
            body: 'Passe a função de cálculo como argumento para poder comparar implementações. Transforme cada divergência em uma mensagem descritiva. O retorno de um array de falhas permite observar todos os casos antes de interromper a execução.',
            code: `type Calculo = (feitas: number, total: number) => number

function verificar(linhas: readonly Caso[], calcular: Calculo): string[] {
  const falhas: string[] = []
  for (const c of linhas) {
    const valor = calcular(c.feitas, c.total)
    if (valor !== c.esperado) {
      falhas.push(c.nome + ": esperava " + c.esperado + ", recebi " + valor)
    }
  }
  return falhas
}

const percentual: Calculo = (feitas, total) =>
  total === 0 ? 0 : Math.round(100 * feitas / total)

const erros = verificar(casos, percentual)
if (erros.length) throw new Error(erros.join("\\n"))
console.log(casos.length, "casos passaram")`,
            explain: 'A tabela descreve os exemplos. A função de verificação percorre os dados. A função de cálculo continua livre de detalhes sobre os testes.'
          },
          {
            heading: 'Compare duas implementações',
            body: 'Substitua apenas o arredondamento. Qual linha percebe a diferença? Verifique a lista de mensagens antes de ler a explicação.',
            code: `const truncado: Calculo = (feitas, total) =>
  total === 0 ? 0 : Math.floor(100 * feitas / total)

console.log(verificar(casos, truncado))`,
            explain: 'A linha “Dois terços” acusa 66 em vez de 67. O caso “Um terço” produz 33 com as duas estratégias. A diversidade de entradas é o que permite distinguir as implementações.'
          }
        ],
        exercise: 'Acrescente os casos de 1 em 8 e 3 em 8 sem modificar o array original. Verifique que a implementação com `Math.round` passa em todos os casos e que a versão com `Math.floor` falha em três deles.',
        solution: `const ampliados: Caso[] = [
  ...casos,
  { nome: "Um oitavo", feitas: 1, total: 8, esperado: 13 },
  { nome: "Três oitavos", feitas: 3, total: 8, esperado: 38 }
]

if (verificar(ampliados, percentual).length !== 0) {
  throw new Error("Arredondamento inesperado")
}
if (verificar(ampliados, truncado).length !== 3) {
  throw new Error("Esperava três divergências")
}
console.log("Comparação concluída")`,
        quiz: {
          question: 'Por que o caso de dois terços é útil nesta tabela?',
          options: ['Ele verifica a divisão por zero.', 'Ele distingue arredondar ao inteiro mais próximo de arredondar para baixo.', 'Ele confirma que os argumentos são inteiros em tempo de compilação.'],
          correct: 1,
          why: 'Dois terços de 100 resultam em aproximadamente 66,67. O valor arredondado é 67 e o piso é 66.'
        },
        links: [
          { title: 'TypeScript · Operador satisfies', url: 'https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html#the-satisfies-operator' },
          { title: 'MDN · Math.round', url: 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Math/round' }
        ],
        fact: 'Uma tabela de testes pode ser reutilizada para comparar duas versões da mesma função.'
      },
      {
        title: 'Testes de operações assíncronas',
        minutes: 13,
        intro: 'Uma função busca uma meta de estudo em um serviço. Queremos testar sucesso, dados inválidos e serviço indisponível, sem depender da internet ou de esperar alguns segundos para adivinhar se a operação terminou.',
        sections: [
          {
            heading: 'Receba a fonte de dados por parâmetro',
            body: 'A função de negócio só precisa de uma operação que devolva uma promessa. Ao recebê-la como parâmetro, podemos fornecer uma versão controlada para cada cenário. Esse modo de organizar o código é uma forma de injeção de dependência.',
            code: `type Consultar = () => Promise<unknown>

async function obterMeta(consultar: Consultar): Promise<number> {
  const dado = await consultar()
  if (typeof dado !== "number" || !Number.isInteger(dado) || dado <= 0) {
    throw new RangeError("Meta inválida")
  }
  return dado
}

const normal: Consultar = async () => 25
const formatoErrado: Consultar = async () => "25"
const indisponivel: Consultar = async () => {
  throw new Error("Serviço indisponível")
}`,
            explain: 'As funções simulam três respostas previsíveis. Se a fonte rejeitar a promessa, a rejeição atravessa `await`. Se a fonte devolver um valor de tipo incorreto, a validação produz o próprio erro.'
          },
          {
            heading: 'Verifique se a rejeição aconteceu',
            body: 'Um teste de rejeição precisa falhar quando a operação termina com sucesso. Posicione a falha do teste depois do bloco `catch`. Assim, a própria mensagem do teste nunca será confundida com a exceção esperada.',
            code: `async function esperarErro(
  executar: () => Promise<unknown>,
  corresponde: (erro: unknown) => boolean
): Promise<void> {
  try {
    await executar()
  } catch (erro: unknown) {
    if (!corresponde(erro)) throw erro
    return
  }
  throw new Error("A operação deveria rejeitar a promessa")
}`,
            explain: 'A função `corresponde` permite comparar o tipo, a mensagem ou a identidade do erro. Se aparecer uma falha inesperada, o teste a propaga para preservar o diagnóstico original.'
          },
          {
            heading: 'Espere pelo término da bateria',
            body: 'Use `await` em cada verificação e anuncie o sucesso depois da última. A função que inicia a bateria também precisa observar a promessa devolvida, para que uma falha não passe despercebida.',
            code: `async function testarMetas(): Promise<void> {
  const minutos = await obterMeta(normal)
  if (minutos !== 25) throw new Error("Meta diferente de 25")

  await esperarErro(
    () => obterMeta(formatoErrado),
    erro => erro instanceof RangeError && erro.message === "Meta inválida"
  )
  await esperarErro(
    () => obterMeta(indisponivel),
    erro => erro instanceof Error && erro.message === "Serviço indisponível"
  )
}

testarMetas().then(
  () => console.log("Os três testes passaram"),
  erro => console.error("Falha nos testes", erro)
)`,
            explain: 'Sem um dos `await`, a promessa da bateria poderia ser cumprida antes de uma das verificações terminar. Esperar a promessa que representa o trabalho é mais confiável do que escolher uma duração fixa para o teste.'
          }
        ],
        exercise: 'Simule uma fonte que rejeita com um objeto `Error` criado por você. Confirme que `obterMeta` preserva exatamente a mesma instância do erro.',
        solution: `const falhaOriginal = new Error("Conexão interrompida")
const falhar: Consultar = async () => { throw falhaOriginal }

esperarErro(
  () => obterMeta(falhar),
  recebido => recebido === falhaOriginal
).then(
  () => console.log("A mesma instância foi preservada"),
  erro => console.error("Falha", erro)
)`,
        quiz: {
          question: 'O que pode acontecer se uma verificação assíncrona for iniciada sem await e sua promessa for ignorada?',
          options: ['O TypeScript aguarda automaticamente.', 'Ela sempre termina antes da próxima instrução.', 'A bateria pode anunciar sucesso antes de detectar a falha.'],
          correct: 2,
          why: 'A execução segue após criar a promessa. É preciso aguardar ou encadear a operação para que seu resultado participe do teste.'
        },
        links: [
          { title: 'MDN · await', url: 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Operators/await' },
          { title: 'MDN · Promise.then', url: 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Promise/then' }
        ],
        fact: 'Uma função async sempre devolve uma promessa, até quando retorna um número diretamente.'
      }
    ]
  },
  {
    title: 'Projeto integrador',
    description: 'Monte e teste um gestor de tarefas de estudo com interface e armazenamento local.',
    level: 'Avançado',
    lessons: [
      {
        title: 'Defina as regras das tarefas',
        minutes: 12,
        intro: 'Vamos construir um gestor de estudos que cadastra tarefas, marca conclusões e recupera o plano em outro acesso. Este projeto é cumulativo. Os exemplos das quatro aulas formam um único programa, em ordem. As soluções dos exercícios são extensões opcionais. O Playground permite acompanhar o programa pelo console.',
        sections: [
          {
            heading: 'Escolha o que precisa ser lembrado',
            body: 'Cada tarefa tem um título e uma indicação de conclusão. Nesta primeira versão os títulos são únicos, ignorando espaços nas extremidades e diferenças entre letras maiúsculas e minúsculas. Como não há edição do título, podemos usá-lo como identificador. Se o produto passar a permitir renomear tarefas, vale adotar um identificador independente.',
            code: `type Tarefa = Readonly<{ titulo: string; feita: boolean }>
type Plano = readonly Tarefa[]

function chaveTitulo(titulo: string): string {
  return titulo.trim().normalize("NFC").toLocaleLowerCase("pt-BR")
}

function cadastrar(plano: Plano, entrada: string): Plano {
  const titulo = entrada.trim()
  const chave = chaveTitulo(titulo)
  if (!chave || plano.some(t => chaveTitulo(t.titulo) === chave)) {
    return plano
  }
  return [...plano, { titulo, feita: false }]
}`,
            explain: 'A normalização Unicode NFC ajuda a comparar grafias equivalentes de letras acentuadas. Guardamos o título com sua capitalização original. Uma entrada recusada devolve a referência anterior, comportamento que a interface usará para dar retorno ao estudante.'
          },
          {
            heading: 'Troque a situação de uma tarefa',
            body: 'A ação de alternar inverte o estado da tarefa encontrada. O método `map` cria um novo array e a cópia com spread preserva os campos do objeto original. Separe o cálculo do progresso para que a interface e os testes usem a mesma regra.',
            code: `function alternar(plano: Plano, titulo: string): Plano {
  const chave = chaveTitulo(titulo)
  return plano.map(t => chaveTitulo(t.titulo) === chave
    ? { ...t, feita: !t.feita }
    : t
  )
}

function situacao(plano: Plano): string {
  const feitas = plano.filter(t => t.feita).length
  return feitas + " de " + plano.length + " concluídas"
}`,
            explain: 'O progresso é derivado das tarefas. Salvar também um contador criaria outro valor que precisaríamos manter sincronizado a cada mudança.'
          },
          {
            heading: 'Ensaie uma sessão de estudo',
            body: 'Cadastre uma tarefa, tente repeti-la e alterne seu estado. Compare a situação inicial com a nova para verificar se a função preservou a versão anterior.',
            code: `const inicio = cadastrar([], "  Revisar tipos  ")
const repetida = cadastrar(inicio, "REVISAR TIPOS")
const concluida = alternar(inicio, "Revisar tipos")

console.log(inicio === repetida) // true
console.log(situacao(inicio)) // 0 de 1 concluídas
console.log(situacao(concluida)) // 1 de 1 concluídas`,
            explain: 'A igualdade por referência só funciona como sinal de recusa porque `cadastrar` foi escrita com esse contrato. Em uma nova implementação, os testes precisarão preservar essa garantia ou a interface deverá receber um resultado explícito.'
          }
        ],
        exercise: 'Crie uma função `pendentes` que produza os títulos das tarefas ainda abertas na ordem de cadastro. Use `concluida` e adicione “Praticar DOM” para testar.',
        solution: `function pendentes(plano: Plano): string[] {
  return plano.filter(t => !t.feita).map(t => t.titulo)
}

const listaMista = cadastrar(concluida, "Praticar DOM")
console.log(pendentes(listaMista)) // ["Praticar DOM"]`,
        quiz: {
          question: 'Por que “ Revisar tipos ” e “REVISAR TIPOS” representam uma única tarefa neste projeto?',
          options: ['A função chaveTitulo normaliza os dois textos antes de comparar.', 'O método some ignora diferenças de caixa automaticamente.', 'Readonly impede textos repetidos.'],
          correct: 0,
          why: 'A chave remove espaços externos, normaliza a representação Unicode e converte o texto para minúsculas segundo a localidade escolhida.'
        },
        links: [
          { title: 'TypeScript Handbook · Tipos de objeto', url: 'https://www.typescriptlang.org/docs/handbook/2/objects.html' },
          { title: 'MDN · Array.some', url: 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Array/some' }
        ],
        fact: 'Calcular o progresso a partir das tarefas evita salvar uma segunda versão da mesma informação.'
      },
      {
        title: 'Renderize o plano e trate as ações',
        minutes: 16,
        intro: 'Acrescente o código desta aula às regras anteriores. Vamos criar a interface inteira com o DOM. Uma função cuidará da lista e outra ligará os eventos ao estado do gestor. Não é preciso escrever um arquivo HTML.',
        sections: [
          {
            heading: 'Transforme tarefas em elementos',
            body: 'Cada tarefa recebe uma caixa de seleção dentro de um rótulo. O título entra como texto e a caixa recebe o estado atual. A função `aoAlternar` é um callback. Ela comunica a ação ao gestor sem obrigar a lista a conhecer o restante da aplicação.',
            code: `function renderizar(
  lista: HTMLUListElement,
  plano: Plano,
  aoAlternar: (titulo: string) => void
): void {
  lista.replaceChildren()
  for (const tarefa of plano) {
    const item = document.createElement("li")
    const rotulo = document.createElement("label")
    const caixa = document.createElement("input")
    caixa.type = "checkbox"
    caixa.checked = tarefa.feita
    caixa.addEventListener("change", () => aoAlternar(tarefa.titulo))
    rotulo.append(caixa, " " + tarefa.titulo)
    item.append(rotulo)
    lista.append(item)
  }
}`,
            explain: 'Limpar a lista antes de montar os itens evita duplicações. Para preservar o foco do teclado, reservaremos a reconstrução da lista para o cadastro. Ao marcar uma tarefa, o navegador já atualiza a caixa correspondente.'
          },
          {
            heading: 'Conecte eventos, estado e resultado',
            body: 'Cada chamada de `criarGestor` terá seu próprio estado, preservado pelas funções internas. O parâmetro opcional `salvar` prepara a integração com o armazenamento. Uma gravação recusada deve gerar um aviso sem impedir que a pessoa continue estudando.',
            code: `function criarGestor(inicial: Plano, salvar?: (p: Plano) => boolean) {
  let plano = inicial
  const raiz = document.createElement("section")
  const form = document.createElement("form")
  const rotulo = document.createElement("label")
  const campo = document.createElement("input")
  const botao = document.createElement("button")
  const lista = document.createElement("ul")
  const aviso = document.createElement("p")

  rotulo.append("Nova tarefa ", campo)
  botao.type = "submit"
  botao.textContent = "Adicionar"
  aviso.setAttribute("role", "status")
  form.append(rotulo, botao)
  raiz.append(form, lista, aviso)

  function aplicar(proximo: Plano): void {
    plano = proximo
    const falhou = salvar && !salvar(plano)
    aviso.textContent = situacao(plano) + (falhou ? " · Só nesta sessão" : "")
  }

  function mudar(titulo: string): void {
    aplicar(alternar(plano, titulo))
  }

  form.addEventListener("submit", evento => {
    evento.preventDefault()
    const proximo = cadastrar(plano, campo.value)
    if (proximo === plano) {
      aviso.textContent = "Digite uma tarefa nova e não vazia."
      campo.focus()
      return
    }
    aplicar(proximo)
    renderizar(lista, plano, mudar)
    campo.value = ""
    campo.focus()
  })

  renderizar(lista, plano, mudar)
  aviso.textContent = situacao(plano)
  return { raiz, form, campo, lista, aviso, ler: () => plano }
}`,
            explain: 'A criação mostra os dados iniciais sem gravá-los. A função `aplicar` só roda após uma mudança aceita. O método `ler` acessa a versão atual de `plano` por meio de um fechamento léxico, também chamado de closure.'
          },
          {
            heading: 'Faça um cadastro programático',
            body: 'Monte uma instância de demonstração em memória. Dispare o evento de envio e observe os nós gerados. O exemplo funciona mesmo se a interface do Playground não exibir a árvore criada.',
            code: `function enviar(app: ReturnType<typeof criarGestor>, titulo: string): void {
  app.campo.value = titulo
  app.form.dispatchEvent(new Event("submit", { cancelable: true }))
}

const demonstracao = criarGestor([])
enviar(demonstracao, "Estudar eventos")
console.log(demonstracao.lista.textContent?.trim()) // Estudar eventos
console.log(demonstracao.aviso.textContent) // 0 de 1 concluídas`,
            explain: 'O tipo utilitário `ReturnType` acompanha o retorno da fábrica do gestor. Ao usar uma instância separada para a demonstração, mantemos as tarefas de exemplo fora do armazenamento real.'
          }
        ],
        exercise: 'Crie uma segunda instância com `inicio`. Tente cadastrar o mesmo título em letras maiúsculas. Confira o aviso e prove que a lista continua com um único item e que a demonstração anterior permaneceu intacta.',
        solution: `const segunda = criarGestor(inicio)
enviar(segunda, "REVISAR TIPOS")
console.log(segunda.aviso.textContent)
console.log(segunda.lista.childElementCount) // 1
console.log(demonstracao.ler()[0]?.titulo) // Estudar eventos`,
        quiz: {
          question: 'Por que criarGestor devolve ler como uma função em vez de devolver apenas o valor inicial de plano?',
          options: ['Para transformar as tarefas em JSON.', 'Para impedir que o usuário faça um cadastro.', 'Para consultar a versão atualizada da variável depois de novas ações.'],
          correct: 2,
          why: 'O fechamento léxico mantém acesso à variável interna, que passa a apontar para outro array quando uma alteração é aplicada.'
        },
        links: [
          { title: 'MDN · Closures', url: 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide/Closures' },
          { title: 'MDN · Element.replaceChildren', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Element/replaceChildren' }
        ],
        fact: 'O método append aceita nós e strings. Uma string entra na árvore como texto.'
      },
      {
        title: 'Persista o plano no navegador',
        minutes: 15,
        intro: 'Continue no mesmo programa. Agora vamos recuperar o plano salvo e conectar a interface ao documento. O projeto deve funcionar também em ambientes que bloqueiam o acesso ao armazenamento local.',
        sections: [
          {
            heading: 'Confirme a estrutura e as regras',
            body: 'Um array de objetos com títulos e booleanos ainda pode conter duplicatas. Verifique cada item e acompanhe as chaves já vistas em um `Set`. Para aceitar a lista toda, todos os registros precisam seguir o mesmo contrato usado no cadastro.',
            code: `function ehTarefa(valor: unknown): valor is Tarefa {
  return typeof valor === "object" && valor !== null
    && "titulo" in valor && typeof valor.titulo === "string"
    && valor.titulo.length > 0 && valor.titulo === valor.titulo.trim()
    && "feita" in valor && typeof valor.feita === "boolean"
}

function ehPlano(valor: unknown): valor is Plano {
  if (!Array.isArray(valor)) return false
  const vistas = new Set<string>()
  for (const item of valor) {
    if (!ehTarefa(item)) return false
    const chave = chaveTitulo(item.titulo)
    if (vistas.has(chave)) return false
    vistas.add(chave)
  }
  return true
}`,
            explain: 'Um título repetido poderia fazer uma única ação alternar duas tarefas. A validação do conjunto protege essa regra, mesmo que um dado tenha sido alterado fora do gestor.'
          },
          {
            heading: 'Isole o armazenamento atrás de duas operações',
            body: 'O gestor só precisa ler e escrever textos. Use `Pick` para descrever essas duas operações. Se a leitura falhar ou os dados estiverem corrompidos, comece uma sessão em memória e preserve a cópia anterior. Se apenas a gravação falhar, mantenha as alterações atuais na tela.',
            code: `type Repositorio = Pick<Storage, "getItem" | "setItem">
const chavePlano = "for-aluno:projeto:plano:v1"

function conectar(repo: Repositorio) {
  try {
    const texto = repo.getItem(chavePlano)
    const dados: unknown = texto === null ? [] : JSON.parse(texto)
    if (!ehPlano(dados)) throw new Error("Plano inválido")

    return criarGestor(dados, plano => {
      try {
        repo.setItem(chavePlano, JSON.stringify(plano))
        return true
      } catch {
        return false
      }
    })
  } catch {
    const temporario = criarGestor([], () => false)
    temporario.aviso.textContent = "Leitura indisponível. Só nesta sessão."
    return temporario
  }
}`,
            explain: 'Uma chave ausente é normal no primeiro acesso. Uma leitura inválida merece tratamento diferente. Nesta versão, a sessão temporária deixa o conteúdo antigo intacto para uma recuperação posterior.'
          },
          {
            heading: 'Monte a aplicação no documento',
            body: 'A leitura da própria propriedade `localStorage` pode falhar por uma política de privacidade. Este adaptador adia o acesso até que os métodos sejam chamados dentro dos blocos protegidos. Acrescente a interface à página e confira a mensagem inicial no console.',
            code: `const navegador: Repositorio = {
  getItem: chave => window.localStorage.getItem(chave),
  setItem: (chave, valor) => window.localStorage.setItem(chave, valor)
}

const gestor = conectar(navegador)
document.body?.append(gestor.raiz)
console.log("Gestor de estudos", gestor.aviso.textContent)`,
            explain: 'Em uma página de navegador, adicione uma tarefa, marque a caixa e recarregue. Se a origem permitir persistência, a tarefa continuará marcada. No Playground, a área de execução pode estar oculta ou isolada. A próxima aula simula a reabertura sem depender dessas permissões.'
          }
        ],
        exercise: 'Construa um repositório em memória com `Map<string, string>`. Abra o gestor, cadastre “Ler sobre testes” e crie outro gestor com o mesmo repositório. Confira a recuperação do título sem alterar os dados do navegador.',
        solution: `const dadosLocais = new Map<string, string>()
const memoria: Repositorio = {
  getItem: chave => dadosLocais.get(chave) ?? null,
  setItem: (chave, valor) => { dadosLocais.set(chave, valor) }
}

const primeiraSessao = conectar(memoria)
enviar(primeiraSessao, "Ler sobre testes")
const reaberto = conectar(memoria)
console.log(reaberto.ler()[0]?.titulo) // Ler sobre testes`,
        quiz: {
          question: 'O que acontece se o registro existente contiver dois títulos equivalentes?',
          options: ['O gestor apaga todos os registros da origem.', 'O plano é recusado e abre uma sessão temporária sem sobrescrever a cópia antiga.', 'O gestor conclui as duas tarefas automaticamente.'],
          correct: 1,
          why: 'A guarda ehPlano detecta a chave repetida. O ramo de recuperação usa uma função de gravação que apenas informa falha.'
        },
        links: [
          { title: 'MDN · Set', url: 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Set' },
          { title: 'MDN · Storage', url: 'https://developer.mozilla.org/pt-BR/docs/Web/API/Storage' }
        ],
        fact: 'Um Set guarda cada chave uma única vez, o que ajuda a reconhecer tarefas repetidas.'
      },
      {
        title: 'Teste a experiência completa',
        minutes: 15,
        intro: 'Finalize o projeto simulando as ações de um estudante. Vamos cadastrar, concluir, fechar e reabrir um plano. Também precisamos garantir que uma falha de gravação preserve o trabalho da sessão.',
        sections: [
          {
            heading: 'Prepare um ambiente isolado',
            body: 'Use um repositório em memória para que cada execução comece com dados conhecidos. As verificações devem observar o estado das tarefas e a interface renderizada. A função de asserção ajuda o compilador a reconhecer quando uma busca encontrou o elemento esperado.',
            code: `function exigir(condicao: unknown, mensagem: string): asserts condicao {
  if (!condicao) throw new Error(mensagem)
}

function criarMemoria(): Repositorio {
  const dados = new Map<string, string>()
  return {
    getItem: chave => dados.get(chave) ?? null,
    setItem: (chave, valor) => { dados.set(chave, valor) }
  }
}

const bancoTeste = criarMemoria()
const teste = conectar(bancoTeste)
enviar(teste, "  Estudar DOM  ")
enviar(teste, "estudar dom")
exigir(teste.lista.childElementCount === 1, "Duplicata aceita")
exigir(teste.ler()[0]?.titulo === "Estudar DOM", "Título incorreto")`,
            explain: 'As duas chamadas de envio exercitam o tratamento do formulário e a regra de duplicidade. Verificar o texto e a quantidade de elementos ajuda a identificar divergências entre os dados e a tela.'
          },
          {
            heading: 'Marque a tarefa e reabra o plano',
            body: 'Localize a caixa pelo seletor de tag. Para simular a alteração mesmo com a árvore fora do documento, marque a propriedade e dispare um evento `change`. Em seguida, crie uma nova instância com o mesmo repositório.',
            code: `const caixaTeste = teste.lista.querySelector("input")
exigir(caixaTeste, "A tarefa precisa de uma caixa de seleção")
caixaTeste.checked = true
caixaTeste.dispatchEvent(new Event("change"))

exigir(teste.ler()[0]?.feita, "A conclusão não chegou ao estado")
exigir(teste.aviso.textContent === "1 de 1 concluídas", "Progresso errado")

const retorno = conectar(bancoTeste)
exigir(retorno.lista.querySelector("input")?.checked, "Conclusão perdida")
exigir(retorno.ler()[0]?.titulo === "Estudar DOM", "Título perdido")
console.log("Cadastro, conclusão e reabertura passaram")`,
            explain: 'A segunda instância precisa ler o texto salvo, interpretá-lo, validar o plano e renderizar uma nova caixa marcada. Assim, o teste verifica a integração das partes, inclusive o caminho de volta dos dados.'
          },
          {
            heading: 'Force uma falha de gravação',
            body: 'Um repositório de teste pode lançar uma exceção de propósito. Confira se a pessoa recebe um aviso e se a tarefa continua na tela. É importante verificar as duas coisas para evitar perda silenciosa de trabalho.',
            code: `const semEspaco = conectar({
  getItem: () => null,
  setItem: () => { throw new Error("Cota esgotada") }
})
enviar(semEspaco, "Revisar funções")

exigir(semEspaco.ler().length === 1, "A tarefa sumiu")
exigir(semEspaco.lista.childElementCount === 1, "A tela ficou vazia")
exigir(semEspaco.aviso.textContent?.includes("Só nesta sessão"), "Faltou aviso")
console.log("Os testes do gestor passaram!")`,
            explain: 'Ao concluir, você terá um programa com regras independentes do DOM, interface acessível por rótulos, armazenamento substituível e testes repetíveis. Os eventos simulados cobrem a lógica. Em uma página visível, complete a revisão navegando pelo formulário e pelas caixas com teclado.'
          }
        ],
        exercise: 'Simule uma leitura de JSON corrompido. Conte as tentativas de escrita no repositório, cadastre uma tarefa temporária e prove que o texto antigo não foi sobrescrito.',
        solution: `let gravacoes = 0
const corrompido = conectar({
  getItem: () => "{",
  setItem: () => { gravacoes += 1 }
})

enviar(corrompido, "Estudar recuperação")
exigir(corrompido.ler().length === 1, "Sessão temporária falhou")
exigir(gravacoes === 0, "A cópia antiga sofreu uma escrita")
console.log("Recuperação verificada")`,
        quiz: {
          question: 'Por que o teste abre uma segunda instância com o mesmo repositório?',
          options: ['Para conferir que os dados foram gravados, recuperados e renderizados outra vez.', 'Para aumentar a quantidade de tarefas cadastradas.', 'Para usar duas vezes a mesma caixa do DOM.'],
          correct: 0,
          why: 'A primeira instância pode manter o estado apenas em memória. Uma segunda instância precisa realmente recuperar os dados salvos para exibir a conclusão.'
        },
        links: [
          { title: 'MDN · EventTarget.dispatchEvent', url: 'https://developer.mozilla.org/pt-BR/docs/Web/API/EventTarget/dispatchEvent' },
          { title: 'TypeScript · Funções de asserção', url: 'https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html#assertion-functions' }
        ],
        fact: 'Um teste de integração verifica a colaboração entre partes como formulário, estado e gravação.'
      }
    ]
  }
]
