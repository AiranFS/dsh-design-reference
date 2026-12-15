[简体中文](../README.md) · [English](README.en.md)

# Références de design pour DSH

Explorez hors ligne 134 références dans **DeepSeek Harness**. Comparez les palettes, les polices et les espacements, puis copiez les valeurs et le lien vers la source au format JSON pour votre site, votre application ou votre présentation.

![Galerie avec résultats de recherche, palette et exemple de mise en page](gallery.png)

## Démarrage rapide

Utilisez Node.js 24 et un profil DSH Web ou Desktop avec les outils, les compétences et le serveur web activés. Dans les commandes, remplacez `desktop` par le nom de votre profil.

### Installer une version publiée

Téléchargez le fichier `.tgz` de la [dernière version publiée](https://github.com/AiranFS/dsh-design-reference/releases/latest). Dans le dossier de téléchargement, indiquez le nom exact du fichier obtenu. Pour la version 0.2.0, exécutez la commande suivante.

~~~sh
dsh plugin --profile desktop add ./dsh-design-reference-0.2.0.tgz
~~~

Si votre profil exige une activation manuelle, activez l’extension dans **Plugins**, puis actualisez l’interface de DSH.

### Explorer la galerie dans la version de développement 0.3.0

1. Dans la barre latérale de DSH, cliquez sur **Références de design** au-dessus des espaces de travail. La galerie s’ouvre sur une page dédiée dans la zone principale.
2. Recherchez **Linear** ou `#5e6ad2`. Sélectionnez une fiche pour appliquer son style à toute la galerie. Vous pouvez aussi suivre le thème de DSH ou choisir le mode clair ou sombre. La conversation, la barre latérale et le thème global restent inchangés.
3. Commencez par l’exemple compact. Dépliez les graphiques, le formulaire et la liste pour comparer le rendu des références. En mode fond d’écran, l’effet de verre dépoli translucide apparaît uniquement si DSH fournit un arrière-plan. Vous pouvez revenir à un fond uni à tout moment.
4. Copiez les valeurs au format JSON ou consultez une section du fichier `DESIGN.md` d’origine. Consultez d’abord le cache, puis téléchargez la source depuis GitHub si nécessaire. Vous pouvez enregistrer une préférence par projet. Elle modifie uniquement l’ordre des résultats.

## Vérifier et installer la version 0.3.0 à partir des sources

Avec Node.js 24, pnpm 11.28.5 et Chrome, exécutez ces commandes à la racine du dépôt.

~~~sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm run check
pnpm run test:browser
pnpm run preview
~~~

Ouvrez l’adresse locale affichée dans le terminal. Arrêtez le serveur de prévisualisation avec Ctrl+C, puis créez et installez le paquet local.

~~~sh
npm pack
dsh plugin --profile desktop add ./dsh-design-reference-0.3.0.tgz
~~~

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
