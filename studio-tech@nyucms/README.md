# Tech@NYU Sanity Studio

This Studio manages content for the Tech@NYU website.

## Local development

```sh
npm install
npm run dev
```

The Studio is configured for Sanity project `uq6g1lig` and the `production` dataset. You must
authenticate with an account that has access to that project before reading or writing protected
content.

## Startup Week split migration

`migrations/split-startup-week` creates separate `Buildathon` and `NYSW` program documents from
the existing Startup Week document. It is designed to be safe to review and rerun:

- It creates deterministic document IDs with `createIfNotExists`.
- It does not update or delete the legacy Startup Week document.
- It reuses the existing logo, card image, partner logos, and relevant page sections.
- It keeps applications closed and does not invent application form URLs.

Preview the migration before applying it:

```sh
npx sanity migration run split-startup-week
```

After reviewing the generated mutations, an authenticated project editor can apply it with:

```sh
npx sanity migration run split-startup-week --no-dry-run
```

After publishing, verify both new documents in Studio, add final owner-approved copy/assets/forms,
and test `/programs/buildathon`, `/programs/nysw`, and the legacy `/programs/startup-week` redirect.
