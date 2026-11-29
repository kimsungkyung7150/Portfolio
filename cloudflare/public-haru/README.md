# Public Haru route
Deploy this worker independently on the dedicated workers.dev hostname. The only endpoint is
`https://haru-public-portfolio.f8989d.workers.dev/portfolio/ask`. Do not replace the hostname DNS, Tunnel, MCP
or authentication configuration. Do not reuse a personal Haru token or add
service/database bindings. The AI binding sees only the curated portfolio facts
and the current visitor question plus previous approved fact IDs.
The Origin check limits browser use but is not authentication. The rate-limit
binding is approximate and per Cloudflare location; it is not an account-wide
budget. Before production activation confirm the account's AI plan and charges.
The default UI retains a labeled fallback if Cloudflare is unavailable.
From the repository root, run the three Haru tests with Node 22.18+.
Deploy only after authenticating to the owning Cloudflare account and checking
the independent hostname with Wrangler. Smoke-test an ordinary portfolio question,
a follow-up and a rejected request, and confirm existing MCP auth is unchanged.
