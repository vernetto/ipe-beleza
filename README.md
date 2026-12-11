# Ipê — shop dimostrativo di bellezza brasiliana

https://ipe-beleza.pages.dev · Cloudflare Pages + Functions, dati su R2 (`ipe-beleza-data`), pagamenti Stripe Checkout.

## Struttura
- `public/`: frontend (vanilla JS, navigazione con hash; IT/EN/PT; carrello in localStorage).
- `functions/api/[[route]].js`: API (catalogo, registrazione/login, profilo, ordini, checkout, webhook Stripe, amministrazione).
- `src/catalog.js`: prodotti e prezzi (il server ricalcola sempre i totali).
- `src/lib.js`: password PBKDF2, sessioni (cookie HttpOnly, token salvato solo come hash), archivio JSON su R2.

Dati su R2: `users/<id>.json`, `emails/<sha256(email)>`, `sessions/<sha256(token)>.json`, `orders/<id>.json`, `user-orders/<uid>/<id>`.
D1/KV non sono usati perché il token di deploy ha solo i permessi Pages e R2.

## Comandi
- Sviluppo: `npm run dev` (http://localhost:8801, R2 simulato; `.dev.vars` per i segreti locali).
- Deploy: `npx wrangler pages deploy public --project-name ipe-beleza --branch main`.

## Attivare i pagamenti (Stripe, modalità test)
1. Account gratuito su stripe.com → Sviluppatori → Chiavi API → copia la **chiave segreta di test** (`sk_test_…`).
2. `npx wrangler pages secret put STRIPE_SECRET_KEY --project-name ipe-beleza`
3. (Consigliato) Webhook: Sviluppatori → Webhook → endpoint `https://ipe-beleza.pages.dev/api/stripe/webhook`, evento `checkout.session.completed`; poi
   `npx wrangler pages secret put STRIPE_WEBHOOK_SECRET --project-name ipe-beleza` con il `whsec_…`.
   Senza webhook l'ordine viene confermato comunque al ritorno dalla pagina di pagamento.
4. Ridistribuire (i segreti valgono dal deploy successivo).

Carta di prova: 4242 4242 4242 4242, qualsiasi data futura e CVC.

## Amministrazione
`npx wrangler pages secret put ADMIN_EMAILS --project-name ipe-beleza` (email separate da virgola), poi ridistribuire.
Gli account con quelle email vedono la pagina `#/admin`: utenti, ordini, cambio di stato (pagato, spedito, consegnato, annullato).

## Prima di vendere davvero
Prodotti, prezzi e foto reali; dati dell'azienda, condizioni di vendita, privacy e cookie (GDPR); IVA; chiave Stripe live;
email transazionali (conferma ordine, reset password: oggi manca il recupero della password); limitazione dei tentativi di login; D1 al posto di R2 per gli ordini.
