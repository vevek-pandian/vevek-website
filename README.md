# vevekpandian.com

Personal executive site for Vevek Pandian. Static Next.js 16 site (`output: "export"`), served from Cloudflare Workers static assets.

Single light editorial theme. Contact: `hello@vevekpandian.com`.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
npm run check      # copy and metadata guardrails
npx wrangler dev   # serve ./out the way Cloudflare will
```

## Deploy

Cloudflare Workers static assets, configured in `wrangler.jsonc`. Security headers are in `public/_headers`.

```bash
npm run build
npx wrangler deploy
```

## Email and DNS

Fastmail mail on GoDaddy DNS is documented in `SETUP-EMAIL-DNS.md`. Do not change nameservers as part of mail setup. Website DNS for Cloudflare comes after the Worker is deployed, and must keep the Fastmail MX, SPF, DKIM, and DMARC records.
