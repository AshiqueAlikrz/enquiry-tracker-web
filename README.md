# Enquiry tracker: web

The Next.js frontend: the public form (`/`), admin sign-in (`/login`), enquiry list (`/admin`) and the business information the AI uses, typed or from PDFs (`/admin/knowledge`).
It has no database access and gets everything from `enquiry-tracker-api`, whose README covers the architecture and decisions.

## Run it locally

Start the API first, then:

```bash
npm install
cp .env.example .env.local   # use the same INTERNAL_API_KEY as the API
npm run dev                  # http://localhost:3000
```

## Tests

```bash
npm test                     # builds the app, then tests it in Chrome
npx playwright test --ui     # reruns against the last build, with a visual runner
```

You need Google Chrome installed, but not the API: `tests/fake-api.mts` stands in for it.
GitHub Actions runs lint, type check and tests on every pull request and push to `main`.

## Where things are

```
src/
  app/                  routes only; pages put components together
    page.tsx            /       the public form
    (auth)/login/       /login
    (dashboard)/admin/  /admin and /admin/knowledge
    api/                called by RTK Query; adds the admin token and calls the API
  features/             one folder per feature
    enquiries/          components, actions.ts (public form), enquiries-api.ts (RTK Query), types/
    knowledge/          business information: components, knowledge-api.ts, types/
    auth/               login form, logout button, actions.ts, types/
  components/           shared by all features
    ui/                 shadcn/ui, added with `npx shadcn add <name>`
    forms/              InputField, PasswordField, TextareaField, SubmitButton
    layout/             PageShell (public), AuthShell (sign-in), DashboardShell (admin)
    common/             Notice
  lib/
    api/client.ts       the only code that calls the API (server only)
    api/admin-client.ts the same, as the signed-in admin, for route handlers
    store/              Redux store and base RTK Query API, loaded on admin pages only
    session.ts          the admin session cookie
    types/              types shared by all features
  proxy.ts              redirects signed-out visitors; the API does the real check
```

Imports go one way: `app` -> `features` -> `components` -> `lib`.
