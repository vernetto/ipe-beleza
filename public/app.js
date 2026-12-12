// Ipê — frontend (vanilla JS, navigazione con hash)
const T = {
  it: {
    demo: "Negozio dimostrativo: i pagamenti sono in modalità test e nessun ordine verrà spedito. Carta di prova",
    demoOff: "Negozio dimostrativo: i pagamenti non sono ancora attivi.",
    shop: "Shop", all: "Tutti",
    heroEyebrow: "Bellezza dal Brasile", heroTitle: "La tua pelle, <em>in fiore</em>.",
    heroLead: "Creme, oli e profumi con i tesori della natura brasiliana: cupuaçu, açaí, murumuru, maracujá. Formule delicate, profumi che sanno di sole.",
    discover: "Scopri lo shop", perfumes: "I profumi",
    shopBy: "Scegli per categoria", bestsellers: "Le più amate", seeAll: "Vedi tutto",
    storyEyebrow: "I nostri ingredienti", storyTitle: "Dalla foresta e dalla costa del Brasile",
    storyText: "Ogni prodotto Ipê nasce da un ingrediente simbolo della biodiversità brasiliana. Burri vegetali, oli preziosi e frutti ricchi di vitamine: scelti per prendersi cura di te con leggerezza.",
    ingr: [["Cupuaçu", "burro che nutre in profondità"], ["Murumuru", "morbidezza per ricci e lunghezze"], ["Camu-camu", "vitamina C che illumina"], ["Priprioca", "radice profumata dell'Amazzonia"]],
    perks: [["Spedizione gratuita", "sopra i 49 €"], ["Pagamento sicuro", "con Stripe"], ["Reso facile", "entro 30 giorni"]],
    add: "Aggiungi", addToCart: "Aggiungi al carrello", added: "Aggiunto al carrello", viewCart: "Vedi carrello",
    cart: "Carrello", cartEmpty: "Il tuo carrello è vuoto.", keepShopping: "Continua lo shopping",
    subtotal: "Subtotale", shipping: "Spedizione", free: "Gratis", total: "Totale",
    freeLeft: (x) => `Ti mancano ${x} per la spedizione gratuita`, freeOk: "Hai diritto alla spedizione gratuita ✨",
    remove: "Rimuovi", checkout: "Procedi all'acquisto", loginToCheckout: "Accedi per completare l'acquisto",
    shippingAddress: "Indirizzo di spedizione", name: "Nome e cognome", street: "Via e numero", zip: "CAP", city: "Città", country: "Paese", phone: "Telefono (facoltativo)",
    saveAddress: "Salva questo indirizzo nel mio account", pay: "Paga con Stripe", orderSummary: "Riepilogo dell'ordine",
    payNote: "Verrai indirizzata alla pagina di pagamento sicura di Stripe.",
    paymentsOff: "I pagamenti non sono ancora configurati: manca la chiave Stripe sul server.",
    thanks: "Grazie per il tuo ordine!", thanksText: (id) => `Abbiamo ricevuto il pagamento dell'ordine ${id}. Ti scriveremo quando sarà spedito.`,
    pendingPay: "Il pagamento non risulta ancora completato. Se hai pagato, ricarica tra qualche secondo.",
    myOrders: "I miei ordini",
    login: "Accedi", register: "Crea un account", logout: "Esci", email: "Email", password: "Password",
    noAccount: "Non hai un account?", haveAccount: "Hai già un account?", welcome: (n) => `Ciao, ${n}`,
    account: "Il mio account", profile: "Profilo", saveProfile: "Salva", saved: "Salvato",
    changePassword: "Cambia password", currentPassword: "Password attuale", newPassword: "Nuova password (min. 8 caratteri)",
    deleteAccount: "Elimina account", deleteConfirm: "Per eliminare l'account inserisci la password. Gli ordini restano archiviati per obblighi contabili.",
    orders: "Ordini", noOrders: "Non hai ancora effettuato ordini.", order: "Ordine", date: "Data", status: "Stato",
    admin: "Amministrazione", users: "Utenti", customer: "Cliente", registered: "Registrata il",
    st: { pending: "In attesa di pagamento", paid: "Pagato", shipped: "Spedito", delivered: "Consegnato", cancelled: "Annullato" },
    err: { login_failed: "Email o password non corrette.", email_taken: "Esiste già un account con questa email.", email_invalid: "Email non valida.",
      password_short: "La password deve avere almeno 8 caratteri.", name_required: "Inserisci il tuo nome.", password_wrong: "Password non corretta.",
      address_incomplete: "Completa l'indirizzo di spedizione.", payments_not_configured: "I pagamenti non sono ancora attivi.",
      cart_invalid: "Il carrello contiene prodotti non validi.", cart_empty: "Il carrello è vuoto.", payment_provider_error: "Errore del servizio di pagamento, riprova.",
      login_required: "Devi accedere.", generic: "Qualcosa è andato storto. Riprova." },
    footerText: "Bellezza ispirata al Brasile, con ingredienti naturali e profumi solari. Sito dimostrativo.",
    help: "Aiuto", shippingInfo: "Spedizioni e resi", contact: "Contatti", notFound: "Pagina non trovata.", back: "Torna alla home",
    size: "Formato", qty: "Quantità",
  },
  en: {
    demo: "Demo store: payments run in test mode and no order will be shipped. Test card",
    demoOff: "Demo store: payments are not active yet.",
    shop: "Shop", all: "All",
    heroEyebrow: "Beauty from Brazil", heroTitle: "Your skin, <em>in bloom</em>.",
    heroLead: "Creams, oils and fragrances made with Brazil's natural treasures: cupuaçu, açaí, murumuru, passion fruit. Gentle formulas, scents that feel like sunshine.",
    discover: "Shop now", perfumes: "Fragrances",
    shopBy: "Shop by category", bestsellers: "Most loved", seeAll: "See all",
    storyEyebrow: "Our ingredients", storyTitle: "From Brazil's forests and coastline",
    storyText: "Every Ipê product is built around an ingredient that symbolises Brazilian biodiversity. Plant butters, precious oils and vitamin-rich fruits, chosen to care for you with a light touch.",
    ingr: [["Cupuaçu", "deeply nourishing butter"], ["Murumuru", "softness for curls and lengths"], ["Camu-camu", "radiance-boosting vitamin C"], ["Priprioca", "the fragrant Amazon root"]],
    perks: [["Free shipping", "over €49"], ["Secure payment", "with Stripe"], ["Easy returns", "within 30 days"]],
    add: "Add", addToCart: "Add to bag", added: "Added to your bag", viewCart: "View bag",
    cart: "Bag", cartEmpty: "Your bag is empty.", keepShopping: "Keep shopping",
    subtotal: "Subtotal", shipping: "Shipping", free: "Free", total: "Total",
    freeLeft: (x) => `${x} away from free shipping`, freeOk: "You've unlocked free shipping ✨",
    remove: "Remove", checkout: "Checkout", loginToCheckout: "Sign in to check out",
    shippingAddress: "Shipping address", name: "Full name", street: "Street and number", zip: "Postcode", city: "City", country: "Country", phone: "Phone (optional)",
    saveAddress: "Save this address to my account", pay: "Pay with Stripe", orderSummary: "Order summary",
    payNote: "You'll be taken to Stripe's secure payment page.",
    paymentsOff: "Payments are not configured yet: the Stripe key is missing on the server.",
    thanks: "Thank you for your order!", thanksText: (id) => `We've received payment for order ${id}. We'll email you when it ships.`,
    pendingPay: "The payment isn't confirmed yet. If you paid, reload in a few seconds.",
    myOrders: "My orders",
    login: "Sign in", register: "Create an account", logout: "Sign out", email: "Email", password: "Password",
    noAccount: "No account yet?", haveAccount: "Already have an account?", welcome: (n) => `Hi, ${n}`,
    account: "My account", profile: "Profile", saveProfile: "Save", saved: "Saved",
    changePassword: "Change password", currentPassword: "Current password", newPassword: "New password (min. 8 characters)",
    deleteAccount: "Delete account", deleteConfirm: "Enter your password to delete your account. Orders are kept for accounting purposes.",
    orders: "Orders", noOrders: "You haven't placed any orders yet.", order: "Order", date: "Date", status: "Status",
    admin: "Admin", users: "Users", customer: "Customer", registered: "Joined",
    st: { pending: "Awaiting payment", paid: "Paid", shipped: "Shipped", delivered: "Delivered", cancelled: "Cancelled" },
    err: { login_failed: "Wrong email or password.", email_taken: "An account with this email already exists.", email_invalid: "Invalid email.",
      password_short: "Password must be at least 8 characters.", name_required: "Please enter your name.", password_wrong: "Wrong password.",
      address_incomplete: "Please complete the shipping address.", payments_not_configured: "Payments are not active yet.",
      cart_invalid: "Your bag contains invalid items.", cart_empty: "Your bag is empty.", payment_provider_error: "Payment service error, please retry.",
      login_required: "Please sign in.", generic: "Something went wrong. Please try again." },
    footerText: "Beauty inspired by Brazil, with natural ingredients and sunny scents. Demo website.",
    help: "Help", shippingInfo: "Shipping & returns", contact: "Contact", notFound: "Page not found.", back: "Back to home",
    size: "Size", qty: "Quantity",
  },
  pt: {
    demo: "Loja de demonstração: pagamentos em modo de teste, nenhum pedido será enviado. Cartão de teste",
    demoOff: "Loja de demonstração: os pagamentos ainda não estão ativos.",
    shop: "Loja", all: "Todos",
    heroEyebrow: "Beleza do Brasil", heroTitle: "Sua pele, <em>em flor</em>.",
    heroLead: "Cremes, óleos e perfumes com os tesouros da natureza brasileira: cupuaçu, açaí, murumuru, maracujá. Fórmulas suaves, perfumes com cheiro de sol.",
    discover: "Conheça a loja", perfumes: "Perfumes",
    shopBy: "Compre por categoria", bestsellers: "Os mais amados", seeAll: "Ver tudo",
    storyEyebrow: "Nossos ingredientes", storyTitle: "Da floresta e do litoral do Brasil",
    storyText: "Cada produto Ipê nasce de um ingrediente símbolo da biodiversidade brasileira. Manteigas vegetais, óleos preciosos e frutas ricas em vitaminas, escolhidos para cuidar de você com leveza.",
    ingr: [["Cupuaçu", "manteiga de nutrição profunda"], ["Murumuru", "maciez para cachos e comprimento"], ["Camu-camu", "vitamina C que ilumina"], ["Priprioca", "raiz perfumada da Amazônia"]],
    perks: [["Frete grátis", "acima de 49 €"], ["Pagamento seguro", "com Stripe"], ["Troca fácil", "em até 30 dias"]],
    add: "Adicionar", addToCart: "Adicionar à sacola", added: "Adicionado à sacola", viewCart: "Ver sacola",
    cart: "Sacola", cartEmpty: "Sua sacola está vazia.", keepShopping: "Continuar comprando",
    subtotal: "Subtotal", shipping: "Frete", free: "Grátis", total: "Total",
    freeLeft: (x) => `Faltam ${x} para o frete grátis`, freeOk: "Você ganhou frete grátis ✨",
    remove: "Remover", checkout: "Finalizar compra", loginToCheckout: "Entre para finalizar a compra",
    shippingAddress: "Endereço de entrega", name: "Nome completo", street: "Rua e número", zip: "CEP / código postal", city: "Cidade", country: "País", phone: "Telefone (opcional)",
    saveAddress: "Salvar este endereço na minha conta", pay: "Pagar com Stripe", orderSummary: "Resumo do pedido",
    payNote: "Você será levada à página de pagamento segura da Stripe.",
    paymentsOff: "Os pagamentos ainda não estão configurados: falta a chave Stripe no servidor.",
    thanks: "Obrigada pelo seu pedido!", thanksText: (id) => `Recebemos o pagamento do pedido ${id}. Avisaremos quando for enviado.`,
    pendingPay: "O pagamento ainda não foi confirmado. Se você pagou, recarregue em alguns segundos.",
    myOrders: "Meus pedidos",
    login: "Entrar", register: "Criar conta", logout: "Sair", email: "E-mail", password: "Senha",
    noAccount: "Ainda não tem conta?", haveAccount: "Já tem conta?", welcome: (n) => `Olá, ${n}`,
    account: "Minha conta", profile: "Perfil", saveProfile: "Salvar", saved: "Salvo",
    changePassword: "Alterar senha", currentPassword: "Senha atual", newPassword: "Nova senha (mín. 8 caracteres)",
    deleteAccount: "Excluir conta", deleteConfirm: "Digite sua senha para excluir a conta. Os pedidos ficam arquivados por obrigações contábeis.",
    orders: "Pedidos", noOrders: "Você ainda não fez pedidos.", order: "Pedido", date: "Data", status: "Status",
    admin: "Administração", users: "Usuárias", customer: "Cliente", registered: "Cadastro em",
    st: { pending: "Aguardando pagamento", paid: "Pago", shipped: "Enviado", delivered: "Entregue", cancelled: "Cancelado" },
    err: { login_failed: "E-mail ou senha incorretos.", email_taken: "Já existe uma conta com este e-mail.", email_invalid: "E-mail inválido.",
      password_short: "A senha precisa ter pelo menos 8 caracteres.", name_required: "Digite seu nome.", password_wrong: "Senha incorreta.",
      address_incomplete: "Complete o endereço de entrega.", payments_not_configured: "Os pagamentos ainda não estão ativos.",
      cart_invalid: "A sacola contém itens inválidos.", cart_empty: "A sacola está vazia.", payment_provider_error: "Erro no serviço de pagamento, tente de novo.",
      login_required: "Faça login.", generic: "Algo deu errado. Tente novamente." },
    footerText: "Beleza inspirada no Brasil, com ingredientes naturais e perfumes ensolarados. Site de demonstração.",
    help: "Ajuda", shippingInfo: "Entregas e trocas", contact: "Contato", notFound: "Página não encontrada.", back: "Voltar ao início",
    size: "Tamanho", qty: "Quantidade",
  },
};

// ---------- stato ----------
const S = {
  lang: localStorage.getItem("ipe_lang") || ({ pt: "pt", en: "en" }[navigator.language.slice(0, 2)] || "it"),
  cart: JSON.parse(localStorage.getItem("ipe_cart") || "[]"),
  user: null, products: [], categories: {}, shipping: { price: 590, freeFrom: 4900 }, config: { payments: false, testMode: true },
};
const t = () => T[S.lang];
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = (c) => new Intl.NumberFormat({ it: "it-IT", en: "en-IE", pt: "pt-BR" }[S.lang], { style: "currency", currency: "EUR" }).format(c / 100);
const fmtDate = (d) => new Date(d).toLocaleDateString({ it: "it-IT", en: "en-GB", pt: "pt-BR" }[S.lang], { day: "numeric", month: "short", year: "numeric" });
const product = (id) => S.products.find((p) => p.id === id);

async function api(path, opts = {}) {
  const res = await fetch(`/api${path}`, {
    method: opts.method || "GET", credentials: "same-origin",
    headers: opts.body ? { "content-type": "application/json" } : {},
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) { const e = new Error(data.error || "generic"); e.code = data.error || "generic"; e.status = res.status; throw e; }
  return data;
}
const errMsg = (e) => t().err[e.code] || t().err.generic;

// ---------- carrello ----------
function saveCart() { localStorage.setItem("ipe_cart", JSON.stringify(S.cart)); updateCartCount(); }
function addToCart(id, qty = 1) {
  const line = S.cart.find((l) => l.id === id);
  if (line) line.qty = Math.min(20, line.qty + qty); else S.cart.push({ id, qty: Math.min(20, qty) });
  saveCart();
  toast(`${t().added} <a href="#/carrello">${t().viewCart}</a>`);
}
function cartTotals() {
  const lines = S.cart.map((l) => ({ ...l, p: product(l.id) })).filter((l) => l.p);
  const subtotal = lines.reduce((s, l) => s + l.p.price * l.qty, 0);
  const shipping = !lines.length || subtotal >= S.shipping.freeFrom ? 0 : S.shipping.price;
  return { lines, subtotal, shipping, total: subtotal + shipping, count: lines.reduce((s, l) => s + l.qty, 0) };
}
function updateCartCount() {
  const n = cartTotals().count, el = $("#cartCount");
  el.textContent = n; el.hidden = !n;
}
let toastTimer;
function toast(html) {
  const el = $("#toast"); el.innerHTML = html; el.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
}

// ---------- illustrazioni dei prodotti (SVG) ----------
let svgN = 0;
function productSVG(p) {
  const [light, dark] = p.colors, g = `g${++svgN}`;
  const defs = `<defs><linearGradient id="${g}" x1="0" x2="1"><stop offset="0" stop-color="${dark}"/><stop offset=".55" stop-color="${dark}" stop-opacity=".82"/><stop offset="1" stop-color="${dark}" stop-opacity=".95"/></linearGradient>
    <linearGradient id="${g}s" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>`;
  const label = (x, y, w, h, size = 15) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${light}"/>
    <text x="${x + w / 2}" y="${y + h / 2 + size * 0.35}" text-anchor="middle" font-family="Cormorant Garamond,serif" font-weight="600" font-size="${size}" fill="${dark}" letter-spacing="2">IPÊ</text>`;
  const shapes = {
    jar: `<rect x="40" y="70" width="120" height="22" rx="8" fill="${dark}"/><rect x="34" y="92" width="132" height="110" rx="22" fill="url(#${g})"/>${label(56, 125, 88, 42, 18)}<rect x="44" y="98" width="20" height="96" rx="10" fill="url(#${g}s)"/>`,
    bottle: `<rect x="82" y="30" width="36" height="34" rx="6" fill="#2b2024" opacity=".85"/><rect x="88" y="62" width="24" height="18" fill="${dark}"/><path d="M60 100 Q60 80 88 80 H112 Q140 80 140 100 V206 Q140 214 132 214 H68 Q60 214 60 206 Z" fill="url(#${g})"/>${label(72, 128, 56, 62)}<rect x="66" y="96" width="14" height="110" rx="7" fill="url(#${g}s)"/>`,
    tube: `<path d="M64 38 H136 L128 178 H72 Z" fill="url(#${g})"/><rect x="60" y="30" width="80" height="12" rx="3" fill="${dark}"/><rect x="78" y="178" width="44" height="34" rx="6" fill="#fff" stroke="${dark}" stroke-width="2"/>${label(78, 90, 44, 54, 13)}<rect x="72" y="44" width="10" height="126" rx="5" fill="url(#${g}s)"/>`,
    dropper: `<ellipse cx="100" cy="40" rx="15" ry="18" fill="#2b2024"/><rect x="88" y="54" width="24" height="34" rx="4" fill="${light}" stroke="#2b2024" stroke-width="3"/><rect x="62" y="88" width="76" height="120" rx="16" fill="url(#${g})"/>${label(74, 126, 52, 56, 13)}<rect x="68" y="94" width="12" height="108" rx="6" fill="url(#${g}s)"/>`,
    stick: `<rect x="76" y="40" width="48" height="70" rx="10" fill="${dark}"/><rect x="72" y="108" width="56" height="100" rx="12" fill="url(#${g})"/>${label(80, 140, 40, 38, 11)}<rect x="78" y="114" width="9" height="88" rx="4" fill="url(#${g}s)"/>`,
    perfume: `<rect x="80" y="28" width="40" height="44" rx="6" fill="#c9a227"/><rect x="88" y="70" width="24" height="16" fill="#b8912a"/><path d="M50 98 L70 84 H130 L150 98 V196 L130 212 H70 L50 196 Z" fill="url(#${g})" stroke="${dark}" stroke-width="2"/>${label(72, 128, 56, 40, 15)}<path d="M60 100 L74 92 V204 L60 194 Z" fill="url(#${g}s)"/>`,
  };
  return `<svg class="prod" viewBox="0 0 200 240" role="img" aria-label="${esc(p.name[S.lang])}">${defs}${shapes[p.shape] || shapes.jar}</svg>`;
}
const bgFor = (p) => `background:linear-gradient(160deg,${p.colors[0]},#fff 85%)`;

// ---------- componenti ----------
function productCard(p) {
  return `<a class="product-card" href="#/p/${p.id}">
    <div class="pic" style="${bgFor(p)}">${productSVG(p)}</div>
    <span class="muted" style="font-size:.82rem">${esc(S.categories[p.cat]?.[S.lang] || "")} · ${esc(p.size)}</span>
    <h3>${esc(p.name[S.lang])}</h3>
    <div class="meta"><span class="price">${money(p.price)}</span><button class="add-mini" data-add="${p.id}">${t().add}</button></div>
  </a>`;
}

function renderChrome() {
  document.documentElement.lang = S.lang === "pt" ? "pt-BR" : S.lang;
  const tt = t();
  $("#demoBar").innerHTML = S.config.payments && S.config.testMode ? `${tt.demo} <code>4242 4242 4242 4242</code>` : S.config.payments ? "" : tt.demoOff;
  $("#demoBar").hidden = S.config.payments && !S.config.testMode;
  const nav = `<a href="#/shop">${tt.shop}</a>` + Object.entries(S.categories).map(([k, v]) => `<a href="#/shop?cat=${k}">${esc(v[S.lang])}</a>`).join("");
  $("#mainNav").innerHTML = nav;
  let mob = $(".mobile-nav");
  if (!mob) { mob = document.createElement("nav"); mob.className = "mobile-nav"; $(".site-header").appendChild(mob); }
  mob.innerHTML = nav;
  $("#langSwitch").innerHTML = ["it", "en", "pt"].map((l) => `<button data-lang="${l}" class="${l === S.lang ? "on" : ""}">${l.toUpperCase()}</button>`).join("");
  $("#accountLink").classList.toggle("logged", !!S.user);
  $("#accountLink").href = S.user ? "#/account" : "#/accedi";
  $("#footer").innerHTML = `<div class="wave" aria-hidden="true" style="margin:-48px 0 40px"></div><div class="container footer-grid">
    <div><div class="logo" style="font-size:1.7rem">Ipê</div><p class="muted" style="max-width:26em">${tt.footerText}</p></div>
    <div><b>${tt.shop}</b>${Object.entries(S.categories).map(([k, v]) => `<a href="#/shop?cat=${k}">${esc(v[S.lang])}</a>`).join("")}</div>
    <div><b>${tt.help}</b><a href="#/account">${tt.account}</a><a href="#/carrello">${tt.cart}</a><span class="muted">${tt.shippingInfo}</span></div>
  </div><div class="container muted" style="margin-top:28px;font-size:.82rem">© ${new Date().getFullYear()} Ipê</div>`;
  updateCartCount();
}

// ---------- pagine ----------
const pages = {
  home() {
    const tt = t(), ps = S.products;
    const hero = ["edp-ipe-dourado", "burro-cupuacu", "edp-brisa"].map(product).filter(Boolean);
    const best = ["burro-cupuacu", "edp-ipe-dourado", "maschera-murumuru", "siero-camu"].map(product).filter(Boolean);
    const catRep = { corpo: "olio-castanha", capelli: "maschera-murumuru", viso: "siero-camu", profumi: "edp-noite" };
    const words = {
      it: {
        pre: "Un piccolo viaggio sensoriale nel cuore del Brasile",
        note: "Ingredienti ispirati alla biodiversità brasiliana",
        ribbon: ["Anima brasiliana", "Ingredienti botanici", "Profumi solari", "Piccoli rituali quotidiani"],
        catIntro: "Trova il tuo rituale",
        catText: "Quattro mondi da esplorare, un solo invito: prenderti un momento per te.",
        explore: "Esplora",
        storyTitle: "La natura del Brasile, sulla tua pelle",
        storyText: "Dalla ricchezza della foresta amazzonica ai profumi della costa: selezioniamo ingredienti botanici che trasformano la cura di sé in un gesto semplice e sensoriale.",
        quote: "La bellezza fiorisce quando ti prendi il tempo di sentirla.",
        quoteLabel: "Il modo Ipê"
      },
      en: {
        pre: "A sensory escape to the heart of Brazil",
        note: "Inspired by Brazil's botanical richness",
        ribbon: ["Brazilian soul", "Botanical ingredients", "Sun-kissed scents", "Everyday little rituals"],
        catIntro: "Find your own ritual",
        catText: "Four worlds to explore, with one invitation: take a little time for yourself.",
        explore: "Explore",
        storyTitle: "The nature of Brazil, on your skin",
        storyText: "From the richness of the Amazon rainforest to the scents of the coast, we choose botanical ingredients that make self-care a simple, sensory ritual.",
        quote: "Beauty blooms when you take the time to feel it.",
        quoteLabel: "The Ipê way"
      },
      pt: {
        pre: "Uma viagem sensorial ao coração do Brasil",
        note: "Inspirado na riqueza botânica brasileira",
        ribbon: ["Alma brasileira", "Ingredientes botânicos", "Perfumes ensolarados", "Pequenos rituais diários"],
        catIntro: "Encontre seu ritual",
        catText: "Quatro universos para descobrir, com um convite: reserve um momento para você.",
        explore: "Explore",
        storyTitle: "A natureza do Brasil na sua pele",
        storyText: "Da riqueza da floresta amazônica aos aromas do litoral, escolhemos ingredientes botânicos que transformam o autocuidado em um gesto simples e sensorial.",
        quote: "A beleza floresce quando você reserva um tempo para senti-la.",
        quoteLabel: "O jeito Ipê"
      }
    }[S.lang] || {};
    const portrait = "https://images.pexels.com/photos/31984625/pexels-photo-31984625.jpeg?auto=compress&cs=tinysrgb&w=1400";
    const categoryImages = {
      corpo: "https://images.pexels.com/photos/35533050/pexels-photo-35533050.jpeg?auto=compress&cs=tinysrgb&w=1000",
      capelli: portrait,
      viso: "https://images.pexels.com/photos/30863814/pexels-photo-30863814.jpeg?auto=compress&cs=tinysrgb&w=1000",
      profumi: "https://images.pexels.com/photos/4385298/pexels-photo-4385298.jpeg?auto=compress&cs=tinysrgb&w=1000"
    };
    const ingredientImage = "https://images.pexels.com/photos/35533050/pexels-photo-35533050.jpeg?auto=compress&cs=tinysrgb&w=1200";

    return `
      <section class="hero hero-editorial">
        <div class="hero-sun" aria-hidden="true"></div>
        <div class="container hero-inner hero-layout">
          <div class="hero-copy">
            <div class="hero-overline"><span class="hero-overline-dot"></span>${tt.heroEyebrow}</div>
            <p class="hero-pretitle">${words.pre}</p>
            <h1>${tt.heroTitle}</h1>
            <p class="lead">${tt.heroLead}</p>
            <div class="hero-actions">
              <a class="btn btn-primary" href="#/shop">${tt.discover}<span aria-hidden="true">↗</span></a>
              <a class="btn btn-ghost" href="#/shop?cat=profumi">${tt.perfumes}</a>
            </div>
            <div class="hero-note"><span class="hero-note-mark">✳</span>${words.note}</div>
          </div>
          <div class="hero-stage">
            <div class="hero-photo-wrap">
              <img src="${portrait}" alt="Ritratto di bellezza naturale tra le foglie tropicali" fetchpriority="high">
            </div>
            <div class="hero-sticker"><span>Brasil</span><b>♥</b><small>feito com natureza</small></div>
            <div class="hero-product-card">
              <div class="hero-product-icon">${hero[0] ? productSVG(hero[0]) : ""}</div>
              <div><small>${S.lang === "pt" ? "Favorito Ipê" : S.lang === "en" ? "Ipê favourite" : "Un preferito Ipê"}</small><b>${hero[0] ? esc(hero[0].name[S.lang]) : "Ipê"}</b><span>${hero[0] ? money(hero[0].price) : ""}</span></div>
            </div>
            <a class="hero-photo-credit" href="https://www.pexels.com/photo/portrait-of-woman-among-greenery-in-tropical-setting-31984625/" target="_blank" rel="noopener noreferrer">Photo: Daniel Duarte / Pexels</a>
          </div>
        </div>
      </section>

      <section class="brand-ribbon" aria-label="Ipê">
        <div class="container brand-ribbon-inner">
          ${words.ribbon.map((item, i) => `<div class="brand-ribbon-item"><span>${["✳", "❋", "✺", "✦"][i]}</span>${item}</div>`).join("")}
        </div>
      </section>

      <section class="block category-section">
        <div class="container">
          <div class="editorial-section-head">
            <div><div class="eyebrow">${tt.shopBy}</div><h2>${words.catIntro}</h2></div>
            <p>${words.catText}</p>
          </div>
          <div class="category-editorial-grid">
            ${Object.entries(S.categories).map(([k, v], i) => {
              const p = product(catRep[k]) || ps.find((x) => x.cat === k);
              const image = categoryImages[k] || portrait;
              return `<a class="category-editorial-card category-${k}" href="#/shop?cat=${k}" style="--category-image:url('${image}')">
                <div class="category-editorial-top"><span>0${i + 1} / 04</span><span class="category-arrow">↗</span></div>
                <div class="category-editorial-bottom"><div><h3>${esc(v[S.lang])}</h3><span>${words.explore} ${p ? "· " + esc(p.name[S.lang]) : ""}</span></div></div>
              </a>`;
            }).join("")}
          </div>
        </div>
      </section>

      <section class="block bestseller-section">
        <div class="container">
          <div class="editorial-section-head bestseller-head">
            <div><div class="eyebrow">Ipê selection</div><h2>${tt.bestsellers}</h2></div>
            <a href="#/shop" class="btn btn-ghost">${tt.seeAll}<span aria-hidden="true">↗</span></a>
          </div>
          <div class="products">${best.map(productCard).join("")}</div>
        </div>
      </section>

      <section class="block ingredient-section">
        <div class="container">
          <div class="story story-immersive">
            <div class="story-photo-column">
              <div class="story-photo-frame"><img src="${ingredientImage}" alt="Frutti tropicali freschi provenienti dal Brasile" loading="lazy"></div>
              <div class="story-photo-label"><span>01</span> ${words.quoteLabel}</div>
            </div>
            <div class="story-copy">
              <div class="eyebrow">${tt.storyEyebrow}</div>
              <h2>${words.storyTitle}</h2>
              <p>${words.storyText}</p>
              <div class="ingredients">${tt.ingr.map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join("")}</div>
              <a class="story-link" href="#/shop">${tt.discover} <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </div>
      </section>

      <section class="quote-band">
        <div class="container quote-band-inner"><span class="quote-mark">“</span><div><div class="eyebrow">${words.quoteLabel}</div><p>${words.quote}</p></div><span class="quote-flower" aria-hidden="true">✿</span></div>
      </section>

      <section class="block perks-section"><div class="container perks">${tt.perks.map(([a, b], i) => `<div class="perk-item"><span class="perk-number">0${i + 1}</span><b>${a}</b><span class="muted">${b}</span></div>`).join("")}</div></section>`;
  },
  shop(q) {
    const cat = q.get("cat"), tt = t();
    const list = S.products.filter((p) => !cat || p.cat === cat);
    return `<div class="container" style="padding:44px 22px 80px">
      <h1 style="font-size:2.8rem">${cat ? esc(S.categories[cat]?.[S.lang] || "") : tt.shop}</h1>
      <div class="filters"><a class="chip ${!cat ? "on" : ""}" href="#/shop">${tt.all}</a>${Object.entries(S.categories).map(([k, v]) => `<a class="chip ${cat === k ? "on" : ""}" href="#/shop?cat=${k}">${esc(v[S.lang])}</a>`).join("")}</div>
      <div class="products">${list.map(productCard).join("")}</div></div>`;
  },

  product(_, id) {
    const p = product(id), tt = t();
    if (!p) return pages.notfound();
    return `<div class="container"><div class="breadcrumb"><a href="#/shop">${tt.shop}</a> / <a href="#/shop?cat=${p.cat}">${esc(S.categories[p.cat][S.lang])}</a></div>
      <div class="pdp"><div class="pic" style="${bgFor(p)}">${productSVG(p)}</div>
      <div><div class="eyebrow">${esc(S.categories[p.cat][S.lang])}</div><h1 style="font-size:clamp(2.2rem,4vw,3.2rem)">${esc(p.name[S.lang])}</h1>
        <div class="price">${money(p.price)}</div>
        ${p.notes ? `<div class="notes">${esc(p.notes[S.lang])}</div>` : ""}
        <p style="font-size:1.08rem">${esc(p.desc[S.lang])}</p>
        <p class="muted">${tt.size}: ${esc(p.size)}</p>
        <div class="buy-row"><div class="qty" aria-label="${tt.qty}"><button data-q="-1" aria-label="−">−</button><span id="pq">1</span><button data-q="1" aria-label="+">+</button></div>
          <button class="btn btn-primary" id="buy">${tt.addToCart}</button></div>
        <div class="perks" style="text-align:left;grid-template-columns:1fr;gap:0">${tt.perks.map(([a, b]) => `<div style="padding:6px 0">✓ <b style="font-family:var(--sans);font-size:1rem;display:inline">${a}</b> <span class="muted">${b}</span></div>`).join("")}</div>
      </div></div></div>`;
  },

  cart() {
    const tt = t(), c = cartTotals();
    if (!c.lines.length) return `<div class="container empty"><h1>${tt.cart}</h1><p class="muted">${tt.cartEmpty}</p><a class="btn btn-primary" href="#/shop">${tt.keepShopping}</a></div>`;
    const left = S.shipping.freeFrom - c.subtotal;
    return `<div class="container cart-layout"><div><h1>${tt.cart}</h1>
      ${c.lines.map((l) => `<div class="cart-line"><a class="thumb" href="#/p/${l.id}" style="${bgFor(l.p)}">${productSVG(l.p)}</a>
        <div><h3>${esc(l.p.name[S.lang])}</h3><div class="muted" style="font-size:.88rem">${esc(l.p.size)} · ${money(l.p.price)}</div>
          <div style="display:flex;gap:16px;align-items:center;margin-top:8px"><div class="qty"><button data-cq="${l.id}" data-d="-1">−</button><span>${l.qty}</span><button data-cq="${l.id}" data-d="1">+</button></div>
          <button class="btn-link" data-rm="${l.id}">${tt.remove}</button></div></div>
        <div class="price">${money(l.p.price * l.qty)}</div></div>`).join("")}
      </div><aside class="card"><h3>${tt.orderSummary}</h3>
        <div class="muted" style="font-size:.9rem">${left > 0 ? tt.freeLeft(money(left)) : tt.freeOk}</div>
        <div class="progress"><i style="width:${Math.min(100, (c.subtotal / S.shipping.freeFrom) * 100)}%"></i></div>
        ${summaryRows(c)}
        <a class="btn btn-primary btn-block" style="margin-top:18px" href="${S.user ? "#/checkout" : "#/accedi?next=checkout"}">${S.user ? tt.checkout : tt.loginToCheckout}</a>
      </aside></div>`;
  },

  checkout() {
    const tt = t(), c = cartTotals();
    if (!S.user) { location.hash = "#/accedi?next=checkout"; return ""; }
    if (!c.lines.length) { location.hash = "#/carrello"; return ""; }
    const a = S.user.address || { name: S.user.name };
    const f = (k, label, req = true, type = "text") => `<label class="field">${label}<input name="${k}" type="${type}" value="${esc(a[k] || "")}" ${req ? "required" : ""} autocomplete="${{ name: "name", street: "street-address", zip: "postal-code", city: "address-level2", country: "country-name", phone: "tel" }[k]}"></label>`;
    return `<div class="container cart-layout"><form class="card" id="coForm"><h2>${tt.shippingAddress}</h2>
      ${S.config.payments ? "" : `<div class="alert alert-info">${tt.paymentsOff}</div>`}<div id="coErr"></div>
      ${f("name", tt.name)}${f("street", tt.street)}<div class="grid-2">${f("zip", tt.zip)}${f("city", tt.city)}</div>
      <div class="grid-2">${f("country", tt.country)}${f("phone", tt.phone, false, "tel")}</div>
      <label style="display:flex;gap:8px;align-items:center;margin-bottom:18px;font-size:.92rem"><input type="checkbox" name="save" checked> ${tt.saveAddress}</label>
      <button class="btn btn-primary btn-block" ${S.config.payments ? "" : "disabled"}>${tt.pay} · ${money(c.total)}</button>
      <p class="muted" style="font-size:.85rem;text-align:center;margin-top:10px">${tt.payNote}</p></form>
      <aside class="card"><h3>${tt.orderSummary}</h3>${c.lines.map((l) => `<div class="summary-row"><span>${l.qty} × ${esc(l.p.name[S.lang])}</span><span>${money(l.p.price * l.qty)}</span></div>`).join("")}
      <hr style="border:0;border-top:1px solid var(--line)">${summaryRows(c)}</aside></div>`;
  },

  thanks(q) {
    return `<div class="container" style="max-width:640px;padding:70px 22px 100px;text-align:center" id="thanks"><div class="spinner"></div></div>`;
  },

  login(q) {
    const tt = t();
    return `<div class="container auth-wrap"><form class="card" id="loginForm"><h1 style="font-size:2.4rem">${tt.login}</h1><div id="authErr"></div>
      <label class="field">${tt.email}<input name="email" type="email" required autocomplete="email"></label>
      <label class="field">${tt.password}<input name="password" type="password" required autocomplete="current-password"></label>
      <button class="btn btn-primary btn-block">${tt.login}</button>
      <p class="muted" style="text-align:center;margin-top:16px">${tt.noAccount} <a href="#/registrati${q.get("next") ? "?next=" + esc(q.get("next")) : ""}">${tt.register}</a></p></form></div>`;
  },

  register(q) {
    const tt = t();
    return `<div class="container auth-wrap"><form class="card" id="regForm"><h1 style="font-size:2.4rem">${tt.register}</h1><div id="authErr"></div>
      <label class="field">${tt.name}<input name="name" required autocomplete="name"></label>
      <label class="field">${tt.email}<input name="email" type="email" required autocomplete="email"></label>
      <label class="field">${tt.newPassword}<input name="password" type="password" minlength="8" required autocomplete="new-password"></label>
      <button class="btn btn-primary btn-block">${tt.register}</button>
      <p class="muted" style="text-align:center;margin-top:16px">${tt.haveAccount} <a href="#/accedi${q.get("next") ? "?next=" + esc(q.get("next")) : ""}">${tt.login}</a></p></form></div>`;
  },

  account() {
    const tt = t(), u = S.user;
    if (!u) { location.hash = "#/accedi"; return ""; }
    const a = u.address || {};
    const f = (k, label) => `<label class="field">${label}<input name="${k}" value="${esc(a[k] || "")}"></label>`;
    return `<div class="container" style="padding-top:44px"><div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
        <h1>${esc(tt.welcome(u.name))}</h1><div style="display:flex;gap:10px">${u.admin ? `<a class="btn btn-dark" href="#/admin">${tt.admin}</a>` : ""}<button class="btn btn-ghost" id="logout">${tt.logout}</button></div></div>
      <div class="account-grid">
        <div><h2>${tt.myOrders}</h2><div id="orders"><div class="spinner"></div></div></div>
        <div>
          <form class="card" id="profileForm" style="margin-bottom:24px"><h3>${tt.profile}</h3><div id="profMsg"></div>
            <label class="field">${tt.email}<input value="${esc(u.email)}" disabled></label>
            <label class="field">${tt.name}<input name="uname" value="${esc(u.name)}" required></label>
            <h3 style="margin-top:10px">${tt.shippingAddress}</h3>
            ${f("name", tt.name)}${f("street", tt.street)}<div class="grid-2">${f("zip", tt.zip)}${f("city", tt.city)}</div><div class="grid-2">${f("country", tt.country)}${f("phone", tt.phone)}</div>
            <button class="btn btn-primary">${tt.saveProfile}</button></form>
          <form class="card" id="pwForm" style="margin-bottom:24px"><h3>${tt.changePassword}</h3><div id="pwMsg"></div>
            <label class="field">${tt.currentPassword}<input name="current" type="password" required autocomplete="current-password"></label>
            <label class="field">${tt.newPassword}<input name="password" type="password" minlength="8" required autocomplete="new-password"></label>
            <button class="btn btn-ghost">${tt.changePassword}</button></form>
          <form class="card" id="delForm"><h3>${tt.deleteAccount}</h3><p class="muted" style="font-size:.9rem">${tt.deleteConfirm}</p><div id="delMsg"></div>
            <label class="field">${tt.password}<input name="password" type="password" required autocomplete="current-password"></label>
            <button class="btn btn-ghost" style="border-color:var(--bad);color:var(--bad)">${tt.deleteAccount}</button></form>
        </div></div></div>`;
  },

  admin() {
    if (!S.user?.admin) { location.hash = "#/"; return ""; }
    return `<div class="container" style="padding:44px 22px 80px"><h1>${t().admin}</h1><div id="adminBox"><div class="spinner"></div></div></div>`;
  },

  notfound() {
    return `<div class="container empty"><h1>404</h1><p class="muted">${t().notFound}</p><a class="btn btn-primary" href="#/">${t().back}</a></div>`;
  },
};

function summaryRows(c) {
  const tt = t();
  return `<div class="summary-row"><span>${tt.subtotal}</span><span>${money(c.subtotal)}</span></div>
    <div class="summary-row"><span>${tt.shipping}</span><span>${c.shipping ? money(c.shipping) : tt.free}</span></div>
    <div class="summary-row total"><span>${tt.total}</span><span>${money(c.total)}</span></div>`;
}

function orderHTML(o, adminView = false) {
  const tt = t();
  return `<div class="order"><header><b>${esc(o.id)}</b><span class="badge ${esc(o.status)}">${esc(tt.st[o.status] || o.status)}</span></header>
    <div class="muted" style="font-size:.88rem">${fmtDate(o.created)}${adminView ? ` · ${esc(o.email)}` : ""}</div>
    <div style="margin:8px 0;font-size:.95rem">${o.lines.map((l) => `${l.qty} × ${esc(l.name[S.lang] || l.name.it)}`).join("<br>")}</div>
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><b>${money(o.total)}</b>
    ${adminView ? `<select data-status="${esc(o.id)}">${Object.keys(tt.st).map((s) => `<option value="${s}" ${s === o.status ? "selected" : ""}>${tt.st[s]}</option>`).join("")}</select>` : ""}</div>
    ${adminView && o.address ? `<div class="muted" style="font-size:.85rem;margin-top:6px">${esc([o.address.name, o.address.street, `${o.address.zip} ${o.address.city}`, o.address.country, o.address.phone].filter(Boolean).join(", "))}</div>` : ""}</div>`;
}

// ---------- azioni dopo il render ----------
const after = {
  product(_, id) {
    let q = 1;
    document.querySelectorAll("[data-q]").forEach((b) => b.onclick = () => { q = Math.max(1, Math.min(20, q + +b.dataset.q)); $("#pq").textContent = q; });
    $("#buy").onclick = () => addToCart(id, q);
  },
  checkout() {
    const form = $("#coForm"); if (!form) return;
    form.onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(form), btn = form.querySelector("button");
      btn.disabled = true;
      try {
        const address = Object.fromEntries(["name", "street", "zip", "city", "country", "phone"].map((k) => [k, fd.get(k) || ""]));
        const r = await api("/checkout", { method: "POST", body: { items: S.cart, address, saveAddress: !!fd.get("save"), lang: S.lang } });
        location.href = r.url;
      } catch (err) { $("#coErr").innerHTML = `<div class="alert alert-error">${errMsg(err)}</div>`; btn.disabled = false; }
    };
  },
  async thanks() {
    const tt = t(), box = $("#thanks"), sid = new URLSearchParams(location.search).get("session_id");
    try {
      if (!sid) throw new Error();
      const { order } = await api(`/checkout/confirm?session_id=${encodeURIComponent(sid)}`);
      if (order.status !== "pending") { S.cart = []; saveCart(); }
      box.innerHTML = order.status === "pending"
        ? `<h1>${tt.orderSummary}</h1><div class="alert alert-info">${tt.pendingPay}</div>${orderHTML(order)}`
        : `<svg viewBox="0 0 40 40" style="width:70px;margin:0 auto 14px"><g transform="translate(20 20)">${[0, 72, 144, 216, 288].map((r) => `<ellipse cx="0" cy="-10" rx="6" ry="9" fill="#ffcc00" transform="rotate(${r})"/>`).join("")}<circle r="4.5" fill="#0a6fc2"/></g></svg>
           <h1>${tt.thanks}</h1><p class="muted">${esc(tt.thanksText(order.id))}</p><div style="text-align:left">${orderHTML(order)}</div>
           <a class="btn btn-primary" href="#/account" style="margin-top:14px">${tt.myOrders}</a>`;
    } catch (err) { box.innerHTML = `<div class="alert alert-error">${errMsg(err)}</div><a class="btn btn-primary" href="#/account">${tt.myOrders}</a>`; }
  },
  login(q) {
    $("#loginForm").onsubmit = async (e) => {
      e.preventDefault(); const fd = new FormData(e.target);
      try { const r = await api("/login", { method: "POST", body: { email: fd.get("email"), password: fd.get("password") } }); S.user = r.user; renderChrome(); location.hash = q.get("next") === "checkout" ? "#/checkout" : "#/account"; }
      catch (err) { $("#authErr").innerHTML = `<div class="alert alert-error">${errMsg(err)}</div>`; }
    };
  },
  register(q) {
    $("#regForm").onsubmit = async (e) => {
      e.preventDefault(); const fd = new FormData(e.target);
      try { const r = await api("/register", { method: "POST", body: { name: fd.get("name"), email: fd.get("email"), password: fd.get("password") } }); S.user = r.user; renderChrome(); location.hash = q.get("next") === "checkout" ? "#/checkout" : "#/account"; }
      catch (err) { $("#authErr").innerHTML = `<div class="alert alert-error">${errMsg(err)}</div>`; }
    };
  },
  async account() {
    const tt = t(); if (!S.user) return;
    $("#logout").onclick = async () => { await api("/logout", { method: "POST" }).catch(() => {}); S.user = null; renderChrome(); location.hash = "#/"; };
    $("#profileForm").onsubmit = async (e) => {
      e.preventDefault(); const fd = new FormData(e.target);
      try {
        const r = await api("/me", { method: "PUT", body: { name: fd.get("uname"), address: Object.fromEntries(["name", "street", "zip", "city", "country", "phone"].map((k) => [k, fd.get(k) || ""])) } });
        S.user = r.user; $("#profMsg").innerHTML = `<div class="alert alert-ok">${tt.saved}</div>`;
      } catch (err) { $("#profMsg").innerHTML = `<div class="alert alert-error">${errMsg(err)}</div>`; }
    };
    $("#pwForm").onsubmit = async (e) => {
      e.preventDefault(); const fd = new FormData(e.target);
      try { await api("/me/password", { method: "POST", body: { current: fd.get("current"), password: fd.get("password") } }); e.target.reset(); $("#pwMsg").innerHTML = `<div class="alert alert-ok">${tt.saved}</div>`; }
      catch (err) { $("#pwMsg").innerHTML = `<div class="alert alert-error">${errMsg(err)}</div>`; }
    };
    $("#delForm").onsubmit = async (e) => {
      e.preventDefault(); const fd = new FormData(e.target);
      if (!confirm(tt.deleteAccount + "?")) return;
      try { await api("/me", { method: "DELETE", body: { password: fd.get("password") } }); S.user = null; renderChrome(); location.hash = "#/"; }
      catch (err) { $("#delMsg").innerHTML = `<div class="alert alert-error">${errMsg(err)}</div>`; }
    };
    try {
      const { orders } = await api("/orders");
      $("#orders").innerHTML = orders.length ? orders.map((o) => orderHTML(o)).join("") : `<p class="muted">${tt.noOrders}</p>`;
    } catch (err) { $("#orders").innerHTML = `<div class="alert alert-error">${errMsg(err)}</div>`; }
  },
  async admin() {
    const tt = t(), box = $("#adminBox"); if (!box) return;
    try {
      const { users, orders } = await api("/admin/overview");
      const paid = orders.filter((o) => ["paid", "shipped", "delivered"].includes(o.status));
      box.innerHTML = `<div class="perks" style="margin-bottom:30px;text-align:left">
          <div class="card"><b>${orders.length}</b><span class="muted">${tt.orders}</span></div>
          <div class="card"><b>${money(paid.reduce((s, o) => s + o.total, 0))}</b><span class="muted">${tt.st.paid}</span></div>
          <div class="card"><b>${users.length}</b><span class="muted">${tt.users}</span></div></div>
        <div class="account-grid" style="padding-top:0"><div><h2>${tt.orders}</h2>${orders.map((o) => orderHTML(o, true)).join("") || `<p class="muted">—</p>`}</div>
        <div><h2>${tt.users}</h2><div class="card table-wrap"><table class="data"><tr><th>${tt.customer}</th><th>${tt.registered}</th></tr>
          ${users.map((u) => `<tr><td><b>${esc(u.name)}</b>${u.admin ? " ★" : ""}<br><span class="muted">${esc(u.email)}</span></td><td>${fmtDate(u.created)}</td></tr>`).join("")}</table></div></div></div>`;
      box.querySelectorAll("[data-status]").forEach((sel) => sel.onchange = async () => {
        try { await api(`/admin/orders/${sel.dataset.status}`, { method: "PUT", body: { status: sel.value } }); toast(tt.saved); route(); }
        catch (err) { toast(errMsg(err)); }
      });
    } catch (err) { box.innerHTML = `<div class="alert alert-error">${errMsg(err)}</div>`; }
  },
};

// ---------- router ----------
function route() {
  const [path, qs] = (location.hash.slice(1) || "/").split("?");
  const q = new URLSearchParams(qs || "");
  const parts = path.split("/").filter(Boolean);
  const map = { "": "home", shop: "shop", p: "product", carrello: "cart", checkout: "checkout", grazie: "thanks", accedi: "login", registrati: "register", account: "account", admin: "admin" };
  const name = map[parts[0] || ""] || "notfound";
  const app = $("#app");
  app.innerHTML = pages[name](q, parts[1]);
  after[name]?.(q, parts[1]);
  document.querySelectorAll(".main-nav a, .mobile-nav a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === location.hash));
  if (name !== "thanks" && location.search) history.replaceState(null, "", "/" + location.hash);
  window.scrollTo(0, 0);
}

document.addEventListener("click", (e) => {
  const add = e.target.closest("[data-add]");
  if (add) { e.preventDefault(); addToCart(add.dataset.add); return; }
  const lang = e.target.closest("[data-lang]");
  if (lang) { S.lang = lang.dataset.lang; localStorage.setItem("ipe_lang", S.lang); renderChrome(); route(); return; }
  const cq = e.target.closest("[data-cq]");
  if (cq) { const l = S.cart.find((x) => x.id === cq.dataset.cq); l.qty = Math.max(1, Math.min(20, l.qty + +cq.dataset.d)); saveCart(); route(); return; }
  const rm = e.target.closest("[data-rm]");
  if (rm) { S.cart = S.cart.filter((x) => x.id !== rm.dataset.rm); saveCart(); route(); }
});
window.addEventListener("hashchange", route);
window.addEventListener("storage", (e) => { if (e.key === "ipe_cart") { S.cart = JSON.parse(e.newValue || "[]"); updateCartCount(); } });

(async function init() {
  $("#app").innerHTML = `<div class="spinner"></div>`;
  try {
    const [cat, me, cfg] = await Promise.all([api("/products"), api("/me").catch(() => ({ user: null })), api("/config").catch(() => S.config)]);
    Object.assign(S, { products: cat.products, categories: cat.categories, shipping: cat.shipping, user: me.user, config: cfg });
    S.cart = S.cart.filter((l) => product(l.id));
  } catch { $("#app").innerHTML = `<div class="container empty"><p>${t().err.generic}</p></div>`; return; }
  renderChrome();
  route();
})();
