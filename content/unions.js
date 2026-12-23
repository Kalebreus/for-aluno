const handbook = 'https://www.typescriptlang.org/docs/handbook/2/'
const everyday = handbook + 'everyday-types.html'
const narrowing = handbook + 'narrowing.html'
const unionLink = { title: 'Manual do TypeScript · Tipos de união', url: everyday + '#union-types' }
const literalLink = { title: 'Manual do TypeScript · Tipos literais', url: everyday + '#literal-types' }

export const unions = {
  title: 'Unions: unindo um ou mais tipos',
  description: 'Use o operador | para definir as opções de um temporizador, organizar sessões em arrays e validar uma duração recebida por link.',
  level: 'Básico',
  lessons: [
    {
      title: 'Unions: unindo um ou mais tipos',
      minutes: 8,
      intro: 'Beto quer estudar por 25 minutos. Ana prefere ler até o fim do capítulo, sem alarme. Como a Yumi pode guardar as duas escolhas no mesmo campo? Nesta aula, você vai criar uma união de tipos e testar os valores que ela aceita.',
      sections: [
        {
          heading: 'Uma variável, mais de uma possibilidade',
          body: 'Uma união, ou `union type`, reúne os valores permitidos por dois ou mais tipos. Um valor pertence à união se atender a pelo menos uma das alternativas. Leia `number | string` como “número ou texto”. A barra vertical separa as possibilidades.',
          code: `let duracao: number | string = 25;
console.log(duracao, typeof duracao); // 25 "number"

duracao = "livre";
console.log(duracao, typeof duracao); // livre "string"

// duracao = true;`,
          explain: 'A variável guarda um valor por vez. A segunda atribuição substitui o número por um texto. Remova o comentário da última linha no Playground. O tipo `boolean` está fora das duas alternativas e o compilador aponta a incompatibilidade.'
        },
        {
          heading: 'Quanto texto queremos aceitar?',
          body: 'Com `string`, tanto `"livre"` quanto `"pausa"` e `"25"` passam na verificação. A Yumi quer reservar só a palavra `"livre"` para as sessões sem alarme. Um tipo literal representa exatamente esse valor. Use `type` para dar um nome à união e reaproveitá-la.',
          code: `type Duracao = number | "livre";

const leitura: Duracao = "livre";
const revisao: Duracao = 25;
console.log(leitura, revisao); // livre 25

// const erro: Duracao = "25";`,
          explain: 'O texto `"25"` e o número `25` parecem iguais na tela. O primeiro está fora de `Duracao`, pois o único texto permitido é `"livre"`. A anotação não converte uma string em número.'
        },
        {
          heading: 'Defina as escolhas do menu rápido',
          body: 'O menu tem três botões para começar a estudar. Dois iniciam sessões de 15 ou 25 minutos e o terceiro ativa o modo livre. Podemos representar os próprios números como tipos literais.',
          code: `type Opcao = 15 | 25 | "livre";

const escolha: Opcao = 15;
console.log(escolha); // 15

// const outra: Opcao = 10;`,
          explain: 'No simulador, mantenha o valor `10` e mude apenas a união. Depois, experimente `"25"` e `25`. Observe quando o tipo aceita mais valores do que os três botões oferecem.',
          compareUnions: true
        }
      ],
      exercise: 'O tipo `Opcao` ficou incompleto. Ative a verificação e inclua o modo livre, mantendo as duas durações numéricas. A declaração deve rejeitar o número 10 e o texto `"25"`. Teste essas alternativas no Playground.',
      starter: `type Opcao = 15 | 25;

const leitura: Opcao = "livre";
const revisao: Opcao = 25;
console.log(leitura, revisao);`,
      solution: `type Opcao = 15 | 25 | "livre";

const leitura: Opcao = "livre";
const revisao: Opcao = 25;
console.log(leitura, revisao); // livre 25

// const curta: Opcao = 10;
// const texto: Opcao = "25";`,
      quiz: {
        question: 'Qual tipo aceita exatamente as três opções do menu rápido?',
        options: ['`number | "livre"`', '`15 | 25 | "livre"`', '`"15" | "25" | "livre"`'],
        correct: 1,
        why: 'Os literais 15 e 25 aceitam os dois números desejados. A alternativa `number` também aceitaria 10. Com aspas, as durações seriam textos.'
      },
      links: [unionLink, literalLink, { title: 'Manual do TypeScript · Apelidos de tipo', url: everyday + '#type-aliases' }],
      fact: 'Escrever “livre” junto com o tipo string em uma união ainda permite qualquer texto. A palavra “livre” já faz parte de string.'
    },
    {
      title: 'Quais operações uma união permite?',
      minutes: 9,
      intro: 'Na tela de configuração, o aluno pode escolher uma duração personalizada ou o modo livre. O relógio precisa de segundos para iniciar a contagem. O que aconteceria se a Yumi tentasse multiplicar a palavra “livre” por 60?',
      sections: [
        {
          heading: 'Comece pelo que as alternativas têm em comum',
          body: 'Dentro da função, o parâmetro pode receber qualquer valor da união. Antes de fazer uma operação, o TypeScript verifica se ela é permitida para todas as possibilidades que ainda restam. Tanto números quanto textos têm o método `toString`.',
          code: `type Duracao = number | "livre";

function rotulo(tempo: Duracao): string {
  return tempo.toString();
}

console.log(rotulo(25));      // 25
console.log(rotulo("livre")); // livre`,
          explain: 'Experimente trocar `toString()` por `toFixed(0)`. O segundo método pertence a números. O TypeScript impede a chamada porque a palavra `"livre"` também pode chegar a essa linha.'
        },
        {
          heading: 'Separe o modo livre antes de calcular',
          body: 'A comparação com `"livre"` separa um caso da união. Quando ela é verdadeira, a função termina e devolve `null`, que representa a ausência de alarme. A partir daí, só um número pode chegar à multiplicação. Essa redução das possibilidades se chama refinamento.',
          code: `type Duracao = number | "livre";

function segundos(tempo: Duracao): number | null {
  if (tempo === "livre") return null;
  return tempo * 60;
}

console.log(segundos(25));      // 1500
console.log(segundos("livre")); // null`,
          explain: 'Passe o cursor sobre `tempo` no parâmetro e depois na multiplicação. A declaração aceita as duas opções, mas o tipo conhecido na última linha é `number`. A união no retorno também informa a quem chama a função que pode não haver contagem.'
        },
        {
          heading: 'Que números servem para o relógio?',
          body: 'Para uma sessão personalizada, a escola aceita de 1 a 120 minutos inteiros. O tipo `number` inclui zero, frações e valores negativos. Use condições no programa para aplicar o intervalo combinado.',
          code: `type Duracao = number | "livre";

function permitida(tempo: Duracao): boolean {
  if (tempo === "livre") return true;
  return Number.isInteger(tempo) && tempo >= 1 && tempo <= 120;
}

console.log(permitida(0), permitida(1));         // false true
console.log(permitida(2.5), permitida(120));     // false true
console.log(permitida(121), permitida("livre")); // false true`,
          explain: 'Os seis argumentos pertencem ao tipo `Duracao`. A função aplica uma segunda regra ao valor recebido. Os testes nas extremidades do intervalo ajudam a encontrar enganos como excluir exatamente 120 minutos.'
        }
      ],
      exercise: 'Corrija `metade` para devolver a metade dos minutos como número e preservar `"livre"` nas sessões sem alarme. Mantenha a união de entrada e de saída. Teste com 25, 10 e `"livre"`.',
      starter: `type Duracao = number | "livre";

function metade(tempo: Duracao): Duracao {
  return tempo / 2;
}

console.log(metade(25), metade(10), metade("livre"));`,
      solution: `type Duracao = number | "livre";

function metade(tempo: Duracao): Duracao {
  if (tempo === "livre") return "livre";
  return tempo / 2;
}

console.log(metade(25), metade(10), metade("livre"));
// 12.5 5 livre`,
      quiz: {
        question: 'Por que o TypeScript permite `tempo * 60` depois de `if (tempo === "livre") return null;`?',
        options: [
          'A multiplicação converte qualquer palavra em um número válido.',
          'O retorno transforma o parâmetro em null.',
          'O caso de texto já terminou e só um número chega à conta.'
        ],
        correct: 2,
        why: 'A função encerra o caminho do literal `"livre"`. O TypeScript acompanha o fluxo do programa e reconhece o tipo que resta.'
      },
      links: [
        { title: 'Manual do TypeScript · Operações com uniões', url: everyday + '#working-with-union-types' },
        { title: 'Manual do TypeScript · Comparações de igualdade', url: narrowing + '#equality-narrowing' },
        { title: 'MDN · Number.isInteger', url: 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Number/isInteger' }
      ],
      fact: 'Zero, 2,5 e menos um são números válidos em TypeScript. As regras do seu aplicativo decidem quais podem iniciar o relógio.'
    },
    {
      title: 'Array de uniões ou união de arrays?',
      minutes: 9,
      intro: 'Beto programou 25 minutos de exercícios, uma leitura livre e 15 minutos de revisão. Queremos guardar essa sequência em uma lista. O lugar dos parênteses determina se os dois modos podem aparecer juntos.',
      sections: [
        {
          heading: 'Uma escolha para cada posição',
          body: 'Em `(number | "livre")[]`, os parênteses agrupam a união antes de formar o array. Cada posição aceita um número ou a palavra `"livre"`. Se você já deu o nome `Duracao` à união, escreva apenas `Duracao[]`.',
          code: `type Duracao = number | "livre";
const plano: Duracao[] = [25, "livre", 15];
const copia: (number | "livre")[] = [...plano];

console.log(copia.join(" → ")); // 25 → livre → 15`,
          explain: 'As duas anotações descrevem o mesmo formato. A expressão `[...plano]` copia os elementos para um novo array, preservando a ordem. Os valores podem alternar entre número e texto ao longo da lista.'
        },
        {
          heading: 'Uma escolha para a lista inteira',
          body: 'Para separar as sessões por modalidade, a escola quer um lote de minutos ou um lote de leituras livres. Agora os colchetes pertencem a cada alternativa. A lista inteira precisa caber em pelo menos uma delas.',
          code: `type Lote = number[] | "livre"[];

const praticas: Lote = [25, 15];
const leituras: Lote = ["livre", "livre"];
console.log(praticas.length, leituras.length); // 2 2

// const misto: Lote = [25, "livre"];`,
          explain: 'Descomente o lote misto. A palavra `"livre"` impede que ele seja um `number[]`, e o número 25 impede que ele seja um `"livre"[]`. Já `number | "livre"[]` aceitaria um número avulso ou uma lista de sessões livres. Compare as três escritas antes de escolher.'
        },
        {
          heading: 'Some apenas as sessões com tempo definido',
          body: 'Percorra o plano com `for...of`. A cada volta, `tempo` recebe um elemento. Teste o tipo desse elemento antes de somar os minutos. Uma sessão livre fica no plano, mas não entra no total cronometrado.',
          code: `type Duracao = number | "livre";

function minutosFixos(plano: Duracao[]): number {
  let total = 0;
  for (const tempo of plano) {
    if (typeof tempo === "number") total += tempo;
  }
  return total;
}

console.log(minutosFixos([25, "livre", 15])); // 40
console.log(minutosFixos(["livre"]));         // 0
console.log(minutosFixos([]));                // 0`,
          explain: 'A soma começa em zero. Se não houver nenhum número, o valor inicial permanece. O resultado informa apenas os minutos programados. O tempo que a leitura livre vai levar ainda é desconhecido.'
        }
      ],
      exercise: 'A lista de Beto foi rejeitada. Corrija apenas o tipo `Plano` para permitir sessões numéricas e livres na mesma lista. Preserve os dados e confirme que o programa imprime 3 e depois “25 → livre → 15”.',
      starter: `type Plano = number[] | "livre"[];
const hoje: Plano = [25, "livre", 15];

console.log(hoje.length);
console.log(hoje.join(" → "));`,
      solution: `type Plano = (number | "livre")[];
const hoje: Plano = [25, "livre", 15];

console.log(hoje.length);      // 3
console.log(hoje.join(" → ")); // 25 → livre → 15`,
      quiz: {
        question: 'Qual declaração aceita tanto o array vazio quanto `[15, "livre", 25]`?',
        options: ['`(number | "livre")[]`', '`number[] | "livre"[]`', '`number | "livre"[]`'],
        correct: 0,
        why: 'A primeira declaração permite escolher uma alternativa por elemento. Só ela comporta a lista com os dois formatos misturados.'
      },
      links: [
        { title: 'Manual do TypeScript · Arrays', url: everyday + '#arrays' },
        { title: 'Manual do TypeScript · O tipo Array', url: handbook + 'objects.html#the-array-type' },
        unionLink
      ],
      fact: 'Os parênteses mudam a regra. Em um array de uniões, cada elemento pode seguir uma alternativa diferente.'
    },
    {
      title: 'Do link de estudo à duração da sessão',
      minutes: 10,
      intro: 'Ana compartilhou um link para começar uma revisão de 25 minutos. O endereço termina em `?tempo=25`. O navegador entrega o valor como texto, enquanto o menu rápido espera o número 25. Vamos transformar esse texto em uma escolha válida.',
      sections: [
        {
          heading: 'Descubra o que o navegador entrega',
          body: 'O recurso `URLSearchParams` lê os parâmetros de um endereço. O método `get` devolve uma string quando encontra a chave e `null` quando ela não existe. Você pode testar a parte depois do ponto de interrogação sem sair do Playground.',
          code: `const parametros = new URLSearchParams("tempo=25");
const entrada: string | null = parametros.get("tempo");

console.log(entrada, typeof entrada); // 25 "string"
console.log(parametros.get("tema")); // null`,
          explain: 'Compare `"tempo="` com `"tema=claro"`. No primeiro caso a chave existe, mas seu valor é a string vazia. No segundo, `get("tempo")` devolve `null`. Nenhum dos dois casos deve iniciar a sessão.'
        },
        {
          heading: 'Converta apenas os textos previstos',
          body: 'O menu rápido tem duas durações fixas e um modo livre. Confira cada possibilidade antes de devolver o valor correspondente. Use `null` para sinalizar que o link não trouxe uma escolha válida.',
          code: `type Opcao = 15 | 25 | "livre";

function lerOpcao(entrada: string | null): Opcao | null {
  if (entrada === "15") return 15;
  if (entrada === "25") return 25;
  if (entrada === "livre") return "livre";
  return null;
}

console.log(lerOpcao("25"), typeof lerOpcao("25")); // 25 "number"
console.log(lerOpcao("livre")); // livre
console.log(lerOpcao("90"));    // null`,
          explain: 'Os números devolvidos nas duas primeiras condições são literais numéricos. A comparação exata também recusa valores como `"25min"` e `"025"`. Escrever `as Opcao` não conferiria o conteúdo nem mudaria o tipo do valor durante a execução.'
        },
        {
          heading: 'Mostre o resultado para o aluno',
          body: 'A função de apresentação recebe uma escolha já validada ou o sinal de ausência. Separe primeiro o caso sem escolha e depois o modo livre. O que ainda pode chegar à última linha?',
          code: `type Opcao = 15 | 25 | "livre";

function exibir(opcao: Opcao | null): string {
  if (opcao === null) return "Escolha uma sessão";
  if (opcao === "livre") return "Sem alarme";
  return opcao + " minutos";
}

console.log(exibir(null));    // Escolha uma sessão
console.log(exibir("livre")); // Sem alarme
console.log(exibir(15));      // 15 minutos`,
          explain: 'Restam apenas os números 15 e 25. Repare na diferença entre `null` e `"livre"`. O primeiro pede uma escolha. O segundo já é uma escolha válida, com o alarme desligado.'
        }
      ],
      exercise: 'Complete `lerLink` para converter o parâmetro `tempo` em uma opção do menu rápido. Aceite exatamente `"15"`, `"25"` e `"livre"`. Para um valor inesperado, vazio ou ausente, devolva `null`. Preserve a assinatura e evite usar `any` ou `as`.',
      starter: `type Opcao = 15 | 25 | "livre";

function lerLink(consulta: string): Opcao | null {
  const texto = new URLSearchParams(consulta).get("tempo");
  return texto;
}

console.log(lerLink("tempo=15"), lerLink("tempo=25"));
console.log(lerLink("tempo=livre"));
console.log(lerLink("tempo=90"), lerLink("tempo="), lerLink(""));`,
      solution: `type Opcao = 15 | 25 | "livre";

function lerLink(consulta: string): Opcao | null {
  const texto = new URLSearchParams(consulta).get("tempo");
  if (texto === "15") return 15;
  if (texto === "25") return 25;
  if (texto === "livre") return "livre";
  return null;
}

console.log(lerLink("tempo=15"), lerLink("tempo=25")); // 15 25
console.log(lerLink("tempo=livre")); // livre
console.log(lerLink("tempo=90"), lerLink("tempo="), lerLink(""));
// null null null`,
      quiz: {
        question: 'Por que `lerLink` devolve `Opcao | null` se o menu já tem o modo `"livre"`?',
        options: [
          'Porque o JavaScript transforma qualquer palavra em null.',
          'Porque um link inválido ou incompleto exige uma escolha, e o modo livre já é uma escolha válida.',
          'Porque o tipo null transforma o texto "25" no número 25.'
        ],
        correct: 1,
        why: 'Preservar os dois casos evita iniciar uma sessão livre sem que o aluno tenha escolhido esse modo.'
      },
      links: [
        { title: 'MDN · URLSearchParams.get', url: 'https://developer.mozilla.org/pt-BR/docs/Web/API/URLSearchParams/get' },
        { title: 'Manual do TypeScript · null e undefined', url: everyday + '#null-and-undefined' },
        { title: 'Manual do TypeScript · Análise de fluxo', url: narrowing + '#control-flow-analysis' }
      ],
      fact: 'Um parâmetro vazio em um link produz uma string vazia. Quando a chave não existe, o navegador devolve null.'
    }
  ]
}
