# Casa Mareas

Direct booking and group inquiry site for Casa Mareas, a private beachfront estate in Playa Encanto, Puerto Peñasco, Sonora, Mexico.

## Local development

```bash
npm install
env -u DATABASE_URL npm run dev
```

Inquiries are stored in Postgres when `DATABASE_URL` is set. Locally, the app uses PGlite in `.pglite/`.

The concierge inquiry desk is at `/inquiries`. On a local preview, the access key is `local-preview` unless `CASA_MAREAS_INQUIRY_KEY` is set.
