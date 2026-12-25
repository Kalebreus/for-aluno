const handbook = 'https://www.typescriptlang.org/docs/handbook/'
const everyday = handbook + '2/everyday-types.html'
const objects = handbook + '2/objects.html'
const aliasLink = { title: 'Manual do TypeScript · Type aliases', url: everyday + '#type-aliases' }
const compatibility = { title: 'Manual do TypeScript · Compatibilidade de tipos', url: handbook + 'type-compatibility.html#starting-out' }

// A aula e o simulador usam a mesma sequência de atribuições.
export const initialIds = ['huauhasuahus', 198]
export const newId = 'HAhasdgaHag'
export function assignmentExample(target, value) {
  return `type id = number | string;

let idCustomer: id;
idCustomer = 101;
idCustomer = ${JSON.stringify(initialIds[0])};

let idProduct: id;
idProduct = ${initialIds[1]};
${target} = ${JSON.stringify(value)};

console.log(idCustomer, idProduct);`
}

export const aliases = {
  title: 'Type aliases: dando apelidos aos nossos tipos',
  description: 'Dê um nome à união de texto e número, reutilize o tipo em um pedido e veja como distinguir os códigos de clientes e produtos.',
  level: 'Básico',
  lessons: [
    {
      title: 'Type aliases: dando apelidos aos nossos tipos',
      minutes: 8,
      intro: 'A loja da Yumi usa códigos numéricos e de texto para identificar clientes e produtos. No módulo anterior, você juntou essas possibilidades com uma união. Agora vamos dar um nome a essa regra para escrevê-la uma única vez.',
      sections: [
        {
          heading: 'Como criar um apelido de tipo?',
          body: 'Um `type alias` é um nome que você escolhe para representar um tipo. Escreva `type`, o nome do apelido, o sinal de igual e a definição. Leia `type id = number | string` como “neste código, id significa número ou texto”.',
          code: `type id = number | string;

let idCustomer: id;
idCustomer = 101;
console.log(idCustomer, typeof idCustomer); // 101 "number"

idCustomer = "huauhasuahus";
console.log(idCustomer, typeof idCustomer); // huauhasuahus "string"`,
          explain: 'Em `let idCustomer: id`, o nome antes dos dois-pontos é a variável. O nome depois deles indica o tipo aceito. A segunda atribuição substitui 101 por um texto. Ambas atendem à mesma definição de `id`.'
        },
        {
          heading: 'Qual código mudou na última linha?',
          body: 'Agora acompanhe as duas variáveis. Antes de executar o exemplo, tente prever os valores que aparecerão no console. Leia com atenção o nome que está à esquerda de cada sinal de igual.',
          code: assignmentExample('idCustomer', newId),
          explain: 'O console mostra `HAhasdgaHag` e `198`. A última atribuição escreve em `idCustomer`, mesmo estando logo abaixo do código do produto. Para alterar o produto, use `idProduct = "HAhasdgaHag"`. Compare as duas versões abaixo e depois experimente o valor `true`.',
          compareAliases: true
        },
        {
          heading: 'Onde fica o apelido no JavaScript?',
          body: 'É comum começar nomes de tipos com letra maiúscula, como `Id` ou `IdProduto`. A forma `id` do exemplo também é válida. Abra o Playground e veja como o TypeScript transforma este trecho em JavaScript.',
          code: `type Id = number | string;

const idCustomer: Id = "huauhasuahus";
const idProduct: Id = 198;
console.log(typeof idCustomer, typeof idProduct);
// string number`,
          explain: 'A declaração `type Id` e as anotações desaparecem na saída JavaScript. Os valores continuam existindo. Por isso, `typeof idProduct` devolve `"number"`. Um apelido ajuda o compilador a conferir seu código e não converte os dados.'
        }
      ],
      exercise: 'A loja passou a aceitar identificadores de texto. Corrija apenas a definição de `id` para aceitar números e strings, mantendo o cliente 101 e o produto "HAhasdgaHag". Confira também se atribuir `true` ainda gera um aviso.',
      starter: `type id = number;

let idCustomer: id = 101;
let idProduct: id = 198;
idProduct = "HAhasdgaHag";

console.log(idCustomer, idProduct);`,
      solution: `type id = number | string;

let idCustomer: id = 101;
let idProduct: id = 198;
idProduct = "HAhasdgaHag";

console.log(idCustomer, idProduct); // 101 HAhasdgaHag
// idProduct = true;`,
      quiz: {
        question: 'Se as duas variáveis usam o tipo `id`, o que acontece ao executar `idCustomer = "HAhasdgaHag"`?',
        options: ['Os dois códigos recebem o novo texto.', 'Somente o código do cliente muda.', 'O tipo id passa a aceitar apenas strings.'],
        correct: 1,
        why: 'O alias descreve os valores permitidos. Cada variável guarda o próprio valor. O nome à esquerda do sinal de igual determina qual variável recebe a atribuição.'
      },
      links: [
        aliasLink,
        { title: 'Manual do TypeScript · Uniões de tipos', url: everyday + '#union-types' },
        { title: 'Manual do TypeScript · Remoção dos tipos na compilação', url: handbook + '2/basic-types.html#erased-types' }
      ],
      fact: 'Dois códigos podem ter o mesmo tipo e guardar valores diferentes. Para descobrir qual mudou, olhe à esquerda do sinal de igual.'
    },
    {
      title: 'Reutilize um alias em funções e listas',
      minutes: 8,
      intro: 'A loja aceita o código "00198" e precisa manter os zeros da esquerda ao imprimir etiquetas. O cadastro já aceita texto, mas a função de impressão ainda exige um número. Como manter a mesma regra nos dois lugares?',
      sections: [
        {
          heading: 'Use o mesmo nome nos parâmetros',
          body: 'Se o cadastro e a etiqueta aceitam os mesmos identificadores, use `Id` nas duas declarações. A função abaixo recebe um código em qualquer um dos formatos e sempre devolve uma etiqueta de texto.',
          code: `type Id = number | string;

function etiqueta(codigo: Id): string {
  return "#" + String(codigo);
}

const produto: Id = "00198";
console.log(etiqueta(produto)); // #00198
console.log(etiqueta(198));     // #198`,
          explain: 'A chamada `String(codigo)` transforma o número em texto e preserva as strings. Se você usar `Number("00198")`, os zeros iniciais serão perdidos. O formato original importa quando faz parte do identificador.'
        },
        {
          heading: 'Reaproveite o alias no retorno',
          body: 'Às vezes a loja oferece duas formas de encontrar o código do cliente. A primeira fonte pode não ter esse dado. Use `Id | null` para representar a ausência e escolha um código de reserva quando ela ocorrer.',
          code: `type Id = number | string;

function escolher(principal: Id | null, reserva: Id): Id {
  return principal ?? reserva;
}

console.log(escolher(null, "C-101")); // C-101
console.log(escolher(0, "C-101"));    // 0`,
          explain: 'O operador `??` usa a reserva quando o valor à esquerda é `null` ou `undefined`. Nesta assinatura, apenas `null` representa ausência. O código zero é preservado. Como a reserva sempre é um `Id`, a função pode prometer esse retorno.'
        },
        {
          heading: 'Dê nome à lista e à função de impressão',
          body: 'Um alias também pode descrever um array ou uma função. Leia `Id[]` como “uma lista de identificadores”. Já `(codigo: Id) => string` descreve uma função que transforma um identificador em texto.',
          code: `type Id = number | string;
type Codigos = Id[];
type Formatar = (codigo: Id) => string;

const produtos: Codigos = [198, "00198", "P-7"];
const formatar: Formatar = codigo => "#" + String(codigo);
console.log(produtos.map(formatar).join(" / "));
// #198 / #00198 / #P-7`,
          explain: 'O método `map` chama `formatar` para cada item. Se a equipe decidir aceitar somente códigos em texto, experimente trocar a primeira linha por `type Id = string`. Aponte o item que precisaria ser atualizado.'
        }
      ],
      exercise: 'A função de impressão aceita somente números. Faça o parâmetro usar o alias `Id` que já existe. Mantenha o retorno como `string` e verifique se o código "00198" conserva os dois zeros.',
      starter: `type Id = number | string;

function imprimir(codigo: number): string {
  return "Produto " + String(codigo);
}

console.log(imprimir(198));
console.log(imprimir("00198"));`,
      solution: `type Id = number | string;

function imprimir(codigo: Id): string {
  return "Produto " + String(codigo);
}

console.log(imprimir(198));     // Produto 198
console.log(imprimir("00198")); // Produto 00198`,
      quiz: {
        question: 'Se `type Id = number | string`, qual declaração aceita a lista `[198, "00198"]`?',
        options: ['`type Codigos = Id`', '`type Codigos = number[] | string[]`', '`type Codigos = Id[]`'],
        correct: 2,
        why: 'Cada posição de `Id[]` pode guardar um número ou um texto. A união entre dois arrays separados exige que a lista inteira caiba em uma das alternativas.'
      },
      links: [
        aliasLink,
        { title: 'Manual do TypeScript · Tipos de função', url: handbook + '2/functions.html#function-type-expressions' },
        { title: 'Manual do TypeScript · Arrays', url: objects + '#the-array-type' }
      ],
      fact: 'Um código de produto pode parecer um número e ainda precisar de aspas. Os zeros iniciais podem fazer parte da identificação.'
    },
    {
      title: 'Componha um pedido com tipos de objeto',
      minutes: 9,
      intro: 'Beto comprou dois cadernos. A Yumi quer mostrar o nome do cliente, o produto e a quantidade no resumo do pedido. Vamos montar essa informação por partes, reutilizando o tipo de cada cadastro.',
      sections: [
        {
          heading: 'Descreva o formato de cada cadastro',
          body: 'Entre chaves, escreva o nome e o tipo de cada propriedade. Tanto o cliente quanto o produto têm um identificador. O produto também tem um preço em centavos, e o cliente tem um nome.',
          code: `type Id = number | string;
type Cliente = { id: Id; nome: string };
type Produto = { id: Id; titulo: string; centavos: number };

const cliente: Cliente = { id: 101, nome: "Beto" };
const produto: Produto = {
  id: "P-198", titulo: "Caderno", centavos: 1250
};

console.log(cliente.nome, produto.titulo); // Beto Caderno`,
          explain: 'Em `type Cliente`, o trecho `nome: string` descreve o tipo exigido. Em `const cliente`, o trecho `nome: "Beto"` fornece um valor concreto. A diferença fica clara se você tentar retirar o nome do cadastro.'
        },
        {
          heading: 'Use um tipo dentro de outro',
          body: 'O preço pertence ao cadastro do produto. Já a quantidade depende da compra. Defina um tipo `Item` que agrupe o produto com a quantidade e calcule o subtotal em centavos.',
          code: `type Id = number | string;
type Produto = { id: Id; titulo: string; centavos: number };
type Item = { produto: Produto; quantidade: number };

function subtotal(item: Item): number {
  return item.produto.centavos * item.quantidade;
}

const caderno: Produto = {
  id: "P-198", titulo: "Caderno", centavos: 1250
};
console.log(subtotal({ produto: caderno, quantidade: 2 })); // 2500`,
          explain: 'O acesso `item.produto.centavos` percorre dois níveis. O tipo `Item` exige um produto e uma quantidade numérica. Para aceitar apenas quantidades inteiras positivas, confira o valor na entrada do pedido.'
        },
        {
          heading: 'Guarde apenas os dados necessários',
          body: 'Para consultar o histórico, a loja quer registrar o código do cliente e os códigos dos produtos. Defina um resumo menor que os cadastros completos. Reutilize `Id` tanto no campo individual quanto na lista.',
          code: `type Id = number | string;
type Resumo = {
  cliente: Id;
  produtos: Id[];
};

const pedido: Resumo = {
  cliente: 101,
  produtos: ["P-198", 205]
};

console.log(pedido.cliente);           // 101
console.log(pedido.produtos.join(", ")); // P-198, 205`,
          explain: 'Com esse resumo é possível consultar os códigos, mas não calcular o preço total. O formato adequado depende da informação que o programa precisa usar. Para exibir os subtotais, a tela precisaria também de preços e quantidades.'
        }
      ],
      exercise: 'O pedido precisa identificar o cliente 101 e o produto "P-198". Use o aviso do compilador para descobrir o campo obrigatório que falta. Complete o objeto sem alterar a definição de `Pedido` e imprima os dois códigos.',
      starter: `type Id = number | string;
type Pedido = { idCustomer: Id; idProduct: Id };

const pedido: Pedido = { idCustomer: 101 };
console.log(pedido.idCustomer, pedido.idProduct);`,
      solution: `type Id = number | string;
type Pedido = { idCustomer: Id; idProduct: Id };

const pedido: Pedido = { idCustomer: 101, idProduct: "P-198" };
console.log(pedido.idCustomer, pedido.idProduct); // 101 P-198`,
      quiz: {
        question: 'Em `type Item = { produto: Produto; quantidade: number }`, o que representa `Produto`?',
        options: ['O tipo esperado para o conteúdo da propriedade produto.', 'O valor que a loja cobra por unidade.', 'Uma função que cria o produto quando o código é executado.'],
        correct: 0,
        why: 'A propriedade `produto` deve receber um valor compatível com o alias `Produto`. A declaração descreve a estrutura, e cabe ao programa fornecer os dados.'
      },
      links: [
        { title: 'Manual do TypeScript · Tipos de objeto', url: everyday + '#object-types' },
        { title: 'Manual do TypeScript · Propriedades de objetos', url: objects + '#property-modifiers' },
        aliasLink
      ],
      fact: 'Um alias pode usar outro alias. A lista de produtos e o cadastro do cliente podem compartilhar a mesma definição de identificador.'
    },
    {
      title: 'Como evitar a troca de códigos entre cadastros',
      minutes: 10,
      intro: 'O pedido de Beto saiu com o código do produto no campo reservado ao cliente. A loja já usa os nomes CustomerId e ProductId. Por que o TypeScript deixou essa troca passar?',
      sections: [
        {
          heading: 'Dois apelidos podem representar o mesmo tipo',
          body: 'A palavra `type` dá um nome a um tipo existente. Se `CustomerId` e `ProductId` representam a mesma união, o TypeScript considera os valores compatíveis. Veja o que acontece quando a consulta de cliente recebe o código do produto.',
          code: `type Id = number | string;
type CustomerId = Id;
type ProductId = Id;

function consultarCliente(codigo: CustomerId): string {
  return "Cliente " + codigo;
}

const produto: ProductId = 198;
console.log(consultarCliente(produto)); // Cliente 198`,
          explain: 'A chamada é aceita porque 198 cabe nas duas definições. Os nomes ajudam quem lê o código a entender a intenção. Para o compilador identificar a troca, os formatos precisam expressar uma diferença.'
        },
        {
          heading: 'Inclua uma informação que diferencie os códigos',
          body: 'O TypeScript compara as propriedades dos objetos para avaliar a compatibilidade. Esse comportamento se chama tipagem estrutural. Inclua um campo `origem` com um valor literal diferente em cada tipo. Assim os próprios dados dizem de qual cadastro vieram.',
          code: `type Id = number | string;
type CustomerId = { origem: "cliente"; valor: Id };
type ProductId = { origem: "produto"; valor: Id };

const idCustomer: CustomerId = { origem: "cliente", valor: 101 };
const idProduct: ProductId = { origem: "produto", valor: 198 };

function consultarCliente(codigo: CustomerId): string {
  return "Cliente " + codigo.valor;
}

console.log(consultarCliente(idCustomer)); // Cliente 101
// console.log(consultarCliente(idProduct));`,
          explain: 'Retire o comentário da última linha. O compilador mostra que `"produto"` é incompatível com `"cliente"`. Se ambas as declarações usassem `origem: string`, o campo perderia essa capacidade de distinguir os formatos.'
        },
        {
          heading: 'Escolha quando vale a pena distinguir os tipos',
          body: 'Uma etiqueta genérica pode aceitar qualquer código. Para uma função que registra um pedido, a posição de cada identificador é importante. Use os dois formatos em parâmetros separados e teste a inversão.',
          code: `type Id = number | string;
type CustomerId = { origem: "cliente"; valor: Id };
type ProductId = { origem: "produto"; valor: Id };

function registrar(cliente: CustomerId, produto: ProductId): string {
  return "Cliente " + cliente.valor + " comprou " + produto.valor;
}

const cliente: CustomerId = { origem: "cliente", valor: "C-101" };
const produto: ProductId = { origem: "produto", valor: "P-198" };

console.log(registrar(cliente, produto));
// Cliente C-101 comprou P-198
// registrar(produto, cliente);`,
          explain: 'As propriedades `origem` e `valor` fazem parte dos objetos em JavaScript, mesmo depois que as anotações desaparecem. Essa modelagem evita a troca acidental entre objetos já tipados. Para dados externos, ainda é preciso verificar a origem, o formato e a existência dos códigos.'
        }
      ],
      exercise: 'A chamada de `vincular` está com os argumentos invertidos. Ative a verificação e corrija a ordem sem alterar os objetos, usar `any` ou forçar tipos com `as`. O resultado esperado é "101 → 198".',
      starter: `type Id = number | string;
type CustomerId = { origem: "cliente"; valor: Id };
type ProductId = { origem: "produto"; valor: Id };

function vincular(cliente: CustomerId, produto: ProductId): string {
  return cliente.valor + " → " + produto.valor;
}

const idCustomer: CustomerId = { origem: "cliente", valor: 101 };
const idProduct: ProductId = { origem: "produto", valor: 198 };
console.log(vincular(idProduct, idCustomer));`,
      solution: `type Id = number | string;
type CustomerId = { origem: "cliente"; valor: Id };
type ProductId = { origem: "produto"; valor: Id };

function vincular(cliente: CustomerId, produto: ProductId): string {
  return cliente.valor + " → " + produto.valor;
}

const idCustomer: CustomerId = { origem: "cliente", valor: 101 };
const idProduct: ProductId = { origem: "produto", valor: 198 };
console.log(vincular(idCustomer, idProduct)); // 101 → 198`,
      quiz: {
        question: 'Como fazer o compilador rejeitar a troca entre códigos de clientes e produtos que aceitam números e textos?',
        options: ['Criar dois aliases diferentes para a mesma união.', 'Exigir um valor literal de origem diferente em cada formato.', 'Dar nomes mais longos às variáveis.'],
        correct: 1,
        why: 'Com `origem: "cliente"` e `origem: "produto"`, as estruturas são incompatíveis. Mudar apenas o nome do alias ou da variável mantém os mesmos valores permitidos.'
      },
      links: [
        compatibility,
        { title: 'Manual do TypeScript · Tipos literais', url: everyday + '#literal-types' },
        { title: 'Manual do TypeScript · Uniões discriminadas', url: handbook + '2/narrowing.html#discriminated-unions' }
      ],
      fact: 'Ao comparar dois objetos, o TypeScript considera os tipos das propriedades. O nome de um alias sozinho não distingue um cliente de um produto.'
    }
  ]
}
