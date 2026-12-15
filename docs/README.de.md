# DSH Designreferenzen

[English](../README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · [Español](README.es.md) · [Português (Brasil)](README.pt-BR.md) · [Русский](README.ru.md) · [Italiano](README.it.md) · [Bahasa Indonesia](README.id.md)

Durchsuchen Sie in DeepSeek Harness 134 Designreferenzen offline und vergleichen Sie Farben, Schriften und Abstände.

## Installation und Einstieg

Sie benötigen Node.js 24 und ein DSH-Desktop- oder Webprofil mit Werkzeugen, Skills und Webserver. Laden Sie die `.tgz`-Datei aus dem [Release v0.3.0](https://github.com/AiranFS/dsh-design-reference/releases/tag/v0.3.0) herunter. Führen Sie im Downloadordner den folgenden Befehl aus. Ersetzen Sie bei Bedarf `desktop` durch Ihren Profilnamen.

~~~sh
dsh plugin --profile desktop add ./dsh-design-reference-0.3.0.tgz
~~~

Wählen Sie in der Seitenleiste über dem **Arbeitsbereich** den Eintrag **Designreferenzen**. Über die integrierte DSH-Panelliste (`sidebar.panellist`) öffnet sich die Galerie im Hauptbereich (`main`). Fehlt der Eintrag, laden Sie die Oberfläche neu und prüfen Sie, ob das Plugin aktiviert ist.

## Erste Schritte

1. **Suche** – Geben Sie `Linear` oder `#5e6ad2` ein oder filtern Sie nach einem Tag. Öffnen Sie eine Karte, um die Treffergründe zu prüfen und die Design-Tokens samt Quelle als JSON zu kopieren.
2. **Interaktives Beispiel** – Wechseln Sie zwischen Übersicht, Formular und Aktivitätenliste. Änderungen am Formular bleiben auf das lokale Beispiel beschränkt.
3. **Originaltext** – Wählen Sie einen Abschnitt und klicken Sie auf **Aus Cache lesen**. Mit **Originaltext laden** rufen Sie das Dokument bei Bedarf von GitHub ab. Überschriften und Zitate bleiben in der Originalsprache.
4. **Projekteinstellungen** – Geben Sie den absoluten Pfad zum Projektordner ein. Erst **Als Projektreferenz festlegen** speichert die Auswahl. Sie beeinflusst nur die Reihenfolge der Treffer. Mit **Präferenz löschen** heben Sie die Auswahl auf.

## Sprache und manuelle Updates

Unter **Sprache** können Sie aus 12 Sprachen wählen, darunter Deutsch. **Automatisch** prüft nacheinander die Sprache von DSH, Dokument und Browser. Gibt es keine Übereinstimmung, erscheint die Galerie auf Englisch.

Wählen Sie unter **Indexupdates** die Aktion **Nach Updates suchen**. Prüfen Sie den Commit und die Lizenzänderungen, bevor Sie auf **Update anwenden** klicken. Sie können eine gespeicherte frühere Indexversion wiederherstellen. Das Plugin selbst wird separat aktualisiert.

## Datenquellen

Der Index enthält extrahierte Werte und Quellenangaben aus einem [festen Stand von VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md/tree/f263c872e7ca1d41581cfee762df0017ce9018cc). Für die Originaltexte gelten die jeweiligen Lizenzbedingungen der Quellen. Beachten Sie die [Hinweise zu Drittanbietern](../THIRD-PARTY.txt). Lokale Daten liegen unter `DSH_HOME/dsh-design-reference`.
