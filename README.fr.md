<div align="center">

# Instagram Followers Control Panel by Maslyon

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · **Français** · [Español](README.es.md) · [中文](README.zh.md) · [Русский](README.ru.md)

![License: MIT](https://img.shields.io/badge/license-MIT-e1306c) ![Version](https://img.shields.io/badge/version-2.0.0-8a3ab9) ![Chrome extension](https://img.shields.io/badge/Chrome-Manifest%20V3-f9a03f) ![Languages](https://img.shields.io/badge/languages-7-1f883d) ![No tracking](https://img.shields.io/badge/tracking-none-555)

</div>

Extension Chrome gratuite et open source pour voir **qui ne vous suit pas en retour sur Instagram**, suivre **qui s'est désabonné**, trouver vos fans et vous désabonner en toute sécurité. Vos données restent chez vous.

<p align="center"><a href="https://github.com/Maslyon/instagram-followers-control-panel/archive/refs/heads/main.zip"><b>⬇ Cliquez ici pour télécharger l'extension (ZIP)</b></a></p>

<p align="center"><img src="docs/images/panel-overview.png" alt="Instagram Followers Control Panel by Maslyon" width="380"></p>

<sub>Les captures d'écran utilisent des comptes de démonstration fictifs (`sample_user_001`, ...). Aucun vrai compte Instagram n'est affiché.</sub>

## En un coup d'œil

- **Pas de retour** : comptes que vous suivez et qui ne vous suivent pas, avec recherche, filtres et copie en un clic
- **Qui s'est désabonné** : compare chaque analyse à la précédente et liste les abonnés perdus, les nouveaux abonnés et les comptes disparus
- **Autres comptes** : saisissez un nom d'utilisateur pour analyser un autre compte, enregistrer ses analyses à part et voir ensuite ce qui a changé
- **Désabonnement sûr** : retire les comptes un par un avec des pauses aléatoires et s'arrête seul si Instagram résiste
- **Privé par conception** : tout reste dans votre navigateur, sans serveur, sans suivi, sans publicité
- **7 langues** : English, Türkçe, Deutsch, Français, Español, 中文, Русский
- **Open source (MIT)** : pas de compilation, pas de code minifié, chaque ligne est lisible

## Nouveautés de la version 2.0

- **Analyser d'autres comptes** : saisissez un nom d'utilisateur ou collez un lien de profil pour voir qui ne suit pas ce compte en retour, ses fans et ses changements
- **Un historique par compte** : chaque compte conserve ses propres analyses, et la suivante montre les abonnés gagnés et perdus
- **Nouvel écran d'accueil** : votre compte et les autres comptes analysés, avec leurs derniers chiffres, au même endroit
- **Listes complètes** : les listes d'abonnements de plus d'une page n'oublient plus de comptes. Si une liste ne peut pas être lue en entier, rien n'est enregistré et le panneau vous prévient
- **Messages clairs** pour les comptes introuvables, privés ou trop grands pour être analysés
- **Plus sûr** : le désabonnement n'est disponible que pour votre propre compte
- **L'export et la suppression de toutes les données** couvrent désormais tous les comptes

**Mise à jour depuis 1.x :** vos analyses enregistrées sont conservées si vous remplacez les fichiers dans le même dossier et rechargez l'extension. Les listes d'abonnements enregistrées avant la 1.0.3 peuvent être incomplètes ; la première comparaison peut donc signaler à tort de nouveaux abonnements.

Liste complète : [CHANGELOG](CHANGELOG.md) (en anglais)

## Installation (pas à pas)

L'extension s'installe depuis un dossier (aucun compte Chrome Web Store requis). Cela prend environ une minute.

### 1. Télécharger le code

[**Cliquez ici pour télécharger le ZIP**](https://github.com/Maslyon/instagram-followers-control-panel/archive/refs/heads/main.zip). Vous pouvez aussi ouvrir la page du dépôt, cliquer sur **Code** puis sur **Download ZIP**. Décompressez l'archive dans un endroit que vous garderez, par exemple le dossier Documents.

<p align="center"><img src="docs/images/install-step1.png" alt="Étape 1 : télécharger le ZIP depuis GitHub" width="760"></p>

### 2. Ouvrir les extensions Chrome et activer le mode développeur

Saisissez `chrome://extensions` dans la barre d'adresse et appuyez sur Entrée. Activez le **Mode développeur** en haut à droite.

<p align="center"><img src="docs/images/install-step2.png" alt="Étape 2 : activer le mode développeur sur chrome://extensions" width="760"></p>

### 3. Charger le dossier de l'extension

Cliquez sur **Charger l'extension non empaquetée** et choisissez le dossier décompressé, celui qui contient `manifest.json`. La carte de l'extension apparaît dans la liste.

<p align="center"><img src="docs/images/install-step3.png" alt="Étape 3 : cliquer sur Charger l'extension non empaquetée" width="760"></p>

### 4. L'épingler et ouvrir le panneau sur Instagram

Ouvrez instagram.com et connectez-vous. Cliquez sur l'icône puzzle, épinglez l'extension, cliquez dessus puis sur **Ouvrir le panneau**. Pour la première analyse, appuyez sur **Analyser maintenant**.

<p align="center"><img src="docs/images/install-step4.png" alt="Étape 4 : épingler l'extension et ouvrir le panneau" width="760"></p>

Ne supprimez pas et ne déplacez pas le dossier après l'installation : Chrome exécute l'extension depuis cet emplacement. Les autres navigateurs Chromium (Edge, Brave, Opera) devraient fonctionner de la même façon, mais seul Chrome a été testé.

### Mise à jour et désinstallation

Pour mettre à jour, [téléchargez le nouveau ZIP](https://github.com/Maslyon/instagram-followers-control-panel/archive/refs/heads/main.zip), remplacez le contenu de l'ancien dossier et cliquez sur le bouton d'actualisation de la carte de l'extension dans `chrome://extensions`. Pour désinstaller, cliquez sur **Supprimer** sur cette carte. Les relevés enregistrés sont alors aussi supprimés.

## Fonctionnalités

### Lancer une analyse

L'écran d'accueil affiche votre compte et les autres comptes analysés. Appuyez sur **Analyser maintenant** la première fois, puis sur **Analyser** sur une carte. Les listes d'abonnements et d'abonnés sont lues et comparées. Rien ne change sur votre compte pendant l'analyse.

<p align="center"><img src="docs/images/panel-welcome.png" alt="Écran d'accueil avec un champ de nom d'utilisateur, votre compte et les autres comptes analysés" width="340"></p>

### Examiner un autre compte

Saisissez un nom d'utilisateur et appuyez sur **Analyser**. Le compte est ajouté à **Autres comptes** et ses analyses sont enregistrées à part. Relancez l'analyse un autre jour pour voir les abonnés gagnés et perdus. Vous pouvez analyser les comptes publics et les comptes privés que vous suivez.

<p align="center"><img src="docs/images/panel-account.png" alt="Aperçu d'un autre compte avec ses propres chiffres, son graphique et ses changements" width="340"></p>

### Aperçu

Nombre d'abonnés, d'abonnements et de mutuels, un graphique dans le temps et les chiffres importants d'un coup d'œil.

<p align="center"><img src="docs/images/panel-overview.png" alt="Onglet Aperçu avec abonnés, abonnements, mutuels et graphique dans le temps" width="340"></p>

### Pas de retour

Recherchez, filtrez par certifiés, privés ou sans photo de profil, **masquez** les comptes sans intérêt, **copiez** les pseudos ou sélectionnez des comptes à retirer. L'onglet **Fans** montre la liste inverse : les comptes qui vous suivent sans que vous les suiviez.

<p align="center"><img src="docs/images/panel-nonfollowers.png" alt="Liste des comptes qui ne suivent pas en retour, avec recherche et filtres" width="340"></p>

### Désabonnement sûr

Sélectionnez des comptes et appuyez sur **Ne plus suivre**. Les comptes sont traités un par un avec de courtes pauses aléatoires. Si Instagram signale une limite de requêtes ou un contrôle de sécurité, le traitement s'arrête automatiquement et indique la cause.

<p align="center"><img src="docs/images/panel-unfollow.png" alt="Boîte de confirmation avant de se désabonner des comptes sélectionnés" width="340"></p>

### Changements entre analyses

Voyez qui s'est désabonné, vos nouveaux abonnés, les comptes disparus de vos abonnements et ceux que vous avez nouvellement suivis. Les comptes introuvables sont signalés, car ils peuvent être désactivés, supprimés ou vous avoir bloqué.

<p align="center"><img src="docs/images/panel-changes.png" alt="Onglet Changements : désabonnés, nouveaux abonnés, disparus, nouvellement suivis" width="340"></p>

### Historique

Chaque analyse est enregistrée avec sa date. Le graphique et le tableau montrent l'évolution de vos chiffres.

<p align="center"><img src="docs/images/panel-history.png" alt="Onglet Historique avec graphique et tableau de toutes les analyses" width="340"></p>

### Fenêtre de la barre d'outils

Un résumé rapide depuis la barre d'outils et un bouton pour ouvrir le panneau en un clic.

<p align="center"><img src="docs/images/popup.png" alt="Fenêtre de la barre d'outils avec les derniers chiffres et un bouton Ouvrir le panneau" width="260"></p>

### Profils de vitesse et paramètres

Choisissez **Prudent**, **Équilibré** (par défaut) ou **Rapide**. Les délais avancés se règlent un par un.

<p align="center"><img src="docs/images/panel-settings.png" alt="Paramètres de vitesse avec les profils Prudent, Équilibré et Rapide" width="340"></p>

### 7 langues

Changez de langue depuis l'en-tête du panneau ou la page des paramètres. L'anglais est la langue par défaut.

<p align="center"><img src="docs/images/panel-language.png" alt="Sélecteur de langue avec sept langues" width="340"></p>

### Page des paramètres

Exportez votre historique d'analyses en JSON, importez-le sur un autre ordinateur, supprimez des analyses une par une ou tout supprimer.

<p align="center"><img src="docs/images/settings-page.png" alt="Page des paramètres : vitesse, langue, historique, export et import, confidentialité" width="560"></p>

### Profils de vitesse

| Profil | Délai d'analyse | Délai de désabonnement | Pause | Limite par exécution |
|---|---|---|---|---|
| Prudent | 0,6-1,2 s | 6-10 s | 90 s toutes les 8 actions | 60 |
| **Équilibré** (par défaut) | 0,4-0,9 s | 4-8 s | 60 s toutes les 10 actions | 100 |
| Rapide | 0,25-0,5 s | 2,5-5 s | 45 s toutes les 15 actions | 150 |

Les profils rapides augmentent le risque qu'Instagram limite temporairement votre compte.

## Confidentialité et sécurité

- Pas de serveur : l'extension n'en a aucun
- Tous les enregistrements restent sur votre appareil, dans l'espace de stockage des extensions de Chrome
- Aucun code d'analyse, de suivi ou de publicité ; rien n'est envoyé
- Les seules requêtes réseau vont vers `instagram.com`, avec la session déjà ouverte
- Votre mot de passe n'est ni demandé, ni lu, ni stocké
- Les seules autorisations demandées sont `storage`, `unlimitedStorage` et `https://www.instagram.com/*`
- Pas de code minifié ni obscurci, rien n'est chargé depuis l'extérieur, pas de compilation

## FAQ

<details>
<summary><b>Est-ce sûr ? Mon compte peut-il être banni ?</b></summary>

L'extension ne communique qu'avec instagram.com via votre propre session ouverte et espace ses requêtes. Instagram peut néanmoins limiter les comptes qui font beaucoup d'actions rapidement : gardez le profil **Équilibré** ou **Prudent** et évitez de vous désabonner de centaines de comptes en une journée. Aucun outil ne peut promettre un risque nul.

</details>

<details>
<summary><b>A-t-elle besoin de mon mot de passe ?</b></summary>

Non. Elle ne demande, ne lit et ne stocke jamais votre mot de passe. Elle fonctionne dans l'onglet Instagram où vous êtes déjà connecté.

</details>

<details>
<summary><b>Où sont stockées mes données ?</b></summary>

Uniquement dans l'espace de stockage des extensions de votre navigateur, sur votre appareil. Rien n'est envoyé à un serveur. Vous pouvez les exporter ou les supprimer dans les paramètres.

</details>

<details>
<summary><b>Est-elle gratuite ? Est-elle open source ?</b></summary>

Oui. Elle est gratuite et open source sous licence MIT.

</details>

<details>
<summary><b>Pourquoi n'est-elle pas sur le Chrome Web Store ?</b></summary>

Elle s'installe depuis le dossier source pour que vous puissiez lire exactement ce qui s'exécute. Une version Web Store est prévue dans la feuille de route.

</details>

<details>
<summary><b>Pourquoi « Changements » est-il vide après ma première analyse ?</b></summary>

Les changements comparent une analyse à la précédente : il en faut donc au moins deux. Relancez une analyse plus tard et les listes se remplissent.

</details>

<details>
<summary><b>Que signifie « Introuvable » sur un compte ?</b></summary>

Instagram ne renvoie plus ce profil. Le compte peut être désactivé, supprimé ou vous avoir bloqué. Instagram ne permet pas de les distinguer.

</details>

<details>
<summary><b>Cela fonctionne-t-il avec les comptes privés ?</b></summary>

Oui. Les comptes privés que vous suivez apparaissent avec une étiquette Privé. Pour analyser un compte privé lui-même, vous devez le suivre ; sinon Instagram renvoie une liste vide et rien n'est enregistré. Les très grands comptes ne peuvent pas être analysés non plus, car Instagram n'affiche qu'une petite partie de leur liste.

</details>

<details>
<summary><b>Combien de temps dure une analyse ?</b></summary>

Cela dépend du nombre de comptes que vous suivez et du profil de vitesse. Sur les gros comptes, cela peut prendre quelques minutes car les requêtes sont volontairement espacées.

</details>

<details>
<summary><b>Puis-je l'utiliser sur mobile ?</b></summary>

Non. C'est une extension Chrome pour ordinateur.

</details>

<details>
<summary><b>Fonctionne-t-elle sur Edge, Brave ou Firefox ?</b></summary>

Les navigateurs Chromium (Edge, Brave, Opera) devraient fonctionner mais ne sont pas testés. Firefox n'est pas encore pris en charge.

</details>

<details>
<summary><b>Est-elle affiliée à Instagram ou à Meta ?</b></summary>

Non. C'est un projet indépendant.

</details>

<details>
<summary><b>Comment ajouter ou corriger une traduction ?</b></summary>

Les traductions se trouvent dans `lib/lang/`. Copiez un fichier existant, traduisez les textes et ouvrez une pull request. Voir CONTRIBUTING.md.

</details>

## Dépannage

- **Le panneau ne s'ouvre pas**: Rechargez l'onglet Instagram (F5) après l'installation ou la mise à jour de l'extension, puis cliquez de nouveau sur **Ouvrir le panneau**.
- **Le désabonnement ne fait rien ou s'arrête**: Instagram a peut-être limité la session. Attendez un peu, passez au profil **Prudent** et réessayez avec moins de comptes. Si cela échoue toujours, ouvrez une issue : Instagram modifie son API web de temps en temps.
- **Une analyse ne renvoie rien ou semble trop petite**: Dans ce cas l'analyse n'est pas enregistrée, votre historique reste intact. Rechargez instagram.com, vérifiez votre connexion et relancez l'analyse.
- **Les chiffres semblent faux sur un gros compte**: Relancez l'analyse plus tard ; si Instagram a ralenti la première tentative, le résultat incomplet est écarté.

## Idées de feuille de route

- Publication sur le Chrome Web Store
- Version Firefox
- Export CSV de tout l'historique
- Liste protégée « ne jamais se désabonner »
- Thème clair
- Tests automatisés et CI
- Plus de langues (pull requests bienvenues)

## Contribuer

Les contributions sont les bienvenues : rapports de bugs, idées, traductions et pull requests. Lisez d'abord [CONTRIBUTING.md](CONTRIBUTING.md). Signalez les problèmes de sécurité en privé, comme décrit dans [SECURITY.md](SECURITY.md).

## Licence

Publié sous [licence MIT](LICENSE). Copyright (c) 2026 Ibrahim Gökberk Demir (Maslyon). Vous pouvez utiliser, copier, modifier et distribuer ce logiciel tant que la mention de copyright et le texte de la licence sont conservés. Le logiciel est fourni tel quel, sans garantie.

## Avertissement

Ce projet n'est affilié ni à Instagram ni à Meta. Il sert à consulter, dans votre propre navigateur, votre propre compte et les listes d'abonnés qu'Instagram vous montre déjà. Respectez la vie privée des autres. Vous l'utilisez sous votre responsabilité et devez respecter les conditions d'Instagram.

---

**Développé par Maslyon** · [GitHub](https://github.com/Maslyon) · [LinkedIn](https://www.linkedin.com/in/ibrahim-g%C3%B6kberk-demir) · [Instagram](https://www.instagram.com/ibo.boi/)

Si cela vous aide, une étoile sur le dépôt est le plus beau des remerciements.

<sub>abonnés instagram, qui m'a désabonné instagram, ne me suit pas en retour, suivi des abonnés, extension chrome, open source, confidentialité</sub>
