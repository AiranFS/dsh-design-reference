<h1 align="center">dsh-design-reference</h1>

<p align="center"><strong>Compare estilos na mesma interface do DeepSeek Harness.</strong></p>

<p align="center">
  <a href="https://github.com/AiranFS/dsh-design-reference/releases/latest"><img alt="GitHub release" src="https://img.shields.io/github/v/release/AiranFS/dsh-design-reference?style=flat-square&amp;color=5454E8"></a>
  <a href="https://www.npmjs.com/package/dsh-design-reference"><img alt="npm version" src="https://img.shields.io/npm/v/dsh-design-reference?style=flat-square&amp;logo=npm&amp;logoColor=white&amp;color=CB3837"></a>
  <a href="https://github.com/AiranFS/dsh-design-reference/stargazers"><img alt="GitHub stars" src="https://img.shields.io/github/stars/AiranFS/dsh-design-reference?style=flat-square&amp;logo=github&amp;color=DF8024"></a>
  <a href="https://github.com/AiranFS/dsh-design-reference/blob/main/LICENSE"><img alt="MIT" src="https://img.shields.io/badge/license-MIT-008574?style=flat-square"></a>
  <a href="https://github.com/AiranFS/dsh-design-reference/blob/main/package.json"><img alt="Node.js 24+" src="https://img.shields.io/badge/Node.js-24%2B-357940?style=flat-square&amp;logo=nodedotjs&amp;logoColor=white"></a>
</p>

<p align="center">
  <strong>Português (Brasil)</strong> · <a href="../README.md">简体中文</a> · <a href="README.en.md">English</a>　|　<a href="#início-rápido">Início rápido</a> · <a href="#prévia-da-galeria">Prévia</a> · <a href="https://github.com/AiranFS/dsh-design-reference/issues">Relatar problema</a>
</p>

<p align="center">
  <img src="cover.png" alt="DSH Design Reference — Color, Type, Space" width="100%">
</p>

<details>
<summary>🌐 Languages · 12</summary>

<a href="../README.md">简体中文</a> · <a href="README.en.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.de.md">Deutsch</a> · <a href="README.fr.md">Français</a> · <a href="README.es.md">Español</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.ru.md">Русский</a> · <a href="README.it.md">Italiano</a> · <a href="README.id.md">Bahasa Indonesia</a>

</details>

## Visão geral do projeto

O DSH Design Reference reúne 134 referências de design para consulta offline no **[DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (DSH)**. A interface está disponível em 12 idiomas. Compare cores, tipografia e espaçamentos no mesmo layout e copie os valores e o link da fonte em JSON.

## Início rápido

### Instalar com um agente

Envie esta frase a um agente com acesso ao seu computador.

~~~text
Install and verify the latest stable release of AiranFS/dsh-design-reference in my active DSH profile using https://raw.githubusercontent.com/AiranFS/dsh-design-reference/main/docs/agent-install.md without restarting DSH.
~~~

### Instalação manual

Use o Node.js 24 e um perfil do DSH Web ou Desktop com ferramentas, habilidades e servidor web habilitados.

**[npm](https://www.npmjs.com/package/dsh-design-reference)**

~~~sh
dsh plugin --profile desktop add dsh-design-reference
~~~

**GitHub Releases · .tgz**

1. Baixe o arquivo `.tgz` da [versão mais recente](https://github.com/AiranFS/dsh-design-reference/releases/latest) e renomeie-o para `dsh-design-reference.tgz`.
2. Abra um terminal na pasta de downloads. Se usar outro perfil, substitua `desktop` pelo nome dele no comando abaixo.

~~~sh
dsh plugin --profile desktop add ./dsh-design-reference.tgz
~~~

Se o perfil exigir ativação manual, habilite o plugin em **Plugins** e atualize a interface do DSH. Abra **Referências de design** na barra lateral. A posição depende da versão instalada.

## Prévia da galeria

![Galeria com resultados de busca, paleta de cores e exemplo de layout](gallery.png)

Compare os estilos de [Linear](linear.png) e [Airbnb](airbnb.png) ou veja o [efeito de vidro fosco](glass.png).

- Busque **Linear** ou `#5e6ad2` e selecione um cartão para aplicar o estilo à galeria inteira. Expanda os gráficos, o formulário e a lista para comparar as referências com os mesmos dados.
- Use o tema do DSH ou escolha o modo claro ou escuro. O fundo é translúcido por padrão. Você também pode escolher o modo automático, o vidro fosco ou o fundo sólido. Use a barra lateral para mudar de página.
- Copie os valores em JSON. Para consultar uma seção do `DESIGN.md` original, verifique o cache e baixe o documento do GitHub só se precisar. Salvar uma referência para o projeto é opcional e só altera a ordem dos resultados da busca.

## Configurações e leitura rápida

Em **Configurações → Referências de design**, escolha **Barra lateral**, **Barra de mensagens** ou **Ambas**. O leitor da barra de mensagens preserva o rascunho atual. Alterne as referências com a roda do mouse, arrastando, pelo controle deslizante ou pelas setas para cima/baixo, e filtre entre claras e escuras. A [visualização da barra de mensagens](composer.png) mostra esse fluxo.

Use `/design Linear` para a primeira página, `/design linear.app --sections` para o índice e `/design linear.app #colors` para a seção de cores. `--offline` restringe a leitura ao cache. Caso contrário, uma ausência no cache busca a fonte fixada. Siga o comando retornado para os próximos 3.000 caracteres.

## Verificação local

Use o Node.js 24 e a versão do pnpm indicada no campo `packageManager` do [package.json](../package.json). Os testes de navegador exigem o Chrome. Na raiz do repositório, execute os comandos a seguir.

~~~sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm run check
pnpm run test:browser
pnpm run preview
~~~

Abra o endereço local exibido no terminal. Selecione dois cartões, um de cada vez, e confira se o estilo muda em toda a galeria. Encerre a prévia com **Ctrl+C** e gere o pacote local.

~~~sh
npm pack
~~~

## Estrutura de diretórios

| Diretório | Conteúdo |
| --- | --- |
| [src/client/](../src/client/) | Galeria, navegação e exemplos |
| [src/core/](../src/core/) | Indexação, busca e cache |
| [src/host/](../src/host/) | Ferramentas e integração com o DSH Web |
| [src/locales/](../src/locales/) · [skills/](../skills/) | Traduções e instruções para o agente |
| [data/](../data/) | Índice local e metadados das fontes |
| [scripts/](../scripts/) · [tests/](../tests/) | Prévia, verificação do pacote e testes |

## Projeto de origem e modificações

O índice incluído no plugin se baseia no commit [`f263c872e7ca1d41581cfee762df0017ce9018cc`](https://github.com/VoltAgent/awesome-design-md/tree/f263c872e7ca1d41581cfee762df0017ce9018cc) de [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md). O projeto extrai os valores de design, a localização das seções e os créditos. Também acrescenta busca local, exemplos interativos e integração com o DSH. Os documentos completos ficam no repositório de origem.

O código do plugin usa a [licença MIT](../LICENSE). Os [avisos de terceiros](../THIRD-PARTY.txt) preservam a licença MIT e os créditos da VoltAgent. Consulte cada fonte para verificar os termos adicionais. Os nomes de produtos e as marcas pertencem aos respectivos titulares.
