# Mini Message Board

A message board built with Express, EJS and PostgreSQL, following The Odin Project's Node.js course. It also has a small JSON API.

## Features

- List messages, add a message, open a single message
- Messages stored in PostgreSQL
- Input validation, 404 and error pages
- JSON API: `GET /api/messages`, `GET /api/messages/:id`, `POST /api/messages`

## Run locally

1. `npm install`
2. Create a PostgreSQL database named `mini_message_board`
3. Copy `.env.example` to `.env` and put your real password in `DATABASE_URL`
4. `npm run db:setup`
5. `npm run dev`, then open http://localhost:3000

## Project structure

- `app.js`: starts the server and connects everything
- `routes/`: maps URLs to controllers
- `controllers/`: request logic and validation
- `db/`: connection pool, SQL queries, setup script
- `views/`: EJS templates
- `public/`: CSS
