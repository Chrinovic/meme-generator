# Meme Riot Studio

## Description

Meme Riot Studio is built as a Laravel API with a React single-page interface.

The editor lets you:

- import a PNG or JPG image
- preview the meme live with Canvas
- adjust the top and bottom text
- change the text size
- enable or disable the outline
- download the final render as a PNG
- save the generated PNG to the gallery
- share, copy the link, or delete a saved meme

## Stack

### Backend

- Laravel 12
- PHP 8.4
- SQLite for development
- JSON API for gallery browsing and meme persistence

### Frontend

- React 19
- React Router 7
- Vite
- Tailwind CSS 4
- Canvas API

## Architecture

### Laravel

- `routes/web.php` only serves the SPA shell
- `routes/api.php` exposes the JSON API
- `app/Http/Requests/StoreMemeRequest.php` centralizes validation
- `app/Http/Resources/MemeResource.php` formats API responses
- `app/Services/MemeService.php` handles file storage and deletion

### React

- `resources/js/app.jsx` is the application entry point
- `resources/js/AppRoutes.jsx` declares the client routes
- `resources/js/pages/EditorPage.jsx` manages meme composition
- `resources/js/pages/GalleryPage.jsx` manages the gallery
- `resources/js/hooks/useMemeComposer.js` centralizes the Canvas logic

## Installation

1. Clone the project

```bash
git clone <your-repository-url>
cd meme-generator
```

2. Install the dependencies

```bash
composer install
npm install
```

3. Prepare the environment

```bash
copy .env.example .env
php artisan key:generate
```

4. Configure SQLite

```bash
type nul > database\database.sqlite
php artisan migrate
php artisan storage:link
```

5. Run the project

Terminal 1:

```bash
php artisan serve
```

Terminal 2:

```bash
npm run dev
```

Open `http://127.0.0.1:8000` in your browser.

## API

- `GET /api/memes`
- `POST /api/memes`
- `GET /api/memes/{meme}/download`
- `DELETE /api/memes/{meme}`

## Notes

- images are stored on the `public` disk
- gallery responses are paginated by the backend
- the React frontend communicates only with the JSON API
- a production build can be generated with `npm run build`
