# Aperture

A visual asset manager for design teams. Drag assets in, tag them without thinking about it, and hand stakeholders a link that just works.

## What it does

- **Drag-and-drop uploads** — drop a file anywhere on the board, it's in the library
- **Smart tagging** — assets get tagged automatically on upload (type, dimensions, color palette), plus manual tags for project, status, or client
- **Instant shareable links** — generate a stakeholder-facing link for a single asset or a whole collection, no account required on their end

## Stack

| Layer | Tech |
|---|---|
| Client | React |
| Server | Node.js, Express |
| Database | PostgreSQL |
| Language | JavaScript |

## Project structure

```
aperture/
├── client/               # React app
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── hooks/
│       ├── styles/
│       └── utils/
├── server/                # Express API
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── middleware/
│   │   ├── config/
│   │   └── utils/
│   └── uploads/           # local dev asset storage (gitignored)
└── .github/workflows/     # CI
```

## Getting started

### Prerequisites

- Node.js 18+
- PostgreSQL 14+

### Setup

```bash
# clone
git clone https://github.com/<your-username>/aperture.git
cd aperture

# server
cd server
cp .env.example .env   # fill in your DB credentials
npm install
npm run dev

# client (in a new terminal)
cd client
npm install
npm start
```

The client runs on `http://localhost:3000`, the API on `http://localhost:5000`.

### Database

Create the database and run the schema:

```bash
createdb aperture
psql -d aperture -f server/src/config/schema.sql
```

## Design principles

Aperture is built minimalist by design — the interface gets out of the way of the assets. No dashboard clutter, no nested settings menus. Upload, tag, share.

## License

MIT
