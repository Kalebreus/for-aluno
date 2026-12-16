const handbook = {
  title: 'Documentação do TypeScript · Inferência de Tipo',
  url: 'https://www.typescriptlang.org/pt/docs/handbook/type-inference.html'
}

export const inference = {
  title: 'Tipagem explícita e inferência de tipo',
  description: 'Descubra o que o compilador deduz sozinho e quando uma anotação evita um erro no seu programa.',
  level: 'Básico',
  lessons: [
    {
      title: 'Tipagem explícita e inferência de tipo',
      minutes: 8,
      intro: 'Beto digitou "concluida" no lugar de "concluído" e a aula sumiu do filtro de progresso. Por que o TypeScript aceitou o texto? Vamos comparar o tipo que o compilador deduz com o tipo que o aplicativo precisa.',
      sections: [
        {
          heading: 'O que acontece quando omitimos o tipo?',
          body: 'Em vários pontos do programa, o TypeScript consegue determinar um tipo mesmo quando você omite a anotação. Esse processo se chama `inferência de tipo`. No exemplo, o compilador usa o valor inicial para deduzir quais valores a variável pode receber.',
          code: `let estado = "pendente";
estado = "concluida"; // É um texto válido para o tipo string.

// estado = 42; // O compilador rejeita um número.
console.log(estado === "concluído"); // false`,
          explain: 'No Playground, passe o cursor sobre `estado`. Você verá `string`. A inferência já impede a atribuição de um número, mas qualquer texto continua permitido. Só quem conhece a regra do aplicativo sabe que a lista de estados deve ser menor.'
        },
        {
          heading: 'Torne a regra explícita',
          body: 'Uma anotação de tipo vem depois dos dois-pontos. Escreva os textos permitidos entre aspas e use `|` para representar as alternativas. Cada texto entre aspas é um tipo literal. Juntos, eles formam uma união.',
          code: `let estado: "pendente" | "concluído" = "pendente";

// estado = "concluida"; // Experimente remover o comentário.
estado = "concluído";
console.log(estado === "concluído"); // true`,
          explain: 'Agora o erro aparece na linha em que o valor é atribuído. O editor também pode sugerir as duas opções. A anotação descreve as escolhas válidas durante a verificação. Dados vindos de fora, como uma resposta de servidor, ainda precisam de validação ao executar o programa.',
          compareTypes: true
        },
        {
          heading: 'Anote a regra e deixe o cálculo por conta do compilador',
          body: 'Uma anotação é útil quando expressa uma restrição que o valor inicial sozinho não revela. Para o resultado de uma conta, muitas vezes a expressão já fornece a informação necessária.',
          code: `const feitas = 3;
const total = 4;
const progresso = (feitas / total) * 100;
const rotulo = progresso.toFixed(0) + "%";

console.log(rotulo); // 75%
console.log(typeof progresso, typeof rotulo); // number string`,
          explain: 'O compilador infere `number` para o resultado da conta e `string` para o rótulo. O operador `typeof` mostra os tipos dos valores durante a execução. Ele não revela o conjunto de textos permitido pela anotação do exemplo anterior.'
        }
      ],
      exercise: 'Uma atividade pode estar "aberta" ou "entregue". Declare uma variável que só aceite essas opções, comece com "aberta" e registre a entrega. Guarde o resultado da comparação com "entregue" em uma constante sem anotar seu tipo.',
      solution: `let atividade: "aberta" | "entregue" = "aberta";
atividade = "entregue";
const enviada = atividade === "entregue";
console.log(enviada); // true`,
      quiz: {
        question: 'Uma tela permite somente "claro" e "escuro". Qual declaração aceita a troca de tema e detecta erros de digitação?',
        options: ['`let tema = "claro";`', '`let tema: "claro" | "escuro" = "claro";`', '`const tema = "claro";`'],
        correct: 1,
        why: 'A união limita os valores e `let` permite a troca. Com `let tema = "claro"`, o tipo inferido é `string`. Uma constante impediria até a troca válida.'
      },
      links: [handbook, {title:'Manual · Tipos literais',url:'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#literal-types'}],
      fact: 'Ao digitar um texto entre aspas, o editor pode sugerir todas as opções de uma união de literais.'
    },
    {
      title: 'Como o TypeScript encontra um tipo comum',
      minutes: 8,
      intro: 'Uma lista de notas pode conter atividades já corrigidas e outras que ainda aguardam revisão. Vamos descobrir como o TypeScript combina os tipos dos elementos e por que uma nota zero merece atenção.',
      sections: [
        {
          heading: 'Compare os elementos da lista',
          body: 'Ao analisar uma lista sem anotação, o TypeScript procura um tipo compatível com os elementos. A documentação chama esse processo de busca do melhor tipo comum. Passe o cursor sobre cada lista no Playground com a opção `strictNullChecks` ativada.',
          code: `const notas = [8, 0, 9.5];       // number[]
const parciais = [8, null, 0]; // (number | null)[]

parciais.push(9.5);
// notas.push(null); // Não há lugar para null em number[].
console.log(parciais); // [8, null, 0, 9.5]`,
          explain: 'Inteiros e decimais têm o tipo `number`. Na segunda lista, nenhum dos tipos de elemento sozinho cobre todos os valores. O compilador usa a união `number | null`. Os parênteses indicam que cada posição aceita uma das duas possibilidades.'
        },
        {
          heading: 'Diferencie zero de ausência',
          body: 'Antes de chamar um método de número, separe o caso em que a nota está ausente. O laço `for...of` percorre um elemento por vez. Em cada volta, o compilador acompanha o que a condição diz sobre aquele valor.',
          code: `const notas = [8, null, 0];

for (const nota of notas) {
  if (nota === null) {
    console.log("Aguardando correção");
  } else {
    console.log(nota.toFixed(1));
  }
}
// Saída em ordem: 8.0, Aguardando correção, 0.0`,
          explain: 'Dentro do `else`, só resta `number`. Se o teste fosse `if (!nota)`, tanto `null` quanto `0` entrariam no mesmo ramo. A igualdade estrita preserva a nota zero.'
        },
        {
          heading: 'Planeje os próximos elementos',
          body: 'No início do curso, todas as notas podem estar pendentes. Para guardar números mais tarde, defina agora o tipo de cada posição.',
          code: `const notas: (number | null)[] = [null, null];
notas[0] = 7.5;
notas[1] = 0;
// notas.push("9"); // O texto precisa ser convertido e validado.
console.log(notas); // [7.5, 0]`,
          explain: 'Com verificação estrita de nulos, `[null, null]` sem contexto produz `null[]`. Aqui a anotação amplia as possibilidades. Na aula anterior ela restringiu os estados aceitos. Nos dois casos, o objetivo é descrever a regra da aplicação.'
        }
      ],
      exercise: 'Crie uma lista de tempos de estudo, em minutos, com dois valores ausentes. Registre zero no primeiro horário. Percorra a lista e imprima "Sem registro" apenas para o horário que continua vazio.',
      solution: `const minutos: (number | null)[] = [null, null];
minutos[0] = 0;

for (const tempo of minutos) {
  console.log(tempo === null ? "Sem registro" : tempo + " min");
}
// 0 min
// Sem registro`,
      quiz: {
        question: 'Com `strictNullChecks` ativado, qual tipo é inferido para `const notas = [10, null, 6];`?',
        options: ['`number[]`', '`number[] | null`', '`(number | null)[]`'],
        correct: 2,
        why: 'A lista existe e cada elemento pode ser número ou nulo. Em `number[] | null`, a própria lista poderia ser nula.'
      },
      links: [handbook, {title:'Configuração · strictNullChecks',url:'https://www.typescriptlang.org/tsconfig/strictNullChecks.html'}],
      fact: 'Zero pode ser uma nota válida. Testar se o valor é nulo preserva essa diferença.'
    },
    {
      title: 'Inferência nos parâmetros e no retorno',
      minutes: 9,
      intro: 'Vamos criar uma função que converte o progresso de Beto em uma porcentagem. O que o TypeScript consegue descobrir sobre os dados que entram e o resultado que sai?',
      sections: [
        {
          heading: 'Use os valores padrão como pistas',
          body: 'Uma função recebe valores por meio de parâmetros. Se a chamada omitir um argumento, o parâmetro correspondente pode assumir um valor padrão. Esse valor também serve de pista para o compilador.',
          code: `function somarMinutos(anteriores: number, novos = 15) {
  return anteriores + novos;
}

console.log(somarMinutos(10));    // 25
console.log(somarMinutos(10, 5)); // 15
// somarMinutos(10, "5"); // O segundo argumento deve ser numérico.`,
          explain: 'O parâmetro `anteriores` tem anotação explícita. O padrão `15` permite inferir `number` para `novos`. Como os dois valores são números, a expressão devolvida por `return` também tem tipo `number`.'
        },
        {
          heading: 'Acompanhe todos os caminhos de saída',
          body: 'Com zero aulas cadastradas, a porcentagem ainda não tem significado. Use `null` para esse caso. Depois, observe o tipo de retorno que aparece ao passar o cursor sobre o nome da função.',
          code: `function percentual(feitas: number, total: number) {
  if (total === 0) return null;
  return Math.round((feitas / total) * 100);
}

const valor = percentual(3, 4);
console.log(valor === null ? "Sem aulas" : valor + "%"); // 75%
console.log(percentual(0, 0)); // null`,
          explain: 'Com a verificação estrita, o retorno inferido é `number | null`. Mesmo que esta chamada use 3 e 4, quem consome a função precisa lidar com a assinatura completa. Neste exemplo, contamos com valores de entrada já validados.'
        },
        {
          heading: 'Proteja o contrato da função',
          body: 'Para manter o cálculo separado do texto de apresentação, anote a saída depois dos parênteses da função. Se alguém trocar o resultado numérico por um texto, o erro aparecerá na implementação.',
          code: `function percentual(feitas: number, total: number): number | null {
  if (total === 0) return null;
  const resultado = (feitas / total) * 100;
  // return resultado.toFixed(0); // Devolveria uma string.
  return Math.round(resultado);
}

console.log(percentual(2, 3)); // 67`,
          explain: 'Troque a última linha de retorno pela linha comentada e leia o diagnóstico. `toFixed` devolve texto. `Math.round` arredonda e preserva o tipo numérico, permitindo que outros cálculos usem o resultado.'
        }
      ],
      exercise: 'Escreva uma função que receba a duração de uma aula em minutos e um número de repetições com padrão 2. Anote explicitamente o retorno como número e deixe o compilador deduzir o tipo de repetições. Teste com 12 minutos, primeiro sem informar repetições e depois com 3.',
      solution: `function duracao(minutos: number, repeticoes = 2): number {
  return minutos * repeticoes;
}

console.log(duracao(12));    // 24
console.log(duracao(12, 3)); // 36`,
      quiz: {
        question: 'Qual é o tipo de retorno inferido de `function rotulo(n = 10) { return n.toFixed(1); }`?',
        options: ['`string`', '`number`', '`void`'],
        correct: 0,
        why: 'O padrão determina um parâmetro numérico. O retorno vem do resultado de `toFixed`, que é um texto formatado.'
      },
      links: [handbook, {title:'Manual · Funções',url:'https://www.typescriptlang.org/docs/handbook/2/functions.html'}],
      fact: 'O TypeScript examina os caminhos de retorno para descobrir o tipo de saída de uma função.'
    },
    {
      title: 'Tipagem contextual na prática',
      minutes: 10,
      intro: 'Quando você passa uma função para uma lista ou atribui um objeto a uma variável, o lugar onde a expressão aparece pode informar o tipo esperado. Essa influência do contexto é chamada de tipagem contextual.',
      sections: [
        {
          heading: 'Dê contexto a um objeto',
          body: 'Vamos representar uma aula da trilha. A palavra `type` dá um nome ao formato esperado. O editor usa esse formato ao conferir o objeto e ao sugerir os valores de `estado`.',
          code: `type Aula = {
  titulo: string;
  estado: "pendente" | "concluído";
};

const aula: Aula = {
  titulo: "Inferência",
  estado: "pendente"
};

aula.estado = "concluído";
console.log(aula.titulo); // Inferência`,
          explain: 'Sem a anotação `: Aula`, o compilador infere `string` para a propriedade mutável `estado`. Com a anotação, a propriedade mantém as duas opções previstas. Declarar o objeto com `const` permite alterar suas propriedades.'
        },
        {
          heading: 'Descubra de onde vem o tipo do parâmetro',
          body: 'O método `map` recebe uma função e cria uma nova lista com os resultados. A função passada para outro código é chamada de callback. O tipo dos itens da lista informa que tipo de valor a callback recebe.',
          code: `const aulas = [
  { titulo: "Inferência", minutos: 8 },
  { titulo: "Funções", minutos: 12 }
];

const titulos = aulas.map(aula => aula.titulo.toUpperCase());
console.log(titulos); // ["INFERÊNCIA", "FUNÇÕES"]`,
          explain: 'O parâmetro `aula` recebe o tipo dos objetos da lista pelo contexto. O método `toUpperCase` devolve texto. Com essa informação, o compilador deduz `string[]` para `titulos`. Experimente trocar `titulo` por `minutos` e observar o erro.'
        },
        {
          heading: 'Extraia uma função sem perder a verificação',
          body: 'Ao mover a callback para uma declaração separada, ela perde o contexto imediato da chamada de `map`. Com `noImplicitAny` ativado, uma função isolada como `const dobrar = n => n * 2` gera um diagnóstico. Dê à variável uma assinatura que informe a entrada e a saída.',
          code: `const dobrar: (n: number) => number = n => n * 2;
const revisoes = [8, 12].map(dobrar);

console.log(revisoes); // [16, 24]`,
          explain: 'O trecho `(n: number) => number` descreve uma função que recebe um número e devolve outro. Graças a essa assinatura, o segundo `n` já tem tipo conhecido. A chamada posterior de `map` não precisa ser usada para adivinhar o tipo da função isolada.'
        }
      ],
      exercise: 'Crie uma lista de aulas com título e duração. Use `filter` para manter apenas as que duram pelo menos 10 minutos. Depois use `map` para obter seus títulos. Deixe o compilador inferir os parâmetros das duas callbacks.',
      solution: `const aulas = [
  { titulo: "Variáveis", minutos: 7 },
  { titulo: "Objetos", minutos: 10 },
  { titulo: "Funções", minutos: 12 }
];

const titulos = aulas
  .filter(aula => aula.minutos >= 10)
  .map(aula => aula.titulo);
console.log(titulos); // ["Objetos", "Funções"]`,
      quiz: {
        question: 'Por que `[4, 5].map(n => n * 2)` dispensa uma anotação em `n`?',
        options: ['Toda callback recebe números.', 'O tipo dos elementos da lista fornece o contexto para a callback.', 'O TypeScript executa a primeira chamada para descobrir o tipo.'],
        correct: 1,
        why: 'O método `map` informa que o parâmetro receberá um elemento da lista. Como ela contém números, `n` recebe o tipo `number` antes da execução.'
      },
      links: [handbook, {title:'Configuração · noImplicitAny',url:'https://www.typescriptlang.org/tsconfig/noImplicitAny.html'}],
      fact: 'A tipagem contextual permite completar nomes de propriedades dentro de uma callback de map.'
    }
  ]
}
