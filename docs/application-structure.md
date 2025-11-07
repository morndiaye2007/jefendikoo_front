# Structure de l'application Jëfandikoo

```mermaid
graph TD
    A[Application Jëfandikoo] --> B[Page d'accueil]
    A --> C[Authentification]
    A --> D[Objets]
    A --> E[Profil utilisateur]
    
    B --> B1[Logo et slogan]
    B --> B2[Bouton "Commencer"]
    B --> B3[Connexion/Inscription]
    
    C --> C1[Formulaire de connexion]
    C --> C2[Formulaire d'inscription]
    C --> C3[Authentification Google/Facebook]
    
    D --> D1[Liste des objets]
    D --> D2[Détail d'un objet]
    D --> D3[Ajout d'un objet]
    
    D1 --> D1A[Barre de recherche]
    D1 --> D1B[Filtres]
    D1 --> D1C[Carte/liste d'objets]
    
    D2 --> D2A[Photos de l'objet]
    D2 --> D2B[Description]
    D2 --> D2C[Localisation]
    D2 --> D2D[Propriétaire]
    D2 --> D2E[Boutons d'action]
    
    D3 --> D3A[Formulaire d'ajout]
    D3 --> D3B[Champs obligatoires]
    D3 --> D3C[Bouton "Publier"]
    
    E --> E1[Informations du profil]
    E --> E2[Objets prêtés]
    E --> E3[Réservations en cours]
    E --> E4[Historique]
```