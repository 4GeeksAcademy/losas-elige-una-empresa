# TrackFlow public website

Static public landing page for TrackFlow. The application form will live in this same folder as `application.html`.

## Run locally / in Codespaces

From the repository root, with Node.js and npm available, run:

```bash
npx --yes http-server uis/website -p 3000 -a 0.0.0.0
```

Then open port **3000** in the Codespaces **Ports** panel (or visit `http://localhost:3000` locally). To let an external auditor access the preview, change the port visibility to **Public** in Codespaces. Keep the server running while reviewing the site.
