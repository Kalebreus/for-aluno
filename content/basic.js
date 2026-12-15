export const basic = [
  {
    title: "Entendendo o TypeScript",
    description: "Descubra o papel dos tipos, rode seu primeiro programa e configure o compilador.",
    level: "Básico",
    lessons: [
      {
        title: "Entendendo o TypeScript",
        minutes: 5,
        intro: "TypeScript é uma linguagem de programação fortemente tipada que se baseia em JavaScript. A pista está no nome. Em inglês, type significa “tipo”. Vamos descobrir por que faz diferença saber se um dado é um número, um texto ou outra coisa.",
        sections: [
          {
            heading: "O que o TypeScript acrescenta ao JavaScript?",
            body: "Desenvolvido pela Microsoft, o TypeScript (TS) é um superconjunto, ou `superset`, do JavaScript (JS). Isso quer dizer que ele parte da sintaxe do JavaScript e acrescenta recursos como as anotações de tipo. Você pode começar com o código que já conhece e introduzir os tipos aos poucos. Mesmo um trecho de JavaScript com sintaxe válida pode receber um aviso do verificador.",
            code: `let pontos = 10;         // JavaScript e TypeScript
let bonus: number = 5;   // Anotação de tipo do TypeScript

console.log(pontos + bonus); // 15`,
            explain: "A palavra `let` cria uma variável. Depois dos dois-pontos, `number` indica que o valor de `bonus` deve ser numérico. A função `console.log` exibe o resultado da soma."
          },
          {
            heading: "Um erro que parece uma conta certa",
            body: "Imagine um aplicativo que soma os pontos de duas atividades. O sinal de adição em JavaScript tanto soma números quanto junta textos. Se alguém digitar a segunda nota em um formulário, ela pode chegar como texto, mesmo que só contenha algarismos.",
            code: `console.log(10 + 5);   // 15
console.log(10 + "5"); // "105"

let nota: number = 10;
// nota = "5"; // Erro de tipo se retirar o comentário`,
            explain: "Dentro das aspas, `\"5\"` é um texto. O TypeScript permite as duas expressões de adição. É o contrato de `nota` que impede a troca silenciosa de número por texto. O verificador aponta a atribuição incompatível antes da execução. Chamamos isso de verificação estática."
          },
          {
            heading: "O que acontece na hora de executar?",
            body: "Ao gerar JavaScript, o compilador remove as anotações de tipo. Elas ajudam enquanto você desenvolve, mas os dados de um formulário ou de um servidor ainda precisam ser conferidos pelo programa. Para vê-lo em ação, abra o Playground nos links da aula, cole o exemplo e clique em Run. Depois, troque `\"5\"` por `\"cinco\"`.",
            code: `const entrada = "5";
const valor = Number(entrada);

if (Number.isFinite(valor)) {
  console.log(10 + valor);
} else {
  console.log("Valor inválido");
}`,
            explain: "`Number` tenta converter o texto. `Number.isFinite` confirma que o resultado é um número finito. Esse teste rejeita `\"cinco\"`, mas uma entrada vazia ainda viraria zero. Defina também quais valores fazem sentido para a regra da sua aplicação."
          }
        ],
        exercise: "Crie uma variável chamada `aulas` do tipo `number` com valor 4. Mostre quantas aulas restam depois de concluir uma. Troque 4 por `\"4\"`, observe o aviso e corrija o código.",
        solution: `let aulas: number = 4;
// let aulas: number = "4"; seria incompatível no lugar da linha acima.
console.log(aulas - 1); // 3`,
        quiz: {
          question: "O que o TypeScript faz ao verificar `let pontos: number = \"20\";`?",
          options: ["Converte o texto em número.", "Sinaliza que o tipo do valor é incompatível.", "Arredonda o valor para 20."],
          correct: 1,
          why: "As aspas fazem de `\"20\"` um texto. A anotação `number` orienta a verificação estática e não converte valores."
        },
        links: [
          { title: "Documentação TypeScript", url: "https://www.typescriptlang.org/" },
          { title: "Playground do TypeScript", url: "https://www.typescriptlang.org/play" },
          { title: "Manual oficial para quem está começando", url: "https://www.typescriptlang.org/docs/handbook/typescript-from-scratch.html" }
        ],
        fact: "A Microsoft apresentou o TypeScript ao público em 2012."
      },
      {
        title: "Seu primeiro programa",
        minutes: 8,
        intro: "Experimente o TypeScript diretamente no navegador. Depois, se quiser guardar o projeto no computador, monte o mesmo exemplo com o Node.js e o compilador local.",
        sections: [
          {
            heading: "Comece pelo navegador",
            body: "Abra o Playground oficial. Apague o exemplo inicial e cole o código abaixo no painel de edição. O botão Run executa o programa. Veja a saída em Logs e passe o cursor sobre `curso` para conferir o tipo. Ao experimentar os próximos exemplos, teste um bloco por vez para evitar nomes repetidos. Qualquer parte de uma linha depois de `//` é um comentário.",
            code: `const curso: string = "TypeScript";
const aulas: number = 4;

console.log(curso + " tem " + aulas + " aulas neste módulo.");`,
            explain: "`const` dá um nome a um valor que não será reatribuído. `string` representa texto. Aqui, como a mensagem começa com texto, o operador `+` junta as partes em uma frase. Experimente remover as aspas de `\"TypeScript\"` e observe como muda a interpretação."
          },
          {
            heading: "Prepare uma pasta no computador",
            body: "Para trabalhar localmente, instale a versão LTS do Node.js, que inclui o gerenciador de pacotes npm. Abra um terminal em uma pasta onde possa criar projetos. Execute uma linha por vez. Se as duas primeiras não mostrarem versões, reabra o terminal e confira a instalação antes de continuar.",
            language: "Terminal",
            code: `node --version
npm --version
mkdir estudos-ts
cd estudos-ts
npm init -y
npm install --save-dev typescript
npx tsc --version`,
            explain: "`npm init -y` cria o arquivo `package.json` com configurações iniciais. A opção `--save-dev` registra o compilador como ferramenta de desenvolvimento. Com a instalação concluída, `npx tsc` usa o compilador do próprio projeto."
          },
          {
            heading: "Salve, compile e execute",
            body: "Abra a pasta `estudos-ts` em um editor de código. Crie o arquivo `aula.ts` e salve nele o programa do primeiro bloco. Ainda na pasta do projeto, rode os comandos abaixo. Por enquanto, use uma pasta sem `tsconfig.json`. Mais adiante, o arquivo de configuração vai substituir as opções do comando.",
            language: "Terminal",
            code: `npx tsc aula.ts --target ES2022 --strict --noEmitOnError --outDir dist
node dist/aula.js`,
            explain: "O primeiro comando verifica o código e grava o JavaScript na pasta `dist` se não houver erros. O segundo executa o arquivo gerado. Ao mudar o código, salve e compile outra vez antes de rodar. Edite sempre o arquivo `.ts`, pois a próxima compilação poderá substituir o `.js`."
          }
        ],
        exercise: "No Playground ou no arquivo `aula.ts`, substitua o programa por uma mensagem com seu nome e o número do módulo. Declare os dois dados separadamente e confira a saída.",
        solution: `const estudante: string = "Ana";
const modulo: number = 1;

console.log(estudante + " começou o módulo " + modulo + ".");
// Ana começou o módulo 1.`,
        quiz: {
          question: "No fluxo local desta aula, qual comando executa o JavaScript gerado?",
          options: ["`npm init -y`", "`npx tsc --version`", "`node dist/aula.js`"],
          correct: 2,
          why: "O Node.js executa `dist/aula.js`. Os outros comandos inicializam o projeto e consultam a versão do compilador."
        },
        links: [
          { title: "Playground do TypeScript", url: "https://www.typescriptlang.org/play" },
          { title: "Instalação oficial do Node.js", url: "https://nodejs.org/pt-br/download" },
          { title: "Como instalar o TypeScript", url: "https://www.typescriptlang.org/download/" }
        ],
        fact: "O Playground mostra o JavaScript gerado enquanto você edita o TypeScript."
      },
      {
        title: "Da verificação à execução",
        minutes: 6,
        intro: "Vamos seguir uma linha de código do editor até o resultado. Separe três perguntas ao investigar um problema. A escrita é válida? Os tipos são compatíveis? O resultado atende à regra do programa?",
        sections: [
          {
            heading: "O que o compilador analisa",
            body: "O compilador `tsc` lê os símbolos do código e monta uma árvore que representa a estrutura das expressões. Em seguida, identifica a que declaração cada nome se refere e verifica as relações entre tipos. É por isso que ele sabe que `minutos` é um número mesmo em outra linha.",
            code: `const minutos: number = 45;
const horas = minutos / 60;

console.log(horas); // 0.75
// minutos.toUpperCase(); // Esse método pertence a textos.`,
            explain: "Um parêntese sem fechar impede a leitura correta da estrutura. Já a chamada comentada tem estrutura válida, mas tenta usar uma operação que o tipo `number` não oferece. Ao depurar, comece corrigindo o primeiro erro indicado."
          },
          {
            heading: "O que sobra no JavaScript",
            body: "No Playground, abra a aba de JavaScript. Compare as linhas geradas para o exemplo anterior com o trecho abaixo. As opções podem adicionar instruções ao arquivo ou mudar a sintaxe de saída. As contas e a chamada a `console.log` continuam presentes porque são operações executáveis.",
            language: "JavaScript",
            code: `const minutos = 45;
const horas = minutos / 60;
console.log(horas);`,
            explain: "O tipo `number` foi apagado. Esse processo se chama apagamento de tipos. A opção `target` controla a versão de sintaxe JavaScript gerada. Ela não instala, por si só, métodos que faltem no ambiente de execução."
          },
          {
            heading: "Código válido também pode dar uma resposta errada",
            body: "Digamos que o requisito seja exibir horas. Se dividirmos por 100, o código continua combinando números corretamente. O erro agora é de lógica. Um teste com entrada e resultado conhecidos consegue revelá-lo.",
            code: `const duracao = 90;
const resultado = duracao / 100; // Experimente trocar por 60.

console.assert(resultado === 1.5, "90 minutos equivalem a 1,5 hora");`,
            explain: "`console.assert` exibe uma falha quando a condição é falsa. Para separar a verificação da geração de arquivos no projeto local, use `npx tsc aula.ts --strict --noEmit` antes de criar um arquivo de configuração. Já `--noEmitOnError` permite gerar arquivos quando a verificação passa."
          }
        ],
        exercise: "Converta 120 minutos em horas e teste se o resultado é 2 com `console.assert`. Mude o divisor para observar o teste falhar e depois restaure a fórmula.",
        solution: `const minutos: number = 120;
const emHoras = minutos / 60;
console.assert(emHoras === 2, "Esperava duas horas");
console.log(emHoras); // 2`,
        quiz: {
          question: "Qual erro depende de conhecer a regra do problema para ser descoberto?",
          options: ["Dividir os minutos por 100 para obter horas.", "Deixar um parêntese aberto.", "Usar `toUpperCase()` em um `number`."],
          correct: 0,
          why: "A divisão de dois números é válida. Somente a regra da conversão ou um teste indica que o divisor deveria ser 60."
        },
        links: [
          { title: "Manual do TypeScript · Fundamentos", url: "https://www.typescriptlang.org/docs/handbook/2/basic-types.html" },
          { title: "Opções do compilador tsc", url: "https://www.typescriptlang.org/docs/handbook/compiler-options.html" }
        ],
        fact: "Dá para verificar todos os tipos sem gerar JavaScript usando a opção --noEmit."
      },
      {
        title: "Configuração e modo estrito",
        minutes: 8,
        intro: "Guarde as decisões do projeto em um arquivo chamado `tsconfig.json`. Assim, todas as pessoas que usam o projeto podem verificar os mesmos arquivos com as mesmas regras.",
        sections: [
          {
            heading: "Defina as regras do projeto",
            body: "Na pasta `estudos-ts`, ao lado de `package.json` e `aula.ts`, crie o arquivo abaixo com o nome `tsconfig.json`. O objeto `compilerOptions` contém as opções do compilador. A lista `include` escolhe os arquivos iniciais, e o compilador também acompanha os arquivos que eles importarem.",
            language: "JSON",
            code: `{
  "compilerOptions": {
    "target": "ES2022",
    "strict": true,
    "noEmitOnError": true,
    "rootDir": ".",
    "outDir": "dist"
  },
  "include": ["aula.ts"]
}`,
            explain: "`rootDir` define a pasta de origem para organizar a saída e `outDir` aponta o destino. Na raiz do projeto, use `npx tsc` sem informar o arquivo. Assim o compilador lê o projeto. Para apenas verificar, rode `npx tsc --noEmit`."
          },
          {
            heading: "Por que ativar strict?",
            body: "`strict` liga um conjunto de verificações. Entre elas, `noImplicitAny` sinaliza casos em que o compilador acabaria usando o tipo permissivo `any` sem uma indicação sua. Veja uma função, isto é, uma operação que recebe um dado e produz uma resposta.",
            code: `// Com strict, o parâmetro abaixo precisa de um tipo.
// function dobro(n) { return n * 2; }

function dobro(n: number) {
  return n * 2;
}

console.log(dobro(6)); // 12`,
            explain: "Ao declarar `n: number`, o editor consegue avisar quem tentar chamar `dobro(\"6\")`. Você não precisa anotar tudo. O compilador já consegue deduzir que o resultado de `n * 2` é numérico."
          },
          {
            heading: "Proteja o programa contra valores ausentes",
            body: "Outra verificação ativada por `strict` é `strictNullChecks`. A busca abaixo pode encontrar uma aula ou terminar sem resultado. O tipo da resposta inclui `undefined`, que representa essa ausência. Substitua o conteúdo de `aula.ts` pelo exemplo e teste com duas buscas diferentes.",
            code: `const aulas = ["Introdução", "Variáveis"];
const encontrada = aulas.find(aula => aula === "Funções");

if (encontrada !== undefined) {
  console.log(encontrada.toUpperCase());
} else {
  console.log("Aula não encontrada");
}`,
            explain: "Dentro do primeiro bloco, o teste garante que há um texto. Troque `\"Funções\"` por `\"Variáveis\"` para executar esse caminho. O modo estrito melhora o diagnóstico, mas o comportamento quando um dado falta ainda precisa ser programado por você."
          }
        ],
        exercise: "Escreva uma função `triplo` parecida com `dobro`, use um parâmetro numérico e teste com 7. Tente passar um texto e veja o diagnóstico com `strict` ligado.",
        solution: `function triplo(valor: number) {
  return valor * 3;
}

console.log(triplo(7)); // 21
// triplo("7"); // O argumento é texto, mas a função espera um número.`,
        quiz: {
          question: "Com o `tsconfig.json` desta aula, como verificar o projeto sem gravar arquivos JavaScript?",
          options: ["Rodando `node aula.ts`.", "Rodando `npx tsc --noEmit`.", "Desativando `strict`."],
          correct: 1,
          why: "`npx tsc` lê a configuração do projeto e `--noEmit` desliga a geração de arquivos nessa execução."
        },
        links: [
          { title: "Para que serve o tsconfig.json?", url: "https://www.typescriptlang.org/docs/handbook/tsconfig-json.html" },
          { title: "Referência do modo strict", url: "https://www.typescriptlang.org/tsconfig/strict.html" }
        ],
        fact: "O comando npx tsc --showConfig mostra as opções efetivas do projeto."
      }
    ]
  },
  {
    title: "Entenda os tipos no TypeScript - Parte 1",
    description: "Use tipos para representar dados de alunos, listas e coordenadas com segurança.",
    level: "Básico",
    lessons: [
      {
        title: "Entenda os tipos no TypeScript - Parte 1",
        minutes: 12,
        intro: "Uma das maiores diferenças entre JavaScript e TypeScript está na tipagem. O TypeScript oferece os recursos do JavaScript e acrescenta um sistema de tipos que verifica o código antes da execução. Vamos usar o cadastro de Beto para descobrir quais erros essa verificação consegue evitar.",
        sections: [
          {
            heading: "Que tipos o JavaScript já conhece?",
            body: "O nome de Beto é um texto (`string`), a idade é um número (`number`) e o envio de um e-mail pode ser registrado com um booleano (`boolean`), que admite apenas `true` ou `false`. O JavaScript já oferece esses tipos primitivos. Rode o exemplo no Playground para inspecionar os valores com o operador `typeof`.",
            code: `const nome = "Beto";
let idade = 42;
const mandouEmail = true;

console.log(typeof nome);        // string
console.log(typeof idade);       // number
console.log(typeof mandouEmail); // boolean`,
            explain: "O JavaScript determina o tipo de cada valor durante a execução. Ele permite, por exemplo, que uma variável declarada com `let` receba um número e depois um texto. No TypeScript, o valor inicial de `idade` já permite ao compilador deduzir que a variável deve receber números. Essa dedução se chama inferência."
          },
          {
            heading: "Declare os tipos de forma explícita",
            body: "Abra este exemplo em um Playground vazio. Os dois blocos mostram versões alternativas do cadastro. Se você colar os dois no mesmo escopo, os nomes serão declarados duas vezes. Nesta versão, escrevemos o tipo de cada variável logo depois dos dois-pontos.",
            code: `let nome: string = "Beto";
let idade: number = 42;
let mandouEmail: boolean = true;

console.log(nome.toUpperCase()); // BETO
console.log(idade + 1);          // 43
console.log(!mandouEmail);       // false

// idade = "42"; // Retire as barras para ver o aviso.`,
            explain: "Escreva `string`, `number` e `boolean` em minúsculas. O método `toUpperCase()` produz um texto em maiúsculas, a soma calcula a próxima idade e `!` inverte o booleano. Essas operações mantêm os valores originais. Na última linha, o verificador rejeita a atribuição de `\"42\"` porque as aspas indicam texto. A anotação de tipo não converte o valor."
          },
          {
            heading: "Quando usar const ou let?",
            body: "Prefira `const` para nomes que apontam sempre para o mesmo valor. Escolha `let` se precisar fazer uma nova atribuição, como no contador a seguir. Ambas as declarações têm escopo de bloco. Um nome criado dentro das chaves de um `if`, por exemplo, só está disponível ali e nos blocos internos.",
            code: `const meta = 3;
let total = 2;

total = total + 1;
if (total >= meta) {
  const mensagem = "Meta atingida!";
  console.log(mensagem);
}

// console.log(mensagem); // Fora do escopo.`,
            explain: "A expressão `total >= meta` resulta em um booleano. Quando o resultado é `true`, o bloco executa. Uma constante impede reatribuição. Para objetos e listas, o conteúdo ainda pode mudar, como veremos nas próximas aulas."
          },
          {
            heading: "Agrupe valores em listas",
            body: "Para guardar várias idades ou vários nomes, use um array. Os colchetes depois do tipo indicam o que pode entrar em cada posição. Teste este bloco separadamente e observe o tamanho das duas listas.",
            code: `let idades: number[] = [12, 22, 39];
let nomes: string[] = ['Roberto', 'Ricardo', 'Raphael'];

console.log(idades.length); // 3
console.log(nomes.length);  // 3
// idades.push("40"); // A lista aceita números.`,
            explain: "A propriedade `length` informa a quantidade de elementos. O método `push` acrescenta um item ao fim da lista. Se você tirar as aspas de `\"40\"` na linha comentada e executar a instrução, a lista de idades passará a ter quatro números."
          },
          {
            heading: "Duas formas de escrever o mesmo tipo",
            body: "Também dá para indicar o tipo dos elementos entre os sinais de menor e maior. Rode esta versão no lugar do bloco anterior para não declarar `idades` duas vezes.",
            code: `let idades: Array<number> = [12, 22, 39];

idades.push(40);
console.log(idades); // [12, 22, 39, 40]`,
            explain: "`Array<number>` e `number[]` representam a mesma lista de números. A anotação `Array` sozinha fica incompleta porque esse tipo genérico exige que você informe o tipo dos elementos. Para a lista de nomes, a forma equivalente seria `Array<string>`."
          },
          {
            heading: "O que se perde ao usar any?",
            body: "Um objeto reúne valores em propriedades. No exemplo abaixo, a propriedade `x` vale zero. Ao declarar `obj` como `any`, você permite que o programa use esse valor sem que o compilador confira se a operação faz sentido.",
            code: `let obj: any = {x:0};

console.log(obj.x); // 0
console.log(obj.y); // undefined
// obj.x.toUpperCase(); // Se executada, esta linha lança um TypeError.

const ponto: { x: number } = { x: 0 };
console.log(ponto.x); // 0
// console.log(ponto.y); // O TypeScript detecta a propriedade ausente.`,
            explain: "Com `any`, o verificador aceita o acesso a `y` e até a tentativa de transformar zero em letras maiúsculas. Como números não têm o método `toUpperCase`, o problema só apareceria na execução. Para `ponto`, descrevemos a propriedade esperada no tipo. Agora o editor consegue avisar sobre o acesso a uma propriedade inexistente."
          },
          {
            heading: "Descreva as coordenadas de um ponto",
            body: "Imagine um ponto em um gráfico. A posição horizontal é `x` e a vertical é `y`. A função `imprimirCoordenadas` recebe um único objeto chamado `pt`. O tipo escrito entre chaves exige que as duas propriedades estejam presentes e sejam numéricas.",
            code: `function imprimirCoordenadas(pt: { x: number; y: number }) {
  console.log("The coordinate's x value is " + pt.x);
  console.log("The coordinate's y value is " + pt.y);
}

imprimirCoordenadas({ x: 3, y: 7 });`,
            explain: "A primeira linha de saída mostra `The coordinate's x value is 3` e a segunda mostra `The coordinate's y value is 7`. Experimente trocar `7` por `\"7\"` ou remover `y` da chamada. Agora o TypeScript consegue avisar que o argumento não corresponde ao que a função precisa."
          },
          {
            heading: "Escolha o tipo pelo significado",
            body: "Uma matrícula como `\"0042\"` contém algarismos, mas serve para identificar uma pessoa. Como ninguém soma matrículas e os zeros à esquerda importam, texto é uma escolha melhor. Já uma porcentagem precisa de operações matemáticas e de uma regra para ficar entre zero e cem.",
            code: `const matricula: string = "0042";
const percentual: number = 80;

const valido = percentual >= 0 && percentual <= 100;
console.log(matricula, valido); // 0042 true`,
            explain: "`&&` significa “e”. Aqui, os dois testes precisam ser verdadeiros. O tipo `number` também aceita valores como -1 ou 150. Se o programa receber o percentual de fora, a validação continua necessária."
          }
        ],
        exercise: "Guarde um código de turma com zero inicial, uma meta de cinco aulas e um total de quatro aulas concluídas. Some uma aula ao total e mostre se a meta foi alcançada.",
        solution: `const turma: string = "07";
const meta: number = 5;
let concluidas: number = 4;

concluidas += 1; // Equivale a concluidas = concluidas + 1
const atingiu: boolean = concluidas >= meta;
console.log(turma, atingiu); // 07 true`,
        quiz: {
          question: "Qual declaração preserva o código de acesso 0007 exatamente como foi digitado?",
          options: ["`const codigo: number = 7;`", "`const codigo: boolean = true;`", "`const codigo: string = \"0007\";`"],
          correct: 2,
          why: "Um `string` preserva os caracteres e a ordem em que foram digitados, inclusive os zeros iniciais."
        },
        links: [
          { title: "Manual do TypeScript · Tipos do dia a dia", url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html" },
          { title: "MDN · Tipos e estruturas de dados em JavaScript", url: "https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide/Data_structures" }
        ],
        fact: "O tipo number representa tanto números inteiros quanto números com parte decimal."
      },
      {
        title: "Inferência de tipos",
        minutes: 6,
        intro: "O TypeScript consegue deduzir tipos a partir de valores e do contexto. Essa inferência deixa o código mais curto sem abrir mão da verificação.",
        sections: [
          {
            heading: "O que o valor inicial diz?",
            body: "Ao encontrar uma variável com valor inicial, o compilador usa essa informação para determinar seu tipo. No Playground, passe o cursor sobre cada nome e compare os tipos exibidos. Descomente uma linha por vez para ver os diagnósticos.",
            code: `let minutos = 20; // number
let estudando = true; // boolean

minutos = 30;
estudando = false;
// minutos = "trinta";
// estudando = 0;`,
            explain: "Como `minutos` pode ser reatribuído, o compilador permite outros números além de 20. Ele escolheu `number` para essa variável. Esse alargamento de um valor específico para um tipo mais geral é chamado de `widening`."
          },
          {
            heading: "Valor literal e tipo geral",
            body: "Uma constante primitiva pode guardar uma informação mais precisa. Um tipo literal descreve um único valor. Compare os dois nomes abaixo. O primeiro só pode representar a palavra `\"livro\"`, enquanto o segundo pode ser reatribuído para guardar qualquer texto.",
            code: `const formato = "livro"; // tipo literal "livro"
let escolha = "livro";   // string

escolha = "vídeo";
const apenasLivro: "livro" = formato;
// const invalido: "livro" = escolha;`,
            explain: "O literal é mais específico. Todo valor do tipo `\"livro\"` também é um `string`. A recíproca é falsa, pois `string` inclui textos como `\"vídeo\"`. Comparar conjuntos de valores ajuda a entender quando uma atribuição é segura."
          },
          {
            heading: "Quando vale a pena escrever o tipo?",
            body: "Anote o tipo se o valor inicial contar só parte da história. Um indicador pode começar vazio e receber uma nota depois. O símbolo `|` representa uma união, ou seja, uma escolha entre possibilidades. Aqui, deixar o contrato explícito também evita que alguém atribua um texto à variável ao editar o código.",
            code: `let nota: number | null = null; // Ainda sem nota
nota = 8.5;
console.log(nota.toFixed(1)); // "8.5"`,
            explain: "O contrato aceita um número ou `null`. Na última linha, o compilador sabe que a atribuição anterior guardou um número. Já `toFixed(1)` formata o valor e devolve texto com uma casa decimal."
          }
        ],
        exercise: "Crie uma constante `nivel` com o texto `\"iniciante\"` e uma variável `tempo` com o número 15, sem anotações. Passe o cursor sobre os nomes e depois aumente o tempo em 10.",
        solution: `const nivel = "iniciante"; // tipo literal "iniciante"
let tempo = 15; // number

tempo += 10;
console.log(nivel, tempo); // iniciante 25`,
        quiz: {
          question: "Qual tipo é inferido para `let pagina = 1;`?",
          options: ["`number`", "O literal `1`", "`any`"],
          correct: 0,
          why: "A variável pode receber outros números. Por isso o compilador alarga o literal 1 para o tipo `number`."
        },
        links: [
          { title: "Manual do TypeScript · Inferência de tipos", url: "https://www.typescriptlang.org/docs/handbook/type-inference.html" },
          { title: "Manual do TypeScript · Tipos literais", url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#literal-types" }
        ],
        fact: "O editor já sabe que o retorno de toFixed é texto, mesmo sem você escrever string."
      },
      {
        title: "Arrays e tuplas",
        minutes: 7,
        intro: "Em uma lista de notas, cada elemento tem o mesmo papel. Em um par formado por nome e nota, o significado depende da posição. Vamos modelar as duas formas.",
        sections: [
          {
            heading: "Arrays para coleções",
            body: "Um array é uma sequência de elementos. O tipo `number[]` indica uma coleção de números e equivale a `Array<number>`. Os índices começam em zero. A propriedade `length` informa o tamanho e `push` adiciona um item no fim da lista.",
            code: `const notas: number[] = [8, 7];
notas.push(9);
// notas.push("10"); // A lista espera números.

let soma = 0;
for (const nota of notas) {
  soma += nota;
}

if (notas.length > 0) {
  console.log(soma / notas.length); // 8
}`,
            explain: "`for...of` visita cada elemento. A cada volta, `nota` recebe um número e a soma aumenta. O teste evita dividir por zero se a lista estiver vazia. Como `const` protege a referência, é possível adicionar itens sem reatribuir a variável."
          },
          {
            heading: "Tuplas para posições conhecidas",
            body: "Uma tupla descreve posições específicas. O par abaixo exige um texto seguido de um número. A desestruturação dá um nome a cada parte. Os rótulos `aluno` e `nota` ajudam na leitura do tipo, mas os valores continuam sendo acessados pela posição.",
            code: `const resultado: [aluno: string, nota: number] = ["Bia", 9];
const [nome, valor] = resultado;

console.log(nome.toUpperCase()); // BIA
console.log(valor.toFixed(1));   // "9.0"
// console.log(resultado[2]); // Não existe a terceira posição.`,
            explain: "Uma lista do tipo `(string | number)[]` permitiria inclusive dois números ou dois textos. A tupla expressa a ordem e a quantidade previstas. Prefira uma tupla somente de leitura quando for importante evitar operações como `push`."
          },
          {
            heading: "Leitura segura e mutabilidade",
            body: "O modificador `readonly` impede alterações por meio daquela referência durante a verificação. Ele funciona tanto em arrays quanto em tuplas. Já uma leitura fora dos limites de um array comum devolve `undefined` em JavaScript.",
            code: `const materias: readonly string[] = ["Lógica", "Cálculo"];
const horario: readonly [number, number] = [9, 30];

// materias.push("Física"); // Bloqueado pelo tipo.
// horario[0] = 10;         // Bloqueado pelo tipo.

const terceira = materias[2];
console.log(terceira ?? "Sem aula"); // Sem aula`,
            explain: "`??` usa o valor à direita se o da esquerda for `null` ou `undefined`. Para o verificador incluir a possibilidade de ausência em acessos por índice, ative `noUncheckedIndexedAccess` no `tsconfig.json`. Essa opção é separada de `strict`."
          }
        ],
        exercise: "Crie uma lista de durações de 10, 15 e 20 minutos. Calcule a soma com `for...of`. Guarde o nome da trilha e a duração total em uma tupla somente de leitura.",
        solution: `const duracoes: number[] = [10, 15, 20];
let total = 0;
for (const minutos of duracoes) {
  total += minutos;
}

const resumo: readonly [string, number] = ["TypeScript", total];
console.log(resumo); // ["TypeScript", 45]`,
        quiz: {
          question: "Qual tipo exige um texto na primeira posição e um número na segunda?",
          options: ["`string[]`", "`[string, number]`", "`(string | number)[]`"],
          correct: 1,
          why: "A tupla define o tipo de cada posição. Um array de união aceita combinações de texto e número em qualquer ordem."
        },
        links: [
          { title: "Manual do TypeScript · Tuplas", url: "https://www.typescriptlang.org/docs/handbook/2/objects.html#tuple-types" },
          { title: "Referência de noUncheckedIndexedAccess", url: "https://www.typescriptlang.org/tsconfig/noUncheckedIndexedAccess.html" }
        ],
        fact: "Uma tupla do TypeScript vira um array comum quando o programa é executado."
      },
      {
        title: "Ausência de valores",
        minutes: 6,
        intro: "Uma nota zero é diferente de uma nota ainda não lançada. Aprenda a preservar essa diferença com `null`, `undefined` e verificações explícitas.",
        sections: [
          {
            heading: "Duas maneiras de sinalizar ausência",
            body: "Muitas APIs usam `null` quando indicam explicitamente que um valor está ausente. Em JavaScript, operações como buscar um elemento inexistente com `find` devolvem `undefined`. Essa convenção pode variar, então confira sempre o contrato da função ou do serviço.",
            code: `const notas: number[] = [0, 6, 8];
const maior = notas.find(nota => nota > 9);
const pendente: number | null = null;

console.log(maior);    // undefined
console.log(pendente); // null`,
            explain: "Em modo estrito, o resultado de `find` aqui tem tipo `number | undefined`. A seta `=>` liga cada elemento da lista à condição testada. O primeiro que satisfizer a condição será retornado. Se nenhum satisfizer, o resultado é `undefined`."
          },
          {
            heading: "Reduza as possibilidades antes de usar o valor",
            body: "O verificador acompanha os caminhos de execução. Quando uma condição elimina uma possibilidade, o tipo pode ficar mais específico naquele trecho. Esse refinamento é conhecido como `narrowing`.",
            code: `const notas = [0, 6, 8];
const primeiraBaixa = notas.find(nota => nota < 5);

if (primeiraBaixa !== undefined) {
  console.log(primeiraBaixa.toFixed(1)); // "0.0"
} else {
  console.log("Sem notas abaixo de 5");
}`,
            explain: "A condição `if (primeiraBaixa)` também descartaria o número zero, pois zero é considerado falso em um teste booleano. A comparação explícita com `undefined` mantém o zero como resultado válido."
          },
          {
            heading: "Use valores padrão com cuidado",
            body: "O operador `?.` interrompe o acesso quando encontra `null` ou `undefined` no valor à esquerda. Ele produz `undefined` nesse caso. Em seguida, `??` permite oferecer um texto substituto. Observe o que acontece quando a nota encontrada vale zero.",
            code: `const notas = [0, 7];
const nota = notas.find(valor => valor < 5);

console.log(nota?.toFixed(1) ?? "Pendente"); // "0.0"
console.log(nota ?? "Pendente"); // 0
console.log(nota || "Pendente"); // "Pendente"`,
            explain: "`||` usa a alternativa sempre que o primeiro valor é considerado falso, o que também inclui `0`, `false` e texto vazio. Prefira `??` quando apenas a ausência justificar a substituição. Se a ausência representa um erro, informe o problema em vez de escondê-lo com um padrão."
          }
        ],
        exercise: "Procure o primeiro saldo negativo na lista `[0, 10, 25]`. Caso exista, mostre o valor com duas casas decimais. Caso contrário, mostre “Sem dívida”. Teste de novo acrescentando -3.",
        solution: `const saldos = [0, 10, 25];
const divida = saldos.find(saldo => saldo < 0);
console.log(divida?.toFixed(2) ?? "Sem dívida");

// Se saldos incluir -3, a saída será "-3.00".`,
        quiz: {
          question: "Qual expressão usa 10 quando `nota` está ausente e preserva uma nota igual a zero?",
          options: ["`nota || 10`", "`nota && 10`", "`nota ?? 10`"],
          correct: 2,
          why: "`??` dá preferência ao valor da esquerda sempre que ele for diferente de `null` e `undefined`. Isso preserva o zero."
        },
        links: [
          { title: "Manual do TypeScript · null e undefined", url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#null-and-undefined" },
          { title: "Manual do TypeScript · Refinamento de tipos", url: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html" }
        ],
        fact: "O operador ?? preserva o zero e o texto vazio. O operador || pode substituí-los."
      }
    ]
  },
  {
    title: "Funções e objetos",
    description: "Combine parâmetros, retornos e propriedades para criar contratos reutilizáveis.",
    level: "Básico",
    lessons: [
      {
        title: "Parâmetros de funções",
        minutes: 7,
        intro: "Uma função agrupa uma tarefa para que você possa repeti-la com entradas diferentes. Vamos calcular a porcentagem concluída de qualquer módulo sem copiar a fórmula.",
        sections: [
          {
            heading: "Da declaração à chamada",
            body: "Os nomes escritos entre parênteses na declaração são os parâmetros. Cada um recebe uma anotação de tipo. Ao chamar a função, você passa argumentos, isto é, os valores concretos que ocuparão essas posições. A palavra `return` envia o resultado de volta a quem fez a chamada.",
            code: `function progresso(concluidas: number, total: number) {
  if (total <= 0) return 0;
  return (concluidas / total) * 100;
}

console.log(progresso(3, 4)); // 75
console.log(progresso(0, 0)); // 0
// progresso("3", 4); // O primeiro argumento é texto.`,
            explain: "Por convenção, um módulo sem aulas tem progresso zero neste aplicativo. A verificação impede a divisão por zero. Os dois parâmetros aceitam números, então cabe a você respeitar a ordem e validar a regra de que o total concluído não pode superar o total de aulas."
          },
          {
            heading: "Parâmetros opcionais e padrão",
            body: "O sinal `?` depois do nome permite omitir o argumento. Ao acessar esse parâmetro, considere a possibilidade de `undefined`. Já um valor padrão substitui o argumento omitido ou passado como `undefined`. Coloque os parâmetros opcionais depois dos obrigatórios.",
            code: `function saudacao(nome: string, curso?: string) {
  if (curso === undefined) return "Olá, " + nome + "!";
  return nome + ", vamos estudar " + curso + "?";
}

function pontos(acertos: number, porAcerto = 10) {
  return acertos * porAcerto;
}

console.log(saudacao("Bia"));       // Olá, Bia!
console.log(pontos(3));             // 30
console.log(pontos(3, 5));          // 15`,
            explain: "O parâmetro `curso` passa a ter tipo `string | undefined` dentro da função. Para `porAcerto`, o compilador infere `number` pelo valor padrão. Passar zero como segundo argumento em `pontos` mantém o zero."
          },
          {
            heading: "Uma quantidade variável de argumentos",
            body: "O parâmetro rest, indicado por `...` antes do nome, reúne os argumentos restantes em um array. Ele precisa ser o último da assinatura. Isso permite calcular o mesmo resultado para qualquer quantidade de aulas.",
            code: `function somarMinutos(...duracoes: number[]) {
  let total = 0;
  for (const valor of duracoes) total += valor;
  return total;
}

console.log(somarMinutos(10, 15, 5)); // 30
console.log(somarMinutos());          // 0`,
            explain: "O corpo sempre recebe uma lista de números, até quando a chamada não fornece argumentos. Se já houver um array chamado `tempos`, use `somarMinutos(...tempos)` para espalhar seus elementos na chamada."
          }
        ],
        exercise: "Crie uma função `tempoPrevisto` que recebe a quantidade de aulas e a duração média, em minutos. Use 15 como duração padrão. Teste com quatro aulas de duração padrão e com duas aulas de 20 minutos.",
        solution: `function tempoPrevisto(aulas: number, media = 15) {
  return aulas * media;
}

console.log(tempoPrevisto(4));     // 60
console.log(tempoPrevisto(2, 20)); // 40`,
        quiz: {
          question: "Qual chamada de `function valor(n: number, taxa = 2) { return n * taxa; }` retorna zero?",
          options: ["`valor(3, 0)`", "`valor(3)`", "`valor(3, undefined)`"],
          correct: 0,
          why: "Zero é um argumento válido e substitui o padrão. Omitir o argumento ou passar `undefined` faz a função usar 2."
        },
        links: [
          { title: "Manual do TypeScript · Funções", url: "https://www.typescriptlang.org/docs/handbook/2/functions.html" },
          { title: "MDN · Funções em JavaScript", url: "https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide/Functions" }
        ],
        fact: "Uma função com parâmetro rest recebe um array vazio se não houver argumentos restantes."
      },
      {
        title: "Retornos e funções como valores",
        minutes: 7,
        intro: "O retorno faz parte do contrato de uma função. Saber o que ela devolve permite encadear cálculos, formatar resultados e usar uma função como argumento de outra.",
        sections: [
          {
            heading: "Descreva o resultado esperado",
            body: "A anotação depois dos parênteses define o tipo de retorno. Ela é opcional quando o compilador consegue inferir o resultado. Em uma função compartilhada, explicitar o retorno ajuda a detectar uma mudança acidental, como formatar um número antes da hora.",
            code: `function media(a: number, b: number): number {
  return (a + b) / 2;
}

function exibirNota(nota: number): string {
  return nota.toFixed(1).replace(".", ",");
}

const resultado = media(8, 9);
console.log(resultado >= 7);          // true
console.log(exibirNota(resultado));   // "8,5"`,
            explain: "A média continua numérica e serve para comparações. A segunda função cuida apenas da apresentação. Se você retornar `toFixed(1)` dentro de `media`, o verificador indicará que um texto não corresponde ao retorno declarado."
          },
          {
            heading: "Retornar ou apenas executar uma ação?",
            body: "Uma função declarada com retorno `void` faz uma ação sem fornecer um resultado útil para o chamador. É comum ao registrar uma mensagem ou atualizar uma interface. Pelo contrário, se você promete retornar um número, todos os caminhos que terminam normalmente devem entregar esse número.",
            code: `function registrar(mensagem: string): void {
  console.log(mensagem);
}

function desconto(valor: number, membro: boolean): number {
  if (membro) return valor * 0.9;
  return valor;
}

registrar("Total de pontos: " + desconto(100, true)); // Total de pontos: 90`,
            explain: "O último `return` contempla o caso em que `membro` é falso. Se ele faltar, o TypeScript em modo estrito percebe que um caminho pode entregar `undefined`, incompatível com `number`."
          },
          {
            heading: "Passe uma função para outra",
            body: "Um callback é uma função fornecida a outra operação para ser chamada por ela. O método `map` chama o callback para cada elemento e monta uma nova lista com os resultados. Veja a diferença entre a seta que descreve o tipo de uma função e a seta que implementa seu comportamento.",
            code: `type Transformacao = (valor: number) => number;
const dobrar: Transformacao = valor => valor * 2;
const ganhos = [5, 8, 10];

const bonus = ganhos.map(dobrar);
console.log(bonus);  // [10, 16, 20]
console.log(ganhos); // [5, 8, 10]`,
            explain: "O nome `Transformacao` representa um tipo de função que aceita um número e devolve um número. Como o contexto já informa o tipo, podemos escrever apenas `valor` na implementação. Em `map(dobrar)` passamos a função para que o próprio método a chame."
          }
        ],
        exercise: "Implemente `emSegundos` com parâmetro e retorno numéricos. Use `map` para converter as durações de 2, 5 e 10 minutos em segundos. Não altere a lista original.",
        solution: `function emSegundos(minutos: number): number {
  return minutos * 60;
}

const tempos = [2, 5, 10];
const segundos = tempos.map(emSegundos);
console.log(segundos); // [120, 300, 600]`,
        quiz: {
          question: "A função `function preco(n: number): number { return n.toFixed(2); }` tem qual problema?",
          options: ["Falta um segundo parâmetro.", "`toFixed` devolve texto e o retorno declarado é numérico.", "O nome da função precisa começar com letra maiúscula."],
          correct: 1,
          why: "A formatação produz `string`. Para preservar o contrato, mantenha o cálculo como `number` e faça a formatação na hora de exibir."
        },
        links: [
          { title: "Manual do TypeScript · Tipos de função", url: "https://www.typescriptlang.org/docs/handbook/2/functions.html#function-type-expressions" },
          { title: "MDN · Array.prototype.map", url: "https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Array/map" }
        ],
        fact: "O método map cria uma nova lista com os valores devolvidos pelo callback."
      },
      {
        title: "Objetos e propriedades",
        minutes: 7,
        intro: "Um objeto reúne informações relacionadas sob nomes que explicam o papel de cada valor. Vamos representar uma aula com título, duração, identificação e progresso.",
        sections: [
          {
            heading: "Descreva a forma de um objeto",
            body: "Escreva entre chaves as propriedades esperadas e seus tipos. Na declaração do tipo, os dois-pontos separam o nome da propriedade do tipo aceito. Ao criar o objeto, separam o nome do valor fornecido.",
            code: `const aula: { titulo: string; minutos: number } = {
  titulo: "Objetos",
  minutos: 12
};

console.log(aula.titulo);       // Objetos
console.log(aula.minutos * 60); // 720`,
            explain: "O ponto permite acessar uma propriedade pelo nome. Ao escrever `aula.`, o editor pode sugerir os nomes disponíveis. Se a propriedade obrigatória `minutos` faltar, o compilador sinaliza o problema na criação do objeto."
          },
          {
            heading: "Controle presença e alteração",
            body: "Use `?` depois do nome quando for válido omitir uma propriedade, e `readonly` antes dele para proibir reatribuições por aquela referência. No exemplo, o identificador permanece estável, mas o estado muda quando a estudante termina a aula.",
            code: `type Aula = {
  readonly id: number;
  titulo: string;
  concluida: boolean;
  resumo?: string;
};

const aula: Aula = { id: 1, titulo: "Objetos", concluida: false };
aula.concluida = true;
// aula.id = 2; // O identificador é somente leitura.

console.log(aula.resumo ?? "Sem resumo"); // Sem resumo`,
            explain: "`const` impede trocar a variável inteira por outro objeto. `readonly` protege a propriedade indicada durante a verificação. Essa proteção é superficial. Se a propriedade contiver uma lista mutável, ainda será possível alterar o conteúdo dessa lista."
          },
          {
            heading: "Atualize sem perder o estado anterior",
            body: "Uma técnica útil em interfaces é produzir um novo objeto a cada alteração. A sintaxe `...` dentro de um objeto copia as propriedades enumeráveis próprias da origem. Para substituir um campo, escreva o novo valor depois da cópia.",
            code: `type Estado = { id: number; concluida: boolean };

function concluir(aula: Estado): Estado {
  return { ...aula, concluida: true };
}

const antes = { id: 1, concluida: false };
const depois = concluir(antes);

console.log(antes.concluida);  // false
console.log(depois.concluida); // true`,
            explain: "A ordem importa. Se a cópia viesse por último, o estado antigo substituiria o novo. A cópia é superficial, então objetos internos continuariam compartilhados entre as duas versões."
          }
        ],
        exercise: "Descreva um livro com `id` numérico somente de leitura, título obrigatório e autor opcional. Crie um livro sem autor e imprima o título seguido de “Autoria desconhecida” quando esse dado faltar.",
        solution: `type Livro = {
  readonly id: number;
  titulo: string;
  autor?: string;
};

const livro: Livro = { id: 1, titulo: "Lógica" };
console.log(livro.titulo + " — " + (livro.autor ?? "Autoria desconhecida"));
// Lógica — Autoria desconhecida`,
        quiz: {
          question: "Em um objeto do tipo `{ readonly id: number; nome?: string }`, qual operação é válida?",
          options: ["Criá-lo com `{ nome: \"Bia\" }`.", "Reatribuir seu `id` depois da criação.", "Criá-lo com `{ id: 1 }`."],
          correct: 2,
          why: "O campo `id` é obrigatório e somente de leitura. O sinal `?` em `nome` permite omitir essa propriedade."
        },
        links: [
          { title: "Manual do TypeScript · Tipos de objeto", url: "https://www.typescriptlang.org/docs/handbook/2/objects.html" },
          { title: "MDN · Trabalhando com objetos", url: "https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide/Working_with_objects" }
        ],
        fact: "O readonly do TypeScript desaparece na compilação. Ele não congela o objeto em execução."
      },
      {
        title: "Quando usar type e interface",
        minutes: 8,
        intro: "Dê nomes aos contratos que aparecem em vários lugares. Vamos modelar os recursos de uma biblioteca e criar uma função que aceite materiais de diferentes formatos.",
        sections: [
          {
            heading: "Dois jeitos de nomear uma estrutura",
            body: "`interface` descreve a estrutura de um objeto. O comando `type` cria um apelido, também chamado de alias, para um tipo. Esse tipo pode ser um objeto, uma tupla ou uma união de valores, entre outras possibilidades. Use uma união de literais para limitar os formatos permitidos.",
            code: `type Formato = "livro" | "vídeo" | "site";

interface Recurso {
  titulo: string;
  formato: Formato;
}

const guia: Recurso = {
  titulo: "Manual de TypeScript",
  formato: "site"
};

console.log(guia.titulo);`,
            explain: "`Formato` aceita exatamente três valores. Escrever `\"podcast\"` agora produziria um diagnóstico. Se o catálogo passar a incluir podcasts, altere a união em um único lugar. Um alias de objeto com os mesmos campos também serviria para `Recurso`."
          },
          {
            heading: "Reaproveite um contrato existente",
            body: "Uma interface pode estender outra com `extends`. Um alias pode reunir tipos com `&`, a interseção. Para pertencer à interseção, o valor deve satisfazer todas as partes ao mesmo tempo. As duas formas abaixo mantêm o título e acrescentam uma informação.",
            code: `interface Material {
  titulo: string;
}

interface Livro extends Material {
  paginas: number;
}

type Video = Material & { minutos: number };

const livro: Livro = { titulo: "Algoritmos", paginas: 240 };
const video: Video = { titulo: "Listas", minutos: 12 };
console.log(livro.titulo, video.titulo);`,
            explain: "Interfaces com o mesmo nome no mesmo escopo podem fundir declarações compatíveis. Um alias não permite redefinir o mesmo nome no mesmo escopo. Uma boa regra inicial é usar `interface` para objetos extensíveis e `type` para uniões e composições."
          },
          {
            heading: "Entenda a compatibilidade estrutural",
            body: "Na tipagem estrutural, o compilador compara os membros exigidos pelo contrato com os membros disponíveis no valor. Uma função que precisa apenas do título aceita diferentes objetos, desde que ofereçam essa propriedade com o tipo correto.",
            code: `interface ComTitulo {
  titulo: string;
}

function rotulo(item: ComTitulo): string {
  return item.titulo.toUpperCase();
}

const livro = { titulo: "Redes", paginas: 180 };
console.log(rotulo(livro)); // REDES

// rotulo({ titulo: "Redes", paginas: 180 });
// No literal direto, a propriedade extra pode indicar um engano.`,
            explain: "A variável `livro` já possui a estrutura exigida. Ao fornecer diretamente um novo objeto literal, o TypeScript também verifica propriedades excedentes para detectar erros de digitação. A interface orienta o desenvolvimento e não gera uma validação automática dos dados externos."
          }
        ],
        exercise: "Crie um tipo `Nivel` com as opções `\"básico\"` e `\"avançado\"`, uma interface `Curso` com título e nível, e outra interface `CursoComAulas` que acrescente uma lista de aulas. Escreva uma função que aceite qualquer `Curso` e mostre o título e o nível. Teste com um `CursoComAulas`.",
        solution: `type Nivel = "básico" | "avançado";

interface Curso {
  titulo: string;
  nivel: Nivel;
}

interface CursoComAulas extends Curso {
  aulas: string[];
}

function descrever(curso: Curso): string {
  return curso.titulo + " (" + curso.nivel + ")";
}

const trilha: CursoComAulas = {
  titulo: "TypeScript",
  nivel: "básico",
  aulas: ["Tipos", "Funções"]
};

console.log(descrever(trilha)); // TypeScript (básico)`,
        quiz: {
          question: "Por que um objeto já guardado em uma variável com `titulo: string` e `paginas: number` pode ser passado a uma função que só exige `titulo: string`?",
          options: ["Porque o objeto possui a estrutura exigida.", "Porque o compilador remove a propriedade extra do objeto.", "Porque toda função aceita qualquer tipo de argumento."],
          correct: 0,
          why: "A compatibilidade estrutural verifica se os membros necessários existem e têm tipos compatíveis. O objeto original mantém seus demais campos."
        },
        links: [
          { title: "Manual do TypeScript · Diferenças entre type e interface", url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#differences-between-type-aliases-and-interfaces" },
          { title: "Manual do TypeScript · Compatibilidade de tipos", url: "https://www.typescriptlang.org/docs/handbook/type-compatibility.html" }
        ],
        fact: "Duas interfaces compatíveis com o mesmo nome no mesmo escopo podem se fundir."
      }
    ]
  }
];
