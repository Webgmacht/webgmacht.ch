# Deployment Guide für webgmacht.ch

## ✅ Production Deployment (Netlify)

### 1. Environment Variables in Netlify Dashboard setzen:

Gehen Sie zu **Netlify Dashboard > Site Settings > Build & Deploy > Environment**

Setzen Sie folgende Variablen:
```
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_PUBLISHABLE_KEY=eyJhbGc... (Ihr öffentlicher Supabase Key)
NEXT_PUBLIC_SITE_URL=https://webgmacht.ch
NODE_ENV=production
```

> ⚠️ **Wichtig**: Speichern Sie NIEMALS Secrets in `.env.local` oder Code!

### 2. Deploy

Die automatische Deployment-Pipeline läuft:
- Push zu `main` Branch → automatisches Deployment
- Tests & Linting werden ausgeführt
- Secrets-Scanning prüft auf hardcodierte Keys

## 🛠️ Lokale Entwicklung

### Setup:
```bash
# 1. Repository klonen
git clone ...
cd webgmacht.ch

# 2. Dependencies installieren
npm install

# 3. .env.local erstellen (kopieren Sie .env.local.example)
cp .env.local.example .env.local

# 4. Supabase Credentials eintragen
# Öffnen Sie .env.local und tragen Sie Ihre Development-Daten ein:
SUPABASE_URL=your_development_url
SUPABASE_PUBLISHABLE_KEY=your_development_key

# 5. Dev Server starten
npm run dev
```

### Lokale Kontaktformular-Tests:
- Öffnen Sie http://localhost:3000/kontakt
- Füllen Sie ein Test-Formular aus
- Anfragen werden in `.logs/contact-requests.jsonl` geloggt
- (In Production wird zu Supabase gespeichert)

## 🔒 Secrets & Security

✅ `.env.local` wird in `.gitignore` gelistet (nicht in Git)
✅ Supabase Credentials sind nur für Server-Side API-Calls
✅ CSP Header blockiert XSS Angriffe
✅ Secrets-Scanning in der Build-Pipeline

## 📊 Contact Form Fallback

Wenn Supabase nicht erreichbar ist:
- Form zeigt Error-Message
- "Per E-Mail senden" Fallback wird angeboten
- Emails gehen an `info@webgmacht.ch`

## 🚀 Build & Test lokal

```bash
# TypeScript Prüfung
npm run type-check

# Linting
npm run lint

# Production Build
npm run build

# Logs ansehen
cat .logs/contact-requests.jsonl
```

## Fehlerbehebung

**Build fehlgeschlagen?**
- Stellen Sie sicher, dass `npm install` ausgeführt wurde
- TypeScript Errors prüfen: `npm run type-check`
- `.env.local` existiert (kopieren Sie `.env.local.example`)

**Kontaktformular funktioniert nicht?**
- Prüfen Sie: `SUPABASE_URL` und `SUPABASE_PUBLISHABLE_KEY` sind gesetzt
- Logs ansehen: `tail -f .logs/contact-requests.jsonl`
- In Production: Netlify Dashboard > Functions logs
