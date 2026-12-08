# Installation du poste de travail

App Forge de reporting COPIL depuis Jira.
Testé sur Windows 11, décembre 2026.

## 1. Outils de base

    winget install Git.Git
    winget install Microsoft.VisualStudioCode
    winget install CoreyButler.NVMforWindows

Fermer et réouvrir PowerShell après chaque install.

## 2. Node

Forge exige Node 22.x (22.23.4+) ou 24.x (24.22.1+).

    nvm install 22
    nvm use 22
    node --version

## 3. Forge CLI

    npm install -g @forge/cli
    forge login

Identifiants stockés dans le Gestionnaire d'identifiants Windows.
Token créé sur https://go.atlassian.com/forge-cli-api-token

## 4. Claude Code

    npm install -g @anthropic-ai/claude-code

## Environnement

- Site Jira de test : https://marius-lab.atlassian.net/
- Projet de test : clé ITS
- Dépôt : github.com/<pseudo>/jira-copil-report

## Pièges rencontrés

- Toujours réouvrir le terminal après `nvm`, sinon la commande est introuvable.
- Ne pas installer Node avec l'installateur classique en plus de nvm.