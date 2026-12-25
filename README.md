# For Aluno

Trilha gratuita de TypeScript em português, com 84 aulas em 21 módulos. A dupla de mentoras Yumi acompanha os estudos em pixel art, comenta exemplos e reage aos exercícios.

**[Abrir o For Aluno](https://kalebreus.github.io/for-aluno/)** · [Primeira aula](https://kalebreus.github.io/for-aluno/#aula/1) · [Biblioteca](https://kalebreus.github.io/for-aluno/#biblioteca)

## Como estudar

1. Comece por **Entendendo o TypeScript** ou escolha um módulo na trilha.
2. Explore o código, escreva uma solução e teste os exemplos compatíveis no TypeScript Playground.
3. Responda à pergunta de revisão. Use **Concluir e avançar** para registrar o progresso e seguir para a próxima aula.
4. Construa um catálogo de livros, experimente a programação no navegador e escreva testes automatizados. No projeto integrador, monte um plano de estudos.

A sequência inicial inclui [Instalação e primeiros passos de uso](https://kalebreus.github.io/for-aluno/#modulo/2), [Entenda os tipos no TypeScript, parte 1](https://kalebreus.github.io/for-aluno/#modulo/3) e [parte 2](https://kalebreus.github.io/for-aluno/#modulo/4). No módulo 5, [Tipagem explícita e inferência de tipo](https://kalebreus.github.io/for-aluno/#modulo/5), compare declarações e verifique os resultados no Playground.

O [módulo 7 sobre tuplas](https://kalebreus.github.io/for-aluno/#modulo/7) permite trocar elementos de lugar, remover o último item e comparar o resultado com o de um array. As quatro aulas incluem [exemplos oficiais no Playground](https://www.typescriptlang.org/pt/play#example/tuples) e exercícios sobre posições, elementos opcionais, quantidade variável e leitura com `readonly`.

No [módulo 8 sobre `any`](https://kalebreus.github.io/for-aluno/#modulo/8), experimente imprimir um [crachá](https://kalebreus.github.io/for-aluno/#aula/29) com um nome, um número ou um valor ausente. Compare `any` e `unknown` com e sem uma verificação de tipo. Depois, corrija um placar de pontos e valide os dados recebidos de uma biblioteca antiga.

No [módulo 9, Tipagem em funções](https://kalebreus.github.io/for-aluno/#modulo/9), [monte uma chamada](https://kalebreus.github.io/for-aluno/#aula/33) para gerar um recado da Yumi. Troque os argumentos e observe como as aspas mudam o tipo de `false`. Depois, explore retornos, callbacks e sobrecargas para escrever mensagens para uma pessoa ou uma turma.

No [módulo 10 sobre tipos de união](https://kalebreus.github.io/for-aluno/#modulo/10), experimente [os controles do temporizador](https://kalebreus.github.io/for-aluno/#aula/37) para descobrir qual união representa as opções do menu. Depois, organize uma lista de sessões e valide a duração recebida por link.

No [módulo 11 sobre type aliases](https://kalebreus.github.io/for-aluno/#modulo/11), [compare os códigos de cliente e produto](https://kalebreus.github.io/for-aluno/#aula/41) antes e depois de uma atribuição. Aprenda a reutilizar o tipo em funções e pedidos e a distinguir identificadores pela origem.

## Verificação de tipos

Nos módulos [6](https://kalebreus.github.io/for-aluno/#modulo/6) a [11](https://kalebreus.github.io/for-aluno/#modulo/11), vá até **Agora é sua vez** e escolha **Ativar verificação**. Cada exercício começa com um erro de propósito. Selecione uma mensagem para localizar o trecho e edite o código. Use o Playground para executar a solução e conferir a lógica.

A análise usa TypeScript 5.9.3 em um Web Worker local. O verificador usa um arquivo virtual com modo estrito, `noUncheckedIndexedAccess` e as bibliotecas de ES2022 e do navegador. O arquivo de análise é baixado sob demanda. O código digitado permanece no navegador durante a análise. O verificador não executa o código, não lê o sistema de arquivos e não resolve pacotes externos.

## As duas Yumis

A Yumi Coelha e a Yumi Clássica se revezam a cada 30 minutos a partir do primeiro acesso. Toque no retrato da próxima mentora para antecipar a troca e iniciar um novo turno. O menu **Animações** mostra a contagem regressiva e permite escolher ações.

Na Biblioteca, selecione Sites, Livros ou YouTube para ver a mentora navegar no computador, virar as páginas de um livro ou assistir a um vídeo. As duas também podem sentar, acenar, exibir um sabre de luz e lançar estrelas.

Toque na Yumi para descobrir uma curiosidade. O balão permite ouvir a fala, consultar o horário e pausar as animações. A voz depende dos recursos disponíveis no navegador.

## Privacidade

Progresso, favoritos, avaliações, comentários, horário do revezamento e rascunhos são armazenados no navegador por endereço do site. Eles não são enviados ao repositório nem sincronizados entre dispositivos. Ao escolher testar no Playground, o código é aberto em uma página externa do TypeScript.

## Desenvolvimento

O projeto usa HTML, CSS e módulos JavaScript. Basta servir a pasta do repositório por HTTP, sem compilação ou instalação de dependências. Com Python 3, execute na raiz do projeto

```sh
python3 -m http.server 3000 --bind 127.0.0.1
```

Abra [a página local](http://127.0.0.1:3000/).

- `content/` contém o material das aulas e as recomendações de estudo.
- `app.js` gerencia a navegação, os exercícios e o progresso.
- `yumi.js`, `stage.js`, `motions.js` e `rotation.js` controlam as falas, o revezamento e os movimentos das mentoras.
- `checker.js` e `type-worker.js` conectam os exercícios ao compilador. Para recriar o conteúdo pré-compilado de `assets/typescript/`, execute `npm install --no-save --package-lock=false typescript@5.9.3 esbuild@0.25.12` e depois `node scripts/prepare-checker.cjs`.
- `assets/` reúne as ilustrações, fontes, bibliotecas e licenças de terceiros.

A cada envio para a branch `main`, o GitHub Actions publica os arquivos estáticos no GitHub Pages. O fluxo está em `.github/workflows/pages.yml`.
