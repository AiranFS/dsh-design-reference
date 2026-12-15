[简体中文](../README.md) · [English](README.en.md)

# DSH Design Reference — Referências de design

Explore 134 referências de design offline no **DeepSeek Harness (DSH)**. Compare paletas, tipografia e espaçamentos e copie os valores e o link da fonte em JSON para usar em um site, aplicativo ou apresentação.

![Galeria com resultados de busca, paleta de cores e exemplo de layout](gallery.png)

## Início rápido

Use o Node.js 24 e um perfil do DSH Web ou Desktop com ferramentas, habilidades e servidor web habilitados. Nos comandos, substitua `desktop` pelo nome do seu perfil.

### Instalar uma versão publicada

Baixe o arquivo `.tgz` da [versão mais recente](https://github.com/AiranFS/dsh-design-reference/releases/latest). Na pasta de downloads, execute o comando com o nome exato do arquivo baixado. O exemplo usa a versão 0.2.0.

~~~sh
dsh plugin --profile desktop add ./dsh-design-reference-0.2.0.tgz
~~~

Se o perfil exigir ativação manual, habilite a extensão em **Plugins** e atualize a interface do DSH.

### Explorar a versão em desenvolvimento (0.3.0)

1. Na barra lateral do DSH, selecione **Referências de design** acima de **Espaço de trabalho**. Essa opção da navegação nativa abre uma página própria na área principal (`main`).
2. Busque **Linear** ou `#5e6ad2` e selecione um cartão. A galeria inteira adota o estilo da referência. Você também pode acompanhar o tema do DSH ou escolher o modo claro ou escuro. O chat, a barra lateral e o tema global permanecem como estão.
3. Comece pelo exemplo compacto. Expanda os gráficos, o formulário e a lista para testar o estilo com dados fictícios. No modo papel de parede, o efeito de vidro fosco semitransparente só aparece quando o DSH já fornece uma imagem de fundo. Você pode voltar ao fundo sólido a qualquer momento.
4. Copie os valores em JSON ou abra uma seção do `DESIGN.md` original. Consulte o cache antes de baixar o documento do GitHub. Para dar prioridade à referência nas buscas, informe o caminho absoluto da pasta do projeto e clique em **Definir referência do projeto**. A preferência só altera a ordem dos resultados.

## Verificar e instalar a versão 0.3.0 a partir do código-fonte

Use **Node.js 24**, **pnpm 11.28.5** e **Chrome**. Na raiz do repositório, instale as dependências, execute os testes e inicie a prévia local.

~~~sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm run check
pnpm run test:browser
pnpm run preview
~~~

Abra o endereço local exibido no terminal. Selecione duas referências em sequência e confira se o estilo muda em toda a galeria. Encerre a prévia com **Ctrl+C** e execute os comandos abaixo para gerar e instalar o pacote local.

~~~sh
npm pack
dsh plugin --profile desktop add ./dsh-design-reference-0.3.0.tgz
~~~

## Estrutura do repositório

| Diretório | Conteúdo |
| --- | --- |
| [src/client/](../src/client/) | Galeria, navegação e exemplos |
| [src/core/](../src/core/) | Indexação, busca e cache |
| [src/host/](../src/host/) | Ferramentas e integração com o DSH Web |
| [src/locales/](../src/locales/) · [skills/](../skills/) | Traduções e instruções para o agente |
| [data/](../data/) | Índice local e metadados das fontes |
| [scripts/](../scripts/) · [tests/](../tests/) | Prévia, verificação do pacote e testes |

## Origem, modificações e licenças

O índice usa o commit [`f263c872e7ca1d41581cfee762df0017ce9018cc`](https://github.com/VoltAgent/awesome-design-md/tree/f263c872e7ca1d41581cfee762df0017ce9018cc) de [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md). Este projeto extrai valores de design, localizações das seções e créditos. Também acrescenta busca local, exemplos interativos e integração com o DSH. Os documentos completos permanecem no repositório de origem.

O código do plugin usa a [licença MIT](../LICENSE). Os [avisos de terceiros](../THIRD-PARTY.txt) preservam a licença MIT e os créditos da VoltAgent. Consulte cada fonte para verificar os termos adicionais. Os nomes de produtos e as marcas pertencem aos respectivos titulares.
