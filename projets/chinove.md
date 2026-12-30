# Chinove

Radar d'achat pour revendeurs de seconde main. En ligne sur [chinove.com](https://chinove.com) depuis le 12 décembre 2026.

![Page d'accueil de Chinove](../images/chinove.png)

## Le problème

Je revends moi-même sur Vinted. Le moment risqué, c'est l'achat : est-ce que cet article va se vendre, et jusqu'à quel prix puis-je monter ? Sans données, on achète au feeling et une partie du stock dort.

## La solution

Chinove note chaque marque de 0 à 100 et donne un verdict : Acheter, Surveiller ou Éviter. Un indice de confiance accompagne la note, parce qu'un score calculé sur cinq annonces ne vaut pas grand-chose. Un simulateur donne aussi le prix d'achat maximum selon la marge visée.

## Comment ça marche

```mermaid
flowchart LR
    A["Extension Chrome<br>des membres volontaires"] --> B["Workflow n8n<br>contrôle et hachage"]
    B --> C[("Supabase<br>observations")]
    C --> D["Calcul des scores<br>toutes les heures"]
    D --> E["Application React<br>radar, scan, simulateur"]
```

L'application est en React et TypeScript, hébergée sur Vercel. La base Supabase est dans l'Union européenne.

## Mes choix

- La collecte est annoncée aux membres, qui l'activent eux-mêmes et peuvent l'arrêter. J'ai écarté l'idée d'une collecte cachée.
- Les identifiants d'annonces sont hachés et les observations sont supprimées au bout de 3 mois.
- L'application n'a pas accès aux observations brutes, seulement aux résultats agrégés.

## Les limites

La qualité du radar dépend du volume de données, donc du nombre de membres. Le projet dépend aussi d'une plateforme tierce, dont les conditions encadrent strictement la collecte de données. C'est le principal risque du projet. Je n'ai pas encore assez de recul pour publier des chiffres d'usage.

## Mon rôle

Fondateur et chef de projet produit : idée, cadrage, règles de calcul, tests et mise en ligne. Développement avec Claude Code, après un premier prototype sur Lovable.
