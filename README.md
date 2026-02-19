# 🌐 Gemini Key Validator

![Project Header](https://via.placeholder.com/800x200/0ea5e9/ffffff?text=Gemini+Key+Validator+Secure+App)

> **Un validateur sécurisé pour vos clés API Google Gemini.**  
> Ce projet permet de tester rapidement la validité d'une clé API Gemini sans jamais l'exposer côté client.

---

## 🚀 À propos du projet

Cette application est une démonstration technique d'une architecture sécurisée **Client-Serveur**.  
L'objectif est simple : vérifier si une clé API Google Gemini est valide et quels modèles sont accessibles, **sans jamais stocker la clé dans le navigateur** ni l'exposer dans le code source du client.

### 🔒 Sécurité et Confidentialité
- **Aucun stockage local :** La clé API n'est jamais sauvegardée dans le `localStorage` ou les cookies.
- **Validation Backend :** La validation se fait côté serveur (Node.js), qui agit comme un proxy sécurisé entre l'utilisateur et Google.
- **Code Transparent :** Le code est open-source et simple à auditer.

---

## 📂 Structure du Projet et Fichiers Clés

Le projet est divisé en deux parties principales : **Client** (Frontend) et **Server** (Backend).  
La majorité des fichiers sont générés automatiquement par les outils de développement (Vite, npm).  
Cependant, **4 fichiers principaux** contiennent toute la logique métier :

### 1. `server/index.js` (Le Cerveau 🧠)
**Backend Node.js + Express.**  
Ce fichier configure le serveur. Il reçoit la clé API envoyée par le client, contacte directement les serveurs de Google pour valider la clé, et renvoie le résultat (succès ou erreur) au client.  
*C'est ici que la magie de la sécurité opère : la clé ne "reste" jamais, elle ne fait que passer.*

### 2. `client/src/App.jsx` (L'Interface 🖥️)
**Logique Frontend React.**  
C'est le composant principal que vous voyez à l'écran. Il gère :
- La saisie de la clé par l'utilisateur.
- L'envoi sécurisé de la clé vers notre serveur.
- L'affichage des résultats (succès, erreur, modèles disponibles).
- L'expérience utilisateur (chargement, masquage de la clé).

### 3. `client/src/App.css` (Le Style 🎨)
**Feuille de styles CSS.**  
Définit l'apparence de l'application. Utilise un design moderne, épuré et "tech" (thème sombre, couleurs néon cyan) pour une expérience utilisateur agréable.

### 4. `client/vite.config.js` (La Configuration ⚙️)
**Configuration de Vite.**  
Fichier technique nécessaire pour que l'outil "Vite" puisse compiler et lancer l'application React rapidement et efficacement.

---

## 🛠️ Guide d'Installation (Pour Débutants)

Vous n'êtes pas développeur ? Pas de panique ! Suivez ces étapes pour lancer l'application sur votre ordinateur.

### Pré-requis
Assurez-vous d'avoir installé **Node.js** (la version "LTS" est recommandée) sur votre machine.  
👉 [Télécharger Node.js ici](https://nodejs.org/)

### Étape 1 : Télécharger le projet
1. Cliquez sur le bouton vert **Code** en haut de cette page GitHub.
2. Choisissez **Download ZIP**.
3. Décompressez le fichier ZIP dans un dossier sur votre ordinateur.

### Étape 2 : Installer et Lancer (Via Terminal)
Ouvrez votre terminal (Invite de commande ou PowerShell sur Windows, Terminal sur Mac/Linux) et naviguez vers le dossier du projet.

**1. Lancer le Serveur (Backend)**
Dans un premier terminal :
```bash
cd server
npm install    # Installe les dépendances (ne faire qu'une fois)
node index.js  # Lance le serveur
```
*Vous devriez voir : "✅ Servidor backend corriendo listo en: http://localhost:3000"*

**2. Lancer l'Application (Frontend)**
Ouvrez un **deuxième** terminal (gardez le premier ouvert !) :
```bash
cd client
npm install    # Installe les dépendances (ne faire qu'une fois)
npm run dev    # Lance l'application
```
*Vous devriez voir un lien comme : "➜ Local: http://localhost:5173/"*

### Étape 3 : Utiliser l'App
Ouvrez votre navigateur et allez sur **http://localhost:5173**.  
Collez votre clé API Gemini et cliquez sur **Validar**.

---

## 🤖 Techno Stack
- **Frontend :** React + Vite
- **Backend :** Node.js + Express
- **Style :** CSS3 Moderne
- **API :** Google Gemini API

---
*Projet généré et documenté avec l'aide d'IA pour une démonstration pédagogique.*
