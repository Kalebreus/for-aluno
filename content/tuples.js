const playground = {
  title: 'Exemplos de Tuples · TypeScript Playground',
  url: 'https://www.typescriptlang.org/pt/play#example/tuples'
}
const handbook = {
  title: 'Manual do TypeScript · Tuplas',
  url: 'https://www.typescriptlang.org/docs/handbook/2/objects.html#tuple-types'
}

export const tuples = {
  title: 'Tipos Tuples: uma coleção mais específica que o Array',
  description: 'Organize dados pela posição, experimente trocar os valores de lugar e descubra quando usar uma tupla.',
  level: 'Básico',
  lessons: [
    {
      title: 'Tipos Tuples: uma coleção mais específica que o Array',
      minutes: 8,
      intro: 'Beto concluiu uma aula em 25 minutos. O aplicativo precisa guardar três informações em ordem, o nome do aluno, o tempo de estudo e um indicador de conclusão. O que acontece se alguém trocar o nome pelo tempo?',
      sections: [
        {
          heading: 'O que um array permite?',
          body: 'Um array comum descreve o tipo de seus elementos. Com `(string | number | boolean)[]`, cada posição pode conter texto, número ou booleano. Compare os três registros abaixo e tente descobrir qual segue a ordem combinada.',
          code: `type Lista = (string | number | boolean)[];

const registro: Lista = ["Beto", 25, true];
const invertido: Lista = [25, "Beto", true];
const incompleto: Lista = ["Beto", 25];

console.log(registro.length, invertido.length, incompleto.length);
// 3 3 2`,
          explain: 'Só o primeiro registro segue o combinado. O compilador aceita os três porque todos os valores pertencem aos tipos permitidos. A declaração de `Lista` deixa a quantidade de elementos e a ordem dos tipos em aberto.'
        },
        {
          heading: 'Defina o tipo de cada posição',
          body: 'Uma tupla, ou `tuple` em inglês, é uma sequência ordenada. Em TypeScript, uma tupla de tamanho fixo é um tipo de array que descreve quantos elementos o registro deve ter e qual tipo ocupa cada índice. A contagem começa em zero.',
          code: `type Sessao = [string, number, boolean];
const sessao: Sessao = ["Beto", 25, true];

console.log(sessao[0].toUpperCase()); // BETO
console.log(sessao[1] + 5);            // 30
console.log(sessao[2]);                // true

// const trocada: Sessao = [25, "Beto", true];
// const curta: Sessao = ["Beto", 25];`,
          explain: 'No índice `0`, o TypeScript conhece um texto e permite `toUpperCase()`. No índice `1`, a soma usa um número. O índice `2` guarda um booleano. Remova o comentário de uma das duas últimas linhas no Playground para ler o diagnóstico.',
          compareTuple: true
        },
        {
          heading: 'Quantas posições existem?',
          body: 'O compilador também consegue determinar o tamanho desta tupla pelo tipo. A constante `tamanho` abaixo aceita exclusivamente o valor 3. Experimente trocar o acesso `sessao[2]` por `sessao[3]`.',
          code: `const sessao: [string, number, boolean] = ["Beto", 25, true];
const tamanho: 3 = sessao.length;

console.log(tamanho);                // 3
console.log(sessao[2]);              // true
console.log(Array.isArray(sessao));  // true
// console.log(sessao[3]);           // Índice fora da tupla.`,
          explain: 'Uma tupla com três elementos tem índices 0, 1 e 2. O TypeScript detecta a tentativa de ler o índice 3. Durante a execução, o valor continua sendo um array JavaScript comum. Nas próximas aulas, você verá como representar tamanhos variáveis e evitar alterações acidentais.'
        }
      ],
      exercise: 'O programa recebeu os dados de Beto na ordem errada. Ative a verificação de tipos e reorganize os valores, mantendo a declaração de Sessao. A saída esperada é "Beto estudou 25 min".',
      starter: `type Sessao = [string, number, boolean];
const sessao: Sessao = [25, "Beto", true];
console.log(sessao[0] + " estudou " + sessao[1] + " min");`,
      solution: `type Sessao = [string, number, boolean];
const sessao: Sessao = ["Beto", 25, true];
console.log(sessao[0] + " estudou " + sessao[1] + " min");
// Beto estudou 25 min`,
      quiz: {
        question: 'Qual valor pode ser atribuído a `[string, number, boolean]`?',
        options: ['`["Beto", true, 25]`', '`["Beto", 25, true]`', '`["Beto", 25]`'],
        correct: 1,
        why: 'A primeira posição exige texto, a segunda exige número e a terceira exige booleano. As três posições são obrigatórias.'
      },
      links: [playground, handbook],
      fact: 'Uma tupla fixa de três itens tem um tipo bem preciso para length. O próprio número 3 é o tipo.'
    },
    {
      title: 'Rótulos, desestruturação e elementos opcionais',
      minutes: 8,
      intro: 'O aplicativo agora registra uma observação quando o aluno quer rever algum assunto. Vamos dar nomes às posições e permitir que a última informação seja omitida.',
      sections: [
        {
          heading: 'Dê significado às posições',
          body: 'O par `[number, number]` pode representar dois horários, duas coordenadas ou duas notas. Os rótulos ajudam o editor a explicar a finalidade dos valores. A desestruturação cria variáveis locais a partir das posições.',
          code: `type Periodo = [inicio: number, fim: number];
const estudo: Periodo = [10, 35];
const [de, ate] = estudo;

console.log(ate - de); // 25
console.log(estudo[0]); // 10
// console.log(estudo.inicio); // O rótulo não cria uma propriedade.`,
          explain: 'Na desestruturação, `de` recebe o primeiro número e `ate` recebe o segundo. Podemos escolher esses nomes livremente. Como as duas posições têm o mesmo tipo, o compilador também aceitaria `[35, 10]`. Uma regra como “o fim deve ser posterior ao início” exige uma validação adicional.'
        },
        {
          heading: 'Permita uma observação opcional',
          body: 'O ponto de interrogação em `observacao?` torna o último elemento opcional. Os registros abaixo podem ter dois ou três itens. Com a verificação estrita de nulos, ler a última posição pode fornecer `string` ou `undefined`.',
          code: `type Revisao = [tema: string, minutos: number, observacao?: string];

const hoje: Revisao = ["Tuplas", 25];
const amanha: Revisao = ["Funções", 15, "Rever parâmetros"];
const tamanho: 2 | 3 = hoje.length;

console.log(tamanho, amanha.length); // 2 3
console.log(hoje[2] ?? "Sem observação"); // Sem observação`,
          explain: 'O tipo de `length` admite dois tamanhos possíveis. O operador `??` fornece o texto alternativo se a observação estiver ausente. Se houver uma observação vazia, o texto vazio será preservado.'
        },
        {
          heading: 'Escolha entre uma tupla e um objeto',
          body: 'Uma tupla é útil para transportar um pequeno grupo de dados cuja ordem já é conhecida. Quando vários campos têm o mesmo tipo ou mudam com frequência, um objeto permite consultar cada valor pelo nome.',
          code: `type Periodo = [inicio: number, fim: number];
const registro: Periodo = [10, 35];
const [inicio, fim] = registro;
const intervalo = { inicio, fim };

console.log(intervalo.fim - intervalo.inicio); // 25`,
          explain: 'No objeto, `inicio` e `fim` são propriedades reais. O acesso pelo nome continua funcionando mesmo se você inverter a ordem das propriedades na criação do objeto.'
        }
      ],
      exercise: 'Uma revisão pode ter uma dica de estudo. Marque apenas a terceira posição como opcional e use "Sem dica" como valor padrão na desestruturação. Mantenha o registro de dois itens e depois teste adicionando uma dica.',
      starter: `type Revisao = [tema: string, minutos: number, dica: string];
const revisao: Revisao = ["Tuplas", 25];
const [tema, minutos, dica] = revisao;
console.log(tema, minutos, dica);`,
      solution: `type Revisao = [tema: string, minutos: number, dica?: string];
const revisao: Revisao = ["Tuplas", 25];
const [tema, minutos, dica = "Sem dica"] = revisao;
console.log(tema, minutos, dica); // Tuplas 25 Sem dica`,
      quiz: {
        question: 'Quais tamanhos são previstos pelo tipo `[tema: string, minutos: number, dica?: string]`?',
        options: ['Apenas 3', 'Qualquer tamanho a partir de 2', '2 ou 3'],
        correct: 2,
        why: 'Os dois primeiros elementos são obrigatórios. A terceira posição pode ser omitida. Nenhuma posição adicional foi declarada.'
      },
      links: [playground, handbook, {title:'Manual · Rótulos de tuplas',url:'https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#labeled-tuple-elements'}],
      fact: 'Os rótulos da tupla aparecem nas sugestões do editor. As variáveis da desestruturação podem ter outros nomes.'
    },
    {
      title: 'Tuplas com quantidade variável de elementos',
      minutes: 9,
      intro: 'Beto pode fazer várias sessões de estudo ao longo do dia. Como guardar o tema na primeira posição e aceitar qualquer quantidade de durações depois dele?',
      sections: [
        {
          heading: 'Fixe o início e descreva o restante',
          body: 'O elemento de resto, escrito com três pontos, representa uma sequência de valores. Em `[string, ...number[]]`, a primeira posição exige texto e todas as seguintes aceitam números. O restante pode estar vazio.',
          code: `type Diario = [tema: string, ...minutos: number[]];

const planejado: Diario = ["Tuplas"];
const realizado: Diario = ["Tuplas", 15, 10, 20];
// const invalido: Diario = ["Tuplas", "15"];

console.log(planejado.length, realizado.length); // 1 4`,
          explain: 'O número de sessões pode variar, por isso `length` tem o tipo `number`. Se o diário só puder existir depois da primeira sessão, use `[string, number, ...number[]]`. Assim a primeira duração passa a ser obrigatória.'
        },
        {
          heading: 'Separe os números para calcular o total',
          body: 'Também podemos usar os três pontos na desestruturação. O primeiro nome recebe o tema. O restante reúne as durações em um novo array de números.',
          code: `const diario: [string, ...number[]] = ["Tuplas", 15, 10, 20];
const [tema, ...tempos] = diario;

let total = 0;
for (const tempo of tempos) {
  total += tempo;
}

console.log(tema, total); // Tuplas 45`,
          explain: 'O laço percorre apenas as durações. O texto ficou separado em `tema`. Se o diário tiver somente o tema, o array `tempos` ficará vazio e o total continuará zero.'
        },
        {
          heading: 'Passe uma tupla como argumentos',
          body: 'Na chamada de uma função, os três pontos espalham os valores em argumentos separados. O compilador consegue comparar cada posição da tupla com o parâmetro correspondente.',
          code: `function rotulo(tema: string, minutos: number) {
  return tema + " · " + minutos + " min";
}

const resumo: [string, number] = ["Tuplas", 45];
console.log(rotulo(...resumo)); // Tuplas · 45 min`,
          explain: 'A chamada equivale a `rotulo(resumo[0], resumo[1])`. Experimente remover a anotação `[string, number]`. A inferência de um array comum não garante que a função receberá os dois argumentos esperados na ordem correta.'
        }
      ],
      exercise: 'O relatório exige o nome do tema e pelo menos uma duração. O código recebeu 15, 10 e 20 minutos. Ajuste apenas o tipo Diario para aceitar todas as durações registradas e as futuras sessões, mantendo a primeira obrigatória. Confira o total de 45 minutos.',
      starter: `type Diario = [string, number];
const dia: Diario = ["Tuplas", 15, 10, 20];
const [tema, ...tempos] = dia;
let total = 0;
for (const tempo of tempos) total += tempo;
console.log(tema, total);`,
      solution: `type Diario = [string, number, ...number[]];
const dia: Diario = ["Tuplas", 15, 10, 20];
const [tema, ...tempos] = dia;
let total = 0;
for (const tempo of tempos) total += tempo;
console.log(tema, total); // Tuplas 45`,
      quiz: {
        question: 'Qual declaração exige um nome seguido de pelo menos um número e aceita outras durações?',
        options: ['`[string, number, ...number[]]`', '`[string, ...number[]]`', '`[string, number]`'],
        correct: 0,
        why: 'O primeiro número vem antes do elemento de resto. Assim a lista restante pode estar vazia sem perder a duração obrigatória.'
      },
      links: [playground, handbook, {title:'Manual · Argumentos com spread',url:'https://www.typescriptlang.org/docs/handbook/2/functions.html#rest-arguments'}],
      fact: 'Os três pontos podem reunir valores na desestruturação ou espalhá-los na chamada de uma função.'
    },
    {
      title: 'Proteja os registros com readonly e as const',
      minutes: 9,
      intro: 'Ao revisar a aula, Beto quer criar um novo registro de estudo sem alterar o histórico. Vamos testar o que uma tupla mutável permite e como proteger os dados originais.',
      sections: [
        {
          heading: 'Verifique o efeito de push',
          body: 'Uma anotação de tupla fixa verifica o tamanho ao atribuir um valor. Mas uma tupla mutável ainda oferece métodos de array. Antes de executar o código, tente prever a saída depois de `push`.',
          code: `const sessao: [string, number] = ["Beto", 25];

sessao.push(5);
console.log(sessao);        // ["Beto", 25, 5]
console.log(sessao.length); // 3 na execução
// console.log(sessao[2]);   // O tipo declarado ainda só prevê 0 e 1.`,
          explain: 'O método aceita o número porque ele pertence aos tipos de elemento da tupla. O tipo declarado ainda prevê apenas os índices 0 e 1. Por isso o compilador sinaliza o acesso direto ao índice 2. A palavra `const` impede reatribuir a variável e ainda permite alterar o conteúdo desse array.'
        },
        {
          heading: 'Declare uma tupla somente de leitura',
          body: 'O modificador `readonly` impede atribuições por índice e operações de mutação por meio dessa referência. Para somar o tempo de revisão, crie um registro novo a partir do anterior.',
          code: `type Sessao = readonly [aluno: string, minutos: number];

const anterior: Sessao = ["Beto", 25];
// anterior[1] += 5;
// anterior.push(5);

const nova: Sessao = [anterior[0], anterior[1] + 5];
console.log(anterior[1], nova[1]); // 25 30`,
          explain: 'A verificação acontece antes da execução. `readonly` não congela o array em JavaScript. Se outra referência mutável apontar para o mesmo array, ela ainda poderá alterar seu conteúdo.'
        },
        {
          heading: 'Preserve os valores literais com as const',
          body: 'Ao escrever `as const` depois de um array literal, você informa ao TypeScript que ele deve preservar os valores literais e inferir uma tupla somente de leitura. Isso funciona bem para dados de referência.',
          code: `const modelo = ["Beto", 25] as const;
// Tipo inferido: readonly ["Beto", 25]

function mostrar(sessao: readonly [string, number]) {
  return sessao[0] + " · " + sessao[1] + " min";
}

console.log(mostrar(modelo)); // Beto · 25 min
console.log(mostrar(["Ana", 30])); // Ana · 30 min`,
          explain: 'O tipo de `modelo` preserva exatamente `"Beto"` e `25`. A função só lê os dados e aceita qualquer par de texto e número. Quando quiser adaptar a função para outros estudantes, use o tipo mais geral na assinatura.'
        }
      ],
      exercise: 'O histórico é somente de leitura. Corrija a tentativa de mudança criando uma segunda tupla com mais 10 minutos. Mantenha a original intacta. O console deve mostrar 25 e 35.',
      starter: `type Sessao = readonly [string, number];
const historico: Sessao = ["Beto", 25];
historico[1] += 10;
console.log(historico[1]);`,
      solution: `type Sessao = readonly [string, number];
const historico: Sessao = ["Beto", 25];
const atual: Sessao = [historico[0], historico[1] + 10];
console.log(historico[1], atual[1]); // 25 35`,
      quiz: {
        question: 'Qual tipo o TypeScript infere para `const par = ["Beto", 25] as const`?',
        options: ['`(string | number)[]`', '`readonly ["Beto", 25]`', '`[string, number]`'],
        correct: 1,
        why: 'A expressão `as const` preserva os literais nas respectivas posições e produz uma tupla somente de leitura durante a verificação.'
      },
      links: [playground, {title:'Manual · Tuplas somente de leitura',url:'https://www.typescriptlang.org/docs/handbook/2/objects.html#readonly-tuple-types'}],
      fact: 'O tipo da tupla pode continuar indicando dois itens mesmo depois de um push. Use readonly para evitar essa mudança.'
    }
  ]
}
