# Infinito - trabalho de programação web

Esse é o meu trabalho da faculdade. É um site de um curso de programação web chamado Infinito. Escrevi aqui como o projeto funciona para eu não esquecer e conseguir explicar para o professor.

## O que é o projeto

O site mostra o curso (os módulos de HTML, CSS, JavaScript e o projeto final), explica como as aulas funcionam e tem um formulário de contato. Também tem uma tela de login e uma de cadastro.

Foi feito só com HTML, CSS e JavaScript puro. Não usei framework nem biblioteca nenhuma, e não tem servidor nem banco de dados. Tudo roda no navegador. O login e o cadastro são só de mentira, só mostram um aviso e mudam de página.

A única coisa que vem de fora são as fontes (Figtree e Unbounded), que o site puxa do Google Fonts. Sem internet o site funciona, mas com a fonte padrão do navegador.

## Pastas e arquivos

```
projeto-pw/
  README.md
  src/
    imagens/
      logotipo.svg
    estilos/
      geral.css
    scripts/
      menu.js
      modo-noturno.js
    paginas/
      inicio/
        tela-inicio.html
        inicio.css
        inicio.js
      login/
        tela-login.html
        login.css
        login.js
      cadastro/
        tela-cadastro.html
        cadastro.css
        cadastro.js
```

Para que serve cada pasta:

- imagens: só tem o logotipo.
- estilos: o CSS que serve para as três telas.
- scripts: o JavaScript que serve para as três telas.
- paginas: uma pasta para cada tela, com o HTML, o CSS e o JS só daquela tela.

Para que serve cada arquivo:

- logotipo.svg: o logo do site.
- geral.css: as cores dos dois modos, o fundo, o menu, os botões, os campos de formulário, o rodapé e o jeito do site no celular.
- menu.js: abre e fecha o menu do celular.
- modo-noturno.js: troca entre modo claro e modo escuro.
- tela-inicio.html: a tela principal do site.
- inicio.css: o visual só da tela inicial (apresentação, módulos, contato).
- inicio.js: o formulário de contato.
- tela-login.html: a tela de login.
- login.css: o visual do login (o painel do lado e o formulário).
- login.js: o que acontece quando clica em Entrar.
- tela-cadastro.html: a tela de cadastro.
- cadastro.css: só o que é diferente do login (as etapas e a senha com a confirmação lado a lado).
- cadastro.js: o que acontece quando clica em Criar conta.

Não tem um arquivo chamado index.html. A página principal é a tela-inicio.html.

## Como os arquivos se ligam

### CSS (a tag link)

Cada página puxa dois CSS lá no head, com `<link rel="stylesheet">`:

- o `../../estilos/geral.css`, que é igual para todas;
- o css da própria tela (`inicio.css`, `login.css` ou `cadastro.css`).

O geral vem primeiro porque tem a base e as cores. O do cadastro ainda tem um `@import` no começo que puxa o `login.css`, porque as duas telas têm o mesmo layout e assim eu não precisei copiar o código.

### JavaScript (a tag script)

Cada página chama três scripts com `<script src="..." defer>`:

- `../../scripts/menu.js`
- `../../scripts/modo-noturno.js`
- o js da própria tela (`inicio.js`, `login.js` ou `cadastro.js`)

O `defer` serve para o script só rodar depois que o HTML carregou, senão ele não acha os elementos da página.

### O logo

O logo entra com `<img src="../../imagens/logotipo.svg">` dentro do link do nome do site, no cabeçalho de todas as telas.

### Links para mudar de tela

Os links normais (`<a href="...">`) levam de uma tela para outra:

- o menu do topo tem Início, Contato, Entrar e Criar conta nas três telas;
- na tela inicial tem os botões Criar conta e Já tenho conta;
- no login tem o link para criar conta, e no cadastro tem o link para entrar.

O link do Contato vai para `#contato`, que é o id da seção de contato da tela inicial. Como o html tem `scroll-behavior: smooth`, a página desce devagar até lá.

### Mudar de tela pelo JavaScript

Quando dá tudo certo, o JS manda a pessoa para outra tela com `window.location.href`:

- login certo: vai para a tela inicial;
- cadastro certo: vai para o login.

O caminho é assim: tela inicial, depois cadastro, depois login, depois volta para a tela inicial.

## Como funciona cada parte

### Cabeçalho (igual nas três telas)

Tem o logo com o nome Infinito do lado esquerdo e os links do menu do lado direito. No celular o menu vira um botão de três risquinhos (o hambúrguer). Tem também um botão redondo no canto de baixo da tela para trocar o modo claro e escuro.

### Tela inicial

- Apresentação: título, dois botões e um exemplo de código HTML com o resultado.
- Módulos: uma lista com os quatro módulos do curso, cada um num cartão.
- Como as aulas funcionam: quatro itens lado a lado.
- Contato: um texto e o formulário (nome, e-mail e mensagem).
- Rodapé com o ano e o nome.

### Login

A tela tem duas colunas: um painel com um texto de boas-vindas e o formulário com e-mail, senha, "manter conectado" e o botão Entrar.

### Cadastro

Também duas colunas: o painel com as etapas do curso e o formulário com nome, e-mail, senha, confirmar senha, aceitar os termos e o botão Criar conta.

### Funções do JavaScript

menu.js (não tem função com nome):

- guarda o botão do menu em `btnMenu` e a lista de links em `menu`;
- a cada clique usa `classList.toggle('ativo')` para ligar ou desligar a classe `ativo` da lista. No CSS do celular, a lista só aparece se tiver essa classe;
- também troca o `aria-expanded` do botão entre true e false.

modo-noturno.js:

- `mudarTema()`: coloca ou tira a classe `modo-noturno` do body com `classList.toggle`, guarda a escolha e chama `trocarIcones()`;
- `trocarIcones()`: mostra o sol quando está no modo escuro e a lua quando está no claro. Faz isso trocando as classes `ativo` e `desativado` dos dois ícones;
- `carregarTema()`: quando a página abre, vê qual modo ficou guardado e aplica;
- o botão (`btnTema`) chama a `mudarTema()` quando é clicado.

Essa parte do tema é o único lugar onde uso `localStorage`. Guardo só a palavra "claro" ou "noturno" para o tema não voltar ao normal quando troco de tela. O login e o cadastro não usam.

login.js:

- `fazerLogin(evento)`: roda quando o formulário `formLogin` é enviado;
- o `evento.preventDefault()` não deixa a página recarregar;
- pega o que foi digitado em `campoEmail` e `campoSenha` com `.value`;
- se um dos dois estiver vazio, mostra um alert pedindo para preencher;
- se estiver tudo preenchido, mostra "Login efetuado!" e vai para a tela inicial.

cadastro.js:

- `listaUsuarios` é um array vazio que fica na memória;
- `cadastrar(evento)`: roda quando o formulário `formCadastro` é enviado;
- pega o nome, o e-mail, a senha e a confirmação da senha;
- se tiver algum campo vazio, mostra um alert;
- se a senha for diferente da confirmação, mostra um alert dizendo que não são iguais;
- se estiver tudo certo, coloca o usuário no array com `push`, mostra "Cadastro realizado!" e vai para o login.

Uma coisa que eu percebi: como o array só existe na memória daquela página, quando muda para o login ele some. Por isso o login não confere se o usuário existe, só confere se os campos foram preenchidos.

inicio.js:

- `enviarMensagem(evento)`: roda quando o formulário de contato (`formContato`) é enviado;
- se nome, e-mail ou mensagem estiver vazio, mostra um alert;
- se estiver tudo preenchido, mostra "Mensagem enviada com sucesso!" e limpa o formulário com `reset()`.

Os campos do HTML também têm `required` (e a senha do cadastro tem `minlength="8"`). Por isso o próprio navegador já avisa quando falta preencher, antes do meu JS rodar. Deixei os `if/else` no JS mesmo assim.

### Modo claro e escuro com variáveis no CSS

No começo do `geral.css` tem um bloco `:root` com as cores do modo claro guardadas em variáveis, que começam com dois traços. Por exemplo:

- `--cor-fundo`: fundo da página (e dos campos);
- `--cor-cartao`: fundo dos cartões, painéis e formulários;
- `--cor-texto`: cor do texto;
- `--cor-borda`: cor das bordas.

Tem outras para os botões (`--cor-botao`, `--cor-texto-botao`, `--cor-borda-botao`, `--cor-hover-botao`), para os links (`--cor-destaque`, `--cor-hover-link`), para as bolinhas numeradas (`--cor-bolinha`, `--cor-texto-bolinha`) e para o código de exemplo (`--cor-tag`, `--cor-atributo`, `--cor-valor`).

Logo abaixo tem o bloco `body.modo-noturno`, que escreve de novo só essas mesmas variáveis com as cores escuras. Ele só vale quando o body tem a classe `modo-noturno`.

No resto do CSS eu só uso `var(--nome)`, por exemplo `color: var(--cor-texto)`. Então eu não precisei repetir nenhuma regra de layout. Quando o JS troca a classe do body, o navegador troca as cores sozinho. O tamanho, o espaço e as fontes não mudam entre os dois modos.

As cores principais são:

- modo claro: fundo `#f8f9fa`, cartão `#ffffff`, texto `#212529`, borda `#dee2e6`;
- modo escuro: fundo `#121417`, cartão `#1e2227`, texto `#e4e6eb`, borda `#2f353d`.

### Botões

Os botões são brancos e simples: fundo `#ffffff`, texto `#212529` e borda `1px solid #ced4da`. Quando passa o mouse em cima, o fundo escurece um pouco para `#e9ecef`. No modo escuro eles ficam com fundo `#1e2227` e texto claro, para não cegar. Isso vale para os botões do formulário, para os botões da tela inicial, para o Criar conta do menu e para o botão redondo do tema.

### Rolagem suave

No `geral.css` o `html` tem `scroll-behavior: smooth`. É isso que faz o link do Contato descer devagar em vez de pular.

### Layout

Usei bastante `display: flex`. Com `flex-wrap: wrap`, as colunas viram uma embaixo da outra quando a tela é pequena. Em telas de até 700px, o menu vira o botão hambúrguer.

## O logo (SVG)

A ideia do logo veio do nome do site: Infinito. Então desenhei o símbolo do infinito (um 8 deitado). Também achei que combina com o curso, porque os módulos vão um depois do outro e cada um usa o que aprendeu no anterior, como se o aprendizado não tivesse fim.

Fiz o desenho direto no código, num arquivo `.svg`, sem baixar nada de banco de imagem. É uma linha só, grossa e com as pontas arredondadas, em verde (`#3a9d87`), parecido com o verde que uso nos destaques do site.

O código é basicamente isto:

- a tag `<svg>` com um `viewBox` de 100 por 64, que é o tamanho da área de desenho;
- um `<path>` com as curvas do infinito, sem preenchimento (`fill="none"`) e só com o contorno (`stroke`).

Escolhi SVG para o logo não ficar com aquele quadrado branco em volta. Não tem nenhum retângulo de fundo no arquivo, só a linha do desenho, e o que não foi desenhado fica transparente. Assim aparece a cor do fundo do site atrás dele, seja claro ou escuro.

O SVG está numa pasta de imagens e entra no HTML com a tag `<img>`. Quando o SVG entra assim ele não pega as cores do CSS, então o verde é o mesmo nos dois modos. Escolhi um verde de tom médio, que aparece bem tanto no fundo claro quanto no escuro. Calculei o contraste: no claro é uns 3 para 1, que é o mínimo para um logo, e no escuro passa de 5 para 1. No claro fica um pouco mais fraco, mas dá para ver.

Os ícones de lua e sol do botão de tema são outros SVG, mas esses estão escritos direto dentro do HTML e usam `currentColor`, por isso acompanham a cor do texto.

## Como abrir

Não precisa instalar nada. É só:

- baixar a pasta do projeto inteira, sem mudar as pastas de lugar (os caminhos dos arquivos dependem disso);
- abrir o arquivo `src/paginas/inicio/tela-inicio.html` no navegador (dois cliques ou arrastando para uma janela do Chrome, Edge ou Firefox).

Para testar:

- clicar no botão redondo para trocar o modo claro e escuro;
- clicar em Contato no menu para ver a rolagem suave;
- ir em Criar conta, preencher tudo e ver o aviso e a ida para o login;
- no login, preencher e-mail e senha e ver o aviso e a volta para a tela inicial;
- diminuir a janela (menos de 700px) para ver o menu hambúrguer.
