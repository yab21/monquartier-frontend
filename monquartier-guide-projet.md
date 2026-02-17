# 🏘️ MonQuartier — Guide Complet du Projet

> Annuaire local de services pour les habitants d'une commune  
> **Objectif :** Rendre service ET générer des revenus à terme

---

## 📋 Résumé du Projet

**Problème résolu :** Quand on déménage dans une nouvelle commune, il est difficile de savoir quels commerces et services existent localement. On est obligé d'appeler à l'aveugle ou de chercher sans trouver.

**Solution :** Une application web où les commerçants s'inscrivent eux-mêmes, et où les habitants cherchent un service par catégorie et contactent directement le commerce via téléphone, email ou WhatsApp. Les commerçants disposent également d'un espace communautaire (forum) pour échanger entre eux.

**Portée géographique :** Une seule commune (extensible ensuite)  
**Contacts disponibles :** Téléphone · Email · WhatsApp

---

## 🎯 Fonctionnalités Clés

### Côté Habitants (visiteurs)
- Recherche par mot-clé ou catégorie
- Consultation des fiches commerces (nom, description, horaires, contacts)
- Contact direct via téléphone, email ou WhatsApp
- Filtre "ouvert maintenant"

### Côté Commerçants (inscrits)
- Formulaire d'inscription en autonomie
- Création et gestion de leur fiche
- Modification de leurs infos à tout moment
- Fiche visible après validation par l'admin
- Accès à un espace communautaire (forum par sujets) pour échanger avec d'autres commerçants

### Côté Administrateur (toi)
- Validation des nouvelles inscriptions
- Suspension / suppression d'un commerce
- Gestion des catégories
- Tableau de bord simple

---

## 🗂️ Catégories de Services Suggérées

| Emoji | Catégorie | Exemples |
|-------|-----------|---------|
| 🍞 | Alimentation | Boulangerie, épicerie, primeur, boucherie |
| 🍽️ | Restauration | Restaurant, traiteur, pizzeria, snack |
| 👗 | Mode & Vêtements | Boutiques, friperies, cordonnerie |
| 🏠 | Maison & Déco | Quincaillerie, meubles, électroménager |
| 💇 | Beauté & Bien-être | Coiffeur, esthéticienne, spa |
| 🔧 | Artisans | Plombier, électricien, menuisier |
| 🏥 | Santé | Médecin, pharmacie, kiné, dentiste |
| 🚗 | Automobile | Garage, lavage auto |
| 🐾 | Animaux | Vétérinaire, toilettage, animalerie |
| 🎨 | Loisirs & Culture | Salle de sport, association, cours |
| 🛒 | Supermarchés | Grande et moyenne surface |
| 📚 | Éducation | Cours particuliers, auto-école |

---

## 🏗️ Architecture Technique Recommandée

### Stack technique

| Couche | Technologie | Pourquoi |
|--------|-------------|---------|
| Frontend | Next.js 15 (App Router) + Tailwind CSS + shadcn/ui | SSR/SSG pour le SEO, composants modernes, responsive natif |
| Backend | NestJS (API REST séparée) | Architecture modulaire, TypeScript, réutilisable pour l'app mobile future |
| ORM | Prisma | Typage, migrations, DX excellente |
| Base de données | PostgreSQL (Supabase ou Neon) | Recherche full-text native, requêtes relationnelles, tier gratuit généreux |
| Authentification | Passport.js + JWT (via NestJS) | Gestion des rôles (admin, commerçant, visiteur) |
| Hébergement front | Vercel | Gratuit, optimisé pour Next.js, HTTPS automatique |
| Hébergement back | Render ou Railway | Gratuit au départ, déploiement simple |
| Paiements | Mobile Money (à intégrer plus tard) | Orange Money, MTN MoMo, Wave, Flutterwave selon le pays |

**Coût de départ : 0 €** — les tiers gratuits de Vercel, Render/Railway et Supabase/Neon sont largement suffisants pour démarrer.

### Structure du backend NestJS

```
src/
├── auth/              → inscription, login, JWT, guards
│   ├── guards/        → RolesGuard, JwtGuard
│   └── strategies/    → JWT strategy
├── commerces/         → CRUD fiches, recherche, filtre
├── categories/        → gestion des catégories
├── forum/             → sujets et messages du forum commerçants
├── admin/             → validation, suspension, dashboard
├── users/             → profils commerçants
├── common/            → filtres, interceptors, DTOs partagés
└── prisma/            → service Prisma
```

---

## 🗃️ Structure de la Base de Données

### Collection `commerces`
```json
{
  "id": "auto-généré",
  "nom": "Boulangerie du Centre",
  "description": "Pains artisanaux, viennoiseries, sandwichs.",
  "categorie": "alimentation",
  "adresse": "12 Rue de la Paix",
  "telephone": "+33612345678",
  "email": "contact@boulangerie.fr",
  "whatsapp": "+33612345678",
  "horaires": {
    "lundi":    { "ouvert": true,  "debut": "07:00", "fin": "19:30" },
    "mardi":    { "ouvert": true,  "debut": "07:00", "fin": "19:30" },
    "mercredi": { "ouvert": true,  "debut": "07:00", "fin": "19:30" },
    "jeudi":    { "ouvert": true,  "debut": "07:00", "fin": "19:30" },
    "vendredi": { "ouvert": true,  "debut": "07:00", "fin": "20:00" },
    "samedi":   { "ouvert": true,  "debut": "07:00", "fin": "13:00" },
    "dimanche": { "ouvert": false }
  },
  "plan": "gratuit",
  "valide": true,
  "statut": "actif",
  "date_inscription": "2025-02-17T10:00:00Z",
  "proprietaire_uid": "uid_firebase"
}
```

### Collection `utilisateurs`
```json
{
  "uid": "uid_firebase",
  "nom": "Jean Martin",
  "email": "jean@boulangerie.fr",
  "role": "commercant",
  "commerce_id": "id_du_commerce",
  "date_creation": "2025-02-17T10:00:00Z"
}
```

### Table `forum_sujets`
```json
{
  "id": "auto-généré",
  "titre": "Horaires d'été : comment vous organisez-vous ?",
  "contenu": "Bonjour à tous, je me demandais comment...",
  "auteur_uid": "uid_commercant",
  "categorie": "general",
  "date_creation": "2025-03-10T14:00:00Z",
  "nb_reponses": 5
}
```

### Table `forum_messages`
```json
{
  "id": "auto-généré",
  "sujet_id": "id_du_sujet",
  "contenu": "Chez nous, on ferme une heure plus tôt en été.",
  "auteur_uid": "uid_commercant",
  "date_creation": "2025-03-10T15:30:00Z"
}
```

---

## 📄 Pages de l'Application

| Page | URL | Description |
|------|-----|-------------|
| Accueil | `/` | Recherche, catégories, derniers inscrits |
| Résultats | `/services` | Liste filtrée des commerces |
| Fiche commerce | `/commerce/:id` | Détail + boutons de contact |
| Inscription | `/inscrire` | Formulaire multi-étapes pour commerçants |
| Espace commerçant | `/mon-espace` | Gérer sa fiche |
| Administration | `/admin` | Valider, suspendre, gérer |
| Communauté | `/communaute` | Forum d'échange entre commerçants |

---

## 🔗 Implémentation des Boutons de Contact

```html
<!-- Téléphone -->
<a href="tel:+33612345678">📞 Appeler</a>

<!-- Email -->
<a href="mailto:contact@commerce.fr">✉️ Envoyer un email</a>

<!-- WhatsApp -->
<a href="https://wa.me/33612345678">💬 WhatsApp</a>
```

> **Astuce WhatsApp :** Supprimer le `+` et le `0` initial du numéro français.
> Ex : `+33 6 12 34 56 78` → `https://wa.me/33612345678`

---

## 💰 Monétisation — Stratégie Progressive

### Phase 1 : Gratuit total (mois 1 à 3)
**Objectif :** Remplir la plateforme, créer de la valeur, gagner la confiance.

- Inscription **100% gratuite** pour tous les commerces
- Pas de limite de fonctionnalités
- Ton seul investissement : le temps de démarcher

> ⚠️ Ne jamais faire payer au départ. Une plateforme vide ne vaut rien. La valeur vient du nombre de commerces inscrits.

---

### Phase 2 : Offre Freemium (mois 4 à 6)
Introduire discrètement un système de plans, **sans retirer les avantages** aux inscrits gratuits.

| Fonctionnalité | Gratuit | Premium (ex: 9€/mois) |
|---|---|---|
| Fiche de base | ✅ | ✅ |
| Téléphone, email, WhatsApp | ✅ | ✅ |
| Apparaître dans les résultats | ✅ | ✅ **en tête de liste** |
| Badge "Commerce Vérifié" | ❌ | ✅ |
| Mise en avant sur la page d'accueil | ❌ | ✅ |
| Logo / photos du commerce | ❌ | ✅ |
| Statistiques de visibilité | ❌ | ✅ |

---

### Phase 3 : Revenus complémentaires (à partir du mois 6)

| Source | Description | Revenu estimé |
|--------|-------------|---------------|
| **Abonnement Premium** | 9 €/mois par commerce | 10 commerces = 90 €/mois |
| **Bannière publicitaire** | Espace vendu à un commerce local | 30–80 €/mois |
| **Pack lancement** | 3 mois premium à tarif réduit | Trésorerie rapide |
| **Extension à d'autres communes** | Répliquer le modèle | Multiplication des revenus |

---

## 📣 Stratégie pour Attirer les Commerces — Sans Réseau Local

Tu n'as pas encore de réseau local. Voici la méthode la plus efficace pour démarrer.

### Étape 1 — Construire la crédibilité avant de démarcher (semaine 1-2)

Avant d'aller voir un commerce, tu dois avoir quelque chose à montrer :
- [ ] Le site est en ligne (même avec 0 commerce)
- [ ] Une page d'accueil propre et professionnelle
- [ ] Un lien que tu peux envoyer ou montrer sur ton téléphone
- [ ] Un nom de domaine simple (ex: `monquartier-[nomcommune].fr`, ~10€/an)

---

### Étape 2 — Les 5 premiers commerces : la méthode porte-à-porte

C'est la méthode la plus efficace quand on n'a pas de réseau. Elle est simple mais demande du courage.

**Script de présentation (30 secondes) :**

> *"Bonjour, je m'appelle [Prénom]. Je viens de créer un site gratuit pour que les habitants de [Commune] trouvent facilement les commerces locaux. Je propose aux commerçants d'y ajouter leur fiche gratuitement. Ça prend 5 minutes et ça vous apporte de la visibilité. Est-ce que je peux vous montrer ?"*

**Conseils terrain :**
- Aller le matin en semaine (les commerçants sont moins chargés)
- Commencer par les commerces que tu fréquentes déjà (tu es client = lien de confiance)
- Avoir le formulaire d'inscription ouvert sur ton téléphone
- Proposer de remplir la fiche **pour eux** sur place (enlève la friction)
- Objectif : **5 commerces en 1 semaine**

---

### Étape 3 — Effet boule de neige (semaine 3-4)

Une fois 5 commerces inscrits :
- Retourne voir d'autres commerces en disant *"La boulangerie du centre est déjà inscrite"*
- La preuve sociale est le meilleur argument commercial
- Demande à tes 5 premiers inscrits s'ils connaissent d'autres commerçants intéressés

---

### Étape 4 — Canaux digitaux gratuits

En parallèle du porte-à-porte, utilise ces canaux sans rien dépenser :

| Canal | Action |
|-------|--------|
| **Facebook** | Rejoindre les groupes locaux de la commune et partager le site |
| **Nextdoor** | Réseau social de quartier — très efficace pour ce type de projet |
| **Instagram** | Créer un compte `@monquartier_[commune]`, poster les fiches des commerces |
| **Google** | Créer une fiche Google My Business pour la plateforme elle-même |
| **Mairie** | Envoyer un email — ils ont souvent une newsletter ou des réseaux sociaux |

---

### Étape 5 — Approcher la Mairie (même sans contact préalable)

La mairie est un levier puissant. Voici comment les approcher à froid.

**Email type à envoyer :**

> **Objet : Annuaire numérique gratuit pour les commerces de [Commune]**
>
> Madame, Monsieur,
>
> Je suis habitant(e) de [Commune] et j'ai créé une plateforme web gratuite permettant aux résidents de trouver facilement les commerces et services locaux.
>
> Le site est accessible à l'adresse : [lien]
>
> L'inscription est entièrement gratuite pour les commerçants. Je serais ravi(e) de vous présenter le projet et d'explorer une collaboration ou une communication auprès des commerçants locaux.
>
> Cordialement,
> [Prénom Nom] — [Téléphone]

**Ce que la mairie peut faire pour toi :**
- Mentionner le site dans leur bulletin municipal
- Partager sur leur page Facebook officielle
- Te mettre en contact avec l'association des commerçants locale

---

## 📅 Plan de Lancement — 90 Jours

### Mois 1 : Construire & Lancer
| Semaine | Actions |
|---------|---------|
| S1 | Créer le site, choisir le nom de domaine, mettre en ligne |
| S2 | Démarcher les 5 premiers commerces en porte-à-porte |
| S3 | Créer les réseaux sociaux, rejoindre les groupes Facebook locaux |
| S4 | Envoyer l'email à la mairie, continuer le démarchage |

### Mois 2 : Croître
| Semaine | Actions |
|---------|---------|
| S5-S6 | Objectif : 20 commerces inscrits |
| S7-S8 | Premier post de présentation sur Nextdoor et Facebook |

### Mois 3 : Stabiliser & Préparer la monétisation
| Semaine | Actions |
|---------|---------|
| S9-S10 | Objectif : 40 commerces inscrits |
| S11 | Annoncer l'arrivée d'un plan Premium (sans obliger) |
| S12 | Premiers commerces contactés pour passer en Premium |

---

## ✅ Checklist de Démarrage

### Technique
- [ ] Créer les comptes Vercel, Supabase/Neon et Render/Railway (tous gratuits)
- [ ] Acheter un nom de domaine (OVH, Namecheap, ~10€/an)
- [ ] Mettre le site en ligne
- [ ] Tester le formulaire d'inscription de bout en bout
- [ ] Tester les boutons de contact (téléphone, email, WhatsApp)
- [ ] Vérifier que le site s'affiche bien sur mobile

### Contenu
- [ ] Rédiger une page "À propos" expliquant le projet
- [ ] Créer les catégories de base (6 maximum au départ)
- [ ] Ajouter 2-3 fausses fiches de démonstration pour montrer le résultat aux commerçants

### Lancement
- [ ] Créer une page Facebook pour la plateforme
- [ ] Rejoindre les groupes Facebook locaux
- [ ] Créer un compte Nextdoor
- [ ] Rédiger l'email pour la mairie
- [ ] Préparer ton script de présentation porte-à-porte
- [ ] Démarcher les 5 premiers commerces

### Monétisation (mois 3+)
- [ ] Définir les avantages du plan Premium
- [ ] Intégrer un provider Mobile Money (Orange Money, MTN MoMo, Wave ou Flutterwave selon le pays)
- [ ] Contacter les premiers candidats Premium parmi les inscrits actifs

---

## ⚠️ Erreurs à Éviter

| Erreur | Pourquoi c'est un problème | Solution |
|--------|---------------------------|---------|
| Faire payer dès le début | Personne ne paie pour une plateforme vide | Gratuit au moins 3 mois |
| Attendre d'avoir un site parfait | Le perfectionnisme bloque le lancement | Lancer avec 80%, améliorer ensuite |
| Cibler les grandes enseignes | Elles ont déjà Google Maps, elles ne s'inscriront pas | Cibler les petits indépendants en priorité |
| Trop de catégories au départ | La plateforme semble vide dans chaque catégorie | Commencer avec 5-6 catégories max |
| Oublier le mobile | 80% des gens cherchent sur leur téléphone | Tester chaque page sur smartphone |

---

## 🔮 Évolutions Futures (Après le Lancement)

- **Système d'avis** — les habitants notent et commentent les commerces
- **Notifications** — alertes quand un nouveau commerce s'inscrit dans une catégorie favorite
- **Application mobile** — version iOS et Android une fois la version web validée
- **Expansion** — ouvrir à d'autres communes avec le même modèle
- **Promotions** — les commerçants publient des offres spéciales visibles sur la plateforme

---

*Document créé le 17 février 2026 — MonQuartier Project Guide v1.0*
