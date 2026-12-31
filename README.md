# Enquiry tracker: web

The Next.js frontend: the public form (`/`), admin sign-in (`/login`) and enquiry list (`/admin`).
It has no database access and gets everything from `enquiry-tracker-api`, whose README covers the architecture and decisions.

## Run it locally

Start the API first, then:

```bash
npm install
cp .env.example .env.local   # use the same INTERNAL_API_KEY as the API
npm run dev                  # http://localhost:3000
```

## Where things are

- `src/lib/api.ts`: the only code that calls the API (server only)
- `src/lib/session.ts`: the admin session cookie
- `src/proxy.ts`: redirects signed-out visitors; the API does the real token check
- `src/components`: shared form components
- `src/app`: pages, each with its own form and server actions
