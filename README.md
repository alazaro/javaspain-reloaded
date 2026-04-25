# Java Spain Reloaded

The [Java-Spain.com](https://java-spain.com) community website, migrated from its original Drupal installation to a modern static site built with [Astro](https://astro.build).

The site originally ran from 2009 to 2015 as a Spanish-language community for Java developers, hosting tutorials, blog posts, and a discussion forum. This project brings all that content back online.

## What's inside

- **53 blog posts** - Java tutorials, news, and opinions in Spanish (with some English translations)
- **43 forum threads** - Community Q&A on Java topics
- **Tag-based navigation** - Browse content by topic
- **Comments** - Powered by [Giscus](https://giscus.app) (GitHub Discussions)
- **RSS feed** and **sitemap**

## Tech stack

- [Astro](https://astro.build) - Static site generation
- [MDX](https://mdxjs.com) - Rich content with components
- [React](https://react.dev) - Interactive components (comments)
- [Tailwind CSS](https://tailwindcss.com) - Styling
- [Sass](https://sass-lang.com) - Additional stylesheets
- [Cloudflare Workers](https://workers.cloudflare.com) - Hosting & deployment

## Local development

```sh
npm install
npm run dev        # starts dev server at localhost:4321
npm run build      # builds to ./dist/
npm run preview    # preview the production build locally
```

## Deploy

The site is deployed to Cloudflare Workers. To deploy manually:

```sh
npm run build
wrangler deploy
```

## Content migration

The original content was exported from a Drupal MySQL database and converted to Markdown using the script at `scripts/migrate.js`. The original SQL dump is excluded from this repository as it contains user data.

## License

This work is licensed under [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/).

You are free to share and adapt this material for any purpose, including commercial, as long as appropriate credit is given to Java-Spain.com, a link to the license is provided, and you indicate if changes were made.
