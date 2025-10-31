# Simple To-Do List (HTML / CSS / JS / PHP — file-backed)

This project is a small to-do web app that stores tasks in a JSON file (`tasks.json`) and exposes a tiny PHP API at `api/tasks.php`.

It is intended for local development (XAMPP). This README documents the actual files in the repository, how the API works, and how to run the app.

## What this repo contains

- `index.html` — frontend UI. (Loads `script.js` and `style.css`.)
- `style.css` — styling for the UI.
- `script.js` — frontend JavaScript. It talks to `api/tasks.php`.
- `api/tasks.php` — single PHP endpoint implementing the app API. It reads/writes `../tasks.json`.
- `tasks.json` — JSON file where tasks are persisted (created automatically).
- `README.md` — this file.

## How the app stores data

- No database is required. Tasks are saved to `tasks.json` in the project root.
- `api/tasks.php` reads and writes that file (it will create it if missing).
- Make sure the webserver user (Apache) can write to `tasks.json` and the project folder.

## API (exact behavior)

All endpoints are provided by `api/tasks.php`.

- GET `api/tasks.php`
    - Returns the full tasks array as JSON.
    - Response example: [{"id":1617000000,"text":"Buy milk","completed":false}, ...]

- POST `api/tasks.php`
    - Accepts JSON in the request body with this shape:
        - Add a task: { "action": "add", "text": "Task text" }
        - Toggle complete: { "action": "toggle", "id": 1617000000 }
        - Delete: { "action": "delete", "id": 1617000000 }
    - The endpoint returns the full updated tasks array after performing the action.
    - Implementation notes: new task IDs are generated using PHP's `time()`; task text is passed through `htmlspecialchars()` before saving.

Example fetch call (already used in `script.js`):

```js
// Add
fetch('api/tasks.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'add', text: 'New task' })
});

// Get
fetch('api/tasks.php').then(r => r.json()).then(tasks => console.log(tasks));
```

## Run locally (XAMPP)

1. Start Apache in the XAMPP Control Panel.
2. Place this project folder inside `C:\xampp\htdocs\` (it already appears there).
3. Open your browser to the project URL. If your folder is named `todo list` (contains a space), use the encoded URL:

     http://localhost/todo%20list/

     or rename the folder to `todo-list` and use:

     http://localhost/todo-list/

Important note about file paths in `index.html`
- `index.html` currently links to `/style.css` and `/script.js` (leading slash). That is an absolute path and will look for the files at the webserver root (http://localhost/style.css), which is likely incorrect for most setups.
- Recommended quick fix: change the links in `index.html` to relative paths (no leading slash):

    <link rel="stylesheet" href="style.css">
    <script src="script.js"></script>

- I can patch that for you if you want — tell me and I'll update `index.html` to use relative paths.

## Permissions and troubleshooting

- If tasks don't save: ensure `tasks.json` exists and is writable by the Apache user. On Windows with XAMPP this is usually fine, but check file attributes if problems occur.
- If you see PHP errors, check Apache's error log (`C:\xampp\apache\logs\error.log`) and enable display_errors in `php.ini` for development.
- To reset tasks: stop Apache, delete or edit `tasks.json`, then start Apache again.

## Security & production notes

- This app is for local/dev use only. Storing data in a JSON file and allowing public write access is not suitable for production.
- If you plan to move to production, switch to a database (MySQL/MariaDB) and add proper input validation, authentication, and CSRF protection.

## Next steps / optional fixes I can make

- Fix `index.html` links to relative paths (recommended).
- Convert the storage to MySQL (add `database.php` and SQL schema).
- Add per-user tasks (sessions) or an authentication layer.

Tell me which change you'd like next and I'll implement it.

---

Small verification: `api/tasks.php` uses `../tasks.json` and implements GET + POST with actions add/toggle/delete.


