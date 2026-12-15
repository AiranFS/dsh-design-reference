<h1 align="center">dsh-design-reference</h1>

<p align="center"><strong>Comparez plusieurs styles sur la même interface dans DeepSeek Harness.</strong></p>

<p align="center">
  <a href="https://github.com/AiranFS/dsh-design-reference/releases/latest"><img alt="GitHub release" src="https://img.shields.io/github/v/release/AiranFS/dsh-design-reference?style=flat-square&amp;color=5454E8"></a>
  <a href="https://www.npmjs.com/package/dsh-design-reference"><img alt="npm version" src="https://img.shields.io/npm/v/dsh-design-reference?style=flat-square&amp;logo=npm&amp;logoColor=white&amp;color=CB3837"></a>
  <a href="https://github.com/AiranFS/dsh-design-reference/stargazers"><img alt="GitHub stars" src="https://img.shields.io/github/stars/AiranFS/dsh-design-reference?style=flat-square&amp;logo=github&amp;color=DF8024"></a>
  <a href="https://github.com/AiranFS/dsh-design-reference/blob/main/LICENSE"><img alt="MIT" src="https://img.shields.io/badge/license-MIT-008574?style=flat-square"></a>
  <a href="https://github.com/AiranFS/dsh-design-reference/blob/main/package.json"><img alt="Node.js 24+" src="https://img.shields.io/badge/Node.js-24%2B-357940?style=flat-square&amp;logo=nodedotjs&amp;logoColor=white"></a>
</p>

<p align="center">
  <strong>Français</strong> · <a href="../README.md">简体中文</a> · <a href="README.en.md">English</a>　|　<a href="#démarrage-rapide">Démarrage rapide</a> · <a href="#explorer-la-galerie">Aperçu</a> · <a href="https://github.com/AiranFS/dsh-design-reference/issues">Signaler un problème</a>
</p>

<p align="center">
  <img src="cover.png" alt="DSH Design Reference — Color, Type, Space" width="100%">
</p>

<details>
<summary>🌐 Languages · 12</summary>

<a href="../README.md">简体中文</a> · <a href="README.en.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.de.md">Deutsch</a> · <a href="README.fr.md">Français</a> · <a href="README.es.md">Español</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.ru.md">Русский</a> · <a href="README.it.md">Italiano</a> · <a href="README.id.md">Bahasa Indonesia</a>

</details>

## Présentation du projet

Cette extension de **[DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (DSH)** permet de consulter 134 références de design hors ligne. L’interface est disponible en 12 langues. Comparez les palettes, les polices et les espacements pour votre site, votre application ou votre présentation.

## Démarrage rapide

### Installation par un agent

Envoyez cette phrase à un agent qui a accès à votre ordinateur.

~~~text
Install and verify the latest stable release of AiranFS/dsh-design-reference in my active DSH profile using https://raw.githubusercontent.com/AiranFS/dsh-design-reference/main/docs/agent-install.md without restarting DSH.
~~~

### Installation manuelle

Utilisez Node.js 24 et un profil DSH Web ou Desktop avec les outils, les compétences et le serveur web activés.

**[npm](https://www.npmjs.com/package/dsh-design-reference)**

~~~sh
dsh plugin --profile desktop add dsh-design-reference
~~~

**GitHub Releases · .tgz**

1. Téléchargez le fichier `.tgz` de la [dernière version publiée](https://github.com/AiranFS/dsh-design-reference/releases/latest) et renommez-le en `dsh-design-reference.tgz`.
2. Ouvrez un terminal dans le dossier de téléchargement. Si vous utilisez un autre profil, remplacez `desktop` par son nom dans la commande suivante.

~~~sh
dsh plugin --profile desktop add ./dsh-design-reference.tgz
~~~

Si nécessaire, activez l’extension dans **Plugins**, puis actualisez l’interface de DSH. Ouvrez **Références de design** dans la barre latérale. Son emplacement dépend de la version installée.

## Explorer la galerie

![Résultats de recherche, palette et exemple de mise en page dans la galerie](gallery.png)

Recherchez une marque comme **Linear** ou un code couleur comme `#5e6ad2`. Sélectionnez une fiche pour appliquer son style à la galerie. Dépliez les graphiques, le formulaire ou la liste pour comparer le rendu de chaque élément.

La galerie peut reprendre le thème de DSH ou utiliser le mode clair ou sombre. Le fond est translucide par défaut. Vous pouvez aussi choisir le mode automatique, le verre dépoli ou un fond opaque. Changez de page via la barre latérale.

[Linear](linear.png) · [Airbnb](airbnb.png) · [Verre dépoli](glass.png)

Copiez les valeurs et le lien vers la source au format JSON ou consultez la section du fichier `DESIGN.md` d’origine qui vous intéresse. Vérifiez d’abord le cache local, puis téléchargez le texte depuis GitHub si nécessaire. Une préférence enregistrée pour le projet modifie uniquement l’ordre des résultats.

## Paramètres et lecture rapide

Dans **Paramètres → Références de design**, choisissez **Barre latérale**, **Barre de message** ou **Les deux**. Le lecteur de la barre de message conserve le brouillon en cours. Changez de référence à la molette, par glissement, avec le curseur ou les flèches haut/bas, et filtrez les références claires ou sombres. La [vue de la barre de message](composer.png) illustre ces actions.

Utilisez `/design Linear` pour lire la première page, `/design linear.app --sections` pour le sommaire et `/design linear.app #colors` pour la section des couleurs. `--offline` limite la lecture au cache. Sinon, un absent du cache est récupéré depuis la source épinglée. Suivez la commande renvoyée pour lire les 3 000 caractères suivants.

## Vérification locale

Utilisez Node.js 24 et la version de pnpm indiquée dans le champ `packageManager` de [package.json](../package.json). Les tests dans le navigateur nécessitent Chrome. Exécutez ces commandes à la racine du dépôt.

~~~sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm run check
pnpm run test:browser
pnpm run preview
~~~

Ouvrez l’adresse locale affichée dans le terminal. Arrêtez le serveur de prévisualisation avec **Ctrl+C**, puis créez le paquet.

~~~sh
npm pack
~~~

Pour installer le paquet local, renommez le fichier obtenu comme indiqué dans le démarrage rapide et lancez la commande d’installation depuis le même dossier.

## Structure du dépôt

| Dossier | Contenu |
| --- | --- |
| [src/client/](../src/client/) | Galerie, navigation et exemples |
| [src/core/](../src/core/) | Indexation, recherche et cache |
| [src/host/](../src/host/) | Outils DSH et intégration web |
| [src/locales/](../src/locales/) · [skills/](../skills/) | Traductions et consignes pour l’agent |
| [data/](../data/) | Index fourni et arborescence des sources |
| [scripts/](../scripts/) · [tests/](../tests/) | Prévisualisation, vérification du paquet et tests |

## Origine, modifications et licences

L’index repose sur [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md), à la révision [`f263c872e7ca1d41581cfee762df0017ce9018cc`](https://github.com/VoltAgent/awesome-design-md/tree/f263c872e7ca1d41581cfee762df0017ce9018cc). Ce projet extrait les valeurs de design, les emplacements des sections et les mentions d’attribution. Il ajoute la recherche locale, la galerie et l’intégration à DSH. Les documents complets restent dans le dépôt d’origine.

Le code de l’extension est sous [licence MIT](../LICENSE). Les [mentions relatives aux tiers](../THIRD-PARTY.txt) incluent la licence MIT de VoltAgent. Consultez chaque source pour connaître ses conditions complémentaires. Les noms et les marques appartiennent à leurs propriétaires respectifs.
