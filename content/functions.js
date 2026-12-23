const handbook = 'https://www.typescriptlang.org/docs/handbook/2/'
const functionsPage = handbook + 'functions.html'
const everyday = handbook + 'everyday-types.html'
const returns = { title: 'Manual do TypeScript · Tipos de retorno', url: everyday + '#return-type-annotations' }

export const messageCode = `function recado(nome: string, concluiu: boolean): string {
  if (concluiu) return "Parabéns, " + nome + "!";
  return "Continue, " + nome + "!";
}`

export const functions = {
  title: 'Tipagem em funções',
  description: 'Crie mensagens para um aluno ou uma turma. Escolha os tipos dos parâmetros, confira o retorno e passe funções como argumentos.',
  level: 'Básico',
  lessons: [
    {
      title: 'Tipagem em funções',
      minutes: 8,
      intro: 'Lembra da função `sendMessage` do módulo de instalação? Ela escrevia uma mensagem no console. Agora a Yumi quer usar o mesmo recado no painel do aluno e no histórico de estudos. Vamos criar uma função que devolve o texto para os dois lugares.',
      sections: [
        {
          heading: 'Leia a assinatura de uma função',
          body: 'Comece pelo nome do aluno. Dentro dos parênteses, `nome: string` indica que o parâmetro recebe texto. Depois dos parênteses, `: string` descreve o que a função devolve. Essas informações formam a assinatura da função.',
          code: `function saudar(nome: string): string {
  return "Olá, " + nome + "!";
}

const texto = saudar("Beto");
console.log(texto); // Olá, Beto!`,
          explain: 'O parâmetro `nome` aparece na declaração. O argumento `"Beto"` é o valor enviado na chamada. Quando o programa encontra `return`, encerra a função e entrega o resultado. Aqui, a constante `texto` recebe a mensagem pronta.'
        },
        {
          heading: 'Use um segundo parâmetro para decidir a mensagem',
          body: 'A Yumi precisa saber se o estudante já concluiu a aula. Esse dado tem duas possibilidades, `true` ou `false`. O tipo `boolean` expressa essa escolha. Tente prever qual linha de retorno cada chamada vai usar.',
          code: `${messageCode}

console.log(recado("Beto", true)); // Parabéns, Beto!
console.log(recado("Ana", false)); // Continue, Ana!`,
          explain: 'Quando `concluiu` vale `true`, o primeiro retorno encerra a função. No outro caso, a execução chega à segunda linha de retorno. Os dois caminhos entregam uma string.'
        },
        {
          heading: 'Confira os argumentos antes de executar',
          body: 'Nessa assinatura, os dois argumentos são obrigatórios. O TypeScript compara cada posição com o tipo esperado. No experimento, troque `false` por `"false"` e depois omita o segundo argumento. Observe como o diagnóstico muda.',
          compareCalls: true,
          explain: 'As aspas mudam o significado. O texto `"false"` tem conteúdo e, em uma condição do JavaScript, seria tratado como verdadeiro. Se o valor veio de um formulário, compare o texto com as opções aceitas antes de chamar a função.'
        }
      ],
      exercise: 'Beto ainda está estudando, mas o segundo argumento chegou como texto. Ative a verificação e corrija apenas a chamada para obter “Continue, Beto!”. Depois teste o outro valor booleano. Mantenha a assinatura da função.',
      starter: `${messageCode}

console.log(recado("Beto", "false"));`,
      solution: `${messageCode}

console.log(recado("Beto", false)); // Continue, Beto!
console.log(recado("Beto", true));  // Parabéns, Beto!`,
      quiz: {
        question: 'Qual chamada respeita a assinatura `recado(nome: string, concluiu: boolean): string`?',
        options: ['`recado(false, "Ana")`', '`recado("Ana", false)`', '`recado("Ana", "false")`'],
        correct: 1,
        why: 'O primeiro argumento deve ser texto e o segundo deve ser booleano. A última anotação descreve o resultado, por isso a chamada recebe apenas dois argumentos.'
      },
      links: [
        { title: 'Manual do TypeScript · Tipos dos parâmetros', url: everyday + '#parameter-type-annotations' },
        returns
      ],
      fact: 'O texto “false” tem cinco letras. Em uma condição do JavaScript, uma string que não está vazia conta como verdadeira.'
    },
    {
      title: 'Retornos, caminhos de execução e void',
      minutes: 8,
      intro: 'A mensagem aparece no console, mas o painel do aluno continua vazio. Para encontrar a causa, observe o que a função faz e o que a variável do painel recebe depois da chamada.',
      sections: [
        {
          heading: 'O que ficou guardado?',
          body: 'Uma função que escreve no console realiza uma ação. Quando ela termina sem devolver um valor, o TypeScript normalmente infere o retorno `void`. Aqui deixamos a anotação explícita. Quantas linhas você espera ver no console?',
          code: `function mostrar(texto: string): void {
  console.log(texto);
}

const resultado = mostrar("Aula concluída!");
console.log(resultado);
// Aula concluída!
// undefined`,
          explain: 'A primeira linha vem do `console.log` dentro da função. A segunda revela o valor recebido pela variável. Em JavaScript, chegar ao fim dessa função sem um `return` produz `undefined`. O tipo `void` avisa quem chama a função que não deve contar com um resultado útil.'
        },
        {
          heading: 'Separe a criação da mensagem da exibição',
          body: 'Use `return` para fornecer o conteúdo que o painel precisa guardar. Na função abaixo, o TypeScript infere o retorno pelo texto construído. Passe o cursor sobre `criarTitulo` no Playground e encontre `string` no fim da assinatura.',
          code: `function criarTitulo(aula: string) {
  return "Aula de " + aula;
}

const painel: string = criarTitulo("Funções");
const historico: string[] = [painel];
console.log(painel);           // Aula de Funções
console.log(historico.length); // 1`,
          explain: 'O mesmo texto serve para a tela e para o histórico. Se você trocar o `return` por uma chamada a `console.log`, a função passa a devolver `void` e a atribuição a `painel` fica incompatível.'
        },
        {
          heading: 'Siga cada caminho até o retorno',
          body: 'Uma anotação explícita ajuda a detectar caminhos esquecidos. Imagine que zero significa que o estudante ainda não começou. A função promete um texto até nesse caso.',
          code: `function situacao(aulas: number): string {
  if (aulas > 0) return "Em andamento";
  return "Comece agora";
}

console.log(situacao(2)); // Em andamento
console.log(situacao(0)); // Comece agora`,
          explain: 'Apague o último `return` e observe o aviso em modo estrito. Com zero, a função chegaria ao fim sem entregar a string prometida. Sem a anotação, o compilador poderia inferir um retorno que também inclui `undefined`.'
        }
      ],
      exercise: 'O painel já mostra “Meta atingida” para quem estudou pelo menos 30 minutos. Complete o caminho que falta para informar quantos minutos restam. Preserve o retorno `string` e teste 20, 30 e 35 minutos.',
      starter: `function meta(minutos: number): string {
  if (minutos >= 30) return "Meta atingida";
}

console.log(meta(20));
console.log(meta(30));
console.log(meta(35));`,
      solution: `function meta(minutos: number): string {
  if (minutos >= 30) return "Meta atingida";
  return "Faltam " + (30 - minutos) + " min";
}

console.log(meta(20)); // Faltam 10 min
console.log(meta(30)); // Meta atingida
console.log(meta(35)); // Meta atingida`,
      quiz: {
        question: 'Na declaração `function avisar(): void { console.log("Pronto"); }`, o que recebe a constante `x` em `const x = avisar()` ao executar?',
        options: ['O texto `"Pronto"`.', 'O texto `"void"`.', 'O valor `undefined`.'],
        correct: 2,
        why: 'A função imprime a palavra e termina sem retornar um valor. O texto aparece no console e a variável recebe `undefined`.'
      },
      links: [
        returns,
        { title: 'Manual do TypeScript · void', url: functionsPage + '#void' },
        { title: 'Manual do TypeScript · Análise do fluxo de controle', url: handbook + 'narrowing.html#control-flow-analysis' }
      ],
      fact: 'O console pode mostrar a mensagem enquanto a variável recebe undefined. Confira o que a função realmente devolve.'
    },
    {
      title: 'Arrow functions e callbacks tipados',
      minutes: 9,
      intro: 'A turma pode escolher entre um recado de boas-vindas e um lembrete de revisão. Em vez de escrever duas vezes o código que entrega a mensagem, passe a regra de escrita para a função que cuida da entrega.',
      sections: [
        {
          heading: 'Descreva uma função com uma seta',
          body: 'Leia `(nome: string) => string` como “recebe um nome em texto e devolve texto”. A palavra `type` dá um nome a essa descrição. Já a seta na linha de `boasVindas` cria a função que realiza o trabalho. Essa forma de escrever uma função é chamada de arrow function.',
          code: `type Escrever = (nome: string) => string;
const boasVindas: Escrever = nome => "Olá, " + nome + "!";

console.log(boasVindas("Ana")); // Olá, Ana!`,
          explain: 'O TypeScript deduz que `nome` é uma string porque a variável está tipada como `Escrever`. A expressão à direita da segunda seta é devolvida automaticamente. Se usar chaves para escrever um bloco, inclua o `return` dentro dele.'
        },
        {
          heading: 'Quem deve fazer a chamada?',
          body: 'Um callback é uma função que outra função recebe e chama. Abaixo, `preparar` escolhe quando chamar `escrever` e qual nome passar. Repare que `revisar` aparece sem parênteses na última linha.',
          code: `type Escrever = (nome: string) => string;

function preparar(nome: string, escrever: Escrever): string {
  const aluno = nome.trim();
  return escrever(aluno);
}

const revisar: Escrever = aluno => aluno + ", hora de revisar!";
console.log(preparar(" Beto ", revisar)); // Beto, hora de revisar!`,
          explain: 'A função `preparar` remove os espaços e então chama o callback. Se você passar `revisar("Beto")` como segundo argumento, a chamada acontece cedo demais. O resultado é uma string e a função esperava receber algo que pudesse chamar.'
        },
        {
          heading: 'Quando o callback só precisa realizar uma ação',
          body: 'Uma função de entrega pode aceitar um callback com retorno `void`. Assim, quem entrega o recado indica que vai ignorar o resultado da ação. A caixa de entrada do exemplo é um array que guarda as mensagens.',
          code: `type Entregar = (texto: string) => void;
const caixa: string[] = [];
const guardar: Entregar = texto => caixa.push(texto);

guardar("Revise funções");
guardar("Faça o exercício");
console.log(caixa.length); // 2`,
          explain: 'O método `push` devolve o novo tamanho do array. O TypeScript aceita esse callback porque quem usa `Entregar` ignora o retorno. Já uma função que declara `void` diretamente, como `function enviar(): void`, não pode usar `return 2` no corpo.'
        }
      ],
      exercise: 'O envio recebe uma função que vai montar o texto depois de limpar o nome. Corrija a última linha sem alterar a assinatura de `enviar`. A saída deve ser “Beto, pratique funções!”. Em seguida, troque o callback por uma seta que devolva “Olá, Beto!”.',
      starter: `type Escrever = (nome: string) => string;
const convite: Escrever = nome => nome + ", pratique funções!";

function enviar(nome: string, escrever: Escrever): void {
  console.log(escrever(nome.trim()));
}

enviar(" Beto ", convite("Beto"));`,
      solution: `type Escrever = (nome: string) => string;
const convite: Escrever = nome => nome + ", pratique funções!";

function enviar(nome: string, escrever: Escrever): void {
  console.log(escrever(nome.trim()));
}

enviar(" Beto ", convite);                   // Beto, pratique funções!
enviar(" Beto ", nome => "Olá, " + nome + "!"); // Olá, Beto!`,
      quiz: {
        question: 'Por que `enviar("Ana", convite)` funciona se `convite` tem tipo `(nome: string) => string`?',
        options: [
          'A função enviar recebe o callback e pode chamá-lo com o nome limpo.',
          'O TypeScript executa o callback na compilação.',
          'Escrever o nome do callback já devolve o texto do convite.'
        ],
        correct: 0,
        why: 'Sem os parênteses, `convite` é a própria função. Com `convite("Ana")`, a chamada já teria produzido um texto.'
      },
      links: [
        { title: 'Manual do TypeScript · Tipos de função', url: functionsPage + '#function-type-expressions' },
        { title: 'Manual do TypeScript · Funções anônimas', url: everyday + '#anonymous-functions' },
        { title: 'Manual do TypeScript · Retorno void em callbacks', url: functionsPage + '#return-type-void' }
      ],
      fact: 'Um callback pode rodar imediatamente. O que o torna um callback é ser passado a outra função para que ela o chame.'
    },
    {
      title: 'Sobrecargas para um aluno ou uma turma',
      minutes: 11,
      intro: 'A Yumi agora envia recados para a turma inteira. Quando recebe um nome, ela quer uma mensagem. Quando recebe uma lista de nomes, quer uma lista de mensagens. Como fazer o editor reconhecer o resultado certo em cada chamada?',
      sections: [
        {
          heading: 'Comece por uma união',
          body: 'A barra vertical em `string | string[]` indica duas possibilidades, um texto ou um array de textos. Para contar os destinatários, basta descobrir qual dos dois formatos chegou. A saída sempre é um número.',
          code: `function quantidade(destino: string | string[]): number {
  if (typeof destino === "string") return 1;
  return destino.length;
}

console.log(quantidade("Beto"));        // 1
console.log(quantidade(["Ana", "Ivo"])); // 2
console.log(quantidade([]));            // 0`,
          explain: 'No primeiro caminho, há uma pessoa. No segundo, `destino` já foi identificado como array. Quando a saída tem sempre o mesmo tipo, uma assinatura com união costuma bastar.'
        },
        {
          heading: 'O que se perde quando o retorno também é uma união?',
          body: 'Para criar os recados, use `map` para aplicar a saudação a cada nome da lista. O programa funciona. Agora passe o cursor sobre `um` no Playground e observe o tipo que o editor apresenta.',
          code: `function criar(destino: string | string[]): string | string[] {
  if (typeof destino === "string") return "Olá, " + destino;
  return destino.map(nome => "Olá, " + nome);
}

const um = criar("Beto");
console.log(um); // Olá, Beto
// console.log(um.toUpperCase());`,
          explain: 'A assinatura permite que qualquer chamada devolva texto ou lista. O editor enxerga as duas possibilidades mesmo quando você passa um único nome. Descomente a última linha. Um array não oferece o método `toUpperCase`.'
        },
        {
          heading: 'Relacione cada entrada à sua saída',
          body: 'Sobrecargas são assinaturas diferentes para uma mesma função. Escreva primeiro as formas de chamada disponíveis e, depois, uma única implementação que atenda às duas. As linhas sem corpo descrevem as opções que o editor oferece.',
          code: `function criar(destino: string): string;
function criar(destino: string[]): string[];
function criar(destino: string | string[]): string | string[] {
  if (typeof destino === "string") return "Olá, " + destino;
  return destino.map(nome => "Olá, " + nome);
}

const um = criar("Beto");
const turma = criar(["Ana", "Ivo"]);
console.log(um.toUpperCase());   // OLÁ, BETO
console.log(turma.join(" / "));  // Olá, Ana / Olá, Ivo`,
          explain: 'A chamada com texto corresponde à primeira assinatura. A lista corresponde à segunda. O JavaScript gerado mantém só a implementação. O teste com `typeof` ainda decide o caminho em execução, por isso vale testar ambos os formatos e a lista vazia.'
        }
      ],
      exercise: 'A função `lembrar` já sabe tratar uma lista, mas o editor só permite chamadas com um nome. Adicione a assinatura que falta antes da implementação, sem mudar o corpo. Teste o nome de Beto, a turma e uma lista vazia.',
      starter: `function lembrar(destino: string): string;
function lembrar(destino: string | string[]): string | string[] {
  if (typeof destino === "string") return destino + ", revise!";
  return destino.map(nome => nome + ", revise!");
}

console.log(lembrar("Beto"));
const turma = lembrar(["Ana", "Ivo"]);
console.log(turma);`,
      solution: `function lembrar(destino: string): string;
function lembrar(destino: string[]): string[];
function lembrar(destino: string | string[]): string | string[] {
  if (typeof destino === "string") return destino + ", revise!";
  return destino.map(nome => nome + ", revise!");
}

console.log(lembrar("Beto")); // Beto, revise!
const turma: string[] = lembrar(["Ana", "Ivo"]);
console.log(turma.join(" ")); // Ana, revise! Ivo, revise!
console.log(lembrar([]).length); // 0`,
      quiz: {
        question: 'Com as duas sobrecargas de `lembrar`, qual tipo o editor atribui a `lembrar(["Beto"])`?',
        options: ['`string`, porque só há um aluno.', '`string[]`, porque o argumento é um array de textos.', '`number`, porque o array tem tamanho 1.'],
        correct: 1,
        why: 'Uma lista de um único nome continua sendo um array. Essa chamada corresponde à assinatura que devolve uma lista de mensagens.'
      },
      links: [
        { title: 'Manual do TypeScript · Sobrecargas', url: functionsPage + '#function-overloads' },
        { title: 'Manual do TypeScript · Assinaturas e implementação', url: functionsPage + '#overload-signatures-and-the-implementation-signature' },
        { title: 'Manual do TypeScript · Como escolher uma sobrecarga', url: functionsPage + '#writing-good-overloads' }
      ],
      fact: 'As assinaturas de sobrecarga desaparecem quando o TypeScript gera JavaScript. No fim, existe uma só função para atender às chamadas.'
    }
  ]
}
