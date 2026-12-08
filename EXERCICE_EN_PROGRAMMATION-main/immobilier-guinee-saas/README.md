# immobilier-guinee-saas

Prototype frontend de gestion locative mobile-first pour la Guinée, construit en HTML5, CSS, JavaScript Vanilla et Bootstrap 5.

## Fonctionnalités présentes

- Tableau de bord : biens, locataires, encaissements du mois, occupation et impayés.
- Gestion locale des biens immobiliers et des locataires.
- Enregistrement des encaissements en GNF : espèces, Orange Money, MTN MoMo ou virement.
- Export CSV de l’historique des paiements.
- Navigation SPA par hash (`#/dashboard`, `#/properties`, `#/tenants`, `#/payments`).
- Sauvegarde des données sur l’appareil avec `localStorage`.
- Shell PWA et service worker pour le cache de base lorsqu’il est servi en HTTPS.
- Mise en page responsive, adaptée au mobile et aux WebViews Android.

## Lancer le prototype

Le projet ne nécessite aucune compilation. Pour le tester, ouvrez `index.html` dans un navigateur. Pour tester la PWA et le service worker, servez le dossier via un serveur HTTP local ou un hébergement HTTPS. Les polices et Bootstrap sont chargés depuis un CDN et nécessitent une connexion internet.

Exemple avec Python :

```bash
python -m http.server 8080
```

Puis ouvrez `http://localhost:8080/immobilier-guinee-saas/`.

## À savoir

Cette version est un prototype frontend : les données restent sur l’appareil et ne sont pas synchronisées entre utilisateurs. Elle ne contient pas encore d’API, d’authentification, de base de données serveur, de paiement Mobile Money réel, de génération PDF/QR ni d’envoi SMS/WhatsApp. Ne pas utiliser pour des données réelles ou des opérations financières en production.

Pour le mode hors ligne, l’application conserve les données déjà saisies dans `localStorage`. Une file de synchronisation multi-appareils avec IndexedDB, API sécurisée et idempotence reste à développer.

## Structure

```text
immobilier-guinee-saas/
├── index.html
├── manifest.json
├── sw.js
├── css/
│   └── style.css
└── js/
    └── app.js
```
