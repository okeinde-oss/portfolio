# Alerte avant dépassement des 48 h

Workflow n8n conçu pour [Okprice Experts](../../projets/okprice-experts.md), qui s'engage à répondre aux entreprises sous 48 h.

```mermaid
flowchart LR
    A(("Chaque heure<br>de 8 h à 22 h")) --> B["Lire les besoins sans réponse<br>depuis 36 h"]
    B --> C["Trier et préparer<br>le message"]
    C --> D["Envoyer l'alerte<br>Telegram"]
```

Le workflow signale une demande deux fois au maximum : quand il reste moins de 12 h, puis quand l'échéance est dépassée. Il garde en mémoire les alertes déjà envoyées, sinon le même message reviendrait toutes les heures. S'il n'y a rien à signaler, il n'envoie rien.

Le fichier [`alerte-48h.workflow.ts`](alerte-48h.workflow.ts) est au format n8n-as-code, qui décrit les workflows n8n en TypeScript. Les identifiants ont été remplacés par des valeurs `A_REMPLACER`.

Pour le réutiliser, il faut une table Supabase `requests` avec les colonnes `id`, `ref`, `title`, `offer`, `status`, `created_at` et `sla_due_at`, ainsi qu'un bot Telegram.
