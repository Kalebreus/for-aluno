const manual = 'https://www.typescriptlang.org/docs/handbook/2/'
const anyLink = { title: 'Manual do TypeScript · any', url: manual + 'everyday-types.html#any' }
const unknownLink = { title: 'Manual do TypeScript · unknown', url: manual + 'functions.html#unknown' }

export const anyType = {
  title: 'Desabilitar tipagem com o tipo any',
  description: 'Descubra quais erros o any pode esconder e use unknown para conferir dados de sistemas antigos e bibliotecas externas.',
  level: 'Básico',
  lessons: [
    {
      title: 'Desabilitar tipagem com o tipo any',
      minutes: 8,
      intro: 'O crachá de Beto deveria exibir BETO em letras maiúsculas. Um dia, a escola enviou o número da matrícula no lugar do nome. O editor aceitou o programa e a impressão falhou. Como esse erro passou pela verificação?',
      sections: [
        {
          heading: 'O que significa `any`?',
          body: 'Em inglês, “any” significa “qualquer”. Uma variável do tipo `any` pode receber valores de tipos diferentes. O TypeScript também permite acessar propriedades e chamar métodos nesse valor sem conferir se eles existem. Essa escolha afeta as operações que dependem dele. O restante do código continua sujeito à verificação.',
          code: `let entrada: any = "Beto";
console.log(entrada.toUpperCase()); // BETO

entrada = 42;
console.log(typeof entrada); // number
// console.log(entrada.toUpperCase());`,
          explain: 'Remova o comentário da última linha no Playground. O editor aceita a chamada. Ao executar, o JavaScript lança um `TypeError` porque o número 42 não tem o método `toUpperCase`. A anotação desaparece na compilação e o número continua sendo um número.'
        },
        {
          heading: 'Até onde o erro pode chegar?',
          body: 'Uma atribuição a partir de `any` pode enganar até uma variável com tipo explícito. Antes de executar o trecho, tente prever o que `typeof` vai mostrar.',
          code: `const cadastro: any = { apelido: 42 };
const apelido: string = cadastro.apelido;

console.log(typeof apelido); // number
// console.log(apelido.toUpperCase());`,
          explain: 'O acesso `cadastro.apelido` também tem tipo `any`. O compilador aceita esse valor como `string`, sem fazer uma conversão. No experimento, troque a entrada e compare o parecer do TypeScript com o que aconteceria ao executar o JavaScript. A opção `unknown` exige uma verificação antes da chamada.',
          compareAny: true
        },
        {
          heading: 'Quando o formato é conhecido',
          body: 'Se a escola definiu que o apelido é um texto, registre essa regra no tipo do cadastro. Um erro de preenchimento passa a aparecer na própria declaração.',
          code: `type Aluno = { apelido: string };
const aluno: Aluno = { apelido: "Beto" };

console.log(aluno.apelido.toUpperCase()); // BETO
// const outro: Aluno = { apelido: 42 };`,
          explain: 'Descomente a última linha. O número viola a regra do cadastro. Ao corrigir a informação na origem, todos os locais que leem o apelido recebem o formato esperado.'
        }
      ],
      exercise: 'Ative a verificação e localize o erro de digitação. Experimente declarar `const aluno: any` e veja o aviso desaparecer. Remova o `any`, corrija o nome da propriedade e confira se o crachá mostra BETO.',
      starter: `const aluno = { apelido: "Beto" };
console.log(aluno.apeldio.toUpperCase());`,
      solution: `const aluno = { apelido: "Beto" };
console.log(aluno.apelido.toUpperCase()); // BETO`,
      quiz: {
        question: 'Se `const dado: any = 42` e `const nome: string = dado`, o que `typeof nome` devolve ao executar?',
        options: ['`"string"`, por causa da anotação.', '`"any"`, por causa da origem.', '`"number"`, porque o valor continua sendo 42.'],
        correct: 2,
        why: 'O TypeScript aceita a atribuição a partir de `any`. A anotação `string` não transforma o valor em texto.'
      },
      links: [anyLink, unknownLink],
      fact: 'O tipo any some na compilação. Se o valor era 42, ele continua sendo um número no JavaScript.'
    },
    {
      title: 'Inferência, any implícito e noImplicitAny',
      minutes: 8,
      intro: 'Beto ganha cinco pontos por revisar uma aula. A mesma função mostra 15 para um aluno e 105 para outro. Vamos descobrir por que o tipo de um único parâmetro muda o placar.',
      sections: [
        {
          heading: 'O que o compilador consegue deduzir?',
          body: 'Na expressão abaixo, o TypeScript deduz que `pontos` é um número a partir do valor inicial. Também sabe que cada elemento de `turma` é um número. Isso dá ao parâmetro `nota` um tipo pelo contexto em que a função foi escrita.',
          code: `let pontos = 10;
const turma = [pontos, 20];
const placar = turma.map(nota => nota + 5);
console.log(placar); // [15, 25]`,
          explain: 'O método `map` aplica a função a cada elemento e reúne os resultados em um novo array. Passe o cursor sobre `nota` no Playground. Mesmo sem uma anotação, o editor informa `number`.'
        },
        {
          heading: 'Quando falta informação',
          body: 'Tire a função de dentro do `map`. Em uma declaração isolada como `function bonus(nota) { return nota + 5; }`, falta informação sobre o parâmetro. Com `noImplicitAny` ativado, o TypeScript acusa o erro `TS7006`. Escrever `any` explicitamente silencia esse aviso.',
          code: `function bonus(nota: any) {
  return nota + 5;
}

console.log(bonus(10));   // 15
console.log(bonus("10")); // "105"`,
          explain: 'O operador `+` soma dois números, mas concatena quando um operando é uma string. Remova `: any` no Playground com a opção `strict` ativa. O aviso surge porque o compilador teria de recorrer a um `any` implícito. A opção `noImplicitAny` faz parte de `strict` e pode ser configurada separadamente.'
        },
        {
          heading: 'Registre a regra do placar',
          body: 'Agora descreva o que a função espera receber e o que devolve. Com o parâmetro numérico, o editor consegue indicar uma chamada incorreta no ponto em que ela aparece.',
          code: `function bonus(nota: number): number {
  return nota + 5;
}

console.log(bonus(10)); // 15
// console.log(bonus("10"));`,
          explain: 'Descomente a chamada com aspas para ver o erro. Se os pontos vêm de um campo de texto, faça a conversão e valide o resultado antes de chamar a função. Assim, a conta sempre recebe números.'
        }
      ],
      exercise: 'O placar entrega 20 pontos ao aluno e acrescenta 3. Ative a verificação, identifique o parâmetro com tipo implícito e defina os tipos de entrada e retorno. Teste com 20 e depois com o texto `"20"`. Só a primeira chamada deve ser aceita.',
      starter: `function adicionarPontos(pontos) {
  return pontos + 3;
}

console.log(adicionarPontos(20));`,
      solution: `function adicionarPontos(pontos: number): number {
  return pontos + 3;
}

console.log(adicionarPontos(20)); // 23
// console.log(adicionarPontos("20"));`,
      quiz: {
        question: 'O que acontece com `function ler(x: any) { return x; }` quando `noImplicitAny` está ligado?',
        options: ['A declaração é aceita porque o tipo foi escrito explicitamente.', 'O tipo de x passa a ser unknown.', 'O compilador proíbe todo uso de any.'],
        correct: 0,
        why: 'Essa opção sinaliza situações em que o compilador teria de assumir `any` por falta de informação. A anotação explícita continua permitida.'
      },
      links: [
        { title: 'Configuração do TypeScript · noImplicitAny', url: 'https://www.typescriptlang.org/tsconfig/noImplicitAny.html' },
        { title: 'Manual do TypeScript · Tipos dos parâmetros', url: manual + 'everyday-types.html#parameter-type-annotations' }
      ],
      fact: 'Um parâmetro sem anotação pode ter um tipo preciso. Dentro de map, o tipo dos elementos ajuda o editor a deduzi-lo.'
    },
    {
      title: 'Quando usar unknown em vez de any',
      minutes: 9,
      intro: 'Na importação de cadastros, alguns alunos têm apelido, outros têm apenas uma matrícula e alguns registros estão vazios. Como imprimir todos os crachás sem interromper a fila?',
      sections: [
        {
          heading: 'Receba o valor antes de decidir como usá-lo',
          body: 'Tanto `unknown` quanto `any` aceitam valores de qualquer tipo. Com `unknown`, o editor exige que você descubra mais sobre o valor antes de chamar um método específico de texto.',
          code: `function inspecionar(entrada: unknown) {
  console.log(typeof entrada);
  // console.log(entrada.toUpperCase());
}

inspecionar("Beto"); // string
inspecionar(42);     // number`,
          explain: 'Descomente a segunda chamada de `console.log` dentro da função. O aviso é sobre a operação que tenta usar um valor desconhecido como texto. As duas chamadas de `inspecionar` aceitam os dados recebidos.'
        },
        {
          heading: 'Separe os casos com typeof',
          body: 'Se a entrada for texto, use letras maiúsculas. Caso contrário, imprima VISITANTE. Dentro do primeiro bloco, a condição permite que o TypeScript trate o valor como `string`. Esse processo se chama refinamento de tipo.',
          code: `function cracha(entrada: unknown): string {
  if (typeof entrada === "string") {
    return entrada.toUpperCase();
  }
  return "VISITANTE";
}

console.log(cracha("Beto")); // BETO
console.log(cracha(42));     // VISITANTE
console.log(cracha(null));   // VISITANTE`,
          explain: 'A comparação com `typeof` existe também no JavaScript gerado. Tanto o compilador quanto o programa em execução se beneficiam da mesma condição.'
        },
        {
          heading: 'Um texto em branco serve como nome?',
          body: 'O valor `"   "` é uma string válida, mas imprimir um crachá vazio seria um erro. Depois de identificar o tipo, aplique a regra da escola. O método `trim` remove espaços das pontas do texto.',
          code: `function nomeVisivel(entrada: unknown): string {
  if (typeof entrada !== "string") return "VISITANTE";
  const nome = entrada.trim();
  return nome.length > 0 ? nome.toUpperCase() : "VISITANTE";
}

console.log(nomeVisivel("  Beto  ")); // BETO
console.log(nomeVisivel("   "));      // VISITANTE`,
          explain: 'O primeiro retorno encerra o caminho de quem enviou outro tipo. Nas linhas seguintes, o editor sabe que `entrada` é texto. A verificação de tamanho cuida da segunda regra.'
        }
      ],
      exercise: 'Uma avaliação válida é uma nota inteira entre 0 e 10. Mantenha a entrada como `unknown` e devolva o número ou `null` quando for inválido. Teste zero, o texto `"8"`, a nota 8,5 e o número 11. A função deve aceitar o zero.',
      starter: `function lerNota(valor: unknown): number | null {
  return valor;
}

console.log(lerNota(0), lerNota("8"), lerNota(8.5), lerNota(11));`,
      solution: `function lerNota(valor: unknown): number | null {
  if (typeof valor !== "number") return null;
  if (!Number.isInteger(valor) || valor < 0 || valor > 10) return null;
  return valor;
}

console.log(lerNota(0), lerNota("8"), lerNota(8.5), lerNota(11));
// 0 null null null`,
      quiz: {
        question: 'Qual condição permite chamar `valor.trim()` com segurança quando `valor` começa como `unknown`?',
        options: ['`valor !== null`', '`typeof valor === "string"`', '`valor !== undefined`'],
        correct: 1,
        why: 'A comparação com `"string"` identifica um texto. Um número como 42 passaria pelas outras duas condições e não tem o método `trim`.'
      },
      links: [unknownLink, { title: 'Manual do TypeScript · Verificações com typeof', url: manual + 'narrowing.html#typeof-type-guards' }],
      fact: 'Zero é uma nota válida. Uma condição como if (nota) pode descartá-lo junto com os valores ausentes.'
    },
    {
      title: 'Código legado e bibliotecas sem tipos',
      minutes: 11,
      intro: 'A escola quer aproveitar uma biblioteca antiga que lê cadastros. A equipe ainda não pode reescrevê-la. Vamos integrar esse código e impedir que uma resposta inesperada afete o resto do sistema.',
      sections: [
        {
          heading: 'Quando aceitar um any temporário?',
          body: 'Código legado é o código que já está em uso e precisa continuar funcionando durante a mudança. Uma função antiga difícil de alterar ou uma biblioteca externa sem declarações de tipos podem expor `any`. No exemplo, simulamos essa função. Receba o retorno como `unknown` logo na primeira linha que você controla.',
          code: `function lerSistemaAntigo(): any {
  return { apelido: "Beto" };
}

const resposta: unknown = lerSistemaAntigo();
console.log(typeof resposta); // object
// console.log(resposta.apelido);`,
          explain: 'Escrever `unknown` impede que o restante do programa confie automaticamente no retorno. Se você puder definir a função de origem, prefira declarar um tipo preciso ou devolver `unknown` diretamente.'
        },
        {
          heading: 'Valide uma vez e devolva um tipo conhecido',
          body: 'Crie uma função pequena para adaptar o formato antigo. Primeiro descarte valores que não são objetos e o próprio `null`, pois `typeof null` também produz `"object"`. Só então use `in` para procurar a propriedade e confira o conteúdo dela.',
          code: `function lerApelido(dado: unknown): string {
  if (typeof dado !== "object" || dado === null) return "Visitante";
  if (!("apelido" in dado)) return "Visitante";
  const nome = dado.apelido;
  if (typeof nome !== "string") return "Visitante";
  return nome.trim() || "Visitante";
}

console.log(lerApelido({ apelido: " Beto " })); // Beto
console.log(lerApelido({ apelido: 42 }));       // Visitante
console.log(lerApelido({}));                    // Visitante
console.log(lerApelido(null));                  // Visitante`,
          explain: 'A presença da chave não garante o tipo do valor. A última linha da função usa o texto limpo ou o padrão quando esse texto fica vazio. Quem imprime o crachá agora recebe uma string em todos os casos testados.'
        },
        {
          heading: 'Procure os tipos da biblioteca',
          body: 'Confira se o pacote inclui arquivos de declaração `.d.ts`. Se faltar essa informação, procure uma versão compatível em `@types` no projeto DefinitelyTyped. Quando não houver declarações disponíveis, descreva apenas a parte da biblioteca que você usa e valide os dados que vêm de fora.',
          code: `type Biblioteca = {
  buscar: (id: number) => unknown;
};

const biblioteca: Biblioteca = {
  buscar: id => id === 1 ? "Tuplas" : null
};

function titulo(id: number): string {
  const resultado = biblioteca.buscar(id);
  return typeof resultado === "string" ? resultado : "Sem título";
}

console.log(titulo(1)); // Tuplas
console.log(titulo(2)); // Sem título`,
          explain: 'Aqui, `buscar` recebe um identificador numérico e pode devolver um valor desconhecido. A implementação local permite testar o exemplo sem instalar pacotes. Uma declaração descreve o que se espera da biblioteca. Somente a verificação em execução confere a resposta real.'
        }
      ],
      exercise: 'A biblioteca mudou e agora entrega um objeto com a chave `titulo`. Complete a função para aproveitar apenas títulos em texto, sem espaços nas pontas. Use `"Sem título"` para texto vazio, número, chave ausente ou `null`. Mantenha o parâmetro como `unknown`, sem usar `as`.',
      starter: `function lerTitulo(dado: unknown): string {
  return dado.titulo.trim();
}

console.log(lerTitulo({ titulo: " Tuplas " }));
console.log(lerTitulo({ titulo: " " }));
console.log(lerTitulo({ titulo: 42 }));
console.log(lerTitulo({}));
console.log(lerTitulo(null));`,
      solution: `function lerTitulo(dado: unknown): string {
  if (typeof dado !== "object" || dado === null) return "Sem título";
  if (!("titulo" in dado)) return "Sem título";
  const titulo = dado.titulo;
  if (typeof titulo !== "string") return "Sem título";
  return titulo.trim() || "Sem título";
}

console.log(lerTitulo({ titulo: " Tuplas " })); // Tuplas
console.log(lerTitulo({ titulo: " " }));        // Sem título
console.log(lerTitulo({ titulo: 42 }));         // Sem título
console.log(lerTitulo({}));                     // Sem título
console.log(lerTitulo(null));                   // Sem título`,
      quiz: {
        question: 'A função de uma biblioteca antiga retorna `any` e às vezes entrega dados incompletos. Como evitar que esse risco se espalhe?',
        options: ['Receber o resultado como `unknown`, validar os campos e devolver um tipo conhecido.', 'Marcar o retorno como `any` em todas as funções que usam a biblioteca.', 'Escrever `as string` para converter qualquer resposta em texto.'],
        correct: 0,
        why: 'Uma função de adaptação concentra as verificações em um único lugar. Uma asserção com `as` não converte o valor nem verifica o conteúdo durante a execução.'
      },
      links: [
        { title: 'Manual do TypeScript · Tipos de bibliotecas externas', url: manual + 'type-declarations.html#external-definitions' },
        { title: 'Manual do TypeScript · Como procurar declarações de tipos', url: 'https://www.typescriptlang.org/docs/handbook/declaration-files/consumption.html#searching' },
        { title: 'Manual do TypeScript · Refinamento com in', url: manual + 'narrowing.html#the-in-operator-narrowing' }
      ],
      fact: 'Uma biblioteca escrita em JavaScript pode oferecer tipos para o editor em arquivos com a extensão .d.ts.'
    }
  ]
}
