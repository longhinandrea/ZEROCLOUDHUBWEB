# ZeroCloudHub — Pubblicazione gratis su GitHub Pages

Il sito è 100% statico (HTML + CSS + JS) e pronto per essere pubblicato gratis su **GitHub Pages**.

## Cosa devi fare tu su GitHub (3 minuti)

1. **Crea un nuovo repository pubblico** su [github.com/new](https://github.com/new) (es. `zerocloudhub-web`), **senza** aggiungere README o `.gitignore` (è già tutto pronto qui).
2. **Carica questo repository** dal terminale nella cartella `ZEROCLOUDHUBWEB`:
   ```powershell
   git remote add origin https://github.com/TUO-UTENTE/zerocloudhub-web.git
   git branch -M main
   git push -u origin main
   ```
   *(Oppure apri la cartella con GitHub Desktop e clicca Publish Repository.)*
3. **Attiva GitHub Pages**:
   - Su GitHub vai su **Settings → Pages**.
   - In **Source** scegli **Deploy from a branch** → Branch **`main`** / folder **`/ (root)`** → **Save**.
   - Dopo ~1 minuto il sito sarà online gratis su `https://TUO-UTENTE.github.io/zerocloudhub-web/`.

## Se colleghi un dominio personalizzato (es. `www.zerocloudhub.it`)
- Crea il file `CNAME` nella root con scritto `www.zerocloudhub.it` (come in `SNAPOSTWEB`) e imposta i record DNS del tuo provider verso GitHub Pages.

## Cose da completare quando sei pronto
- **Installer Windows**: metti il file `StockHubZero_Setup.exe` dentro la cartella `download/`.
- **Modulo contatti**: crea un form gratuito su [formspree.io](https://formspree.io) e sostituisci `SOSTITUISCI_ID` in `index.html` e `en.html`.
- **Screenshot reali**: nelle pagine `stockhub-zero.html` e `zero-label.html` trovi i segnaposto con il nome file suggerito in `assets/`.

