# 🤖 Afrikanet — Agent Comptable IA pour PME Africaines

> Automatise ta comptabilité par email et WhatsApp grâce à l'IA — sans abonnement coûteux.

![n8n](https://img.shields.io/badge/n8n-workflow-orange)
![Groq](https://img.shields.io/badge/Groq-LLaMA%203.3%2070B-blue)
![Google Sheets](https://img.shields.io/badge/Google%20Sheets-comptabilité-green)

## 🎯 Concept

Afrikanet permet à une PME africaine d'enregistrer ses transactions financières simplement en envoyant un **email ou un message WhatsApp** en langage naturel.

**Exemple :** Tu envoies `"Reçu 150 000 FCFA de Jean-Paul pour livraison marchandises"` → l'IA analyse, extrait les données et les enregistre automatiquement dans Google Sheets.

## ⚙️ Stack Technique

| Outil | Rôle | Coût |
|-------|------|------|
| **n8n** | Orchestration des workflows | Gratuit (local) |
| **Groq + LLaMA 3.3 70B** | Extraction IA des données | Gratuit |
| **Google Sheets** | Base de données comptable | Gratuit |
| **Gmail** | Réception des transactions par email | Gratuit |
| **WAHA (Docker)** | Réception WhatsApp | Gratuit |

## 🗂️ Structure du Projet

```
afrikanet/
├── workflows/
│   ├── agent-comptable-gmail.json   # Workflow principal
│   └── rapport-solde.json           # Calcul recettes / dépenses / solde
├── scripts/
│   ├── parse-transaction.js         # Nœud Code n8n
│   └── groq-prompt.txt              # Prompt système IA
├── docs/
│   └── setup.md                     # Guide d'installation
└── README.md
```

## 🔮 Évolutions Prévues

- [ ] Intégration WhatsApp via WAHA
- [ ] Lecture de factures PDF scannées (OCR)
- [ ] Archivage Google Drive automatique
- [ ] Dashboard de visualisation

## 📺 Série YouTube — Devflow

Ce projet est documenté étape par étape sur la chaîne **Devflow**.

## 👨‍💻 Auteur

**Tayouoyan** — Étudiant en cybersécurité, Douala, Cameroun

## 📄 Licence

MIT