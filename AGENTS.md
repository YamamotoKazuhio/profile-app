# AGENTS instructions for profile-app

## Purpose
This repository is a Laravel 12 application with an Inertia React frontend and Tailwind CSS. This file helps AI agents understand the repo layout, development commands, and formatting expectations.

## Key information
- Backend: `app/`, `routes/`, `database/`, `resources/views/`
- Frontend: `resources/js/`, `resources/css/`
- Database migrations and seeders are in `database/migrations/` and `database/seeders/`
- Controllers are in `app/Http/Controllers/`
- Models are in `app/Models/`
- React pages and components live under `resources/js/Pages/`
- The main route definitions are in `routes/web.php` and `routes/auth.php`

## Build and development commands
- `composer install`
- `npm install`
- `npm run build`
- `npm run dev`
- `composer setup` (project setup script)
- `composer test` or `php artisan test`
- `php artisan serve`

## Formatting and style
- PHP formatting should use Laravel Pint: `./vendor/bin/pint` or `composer exec --quiet pint`
- No explicit Prettier/ESLint configuration was found in the repository
- Keep React/JSX style consistent with existing `resources/js/` code
- Preserve Tailwind class order and the current component structure when editing frontend views

## Important repo conventions
- This is a Laravel application scaffold; avoid breaking framework conventions such as route registration, middleware bindings, and Eloquent model conventions
- Use named routes when available and respect Inertia page structure
- Avoid adding new global JS build tools unless required by the existing Vite-based setup

## Notes for AI code completion
- Prefer Laravel idioms: `Request` validation, Eloquent relationships, policies, and route model binding
- Prefer Inertia conventions in frontend pages and use the existing React page structure
- Do not assume a JS formatter other than the default repository style; only use Pint for PHP
- If adding scripts or docs, keep them aligned with the existing Laravel / Vite setup
