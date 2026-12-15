# DSH Design Reference

[English](../README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · [Español](README.es.md) · [Português (Brasil)](README.pt-BR.md) · [Русский](README.ru.md) · [Italiano](README.it.md) · [Bahasa Indonesia](README.id.md)

[Versão v0.3.0](https://github.com/AiranFS/dsh-design-reference/releases/tag/v0.3.0)

## Instalação

Use o Node.js 24 e um perfil Web ou Desktop do DeepSeek Harness com ferramentas, habilidades e servidor Web. Baixe o pacote .tgz da versão v0.3.0 e execute o comando na pasta de downloads. Troque desktop pelo nome do seu perfil, se necessário.

~~~sh
dsh plugin --profile desktop add ./dsh-design-reference-0.3.0.tgz
~~~

Na barra lateral, clique em **Referências de design**, acima de **Espaço de trabalho**. A lista nativa de painéis (sidebar.panellist) abre a galeria no painel principal (main).

## Como usar

1. **Busca local.** Pesquise por Linear ou #5e6ad2 e filtre por tag. Abra um cartão para conferir cores, tipografia, espaçamento e componentes. Copie os tokens de design e o link da fonte em JSON.
2. **Exemplo interativo.** Explore a visão geral, edite o formulário e confira a lista de atividades. As alterações ficam no exemplo e usam dados fictícios.
3. **Idioma.** A galeria oferece 12 idiomas. Escolha **Português (Brasil)** ou selecione **Automático** para acompanhar a interface. Os trechos originais mantêm o idioma da fonte.
4. **Preferência do projeto.** Informe o caminho absoluto da pasta e clique em **Definir referência do projeto**. A preferência só muda a ordem dos resultados. Para removê-la, use **Limpar preferência**. Explorar a galeria mantém a preferência anterior.
5. **Atualização manual.** Em **Atualizações do índice**, deixe o campo de commit vazio para verificar a branch main ou informe o SHA completo. Clique em **Verificar atualizações**, confira as mudanças e o commit e selecione **Aplicar atualização**. Para voltar, escolha uma versão anterior e clique em **Restaurar versão**. O plugin é atualizado separadamente.

## Origem dos dados

O índice local reúne 134 referências de [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md/tree/f263c872e7ca1d41581cfee762df0017ce9018cc). Consulte o cache antes de usar **Carregar original** para baixar o documento selecionado do GitHub. Confira a licença na fonte e os [avisos de terceiros](../THIRD-PARTY.txt).
