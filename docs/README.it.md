<h1 align="center">dsh-design-reference</h1>

<p align="center"><strong>Confronta più stili sulla stessa interfaccia in DeepSeek Harness.</strong></p>

<p align="center">
  <a href="https://github.com/AiranFS/dsh-design-reference/releases/latest"><img alt="GitHub release" src="https://img.shields.io/github/v/release/AiranFS/dsh-design-reference?style=flat-square&amp;color=5454E8"></a>
  <a href="https://www.npmjs.com/package/dsh-design-reference"><img alt="npm version" src="https://img.shields.io/npm/v/dsh-design-reference?style=flat-square&amp;logo=npm&amp;logoColor=white&amp;color=CB3837"></a>
  <a href="https://github.com/AiranFS/dsh-design-reference/stargazers"><img alt="GitHub stars" src="https://img.shields.io/github/stars/AiranFS/dsh-design-reference?style=flat-square&amp;logo=github&amp;color=DF8024"></a>
  <a href="https://github.com/AiranFS/dsh-design-reference/blob/main/LICENSE"><img alt="MIT" src="https://img.shields.io/badge/license-MIT-008574?style=flat-square"></a>
  <a href="https://github.com/AiranFS/dsh-design-reference/blob/main/package.json"><img alt="Node.js 24+" src="https://img.shields.io/badge/Node.js-24%2B-357940?style=flat-square&amp;logo=nodedotjs&amp;logoColor=white"></a>
</p>

<p align="center">
  <strong>Italiano</strong> · <a href="../README.md">简体中文</a> · <a href="README.en.md">English</a>　|　<a href="#guida-rapida">Guida rapida</a> · <a href="#esplorare-la-galleria">Anteprima</a> · <a href="https://github.com/AiranFS/dsh-design-reference/issues">Segnala un problema</a>
</p>

<p align="center">
  <img src="cover.png" alt="DSH Design Reference — Color, Type, Space" width="100%">
</p>

<details>
<summary>🌐 Languages · 12</summary>

<a href="../README.md">简体中文</a> · <a href="README.en.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.de.md">Deutsch</a> · <a href="README.fr.md">Français</a> · <a href="README.es.md">Español</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.ru.md">Русский</a> · <a href="README.it.md">Italiano</a> · <a href="README.id.md">Bahasa Indonesia</a>

</details>

## Panoramica del progetto

Questo plugin per **[DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (DSH)** ti permette di consultare offline 134 riferimenti di design. L’interfaccia è disponibile in 12 lingue. Confronta palette, caratteri e spaziature per il tuo sito, la tua app o la tua presentazione.

## Guida rapida

### Installazione con un agente

Invia questa frase a un agente con accesso al tuo computer.

~~~text
Install and verify the latest stable release of AiranFS/dsh-design-reference in my active DSH profile using https://raw.githubusercontent.com/AiranFS/dsh-design-reference/main/docs/agent-install.md without restarting DSH.
~~~

### Installazione manuale

Servono Node.js 24 e un profilo DSH Web o Desktop con strumenti, competenze e server web attivi.

**[npm](https://www.npmjs.com/package/dsh-design-reference)**

~~~sh
dsh plugin --profile desktop add dsh-design-reference
~~~

**GitHub Releases · .tgz**

1. Scarica il file `.tgz` dalla pagina dell’[ultima versione pubblicata](https://github.com/AiranFS/dsh-design-reference/releases/latest) e rinominalo in `dsh-design-reference.tgz`.
2. Apri un terminale nella cartella dei download. Se usi un altro profilo, sostituisci `desktop` con il nome del tuo profilo nel comando seguente.

~~~sh
dsh plugin --profile desktop add ./dsh-design-reference.tgz
~~~

Se necessario, abilita il plugin nella sezione **Plugins** e ricarica l’interfaccia di DSH. Apri **Riferimenti di design** nella barra laterale. La posizione dipende dalla versione installata.

## Esplorare la galleria

![Risultati di ricerca, palette ed esempio di impaginazione nella galleria](gallery.png)

Cerca un marchio come **Linear** o un codice colore come `#5e6ad2`. Seleziona una scheda per applicarne lo stile alla galleria. Espandi i grafici, il modulo o l’elenco per confrontare la resa dei singoli elementi.

La galleria può seguire il tema di DSH oppure usare la modalità chiara o scura. Lo sfondo è semitrasparente per impostazione predefinita. Puoi anche scegliere la modalità automatica, il vetro satinato o uno sfondo opaco. Cambia pagina dalla barra laterale.

[Linear](linear.png) · [Airbnb](airbnb.png) · [Vetro satinato](glass.png)

Copia i valori e il link alla fonte in formato JSON oppure consulta la sezione del file `DESIGN.md` originale che ti interessa. Controlla prima la cache locale e scarica il testo da GitHub solo quando serve. Se salvi una preferenza per il progetto, cambia solo l’ordine dei risultati.

## Impostazioni e lettura rapida

In **Impostazioni → Riferimenti di design** scegli **Barra laterale**, **Barra dei messaggi** o **Entrambe**. Il lettore nella barra dei messaggi mantiene la bozza corrente. Cambia riferimento con la rotellina, trascinando, con il dispositivo di scorrimento o le frecce su/giù e filtra i riferimenti chiari o scuri. La [vista della barra dei messaggi](composer.png) mostra queste azioni.

Usa `/design Linear` per la prima pagina, `/design linear.app --sections` per l’indice e `/design linear.app #colors` per la sezione dei colori. `--offline` limita la lettura alla cache. Altrimenti, se un documento manca nella cache, viene recuperato dalla sorgente fissata. Segui il comando restituito per leggere i successivi 3.000 caratteri.

## Verifica locale

Usa Node.js 24 e la versione di pnpm indicata nel campo `packageManager` di [package.json](../package.json). Per i test nel browser serve Chrome. Esegui questi comandi dalla radice del repository.

~~~sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm run check
pnpm run test:browser
pnpm run preview
~~~

Apri l’indirizzo locale indicato nel terminale. Arresta il server di anteprima con **Ctrl+C**, poi crea il pacchetto.

~~~sh
npm pack
~~~

Per installare il pacchetto locale, rinomina il file generato come indicato nella guida rapida ed esegui il comando di installazione dalla stessa cartella.

## Struttura del repository

| Cartella | Contenuto |
| --- | --- |
| [src/client/](../src/client/) | Galleria, navigazione ed esempi |
| [src/core/](../src/core/) | Indicizzazione, ricerca e cache |
| [src/host/](../src/host/) | Strumenti di DSH e integrazione web |
| [src/locales/](../src/locales/) · [skills/](../skills/) | Traduzioni e istruzioni per l’agente |
| [data/](../data/) | Indice incluso e struttura dei file di origine |
| [scripts/](../scripts/) · [tests/](../tests/) | Anteprima, verifica del pacchetto e test |

## Origine, modifiche e licenze

L’indice si basa su [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md), alla revisione [`f263c872e7ca1d41581cfee762df0017ce9018cc`](https://github.com/VoltAgent/awesome-design-md/tree/f263c872e7ca1d41581cfee762df0017ce9018cc). Il progetto estrae i valori di design, le posizioni delle sezioni e le informazioni sull’attribuzione. Aggiunge la ricerca locale, la galleria e l’integrazione con DSH. I documenti completi restano nel repository originale.

Il codice del plugin è distribuito con [licenza MIT](../LICENSE). Le [note di terze parti](../THIRD-PARTY.txt) includono la licenza MIT di VoltAgent. Consulta ogni fonte per le eventuali condizioni aggiuntive. I nomi dei prodotti e i marchi appartengono ai rispettivi titolari.
