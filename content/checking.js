const handbook = {
  title: 'Manual do TypeScript · Verificação de tipos estática',
  url: 'https://www.typescriptlang.org/docs/handbook/2/basic-types.html#static-type-checking'
}
const vsCode = {
  title: 'VS Code · Trabalhar com TypeScript',
  url: 'https://code.visualstudio.com/docs/languages/typescript'
}
const noEmit = {
  title: 'Configuração do TypeScript · noEmit',
  url: 'https://www.typescriptlang.org/tsconfig/noEmit.html'
}

export const checking = {
  title: 'Sendo mais produtivo com a verificação de tipo estático',
  description: 'Encontre erros enquanto escreve no VS Code, entenda os avisos do TypeScript e confira suas correções.',
  level: 'Básico',
  lessons: [
    {
      title: 'Sendo mais produtivo com a verificação de tipo estático',
      minutes: 8,
      intro: 'Beto estudou 20 minutos e fez mais 5 de revisão. O aplicativo mostrou 205 minutos. Vamos descobrir como o TypeScript pode apontar a causa no VS Code antes mesmo de você executar o programa.',
      sections: [
        {
          heading: 'Por que a soma virou 205?',
          body: 'Imagine que o aplicativo recebeu o tempo de estudo de um campo de texto. O valor parece um número na tela, mas chegou ao programa como uma sequência de caracteres. Tente prever o resultado antes de ler a última linha.',
          code: `const entrada = "20";
const revisao = 5;
const total = entrada + revisao;
console.log(total); // "205"`,
          explain: 'Quando um dos operandos é texto, o operador `+` pode concatenar os valores. O JavaScript formou o texto `"205"`. O TypeScript também aceita essa expressão e infere `string` para `total`. Para descobrir a incompatibilidade, precisamos indicar que o resultado deve ser numérico.'
        },
        {
          heading: 'Encontre o erro enquanto digita',
          body: 'Um dos principais objetivos do TypeScript é verificar estaticamente os tipos de programas JavaScript. “Estática” significa que a análise usa o código, as declarações e os tipos inferidos antes da execução. O VS Code integra esse serviço ao editor. Crie um arquivo `tempo.ts`, cole o exemplo e remova as duas barras do início da segunda linha.',
          code: `const entrada = "20";
// const minutos: number = entrada;
const revisao = 5;
console.log(revisao);`,
          explain: 'Passe o cursor sobre o trecho sublinhado. O diagnóstico `TS2322` informa que o texto recebido é incompatível com o número esperado. Você pode observar o mesmo problema no Playground. A anotação `: number` descreve uma exigência. O valor continua sendo texto até que o programa o converta.'
        },
        {
          heading: 'Corrija a origem do problema',
          body: 'Para a entrada conhecida `"20"`, use `Number` para obter um número antes da soma. Rode este bloco sozinho e confira tanto o resultado quanto o tipo do valor calculado.',
          code: `const entrada = "20";
const minutos: number = Number(entrada);
const revisao = 5;
const total = minutos + revisao;
console.log(total, typeof total); // 25 "number"`,
          explain: 'A verificação já consegue confirmar que os dois operandos são números. Um texto como `"vinte"` ainda pode gerar `NaN`, um valor numérico inválido para a duração. Na última aula, vamos validar a entrada antes de usá-la.'
        }
      ],
      exercise: 'Ative a verificação abaixo e selecione o primeiro diagnóstico. Corrija o código para somar os 15 minutos recebidos em texto aos 10 de revisão. Mantenha a anotação numérica. Quando o aviso desaparecer, execute no Playground e confira se o resultado é 25.',
      starter: `const entrada = "15";
const minutos: number = entrada;
const revisao = 10;
console.log(minutos + revisao);`,
      solution: `const entrada = "15";
const minutos: number = Number(entrada);
const revisao = 10;
console.log(minutos + revisao); // 25`,
      quiz: {
        question: 'Por que o TypeScript aceita `const total = "20" + 5`, mas indica um erro ao exigir `const total: number = "20" + 5`?',
        options: [
          'O VS Code executa a conta só na segunda declaração.',
          'A expressão produz texto e a segunda declaração exige um número.',
          'As aspas são removidas automaticamente na primeira declaração.'
        ],
        correct: 1,
        why: 'O resultado inferido é `string` nos dois casos. A segunda declaração torna explícita a incompatibilidade com `number`.'
      },
      links: [handbook, vsCode],
      fact: 'O VS Code pode mostrar um erro de tipos antes de você salvar o arquivo.'
    },
    {
      title: 'Como ler os diagnósticos do VS Code',
      minutes: 9,
      intro: 'Uma linha sublinhada é o começo da investigação. Vamos usar a posição do erro, o código do diagnóstico e os tipos envolvidos para encontrar uma correção que faça sentido para o aluno.',
      sections: [
        {
          heading: 'Compare o argumento com o parâmetro',
          body: 'O parâmetro é o nome que a função declara. O argumento é o valor passado na chamada. Aqui a função recebe uma quantidade de minutos e devolve o dobro. Descomente a última linha no editor.',
          code: `function dobrarTempo(minutos: number) {
  return minutos * 2;
}

console.log(dobrarTempo(12)); // 24
// dobrarTempo("12");`,
          explain: 'O diagnóstico `TS2345` aponta o argumento `"12"`. Leia a mensagem procurando primeiro o que foi recebido, `string`, e depois o que era esperado, `number`. Como o valor está escrito diretamente no código, a correção mais simples é usar o número `12`.'
        },
        {
          heading: 'Verifique o nome da propriedade',
          body: 'Crie um objeto e tente acessar uma propriedade com uma letra faltando. Para descobrir quais nomes existem, digite `aula.` e consulte a lista de sugestões do editor. Apague o ponto solto antes de continuar.',
          code: `const aula = { titulo: "Tipos", minutos: 15 };
// console.log(aula.minuto);
console.log(aula.minutos); // 15`,
          explain: 'Ao descomentar a segunda linha, o editor pode sugerir `minutos` no diagnóstico `TS2551`. Quando não há um nome parecido, é comum aparecer `TS2339`. Confira o objeto antes de aceitar uma sugestão. Acrescentar outra propriedade só para silenciar o erro poderia duplicar o dado.'
        },
        {
          heading: 'Navegue pelos problemas em ordem',
          body: 'No menu Exibir do VS Code, abra o painel Problemas. O atalho padrão é `Ctrl+Shift+M` no Windows e Linux ou `Shift+Command+M` no macOS. Descomente as duas linhas, pressione `F8` para ir ao próximo diagnóstico e use `Shift+F8` para voltar.',
          code: `const encontro = { minutos: 30, titulo: "Objetos" };
// const duracao: number = encontro.titulo;
// console.log(encontro.minuto);
console.log(encontro.minutos); // 30`,
          explain: 'O primeiro problema é escolher a propriedade errada. O segundo é um erro de grafia. Use `encontro.minutos` em ambos os lugares. Confira o painel depois de cada mudança, pois uma correção também pode resolver outros diagnósticos relacionados.'
        }
      ],
      exercise: 'A função espera um número de minutos. Corrija primeiro o nome da propriedade, depois confira o tipo exigido pela função. Preserve a duração registrada no objeto. Ao executar a solução, a saída deve ser 40.',
      starter: `const aula = { minutos: 20, titulo: "Revisão" };

function dobro(minutos: number) {
  return minutos * 2;
}

console.log(dobro(aula.minuto));`,
      solution: `const aula = { minutos: 20, titulo: "Revisão" };

function dobro(minutos: number) {
  return minutos * 2;
}

console.log(dobro(aula.minutos)); // 40`,
      quiz: {
        question: 'Ao ver `TS2345` na chamada `dobrarTempo("12")`, o que vale a pena conferir primeiro?',
        options: [
          'O tipo do argumento e o tipo declarado pelo parâmetro.',
          'A cor escolhida para o tema do editor.',
          'O nome da pasta onde está o arquivo JavaScript gerado.'
        ],
        correct: 0,
        why: 'O diagnóstico informa uma incompatibilidade na passagem de um argumento. Inspecione o valor fornecido e a assinatura da função.'
      },
      links: [vsCode, {title:'VS Code · Erros e avisos',url:'https://code.visualstudio.com/docs/editing/editingevolved#_errors-warnings'}, handbook],
      fact: 'No VS Code, F8 percorre os problemas do arquivo e Shift com F8 volta ao anterior.'
    },
    {
      title: 'Renomeie e altere dados com segurança',
      minutes: 9,
      intro: 'O time decidiu esclarecer a unidade da duração de uma aula. A propriedade que se chamava tempo vai passar a se chamar minutos. Vamos usar o editor para encontrar os pontos afetados e conferir se a mudança preserva o significado.',
      sections: [
        {
          heading: 'Localize os usos de um símbolo',
          body: 'Um símbolo é um nome que o editor associa a uma declaração. Em um arquivo `.ts`, coloque o cursor em `tempo` dentro do objeto. Use `Shift+F12` para ver as referências. Na linha da soma, use `F12` sobre a propriedade para ir à definição.',
          code: `const aula = { titulo: "Uniões", tempo: 18 };
const tempo = "ensolarado";

console.log(aula.tempo + 2); // 20
console.log(tempo);          // ensolarado`,
          explain: 'A propriedade `aula.tempo` e a variável `tempo` têm a mesma grafia, mas representam dados distintos. Ver as referências mostra quais usos pertencem à declaração escolhida.'
        },
        {
          heading: 'Faça a alteração com F2',
          body: 'No exemplo anterior, selecione a propriedade `tempo` do objeto, pressione `F2` e digite `minutos`. Confira os usos que o editor atualizou e compare seu arquivo com o resultado esperado abaixo.',
          code: `const aula = { titulo: "Uniões", minutos: 18 };
const tempo = "ensolarado";

console.log(aula.minutos + 2); // 20
console.log(tempo);            // ensolarado`,
          explain: 'A ação Renomear Símbolo acompanha os usos reconhecidos pelo serviço de linguagem. Se o mesmo dado aparecer em arquivos JSON externos ou em outro sistema, confira esses pontos separadamente.'
        },
        {
          heading: 'Use o tipo para localizar cadastros incompletos',
          body: 'Agora cada aula precisa informar a duração. Dê um nome ao formato esperado com `type` e observe o que acontece se um cadastro antigo omitir a nova propriedade obrigatória.',
          code: `type Aula = { titulo: string; minutos: number };
// const antiga: Aula = { titulo: "Uniões" };

const revisada: Aula = { titulo: "Uniões", minutos: 18 };
console.log(revisada.minutos); // 18`,
          explain: 'Ao ativar a linha comentada, você verá `TS2741`. A mensagem indica qual dado obrigatório está ausente. Verifique a duração real antes de preencher o campo. Tornar a propriedade opcional mudaria a regra para todas as aulas.'
        }
      ],
      exercise: 'O cadastro da aula de Funções ficou incompleto. A duração confirmada é 25 minutos. Identifique a propriedade ausente, complete o objeto e mantenha a regra que exige duração em todas as aulas.',
      starter: `type Aula = { titulo: string; minutos: number };
const aula: Aula = { titulo: "Funções" };
console.log(aula.minutos);`,
      solution: `type Aula = { titulo: string; minutos: number };
const aula: Aula = { titulo: "Funções", minutos: 25 };
console.log(aula.minutos); // 25`,
      quiz: {
        question: 'O nome `tempo` representa uma propriedade e uma variável independente. Qual ação do VS Code ajuda a alterar apenas os usos da propriedade?',
        options: [
          'Substituir o texto em todos os arquivos.',
          'Apagar a declaração do objeto.',
          'Selecionar a propriedade e usar Renomear Símbolo com F2.'
        ],
        correct: 2,
        why: 'A renomeação usa as referências associadas à declaração selecionada. Ainda vale revisar as alterações e testar a aplicação.'
      },
      links: [{title:'VS Code · Renomear símbolos',url:'https://code.visualstudio.com/docs/editing/refactoring#_rename-symbol'}, vsCode],
      fact: 'Duas variáveis podem ter o mesmo nome e representar símbolos diferentes para o editor.'
    },
    {
      title: 'Confira o projeto e teste os limites dos tipos',
      minutes: 10,
      intro: 'O editor ficou sem avisos. Será que o aplicativo já calcula o tempo corretamente? Vamos verificar o projeto inteiro, testar dados inesperados e procurar um erro que passa pela checagem de tipos.',
      sections: [
        {
          heading: 'Verifique os arquivos do projeto',
          body: 'Abra o terminal na pasta que contém o `tsconfig.json` e a instalação local do TypeScript, como no módulo de instalação. Use o primeiro comando para uma verificação única. O segundo mantém o compilador acompanhando as alterações nos arquivos salvos.',
          language: 'Terminal',
          code: `npx tsc --noEmit --project .
npx tsc --noEmit --project . --watch`,
          explain: 'A opção `--project .` seleciona a configuração da pasta atual. Com `--noEmit`, o compilador verifica os arquivos incluídos no projeto sem gerar o JavaScript. Encerre o modo contínuo com `Ctrl+C`. Se o resultado divergir do editor, confira se ambos usam a mesma versão do TypeScript e a mesma configuração.'
        },
        {
          heading: 'Valide os dados quando eles chegarem',
          body: 'O compilador conhece o tipo de retorno de `Number`. Só durante a execução saberemos o que foi digitado. Para aceitar minutos inteiros de zero em diante, vamos rejeitar texto vazio, valores fracionários, negativos e valores que não sejam números inteiros seguros.',
          code: `function lerMinutos(texto: string): number | null {
  if (texto.trim() === "") return null;
  const valor = Number(texto);
  if (!Number.isSafeInteger(valor) || valor < 0) return null;
  return valor;
}

console.log(lerMinutos("0"));     // 0
console.log(lerMinutos("20"));    // 20
console.log(lerMinutos("vinte")); // null
console.log(lerMinutos(" "));     // null`,
          explain: 'O teste de texto vazio evita que espaços virem zero. `Number.isSafeInteger` descarta `NaN`, valores infinitos e números fora da faixa de inteiros seguros. Retornar `null` permite tratar um valor inválido separadamente de uma duração zero.'
        },
        {
          heading: 'Compare o resultado com a regra do aplicativo',
          body: 'Uma função que recebe minutos e devolve segundos pode usar uma fórmula errada e ainda produzir um número. Escreva um teste com uma resposta conhecida. Depois troque `*` por `/` e observe qual verificação percebe a diferença.',
          code: `function emSegundos(minutos: number): number {
  return minutos * 60;
}

console.assert(emSegundos(2) === 120, "Dois minutos são 120 segundos");
console.assert(emSegundos(0) === 0, "Zero deve continuar zero");
console.log(emSegundos(2)); // 120`,
          explain: 'As duas operações produzem `number`. O teste com dois minutos revela a divisão incorreta, enquanto o teste com zero passa nos dois casos. A verificação estática e os testes de execução respondem a perguntas diferentes.'
        }
      ],
      exercise: 'A função deve somar minutos de estudo e de revisão. Ative a verificação, corrija o argumento incompatível e confira o resultado no Playground. O programa também contém um erro de lógica. Ajuste a operação para que o teste de 20 minutos mais 5 de revisão passe.',
      starter: `function total(estudo: number, revisao: number): number {
  return estudo - revisao;
}

const resultado = total(20, "5");
console.assert(resultado === 25, "Esperado: 25");
console.log(resultado);`,
      solution: `function total(estudo: number, revisao: number): number {
  return estudo + revisao;
}

const resultado = total(20, 5);
console.assert(resultado === 25, "Esperado: 25");
console.log(resultado); // 25`,
      quiz: {
        question: 'Qual problema pode permanecer mesmo quando `npx tsc --noEmit` termina sem erros?',
        options: [
          'Uma fórmula que divide dois números quando a regra pede uma multiplicação.',
          'Uma atribuição direta de `"vinte"` a uma variável declarada como `number` em código verificado.',
          'Uma chamada que passa `true` a um parâmetro declarado como `number` em código verificado.'
        ],
        correct: 0,
        why: 'Multiplicação e divisão entre números têm resultado numérico. Um teste com uma resposta conhecida ajuda a identificar qual operação atende à regra.'
      },
      links: [noEmit, {title:'Manual · Opções do compilador',url:'https://www.typescriptlang.org/docs/handbook/compiler-options.html'}, handbook],
      fact: 'Uma conta errada também pode devolver um número. Vale testar com uma resposta que você já conhece.'
    }
  ]
}
