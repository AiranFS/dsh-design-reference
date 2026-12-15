[简体中文](../README.md) · [English](README.en.md)

# Designreferenzen für DSH

Durchsuchen Sie in **DeepSeek Harness** 134 Designreferenzen offline. Vergleichen Sie Farbpaletten, Typografie und Abstände. Kopieren Sie die Werte zusammen mit dem Quelllink als JSON für Ihre Website, App oder Präsentation.

![Galerie mit Suchergebnissen, Farbpalette und Beispiellayout](gallery.png)

## Schnellstart

Sie benötigen Node.js 24 und ein DSH-Profil für Web oder Desktop mit aktivierten Werkzeugen, Skills und Webserver. Ersetzen Sie in den Befehlen `desktop` durch Ihren Profilnamen.

### Veröffentlichte Version installieren

Laden Sie die `.tgz`-Datei der [neuesten Veröffentlichung](https://github.com/AiranFS/dsh-design-reference/releases/latest) herunter. Wechseln Sie in den Downloadordner und verwenden Sie den genauen Dateinamen. Für Version 0.2.0 lautet der Befehl wie folgt.

~~~sh
dsh plugin --profile desktop add ./dsh-design-reference-0.2.0.tgz
~~~

Falls Ihr Profil eine manuelle Aktivierung erfordert, aktivieren Sie die Erweiterung unter **Plugins** und laden Sie die DSH-Oberfläche neu.

### Galerie in der Entwicklungsversion 0.3.0 erkunden

1. Wählen Sie in der DSH-Seitenleiste über den Arbeitsbereichen den Eintrag **Designreferenzen**. Die Galerie öffnet sich auf einer eigenen Seite im Hauptbereich.
2. Suchen Sie nach **Linear** oder `#5e6ad2`. Sobald Sie eine Karte auswählen, übernimmt die gesamte Galerie deren Stil. Sie können auch das DSH-Design übernehmen oder den hellen oder dunklen Modus wählen. Chat, Seitenleiste und globales Design bleiben unverändert.
3. Die Vorschau zeigt zunächst ein kompaktes Beispiel. Klappen Sie Diagramme, Formular und Liste auf, um die Darstellung zu vergleichen. Im Hintergrundbildmodus erscheint der halbtransparente Milchglaseffekt nur, wenn DSH ein Hintergrundbild bereitstellt. Sie können jederzeit zu einem einfarbigen Hintergrund zurückkehren.
4. Kopieren Sie die Werte als JSON oder öffnen Sie einen Abschnitt der ursprünglichen `DESIGN.md`. Prüfen Sie zuerst den Cache und laden Sie die Quelle bei Bedarf von GitHub. Eine gespeicherte Projektreferenz beeinflusst nur die Reihenfolge der Suchergebnisse.

## Version 0.3.0 lokal prüfen und aus dem Quellcode installieren

Verwenden Sie Node.js 24, pnpm 11.28.5 und Chrome. Führen Sie die folgenden Befehle im Stammverzeichnis des Repositorys aus.

~~~sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm run check
pnpm run test:browser
pnpm run preview
~~~

Öffnen Sie die im Terminal angezeigte lokale Adresse. Beenden Sie den Vorschauserver mit Strg+C. Erstellen und installieren Sie anschließend das lokale Paket.

~~~sh
npm pack
dsh plugin --profile desktop add ./dsh-design-reference-0.3.0.tgz
~~~

## Verzeichnisstruktur

| Verzeichnis | Inhalt |
| --- | --- |
| [src/client/](../src/client/) | Galerie, Navigation und Beispiele |
| [src/core/](../src/core/) | Indexierung, Suche und Cache |
| [src/host/](../src/host/) | DSH-Werkzeuge und Webanbindung |
| [src/locales/](../src/locales/) · [skills/](../skills/) | Übersetzungen und Anweisungen für den Agenten |
| [data/](../data/) | Mitgelieferter Index und Verzeichnisbaum der Quelle |
| [scripts/](../scripts/) · [tests/](../tests/) | Vorschau, Paketprüfung und Tests |

## Quelle, Änderungen und Lizenzen

Der Index basiert auf [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md), Commit [`f263c872e7ca1d41581cfee762df0017ce9018cc`](https://github.com/VoltAgent/awesome-design-md/tree/f263c872e7ca1d41581cfee762df0017ce9018cc). Das Projekt extrahiert Designwerte, Abschnittspositionen und Quellenangaben. Es ergänzt die lokale Suche, die Galerie und die DSH-Anbindung. Die vollständigen Dokumente verbleiben im ursprünglichen Repository.

Der Plugin-Code steht unter der [MIT-Lizenz](../LICENSE). Die [Hinweise zu Drittanbietern](../THIRD-PARTY.txt) enthalten den MIT-Lizenztext von VoltAgent. Für einzelne Quellen können weitere Bedingungen gelten. Produktnamen und Marken gehören ihren jeweiligen Inhabern.
