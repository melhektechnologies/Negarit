# NEGARIT Legal Service

The local working copy of the five-page NEGARIT website. The interface supports English and Amharic. Client approval and the launch checks in the review notes remain outstanding.

## Local development

The project uses Node.js 20.19.6 and pnpm 11.25.0 in the tested local environment.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000 in a browser.

```sh
pnpm typecheck
pnpm build
pnpm start
```

The build uses Next.js font loading. An internet connection may be needed on a fresh build.

## Project structure

- `app/` contains the five routes, root layout and global styles.
- `components/` contains shared navigation, page headings, actions and the contact invitation.
- `components/home/`, `about/`, `insights/` and `contact/` contain page-specific sections.
- `lib/content.ts` holds the English and Amharic copy.
- `lib/contact.ts` holds the supplied contact and social destinations.
- `public/images/` contains the supplied NEGARIT emblem.

## Design

The visual system uses the supplied black, orange and white emblem, warm paper surfaces, Newsreader for English display text, Instrument Sans for interface text and Noto Serif Ethiopic for Amharic. Original geometric line artwork frames the emblem. Motion respects the reduced-motion preference.

## Publication notes

See `docs/publication-review.md` for the remaining approvals and contact decisions. The inquiry form opens the visitor’s email application. It does not send messages from the website.

Set `NEXT_PUBLIC_SITE_URL` to the confirmed production address when preparing deployment.
