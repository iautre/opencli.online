---
title: wrangler
description: Cloudflare's Workers CLI — local dev, deploys, version rollbacks, tail logs, and KV / D1 / R2 management.
category: cloud
order: 20
repo: https://github.com/cloudflare/workers-sdk
---

## Official links

| Type | Link |
|------|------|
| **Documentation** | [developers.cloudflare.com/workers/wrangler](https://developers.cloudflare.com/workers/wrangler/) |
| **Repository** | [github.com/cloudflare/workers-sdk](https://github.com/cloudflare/workers-sdk) |

## Overview

`wrangler` is the command-line tool for Cloudflare Workers: local development, bundling, deployment, versioning and rollbacks, plus provisioning KV, D1, and R2 resources. New projects are usually scaffolded with `npm create cloudflare@latest`; existing projects add `wrangler` as a dev dependency and invoke it with `npx wrangler`.

## Install

| Scenario | Command |
|------|------|
| Global install | `npm install -g wrangler` |
| Project-local (recommended, pinned version) | `npm install -D wrangler` |
| pnpm project | `pnpm add -D wrangler` |
| Try without installing | `npx wrangler@latest --version` |

## Common commands

| Command | Description |
|------|------|
| `npx wrangler login` | Browser OAuth login to your Cloudflare account |
| `npx wrangler whoami` | Show the authenticated account and permissions |
| `npx wrangler dev` | Run the Worker locally |
| `npx wrangler dev --port 8788` | Run local dev on a custom port |
| `npx wrangler deploy` | Build and deploy |
| `npx wrangler deploy --dry-run --outdir dist` | Bundle only, without uploading |
| `npx wrangler versions upload` | Upload a new version without shifting traffic |
| `npx wrangler deployments list` | List deployments and versions |
| `npx wrangler deployments status` | Show current traffic split |
| `npx wrangler rollback` | Roll back to the previous version |
| `npx wrangler tail` | Stream production logs |
| `npx wrangler tail --format pretty` | Human-friendly log output |
| `npx wrangler types` | Generate `worker-configuration.d.ts` from bindings |
| `npx wrangler secret put API_TOKEN` | Set a Worker secret (prompts for value) |
| `npx wrangler secret list` | List secret names |
| `npx wrangler secret delete API_TOKEN` | Delete a secret |
| `npx wrangler kv namespace create MY_KV` | Create a KV namespace |
| `npx wrangler r2 bucket create my-bucket` | Create an R2 bucket |
| `npx wrangler r2 object put my-bucket/hello.txt --file=./hello.txt` | Upload an object to R2 |
| `npx wrangler d1 create my-db` | Create a D1 database |
| `npx wrangler d1 execute my-db --local --command "SELECT 1"` | Run SQL locally |
| `npx wrangler d1 migrations apply my-db --remote` | Apply migrations remotely |
| `npx wrangler pages deploy ./dist --project-name=my-site` | Deploy to a Cloudflare Pages project |

## Sample `wrangler.jsonc`

A static-assets setup like this site:

```jsonc
{
	"name": "opencli-online",
	"compatibility_date": "2026-04-03",
	"main": "@astrojs/cloudflare/entrypoints/server",
	"assets": {
		"directory": "./dist",
		"binding": "ASSETS"
	},
	"observability": { "enabled": true },
	"vars": {
		"SITE_NAME": "opencli.online"
	}
}
```

- `compatibility_date`: runtime behavior date; bump when needed and pair with `compatibility_flags` for new features.
- `vars`: non-secret environment variables; use `wrangler secret put` for sensitive values.
- Local-only secrets go in `.dev.vars` (**never commit it**).
- Multi-environment configs use `env.<name>` blocks (e.g. `env.staging`).

## Examples

```bash
# 1. Local development
npx wrangler dev

# 2. Deploy and watch production logs
npx wrangler deploy
npx wrangler tail --format pretty

# 3. Non-interactive deploy in CI
CLOUDFLARE_API_TOKEN="$CF_API_TOKEN" \
CLOUDFLARE_ACCOUNT_ID="$CF_ACCOUNT_ID" \
npx wrangler deploy

# 4. Set a secret from stdin
printf '%s' "$API_TOKEN" | npx wrangler secret put API_TOKEN

# 5. Roll back quickly when something breaks
npx wrangler deployments list
npx wrangler rollback

# 6. Inspect the bundle and generated binding types
npx wrangler deploy --dry-run --outdir dist
npx wrangler types
```

## Troubleshooting

| Symptom / error | Cause and fix |
|-------------|------------|
| `You are not authenticated` | Run `npx wrangler login`; in CI set `CLOUDFLARE_API_TOKEN` |
| `More than one account available` / account not found | Check `npx wrangler whoami` and set `CLOUDFLARE_ACCOUNT_ID` |
| `Authentication error [code: 10000]` | Token missing scopes or expired; regenerate with Workers Scripts edit and account read |
| Deploy succeeds but requests 404 | Wrong `assets.directory`, missing build output, or route mismatch |
| Local dev port already in use | Pick another port: `npx wrangler dev --port 8788` |
| Secrets missing in local dev | Use a `.dev.vars` file and ensure it is git-ignored |
| Build fails during deployment | The build command failed on Cloudflare's side; reproduce `npm run build` locally and read the build log |
| New runtime feature unavailable | Adjust `compatibility_date` and enable required `compatibility_flags` |

## Related tools

- [cloudflared](https://opencli.online/en/docs/cloudflared/): Cloudflare Tunnel
- [pnpm](https://opencli.online/en/docs/pnpm/): manage wrangler as a project dependency
- `npm create cloudflare@latest`: scaffold new Workers projects
