# Netlify Deployment Checklist

## ✅ Vorbereitung

- [x] Build lokal erfolgreich (`npm run build`)
- [x] TypeScript Errors behoben (`npm run type-check`)
- [x] Linting sauber (`npm run lint`)
- [x] .env.local IST NICHT in Git committed
- [x] netlify.toml konfiguriert

## 🔑 Environment Variables in Netlify Dashboard

**Site Settings > Build & Deploy > Environment variables**

Fügen Sie diese hinzu:
```
SUPABASE_URL = https://your-project.supabase.co
SUPABASE_PUBLISHABLE_KEY = eyJhbGciOiJ... (Ihr öffentlicher Key)
NEXT_PUBLIC_SITE_URL = https://webgmacht.ch
NODE_ENV = production
```

## 🚀 Deploy Steps

1. **In Netlify Dashboard:**
   - Verbinden Sie Ihr GitHub Repository
   - Branch: `main`
   - Build command: `npm run build`
   - Publish directory: `.next`

2. **Verifizieren Sie:**
   - Build erfolgreich abgeschlossen
   - Environment Variables sind gesetzt
   - Deploy-Preview funktioniert
   - Production-Site lädt

## ✨ Nach dem Deploy

- [x] Homepage lädt
- [x] Kontaktformular erscheint
- [x] Modal-Animation funktioniert
- [x] Paket-Karten sind nebeneinander (Desktop)
- [x] Responsive auf Mobile
- [x] CSP Headers gesetzt

## 🔍 Troubleshooting

**Build fehlgeschlagen:**
- Logs in Netlify Dashboard prüfen
- Stellen Sie sicher: `npm run build` lokal funktioniert
- Environment Variables sind alle gesetzt

**Secrets-Scanner findet etwas:**
- .env.local ist NICHT committet
- Keine hardcodierten API Keys im Code
- .gitignore hat `.env*` Regel

**Kontaktformular sendet nicht:**
- SUPABASE_URL und SUPABASE_PUBLISHABLE_KEY sind in Netlify gesetzt
- Supabase Projekt existiert und ist aktiv
- Database Tabelle `contact_requests` existiert

## 📞 Support

Bei Fragen: Siehe `DEPLOYMENT.md` im Root-Verzeichnis
