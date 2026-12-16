# For Aluno

Trilha gratuita de TypeScript em português, com 60 aulas em 15 módulos. A dupla de mentoras Yumi acompanha os estudos em pixel art, comenta exemplos e reage aos exercícios.

**[Abrir o For Aluno](https://kalebreus.github.io/for-aluno/)** · [Primeira aula](https://kalebreus.github.io/for-aluno/#aula/1) · [Biblioteca](https://kalebreus.github.io/for-aluno/#biblioteca)

## Como estudar

1. Comece por **Entendendo o TypeScript** ou escolha um módulo na trilha.
2. Explore o código, escreva uma solução e teste os exemplos compatíveis no TypeScript Playground.
3. Responda à pergunta de revisão. Use **Concluir e avançar** para registrar o progresso e seguir para a próxima aula.
4. Construa um catálogo de livros, experimente a programação no navegador e escreva testes automatizados. No projeto integrador, monte um plano de estudos.

A sequência inicial inclui [Instalação e primeiros passos de uso](https://kalebreus.github.io/for-aluno/#modulo/2), [Entenda os tipos no TypeScript, parte 1](https://kalebreus.github.io/for-aluno/#modulo/3) e [parte 2](https://kalebreus.github.io/for-aluno/#modulo/4). No módulo 5, [Tipagem explícita e inferência de tipo](https://kalebreus.github.io/for-aluno/#modulo/5), compare declarações e verifique os resultados no Playground.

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
- `assets/` reúne as ilustrações, fontes, bibliotecas e licenças de terceiros.

A cada envio para a branch `main`, o GitHub Actions publica os arquivos estáticos no GitHub Pages. O fluxo está em `.github/workflows/pages.yml`.
