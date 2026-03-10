# ⚽ Football Explorer — React & API-Football

## 📌 Présentation

**Football Explorer** est une application web développée avec **React** permettant d’explorer des données footballistiques via l’API **API-Football (v3)**.

Le projet a été réalisé dans un **objectif pédagogique**, afin de présenter des projets personnels lors d’un entretien pour une formation **Concepteur Développeur d’Applications (CDA)**.

Il met l’accent sur :

- la consommation d’une API REST externe
- une architecture front-end claire et maintenable
- la navigation entre vues avec React Router
- la séparation des responsabilités (API, services, hooks, UI)

---

## 🚀 Fonctionnalités

- Affichage de la liste des pays
- Barre de recherche pour filtrer les pays
- Navigation vers les ligues d’un pays sélectionné
- Affichage du classement d’une ligue (saison 2024)
- Gestion des états de chargement et d’erreur
- Navigation pilotée par l’URL (React Router)

---

## 🧭 Parcours utilisateur

1. L’utilisateur accède à la page listant les pays
2. Il peut rechercher un pays via une barre de recherche
3. En cliquant sur un pays, il accède aux ligues associées
4. En cliquant sur une ligue, il consulte le classement de la saison 2024

---

## 🛠️ Stack technique

- React
- TypeScript
- React Router
- API-Football v3
- Vite
- Fetch API

---

## 🗂️ Architecture du projet

src/
├── api/ # Appels HTTP vers l’API Football
├── services/ # Logique métier et transformation des données
├── hooks/ # Hooks réutilisables (useFetch)
├── pages/ # Pages associées aux routes
├── components/ # Composants UI réutilisables
└── router/ # Configuration des routes

## Principes appliqués

- Séparation claire entre accès API, logique métier et affichage
- Pages autonomes, pilotées par l’URL
- Pas de dépendance directe des composants à l’API externe
- Architecture pensée pour être évolutive

---

## 🔐 Configuration

Créer un fichier `.env` à la racine du projet et ajouter la clé API :

```env
VITE_FOOTBALL_API_KEY=your_api_key_here

▶️ Installation et lancement du projet

1. Installation des dépendances
npm install

2. Lancement du serveur de développement
npm run dev


L’application sera accessible à l’adresse :

http://localhost:5173
```
