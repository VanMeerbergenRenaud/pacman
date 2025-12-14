# Projet MMI - Pacman

## 👾 Présentation du jeu

**Pacman** est un jeu vidéo créé par **Tōru Iwatani** pour l’entreprise japonaise _Namco_. Il est sorti en 1980 et a été codé en C++ avec la librairie SFML.
C'est un jeu de labyrinthe dans lequel le joueur doit déplacer un personnage nommé Pacman qui doit manger des points tout en évitant des fantômes. 

Le jeu a été un succès mondial et est devenu un classique du jeu vidéo avec des adaptations sur de nombreuses plateformes.

## 📏 Règles du jeu

L'objectif du jeu Pacman est de manger tous les points du labyrinthe tout en évitant quatre fantômes colorés : 
- Clyde (orange).
- Blinky (rouge),
- Pinky (rose),
- Inky (cyan),

L'apparition aléatoire des Power Pellets dans chaque coin peuvent temporairement rendre les fantômes vulnérables. 
Les fantômes deviennent bleus et fuient Pacman pendant une courte période de temps, mais Pacman peut manger ces fantômes pour les faire disparaître.
Il y a aussi des fruits qui apparaissent dans le labyrinthe qui permettent de gagner des points supplémentaires.

Le niveau suivant commence à partir du moment où Pacman à manger tous les points sur la carte. Attention ce n'est pas si simple, vu que les fantômes deviennent de plus en plus rapides et intelligents au fur et à mesure que le joueur avance dans les niveaux.
D'ailleurs les fantômes peuvent passer à travers les murs du labyrinthe pour attraper Pacman qui n'a que trois vies pour terminer le jeu. Il perd donc une vie à chaque fois qu'il se fait toucher par un fantôme.

## 🔧 Fonctionnalités

Voici la liste des fonctionnalités que je compte implémenter dans le jeu (dans l'ordre) :

- Construction de l'arrière-plan (fait le 10/04/2024)
- Déplacement du personnage (fait avant avril 2024)
- Déplacement des fantômes (fait le 23/04/2024)
- Gestion des collisions (fait le 14/04/2024)
- Gestion des points (fait le 23/04/2024)
- Gestion des vies (fait le 31/05/2024 - #myBirthday)
- Gestion des fruits
- Gestion des niveaux
- Commencement ou arrêt du jeu (fait le 30/05/2024)

### 🌟 Fonctionnalités bonus
  - Gestion des power pellets
  - Gestion des fantômes vulnérables
  - Gestion des fantômes intelligents
  - Gestion des fantômes rapides
  - Gestion des fantômes traversant les murs

### ⛔︎ Fonctionnalités non implémentées
  - Gestion des fruits
  - Gestion des niveaux
  - Fonctionnalités bonus

## 👀 Démonstration du jeu
![Pacman Game Demo](src/gif/pacman.gif)

## 🧩 Structure du projet

Ce projet a été construit en utilisant un framework personnalisé développé lors de notre cours MMI. Ce framework offre plusieurs fonctionnalités pratiques :

- Utilisation facile des couleurs (Rgb, Rgba, Hsl)
- Génération de fonctions Random
- Dessin de formes (par exemple des cercles)
- Utilisation d'interfaces pour les classes

Le répertoire `pacman` contient le code source du jeu, qui est organisé en plusieurs sous-répertoires et fichiers :

- `main.ts` : C'est le fichier principal du jeu. Il contient la classe `Game`, qui gère la fonctionnalité globale du jeu.

- `core` : Ce répertoire contient les classes de base du jeu.

- `drawable` : Ce répertoire contient les classes qui gèrent le dessin des éléments du jeu.

- `handlers` : Ce répertoire contient les classes qui gèrent les événements du jeu.

- `hud` (head-up display) : Ce répertoire contient les classes qui gèrent l'affichage des informations du jeu.

- `overlays` : Ce répertoire contient les classes qui gèrent les modales du jeu en fonction de son statut (victoire, défaite, etc.).

## 📥 Installation

Pour installer le jeu, il suffit de cloner le dépôt git et de compiler le code source avec les commandes suivantes :

> $ git clone https://github.com/tecg-mmi-2023-2024/projet-mmi-2024-VanMeerbergenRenaud.git

> $ npm install

> $ vite

## 👨🏻‍💻 Auteur

Ce projet a été réalisé par _Renaud Van Meerbergen_ dans le cadre du cours de MMI.

## 👏🏻 Remerciements

Je tiens à remercier mon professeur de MMI _Daniel Schreurs_ pour m'avoir donné l'opportunité de réaliser ce projet.