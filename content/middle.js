export const middle = [
  {
    title: 'Uniões e refinamento',
    description: 'Modele estados possíveis e descubra quais operações são seguras em cada caso.',
    level: 'Intermediário',
    lessons: [
      {
        title: 'Literais e uniões de tipos',
        minutes: 8,
        intro: 'Uma aula pode estar pendente, em andamento ou concluída. Se o sistema aceitar qualquer texto, um erro de digitação pode fazer uma aula desaparecer do filtro. Vamos representar exatamente os três estados permitidos.',
        sections: [
          {
            heading: 'Um valor pode ser um tipo',
            body: 'O tipo `string` inclui qualquer sequência de caracteres. Já o tipo literal `"pendente"` admite um único valor. O operador `|` reúne alternativas em uma união. Um valor pertence à união quando satisfaz pelo menos uma das alternativas.',
            code: `type Estado = "pendente" | "estudando" | "concluída";

function mostrarEstado(estado: Estado) {
  return "Aula " + estado;
}

mostrarEstado("pendente");
// mostrarEstado("pronta"); // Erro de tipo`,
            explain: 'O editor sugere os três estados quando você chama a função. Use esse conjunto fechado para representar regras do domínio, como as etapas de um pedido ou os turnos de um curso.'
          },
          {
            heading: 'Por que const e let fazem diferença?',
            body: 'Em declarações simples, uma constante inicializada com texto conserva o tipo literal. Como uma variável declarada com `let` pode receber outro texto, o compilador costuma ampliar o tipo inferido para `string`. Uma anotação delimita as próximas atribuições.',
            code: `const inicio = "pendente"; // tipo "pendente"
let rotulo = "pendente";  // tipo string

let atual: "pendente" | "concluída" = inicio;
atual = "concluída";
// atual = rotulo; // rotulo pode ser qualquer texto`,
            explain: 'A propriedade de um objeto declarado com const ainda pode mudar. Por isso, a inferência de uma propriedade segue regras diferentes das de uma constante primitiva.'
          },
          {
            heading: 'Operações válidas para todas as alternativas',
            body: 'Nem toda união é formada por literais. Um identificador pode chegar como texto ou número. Sem uma verificação adicional, só podemos usar operações previstas para os dois tipos.',
            code: `function gerarChave(id: number | string) {
  return "aula-" + id.toString();
}

gerarChave(7);    // "aula-7"
gerarChave("B");  // "aula-B"`,
            explain: 'Ambos possuem toString(). O método toUpperCase() exigiria descobrir primeiro se o identificador é um texto.'
          }
        ],
        exercise: 'Modele os turnos "manhã", "tarde" e "noite" com o tipo Turno. Escreva uma função que receba um turno e devolva o texto da inscrição. Teste também o valor "madrugada".',
        solution: `type Turno = "manhã" | "tarde" | "noite";

function inscricao(turno: Turno) {
  return "Inscrição para o turno da " + turno;
}

inscricao("tarde");
// inscricao("madrugada"); // Fora da união`,
        quiz: {
          question: 'Que tipo representa exatamente os números 1, 2 e 3?',
          options: ['number', '1 | 2 | 3', '"1" | "2" | "3"'],
          correct: 1,
          why: 'A união dos três literais numéricos limita o conjunto aos números escolhidos. As aspas produziriam literais de texto.'
        },
        links: [
          { title: 'Manual do TypeScript · Tipos de união', url: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types' },
          { title: 'Manual do TypeScript · Tipos literais', url: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#literal-types' }
        ],
        fact: 'O próprio valor 42 pode ser um tipo em TypeScript. Ele só aceita o número 42.'
      },
      {
        title: 'Refinamento com verificações',
        minutes: 9,
        intro: 'Às vezes, um campo aceita formatos diferentes. Para exibir uma nota, por exemplo, queremos arredondar um número e preservar uma justificativa em texto. O compilador acompanha as verificações feitas pelo programa para descobrir qual tipo resta em cada caminho.',
        sections: [
          {
            heading: 'Acompanhe o fluxo de execução',
            body: 'Chamamos de refinamento, ou narrowing, a redução do conjunto de tipos possíveis. Uma condição com `typeof` verifica o valor em tempo de execução. O TypeScript usa essa evidência durante a análise do código.',
            code: `function exibirNota(nota: number | string) {
  if (typeof nota === "number") {
    return nota.toFixed(1);
  }
  // O caminho numérico já terminou.
  return nota.trim();
}

exibirNota(8);            // "8.0"
exibirNota("  isento ");  // "isento"`,
            explain: 'Como o primeiro ramo termina em return, toda execução que chega à última linha da função recebeu uma string. Esse raciocínio é chamado de análise de fluxo de controle.'
          },
          {
            heading: 'Preserve valores válidos como zero',
            body: 'Uma condição como `if (nota)` trata zero como falso. Isso esconderia uma nota válida. Quando o objetivo é excluir a ausência de valor, faça uma comparação explícita. Usado intencionalmente, `!= null` elimina tanto null quanto undefined.',
            code: `function resultado(nota: number | null | undefined) {
  if (nota != null) {
    return nota.toFixed(1);
  }
  return "Sem avaliação";
}

resultado(0);     // "0.0"
resultado(null);  // "Sem avaliação"`,
            explain: 'Você também pode escrever nota !== null && nota !== undefined. Com strictNullChecks habilitado, o compilador exige que a ausência seja tratada antes do uso de métodos numéricos.'
          },
          {
            heading: 'Diferencie objetos com in',
            body: 'Dois objetos podem produzir o mesmo resultado para `typeof`. Quando cada alternativa tem uma propriedade obrigatória exclusiva, o operador `in` permite separar os casos. Ele verifica a existência da propriedade, inclusive na cadeia de protótipos.',
            code: `type Contato = { email: string } | { celular: string };

function destino(c: Contato) {
  if ("email" in c) {
    return c.email.toLowerCase();
  }
  return c.celular;
}`,
            explain: 'Uma propriedade opcional pode aparecer nos dois lados da verificação. Para dados externos, confira também o tipo dos valores antes de confiar no formato.'
          }
        ],
        exercise: 'Uma busca devolve um código numérico, um nome ou null. Crie uma função que devolva "Ausente" para null, o código com prefixo # para números e o nome em maiúsculas para textos. Preserve o código zero.',
        solution: `function rotular(valor: number | string | null) {
  if (valor === null) return "Ausente";
  if (typeof valor === "number") return "#" + valor;
  return valor.toUpperCase();
}

rotular(0);      // "#0"
rotular("Ana");  // "ANA"`,
        quiz: {
          question: 'Por que a condição if (valor) pode ser inadequada para um campo do tipo number | null?',
          options: ['Ela converte o número em texto.', 'Ela só aceita números positivos.', 'Ela também rejeita o número zero.'],
          correct: 2,
          why: 'O JavaScript avalia tanto zero quanto null como falsos. Use valor !== null para manter zero.'
        },
        links: [{ title: 'Manual do TypeScript · Refinamento e fluxo de controle', url: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html' }],
        fact: 'Em JavaScript, typeof null devolve "object". Isso vem das primeiras versões da linguagem.'
      },
      {
        title: 'Uniões discriminadas',
        minutes: 10,
        intro: 'Imagine a tela que carrega as aulas. Enquanto a requisição está em andamento, há um indicador de espera. Depois, a tela mostra a lista ou uma mensagem de erro. Vamos associar os dados corretos a cada estado.',
        sections: [
          {
            heading: 'Identifique combinações incoerentes',
            body: 'Quando todas as propriedades são opcionais e os estados usam bandeiras independentes, a verificação de tipos permite combinações que a interface não sabe apresentar. Observe que a tela abaixo poderia indicar sucesso sem ter uma lista.',
            code: `type TelaLivre = {
  sucesso: boolean;
  aulas?: string[];
  erro?: string;
};

// Aceito pelo tipo, mas incoerente para a tela
const tela: TelaLivre = { sucesso: true, erro: "Falha" };`,
            explain: 'O compilador só conhece as relações que declaramos. Para representar uma relação entre o estado e seus dados, descreva cada caso completo separadamente.'
          },
          {
            heading: 'Escolha uma propriedade discriminante',
            body: 'Toda variante terá uma propriedade obrigatória chamada `estado`, com um literal diferente em cada caso. Essa propriedade compartilhada recebe o nome de discriminante. Ao verificá-la, o compilador refina o objeto inteiro.',
            code: `type Tela =
  | { estado: "carregando" }
  | { estado: "sucesso"; aulas: string[] }
  | { estado: "erro"; mensagem: string };

const pronta: Tela = {
  estado: "sucesso",
  aulas: ["Tipos", "Funções"]
};

// const vazia: Tela = { estado: "sucesso" }; // Falta aulas`,
            explain: 'O estado de sucesso exige uma lista, que pode estar vazia. Uma lista vazia representa uma resposta válida e tem sentido diferente de uma consulta em andamento.'
          },
          {
            heading: 'Leia os dados dentro do caso adequado',
            body: 'Um `switch` sobre o discriminante organiza a renderização da tela. Dentro de cada ramo, o editor oferece as propriedades daquela variante. Use o tipo Tela definido acima.',
            code: `function resumo(tela: Tela): string {
  switch (tela.estado) {
    case "carregando":
      return "Buscando aulas…";
    case "erro":
      return tela.mensagem;
    case "sucesso":
      return tela.aulas.length + " aulas";
  }
}`,
            explain: 'Se você tentar acessar tela.aulas no caso de erro, receberá um diagnóstico. A mesma técnica é útil para eventos de teclado, transações e mensagens entre serviços.'
          }
        ],
        exercise: 'Modele o resultado de uma prova com duas variantes. Quem compareceu tem uma nota e quem faltou tem uma justificativa. Escreva uma função que mostre o dado correto.',
        solution: `type Prova =
  | { situacao: "presente"; nota: number }
  | { situacao: "ausente"; justificativa: string };

function boletim(p: Prova): string {
  if (p.situacao === "presente") {
    return "Nota " + p.nota.toFixed(1);
  }
  return "Falta por " + p.justificativa;
}`,
        quiz: {
          question: 'O que permite ao TypeScript descobrir a variante por meio de uma única comparação?',
          options: ['Uma propriedade comum com um literal distinto por variante.', 'Uma lista de propriedades opcionais.', 'Um campo de texto livre em todas as variantes.'],
          correct: 0,
          why: 'O discriminante associa cada literal a uma variante. Verificá-lo fornece evidência sobre as outras propriedades daquele objeto.'
        },
        links: [{ title: 'Manual do TypeScript · Uniões discriminadas', url: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions' }],
        fact: 'Uma propriedade chamada tipo, estado ou até cor pode funcionar como discriminante.'
      },
      {
        title: 'Verificação exaustiva com never',
        minutes: 9,
        intro: 'Quando surge um novo estado no sistema, é fácil atualizar uma tela e esquecer outra. Podemos pedir ao compilador que aponte os lugares em que ficou faltando tratar um caso.',
        sections: [
          {
            heading: 'O tipo sem valores possíveis',
            body: 'Cada verificação elimina alternativas. Quando todas as alternativas saíram do caminho atual, o conjunto de valores restantes fica vazio. O TypeScript representa esse conjunto pelo tipo `never`.',
            code: `function simbolo(estado: "feito" | "pendente") {
  if (estado === "feito") return "✓";
  if (estado === "pendente") return "…";

  const resto: never = estado;
  return resto;
}`,
            explain: 'Acrescente o literal "cancelado" à união. Agora é possível chegar à atribuição com esse valor e o compilador acusa que ele não cabe em never.'
          },
          {
            heading: 'Proteja o caso padrão de um switch',
            body: 'Uma função que sempre lança uma exceção pode ter retorno `never`, pois não termina devolvendo um valor. Ao exigir também um argumento `never`, ela serve como verificação de que cobrimos todas as variantes.',
            code: `type Pedido =
  | { fase: "aberto"; dia: string }
  | { fase: "enviado"; rastreio: string };

function inesperado(valor: never): never {
  throw new Error("Pedido inválido: " + JSON.stringify(valor));
}

function acompanhar(pedido: Pedido): string {
  switch (pedido.fase) {
    case "aberto":
      return pedido.dia;
    case "enviado":
      return pedido.rastreio;
    default:
      return inesperado(pedido);
  }
}`,
            explain: 'Se surgir a fase "entregue", cada função com uma verificação exaustiva incompleta apontará a omissão. Um default que apenas devolvesse um texto genérico poderia ocultá-la.'
          },
          {
            heading: 'Diferencie never de void',
            body: 'Uma função com retorno `void` pode terminar normalmente e seu resultado é ignorado. Uma função com retorno `never` interrompe o fluxo por uma exceção ou continua para sempre. A distinção permite refinar valores depois de uma falha.',
            code: `function falhar(): never {
  throw new Error("Nome obrigatório");
}

function saudar(nome: string | undefined): void {
  if (nome === undefined) falhar();
  console.log(nome.toUpperCase());
}`,
            explain: 'Depois de falhar(), a execução jamais chega ao console.log. O único caminho que alcança essa linha já tem um nome definido.'
          }
        ],
        exercise: 'Escreva uma função exaustiva que traduza os comandos "play" e "pause" para português. Acrescente "stop" ao tipo e observe o diagnóstico antes de incluir o terceiro caso.',
        solution: `type Comando = "play" | "pause" | "stop";

function traduzir(comando: Comando): string {
  switch (comando) {
    case "play": return "Reproduzir";
    case "pause": return "Pausar";
    case "stop": return "Parar";
    default: {
      const restante: never = comando;
      throw new Error("Comando inválido: " + restante);
    }
  }
}`,
        quiz: {
          question: 'Em que situação o valor refinado de uma união chega ao tipo never?',
          options: ['Quando seu valor atual é null.', 'Quando todas as alternativas possíveis foram eliminadas.', 'Quando faltam informações sobre o tipo.'],
          correct: 1,
          why: 'Never representa o conjunto vazio. Para um valor cujo tipo ainda é desconhecido, existe unknown.'
        },
        links: [{ title: 'Manual do TypeScript · Exaustividade', url: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html#exhaustiveness-checking' }],
        fact: 'Em uma união, adicionar never não muda o conjunto de valores. string | never equivale a string.'
      }
    ]
  },
  {
    title: 'Classes e interfaces',
    description: 'Reúna dados e comportamento, defina contratos e escolha como reutilizar código.',
    level: 'Intermediário',
    lessons: [
      {
        title: 'Classes, objetos e construtores',
        minutes: 8,
        intro: 'Uma sessão de estudos tem um tema, um tempo acumulado e uma operação para registrar minutos. Vamos criar várias sessões que seguem as mesmas regras e guardam seus dados separadamente.',
        sections: [
          {
            heading: 'Declare o estado inicial',
            body: 'Uma classe descreve os dados e as ações de seus objetos. O construtor roda quando usamos `new`. Dentro dele, `this` representa o objeto em criação. Com strictPropertyInitialization ativo, os campos obrigatórios precisam receber um valor inicial de forma verificável.',
            code: `class Sessao {
  tema: string;
  minutos = 0;

  constructor(tema: string) {
    this.tema = tema;
  }
}

const hoje = new Sessao("Interfaces");
console.log(hoje.tema);     // "Interfaces"
console.log(hoje.minutos);  // 0`,
            explain: 'Em this.tema = tema, o nome à esquerda identifica o campo do objeto. O nome à direita identifica o argumento recebido pelo construtor.'
          },
          {
            heading: 'Associe comportamento aos dados',
            body: 'Um método é uma função associada ao objeto. Ao chamar `manha.registrar(15)`, o método opera sobre a instância manha. Cada instância tem seu próprio campo de minutos.',
            code: `class Cronometro {
  minutos = 0;

  registrar(tempo: number): void {
    if (!Number.isFinite(tempo) || tempo <= 0) {
      throw new Error("Use um tempo positivo");
    }
    this.minutos += tempo;
  }
}

const manha = new Cronometro();
const tarde = new Cronometro();
manha.registrar(15);

console.log(manha.minutos);  // 15
console.log(tarde.minutos);  // 0`,
            explain: 'O tipo number também inclui valores como NaN e Infinity. A validação do método protege a operação quando recebe esses valores. Na próxima aula, vamos controlar o acesso ao campo para proteger outras formas de alteração.'
          },
          {
            heading: 'Separe classe e instância',
            body: 'Um membro estático pertence à classe e pode ser usado sem criar um objeto. Já o nome da classe em uma anotação de tipo descreve a estrutura das instâncias.',
            code: `class Meta {
  static padrao = 25;
  minutos = Meta.padrao;
}

function conferir(meta: Meta) {
  return meta.minutos >= Meta.padrao;
}

const curta = new Meta();
curta.minutos = 10;
conferir(curta); // false`,
            explain: 'A expressão Meta.padrao lê um valor da classe. A expressão curta.minutos lê um campo de uma instância específica.'
          }
        ],
        exercise: 'Crie uma classe Caderno que receba o título no construtor, comece com uma lista vazia de anotações e ofereça um método anotar. Crie dois cadernos e confira se as listas são independentes.',
        solution: `class Caderno {
  titulo: string;
  notas: string[] = [];

  constructor(titulo: string) {
    this.titulo = titulo;
  }

  anotar(texto: string): void {
    this.notas.push(texto);
  }
}

const ts = new Caderno("TypeScript");
const js = new Caderno("JavaScript");
ts.anotar("Classes são modelos de objetos.");
console.log(ts.notas.length, js.notas.length); // 1 0`,
        quiz: {
          question: 'Ao executar new Sessao("Objetos") duas vezes, o que acontece?',
          options: ['A segunda chamada apaga a primeira sessão.', 'O construtor roda uma vez e compartilha a instância.', 'São criadas duas instâncias distintas.'],
          correct: 2,
          why: 'Cada chamada com new cria uma instância e inicializa seus próprios campos. Valores de referência compartilhados explicitamente podem aparecer em várias instâncias.'
        },
        links: [{ title: 'Manual do TypeScript · Membros de uma classe', url: 'https://www.typescriptlang.org/docs/handbook/2/classes.html#class-members' }],
        fact: 'Uma classe cria um valor em JavaScript e também um tipo para suas instâncias em TypeScript.'
      },
      {
        title: 'Encapsulamento e acesso',
        minutes: 9,
        intro: 'Um contador de progresso deve ficar entre zero e o total de aulas. Essa regra que precisa continuar verdadeira depois de cada operação é uma invariante. Encapsular o estado ajuda a mantê-la.',
        sections: [
          {
            heading: 'Controle quem altera os campos',
            body: 'Por padrão, os membros são públicos. Um membro `private` só pode ser acessado diretamente pelo código da própria classe durante a checagem de tipos. Um método de leitura com `get` permite consultar o resultado sem expor uma atribuição livre.',
            code: `class Progresso {
  private feitas = 0;
  readonly total: number;

  constructor(total: number) {
    if (!Number.isInteger(total) || total <= 0) {
      throw new Error("Total inválido");
    }
    this.total = total;
  }

  concluir(): void {
    if (this.feitas < this.total) this.feitas++;
  }

  get percentual(): number {
    return (this.feitas / this.total) * 100;
  }
}

const curso = new Progresso(2);
curso.concluir();
console.log(curso.percentual); // 50
// curso.feitas = 99; // Campo privado`,
            explain: 'Uma propriedade readonly pode receber valor no construtor. Depois disso, o compilador bloqueia novas atribuições. O método concluir mantém o limite e o getter calcula o percentual sempre que ele é consultado.'
          },
          {
            heading: 'Conheça os limites de readonly',
            body: 'Uma referência somente para leitura ainda pode apontar para um objeto mutável. Se quiser bloquear operações como push na visão tipada de uma lista, torne também o tipo do array somente para leitura.',
            code: `class Agenda {
  readonly dias: string[] = ["segunda"];
  readonly fixos: readonly string[] = ["sábado"];
}

const semana = new Agenda();
semana.dias.push("terça"); // Permitido
// semana.dias = [];      // Reatribuição bloqueada
// semana.fixos.push("domingo"); // Método indisponível`,
            explain: 'O primeiro readonly protege a atribuição ao campo. O segundo, antes de string[], limita as operações permitidas sobre o array. Essas restrições são verificadas na compilação.'
          },
          {
            heading: 'Privacidade durante a execução',
            body: 'O modificador `private` do TypeScript atua principalmente na análise estática. Campos JavaScript com prefixo `#` têm privacidade em tempo de execução. Para esse exemplo, configure o alvo de compilação como ES2015 ou posterior.',
            code: `class Tentativas {
  #total = 0;

  registrar(): number {
    return ++this.#total;
  }
}

const tentativas = new Tentativas();
tentativas.registrar(); // 1`,
            explain: 'Se o acesso precisar ser compartilhado com subclasses, o modificador protected do TypeScript permite isso durante a checagem. Um campo # permanece privado para a classe que o declarou.'
          }
        ],
        exercise: 'Crie um contador com campo privado, método incrementar e um getter chamado valor. Garanta que o contador pare quando chegar a três.',
        solution: `class Contador {
  private atual = 0;

  incrementar(): void {
    if (this.atual < 3) this.atual++;
  }

  get valor(): number {
    return this.atual;
  }
}

const contador = new Contador();
for (let i = 0; i < 5; i++) contador.incrementar();
console.log(contador.valor); // 3`,
        quiz: {
          question: 'Que recurso impede o acesso direto a um campo privado também durante a execução do JavaScript?',
          options: ['O prefixo # no campo.', 'O modificador readonly.', 'A palavra public.'],
          correct: 0,
          why: 'A sintaxe # é parte do JavaScript. O mecanismo de privacidade continua valendo quando o programa é executado.'
        },
        links: [
          { title: 'Manual do TypeScript · Visibilidade dos membros', url: 'https://www.typescriptlang.org/docs/handbook/2/classes.html#member-visibility' },
          { title: 'MDN · Elementos privados em JavaScript', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_elements' }
        ],
        fact: 'Um getter é chamado como uma propriedade. Os parênteses ficam só na declaração.'
      },
      {
        title: 'Contratos e tipagem estrutural',
        minutes: 10,
        intro: 'Queremos uma função que envie uma mensagem ao final de cada aula. Durante o desenvolvimento, ela pode escrever no console. Nos testes, pode guardar a mensagem em uma lista. Podemos definir o que todos os canais precisam oferecer.',
        sections: [
          {
            heading: 'Especifique o contrato com interface',
            body: 'Uma interface descreve a forma que um valor precisa ter. A cláusula `implements` pede ao compilador que confira se a classe cumpre esse contrato. A implementação dos métodos continua sendo responsabilidade da classe.',
            code: `interface Canal {
  enviar(texto: string): void;
}

class ConsoleLocal implements Canal {
  enviar(texto: string): void {
    console.log(texto);
  }
}

function avisar(canal: Canal) {
  canal.enviar("Aula concluída!");
}

avisar(new ConsoleLocal());`,
            explain: 'Se o método for removido, o erro aparecerá na declaração da classe. Anote os parâmetros do método também na implementação, pois implements sozinho não fornece os tipos para eles.'
          },
          {
            heading: 'A estrutura determina a compatibilidade',
            body: 'Na tipagem estrutural, um valor é aceito quando oferece a estrutura exigida pelo destino, mesmo que tenha sido criado sem mencionar a interface. Retome a função avisar da seção anterior.',
            code: `const caixa = {
  historico: [] as string[],
  enviar(texto: string) {
    this.historico.push(texto);
  }
};

avisar(caixa);
console.log(caixa.historico); // ["Aula concluída!"]`,
            explain: 'A função só precisa de enviar. A propriedade adicional historico pode existir no objeto. Esse é um exemplo de subtipagem estrutural. Membros privados e protegidos de classes possuem regras adicionais de compatibilidade.'
          },
          {
            heading: 'Entenda a checagem de propriedades extras',
            body: 'Ao passar um objeto literal diretamente para uma função, o TypeScript faz uma verificação adicional de propriedades excedentes. Isso ajuda a detectar nomes digitados incorretamente. Um objeto já armazenado em uma variável pode ter outros campos e ainda satisfazer o contrato.',
            code: `interface Aluno {
  nome: string;
}

function identificar(a: Aluno) {
  return a.nome;
}

const cadastro = { nome: "Lia", turma: 2 };
identificar(cadastro); // Compatível
// identificar({ nome: "Lia", turma: 2 }); // Campo extra`,
            explain: 'Se o campo adicional faz parte do contrato, declare-o. Se os dados chegam de fora, valide sua estrutura no programa. Interfaces são removidas na emissão do JavaScript.'
          }
        ],
        exercise: 'Defina a interface Medidor com o método ler() que retorna um número. Crie uma classe que a implemente e um objeto simples compatível. Passe ambos a uma função que dobre a leitura.',
        solution: `interface Medidor {
  ler(): number;
}

class Sensor implements Medidor {
  ler() { return 12; }
}

const simulado = { ler: () => 7 };

function dobrar(medidor: Medidor) {
  return medidor.ler() * 2;
}

dobrar(new Sensor()); // 24
dobrar(simulado);     // 14`,
        quiz: {
          question: 'Um objeto simples pode ser passado a uma função que recebe a interface Canal?',
          options: ['Somente se usar new.', 'Sim, quando fornece os membros compatíveis exigidos.', 'Somente se tiver uma propriedade chamada Canal.'],
          correct: 1,
          why: 'A compatibilidade com essa interface depende da estrutura pública. Um objeto com o método enviar apropriado cumpre o contrato.'
        },
        links: [
          { title: 'Manual do TypeScript · Implementação de interfaces', url: 'https://www.typescriptlang.org/docs/handbook/2/classes.html#implements-clauses' },
          { title: 'Referência do TypeScript · Compatibilidade de tipos', url: 'https://www.typescriptlang.org/docs/handbook/type-compatibility.html' }
        ],
        fact: 'Um objeto literal pode cumprir uma interface sem nunca mencionar o nome dela.'
      },
      {
        title: 'Herança e composição',
        minutes: 10,
        intro: 'Para reutilizar código, podemos especializar uma classe existente ou combinar objetos independentes. A escolha depende do que precisa permanecer igual e do que pode mudar.',
        sections: [
          {
            heading: 'Especialize um comportamento com extends',
            body: 'Na herança, a classe derivada recebe membros da classe base. Com `super`, podemos aproveitar a implementação original. A palavra `override` faz o compilador verificar se existe um membro correspondente na base.',
            code: `class Recurso {
  protected titulo: string;

  constructor(titulo: string) {
    this.titulo = titulo;
  }

  resumo(): string {
    return this.titulo;
  }
}

class Video extends Recurso {
  override resumo(): string {
    return "Vídeo · " + super.resumo();
  }
}

const item: Recurso = new Video("Interfaces");
console.log(item.resumo()); // "Vídeo · Interfaces"`,
            explain: 'O tipo declarado de item é Recurso, mas o método executado vem de Video. Chamamos isso de polimorfismo. A especialização deve preservar as expectativas de quem usa a classe base.'
          },
          {
            heading: 'Combine objetos por composição',
            body: 'Se a necessidade é variar a forma de apresentar um título, podemos receber um objeto responsável por essa etapa. A classe delega o trabalho a uma dependência. A entrega dessa dependência pelo construtor é uma forma de injeção de dependência.',
            code: `interface Formato {
  aplicar(titulo: string): string;
}

class Cartao {
  private formato: Formato;

  constructor(formato: Formato) {
    this.formato = formato;
  }

  exibir(titulo: string) {
    return this.formato.aplicar(titulo);
  }
}

const destaque = new Cartao({
  aplicar: texto => texto.toUpperCase()
});

destaque.exibir("Classes"); // "CLASSES"`,
            explain: 'Para trocar a formatação, basta criar outro cartão com uma implementação diferente de aplicar. A lógica do cartão permanece a mesma.'
          },
          {
            heading: 'Use o teste de substituição',
            body: 'Antes de adotar a herança, pergunte se todo objeto derivado pode ser usado no lugar do objeto base mantendo o comportamento prometido. Esse é o princípio de substituição de Liskov. Assinaturas compatíveis ajudam, mas regras de negócio também precisam de testes.',
            code: `// Usando a classe Recurso da primeira seção
function rotulo(item: Recurso): string {
  const texto = item.resumo();
  if (!texto.trim()) throw new Error("Resumo vazio");
  return texto;
}

rotulo(new Video("Objetos"));`,
            explain: 'Se o contrato exige um resumo não vazio, uma subclasse que sempre devolve uma string vazia quebra essa expectativa, mesmo passando pela checagem de tipos.'
          }
        ],
        exercise: 'Use composição para montar uma calculadora que receba uma estratégia com o método aplicar(a, b). Teste duas instâncias, uma com soma e outra com multiplicação.',
        solution: `interface Operacao {
  aplicar(a: number, b: number): number;
}

class Calculadora {
  constructor(private operacao: Operacao) {}

  calcular(a: number, b: number) {
    return this.operacao.aplicar(a, b);
  }
}

// "private" no parâmetro declara e inicializa o campo.
const soma = new Calculadora({ aplicar: (a, b) => a + b });
const produto = new Calculadora({ aplicar: (a, b) => a * b });

soma.calcular(3, 4);    // 7
produto.calcular(3, 4); // 12`,
        quiz: {
          question: 'Que escolha favorece a troca independente do formato de um cartão?',
          options: ['Duplicar a classe para cada formato.', 'Criar uma classe base para cada cor.', 'Receber um objeto de formatação pelo construtor.'],
          correct: 2,
          why: 'A composição separa a apresentação do cartão da estratégia de formatação. Cada implementação do contrato pode ser substituída de maneira independente.'
        },
        links: [{ title: 'Manual do TypeScript · Herança de classes', url: 'https://www.typescriptlang.org/docs/handbook/2/classes.html#extends-clauses' }],
        fact: 'A opção noImplicitOverride ajuda a detectar métodos sobrescritos sem a palavra override.'
      }
    ]
  },
  {
    title: 'Genéricos',
    description: 'Crie funções e estruturas reutilizáveis que preservam o tipo de cada dado.',
    level: 'Intermediário',
    lessons: [
      {
        title: 'Parâmetros de tipo e inferência',
        minutes: 8,
        intro: 'Uma função que escolhe o primeiro elemento de uma lista deve servir tanto para nomes quanto para notas. Ao receber nomes, queremos trabalhar com texto. Ao receber notas, queremos fazer contas. Um genérico permite registrar essa relação.',
        sections: [
          {
            heading: 'Conecte entrada e saída',
            body: 'Um parâmetro de tipo, escrito entre sinais de menor e maior, representa um tipo escolhido em cada uso. A função identidade recebe um valor de tipo `T` e devolve um valor desse mesmo tipo. A letra T é apenas uma convenção.',
            code: `function identidade<T>(valor: T): T {
  return valor;
}

const numero = identidade<number>(8);
const texto = identidade<string>("Ana");

numero.toFixed(1);     // "8.0"
texto.toUpperCase();   // "ANA"`,
            explain: 'Uma assinatura com entrada e saída do tipo string | number também aceitaria ambos os valores, mas deixaria uma união como resultado de cada chamada. O parâmetro T preserva a relação entre o que entrou e o que saiu.'
          },
          {
            heading: 'Deixe o compilador inferir T',
            body: 'Na maioria das chamadas, o compilador identifica o parâmetro de tipo pelos argumentos. Em uma lista de elementos de tipo T, o primeiro item tem esse tipo quando existe. Uma lista vazia exige incluir `undefined` no retorno.',
            code: `function primeiro<T>(itens: readonly T[]): T | undefined {
  return itens[0];
}

const nota = primeiro([8, 9, 7]);       // number | undefined
const nome = primeiro(["Lia", "Bia"]); // string | undefined

if (nota !== undefined) {
  console.log(nota.toFixed(1));
}`,
            explain: 'A anotação readonly permite receber listas mutáveis e listas somente para leitura. A assinatura avisa quem usa a função de que talvez não exista um primeiro elemento.'
          },
          {
            heading: 'Respeite a promessa do genérico',
            body: 'O corpo de uma função genérica precisa funcionar para todos os tipos permitidos. Se nada limita T, operações específicas como chamar um método de string exigem uma verificação.',
            code: `function descrever<T>(item: T): string {
  if (typeof item === "string") {
    return item.toUpperCase();
  }
  return String(item);
}`,
            explain: 'Aqui T aparece em um único parâmetro e o retorno é sempre string. Seria igualmente adequado usar unknown. Genéricos são úteis sobretudo para expressar relações entre tipos em mais de uma posição.'
          }
        ],
        exercise: 'Crie a função genérica ultimo que receba uma lista e devolva o último item ou undefined. Verifique o resultado com uma lista de números e uma lista vazia de textos.',
        solution: `function ultimo<T>(itens: readonly T[]): T | undefined {
  return itens[itens.length - 1];
}

const nota = ultimo([5, 8]);       // 8
const vazio = ultimo<string>([]); // undefined`,
        quiz: {
          question: 'Qual é o tipo inferido para primeiro([10, 20]) com strictNullChecks ativo?',
          options: ['number | undefined', 'string | number', 'number[]'],
          correct: 0,
          why: 'A lista fornece number como T. A assinatura do retorno acrescenta undefined para representar uma possível lista vazia.'
        },
        links: [{ title: 'Manual do TypeScript · Primeiros passos com genéricos', url: 'https://www.typescriptlang.org/docs/handbook/2/generics.html#hello-world-of-generics' }],
        fact: 'Você pode trocar T por um nome como Item ou Resposta. A letra T é uma convenção.'
      },
      {
        title: 'Estruturas e funções genéricas',
        minutes: 10,
        intro: 'Uma página de resultados pode listar livros, autores ou aulas. Os dados variam, enquanto o número da página e a quantidade total seguem o mesmo formato. Vamos definir essa estrutura uma única vez.',
        sections: [
          {
            heading: 'Parametrize uma interface',
            body: 'Colocar o parâmetro de tipo na interface fixa o tipo escolhido para todos os membros de cada uso. Assim, `Pagina<string>` guarda textos e `Pagina<Livro>` guarda objetos do tipo Livro.',
            code: `interface Pagina<T> {
  itens: T[];
  numero: number;
  total: number;
}

type Livro = { titulo: string; paginas: number };

const catalogo: Pagina<Livro> = {
  itens: [{ titulo: "Algoritmos", paginas: 240 }],
  numero: 1,
  total: 1
};

catalogo.itens.forEach(livro => console.log(livro.titulo));`,
            explain: 'O editor sabe que cada elemento contém titulo e paginas. T representa um elemento da coleção. Se escrevêssemos Pagina<Livro[]>, cada elemento seria, por sua vez, uma lista de livros.'
          },
          {
            heading: 'Modele transformações com dois tipos',
            body: 'Quando uma operação muda o tipo de cada item, use parâmetros diferentes para a origem e o destino. A função recebida como argumento estabelece a conexão entre eles. Reutilize Pagina e catalogo da seção anterior.',
            code: `function transformar<A, B>(
  pagina: Pagina<A>,
  converter: (item: A) => B
): Pagina<B> {
  return {
    ...pagina,
    itens: pagina.itens.map(converter)
  };
}

const titulos = transformar(catalogo, livro => livro.titulo);
// O resultado tem tipo Pagina<string>`,
            explain: 'O tipo A vem dos itens do catálogo e B vem do resultado da função converter. O operador de espalhamento copia os campos da página. A lista de itens é substituída pelo resultado de map.'
          },
          {
            heading: 'Fixe o tipo de uma instância',
            body: 'Uma classe também pode receber um parâmetro de tipo. Em uma pilha, o último elemento a entrar é o primeiro a sair. Empilhar e retirar devem respeitar o mesmo tipo durante a vida da instância.',
            code: `class Pilha<T> {
  private dados: T[] = [];

  empilhar(item: T): void {
    this.dados.push(item);
  }

  retirar(): T | undefined {
    return this.dados.pop();
  }
}

const historico = new Pilha<string>();
historico.empilhar("Início");
historico.empilhar("Aula");
historico.retirar(); // "Aula"`,
            explain: 'A operação pop devolve undefined quando a pilha está vazia. A assinatura de retirar preserva essa informação e permite que o código chamador trate o caso.'
          }
        ],
        exercise: 'Defina o tipo Par<A, B> com os campos esquerda e direita. Escreva uma função que inverta as posições e preserve os tipos. Teste com um número e um texto.',
        solution: `type Par<A, B> = { esquerda: A; direita: B };

function inverter<A, B>(par: Par<A, B>): Par<B, A> {
  return { esquerda: par.direita, direita: par.esquerda };
}

const par = inverter({ esquerda: 7, direita: "sete" });
par.esquerda.toUpperCase(); // "SETE"
par.direita.toFixed(1);     // "7.0"`,
        quiz: {
          question: 'Em Pagina<Livro[]>, qual é o tipo do campo itens se ele foi declarado como T[]?',
          options: ['Livro', 'Livro[][]', 'Livro[]'],
          correct: 1,
          why: 'Substituindo T por Livro[], a expressão T[] vira Livro[][]. Cada item da página é uma lista de livros.'
        },
        links: [{ title: 'Manual do TypeScript · Tipos genéricos', url: 'https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-types' }],
        fact: 'A pilha usa a ordem LIFO. O último elemento a entrar é o primeiro a sair.'
      },
      {
        title: 'Restrições com extends',
        minutes: 9,
        intro: 'Uma função deve ordenar materiais pela duração. Aulas em vídeo e podcasts possuem uma duração, mas guardam outros campos diferentes. Como garantir o dado necessário e preservar o restante da estrutura?',
        sections: [
          {
            heading: 'Exija a estrutura mínima',
            body: 'Em um parâmetro genérico, `extends` expressa uma restrição. Para usar a função, o tipo escolhido deve ser compatível com a estrutura exigida. O corpo pode usar os membros garantidos pela restrição.',
            code: `interface ComDuracao {
  minutos: number;
}

function porDuracao<T extends ComDuracao>(
  itens: readonly T[]
): T[] {
  return [...itens].sort((a, b) => a.minutos - b.minutos);
}

const aulas = porDuracao([
  { minutos: 12, tema: "Classes" },
  { minutos: 5, tema: "Tipos" }
]);

aulas.forEach(aula => console.log(aula.tema));`,
            explain: 'A comparação usa minutos, enquanto o resultado preserva o campo tema. O sort altera o array em que opera, por isso criamos uma cópia com [...itens] antes de ordenar.'
          },
          {
            heading: 'Preserve o tipo concreto',
            body: 'Se uma função promete devolver T, um objeto construído apenas com os membros da restrição pode ser insuficiente. O tipo concreto escolhido na chamada pode exigir outros campos ou literais específicos.',
            code: `function selecionarCurto<T extends { minutos: number }>(
  a: T, b: T
): T {
  // return { minutos: 1 }; // Outros campos podem faltar
  return a.minutos <= b.minutos ? a : b;
}

const curso = selecionarCurto(
  { minutos: 5, titulo: "A" },
  { minutos: 8, titulo: "B" }
);
console.log(curso.titulo); // "A"`,
            explain: 'Devolver um dos argumentos preserva a estrutura completa. Um objeto contendo apenas minutos perderia o título que o código chamador espera acessar.'
          },
          {
            heading: 'Aceite estruturas diferentes',
            body: 'Uma restrição estrutural também funciona com tipos já existentes no JavaScript. Textos e arrays expõem uma propriedade length numérica. Podemos usá-la sem conhecer o restante da estrutura.',
            code: `function conferirTamanho<T extends { length: number }>(
  valor: T
): T {
  if (valor.length === 0) throw new Error("Valor vazio");
  return valor;
}

conferirTamanho("TS").toLowerCase();
conferirTamanho([10, 20]).map(n => n * 2);
// conferirTamanho(123); // number não possui length`,
            explain: 'A restrição garante a existência de length. O teste dentro da função verifica a regra adicional de que o tamanho precisa ser maior que zero.'
          }
        ],
        exercise: 'Crie uma função ativos que receba uma lista de objetos com o campo booleano ativo e devolva apenas os ativos, mantendo os outros campos de cada objeto.',
        solution: `function ativos<T extends { ativo: boolean }>(
  lista: readonly T[]
): T[] {
  return lista.filter(item => item.ativo);
}

const usuarios = ativos([
  { nome: "Lu", ativo: true },
  { nome: "Gil", ativo: false }
]);

usuarios.forEach(u => console.log(u.nome)); // "Lu"`,
        quiz: {
          question: 'O que T extends { minutos: number } garante sobre T?',
          options: ['Só pode existir a propriedade minutos.', 'O número de minutos deve ser positivo.', 'É possível ler minutos como número.'],
          correct: 2,
          why: 'A restrição descreve uma estrutura mínima. Outros campos podem existir e limites numéricos precisam de validação adicional.'
        },
        links: [{ title: 'Manual do TypeScript · Restrições genéricas', url: 'https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints' }],
        fact: 'O método sort altera o próprio array. Uma cópia com espalhamento preserva a ordem original.'
      },
      {
        title: 'Chaves seguras com keyof',
        minutes: 10,
        intro: 'Uma tabela permite escolher a coluna que será exibida. Queremos aceitar apenas chaves existentes em cada linha e descobrir o tipo exato do dado recuperado. Vamos combinar dois operadores de tipo com uma função genérica.',
        sections: [
          {
            heading: 'Obtenha a união das chaves',
            body: 'O operador `keyof` recebe um tipo de objeto e produz os tipos de chave permitidos. Em um objeto com nomes de campos conhecidos, o resultado costuma ser uma união de literais.',
            code: `type Aluno = {
  nome: string;
  idade: number;
  ativo: boolean;
};

type Coluna = keyof Aluno;
// "nome" | "idade" | "ativo"

const coluna: Coluna = "idade";
// const outra: Coluna = "nota"; // Chave inexistente`,
            explain: 'Se uma propriedade for renomeada em Aluno, a união de chaves acompanhará a mudança. Também existem chaves numéricas e símbolos, dependendo do tipo de objeto.'
          },
          {
            heading: 'Consulte o tipo de uma propriedade',
            body: 'Um tipo de acesso indexado usa colchetes para obter o tipo de um campo. Com uma união de chaves, o resultado é a união dos tipos das propriedades correspondentes. Use Aluno definido acima.',
            code: `type Idade = Aluno["idade"]; // number
type Dado = Aluno["nome" | "ativo"]; // string | boolean
type QualquerCampo = Aluno[keyof Aluno];
// string | number | boolean`,
            explain: 'Essas expressões existem durante a análise de tipos. Para obter o valor real de uma propriedade, use uma variável de objeto no código executável, como aluno["idade"].'
          },
          {
            heading: 'Relacione a chave ao objeto',
            body: 'O parâmetro T representa o objeto. O parâmetro K deve pertencer a `keyof T`. O retorno `T[K]` liga a chave recebida ao tipo do valor correspondente.',
            code: `function ler<T extends object, K extends keyof T>(
  objeto: T, chave: K
): T[K] {
  return objeto[chave];
}

const aluno = { nome: "Ivo", idade: 21, ativo: true };
const nome = ler(aluno, "nome");   // string
const idade = ler(aluno, "idade"); // number

nome.toUpperCase(); // "IVO"
idade.toFixed(1);   // "21.0"
// ler(aluno, "nota"); // Erro de tipo`,
            explain: 'Usar apenas keyof T para a chave permitiria restringir os nomes, mas o parâmetro K registra qual chave foi escolhida naquela chamada. Se o campo fosse opcional, o resultado também poderia incluir undefined.'
          }
        ],
        exercise: 'Crie a função coletar que receba uma lista de objetos e o nome de uma propriedade existente. Devolva um array com os valores dessa propriedade, preservando o tipo. Teste com títulos e durações de aulas.',
        solution: `function coletar<T extends object, K extends keyof T>(
  lista: readonly T[], chave: K
): T[K][] {
  return lista.map(item => item[chave]);
}

const aulas = [
  { titulo: "Uniões", minutos: 8 },
  { titulo: "Classes", minutos: 10 }
];

const titulos = coletar(aulas, "titulo");   // string[]
const tempos = coletar(aulas, "minutos");  // number[]`,
        quiz: {
          question: 'Se T é { nome: string; idade: number } e K é "idade", qual é o tipo T[K]?',
          options: ['number', '"idade"', 'string | number'],
          correct: 0,
          why: 'O acesso indexado consulta o tipo da propriedade escolhida. Como K contém apenas a chave "idade", o único resultado é number.'
        },
        links: [
          { title: 'Manual do TypeScript · Operador keyof', url: 'https://www.typescriptlang.org/docs/handbook/2/keyof-types.html' },
          { title: 'Manual do TypeScript · Tipos de acesso indexado', url: 'https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html' }
        ],
        fact: 'keyof calcula tipos de chave durante a compilação. Object.keys lista chaves durante a execução.'
      }
    ]
  }
];
