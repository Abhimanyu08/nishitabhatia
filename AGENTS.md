## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Deployment

The live site (nishitabhatia.com, Cloudflare Worker `nishitabhatia`) is published only by the GitHub Actions workflow in `.github/workflows/deploy.yml`, on every push to `master`. Never run `cf deploy` (or `npm run deploy`, which is blocked) from a local machine: the working tree often holds experiments that must not go live. To check a change locally, use `cf dev`, `npm run build` or `cf deploy --dry-run`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
