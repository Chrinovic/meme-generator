# Meme Riot Studio

## Description

Meme Riot Studio est maintenant structuré comme une application Laravel API + React SPA.

L’éditeur permet de :

- importer une image PNG ou JPG
- générer le rendu du mème en direct via Canvas
- ajuster le texte haut et bas
- changer la taille du texte
- activer ou désactiver le contour
- télécharger le rendu final en PNG
- sauvegarder le PNG généré dans la galerie
- partager, copier le lien ou supprimer un mème enregistré

## Stack

### Backend

- Laravel 12
- PHP 8.4
- SQLite en développement
- API JSON pour la galerie et l’enregistrement

### Frontend

- React 19
- React Router
- Vite
- Tailwind CSS 4
- HTML5 Canvas API

## Architecture

### Laravel

- `routes/web.php` sert uniquement le shell SPA
- `routes/api.php` expose l’API JSON
- `app/Http/Requests/StoreMemeRequest.php` centralise la validation
- `app/Http/Resources/MemeResource.php` formate les réponses API
- `app/Services/MemeService.php` gère le stockage et la suppression

### React

- `resources/js/app.jsx` démarre l’application
- `resources/js/App.jsx` déclare les routes client
- `resources/js/pages/EditorPage.jsx` gère la composition du mème
- `resources/js/pages/GalleryPage.jsx` gère la galerie
- `resources/js/hooks/useMemeComposer.js` centralise la logique Canvas

## Installation

1. Cloner le projet

```bash
git clone <url-du-repo>
cd meme-generator
```

2. Installer les dépendances

```bash
composer install
npm install
```

3. Préparer l’environnement

```bash
copy .env.example .env
php artisan key:generate
```

4. Configurer SQLite

```bash
type nul > database\database.sqlite
php artisan migrate
php artisan storage:link
```

5. Lancer le projet

Terminal 1 :

```bash
php artisan serve
```

Terminal 2 :

```bash
npm run dev
```

Application disponible sur `http://localhost:8000`

## API

- `GET /api/memes`
- `POST /api/memes`
- `GET /api/memes/{meme}/download`
- `DELETE /api/memes/{meme}`

## Notes

- les images sont stockées sur le disque `public`
- les réponses de galerie sont paginées côté backend
- le frontend React consomme uniquement l’API JSON
- un build de production peut être généré avec `npm run build`
