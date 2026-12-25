# OpenSkydive website

Run `npm ci`, `npm run build` and `npm run preview` from this directory with Node 24 and Python 3. The preview listens on http://127.0.0.1:4387/. Rebuild after edits.

The build outputs static home, demo and comparison pages for each language in the original Pages navigation. Edit the task and comparison copy in `content.js`. The native app headline, release link and preview limits come from each Pages home in `docs/`. Update all locales and the matching READMEs when publishing a new build. The localized overview metadata, FAQ, research links, attribution and the original English simulator come from `../docs/`. Keep the offline simulator usable by opening `docs/index.html` directly. The comparison follows the observations in [the project research](../docs/skydive.md). Review the table when that research changes.

The sky illustrations and task strip in `public/` were generated with OpenAI ImageGen using the [project banner](../docs/assets/openskydive.webp) as visual reference. The site serves Inter locally and ships its license.

The animated homepage belongs to the main site only. Its script and styles are in `public/flight.js` and `public/flight.css`. ImageGen created the layers in `public/flight/` from `public/sky.webp`. Keep GitHub Pages on its simple layout with the offline simulator. Its header logo and primary button link to the matching language on the main site.

Move the pointer over the sky or scroll to see the diver bank and the vapor trails follow. The animation pauses offscreen. Reduced motion, data saver and failed layer downloads keep the static illustration.

The build adds `?v=<hash>` to local CSS and JavaScript URLs using the first 12 hex digits of each file’s SHA-256. Run `npm run build` after changing these assets and commit updated Pages HTML alongside them. The production demo uses its own hashes because the build rewrites asset paths.

## Hosting

Use the repository root as the Coolify Dockerfile build context on Coolify-US-1. Nginx listens on port 8080. Use `http://127.0.0.1:8080/healthz` for the container health check. Route both HTTPS hosts through Cloudflare to the verified US-1 ingress. The canonical host is `openskydive.run`. The www host redirects to the same path and query on the apex domain.

Keep GitHub Pages enabled on `main` at `/docs`. Leave the custom domain empty and keep `docs/CNAME` absent. Verify that https://ullrai.github.io/OpenSkydive/ and the localized footer links serve the original site without redirecting. Keep the old home pages’ canonical URLs on the main domain. Check HTTPS, www redirects, sitemap, 404 status and an old `/?task=theme#workspace` link after the switch.

## Comparison and source guide

The comparison page at each locale’s `openai-skydive/` URL includes the `#source` and `#build` sections linked from the site and READMEs. Check the [OpenAI platform requirements](https://help.openai.com/en/articles/20001745-using-skydive-on-mac-and-windows) against the comparison table in `build.js` and the localized Pages FAQs. Keep the provider and permission text in `content.js` aligned with the preview. The home description, signing notice, source summary, offline instructions and release URL come from each Pages home.

For significant changes across all translations of a page, set its `modified` date in `content.js`. The visible date, JSON-LD and sitemap use this value. Leave dates alone for routine builds and cosmetic edits.

The silent `public/chart.mp4` records the 1120 × 640 browser demo at 10 fps. Choose bars with the legend below, then move the legend right before the second step completes. The native images show the actual SwiftUI Practice view rendered at 2× with the chart type highlighted, using English and Simplified Chinese. They show the offline sample with no real user data.

Umami measures clicks to the star button, source files, browser demo and release pages. GitHub confirms stars and downloads separately.

The MagX AI homepage link uses the mobile copy (E) up to 620px wide and the full version (C) on wider screens.

Umami records `magxai-impression` once per visible variant per page when the tab is visible and at least half the link is in view. `magxai-click` tracks activation. Both events include page, language, placement, variant and content. For CTR, divide clicks by impressions for the same content. MagX AI records arrivals with `utm_source=openskydive`, `utm_medium=referral`, `utm_campaign=magxai` and `utm_content` matching the event content (`hero_c` or `hero_e`). Contact clicks use `ad_source` and `ad_content`.
