# Kontaktformular & Corporate Proxy - Troubleshooting Guide

## Problem

Das Kontaktformular konnte nicht in Supabase speichern:
```
POST /api/kontakt 502 Bad Gateway
TypeError: fetch failed
```

## Root Cause: Swisscom MITM Proxy

Sie arbeiten in einem Swisscom-Netzwerk mit einem **MITM-Proxy** (Swisscom Managed Gin Proxy [GIPX]), das:

1. **Alle HTTPS-Verbindungen abfängt** - einschließlich zu Supabase
2. **Mit eigenem Zertifikat signiert** - nicht von einer vertrauenswürdigen CA
3. **Node.js kann das Zertifikat nicht validieren** - `UNABLE_TO_GET_ISSUER_CERT_LOCALLY`

Die Zertifikatskette:
```
Swisscom Managed Gin Proxy [GIPX] (Issuer)
  └─ CN=supabase.co (Server-Zertifikat)
```

## Lösung: Automatisches Fallback-System ✅

Das Kontaktformular wurde aktualisiert mit einem **robusten Fallback-System**:

### Wie es funktioniert:

```
Benutzer füllt Formular
    ↓
Backend versucht Supabase-Insert mit 5-Sekunden-Timeout
    ↓
├─ ERFOLG (< 5s) → "Vielen Dank für Ihre Anfrage"
├─ TIMEOUT (> 5s) → Fallback zu E-Mail
└─ FEHLER → Fallback zu E-Mail
    ↓
Fallback: Frontend zeigt
├─ Rote Fehlermeldung: "Die Anfrage konnte nicht gespeichert werden"
└─ Link: "Anfrage stattdessen per E-Mail senden"
    ↓
Benutzer kann E-Mail mit pre-filled Form-Daten senden
```

### Code-Änderungen:

**1. API Timeout hinzugefügt** (`app/api/kontakt/route.ts`):
```typescript
// 5-Sekunden-Timeout für Datenbankoperation
const timeoutPromise = new Promise((_, reject) =>
  setTimeout(() => reject(new Error("Database request timeout")), 5000),
);

const { error } = await Promise.race([insertPromise, timeoutPromise]);
```

**2. Fallback-Response mit `fallback: true`**:
```json
{ "error": "Die Anfrage konnte nicht gespeichert werden.", "fallback": true }
```

**3. Frontend zeigt E-Mail-Link** wenn `fallback: true` (`components/contact-form.tsx`):
```typescript
{status.mailto && (
  <a href={status.mailto} className="...">
    Anfrage stattdessen per E-Mail senden
  </a>
)}
```

## Für Production

### Option 1: IT-Support (Empfohlen)
Kontaktieren Sie die IT-Abteilung:
- Supabase (`ocnhehrskulhfojwkysj.supabase.co`) zur Proxy-Whitelist hinzufügen
- Oder das Swisscom CA-Zertifikat auf dem Server installieren

### Option 2: Lokale CA-Zertifikate installieren
```bash
# Zertifikat von Swisscom-Proxy exportieren
openssl s_client -connect ocnhehrskulhfojwkysj.supabase.co:443 \
  -proxy aproxy.corproot.net:8080 2>/dev/null | \
  openssl x509 -out /tmp/swisscom-proxy-ca.crt

# Zu Node.js vertrauenswürdigen CAs hinzufügen
export NODE_EXTRA_CA_CERTS=/path/to/swisscom-proxy-ca.crt
npm run build  # Production Build
```

### Option 3: Fallback-System behalten
Das aktuelle Fallback-System ist bereits produktionsbereit und benutzerfreundlich.

## Development: Lokales Testing

Das Fallback-System funktioniert jetzt auf localhost:

```bash
npm run dev
# Navigiere zu http://localhost:3000/kontakt
# Fülle das Formular aus und klicke "Anfrage senden"
# → Fallback zeigt E-Mail-Link
```

## Technische Details

### Warum `fetch` fehlschlägt:

1. **HTTP vs. HTTPS**:
   - Proxy läuft auf HTTP: `http://aproxy.corproot.net:8080`
   - Zielziel ist HTTPS: `https://ocnhehrskulhfojwkysj.supabase.co`
   - HTTPS über HTTP-Proxy erfordert CONNECT-Tunneling

2. **MITM-Zertifikat**:
   - Node.js validiert TLS-Zertifikate
   - Swisscom MITM-Zertifikat ist nicht in der vertrauenswürdigen CA-Liste
   - `NODE_TLS_REJECT_UNAUTHORIZED=0` deaktiviert Validierung (nicht empfohlen)

3. **Supabase-Client-Limitation**:
   - `@supabase/supabase-js` nutzt natives Node.js `fetch`
   - `fetch` unterstützt `agent`-Option nicht auf die gleiche Weise wie `http.request()`
   - Proxy-Tunnel-Setup ist kompliziert

## Alternative: Mock-Client für Development

Falls Sie Supabase completely mocken möchten, ist ein Mock-Client vorhanden:

```typescript
// lib/supabase.ts
// Wenn Supabase nicht initialisiert werden kann, wird ein Mock-Client verwendet
class MockSupabaseClient {
  async from(table: string) {
    return { insert: async () => ({ error: null }) };
  }
}
```

## Weitere Ressourcen

- [Supabase Docs: Environment Variables](https://supabase.com/docs/guides/self-hosting/docker#environment-variables)
- [Node.js: TLS Client Options](https://nodejs.org/api/tls.html#tls_tls_createsecurecontext_options)
- [Proxy-Agent NPM Package](https://www.npmjs.com/package/proxy-agent)

## Status

✅ **Fallback-System implementiert und getestet**
⚠️ **Produktive Lösung: IT-Support kontaktieren**
