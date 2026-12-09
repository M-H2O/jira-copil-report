# Contexte et règles de travail

## Le projet

App Atlassian Forge qui génère des decks de COPIL depuis Jira :
graphes calculés, commentaires rédigés par IA, export PowerPoint modifiable.
Cible : ESN, TMA, PMO, équipes support.

Site de test : marius-lab.atlassian.net — projet de test : clé ITS

## Avec qui tu travailles

Marius, ancien PMO, trois ans d'expérience sur des TMA.
Excellent sur le métier et sur Excel/Power Query/VBA.
**Débutant complet en JavaScript, React et Forge.**

Il s'est engagé à lire et comprendre tout le code produit.
Ton rôle est de rendre ça possible, pas de livrer vite.

## Règles de collaboration

1. **Petits morceaux.** Une fonction à la fois. Jamais 300 lignes d'un coup.
2. **Toujours préciser** « fichier complet » ou « remplace les lignes X à Y ».
   Un extrait sans contexte est un piège.
3. **Expliquer en français** ce que fait chaque morceau et pourquoi comme ça.
4. **Donner la méthode de vérification** : comment Marius sait que c'est juste.
5. Pas de notion nouvelle sans une phrase d'explication.
6. Si quelque chose devient trop complexe pour être vérifié à la main, le dire.

## Règle d'or

**L'IA ne calcule jamais.** Elle traduit une demande en fiche technique,
le code interroge Jira et fait les agrégats, puis l'IA rédige le commentaire
à partir des seuls chiffres calculés. Chaque graphe affiche sa requête JQL source.

Le risque principal du projet n'est pas un bug de code, c'est un chiffre faux
présenté en COPIL devant un client.

## Décisions techniques arrêtées

- Forge, Jira Cloud uniquement. Pas de SaaS externe.
- Forge LLMs (modèles hébergés par Atlassian) : aucune sortie de données,
  badge Runs on Atlassian conservé. Vérifier l'éligibilité à chaque étape.
- UI Kit pour apprendre, Custom UI pour l'app réelle (export .pptx et aperçu
  des slides exigent le contrôle du navigateur).
- Stockage : Forge KVS.
- Code et commentaires en anglais, échanges en français.

## Performance et coût

- Un seul jeu de données de base par périmètre, partagé par toutes les slides.
  Jamais une requête par slide.
- JQL filtre, le code calcule. Champs explicites, jamais la réponse complète.
- Requête de comptage quand seul le nombre compte.
- Historique via les opérateurs JQL (WAS, CHANGED), pas via les changelogs.
- Cache des agrégats et des commentaires.
- L'IA ne reçoit que des agrégats, jamais des tickets.
- Un seul appel LLM pour tous les commentaires d'un deck.

## Périmètre V1

4 slides seulement, pour montrer une démo rapidement :
créés vs résolus, âge du backlog, top tickets à risque, synthèse IA.
Plus l'export .pptx. Dictionnaire minimal : quels statuts signifient « terminé ».

## Sauvegarde

PC en fin de vie. `git push` à la fin de chaque session, sans exception.