<h1 align="center">dsh-design-reference</h1>

<p align="center"><strong>Vergleiche Designstile in derselben Oberfläche von DeepSeek Harness.</strong></p>

<p align="center">
  <a href="https://github.com/AiranFS/dsh-design-reference/releases/latest"><img alt="GitHub release" src="https://img.shields.io/github/v/release/AiranFS/dsh-design-reference?style=flat-square&amp;color=5454E8"></a>
  <a href="https://www.npmjs.com/package/dsh-design-reference"><img alt="npm version" src="https://img.shields.io/npm/v/dsh-design-reference?style=flat-square&amp;logo=npm&amp;logoColor=white&amp;color=CB3837"></a>
  <a href="https://github.com/AiranFS/dsh-design-reference/stargazers"><img alt="GitHub stars" src="https://img.shields.io/github/stars/AiranFS/dsh-design-reference?style=flat-square&amp;logo=github&amp;color=DF8024"></a>
  <a href="https://github.com/AiranFS/dsh-design-reference/blob/main/LICENSE"><img alt="MIT" src="https://img.shields.io/badge/license-MIT-008574?style=flat-square"></a>
  <a href="https://github.com/AiranFS/dsh-design-reference/blob/main/package.json"><img alt="Node.js 24+" src="https://img.shields.io/badge/Node.js-24%2B-357940?style=flat-square&amp;logo=nodedotjs&amp;logoColor=white"></a>
</p>

<p align="center">
  <strong>Deutsch</strong> · <a href="../README.md">简体中文</a> · <a href="README.en.md">English</a>　|　<a href="#schnellstart">Schnellstart</a> · <a href="#galerie-erkunden">Vorschau</a> · <a href="https://github.com/AiranFS/dsh-design-reference/issues">Problem melden</a>
</p>

<p align="center">
  <img src="cover.png" alt="DSH Design Reference — Color, Type, Space" width="100%">
</p>

<details>
<summary>🌐 Languages · 12</summary>

<a href="../README.md">简体中文</a> · <a href="README.en.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.de.md">Deutsch</a> · <a href="README.fr.md">Français</a> · <a href="README.es.md">Español</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.ru.md">Русский</a> · <a href="README.it.md">Italiano</a> · <a href="README.id.md">Bahasa Indonesia</a>

</details>

## Projektübersicht

In **[DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (DSH)** können Sie mit dieser Erweiterung 134 Designreferenzen offline durchsuchen. Die Benutzeroberfläche ist in 12 Sprachen verfügbar. Vergleichen Sie Farben, Schriften und Abstände für Ihre Website, App oder Präsentation.

## Schnellstart

### Installation per Agent

Senden Sie diesen Satz an einen Agenten mit Zugriff auf Ihren Rechner.

~~~text
Install and verify the latest stable release of AiranFS/dsh-design-reference in my active DSH profile using https://raw.githubusercontent.com/AiranFS/dsh-design-reference/main/docs/agent-install.md without restarting DSH.
~~~

### Manuelle Installation

Sie benötigen Node.js 24 und ein DSH-Profil für Web oder Desktop mit aktivierten Werkzeugen, Skills und Webserver.

**[npm](https://www.npmjs.com/package/dsh-design-reference)**

~~~sh
dsh plugin --profile desktop add dsh-design-reference
~~~

**GitHub Releases · .tgz**

1. Laden Sie die `.tgz`-Datei der [neuesten Veröffentlichung](https://github.com/AiranFS/dsh-design-reference/releases/latest) herunter und benennen Sie sie in `dsh-design-reference.tgz` um.
2. Öffnen Sie ein Terminal im Downloadordner. Falls Sie ein anderes Profil verwenden, ersetzen Sie `desktop` durch dessen Namen.

~~~sh
dsh plugin --profile desktop add ./dsh-design-reference.tgz
~~~

Aktivieren Sie die Erweiterung bei Bedarf unter **Plugins** und laden Sie die DSH-Oberfläche neu. Öffnen Sie **Designreferenzen** in der Seitenleiste. Die Position hängt von der installierten Version ab.

## Galerie erkunden

![Suchergebnisse, Farbpalette und Beispielansicht in der Galerie](gallery.png)

Suchen Sie nach einer Marke wie **Linear** oder einem Farbwert wie `#5e6ad2`. Wählen Sie eine Karte aus, um ihren Stil in der Galerie zu sehen. Klappen Sie Diagramme, Formular oder Liste auf, um die Wirkung auf einzelne Elemente zu vergleichen.

Die Galerie kann dem DSH-Design folgen oder den hellen oder dunklen Modus verwenden. Der Hintergrund ist standardmäßig halbtransparent. Sie können auch Automatik, Milchglas oder eine Vollfarbe wählen. Wechseln Sie die Seite über die Seitenleiste.

[Linear](linear.png) · [Airbnb](airbnb.png) · [Milchglaseffekt](glass.png)

Kopieren Sie die Werte mit dem Quelllink als JSON oder lesen Sie gezielt einen Abschnitt aus der ursprünglichen `DESIGN.md`. Prüfen Sie zuerst den lokalen Cache und laden Sie den Text nur bei Bedarf von GitHub. Eine gespeicherte Projektreferenz ändert lediglich die Reihenfolge der Suchergebnisse.

## Einstellungen und Schnellzugriff

Wählen Sie unter **Einstellungen → Designreferenzen** zwischen **Seitenleiste**, **Nachrichtenleiste** oder **Beides**. Der Leser in der Nachrichtenleiste lässt den aktuellen Entwurf unverändert. Zwischen den Referenzen wechseln Sie per Mausrad, Ziehen, Schieberegler oder Pfeiltasten; die Hell-/Dunkel-Filter grenzen die Auswahl ein. Die [Nachrichtenleisten-Ansicht](composer.png) zeigt diesen Ablauf.

Mit `/design Linear` lesen Sie die erste Seite, mit `/design linear.app --sections` das Inhaltsverzeichnis und mit `/design linear.app #colors` einen einzelnen Abschnitt. `--offline` beschränkt den Zugriff auf den Cache. Bei einem Cache-Miss wird ansonsten die festgelegte Quelle abgerufen. Folgen Sie dem zurückgegebenen Befehl für die nächsten 3.000 Zeichen.

## Lokale Prüfung

Verwenden Sie Node.js 24 und die unter `packageManager` in [package.json](../package.json) angegebene pnpm-Version. Für die Browsertests benötigen Sie Chrome. Führen Sie diese Befehle im Stammverzeichnis des Repositorys aus.

~~~sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm run check
pnpm run test:browser
pnpm run preview
~~~

Öffnen Sie die im Terminal angezeigte lokale Adresse. Beenden Sie den Vorschauserver mit **Strg+C** und erstellen Sie anschließend das Paket.

~~~sh
npm pack
~~~

Für die lokale Installation benennen Sie die erzeugte Datei wie im Schnellstart beschrieben um und führen den Installationsbefehl im selben Ordner aus.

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
