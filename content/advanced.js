export const advanced = [
  {
    title: 'Tipos avançados',
    description: 'Derive tipos de modelos existentes e detecte inconsistências antes de executar o código.',
    level: 'Avançado',
    lessons: [
      {
        title: 'Tipos utilitários',
        minutes: 10,
        intro: 'O formulário de cadastro, a tela de perfil e a atualização de uma conta usam partes diferentes dos mesmos dados. Vamos declarar a conta uma única vez e derivar os contratos de cada operação.',
        sections: [
          {
            heading: 'Escolha os campos de cada tela',
            body: '`Pick<T, K>` seleciona as chaves listadas em `K`. Já `Omit<T, K>` mantém os campos que sobraram após a exclusão de `K`. Para uma tela pública, uma lista explícita com `Pick` pode ser mais segura. Se alguém adicionar um campo privado à conta, ele continuará fora do tipo público.',
            code: `type Conta = {
  id: number
  nome: string
  email: string
}

type Perfil = Pick<Conta, "id" | "nome">
type Cadastro = Omit<Conta, "id">

const cadastro: Cadastro = {
  nome: "Iara",
  email: "iara@example.org"
}`,
            explain: 'O cadastro omite o identificador porque o servidor vai criá-lo. Se o tipo de `email` mudar em `Conta`, a mudança também chegará a `Cadastro`.'
          },
          {
            heading: 'Modele uma edição parcial',
            body: '`Partial<T>` deixa as propriedades opcionais. Combiná-lo com `Pick` permite definir exatamente quais campos a interface de edição oferece. `Readonly<T>` ajuda a impedir alterações diretas nas propriedades do objeto recebido.',
            code: `type Edicao = Partial<Pick<Conta, "nome" | "email">>

function renomear(
  conta: Readonly<Conta>,
  nome: string
): Conta {
  return { ...conta, nome }
}

const mudanca: Edicao = { nome: "Iara Lima" }
const original: Conta = { id: 3, ...cadastro }
const copia = renomear(original, "Iara Lima")`,
            explain: 'A cópia preserva o objeto original. `Readonly` é superficial e só atua na verificação de tipos. A execução de JavaScript continua sujeita às regras normais de mutação.'
          },
          {
            heading: 'Veja o limite da anotação',
            body: 'Na tipagem estrutural, uma variável com campos extras pode atender a um contrato menor. Para enviar apenas os dados públicos, construa um objeto com as propriedades autorizadas.',
            code: `const vista: Perfil = original
console.log(Object.keys(vista)) // id, nome, email

function publicar({ id, nome }: Conta): Perfil {
  return { id, nome }
}
console.log(Object.keys(publicar(original))) // id, nome`,
            explain: 'A anotação mudou as operações que o compilador permite sobre `vista`. O objeto apontado pela variável continua com os três campos.'
          }
        ],
        exercise: 'Crie o tipo `AlterarEmail`. Ele deve permitir a ausência de `email` e impedir a atribuição direta a esse campo depois da criação. Use `Conta` como ponto de partida.',
        solution: `type AlterarEmail = Readonly<Partial<Pick<Conta, "email">>>
const pedido: AlterarEmail = {}
const outro: AlterarEmail = { email: "novo@example.org" }
// outro.email = "x" // O compilador rejeita a escrita.`,
        quiz: {
          question: 'Uma variável do tipo Conta foi atribuída a uma variável anotada como Perfil. O que aconteceu com o e-mail no objeto original?',
          options: ['Foi apagado automaticamente.', 'Continuou presente em memória.', 'Foi substituído por undefined.'],
          correct: 1,
          why: 'Tipos utilitários só descrevem formas de dados. Omitir uma chave na anotação não remove o valor correspondente durante a execução.'
        },
        links: [{ title: 'TypeScript Handbook · Utility Types', url: 'https://www.typescriptlang.org/docs/handbook/utility-types.html' }],
        fact: 'Readonly protege contra escritas no compilador. Para congelar um objeto, existe Object.freeze.'
      },
      {
        title: 'Tipos mapeados',
        minutes: 11,
        intro: 'Imagine um formulário que mostra um erro por campo. Se o modelo ganhar uma propriedade, queremos que o tipo dos erros acompanhe a mudança automaticamente.',
        sections: [
          {
            heading: 'Percorra as chaves de um tipo',
            body: '`keyof T` produz a união das chaves conhecidas de `T`. Em um tipo mapeado, `[K in keyof T]` cria uma propriedade para cada uma dessas chaves. Cada propriedade pode receber um tipo novo.',
            code: `type Inscricao = {
  nome: string
  idade: number
}

type Erros<T> = {
  [K in keyof T]?: string
}

const erros: Erros<Inscricao> = {
  idade: "Informe uma idade positiva."
}`,
            explain: 'As chaves possíveis são `"nome" | "idade"`. O modificador `?` permite omitir campos sem erros. A idade é numérica no formulário, mas a mensagem de erro é uma string.'
          },
          {
            heading: 'Consulte o tipo de cada campo',
            body: 'A expressão `T[K]` recupera o tipo da propriedade visitada. Isso permite exigir que o validador de idade receba um número e o de nome receba uma string. O modificador `-?` torna obrigatória cada propriedade do mapa.',
            code: `type Validadores<T> = {
  [K in keyof T]-?: (valor: T[K]) => boolean
}

const validar: Validadores<Inscricao> = {
  nome: texto => texto.trim().length > 0,
  idade: n => Number.isInteger(n) && n > 0
}

console.log(validar.idade(18)) // true
console.log(validar.nome("  ")) // false`,
            explain: 'Cada função ganha o tipo correto por contexto. Se adicionarmos `email` a `Inscricao`, o compilador vai apontar a falta do validador correspondente.'
          },
          {
            heading: 'Reconheça um mapeamento pronto',
            body: 'Quando você já conhece o conjunto de chaves e todas elas apontam para o mesmo tipo de valor, `Record<K, V>` expressa essa relação diretamente.',
            code: `type Etapa = "cadastro" | "revisao" | "fim"
const rotulos: Record<Etapa, string> = {
  cadastro: "Seus dados",
  revisao: "Confira",
  fim: "Tudo certo"
}`,
            explain: 'Aqui a união é finita. Uma etapa esquecida gera um erro no objeto de rótulos. Um dicionário com chaves de texto arbitrárias exige cuidado adicional ao consultar uma chave ausente.'
          }
        ],
        exercise: 'Crie `CamposVisitados<T>` com uma propriedade booleana obrigatória para cada chave de `T`. Aplique o novo tipo a `Inscricao`.',
        solution: `type CamposVisitados<T> = {
  [K in keyof T]-?: boolean
}

const visitados: CamposVisitados<Inscricao> = {
  nome: true,
  idade: false
}`,
        quiz: {
          question: 'Em Validadores<Inscricao>, que tipo ocupa a posição T[K] quando K vale "idade"?',
          options: ['"idade"', 'boolean', 'number'],
          correct: 2,
          why: 'O acesso indexado Inscricao["idade"] consulta o tipo do valor da propriedade, que é number.'
        },
        links: [{ title: 'TypeScript Handbook · Mapped Types', url: 'https://www.typescriptlang.org/docs/handbook/2/mapped-types.html' }],
        fact: 'Os modificadores -? e -readonly removem restrições ao transformar um tipo.'
      },
      {
        title: 'Tipos condicionais e infer',
        minutes: 13,
        intro: 'Uma biblioteca recebe tanto uma lista de itens quanto um item isolado. Como descrever o tipo de um único item nos dois casos? Um tipo condicional permite responder a essa pergunta em tempo de compilação.',
        sections: [
          {
            heading: 'Teste a compatibilidade',
            body: 'Em `T extends U ? A : B`, o compilador escolhe `A` se um valor de `T` puder ser atribuído a `U`. Caso contrário, escolhe `B`. Aqui `extends` faz um teste de compatibilidade estrutural.',
            code: `type Forma<T> = T extends readonly unknown[]
  ? "lista"
  : "unidade"

type Um = Forma<number>          // "unidade"
type Varios = Forma<string[]>    // "lista"
type Par = Forma<readonly [1, 2]> // "lista"`,
            explain: 'O padrão de leitura aceita listas mutáveis e somente leitura. O teste ocorre sobre o tipo informado e não gera uma condição no código JavaScript.'
          },
          {
            heading: 'Capture parte da estrutura',
            body: 'A palavra `infer` declara uma variável de tipo dentro do padrão que estamos testando. Se o padrão combinar com o argumento, podemos usar a parte capturada no ramo verdadeiro.',
            code: `type Item<T> = T extends ReadonlyArray<infer E>
  ? E
  : T

type A = Item<string[]>           // string
type B = Item<number>             // number
type C = Item<readonly [1, "a"]>  // 1 | "a"
type D = Item<number[][]>         // number[]`,
            explain: 'A variável `E` representa o elemento. Em uma tupla heterogênea, ela representa a união dos elementos possíveis. A regra remove apenas uma camada de lista.'
          },
          {
            heading: 'Observe a distribuição sobre uniões',
            body: 'Um condicional cujo lado esquerdo é um parâmetro de tipo isolado se distribui pelos integrantes de uma união. Para testar a união inteira de uma vez, coloque os dois lados em tuplas de um elemento.',
            code: `type Misto = Forma<string[] | number>
// "lista" | "unidade"

type SoListas<T> = [T] extends [readonly unknown[]]
  ? true
  : false

type Resultado = SoListas<string[] | number> // false`,
            explain: 'No primeiro caso, cada integrante passa pelo teste. No segundo, o número impede que a união inteira seja compatível com listas.'
          }
        ],
        exercise: 'Crie `Conteudo<T>` para extrair o campo `dados` de objetos com essa chave obrigatória. Use `never` quando o campo estiver ausente. Teste com uma união de sucesso e falha.',
        solution: `type Conteudo<T> = T extends { dados: infer Valor }
  ? Valor
  : never

type Resposta = { dados: string[] } | { erro: string }
type Dados = Conteudo<Resposta> // string[] | never vira string[]`,
        quiz: {
          question: 'Qual é o resultado de Item<boolean[][]> com a definição usada na aula?',
          options: ['boolean[]', 'boolean', 'never'],
          correct: 0,
          why: 'O elemento da lista externa ainda é uma lista de booleanos. Seria preciso repetir a transformação para remover outra camada.'
        },
        links: [{ title: 'TypeScript Handbook · Conditional Types', url: 'https://www.typescriptlang.org/docs/handbook/2/conditional-types.html' }],
        fact: 'O tipo utilitário ReturnType usa infer para capturar o retorno de uma função.'
      },
      {
        title: 'Nomes de eventos com template literals',
        minutes: 11,
        intro: 'Quando o título de um livro muda, a interface precisa receber o novo texto. Vamos gerar os nomes dos eventos a partir do modelo e manter cada nome associado ao tipo certo de valor.',
        sections: [
          {
            heading: 'Combine fragmentos de texto',
            body: 'Um template literal de tipo usa crases para construir tipos literais de string. Se uma posição recebe uma união, o compilador considera cada alternativa. Duas posições com duas alternativas cada produzem até quatro combinações.',
            code: `type Campo = "titulo" | "paginas"
type Acao = "alterado" | "validado"
type Evento = \`\${Campo}:\${Acao}\`

const evento: Evento = "titulo:alterado"
// "preco:alterado" ficaria fora da união.`,
            explain: 'Quando o número de combinações cresce muito, aumenta também o trabalho de verificação. Reserve esse recurso para conjuntos pequenos e bem definidos.'
          },
          {
            heading: 'Associe um valor a cada evento',
            body: 'A cláusula `as` remapeia as chaves de um tipo mapeado. Usamos `keyof T & string` para selecionar as chaves textuais. A função vinculada à nova chave recebe o tipo original de `T[K]`.',
            code: `type Ficha = { titulo: string; paginas: number }

type Ouvintes<T> = {
  [K in keyof T & string as \`\${K}:alterado\`]:
    (novoValor: T[K]) => void
}

const ouvintes: Ouvintes<Ficha> = {
  "titulo:alterado": texto => console.log(texto.trim()),
  "paginas:alterado": n => console.log(n.toFixed(0))
}

ouvintes["paginas:alterado"](208) // 208`,
            explain: 'Renomear `paginas` no modelo torna o evento antigo inválido. A chamada também passa por verificação. Um valor textual como `"208"` seria recusado para esse evento.'
          }
        ],
        exercise: 'Use `Capitalize` para gerar as chaves `lerTitulo` e `lerPaginas` a partir de `Ficha`. Cada propriedade deve ser uma função sem parâmetros que devolva o valor do campo.',
        solution: `type Leitores<T> = {
  [K in keyof T & string as \`ler\${Capitalize<K>}\`]: () => T[K]
}

const ler: Leitores<Ficha> = {
  lerTitulo: () => "Dom Casmurro",
  lerPaginas: () => 208
}`,
        quiz: {
          question: 'Se Ficha ganhar o campo digital do tipo boolean, o que muda no contrato Ouvintes<Ficha>?',
          options: ['O novo evento recebe sempre uma string.', 'Surge o evento digital:alterado com um valor booleano.', 'É preciso editar Ouvintes para que o campo apareça.'],
          correct: 1,
          why: 'O tipo mapeado percorre todas as chaves textuais de Ficha e usa T[K] para obter cada tipo de valor.'
        },
        links: [{ title: 'TypeScript Handbook · Template Literal Types', url: 'https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html' }],
        fact: 'Capitalize<"livro"> produz o tipo literal "Livro" sem executar JavaScript.'
      }
    ]
  },
  {
    title: 'Módulos e APIs',
    description: 'Separe arquivos, coordene tarefas assíncronas e valide dados recebidos de serviços.',
    level: 'Avançado',
    lessons: [
      {
        title: 'Organização com import e export',
        minutes: 12,
        intro: 'Vamos criar um programa com dois arquivos. Um módulo define o contrato e calcula quantas páginas faltam. O outro escolhe os dados de entrada e apresenta o resultado.',
        sections: [
          {
            heading: 'Defina a interface pública do módulo',
            body: 'Em uma pasta nova, crie `leitura.ts` com o trecho a seguir. Uma declaração com `export` fica disponível para os módulos que a importarem. Os demais nomes permanecem internos ao arquivo.',
            code: `// leitura.ts
export type Leitura = {
  total: number
  lidas: number
}

function limitar(valor: number): number {
  return Math.max(0, valor)
}

export function restantes(livro: Leitura): number {
  return limitar(livro.total - livro.lidas)
}`,
            explain: 'O cálculo usa `limitar` para evitar uma contagem negativa. Podemos alterar essa implementação interna sem mudar os nomes que outros arquivos usam.'
          },
          {
            heading: 'Separe tipos de valores',
            body: 'Crie `app.ts` na mesma pasta. `import type` deixa explícito que o símbolo só é necessário para a verificação. A função `restantes`, por sua vez, precisa existir na execução do programa.',
            code: `// app.ts
import type { Leitura } from "./leitura.js"
import { restantes } from "./leitura.js"

const atual: Leitura = { total: 180, lidas: 45 }
console.log(restantes(atual)) // 135`,
            explain: 'Neste fluxo, o Node vai executar os arquivos JavaScript emitidos pelo compilador. Por isso o caminho termina em `.js`. Com a resolução NodeNext, o TypeScript consegue encontrar o arquivo de origem `leitura.ts` correspondente.'
          },
          {
            heading: 'Compile e execute os dois arquivos',
            body: 'Com Node.js 22 ou mais recente e npm disponíveis, abra o terminal na pasta dos dois arquivos, sem um `tsconfig.json`. Para reproduzir o exemplo com módulos ES, configure o pacote e compile o arquivo de entrada. O compilador seguirá as importações.',
            language: 'bash',
            code: `npm init -y
npm pkg set type=module
npm install --save-dev typescript@5.9
npx tsc app.ts --module nodenext --target es2022 --strict --outDir dist
node dist/app.js`,
            explain: 'O terminal deve mostrar `135`. Abra `dist/app.js` e procure pelo nome `Leitura`. Essa importação desapareceu, enquanto a função continua disponível.'
          }
        ],
        exercise: 'Adicione a função exportada `percentual` a `leitura.ts` e chame-a em `app.ts`. Considere o total zero como 0% e limite o resultado ao intervalo de 0 a 100.',
        solution: `// Acrescente em leitura.ts
export function percentual({ total, lidas }: Leitura): number {
  if (total <= 0) return 0
  return Math.min(100, limitar(lidas / total * 100))
}

// Acrescente em app.ts
import { percentual } from "./leitura.js"
console.log(percentual(atual)) // 25`,
        quiz: {
          question: 'Por que a função restantes precisa de uma importação de valor?',
          options: ['Porque o nome da função começa com letra minúscula.', 'Porque ela é usada em dois arquivos.', 'Porque a chamada precisa da implementação em tempo de execução.'],
          correct: 2,
          why: 'O compilador apaga importações exclusivas de tipos. Para chamar uma função em JavaScript, é preciso carregar seu valor.'
        },
        links: [{ title: 'TypeScript Handbook · Modules', url: 'https://www.typescriptlang.org/docs/handbook/2/modules.html' }],
        fact: 'O TypeScript segue as importações para descobrir quais arquivos entram na compilação.'
      },
      {
        title: 'Promessas e concorrência',
        minutes: 11,
        intro: 'Uma tela precisa buscar o título de um livro e a quantidade de exemplares disponíveis. Os dois pedidos são independentes. É possível iniciá-los juntos e combinar os resultados quando estiverem prontos.',
        sections: [
          {
            heading: 'Leia o contrato de uma promessa',
            body: 'Uma `Promise<T>` representa uma operação que pode estar pendente, ser cumprida com um valor do tipo `T` ou ser rejeitada. O parâmetro `T` descreve o sucesso. Vamos simular as respostas para que o exemplo funcione sem internet.',
            code: `function buscarTitulo(): Promise<string> {
  return Promise.resolve("O Cortiço")
}

function buscarEstoque(): Promise<number> {
  return Promise.resolve(3)
}

const destaque = buscarTitulo().then(titulo => titulo.toUpperCase())
destaque.then(texto => console.log(texto)) // O CORTIÇO`,
            explain: 'O método `then` agenda a transformação e devolve uma nova promessa. Mesmo com a resposta já disponível, o callback será executado após o trecho síncrono atual.'
          },
          {
            heading: 'Combine tarefas independentes',
            body: 'As chamadas dentro do array iniciam as operações. `Promise.all` aguarda o sucesso de todas e preserva a ordem das posições, mesmo que a segunda operação termine primeiro.',
            code: `const consulta = Promise.all([buscarTitulo(), buscarEstoque()])

consulta
  .then(([titulo, quantidade]) => {
    console.log(titulo, quantidade.toFixed(0))
  })
  .catch((erro: unknown) => {
    console.error("Falha na consulta", erro)
  })`,
            explain: 'O TypeScript infere uma tupla com `string` na primeira posição e `number` na segunda. Se uma promessa for rejeitada, o resultado combinado também será rejeitado. As demais operações podem continuar em andamento.'
          },
          {
            heading: 'Preserve resultados parciais',
            body: 'Se for útil mostrar o título mesmo quando o estoque falhar, use `Promise.allSettled`. Cada posição passa a conter uma união discriminada por `status`.',
            code: `const falha = Promise.reject<number>(new Error("Sem estoque"))

Promise.allSettled([buscarTitulo(), falha]).then(resultados => {
  for (const item of resultados) {
    if (item.status === "fulfilled") {
      console.log(item.value)
    } else {
      console.log("Dado indisponível")
    }
  }
})`,
            explain: 'A verificação de `status` libera o acesso a `value` apenas nos resultados bem-sucedidos. Um item rejeitado continua representado na lista.'
          }
        ],
        exercise: 'Inicie as duas consultas com `Promise.all` e produza uma nova promessa de texto com o título e a quantidade, como em “O Cortiço (3 disponíveis)”. Trate uma possível rejeição.',
        solution: `const resumo = Promise.all([buscarTitulo(), buscarEstoque()])
  .then(([nome, qtd]) => nome + " (" + qtd + " disponíveis)")
  .catch(() => "Consulta indisponível")

resumo.then(texto => console.log(texto))`,
        quiz: {
          question: 'O segundo pedido terminou antes do primeiro. Onde estará o resultado do segundo pedido em Promise.all?',
          options: ['Na segunda posição.', 'Na primeira posição.', 'Em uma posição escolhida pelo tempo de resposta.'],
          correct: 0,
          why: 'A ordem de entrada define as posições dos valores de sucesso. A ordem de conclusão das operações pode ser diferente.'
        },
        links: [
          { title: 'MDN · Promise', url: 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Promise' },
          { title: 'MDN · Promise.allSettled', url: 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled' }
        ],
        fact: 'Uma rejeição em Promise.all não cancela automaticamente as outras operações.'
      },
      {
        title: 'Requisições com async e await',
        minutes: 12,
        intro: 'Vamos ler uma resposta HTTP e distinguir uma falha de rede, um erro informado pelo servidor e um corpo de resposta inválido. Os exemplos funcionam no navegador ou em Node.js recente.',
        sections: [
          {
            heading: 'Espere pelo dado no ponto de uso',
            body: 'Uma função `async` devolve uma promessa. Dentro dela, `await` suspende aquela execução até a operação terminar. Outras tarefas do ambiente continuam avançando. Vamos começar com uma resposta simulada para observar cada etapa.',
            code: `async function simular(): Promise<Response> {
  return new Response('{"titulo":"Iracema"}', { status: 200 })
}

async function lerJSON(resposta: Response): Promise<unknown> {
  if (!resposta.ok) {
    throw new Error("HTTP " + resposta.status)
  }
  const corpo: unknown = await resposta.json()
  return corpo
}`,
            explain: 'O método `json()` lê o corpo e interpreta o texto. Uma resposta com JSON malformado causa uma rejeição. O tipo `unknown` exige que a estrutura seja verificada antes de usar seus campos.'
          },
          {
            heading: 'Trate as falhas junto à interface',
            body: 'O bloco `try` pode incluir várias operações com `await`. Se uma delas rejeitar, o fluxo segue para `catch`. Um valor lançado pode ter qualquer tipo, por isso verificamos `instanceof Error` antes de ler sua mensagem.',
            code: `async function mostrar(): Promise<void> {
  try {
    const resposta = await simular()
    const dados = await lerJSON(resposta)
    console.log(dados)
  } catch (erro: unknown) {
    const mensagem = erro instanceof Error
      ? erro.message
      : "Falha inesperada"
    console.error(mensagem)
  } finally {
    console.log("Consulta encerrada")
  }
}

void mostrar()`,
            explain: 'Troque `status: 200` por `status: 404` na simulação e execute de novo. O bloco `finally` roda nos dois cenários e pode, por exemplo, desligar um indicador de carregamento.'
          },
          {
            heading: 'Conecte uma API real',
            body: 'A função `fetch` retorna uma promessa de `Response`. Uma falha de rede pode rejeitá-la. Um código HTTP como 404 costuma produzir uma resposta válida para o protocolo, então a aplicação precisa conferir `ok`.',
            code: `async function consultar(url: string): Promise<unknown> {
  const resposta = await fetch(url)
  return lerJSON(resposta)
}

// Exemplo que depende de internet
// consultar("https://jsonplaceholder.typicode.com/posts/1")
//   .then(console.log).catch(console.error)`,
            explain: 'A função `lerJSON` aceita tanto a resposta artificial quanto a real. Essa separação permite testar o tratamento de erros sem depender da disponibilidade do serviço.'
          }
        ],
        exercise: 'Simule uma resposta HTTP 200 cujo corpo contém apenas o texto `incompleto`. Chame `lerJSON` e mostre “JSON inválido” quando o erro for de sintaxe. Preserve os demais erros.',
        solution: `async function testarCorpo(): Promise<void> {
  try {
    await lerJSON(new Response("incompleto"))
  } catch (erro: unknown) {
    if (erro instanceof SyntaxError) {
      console.log("JSON inválido")
      return
    }
    throw erro
  }
}

testarCorpo().catch(console.error)`,
        quiz: {
          question: 'Por que conferir resposta.ok antes de ler o corpo?',
          options: ['Para converter a resposta automaticamente em JSON.', 'Porque fetch pode entregar uma resposta com status HTTP 404.', 'Porque await sempre devolve undefined.'],
          correct: 1,
          why: 'Receber a resposta já pode cumprir a promessa de fetch. O campo ok indica se o código HTTP está entre 200 e 299.'
        },
        links: [
          { title: 'MDN · Usando a Fetch API', url: 'https://developer.mozilla.org/pt-BR/docs/Web/API/Fetch_API/Using_Fetch' },
          { title: 'MDN · Funções async', url: 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Statements/async_function' }
        ],
        fact: 'O corpo de uma Response é um fluxo. Depois de consumido, uma segunda leitura pode falhar.'
      },
      {
        title: 'Validação de dados externos',
        minutes: 13,
        intro: 'O servidor enviou uma idade como texto, embora o contrato esperasse um número. O compilador só conhece o código do cliente. Precisamos conferir o valor que realmente chegou.',
        sections: [
          {
            heading: 'Comece com unknown',
            body: 'Uma asserção como `as Pessoa` pede ao compilador que aceite uma hipótese. A asserção desaparece no JavaScript emitido. Ao receber JSON, comece com `unknown` e transforme a hipótese em verificações executáveis.',
            code: `type Pessoa = { nome: string; idade: number }

const recebido: unknown = JSON.parse(
  '{"nome":"Ana","idade":"19"}'
)

// (recebido as Pessoa).idade.toFixed(0)
// A chamada acima falharia porque a idade é texto.`,
            explain: 'Um JSON pode ser sintaticamente válido e, ainda assim, incompatível com o contrato da aplicação. São duas etapas de validação diferentes.'
          },
          {
            heading: 'Escreva uma guarda de tipo',
            body: 'O predicado `valor is Pessoa` informa ao TypeScript como refinar o argumento se a função devolver `true`. A verificação vai da estrutura geral aos campos específicos. O operador `in` só entra depois de descartarmos os valores incompatíveis com objetos.',
            code: `function ehPessoa(valor: unknown): valor is Pessoa {
  return typeof valor === "object"
    && valor !== null
    && "nome" in valor
    && typeof valor.nome === "string"
    && "idade" in valor
    && typeof valor.idade === "number"
}

if (ehPessoa(recebido)) {
  console.log(recebido.idade.toFixed(0))
} else {
  console.log("Formato incompatível")
}`,
            explain: 'O compilador confia no predicado declarado. Se a função esquecer de verificar um campo, o programa pode passar na checagem de tipos e falhar ao executar. Teste também os dados inválidos.'
          },
          {
            heading: 'Separe formato e regra de negócio',
            body: 'Depois de confirmar os tipos, aplique as regras da aplicação. Uma idade de `-1` é numérica e, ainda assim, inadequada para o cadastro. Uma função que retorna o objeto validado ou lança um erro deixa essa fronteira explícita.',
            code: `function aceitarPessoa(valor: unknown): Pessoa {
  if (!ehPessoa(valor)) throw new Error("Formato incompatível")
  if (!Number.isInteger(valor.idade) || valor.idade < 0) {
    throw new Error("Idade inválida")
  }
  const nome = valor.nome.trim()
  if (nome.length === 0) throw new Error("Nome vazio")
  return { nome, idade: valor.idade }
}`,
            explain: 'Construir um objeto de saída também permite descartar campos extras. A partir desse ponto, as demais funções podem trabalhar com o contrato conhecido.'
          }
        ],
        exercise: 'Escreva uma função que receba uma lista desconhecida e devolva um array de pessoas validadas com `aceitarPessoa`. Recuse a entrada inteira se ela não for uma lista ou se qualquer item for inválido.',
        solution: `function aceitarLista(valor: unknown): Pessoa[] {
  if (!Array.isArray(valor)) throw new Error("Esperava uma lista")
  return valor.map(aceitarPessoa)
}

console.log(aceitarLista([{ nome: " Beatriz ", idade: 20 }]))`,
        quiz: {
          question: 'O que acontece ao aplicar “as Pessoa” a um JSON com idade textual?',
          options: ['O JavaScript converte a idade para número.', 'O TypeScript consulta o servidor para verificar o contrato.', 'A asserção muda a visão do compilador e a idade continua textual.'],
          correct: 2,
          why: 'A asserção de tipo desaparece na compilação. A validação de dados externos depende de condições executadas de fato.'
        },
        links: [{ title: 'TypeScript Handbook · Predicados de tipo', url: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html#using-type-predicates' }],
        fact: 'Desde os primeiros dias do JavaScript, typeof null devolve "object".'
      }
    ]
  },
  {
    title: 'Catálogo de livros',
    description: 'Construa um catálogo de livros com importação de JSON, busca e testes automatizados.',
    level: 'Avançado',
    lessons: [
      {
        title: 'Modele o catálogo de livros',
        minutes: 12,
        intro: 'O desafio é criar um catálogo que aceite livros em JSON, evite identificadores repetidos e mostre o progresso de leitura. Nas quatro aulas, acrescente os exemplos na ordem em um único arquivo `catalogo.ts` ou na mesma aba do Playground. As soluções dos exercícios são opcionais.',
        sections: [
          {
            heading: 'Traduza os requisitos em tipos',
            body: 'Cada livro tem um identificador numérico, um título e uma indicação de leitura. Os novos livros entram como pendentes. Vamos fornecer esse estado na criação em vez de pedir que a pessoa o informe. Use o modo estrito e o alvo ES2022 no Playground.',
            code: `type Livro = Readonly<{
  id: number
  titulo: string
  lido: boolean
}>

type NovoLivro = Omit<Livro, "lido">
type Catalogo = readonly Livro[]

const vazio: Catalogo = []`,
            explain: 'Omitir `lido` separa o contrato de entrada do modelo armazenado. Como as propriedades de `Livro` são primitivas, o uso de `Readonly` e de um array somente leitura cobre todos os dados do modelo contra escritas diretas verificadas pelo compilador.'
          },
          {
            heading: 'Devolva um resultado explícito',
            body: 'Um identificador duplicado é um resultado previsto. Modele sucesso e falha como uma união discriminada. No sucesso, devolva uma nova lista. Na falha, explique o motivo e deixe o catálogo original intacto. Esta função pressupõe que os campos de entrada já foram validados.',
            code: `type Resultado =
  | { ok: true; catalogo: Catalogo }
  | { ok: false; motivo: "duplicado" | "formato" | "json" }

function adicionar(lista: Catalogo, novo: NovoLivro): Resultado {
  if (lista.some(item => item.id === novo.id)) {
    return { ok: false, motivo: "duplicado" }
  }
  const livro: Livro = {
    id: novo.id,
    titulo: novo.titulo,
    lido: false
  }
  return { ok: true, catalogo: [...lista, livro] }
}`,
            explain: 'O método `some` pode percorrer todos os livros. A cópia do array também custa tempo proporcional à quantidade de itens. Chamamos esse custo de linear, ou `O(n)`. A cópia preserva os objetos dos livros antigos por referência.'
          },
          {
            heading: 'Experimente o primeiro cadastro',
            body: 'Use um objeto conhecido para conferir o comportamento da função. O teste do campo `ok` garante que a lista só seja acessada no ramo de sucesso.',
            code: `const primeiro = adicionar(vazio, { id: 1, titulo: "Iracema" })

if (primeiro.ok) {
  console.log(primeiro.catalogo.length) // 1
  console.log(vazio.length) // 0
} else {
  console.log(primeiro.motivo)
}`,
            explain: 'O array inicial continua vazio. Essa propriedade será útil para repetir os testes em qualquer ordem sem que um caso altere os dados de outro.'
          }
        ],
        exercise: 'Tente adicionar outro livro com o identificador 1 ao catálogo de `primeiro`. Mostre o motivo da recusa e confira se o número de livros continua igual a 1.',
        solution: `if (primeiro.ok) {
  const repetido = adicionar(primeiro.catalogo, {
    id: 1,
    titulo: "Outro livro"
  })
  if (!repetido.ok) console.log(repetido.motivo) // duplicado
  console.log(primeiro.catalogo.length) // 1
}`,
        quiz: {
          question: 'Por que usar o campo ok antes de acessar resultado.catalogo?',
          options: ['Porque só o ramo de sucesso possui catalogo.', 'Porque ok converte um array em objeto.', 'Porque arrays readonly não podem ser lidos diretamente.'],
          correct: 0,
          why: 'O campo literal ok discrimina os dois formatos de Resultado. No ramo de falha, o dado disponível é motivo.'
        },
        links: [
          { title: 'TypeScript Playground', url: 'https://www.typescriptlang.org/play/' },
          { title: 'TypeScript Handbook · ReadonlyArray', url: 'https://www.typescriptlang.org/docs/handbook/2/objects.html#the-readonlyarray-type' }
        ],
        fact: 'Copiar um array com spread cria outra lista e mantém as referências dos objetos internos.'
      },
      {
        title: 'Importe e valide livros em JSON',
        minutes: 13,
        intro: 'Continue no arquivo da aula anterior. A função de cadastro já detecta duplicatas. Agora crie a porta de entrada dos dados externos, separando texto inválido, formato incorreto e duplicidade.',
        sections: [
          {
            heading: 'Defina o que é um cadastro válido',
            body: 'Neste catálogo, o identificador deve ser um inteiro positivo representável com segurança em JavaScript. O título precisa conter pelo menos um caractere além de espaços. Vamos aceitar campos extras na entrada e copiar apenas os campos úteis.',
            code: `function ehNovoLivro(dado: unknown): dado is NovoLivro {
  return typeof dado === "object"
    && dado !== null
    && !Array.isArray(dado)
    && "id" in dado
    && typeof dado.id === "number"
    && Number.isSafeInteger(dado.id)
    && dado.id > 0
    && "titulo" in dado
    && typeof dado.titulo === "string"
    && dado.titulo.trim().length > 0
}`,
            explain: 'O operador `&&` avalia os testes da esquerda para a direita e para ao encontrar um resultado falso. Isso permite consultar o título com `trim` somente depois de confirmar que ele é uma string.'
          },
          {
            heading: 'Decodifique, valide e cadastre',
            body: 'Acrescente a função abaixo. Mantenha o bloco `try` restrito à operação de interpretação do JSON para evitar que uma falha de lógica no cadastro seja classificada como um erro de sintaxe.',
            code: `function importar(lista: Catalogo, texto: string): Resultado {
  let dado: unknown
  try {
    dado = JSON.parse(texto)
  } catch {
    return { ok: false, motivo: "json" }
  }

  if (!ehNovoLivro(dado)) {
    return { ok: false, motivo: "formato" }
  }

  return adicionar(lista, {
    id: dado.id,
    titulo: dado.titulo.trim()
  })
}`,
            explain: 'Observe como a função reaproveita a regra de duplicidade da aula anterior. A normalização do título acontece uma única vez, antes de armazenar o livro.'
          },
          {
            heading: 'Compare entradas parecidas',
            body: 'Rode o programa e compare os quatro resultados. O texto incompleto falha antes de qualquer regra de negócio. Já um identificador entre aspas chega à validação como string.',
            code: `console.log(importar(vazio, "{")) // motivo "json"
console.log(importar(vazio, '{"id":"2","titulo":"A"}')) // "formato"
console.log(importar(vazio, '{"id":2,"titulo":"   "}')) // "formato"

const entrada = '{"id":2,"titulo":"  O Cortiço  ","lido":true}'
console.log(importar(vazio, entrada)) // O Cortiço, lido false`,
            explain: 'O campo extra `lido` foi ignorado. A regra do sistema garante que todos os títulos recém-cadastrados entrem como pendentes.'
          }
        ],
        exercise: 'Crie um dicionário que associe cada motivo de falha a uma mensagem em português. Extraia o conjunto de motivos de `Resultado` para que o compilador avise quando uma nova falha precisar de mensagem.',
        solution: `type Falha = Extract<Resultado, { ok: false }>
const mensagens: Record<Falha["motivo"], string> = {
  json: "Confira a sintaxe do JSON.",
  formato: "Informe um identificador e um título válidos.",
  duplicado: "Este identificador já está em uso."
}

const tentativa = importar(vazio, "null")
if (!tentativa.ok) console.log(mensagens[tentativa.motivo])`,
        quiz: {
          question: 'Qual é o resultado de importar um JSON válido com título composto apenas de espaços?',
          options: ['Falha com motivo json.', 'Sucesso com título vazio.', 'Falha com motivo formato.'],
          correct: 2,
          why: 'A sintaxe é válida, mas o título fica vazio após trim. A guarda de tipo rejeita a entrada antes do cadastro.'
        },
        links: [
          { title: 'TypeScript Playground', url: 'https://www.typescriptlang.org/play/' },
          { title: 'MDN · Number.isSafeInteger', url: 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Number/isSafeInteger' }
        ],
        fact: 'Os inteiros de 1 até 9.007.199.254.740.991 têm representação exata no tipo number.'
      },
      {
        title: 'Busque títulos e acompanhe a leitura',
        minutes: 14,
        intro: 'Acrescente as próximas funções ao mesmo arquivo. O catálogo agora precisa localizar títulos mesmo sem acentos, marcar livros como lidos e calcular o percentual de leitura.',
        sections: [
          {
            heading: 'Normalize os dois lados da busca',
            body: 'A palavra “Cortiço” contém uma cedilha. A normalização Unicode `NFD` separa muitas letras de suas marcas combinantes. Remover essas marcas e converter para minúsculas permite buscar por “cortico”. A transformação vale apenas para a comparação.',
            code: `function chaveBusca(texto: string): string {
  return texto.trim()
    .normalize("NFD")
    .replace(/\\p{M}/gu, "")
    .toLocaleLowerCase("pt-BR")
}

function buscar(lista: Catalogo, termo: string): Catalogo {
  const chave = chaveBusca(termo)
  return lista.filter(livro =>
    chaveBusca(livro.titulo).includes(chave)
  )
}`,
            explain: 'A expressão regular seleciona marcas Unicode. Ela funciona com o alvo ES2022 deste projeto. Como toda string contém a string vazia, pesquisar apenas espaços devolve todos os livros. O título exibido conserva a grafia original.'
          },
          {
            heading: 'Atualize o estado sem alterar a origem',
            body: 'Use `map` para devolver um novo array. Só o livro com o identificador solicitado precisa receber uma nova versão. As outras referências continuam válidas porque tratamos os livros como valores de leitura.',
            code: `function marcarLido(lista: Catalogo, id: number): Catalogo {
  return lista.map(livro =>
    livro.id === id ? { ...livro, lido: true } : livro
  )
}`,
            explain: 'Marcar o mesmo livro duas vezes deixa os dados no mesmo estado de leitura. Chamamos essa propriedade de idempotência. Os arrays criados em cada chamada ainda possuem identidades diferentes.'
          },
          {
            heading: 'Calcule uma informação derivada',
            body: 'O percentual pode ser reconstruído a partir do catálogo. Calculá-lo sob demanda evita manter um segundo valor sincronizado com os dados. Escolhemos mostrar 0% quando a lista está vazia.',
            code: `function progresso(lista: Catalogo): number {
  if (lista.length === 0) return 0
  const lidos = lista.filter(livro => livro.lido).length
  return Math.round(100 * lidos / lista.length)
}

const exemplo: Catalogo = [
  { id: 1, titulo: "Iracema", lido: false },
  { id: 2, titulo: "O Cortiço", lido: false }
]
const atualizado = marcarLido(exemplo, 2)
console.log(buscar(atualizado, "CORTICO")) // O Cortiço
console.log(progresso(exemplo)) // 0
console.log(progresso(atualizado)) // 50`,
            explain: 'Cada operação visita a lista uma vez. O método `filter` cria uma lista temporária na contagem. Para catálogos grandes, um contador em um laço pode evitar essa alocação.'
          }
        ],
        exercise: 'Escreva `pendentes` para buscar apenas os títulos ainda não lidos. Use `buscar` e aceite um termo opcional que, por padrão, devolva todos os pendentes.',
        solution: `function pendentes(lista: Catalogo, termo = ""): Catalogo {
  return buscar(lista, termo).filter(livro => !livro.lido)
}

console.log(pendentes(atualizado)) // Apenas Iracema
console.log(pendentes(atualizado, "cortico")) // []`,
        quiz: {
          question: 'Depois de chamar marcarLido(exemplo, 2), qual é o progresso da variável exemplo?',
          options: ['50%, pois o segundo livro mudou.', '0%, pois a chamada devolve uma nova lista.', '100%, pois map sempre visita os dois livros.'],
          correct: 1,
          why: 'A função copia o objeto que precisa mudar e produz outro array. O catálogo original mantém os dois livros pendentes.'
        },
        links: [
          { title: 'TypeScript Playground', url: 'https://www.typescriptlang.org/play/' },
          { title: 'MDN · String.normalize', url: 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/String/normalize' }
        ],
        fact: 'Em Unicode, “ç” pode ser um único caractere ou um “c” combinado com uma cedilha.'
      },
      {
        title: 'Teste o catálogo de ponta a ponta',
        minutes: 15,
        intro: 'Finalize o arquivo com testes executáveis. A checagem de tipos garante que as chamadas respeitem seus contratos. Os testes permitem conferir se as regras de cadastro, pesquisa e leitura produzem os resultados esperados.',
        sections: [
          {
            heading: 'Transforme requisitos em verificações',
            body: 'Crie uma pequena função de asserção para interromper o programa com uma mensagem se alguma condição falhar. A assinatura `asserts condicao` informa que, se a função retornar normalmente, a condição é verdadeira. Isso habilita o refinamento dos resultados nos próximos trechos.',
            code: `function conferir(condicao: boolean, mensagem: string): asserts condicao {
  if (!condicao) throw new Error(mensagem)
}

conferir(progresso(vazio) === 0, "Lista vazia deve indicar 0%")

const invalido = importar(vazio, "{")
conferir(!invalido.ok && invalido.motivo === "json", "JSON inválido")

const ausente = importar(vazio, '{"id":1}')
conferir(!ausente.ok && ausente.motivo === "formato", "Falta o título")`,
            explain: 'O primeiro teste cobre uma situação de fronteira. Os dois seguintes distinguem falhas de sintaxe e de estrutura, uma diferença importante para orientar quem usa o catálogo.'
          },
          {
            heading: 'Exercite o fluxo real',
            body: 'Agora conecte os módulos lógicos do projeto em um teste de integração. Cadastre dois títulos, tente repetir um deles e marque uma leitura. Confira também se os dados anteriores continuam intactos.',
            code: `const a = importar(vazio, '{"id":1,"titulo":"Iracema"}')
conferir(a.ok, "O primeiro livro deveria entrar")

const b = importar(a.catalogo, entrada)
conferir(b.ok, "O segundo livro deveria entrar")
conferir(b.catalogo.length === 2, "Esperava dois livros")

const repeticao = importar(b.catalogo, entrada)
conferir(!repeticao.ok && repeticao.motivo === "duplicado", "ID repetido")

const final = marcarLido(b.catalogo, 2)
conferir(progresso(final) === 50, "Esperava uma leitura entre duas")
conferir(progresso(b.catalogo) === 0, "O original foi alterado")

const encontrados = buscar(final, "cortico")
conferir(encontrados.length === 1, "A busca deveria achar um livro")
conferir(encontrados[0]?.titulo === "O Cortiço", "Grafia incorreta")
console.log("Todos os testes passaram!")`,
            explain: 'A variável `entrada` vem da segunda aula do projeto. Ela inclui um campo extra e espaços no título. O teste cobre a limpeza do texto e confirma que o campo extra não marcou o livro como lido.'
          },
          {
            heading: 'Demonstre que o teste detecta um erro',
            body: 'Execute o arquivo no Playground e procure a mensagem final. Depois troque temporariamente `lido: false` por `lido: true` na criação do livro dentro de `adicionar`. O código continua bem tipado, mas o teste do percentual deve falhar. Restaure o valor correto e rode novamente.',
            explain: 'Esse ensaio confirma que os testes protegem um comportamento observável. Para expandir o projeto, separe dados, funções do catálogo e testes em arquivos com importações explícitas, como no módulo anterior.'
          }
        ],
        exercise: 'Acrescente testes para um identificador fracionário, uma busca sem resultado e a repetição da marcação de leitura. Coloque a mensagem de sucesso ao final de todas as verificações.',
        solution: `// Insira antes da mensagem final de sucesso.
const fracao = importar(vazio, '{"id":1.5,"titulo":"Livro"}')
conferir(!fracao.ok && fracao.motivo === "formato", "ID fracionário")

conferir(buscar(final, "inexistente").length === 0, "Busca sem resultado")

const deNovo = marcarLido(final, 2)
conferir(progresso(deNovo) === 50, "Leitura contada duas vezes")`,
        quiz: {
          question: 'Um livro novo foi criado com lido igual a true por engano. Por que o projeto ainda pode compilar?',
          options: ['Porque true é um booleano válido, embora viole a regra do cadastro.', 'Porque o TypeScript ignora todas as propriedades readonly.', 'Porque uma asserção sempre converte true em false.'],
          correct: 0,
          why: 'O contrato Livro admite os dois estados de leitura. O teste verifica a regra adicional de que um cadastro começa pendente.'
        },
        links: [
          { title: 'TypeScript Playground', url: 'https://www.typescriptlang.org/play/' },
          { title: 'TypeScript · Funções de asserção', url: 'https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html#assertion-functions' }
        ],
        fact: 'Um teste de regressão ajuda a detectar quando uma mudança traz de volta um erro já corrigido.'
      }
    ]
  }
]
