export const setup = {
  title: "Instalação e primeiros passos de uso",
  description: "Instale o TypeScript, compile uma mensagem para Beto e automatize a compilação.",
  level: "Básico",
  lessons: [
    {
      title: "Instalação e primeiros passos de uso",
      minutes: 12,
      intro: "Vamos aprender a instalar e compilar o TypeScript. Compilar significa transformar código escrito em um formato em código de outro formato. Neste projeto, o compilador lê TypeScript (TS), verifica os tipos e gera JavaScript (JS). Em seguida, o Node.js executa o JavaScript para mostrar uma mensagem a Beto.",
      sections: [
        {
          heading: "Prepare uma pasta nova",
          body: "Instale a versão LTS do Node.js pelo link da aula, caso ainda esteja sem ela. O instalador oficial também inclui o npm, que gerencia pacotes. Em um terminal, fora da pasta do módulo anterior, execute uma linha por vez. Escolha um local sem `tsconfig.json` para experimentar primeiro a compilação de um arquivo isolado.",
          language: "Terminal",
          code: `node --version
npm --version
mkdir mensagens-ts
cd mensagens-ts
mkdir exemplo-compilacao`,
          explain: "As duas primeiras linhas devem mostrar números de versão. O comando `mkdir` cria pastas e `cd` muda a pasta atual. Mantenha o terminal em `mensagens-ts` para todos os comandos desta aula. A subpasta `exemplo-compilacao` vai guardar o programa."
        },
        {
          heading: "Inicie o projeto com o npm",
          body: "O npm guarda o nome do projeto, a versão, os atalhos de execução e a lista de pacotes em um arquivo chamado `package.json`. Crie esse arquivo na pasta atual.",
          language: "Terminal",
          code: `npm init -y`,
          explain: "A opção `-y` aceita as respostas padrão do assistente de configuração. Abra `mensagens-ts` no editor e procure o novo arquivo ao lado da pasta `exemplo-compilacao`."
        },
        {
          heading: "Conheça a instalação global",
          body: "O pacote `typescript` fornece o compilador `tsc`. Se quiser usar esse comando em várias pastas do computador, a instalação global é uma opção. Pode pular este bloco se for usar apenas a instalação local do próximo passo.",
          language: "Terminal",
          code: `npm install -g typescript`,
          explain: "A opção `-g` indica uma instalação global. Confira a versão com `tsc --version`. Essa escolha não registra o compilador no projeto. Se encontrar um erro de permissão, siga com a instalação local."
        },
        {
          heading: "Use a versão do próprio projeto",
          body: "Recomendo instalar o TypeScript localmente para reproduzir o mesmo ambiente de estudo em outras máquinas. Este passo funciona mesmo se você já fez a instalação global.",
          language: "Terminal",
          code: `npm install --save-dev typescript
npx tsc --version`,
          explain: "O npm registra o TypeScript em `devDependencies`, instala os arquivos em `node_modules` e guarda as versões resolvidas em `package-lock.json`. Com o pacote instalado, `npx tsc` encontra o compilador local. Isso evita depender da versão global de cada pessoa."
        },
        {
          heading: "Escreva a mensagem no arquivo index.ts",
          body: "No editor, crie e salve o arquivo `exemplo-compilacao/index.ts`. Cole o bloco inteiro. A função `sendMessage` recebe um nome em formato de texto e um valor booleano. Neste exercício, o valor `true` seleciona a mensagem de permissão e `false` seleciona a de recusa.",
          code: "function sendMessage(userName: string, isLogged: boolean) {\n  console.log(`Olá ${userName}. Você${!isLogged ? \" não\" : \"\"} pode logar.`);\n}\n\nconst userName = \"Beto\";\nconst isLogged = true;\n\nsendMessage(userName, isLogged);",
          explain: "Os tipos `string` e `boolean` orientam a verificação dos argumentos. A função usa crases para inserir o nome e, quando necessário, a palavra “não”. O espaço vem junto com a palavra para a mensagem afirmativa sair com apenas um espaço entre “Você” e “pode”."
        },
        {
          heading: "Compile o arquivo TypeScript",
          body: "Volte ao terminal em `mensagens-ts` e confirme que salvou o arquivo. Antes de criar o `tsconfig.json`, passe o caminho do arquivo ao compilador.",
          language: "Terminal",
          code: `npx tsc exemplo-compilacao/index.ts`,
          explain: "Se a compilação terminar sem diagnósticos, abra `exemplo-compilacao/index.js`. Compare a função gerada com a original. As anotações de tipo desapareceram, mas a lógica da mensagem continua lá. A sintaxe pode variar conforme a versão do compilador. Faça alterações no arquivo `.ts`, pois uma nova compilação substitui o `.js`."
        },
        {
          heading: "Execute o JavaScript e compare as saídas",
          body: "Use o Node.js para executar o arquivo gerado. A compilação prepara o programa e a execução mostra a mensagem no terminal.",
          language: "Terminal",
          code: `node exemplo-compilacao/index.js`,
          explain: "Com `isLogged = true`, o terminal exibe a mensagem afirmativa `Olá Beto. Você pode logar.` Troque o valor por `false` no arquivo `index.ts`, salve, repita a compilação e rode o Node.js outra vez. Agora a mensagem é `Olá Beto. Você não pode logar.` Se o texto continuar igual, confira se compilou a última versão salva."
        },
        {
          heading: "Gere a configuração do projeto",
          body: "Depois de testar as duas mensagens, crie o `tsconfig.json` na raiz de `mensagens-ts`. Esse arquivo reúne as opções do compilador. Abra a referência de configuração nos links da aula para explorar o significado de cada opção.",
          language: "Terminal",
          code: `npx tsc --init`,
          explain: "A partir de agora, use `npx tsc` sem nome de arquivo para compilar o projeto conforme a configuração. O TypeScript 6 introduziu o diagnóstico TS5112 quando você passa um arquivo e há um `tsconfig.json` aplicável. Para repetir a experiência isolada ignorando a configuração de propósito, use `npx tsc --ignoreConfig exemplo-compilacao/index.ts` nas versões que oferecem essa opção."
        }
      ],
      exercise: "Recrie a função `sendMessage`. Faça duas chamadas com o nome Beto, primeiro com `true` e depois com `false`. Compare as saídas em uma única execução. Você pode testar o código TypeScript no Playground ou salvar em `index.ts`, compilar o projeto e executar o JavaScript.",
      solution: "function sendMessage(userName: string, isLogged: boolean) {\n  console.log(`Olá ${userName}. Você${!isLogged ? \" não\" : \"\"} pode logar.`);\n}\n\nconst userName = \"Beto\";\nsendMessage(userName, true);  // Olá Beto. Você pode logar.\nsendMessage(userName, false); // Olá Beto. Você não pode logar.",
      quiz: {
        question: "Antes de criar o `tsconfig.json`, qual comando gera o JavaScript a partir do arquivo da aula?",
        options: ["`node exemplo-compilacao/index.js`", "`npx tsc exemplo-compilacao/index.ts`", "`npm init -y`"],
        correct: 1,
        why: "O comando `npx tsc` chama o compilador. O Node.js executa o arquivo gerado e `npm init -y` cria o `package.json`."
      },
      links: [
        { title: "Node.js · Instalação", url: "https://nodejs.org/en/" },
        { title: "TypeScript · Referência do tsconfig.json", url: "https://www.typescriptlang.org/tsconfig" },
        { title: "TypeScript · Instalação global e local", url: "https://www.typescriptlang.org/download/" },
        { title: "TypeScript 6 · Mudanças na compilação por arquivo", url: "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-6-0.html" }
      ],
      fact: "O arquivo package-lock.json registra as versões exatas dos pacotes instalados pelo npm."
    },
    {
      title: "Mensagens com crases e condições",
      minutes: 6,
      intro: "Como a mesma instrução consegue escrever duas mensagens diferentes para Beto? Vamos separar a frase em partes e acompanhar o que acontece quando o valor de `isLogged` muda.",
      sections: [
        {
          heading: "Insira valores no texto",
          body: "Um texto delimitado por crases se chama template literal. A combinação de um cifrão com chaves, como em `${userName}`, reserva um espaço para o resultado de uma expressão. Esse processo recebe o nome de interpolação.",
          code: "const userName = \"Beto\";\nconst concluidas = 3;\nconst total = 5;\n\nconsole.log(`Olá ${userName}. Faltam ${total - concluidas} aulas.`);\n// Olá Beto. Faltam 2 aulas.",
          explain: "O primeiro espaço recebe o nome e o segundo recebe o resultado da subtração. Troque as crases por aspas comuns e execute de novo. Os marcadores passam a aparecer literalmente no texto."
        },
        {
          heading: "Inverta uma condição com !",
          body: "Quando aparece antes de uma expressão, `!` é o operador de negação lógica. Para um booleano, ele transforma `true` em `false` e `false` em `true`. Experimente prever as duas linhas de saída antes de rodar o exemplo.",
          code: `function conferir(isLogged: boolean) {
  console.log("Original", isLogged, "Inverso", !isLogged);
}

conferir(true);  // Original true Inverso false
conferir(false); // Original false Inverso true`,
          explain: "A negação produz um novo valor. O parâmetro continua intacto. No exemplo de Beto, a expressão `!isLogged` se torna verdadeira quando precisamos acrescentar a palavra “não”."
        },
        {
          heading: "Leia o operador ternário em voz alta",
          body: "A expressão `condição ? opçãoA : opçãoB` escolhe a primeira opção quando a condição é verdadeira e a segunda quando é falsa. Ela recebe o nome de ternária porque tem três partes. Vamos guardar o trecho escolhido em uma variável antes de montar a frase.",
          code: "function mensagem(userName: string, isLogged: boolean) {\n  const trecho = !isLogged ? \" não\" : \"\";\n  return `Olá ${userName}. Você${trecho} pode logar.`;\n}\n\nconsole.log(mensagem(\"Beto\", false)); // Olá Beto. Você não pode logar.\nconsole.log(mensagem(\"Beto\", true));  // Olá Beto. Você pode logar.",
          explain: "Se `isLogged` vale `false`, a negação vale `true` e o trecho recebe `\" não\"`. Se vale `true`, o trecho fica vazio. Uma forma equivalente de escrever a escolha é `isLogged ? \"\" : \" não\"`. Nesse caso, inverter as alternativas elimina a necessidade do operador `!`."
        }
      ],
      exercise: "Escreva uma função que receba o nome de uma pessoa e um booleano `concluiu`. Use crases e um ternário para gerar `Beto, aula concluída!` ou `Beto, aula em andamento.` Teste os dois estados.",
      solution: "function statusDaAula(nome: string, concluiu: boolean) {\n  const estado = concluiu ? \"concluída!\" : \"em andamento.\";\n  return `${nome}, aula ${estado}`;\n}\n\nconsole.log(statusDaAula(\"Beto\", true));\nconsole.log(statusDaAula(\"Beto\", false));",
      quiz: {
        question: "Se `isLogged` vale `false`, qual é o resultado de `!isLogged ? \" não\" : \"\"`?",
        options: ["Um texto vazio.", "O booleano `false`.", "O texto “ não”, com espaço inicial."],
        correct: 2,
        why: "A negação de `false` vale `true`. Por isso o ternário escolhe a primeira expressão, que contém um espaço e a palavra “não”."
      },
      links: [
        { title: "MDN · Template literals", url: "https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Template_literals" },
        { title: "MDN · Operador condicional ternário", url: "https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Operators/Conditional_operator" },
        { title: "MDN · Negação lógica", url: "https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Operators/Logical_NOT" }
      ],
      fact: "Uma condição ternária só avalia a alternativa escolhida pela condição."
    },
    {
      title: "Depurando o programa de Beto",
      minutes: 8,
      intro: "Beto recebeu a mensagem de permissão quando deveria receber a de recusa. Vamos investigar três causas possíveis e criar um teste para a falha não voltar.",
      sections: [
        {
          heading: "Confira os tipos na chamada",
          body: "Primeiro, leia o diagnóstico do compilador. O texto `\"false\"` e o booleano `false` têm aparências parecidas, mas produzem resultados diferentes. Remova as barras da linha comentada para observar o erro TS2345 e volte a comentá-la antes de executar.",
          code: `function permissao(isLogged: boolean) {
  return isLogged ? "Pode logar" : "Não pode logar";
}

// console.log(permissao("false")); // TS2345
console.log(permissao(false)); // Não pode logar

console.log(typeof "false"); // string
console.log(typeof false);   // boolean`,
          explain: "O diagnóstico aponta um argumento incompatível com o parâmetro. A primeira pista costuma estar na linha da chamada. O operador `typeof` permite conferir qual tipo de valor realmente chegou ao programa durante a execução."
        },
        {
          heading: "Valide entradas antes de usá-las",
          body: "Uma entrada que vem de um formulário pode conter texto. Usar `Boolean(\"false\")` produz `true` porque o texto tem caracteres. Para evitar esse engano, escreva uma regra que aceite apenas as duas palavras previstas. Se chegar outra coisa, comunique o erro.",
          code: `function lerEstado(entrada: string): boolean {
  if (entrada === "true") return true;
  if (entrada === "false") return false;
  throw new Error("Estado inválido");
}

console.log(lerEstado("false")); // false

try {
  console.log(lerEstado("talvez"));
} catch (erro) {
  if (erro instanceof Error) console.log(erro.message);
}
// Estado inválido`,
          explain: "`\"talvez\"` é um texto válido para o parâmetro, mas está fora das opções aceitas pelo programa. A instrução `throw` interrompe o fluxo normal e sinaliza uma exceção. O bloco `catch` recebe o problema. A condição `instanceof Error` permite acessar a mensagem com segurança."
        },
        {
          heading: "Transforme o erro em um teste",
          body: "Isole a decisão em uma função que devolve texto. Compare as respostas reais com as esperadas para cada entrada. Essa técnica é um teste de unidade, pois verifica uma pequena parte do programa por vez.",
          code: "function mensagem(nome: string, permitido: boolean): string {\n  const trecho = permitido ? \"\" : \" não\";\n  return `Olá ${nome}. Você${trecho} pode logar.`;\n}\n\nfunction testar(valor: boolean, esperado: string) {\n  const obtido = mensagem(\"Beto\", valor);\n  if (obtido !== esperado) {\n    throw new Error(`Esperava “${esperado}” e recebi “${obtido}”`);\n  }\n  console.log(\"Passou\", valor);\n}\n\ntestar(true, \"Olá Beto. Você pode logar.\");\ntestar(false, \"Olá Beto. Você não pode logar.\");",
          explain: "Troque as opções do ternário de lugar para simular um defeito. O código continua bem tipado, mas o teste interrompe a execução e mostra a diferença. Restaure a ordem e confirme que aparecem duas mensagens de sucesso. A comparação também detecta espaços duplicados."
        }
      ],
      exercise: "Escreva uma função que transforme o texto `\"sim\"` em `true` e `\"não\"` em `false`. Rejeite qualquer outra entrada com uma exceção. Teste as duas entradas válidas e trate o erro para `\"talvez\"`.",
      solution: `function confirmar(texto: string): boolean {
  if (texto === "sim") return true;
  if (texto === "não") return false;
  throw new Error("Responda sim ou não.");
}

console.log(confirmar("sim")); // true
console.log(confirmar("não")); // false
try {
  confirmar("talvez");
} catch (erro) {
  if (erro instanceof Error) console.log(erro.message);
}`,
      quiz: {
        question: "Por que a expressão `Boolean(\"false\")` produz `true`?",
        options: ["Qualquer texto com pelo menos um caractere é verdadeiro em contexto booleano.", "O TypeScript corrige a palavra automaticamente.", "O navegador ignora as aspas ao executar."],
        correct: 0,
        why: "A conversão verifica se o texto está vazio. Para interpretar as palavras “true” e “false”, compare explicitamente a entrada com cada opção."
      },
      links: [
        { title: "TypeScript · Refinamento com typeof e instanceof", url: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html" },
        { title: "MDN · Fluxo de controle e tratamento de erros", url: "https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide/Control_flow_and_error_handling" }
      ],
      fact: "Até um texto com um único espaço vira true quando convertido com Boolean."
    },
    {
      title: "Automação com npm e modo watch",
      minutes: 9,
      intro: "Ao testar mudanças na mensagem, é fácil esquecer de compilar antes de executar. Vamos criar atalhos do npm e fazer o compilador acompanhar o arquivo a cada salvamento.",
      sections: [
        {
          heading: "Defina onde procurar e onde gravar",
          body: "Volte ao projeto `mensagens-ts`. Mantenha o programa de Beto em `exemplo-compilacao/index.ts`. No `tsconfig.json` criado para este exercício, use a configuração abaixo. Ela define uma pasta de origem e uma de saída para separar o código que você escreve do código gerado.",
          language: "JSON",
          code: `{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "strict": true,
    "noEmitOnError": true,
    "rootDir": "exemplo-compilacao",
    "outDir": "dist"
  },
  "include": ["exemplo-compilacao/**/*.ts"]
}`,
          explain: "A lista `include` seleciona os arquivos TypeScript dessa pasta e de suas subpastas. O caminho de saída é calculado em relação a `rootDir`. Por isso, `index.ts` passa a gerar `dist/index.js`. O antigo `exemplo-compilacao/index.js` pode continuar no disco, mas já não recebe as mudanças desta configuração."
        },
        {
          heading: "Crie os atalhos no package.json",
          body: "No terminal, dentro de `mensagens-ts`, execute os comandos abaixo. Eles registram atalhos na seção `scripts` de `package.json`. Use a instalação local do compilador para que os comandos encontrem a versão registrada no projeto.",
          language: "Terminal",
          code: `npm pkg set "scripts.check=tsc --noEmit"
npm pkg set "scripts.build=tsc"
npm pkg set "scripts.start=npm run build && node dist/index.js"
npm pkg set "scripts.watch=tsc --watch"`,
          explain: "`check` verifica o programa sem gerar arquivos. `build` compila usando o projeto. O atalho `start` usa `&&` para executar o JavaScript apenas se a compilação terminar com sucesso. Isso evita mostrar uma saída antiga quando o código atual tem um erro de tipo."
        },
        {
          heading: "Rode o projeto e acompanhe as alterações",
          body: "Execute as duas primeiras linhas para verificar e iniciar o programa. A terceira inicia o modo de observação, também chamado de watch, e mantém o terminal ocupado. Deixe essa janela aberta.",
          language: "Terminal",
          code: `npm run check
npm start
npm run watch`,
          explain: "Mude Beto para outro nome e salve `index.ts`. Espere o compilador indicar que não há erros. Em um segundo terminal na mesma pasta, rode `node dist/index.js` para ver a novidade. O modo watch do compilador recompila quando o arquivo muda. A execução do Node.js é um passo separado. Para encerrar a observação, pressione Ctrl+C no primeiro terminal."
        },
        {
          heading: "Acompanhe uma mudança de regra",
          body: "Substitua o exemplo de `index.ts` pelo bloco abaixo. Agora o programa remove espaços das extremidades do nome e usa “visitante” se a entrada estiver vazia. Compare a saída das duas chamadas no Playground ou execute localmente depois da recompilação.",
          code: "function saudar(nome: string) {\n  const limpo = nome.trim();\n  const destino = limpo === \"\" ? \"visitante\" : limpo;\n  return `Olá ${destino}.`;\n}\n\nconsole.log(saudar(\"  Beto  \")); // Olá Beto.\nconsole.log(saudar(\"   \"));      // Olá visitante.",
          explain: "Para testar a automação, troque a primeira chamada por `saudar(123)` e salve. Observe o diagnóstico. Com `noEmitOnError`, o compilador não atualiza a saída quando há erros, então o JavaScript antigo pode continuar no disco. Restaure o argumento de texto e confira a próxima compilação."
        }
      ],
      exercise: "Crie uma função que remova espaços do nome antes de montar a mensagem de permissão. Use “visitante” quando só houver espaços. Teste com `\"  Beto  \"` e `true`, depois com `\"   \"` e `false`. No computador, confirme o resultado com `npm start`.",
      solution: "function mensagem(nome: string, permitido: boolean): string {\n  const limpo = nome.trim();\n  const pessoa = limpo === \"\" ? \"visitante\" : limpo;\n  const trecho = permitido ? \"\" : \" não\";\n  return `Olá ${pessoa}. Você${trecho} pode logar.`;\n}\n\nconsole.log(mensagem(\"  Beto  \", true)); // Olá Beto. Você pode logar.\nconsole.log(mensagem(\"   \", false)); // Olá visitante. Você não pode logar.",
      quiz: {
        question: "Com os atalhos desta aula, o que acontece após salvar uma alteração válida enquanto `npm run watch` está ativo?",
        options: ["O npm instala uma nova versão do TypeScript.", "O compilador atualiza o JavaScript e você pode executá-lo com o Node.js.", "O compilador executa automaticamente a função de saudação."],
        correct: 1,
        why: "O atalho chama `tsc --watch`. Ele monitora mudanças e recompila os arquivos. Para ver a mensagem no terminal, execute o JavaScript gerado."
      },
      links: [
        { title: "npm · Scripts do package.json", url: "https://docs.npmjs.com/cli/v11/using-npm/scripts/" },
        { title: "npm · Editar o package.json com npm pkg", url: "https://docs.npmjs.com/cli/v11/commands/npm-pkg/" },
        { title: "TypeScript · Opções de linha de comando", url: "https://www.typescriptlang.org/docs/handbook/compiler-options.html" }
      ],
      fact: "Ao executar scripts, o npm inclui os comandos dos pacotes locais no caminho de busca."
    }
  ]
};
