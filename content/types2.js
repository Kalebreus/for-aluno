export const types2 = {
  title: "Entenda os tipos no TypeScript - Parte 2",
  description: "Explore tipos em cadastros, valide entradas e conheça bigint e symbol.",
  level: "Básico",
  lessons: [
    {
      title: "Entenda os tipos no TypeScript - Parte 2",
      minutes: 8,
      intro: "Vamos continuar explorando os tipos do TypeScript com um desafio de matrícula. A escola antiga usa códigos numéricos, como 42. A nova emite códigos de texto, como “br-042”. Como aceitar os dois formatos sem perder os zeros à esquerda?",
      sections: [
        {
          heading: "Um identificador com dois formatos",
          body: "A barra vertical `|` permite reunir tipos em uma união. Leia `string | number` como “texto ou número”. Com a palavra `type`, damos um nome à combinação. Esse nome é um apelido de tipo, também chamado de alias.",
          code: `type Matricula = string | number;

const antiga: Matricula = 42;
const nova: Matricula = "0042";

console.log(String(antiga)); // "42"
console.log(String(nova));   // "0042"
// const invalida: Matricula = true; // Não aceita booleano`,
          explain: "A função `String` produz texto para os dois valores. Já `Number(\"0042\")` devolveria 42. Se os zeros fazem parte do código, converter para número faria duas matrículas diferentes parecerem iguais."
        },
        {
          heading: "Confira o valor antes de escolher a operação",
          body: "Para imprimir uma carteirinha, queremos colocar as letras em maiúsculas. A operação `toUpperCase()` só funciona com texto. O operador `typeof` descobre qual formato chegou enquanto o programa roda.",
          code: `function imprimirCodigo(id: string | number): string {
  if (typeof id === "string") {
    return id.trim().toUpperCase();
  }
  return String(id);
}

console.log(imprimirCodigo(" br-042 ")); // "BR-042"
console.log(imprimirCodigo(42));         // "42"`,
          explain: "Dentro do `if`, o TypeScript sabe que `id` é texto. O método `trim()` remove espaços das extremidades. Como esse caminho já devolveu uma resposta, só sobra a possibilidade de um número na última linha da função."
        },
        {
          heading: "Ofereça apenas as escolhas disponíveis",
          body: "Na hora de retirar a carteirinha, o estudante escolhe o formato. Podemos usar valores exatos como tipos, chamados de tipos literais. A união limita a escolha aos formatos que a escola oferece.",
          code: `type Formato = "digital" | "impresso";

function instrucoes(formato: Formato): string {
  if (formato === "digital") return "Abra o aplicativo.";
  return "Retire na secretaria.";
}

console.log(instrucoes("digital")); // "Abra o aplicativo."
// instrucoes("papel"); // O nome aceito é "impresso".`,
          explain: "Experimente escrever outro formato entre aspas na chamada. O editor sinaliza a escolha inválida. Se o valor vier de um formulário, o programa ainda precisa verificar se ele corresponde a uma das opções."
        }
      ],
      exercise: "Crie um tipo `Codigo` que aceite texto ou número. Escreva uma função que retire espaços de códigos de texto e adicione o prefixo “N-” aos numéricos. Teste com `0` e `\" 007 \"`.",
      solution: `type Codigo = string | number;

function etiqueta(codigo: Codigo): string {
  if (typeof codigo === "string") return codigo.trim();
  return "N-" + codigo;
}

console.log(etiqueta(0));       // "N-0"
console.log(etiqueta(" 007 ")); // "007"`,
      quiz: {
        question: "Qual declaração aceita apenas os textos “digital” e “impresso”?",
        options: ["type Formato = string", "type Formato = \"digital\" | \"impresso\"", "type Formato = string | number"],
        correct: 1,
        why: "Os dois literais delimitam as escolhas. O tipo string sozinho permitiria qualquer texto, inclusive um formato digitado incorretamente."
      },
      links: [
        { title: "Documentação dos tipos", url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html" }
      ],
      fact: "Uma união de literais permite ao editor sugerir as escolhas aceitas enquanto você digita."
    },
    {
      title: "Propriedades opcionais no cadastro de Beto",
      minutes: 8,
      intro: "Beto acabou de criar uma conta. Ele preencheu o nome e vai informar o endereço depois. Vamos mostrar o perfil desde já, sem exigir uma cidade fictícia nem confundir uma pontuação zero com uma pontuação desconhecida.",
      sections: [
        {
          heading: "Marque o que pode faltar",
          body: "O sinal `?` depois do nome de uma propriedade permite omiti-la ao criar o objeto. Se Beto informar o endereço, a cidade precisa estar presente. O tipo abaixo representa essas duas regras.",
          code: `type Cadastro = {
  nome: string;
  endereco?: { cidade: string };
};

const beto: Cadastro = { nome: "Beto" };
console.log(beto.nome);     // "Beto"
console.log(beto.endereco); // undefined`,
          explain: "O campo `nome` é obrigatório. A leitura de `endereco` pode devolver um objeto ou `undefined`. Tentar acessar diretamente `beto.endereco.cidade` daria erro quando o endereço estivesse ausente."
        },
        {
          heading: "Leia a cidade com segurança",
          body: "O encadeamento opcional `?.` interrompe a leitura se o valor à esquerda for `null` ou `undefined`. O operador `??` permite escolher o que exibir nesses dois casos.",
          code: `type Perfil = {
  nome: string;
  endereco?: { cidade: string };
};

function localizar(pessoa: Perfil): string {
  const cidade = pessoa.endereco?.cidade ?? "Cidade pendente";
  return pessoa.nome + " · " + cidade;
}

const beto: Perfil = { nome: "Beto" };
console.log(localizar(beto)); // "Beto · Cidade pendente"

beto.endereco = { cidade: "Recife" };
console.log(localizar(beto)); // "Beto · Recife"`,
          explain: "No primeiro acesso, `?.` produz `undefined` e `??` escolhe a mensagem. No segundo, a cidade já existe. O texto provisório vale só para a exibição e nunca é gravado no cadastro."
        },
        {
          heading: "Mantenha o zero no placar",
          body: "Um aluno que começou com zero pontos tem uma pontuação registrada. O operador lógico `||` escolheria o valor alternativo para qualquer valor considerado falso pelo JavaScript, inclusive zero. Compare as duas saídas.",
          code: `function placar(pontos?: number): void {
  console.log(pontos ?? "Sem registro");
  console.log(pontos || "Sem registro");
}

placar(0); // 0 e "Sem registro"
placar();  // "Sem registro" nas duas linhas`,
          explain: "Use `??` quando apenas a ausência justificar o valor alternativo. Ele também preserva textos vazios. Se uma cidade com apenas espaços for inválida, sua aplicação precisa de uma regra adicional para tratar esse caso."
        }
      ],
      exercise: "No cadastro de Beto, crie um campo opcional `preferencias` com a propriedade `som` do tipo booleano. Devolva `true` se ainda não houver preferências e mantenha a escolha de Beto quando ele desligar o som.",
      solution: `type Conta = {
  nome: string;
  preferencias?: { som: boolean };
};

function somAtivo(conta: Conta): boolean {
  return conta.preferencias?.som ?? true;
}

const beto: Conta = { nome: "Beto" };
console.log(somAtivo(beto)); // true
beto.preferencias = { som: false };
console.log(somAtivo(beto)); // false`,
      quiz: {
        question: "Se Beto tem zero pontos, qual é o resultado de pontos ?? 10?",
        options: ["10", "undefined", "0"],
        correct: 2,
        why: "Zero é um número válido. O operador ?? só escolhe o valor da direita se o da esquerda for null ou undefined."
      },
      links: [
        { title: "Documentação dos tipos", url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html" },
        { title: "TypeScript 3.7 · Encadeamento opcional", url: "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html#optional-chaining" }
      ],
      fact: "O operador ?? preserva valores como zero, false e até um texto vazio."
    },
    {
      title: "Como usar as const e conferir dados externos",
      minutes: 9,
      intro: "O aplicativo tem dois temas de leitura. As opções foram escritas no próprio código, mas a escolha do estudante chega de um arquivo externo. Vamos preservar as opções conhecidas e conferir o que veio de fora.",
      sections: [
        {
          heading: "Preserve os valores de uma configuração",
          body: "Uma declaração com `const` impede que a variável receba outro objeto. As propriedades desse objeto ainda podem mudar. Ao escrever `as const` no final de um objeto literal, o TypeScript preserva seus valores literais e trata suas propriedades como somente leitura.",
          code: `const editavel = { tema: "claro" };
editavel.tema = "escuro";

const padrao = { tema: "claro", fonte: 16 } as const;
// padrao.tema = "escuro"; // Propriedade somente para leitura

console.log(editavel.tema); // "escuro"
console.log(padrao.tema);   // "claro"`,
          explain: "Passe o cursor sobre as duas propriedades `tema`. A primeira é `string` e a segunda tem o tipo literal `\"claro\"`. O efeito de `as const` ocorre na checagem de tipos. O objeto continua sendo um objeto comum durante a execução."
        },
        {
          heading: "Veja o risco de afirmar sem conferir",
          body: "Uma asserção como `as number` comunica ao compilador que você conhece o tipo daquele valor. A asserção desaparece quando o JavaScript é gerado. Veja o que acontece com o tamanho da fonte recebido como texto.",
          code: `const entrada: unknown = "16";
const tamanho = entrada as number;

console.log(typeof tamanho); // "string"
console.log(tamanho + 2);    // "162"
console.log(Number(entrada) + 2); // 18`,
          explain: "O tipo `unknown` aceita valores de qualquer origem e exige uma verificação antes de operações específicas. A asserção pulou essa etapa. Para a entrada deste exemplo, `Number` fez a conversão de verdade. Outras entradas podem produzir `NaN` ou um número fora do intervalo permitido."
        },
        {
          heading: "Confirme a escolha com uma condição",
          body: "Receba o dado externo como `unknown`. Duas comparações com os valores permitidos bastam para validar o tema. Quando a verificação passa, o próprio compilador identifica o tipo mais específico.",
          code: `type Tema = "claro" | "escuro";

function lerTema(entrada: unknown): Tema {
  if (entrada === "claro" || entrada === "escuro") {
    return entrada;
  }
  return "claro";
}

console.log(lerTema("escuro")); // "escuro"
console.log(lerTema("azul"));   // "claro"
console.log(lerTema(null));     // "claro"`,
          explain: "O operador `||` liga as duas alternativas. O programa escolhe o tema padrão quando ambas falham. Para uma configuração visual, isso pode ser conveniente. Para um dado obrigatório, como uma matrícula, o ideal seria informar o problema e pedir a correção."
        }
      ],
      exercise: "Escreva uma função que receba `unknown` e aceite somente números inteiros de 12 a 32 para a fonte. Em qualquer outro caso, devolva o tamanho padrão 16. Guarde o padrão em um objeto com `as const` e teste também o texto `\"20\"`.",
      solution: `const padrao = { fonte: 16 } as const;

function lerFonte(valor: unknown): number {
  if (typeof valor === "number" &&
      Number.isInteger(valor) &&
      valor >= 12 && valor <= 32) {
    return valor;
  }
  return padrao.fonte;
}

console.log(lerFonte(20));   // 20
console.log(lerFonte("20")); // 16
console.log(lerFonte(12.5)); // 16
console.log(lerFonte(40));   // 16`,
      quiz: {
        question: "Um valor externo contém o texto “16”. Qual é o efeito de escrever entrada as number?",
        options: ["O compilador passa a tratar a expressão como número.", "O JavaScript converte o texto em 16.", "O programa rejeita o texto automaticamente."],
        correct: 0,
        why: "A asserção é uma instrução para a checagem estática. O valor continua sendo texto durante a execução."
      },
      links: [
        { title: "Documentação dos tipos", url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html" },
        { title: "Manual do TypeScript · O tipo unknown", url: "https://www.typescriptlang.org/docs/handbook/2/functions.html#unknown" }
      ],
      fact: "O compilador remove as asserções de tipo ao gerar o JavaScript."
    },
    {
      title: "Outros primitivos com bigint e symbol",
      minutes: 9,
      intro: "Um arquivo de pesquisa guarda contagens enormes e duas equipes querem anexar observações à mesma ficha. Vamos conhecer dois tipos primitivos úteis para esses problemas. Nos exemplos, use um ambiente moderno e configure o alvo de compilação como ES2020 ou posterior.",
      sections: [
        {
          heading: "Conte inteiros além do limite seguro",
          body: "O tipo `number` usa um formato de ponto flutuante com precisão limitada. Acima de `Number.MAX_SAFE_INTEGER`, nem todos os inteiros consecutivos têm uma representação diferente. O tipo `bigint` permite trabalhar com inteiros muito maiores. O sufixo `n` identifica esses valores.",
          code: `const limite = Number.MAX_SAFE_INTEGER;
console.log(limite);         // 9007199254740991
console.log(limite + 1);     // 9007199254740992
console.log(limite + 2);     // 9007199254740992

const total: bigint = 9007199254740991n;
console.log(String(total + 1n)); // "9007199254740992"
console.log(String(total + 2n)); // "9007199254740993"`,
          explain: "As duas somas com `number` produziram o mesmo resultado por arredondamento. As somas com `bigint` preservaram a diferença de uma unidade. Usamos `String` só para exibir os dígitos."
        },
        {
          heading: "Converta sem perder dígitos",
          body: "Se o arquivo fornece uma contagem grande em texto, passe esse texto diretamente para `BigInt`. Converter primeiro para `number` pode apagar informações antes da conta. Em uma soma com `bigint`, use operandos inteiros do mesmo tipo.",
          code: `const leitura = "9007199254740993";
const direto = BigInt(leitura);
const arredondado = BigInt(Number(leitura));

console.log(String(direto));      // "9007199254740993"
console.log(String(arredondado)); // "9007199254740992"
console.log(String(direto + 2n)); // "9007199254740995"
// direto + 2; // Mistura bigint e number
console.log(String(7n / 2n)); // "3"`,
          explain: "A divisão inteira descarta a parte fracionária em direção a zero. Além disso, `BigInt(\"2.5\")` lança uma exceção. Antes de converter uma contagem recebida de fora, confira se o texto contém apenas dígitos."
        },
        {
          heading: "Crie chaves exclusivas com symbol",
          body: "As duas equipes escolheram a palavra “nota” para suas observações. Se ambas gravassem na mesma propriedade de texto, a segunda sobrescreveria a primeira. Cada chamada de `Symbol()` cria uma identidade própria, mesmo quando as descrições coincidem.",
          code: `const equipeA = Symbol("nota");
const equipeB = Symbol("nota");

const ficha = {
  titulo: "Amostra 7",
  [equipeA]: "Coleta concluída",
  [equipeB]: "Revisão pendente"
};

console.log(ficha[equipeA]); // "Coleta concluída"
console.log(ficha[equipeB]); // "Revisão pendente"
console.log(typeof equipeA); // "symbol"`,
          explain: "Os colchetes usam o valor da variável como chave. Para consultar uma nota, conserve o símbolo original. Um novo `Symbol(\"nota\")` criaria outra chave. Símbolos ajudam a evitar colisões de nomes, mas não oferecem sigilo."
        }
      ],
      exercise: "Uma catraca registrou `\"9007199254740993\"` entradas. Some mais três usando `bigint`. Salve o resultado em uma ficha cuja chave seja um símbolo com a descrição “entradas”. Leia o total com o símbolo original e mostre os dígitos.",
      solution: `const chave = Symbol("entradas");
const anterior = BigInt("9007199254740993");
const ficha = { [chave]: anterior + 3n };

console.log(String(ficha[chave])); // "9007199254740996"`,
      quiz: {
        question: "Como preservar todos os dígitos da contagem “9007199254740993” para uma soma inteira?",
        options: ["Converter o texto com Number e depois usar BigInt.", "Passar o texto diretamente para BigInt.", "Acrescentar as number depois do texto."],
        correct: 1,
        why: "BigInt lê o inteiro diretamente do texto. Uma passagem por number pode arredondar o valor antes da conversão."
      },
      links: [
        { title: "Documentação dos tipos", url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html" },
        { title: "Manual do TypeScript · BigInt e Symbol", url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#less-common-primitives" }
      ],
      fact: "Dois símbolos criados com Symbol(\"nota\") têm a mesma descrição e identidades diferentes."
    }
  ]
};
