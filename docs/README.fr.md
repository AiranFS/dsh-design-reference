# Références de design pour DSH

[English](../README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · [Español](README.es.md) · [Português (Brasil)](README.pt-BR.md) · [Русский](README.ru.md) · [Italiano](README.it.md) · [Bahasa Indonesia](README.id.md)

[Version v0.3.0](https://github.com/AiranFS/dsh-design-reference/releases/tag/v0.3.0)

## Installation

Utilisez Node.js 24 et un profil DeepSeek Harness Web ou Desktop avec outils, compétences et serveur web. Téléchargez le fichier .tgz de la version v0.3.0 puis exécutez cette commande dans le dossier de téléchargement. Si votre profil porte un autre nom, remplacez desktop.

~~~sh
dsh plugin --profile desktop add ./dsh-design-reference-0.3.0.tgz
~~~

Dans la barre latérale, au-dessus de l’espace de travail, sélectionnez **Références de design**. La liste native des panneaux (`sidebar.panellist`) ouvre la galerie dans le panneau principal (`main`). Si l’entrée manque, actualisez l’interface et vérifiez que l’extension est activée.

## Utilisation

1. **Recherche.** Recherchez une marque comme Linear, un style, un composant ou une couleur comme #5e6ad2. Filtrez par étiquette. La recherche s’effectue en local.
2. **Exemple interactif.** Ouvrez une carte et essayez les onglets Vue d’ensemble, Formulaire et Activité. Les données sont fictives et les modifications restent propres à l’exemple. Copiez les jetons de design et leur source au format JSON.
3. **Langue.** Choisissez l’une des 12 langues de la galerie ou sélectionnez Automatique pour suivre la langue de l’interface. Les titres et extraits restent dans leur langue d’origine.
4. **Préférences.** Pour enregistrer une référence, saisissez le chemin absolu du projet et cliquez sur **Définir comme référence du projet**. Ce choix modifie uniquement l’ordre des résultats. Utilisez **Effacer la préférence** pour le supprimer.
5. **Mise à jour manuelle.** Dans Mises à jour de l’index, cliquez sur **Rechercher des mises à jour**. Vérifiez le commit, les changements et les licences avant de cliquer sur **Appliquer la mise à jour**. Vous pouvez restaurer un index antérieur. L’extension se met à jour séparément.

## Sources

L’index initial contient les données extraites de 134 références de [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md/tree/f263c872e7ca1d41581cfee762df0017ce9018cc). Consultez d’abord le cache. **Charger l’original** télécharge le document choisi depuis GitHub. La vérification manuelle de l’index interroge également GitHub. Consultez la licence de chaque source et les [mentions relatives aux tiers](../THIRD-PARTY.txt).
