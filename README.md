## Installation

```bash
npm install --legacy-peer-deps
```

## Démarrage

1. Lancer Docker (MongoDB + MailHog) :
```bash
docker-compose up -d
```

2. Lancer le serveur :
```bash
npm run start:dev
```

Documentation Swagger : http://localhost:3000/api

## Utilisation

1. **Créer un compte** : `POST /auth/register`
2. **Vérifier l'email** : Aller sur MailHog (http://localhost:8025) pour récupérer le code, puis `POST /auth/verify-email`.
3. **Se connecter** : `POST /auth/login`. Un code 2FA est envoyé.
4. **Valider le 2FA** : Récupérer le code sur MailHog, le valider via `POST /auth/2fa` et copier l'access_token.
5. **Swagger** : Cliquer sur "Authorize" en haut à droite et coller le token.
6. **Actions** :
   - Créer : `POST /pokemons`
   - Lister : `GET /pokemons`
   - Supprimer : `DELETE /pokemons/:id`

## Test Admin

Un admin est créé automatiquement :
- Email : admin@pokemon.com
- Password : admin123

Se connecter avec ces logs, valider le 2FA et tester la route `/pokemons/admin/all`.

## Ports
- API : 3000
- MongoDB : 27017
- MailHog UI : 8025
- SMTP : 1025

## Stack
NestJS, MongoDB, JWT, Swagger, MailHog.
