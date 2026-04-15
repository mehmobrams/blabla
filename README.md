# blabla

API REST minimaliste en Express + TypeScript.

## Stack

- Node.js / TypeScript
- Express 4

## Démarrage

```bash
npm install
npm run dev
```

Le serveur tourne sur `http://localhost:3000`.

## Endpoints

| Méthode | Route         | Description             |
| ------- | ------------- | ----------------------- |
| GET     | `/blabla`     | Liste tous les items    |
| GET     | `/blabla/:id` | Récupère un item par ID |
| POST    | `/blabla`     | Crée un nouvel item     |

### Exemple POST

```bash
curl -X POST http://localhost:3000/blabla \
  -H "Content-Type: application/json" \
  -d '{"title":"Mon titre","content":"Mon contenu"}'
```

### Réponse

```json
{
  "id": "uuid-généré",
  "title": "Mon titre",
  "content": "Mon contenu",
  "createdAt": "2026-04-15T10:00:00.000Z"
}
```

## Build

```bash
npm run build   # compile vers dist/
npm start       # lance le build compilé
```

> Le store est en mémoire — les données sont perdues au redémarrage.
