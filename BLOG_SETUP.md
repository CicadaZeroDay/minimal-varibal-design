# Publishing UK search guides

`content/seo/topics.json` contains the ordered queue. Each topic has a distinct query, related wording, reader intent and short notes from public sources. DeepSeek receives the brief and notes. The generator attaches the reviewed source links from the queue.

## Drafts

The [Write SEO drafts with DeepSeek workflow](https://github.com/CicadaZeroDay/minimal-varibal-design/actions/workflows/seo-drafts.yml) runs on Mondays and Thursdays at 09:17 UTC and supports a manual run with an optional topic slug. It uses the repository Actions secret `DEEPSEEK_API_KEY` and writes one draft per run to `content/articles/drafts/` on the `seo-drafts` branch. It skips topics with an existing draft or approved article. Drafts on this GitHub branch contain public material.

For a local queue check, run `node scripts/generate-seo-draft.mjs --dry-run`. With the secret already in the process environment, omit `--dry-run` to generate a local draft, or pass `--slug <topic-slug>` to select a specific queued topic.

## Publish a reviewed guide

1. Check the draft against its sources. Verify each factual claim and product capability, and check that every example is labelled. Edit the draft to give the target reader a practical script, checklist or decision they can use.
2. Copy the reviewed JSON to `content/articles/approved/<slug>.json` on the publishing branch and add `publishedAt` with the actual publication date as `YYYY-MM-DD`. Keep the slug and filename equal.
3. Run `npm run build`. The resulting guide has its own `/blog/<slug>` HTML with the body, canonical URL, metadata and Article structured data. The build adds the URL to the sitemap and links relevant guides from the blog and industry pages. Deploy the reviewed commit to Vercel to publish it.

The earlier blog articles still come from the existing Supabase blog, with the bundled legacy fallback.
