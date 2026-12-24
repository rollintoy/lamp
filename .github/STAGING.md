# LAMP: live copy and test copy

| Branch | What it is | Address |
|---|---|---|
| `main` | The live app the church Mac uses | `https://<you>.github.io/lamp/` |
| `staging` | The test copy you try things in | `https://<you>.github.io/lamp/staging/` |

Both are published automatically by `.github/workflows/pages.yml` whenever either branch changes (takes about a minute).

## Every week of changes
1. New build goes onto the `staging` branch (upload the files, or Claude pushes them).
2. Open the test copy (`/staging/`, installed as "LAMP TEST") and test it. Rehearse on the real switcher on a weeknight.
3. Happy? Open a pull request **staging into main** and merge it. The exact files you tested go live.
4. Not happy? Fix it on `staging`. `main` is untouched, so Sunday is safe.

Merge to `main` Monday to Thursday, not Saturday night.

## Testing tip
The test copy is meant to be used in a normal browser tab. If the live LAMP is installed on the same computer, the browser shows
"Open in app" at the /staging/ address instead of an install button, because /staging/ sits inside the live app's address.
That is expected. (To install both side by side, the test copy would need its own address, for example a second repository.)

## One-time setup (already done if the test address works)
- Settings > Pages > Build and deployment > Source: **GitHub Actions**.
- Settings > Environments > github-pages > Deployment branches: allow **main** and **staging**.
