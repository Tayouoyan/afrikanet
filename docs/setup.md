# Guide d'Installation — Afrikanet

## 1. Installer n8n en local (Windows)
```bash
npm install -g n8n
n8n start
```
Accès sur http://localhost:5678

## 2. Configurer Groq
1. Compte sur console.groq.com
2. API Key → n8n Credentials → OpenAI API
3. Base URL: https://api.groq.com/openai/v1
4. Modèle: llama-3.3-70b-versatile

## 3. Configurer Google Sheets OAuth2
1. console.cloud.google.com → nouveau projet "Afrikanet"
2. Activer: Google Sheets API + Gmail API
3. Créer identifiants OAuth2
4. n8n → Credentials → Google Sheets OAuth2

## 4. Gmail Trigger
- Compte dédié: tresornoumss@gmail.com
- Ajouter comme testeur dans Google Auth Platform
- Polling: Every Minute

## 5. Importer les Workflows
n8n → Import → charger les .json du dossier workflows/

## ⚠️ Sécurité
Ne jamais mettre sur GitHub: Client ID, Client Secret, clés API