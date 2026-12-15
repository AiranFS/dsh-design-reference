# DSH Design Reference · Guida rapida

[English](../README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · [Español](README.es.md) · [Português (Brasil)](README.pt-BR.md) · [Русский](README.ru.md) · [Italiano](README.it.md) · [Bahasa Indonesia](README.id.md)

[Versione v0.3.0](https://github.com/AiranFS/dsh-design-reference/releases/tag/v0.3.0)

## Installazione

Usa Node.js 24 e un profilo DSH Web o Desktop con strumenti, competenze e server Web attivi. Scarica il pacchetto `.tgz` della versione indicata. Nella cartella dei download esegui il comando seguente, sostituendo `desktop` con il nome del tuo profilo se necessario.

~~~sh
dsh plugin --profile desktop add ./dsh-design-reference-0.3.0.tgz
~~~

Nella barra laterale, sopra l’area di lavoro, scegli **Riferimenti di design**. La voce nativa `sidebar.panellist` apre la galleria nel pannello principale (`main`). Se la voce manca, aggiorna l’interfaccia e verifica che il plugin sia attivo.

## Usare la galleria

1. **Cerca in locale** con `Linear` o `#5e6ad2` e filtra per tag. Seleziona una scheda per esaminare la palette, la tipografia e la spaziatura. Puoi copiare i token di design e la fonte in formato JSON.
2. **Prova l’esempio interattivo.** Esplora la panoramica, modifica il modulo e consulta l’elenco delle attività. Le modifiche restano nell’esempio locale.
3. **Scegli la lingua.** Il menu **Lingua** offre 12 lingue. Seleziona **Italiano** o torna ad **Automatica** per seguire l’interfaccia. I testi originali restano nella lingua della fonte.
4. **Salva una preferenza** solo se vuoi riutilizzarla. Inserisci il percorso assoluto della cartella del progetto e scegli **Imposta riferimento del progetto**. La preferenza influisce solo sull’ordine dei risultati. Per rimuoverla, scegli **Cancella preferenza**.

## Aggiornamenti manuali e fonti

In **Aggiornamenti dell’indice**, lascia vuoto il campo **Commit** per controllare `main` o inserisci lo SHA completo. Scegli **Cerca aggiornamenti**, verifica le modifiche e la licenza, quindi scegli **Applica aggiornamento**. Per tornare indietro, seleziona una versione precedente e premi **Ripristina**. Il plugin si aggiorna separatamente.

L’indice locale contiene valori e riferimenti estratti da [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md). Per leggere un documento, consulta prima la cache. **Carica testo originale** scarica la fonte selezionata. Verifica i termini di ciascuna fonte e le [note di terze parti](../THIRD-PARTY.txt).
