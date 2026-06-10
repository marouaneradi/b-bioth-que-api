# 📚 API Microservice — Gestion des Emprunts de Livres

> API REST développée avec **Node.js**, **Express** et **MongoDB** pour la gestion des emprunts de livres dans un institut. Architecture **MVC** (Modèle-Vue-Contrôleur).

---

## 📋 Table des Matières

- [Présentation du Projet](#présentation-du-projet)
- [Technologies Utilisées](#technologies-utilisées)
- [Structure du Projet](#structure-du-projet)
- [Modèles de Données](#modèles-de-données)
- [Installation et Démarrage](#installation-et-démarrage)
- [Routes API](#routes-api)
- [Exemples d'Utilisation](#exemples-dutilisation)
- [Architecture MVC](#architecture-mvc)

---

## 🎯 Présentation du Projet

Ce microservice permet à l'administration d'un institut de gérer :
- 📖 Les **Livres** disponibles dans la bibliothèque
- 👤 Les **Abonnés** (étudiants ou membres)
- 📋 Les **Emprunts** effectués par les abonnés

> **Fonctionnement intelligent de la base de données** : L'application tente de se connecter à MongoDB en local. Si MongoDB n'est pas installé ou démarré, elle bascule automatiquement sur une base de données **en mémoire** (`MongoMemoryServer`) pour que l'API reste toujours fonctionnelle.

---

## 🛠️ Technologies Utilisées

| Technologie | Version | Rôle |
|-------------|---------|------|
| **Node.js** | ≥ 16.x | Environnement d'exécution JavaScript |
| **Express.js** | ^4.18.2 | Framework web pour l'API REST |
| **MongoDB** | ≥ 5.x | Base de données NoSQL |
| **Mongoose** | ^7.5.0 | ODM (Object Document Mapper) pour MongoDB |
| **mongodb-memory-server** | ^11.2.0 | Base en mémoire (fallback si MongoDB absent) |

---

## 📁 Structure du Projet

```
ttt/
├── app.js                      ← Point d'entrée principal du serveur
├── package.json                ← Dépendances et scripts npm
│
├── models/                     ← Couche Modèle (schémas MongoDB)
│   ├── Livre.js                ← Modèle Livre
│   ├── Abonne.js               ← Modèle Abonné
│   └── Emprunt.js              ← Modèle Emprunt
│
├── controllers/                ← Couche Contrôleur (logique métier)
│   ├── livreController.js      ← Actions sur les Livres
│   ├── abonneController.js     ← Actions sur les Abonnés
│   └── empruntController.js    ← Actions sur les Emprunts
│
└── routes/                     ← Couche Routage (définition des URLs)
    ├── livreRoutes.js           ← Routes /Livre
    ├── abonneRoutes.js          ← Routes /abonne
    └── empruntRoutes.js         ← Routes /Emprunt
```

---

## 🗃️ Modèles de Données

### 📖 Livre

```js
{
  NumLivre:      String   // Identifiant unique du livre   (requis)
  TypeLivre:     String   // Catégorie / type du livre     (requis)
  Titre:         String   // Titre du livre                (requis)
  NbrExemplaire: Number   // Nombre d'exemplaires dispo    (requis)
}
```

### 👤 Abonné

```js
{
  CIN:    String   // Carte d'identité nationale (unique, requis)
  Nom:    String   // Nom de famille             (requis)
  Prenom: String   // Prénom                     (requis)
  Classe: String   // Classe / filière           (requis)
}
```

### 📋 Emprunt

```js
{
  NumEmprunt: Number   // Numéro unique d'emprunt          (requis)
  CIN:        String   // CIN de l'abonné emprunteur       (requis)
  NumLiv:     String   // NumLivre du livre emprunté       (requis)
  Date:       Date     // Date de l'emprunt (auto = aujourd'hui)
}
```

> **Règle métier** : Lors d'un emprunt, `NbrExemplaire` du livre est **décrémenté de 1** automatiquement. Lors d'une suppression d'emprunt, il est **incrémenté de 1**.

---

## 🚀 Installation et Démarrage

### 1. Prérequis

- [Node.js](https://nodejs.org/) v16 ou supérieur
- [MongoDB](https://www.mongodb.com/try/download/community) *(optionnel — l'app fonctionne sans)*

### 2. Installer les dépendances

```bash
cd ttt
npm install
```

### 3. Lancer le serveur

```bash
npm start
```

Le serveur démarre sur **http://localhost:3000**

### Logs au démarrage

```
Tentative de connexion à MongoDB en local...
✅ Connexion à MongoDB local réussie !       ← si MongoDB est actif
🚀 Serveur démarré et prêt sur http://localhost:3000
```

ou, si MongoDB est absent :

```
⚠️ MongoDB local introuvable. Lancement de la base en mémoire...
✅ Connexion à MongoDB Memory Server réussie !
🚀 Serveur démarré et prêt sur http://localhost:3000
```

---

## 🔌 Routes API

### 📋 Emprunts — `/Emprunt`

| Méthode | Route | Action | Description |
|---------|-------|--------|-------------|
| `GET` | `/Emprunt` | `getAllEmprunts` | Lister tous les emprunts (triés par date décroissante) |
| `GET` | `/Emprunt/:numero` | `getEmpruntById` | Détails d'un emprunt + infos abonné + infos livre |
| `POST` | `/Emprunt` | `createEmprunt` | Effectuer un nouvel emprunt |
| `PUT` | `/Emprunt/:numero` | `updateEmprunt` | Modifier un emprunt |
| `DELETE` | `/Emprunt/:numero` | `deleteEmprunt` | Supprimer un emprunt |

### 👤 Abonnés — `/abonne`

| Méthode | Route | Action | Description |
|---------|-------|--------|-------------|
| `GET` | `/abonne` | `getAllAbonnes` | Lister tous les abonnés |
| `GET` | `/abonne/:cin` | `getAbonneById` | Afficher les détails d'un abonné |
| `POST` | `/abonne` | `createAbonne` | Ajouter un nouvel abonné |
| `DELETE` | `/abonne/:cin` | `deleteAbonne` | Supprimer un abonné |
| `PUT` | `/abonne/:cin/emprunts` | `updateEmpruntsAbonne` | Mettre à jour les emprunts d'un abonné *(sous-ressource)* |

### 📖 Livres — `/Livre`

| Méthode | Route | Action | Description |
|---------|-------|--------|-------------|
| `POST` | `/Livre` | `createLivre` | Ajouter un nouveau livre |
| `GET` | `/Livre/:code/emprunts` | `getEmpruntsByLivre` | Lister les emprunts d'un livre *(sous-ressource)* |

---

## 💡 Exemples d'Utilisation

> Utilisez **Postman**, **Insomnia** ou **curl** pour tester les routes.

### ➕ Ajouter un Livre

```http
POST http://localhost:3000/Livre
Content-Type: application/json

{
  "NumLivre": "LIV001",
  "TypeLivre": "Informatique",
  "Titre": "Node.js en pratique",
  "NbrExemplaire": 5
}
```

---

### ➕ Ajouter un Abonné

```http
POST http://localhost:3000/abonne
Content-Type: application/json

{
  "CIN": "AB123456",
  "Nom": "Dupont",
  "Prenom": "Alice",
  "Classe": "3ème Informatique"
}
```

---

### 📋 Effectuer un Emprunt

```http
POST http://localhost:3000/Emprunt
Content-Type: application/json

{
  "NumEmprunt": 1,
  "CIN": "AB123456",
  "NumLiv": "LIV001"
}
```

**Réponse :**
```json
{
  "NumEmprunt": 1,
  "CIN": "AB123456",
  "NumLiv": "LIV001",
  "Date": "2026-06-09T00:00:00.000Z",
  "_id": "..."
}
```

---

### 🔍 Détails d'un Emprunt (avec abonné et livre)

```http
GET http://localhost:3000/Emprunt/1
```

**Réponse :**
```json
{
  "emprunt": {
    "NumEmprunt": 1,
    "CIN": "AB123456",
    "NumLiv": "LIV001",
    "Date": "2026-06-09T00:00:00.000Z"
  },
  "abonne": {
    "CIN": "AB123456",
    "Nom": "Dupont",
    "Prenom": "Alice",
    "Classe": "3ème Informatique"
  },
  "livre": {
    "NumLivre": "LIV001",
    "TypeLivre": "Informatique",
    "Titre": "Node.js en pratique",
    "NbrExemplaire": 4
  }
}
```

---

### 📃 Lister tous les Emprunts (triés par date)

```http
GET http://localhost:3000/Emprunt
```

---

### ❌ Supprimer un Emprunt

```http
DELETE http://localhost:3000/Emprunt/1
```

**Réponse :**
```json
{ "message": "Emprunt supprimé avec succès" }
```

---

### 🔗 Sous-ressource — Emprunts d'un Livre

```http
GET http://localhost:3000/Livre/LIV001/emprunts
```

---

### 🔗 Sous-ressource — Mettre à jour les emprunts d'un Abonné

```http
PUT http://localhost:3000/abonne/AB123456/emprunts
Content-Type: application/json

{ ... }
```

