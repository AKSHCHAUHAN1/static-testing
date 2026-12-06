# SCAPE Static Website Test

Minimal zero-dependency static HTML/CSS/JS site designed for testing SCAPE's **Static Frontend** provisioning, GitHub Actions OIDC deploy, S3 + CloudFront delivery, and clean `terraform destroy` decommissioning.

## Files
- `index.html` — Root entry page
- `styles.css` — Responsive light/dark UI styling
- `app.js` — Interactive theme toggle, JS state counter, and live HTTP edge probe

## How to Test Locally
```bash
python3 -m http.server 4173
```
Open `http://localhost:4173`.

## How to Deploy with SCAPE
1. Initialize a GitHub repo (`main` branch) from this folder and push:
   ```bash
   git init -b main
   git add .
   git commit -m "Initial static test site"
   git remote add origin https://github.com/<your-username>/scape-static-test.git
   git push -u origin main
   ```
2. Install the **SCAPE GitHub App** on `<your-username>/scape-static-test`.
3. In SCAPE (**Create Service**):
   - Select **Static Frontend**
   - Pick your AWS region & environment (`development` / `staging` / `production`)
   - Leave build/output defaults (SCAPE's workflow detects a plain root `index.html` repo and syncs `.` directly to S3)
   - Verify the repo URL and click **Provision to AWS**
