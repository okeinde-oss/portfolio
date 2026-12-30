# Une équipe d'agents IA pour mes candidatures

Projet personnel, installé sur mon ordinateur avec [Paperclip](https://github.com/paperclipai/paperclip), un outil open source d'orchestration d'agents.

## Le problème

Bien répondre à une offre prend du temps : l'analyser, adapter le CV, écrire la lettre, relire, préparer l'entretien. Avec un seul assistant, les étapes se mélangent et la relecture est complaisante.

## La solution

J'ai réparti le travail entre plusieurs agents, pilotés par un manager.

```mermaid
flowchart LR
    O(("Offre reçue")) --> A["Analyste<br>étudie l'offre"]
    A --> V1{"Je postule ?"}
    V1 -- Non --> F(("Offre classée"))
    V1 -- Oui --> R["Rédacteur<br>adapte CV et lettre"]
    R --> C["Recruteur critique<br>relit et corrige"]
    C --> V2{"Je valide l'envoi ?"}
    V2 -- Non --> R
    V2 -- Oui --> E(("J'envoie"))
```

L'équipe compte un manager et sept agents spécialisés. En plus de ceux du schéma, un agent cherche les offres, un autre se renseigne sur l'entreprise et un troisième tient le tableau de suivi. Le dernier, un coach d'entretien, est configuré mais n'a pas encore servi.

## Mes choix

- Aucun message ne part sans mon accord. Je valide deux fois : avant de postuler, puis avant l'envoi.
- Tous les agents partent du même profil de référence, et le relecteur vérifie que chaque affirmation y figure. C'est ma protection contre les expériences inventées. Il a déjà fait retirer d'un CV un chiffre qui n'était pas dans le profil.
- Le modèle dépend de la tâche : un modèle plus léger pour piloter et analyser, un plus puissant pour rédiger et critiquer.
