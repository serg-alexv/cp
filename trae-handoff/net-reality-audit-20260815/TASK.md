# TRAE HANDOFF — Net Reality Audit

Status: READY
Priority: MAX
Created: 2026-08-15 Europe/Tallinn
Requested by: ChatGPT on behalf of repository owner
Execution mode: autonomous / read-only / YOLO within existing authorization

## Goal

Test the hypothesis that the user's current Internet path behaves transparently/unfiltered for a representative matrix of services, rather than merely appearing so because of a local proxy, VPN, TUN, Xray/sing-box/passwall, zapret/nfqws, TPROXY/NFQUEUE, DNS substitution, or other bypass layer.

## Primary execution host

Use the Mac named `mio` first. The known router candidate is `root@192.168.1.1`. TRAE is expected to use existing authorized local access; do not ask the user to paste commands.

## Required actions

1. Fetch the sibling `net-reality-audit.sh` from this directory after it is committed.
2. Verify its SHA-256 against `EXPECTED_SHA256.txt` in this directory.
3. Run it locally on `mio` with router inspection enabled where existing SSH authorization works.
4. Do not change network configuration. The probe is intended to be read-only.
5. Preserve the generated evidence directory and `.tar.gz` bundle locally.
6. Independently inspect the result before reporting. In particular, verify:
   - direct public egress identity;
   - host route/proxy/VPN/TUN state;
   - macOS proxy and PF state;
   - router routing tables/rules;
   - nftables/iptables;
   - NFQUEUE/nfqws/zapret;
   - TPROXY/REDIRECT/fwmarks;
   - Xray/v2ray/sing-box/passwall/clash/mihomo/Tailscale/WireGuard/OpenVPN;
   - IPv4 and IPv6 separately;
   - DNS system resolver vs 1.1.1.1 vs 8.8.8.8;
   - TLS/SNI and application-layer GETs;
   - YouTube media-plane / googlevideo if `yt-dlp` is available;
   - host direct egress equals router direct egress.
7. If there is any hidden bypass, tunnel, alternate egress, or transparent traffic manipulation, report it explicitly instead of calling the path unfiltered.
8. Do not claim that every endpoint on the Internet is reachable. Scope the conclusion to the observed access path and tested matrix.

## Target matrix

At minimum preserve the probe defaults, including YouTube, ThisVid, Kraken, Intel, Discord, Signal, Tor Project, Facebook, Instagram, X, LinkedIn, BBC, Meduza, Wikipedia, GitHub, Cloudflare, OpenAI, Telegram, Proton, and RuTracker.

## Result contract

Write a small sanitized receipt back into this directory as `RECEIPT.json`. Do NOT commit raw evidence, IP addresses, credentials, router configs, process dumps, or other private machine data into this public repository.

Schema:

```json
{
  "status": "DONE|FAILED|BLOCKED",
  "host": "mio",
  "started_utc": "...",
  "finished_utc": "...",
  "probe_sha256": "...",
  "evidence_root_sha256": "...",
  "verdict": "...",
  "ipv4_pass": "N/N",
  "ipv6_pass": "N/N",
  "local_bypass_present": true,
  "router_bypass_present": true,
  "host_router_egress_match": "YES|NO|UNKNOWN",
  "youtube_media_plane": "PASS|FAIL|SKIP",
  "notes": "sanitized concise explanation only"
}
```

If the probe fails because of a script defect, fix the probe locally, record the diff and reason, rerun, and include the corrected probe SHA-256 in the receipt. Do not silently weaken checks to obtain a PASS.
