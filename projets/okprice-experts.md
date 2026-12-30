# Okprice Experts

Marketplace qui relie des PME et ETI à des experts IA. L'application est [en ligne](https://okprice-experts.vercel.app), au stade du pré-lancement.

![Page d'accueil d'Okprice Experts](../images/okprice-experts.png)

## Le problème

Une PME qui veut se lancer dans l'IA sait rarement à qui s'adresser, ni comment juger la compétence d'un prestataire.

## La solution

Les experts déposent une candidature en 5 étapes, qu'un administrateur valide ou refuse. Seuls les profils validés apparaissent dans l'annuaire. Les entreprises ont leur propre espace.

La suite prévue est le dépôt d'un besoin et la mise en relation.

## Technique

Next.js, TypeScript, Tailwind CSS, Supabase et Vercel.

Il y a trois rôles (entreprise, expert, administrateur) et les droits sont appliqués par la base elle-même, avec les règles d'accès de Supabase. Une erreur dans l'interface ne suffit donc pas à exposer les données d'un autre compte. Un script vérifie ces règles avec des comptes de test : 34 contrôles, tous réussis.

## Automatisation

La marketplace s'engage à répondre sous 48 h. J'ai conçu un workflow n8n qui prévient sur Telegram quand l'échéance approche. [Il est publié ici](../exemples/n8n-alerte-48h/).

## Mon rôle

Projet né pendant ma formation IA Product Builder (Uncode School). J'ai défini le modèle économique, le périmètre du MVP et les règles d'accès, puis développé avec Claude Code.
