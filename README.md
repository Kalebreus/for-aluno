# For Aluno

Trilha gratuita de TypeScript em português, com 36 aulas em nove módulos. A Yumi acompanha os estudos em pixel art, comenta exemplos e reage aos exercícios.

**[Abrir o For Aluno](https://kalebreus.github.io/for-aluno/)** · [Primeira aula](https://kalebreus.github.io/for-aluno/#aula/1) · [Biblioteca](https://kalebreus.github.io/for-aluno/#biblioteca)

## Como estudar

1. Comece por **Entendendo o TypeScript** ou escolha um módulo na trilha.
2. Explore o código, escreva uma solução e teste os exemplos compatíveis no TypeScript Playground.
3. Responda à pergunta de revisão e marque a aula como concluída.
4. Ao chegar ao projeto final, construa um catálogo de livros com validação, busca e testes.

Toque na Yumi para descobrir uma curiosidade. O balão permite ouvir a fala, consultar o horário e pausar as animações. A voz depende dos recursos disponíveis no navegador.

## Privacidade

Progresso, favoritos, avaliações, comentários e rascunhos são armazenados no navegador por endereço do site. Eles não são enviados ao repositório nem sincronizados entre dispositivos. Ao escolher testar no Playground, o código é aberto em uma página externa do TypeScript.

## Desenvolvimento

O projeto usa HTML, CSS e módulos JavaScript. Basta servir a pasta do repositório por HTTP, sem compilação ou instalação de dependências. Com Python 3, execute na raiz do projeto

```sh
python3 -m http.server 3000 --bind 127.0.0.1
```

Abra [a página local](http://127.0.0.1:3000/).

- `content/` contém o material das aulas e as recomendações de estudo.
- `app.js` gerencia a navegação, os exercícios e o progresso.
- `yumi.js` e `stage.js` controlam as falas e os movimentos da personagem.
- `assets/` reúne as ilustrações, fontes, bibliotecas e licenças de terceiros.

A cada envio para a branch `main`, o GitHub Actions publica os arquivos estáticos no GitHub Pages. O fluxo está em `.github/workflows/pages.yml`.
