# Career English AI

Single-user web app for learning HR English and practising job interviews.
No sign-in: the site opens on the dashboard and stores all learner data in `localStorage`.

```bash
npm install
npm run dev       # http://127.0.0.1:5180
npm run build     # type-check and build to dist/
npm run content   # regenerate src/data/generated from ../js/du-lieu
npm run deploy    # build and publish to GitHub Pages (gh-pages branch)
```

## Structure

- `src/features/*`: one folder per page
- `src/components/shared`, `layout`, `ui` (shadcn/ui)
- `src/data`: roadmap, courses, scenarios, interview frames; `generated/` is built from the original app's content
- `src/lib/store.ts`: learner state, persistence, backup and restore
- `src/hooks`: content loading, speech recognition

## Scope

The app is free to run and has no paid service, API key or account. It uses the browser's own
speech features and written content. It contains no AI: the simulator follows scripts and
interview scores are self-assessment. For corrections, the app prepares a prompt that the
learner pastes into a free AI chat.
