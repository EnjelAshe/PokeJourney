# PokeJourney: A Trainer's Journey

Final project for IT 110 (Web Systems and Technologies).

PokeJourney is a single-page web app that tells the story of a trainer travelling through three Pokemon regions (Kanto, Johto and Hoenn). Data comes from the public PokeAPI. Logged-in users can save Pokemon to a personal favorites list, write notes about them, edit those notes and remove them.

Repository: https://github.com/EnjelAshe/PokeJourney
Author: Uramae Chiu (solo project)

---

## Features

- Narrative page with an introduction and three ordered chapters (Kanto, Johto, Hoenn), each with its own colors, story text and transition text
- Data fetched from PokeAPI using Laravel's HTTP client
- Server-side caching (24 hours) and a local JSON fallback when the API is unavailable
- Lazy-loaded images, small sprites and "Show more" pagination (24 Pokemon at a time)
- User registration, login and logout (Laravel React starter kit)
- Full CRUD on favorites: add a Pokemon, view the list, edit a personal note, remove it
- Authorization policy: users can only edit or delete their own favorites
- Handling of favorites whose Pokemon no longer exists in the API
- "Catch a surprise Pokemon" feature with animation (picks a random Pokemon from the loaded data)
- Responsive layout for desktop and mobile
- Navigation through Inertia.js without full page reloads

## Tech stack

- Laravel 12 (PHP 8.2 or higher)
- React with TypeScript and Inertia.js (official Laravel React starter kit)
- PostgreSQL
- Tailwind CSS
- PokeAPI (https://pokeapi.co)

## Requirements

- PHP 8.2 or higher with the `pdo_pgsql` and `pgsql` extensions enabled
- Composer
- Node.js 18 or higher and npm
- PostgreSQL
- Git

## Setup instructions

1. **Clone the repository**
   ```
   git clone https://github.com/EnjelAshe/PokeJourney
   cd C:\Users\...\pokejourney\pokejourney
   ```

2. **Install PHP and JavaScript dependencies**
   ```
   composer install
   npm install
   ```

3. **Create the environment file**
   ```
   copy .env.example .env
   php artisan key:generate
   ```
   (On macOS or Linux use `cp .env.example .env`.)

4. **Create the database**
   In psql or pgAdmin, create an empty database named `pokejourney`:
   ```
   psql -U postgres -c "CREATE DATABASE pokejourney;"
   ```

5. **Configure `.env`**
   Open `.env` and set these values:
   ```
   DB_CONNECTION=pgsql
   DB_HOST=127.0.0.1
   DB_PORT=5432
   DB_DATABASE=pokejourney
   DB_USERNAME=postgres
   DB_PASSWORD=your_postgres_password
   CACHE_STORE=file
   ```

6. **Run the migrations**
   ```
   php artisan migrate
   ```

7. **Start the app**
   ```
   composer run dev
   ```
   Then open http://localhost:8000/journey in your browser.

8. **Create an account**
   Go to http://localhost:8000/register, create an account, then use the journey page to add favorites.

## Using the app

- `/journey`: the narrative page (public). Browse the chapters, use "Show more" to load more Pokemon, or throw a Pokeball for a surprise.
- `/favorites`: your favorites (login required). Edit notes or remove Pokemon here.
- `/register`, `/login`: authentication pages. Use the Log out button on any page to end your session.

## Caching and fallback

- API responses are cached for 24 hours using Laravel's cache (file driver). Pokemon data almost never changes, so a long cache keeps the page fast and avoids unnecessary requests to PokeAPI.
- If the API request fails, the app loads `resources/data/pokemon-fallback.json` and shows a notice on the page. The fallback result is not cached, so the app recovers as soon as the API is reachable again.
- To test the fallback: turn off your internet, run `php artisan cache:clear`, and reload `/journey`.

## Performance results

Measured in Chrome with "Disable cache" on, using the Network tab.

| Version | Requests | Transferred | Finish (warm cache) |
|---------|----------|-------------|---------------------|
| Before optimization | 408 | 54.6 MB | 7.92 s |
| After optimization | 48 | 1.9 MB | 1.68 s |

Optimizations: smaller sprite images, `loading="lazy"` on images, "Show more" pagination, and a 24 hour server cache. Full tables are in `docs/performance.md`.

## Database design

Table `favorites`:

| Column | Type | Notes |
|--------|------|-------|
| id | bigint | primary key |
| user_id | bigint | foreign key to users, deletes with the user |
| pokemon_id | integer | Pokedex number from PokeAPI |
| pokemon_name | string | stored so the favorite still displays if the API is down |
| note | text, nullable | personal note, max 500 characters |
| created_at, updated_at | timestamps | |

A unique constraint on `(user_id, pokemon_id)` prevents saving the same Pokemon twice.

## Security notes

- All favorites routes use the `auth` middleware.
- `FavoritePolicy` allows update and delete only when the logged-in user owns the record.
- Input is validated on the server (`pokemon_id` integer, note maximum 500 characters).
- Sessions and CSRF protection are handled by Laravel (session cookie and XSRF token).

## Testing

Manual test cases with expected and actual results are in `docs/test-cases.md`.

## Credits and disclosure

- Data: PokeAPI (https://pokeapi.co). Sprites and artwork: PokeAPI sprites repository. Pokemon is a trademark of Nintendo, Game Freak and Creatures Inc. This is a student project with no commercial use.
- Starter code: official Laravel React starter kit.
- AI tools: [LIST THE AI TOOLS YOU USED AND WHAT FOR, for example "Claude was used for guidance, code suggestions and debugging help. All code was reviewed and understood by the author."]
- Fonts: Fredoka (Google Fonts).
