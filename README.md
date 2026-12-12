# helmik.page — Unified Static Websites Repository

All static websites hosted under **`helmik.page`** via Porkbun Static Hosting live in this single public GitHub repository so pushing to `main` automatically deploys updates without overwriting sibling subdomains.

## Folder-to-Subdomain Map (Porkbun Static Hosting)

| Folder / File | Live URL | Description |
| :--- | :--- | :--- |
| `/index.html` | `https://helmik.page/` | Main hub linking to all Helmik sites & policies |
| `/privacypolicythronebreaker.html` | `https://helmik.page/privacypolicythronebreaker.html` | ThroneBreaker Privacy Policy |
| `/images/` | `https://helmik.page/images/*` | Shared static assets (`1200.jpg`, `app-logo.png`) |
| `/electrical/` | `https://electrical.helmik.page/` | Helmik EST — Electrical Contractor (Portland Metro, OR) |
| `/intime/` | `https://intime.helmik.page/` | File Copy Threaded — Free & Pro product & upgrade page |
| `/tanel/` | `https://tanel.helmik.page/` | Tanel Helmik — Developer Portfolio & Privacy Policy link |

## Deploying Updates

```powershell
git add .
git commit -m "Update website content"
git push origin main
```

Once connected to Porkbun Static Hosting (`vigilantmaster/helmik-page`, branch `main`), every push to `main` automatically updates all subdomains while keeping every folder intact.
