[简体中文](../README.md) · [English](README.en.md)

# Riferimenti di design per DSH

Esplora offline 134 riferimenti di design in **DeepSeek Harness**. Confronta palette, caratteri e spaziature, poi copia i valori e il link alla fonte in formato JSON per il tuo sito, la tua app o la tua presentazione.

![Galleria con risultati di ricerca, palette ed esempio di impaginazione](gallery.png)

## Guida rapida

Usa Node.js 24 e un profilo DSH Web o Desktop con strumenti, competenze e server web attivi. Nei comandi sostituisci `desktop` con il nome del tuo profilo.

### Installare una versione pubblicata

Scarica il file `.tgz` dalla pagina dell’[ultima versione pubblicata](https://github.com/AiranFS/dsh-design-reference/releases/latest). Nella cartella dei download usa il nome esatto del file scaricato. Per la versione 0.2.0 esegui questo comando.

~~~sh
dsh plugin --profile desktop add ./dsh-design-reference-0.2.0.tgz
~~~

Se il profilo richiede l’attivazione manuale, abilita il plugin nella sezione **Plugins** e ricarica l’interfaccia di DSH.

### Esplorare la galleria nella versione di sviluppo 0.3.0

1. Nella barra laterale di DSH seleziona **Riferimenti di design** sopra gli spazi di lavoro. La galleria si apre in una pagina dedicata nell’area principale.
2. Cerca **Linear** o `#5e6ad2`. Quando selezioni una scheda, tutta la galleria ne adotta lo stile. Puoi anche seguire il tema di DSH o scegliere la modalità chiara o scura. La chat, la barra laterale e il tema globale restano invariati.
3. Inizia dall’esempio compatto. Espandi i grafici, il modulo e l’elenco per confrontare gli stili. La modalità sfondo mostra un effetto vetro satinato semitrasparente solo se DSH fornisce già un’immagine di sfondo. Puoi tornare a uno sfondo a tinta unita in qualsiasi momento.
4. Copia i valori in formato JSON oppure apri una sezione del file `DESIGN.md` originale. Consulta prima la cache e scarica la fonte da GitHub quando serve. Se salvi una preferenza per il progetto, cambia solo l’ordine dei risultati.

## Verificare e installare la versione 0.3.0 dai sorgenti

Servono Node.js 24, pnpm 11.28.5 e Chrome. Esegui questi comandi dalla radice del repository.

~~~sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm run check
pnpm run test:browser
pnpm run preview
~~~

Apri l’indirizzo locale indicato nel terminale. Arresta il server di anteprima con Ctrl+C, poi crea e installa il pacchetto locale.

~~~sh
npm pack
dsh plugin --profile desktop add ./dsh-design-reference-0.3.0.tgz
~~~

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
