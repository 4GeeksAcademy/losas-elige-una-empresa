# TrackFlow public website

Static public website for TrackFlow. `index.html` is the landing page, `application.html` contains a proposed commercial inquiry form for brands interested in TrackFlow's services, and `inventario.html` contains a client-side TypeScript exercise demonstration with fictitious inventory records. The company briefing (`BRIEFING.md`) does not specify exact application fields or inventory rules, so these fields and examples are documented proposals, not literal briefing requirements.

The form requires name, email, company, consent, a message of at least 10 characters, and at least one service-interest checkbox. Phone, operating country, estimated monthly orders, how the visitor heard about TrackFlow, and the subject line are optional. Visitors can select "Otro/s" and describe their needs in the required message field.

The form validates in the browser only. It does not submit, transmit, or persist data.

## Run locally / in Codespaces

From the repository root, with Node.js and npm available, run:

```bash
npx --yes http-server uis/website -p 3000 -a 0.0.0.0
```

Then open port **3000** in the Codespaces **Ports** panel (or visit `http://localhost:3000` locally). To let an external auditor access the preview, change the port visibility to **Public** in Codespaces. Keep the server running while reviewing the site.
