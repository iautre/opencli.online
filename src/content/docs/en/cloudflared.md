---
title: cloudflared
description: Cloudflare Tunnel client — expose local services safely without a public IP or port forwarding.
category: network
order: 17
repo: https://github.com/cloudflare/cloudflared
---

## Official links

| Type | Link |
|------|------|
| **Repository** | [github.com/cloudflare/cloudflared](https://github.com/cloudflare/cloudflared) |
| **Documentation** | [Cloudflare Tunnel docs](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/) |

## Overview

`cloudflared` establishes outbound tunnels from your machine to the Cloudflare edge. No public IP, router port forwarding, or inbound firewall rules are needed to expose local HTTP, SSH, or TCP services on your own domain. A single command can also create a temporary public URL for demos.

## Install

| Platform | Command |
|------|------|
| macOS (Homebrew) | `brew install cloudflared` |
| Debian / Ubuntu | Download the `.deb` from Releases, then `sudo dpkg -i cloudflared-linux-amd64.deb` |
| Linux (generic) | Download the binary from Releases, `chmod +x`, move to `/usr/local/bin/` |
| Windows | `winget install --id Cloudflare.cloudflared` |
| Container | `docker run --rm cloudflare/cloudflared:latest --version` |

## Common commands

| Command | Description |
|------|------|
| `cloudflared --version` | Show version |
| `cloudflared tunnel login` | Browser authorization; writes `~/.cloudflared/cert.pem` |
| `cloudflared tunnel create <name>` | Create a tunnel and credentials JSON |
| `cloudflared tunnel list` | List tunnels in the account |
| `cloudflared tunnel info <name>` | Show tunnel connections and status |
| `cloudflared tunnel route dns <name> <hostname>` | Create the DNS CNAME for the tunnel |
| `cloudflared tunnel run <name>` | Run the tunnel in the foreground |
| `cloudflared tunnel --url http://localhost:8080` | Quick temporary URL (TryCloudflare, no login) |
| `cloudflared tunnel ingress validate` | Validate `config.yml` ingress rules |
| `cloudflared tunnel ingress rule <url>` | Show which rule matches a URL |
| `cloudflared tunnel cleanup <name>` | Clean up old tunnel connections |
| `cloudflared tunnel delete <name>` | Delete a tunnel |
| `cloudflared service install` | Install as a system service (sudo on Linux) |
| `cloudflared service uninstall` | Remove the system service |
| `cloudflared tunnel run --token <TOKEN>` | Run with a token generated in Zero Trust dashboard |

## Sample `~/.cloudflared/config.yml`

```yaml
tunnel: <TUNNEL-ID>
credentials-file: /root/.cloudflared/<TUNNEL-ID>.json

ingress:
  - hostname: app.example.com
    service: http://localhost:8080
  - hostname: ssh.example.com
    service: ssh://localhost:22
  - service: http_status:404
```

> Ingress rules are matched top to bottom. The **last rule must be a catch-all** without a hostname (e.g. `http_status:404`). Validate with `cloudflared tunnel ingress validate`.

## Examples

```bash
# 1. Share a local service temporarily (random https URL; keep it running)
cloudflared tunnel --url http://localhost:3000

# 2. Named tunnel: create → DNS route → validate → run
cloudflared tunnel login
cloudflared tunnel create opencli-dev
cloudflared tunnel route dns opencli-dev dev.example.com
# …write ingress into ~/.cloudflared/config.yml…
cloudflared tunnel ingress validate
cloudflared tunnel run opencli-dev

# 3. Install as a background service at boot (after config.yml is ready)
sudo cloudflared service install
sudo systemctl status cloudflared

# 4. Run in Docker with a dashboard-issued token
docker run -d --name cloudflared --restart unless-stopped \
  cloudflare/cloudflared:latest tunnel --no-autoupdate run --token "$TUNNEL_TOKEN"
```

## Troubleshooting

| Symptom / error | Cause and fix |
|-------------|------------|
| Tunnel setup fails / origin cert missing | Run `cloudflared tunnel login` first; copy `~/.cloudflared/cert.pem` when migrating machines |
| `tunnel with name already exists` | Name taken: check `cloudflared tunnel list` or pick another name |
| Error 1033 or 502 on the hostname | Tunnel process not running or DNS route points elsewhere; check `cloudflared tunnel info` and systemd status |
| 404 on the hostname | Ingress rules not matched or catch-all missing; test with `cloudflared tunnel ingress rule https://hostname` |
| `ingress validate` fails | Missing catch-all rule or YAML indentation errors |
| Quick tunnel unreachable | Outbound access to Cloudflare blocked; check proxy, firewall, DNS |
| Service install permission denied | Requires `sudo` / admin; inspect logs with `systemctl status cloudflared` |

## Related tools

- [docker](https://opencli.online/en/docs/docker/): run cloudflared as a container
- [curl](https://opencli.online/en/docs/curl/): verify responses through the tunnel
- `ngrok`, `frp`: alternative tunneling tools
