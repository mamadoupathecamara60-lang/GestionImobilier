# 🏢 ImmoGuinée SaaS — Gestion Locative & Immobilière (PWA & Android APK)

Plateforme SaaS B2B/B2C multi-tenant conçue pour le marché immobilier guinéen (**Conakry** : Kipé, Lambanyi, Kaloum, Sonfonia, Coyah, Dubréka) et la **diaspora guinéenne**. 

Elle permet aux propriétaires et aux agences/démarcheurs de gérer leurs biens immobiliers en toute transparence, d'automatiser le recouvrement des loyers via **Mobile Money**, de suivre les avances sur loyer et d'envoyer des quittances PDF certifiées par **WhatsApp / SMS**, même avec une connexion internet instable (**Offline-First**).

---

## 🎯 Objectifs du Projet

* **Transparence pour la Diaspora** : Suivi en temps réel des encaissements (GNF avec conversion indicative EUR/USD), du taux d'occupation et validation des devis de réparation à distance.
* **Adapté aux réalités locales (Guinée)** : Gestion native des **avances sur loyer** (3, 6, 12 mois) avec alertes automatiques avant épuisement, et suivi des compteurs prépayés **EDG** (électricité) et factures **SEG** (eau).
* **Résilience Réseau (Offline-First)** : Saisie des paiements espèces, relevés de compteurs et états des lieux hors-ligne sur le terrain, avec synchronisation automatique dès le retour de la 3G/4G.
* **Multi-plateforme léger** : Application Web Progressive (PWA) compilée en application mobile native Android (`.apk`) via **html2apk**.

---

## 🛠️ Stack Technique

* **Frontend & Mobile (APK)** :
  * HTML5 sémantique, CSS3, JavaScript Vanilla (ES6+ modulaire)
  * **Bootstrap 5** & Bootstrap Icons (interface Mobile-First)
  * Architecture SPA légère (Hash Routing `#/dashboard`) compatible WebView Android
  * Stockage local **IndexedDB** (synchronisation Offline-First)
  * Compilation Android via **html2apk**
* **Backend (API REST)** :
  * Node.js (Express / NestJS) ou PHP / Laravel
  * Authentification sécurisée JWT + Refresh Tokens & RBAC (Contrôle d'accès par rôle)
  * Tâches planifiées (Cron Jobs) pour les alertes d'échéance et relances
* **Base de Données & Stockage** :
  * PostgreSQL (ORM Prisma) ou MySQL
  * Stockage compatible S3 (Cloudflare R2 / AWS S3) pour les justificatifs, photos et quittances PDF
* **Intégrations Tierces (Guinée & International)** :
  * **Paiements** : Djomy, PayCard, Orange Money Guinée, MTN MoMo
  * **Notifications** : Passerelle SMS locale (Nimba SMS) & WhatsApp Business Cloud API

---

## 👥 Rôles & Permissions (RBAC)

| Rôle | Description & Accès |
| :--- | :--- |
| **`SUPER_ADMIN`** | Administration globale du SaaS, gestion des plans d'abonnement et suivi des commissions. |
| **`PROPRIETAIRE`** | Vue financière (encaissé vs attendu), validation/refus des devis de maintenance, consultation du journal d'audit. |
| **`GESTIONNAIRE`** | Gestion terrain (agences/démarcheurs) : encaissements, états des lieux, soumission de devis, relevés EDG/SEG. |
| **`LOCATAIRE`** | Portail léger sans installation : consultation du bail, paiement Mobile Money, téléchargement des quittances PDF, signalement de pannes. |

---

## 🚀 Fonctionnalités Clés (MVP)

1. **Parc Immobilier & Baux avec Avances** : Gestion des immeubles, cours communes, villas et magasins. Calcul automatique des périodes d'avance et alertes à J-30.
2. **Encaissements & Quittances PDF** : Paiement Mobile Money ou saisie espèces avec preuve photo. Génération automatique d'une quittance PDF avec **QR Code anti-fraude** et envoi via WhatsApp/SMS.
3. **Tableau de Bord "Diaspora" & Audit Log** : Historique immuable et horodaté de toutes les opérations financières et modifications effectuées par les gestionnaires.
4. **Charges (EDG / SEG) & Maintenance** : Tickets d'incidents avec photos et circuit d'approbation des devis artisans par le propriétaire.
5. **Monétisation SaaS** : Plans *Freemium* (jusqu'à 2 biens), *Pro* (3 à 15 biens — 150 000 GNF / 15 €) et *Agence* (Illimité — 500 000 GNF / 50 €).

---

## 📂 Structure du Projet Frontend (Compatible `html2apk`)

```text
/
├── index.html              # Point d'entrée unique (SPA)
├── manifest.json           # Configuration PWA
├── sw.js                   # Service Worker (cache & mode hors-ligne)
├── css/
│   ├── bootstrap.min.css   # Bootstrap 5 local (pour fonctionnement offline)
│   └── style.css           # Styles personnalisés Mobile-First
├── js/
│   ├── app.js              # Routeur SPA (#/) et initialisation
│   ├── db-offline.js       # Gestion IndexedDB & file de synchronisation
│   ├── api.js              # Client HTTP (Fetch + JWT)
│   └── modules/            # Logique métier (baux, paiements, dashboard, edg-seg)
└── assets/
    ├── icons/              # Icônes PWA et APK
    └── img/                # Ressources graphiques locales
```

---

## ⚙️ Installation & Lancement en Local

### 1. Cloner le dépôt
```bash
git clone https://github.com
cd EXERCICE_EN_PROGRAMMATION
```

### 2. Lancer le Frontend
Comme le projet repose sur **HTML5, CSS3, JS Vanilla et Bootstrap** avec des chemins relatifs (`./`), aucun outil de build complexe n'est requis :
* Ouvrez simplement `index.html` avec l'extension **Live Server** de VS Code ou via un serveur local léger :
```bash
npx serve .
```

### 3. Compiler en application Android (`.apk`) avec `html2apk`
1. Vérifiez que tous les liens vers les scripts, feuilles de style et images utilisent des **chemins relatifs** (`./css/...`, `./js/...`).
2. Assurez-vous que l'URL de votre API Backend dans `js/api.js` pointe vers votre serveur en ligne (HTTPS) avec le **CORS** activé.
3. Importez le dossier du projet dans **html2apk**, activez les permissions **Internet**, **Caméra** et **Stockage**, puis générez votre fichier `.apk`.

---

## 📄 Licence

Ce projet est développé dans le cadre d'un exercice de programmation et de conception d'architecture SaaS. Tous droits réservés.
