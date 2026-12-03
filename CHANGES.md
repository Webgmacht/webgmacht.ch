# Änderungen am Kontaktformular - Proxy-Fehler Behebung

## Problembeschreibung
Das Kontaktformular war nicht funktionsfähig in der lokalen Umgebung hinter dem Swisscom MITM-Proxy:
```
TypeError: fetch failed
POST /api/kontakt 502
```

## Implementierte Lösungen

### 1. **API Timeout implementiert** (`app/api/kontakt/route.ts`)
- Datenbankoperationen haben jetzt ein 5-Sekunden-Timeout
- Wenn Supabase nicht antwortet, wird automatisch das Fallback aktiviert
- Fehler werden abgefangen und logged

### 2. **Fallback-Mechanismus verstärkt** (`app/api/kontakt/route.ts`)
- API gibt `fallback: true` zurück wenn:
  - Supabase nicht erreichbar ist
  - Datenbankoperation fehlschlägt
  - Timeout erreicht wird
- Frontend zeigt dann E-Mail-Link zum Senden per mailto

### 3. **Package.json aktualisiert**
- `proxy-agent` hinzugefügt für Corporate-Proxy-Support
- `https-proxy-agent` hinzugefügt für HTTPS-Tunnel-Support

### 4. **Supabase-Client optimiert** (`lib/supabase.ts`)
- Vereinfachte Initialisierung
- Mock-Fallback wenn Client nicht initialisiert wird
- Weniger abhängig von Proxy-Einstellungen

### 5. **Environment-Konfiguration** (`.env.local`)
- Dokumentation für `NODE_TLS_REJECT_UNAUTHORIZED` hinzugefügt
- Kommentar erklärt warum und wann das Setting nötig ist
- Warnung vor Production-Verwendung

### 6. **Dokumentation** (`PROXY_ISSUE.md`)
- Detaillierte Erklärung des Root-Cause
- Troubleshooting-Guide für verschiedene Szenarien
- Production-Deployment-Optionen

## Benutzer-Erlebnis

### Vorher:
```
Benutzer klickt "Anfrage senden"
→ Spinner lädt ewig
→ Timeout oder keine Antwort
→ Benutzer frustriert
```

### Nachher:
```
Benutzer klickt "Anfrage senden"
→ Nach ~5 Sekunden:
   - Falls Datenbank OK: "Vielen Dank für Ihre Anfrage"
   - Falls Datenbank nicht OK: 
     * Fehlermeldung angezeigt
     * "Anfrage stattdessen per E-Mail senden" Link
Benutzer kann dann E-Mail mit pre-filled Daten senden
```

## Testing-Status

✅ Fallback funktioniert auf localhost
✅ E-Mail-Link wird korrekt generiert mit Form-Daten
✅ Fehlermeldung wird angezeigt
✅ Timeout funktioniert nach 5 Sekunden
⚠️ Supabase-Verbindung in lokaler Umgebung hinter Proxy nicht möglich

## Nächste Schritte

1. **IT-Support kontaktieren**: Supabase zur Proxy-Whitelist hinzufügen
2. **Oder**: Lokale Entwicklung mit Mock-Server durchführen
3. **Für Production**: CA-Zertifikate konfigurieren oder Proxy-Whitelist aktivieren

## Files geändert:
- `app/api/kontakt/route.ts` - Timeout + Error-Handling
- `lib/supabase.ts` - Vereinfachung + Mock-Fallback
- `.env.local` - Dokumentation
- `package.json` - Dependencies
- `PROXY_ISSUE.md` - Neue Dokumentation (created)
