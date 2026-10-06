function toast(msg) {
  let el = document.querySelector(".toast");
  if (!el) {
    el = document.createElement("div");
    el.className = "toast";
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.style.display = "block";
  setTimeout(() => { el.style.display = "none"; }, 2600);
}

function jewelSvg() {
  return `<svg viewBox="0 0 80 80" fill="none"><path d="M40 8 L52 28 H28 Z" stroke="#E8C97A" stroke-width="2"/><circle cx="40" cy="48" r="18" stroke="#E8C97A" stroke-width="2"/><circle cx="40" cy="48" r="6" fill="#C4A15A"/></svg>`;
}

function renderCustomerChrome(active) {
  const s = GS.state();
  const rates = s.prices.map((p) => `${p.purity} <strong>${GS.money(p.rate)}</strong> / 10g`).join(" &nbsp;·&nbsp; ");
  const session = s.session;
  document.body.insertAdjacentHTML("afterbegin", `
    <div class="rate-bar">
      <div>Aurelia Gold Shop · Recurring Savings Demo · BRD v1.1</div>
      <div>Live rates: ${rates}</div>
    </div>
    <header class="site-header"><div class="header-inner">
      <a class="brand" href="index.html">
        <span class="brand-mark">A</span>
        <span>Aurelia Jewels<small>Recurring Gold System</small></span>
      </a>
      <nav class="main">
        <a class="${active==="home"?"active":""}" href="index.html">Home</a>
        <a class="${active==="shop"?"active":""}" href="catalog.html">Catalogue</a>
        <a class="${active==="recurring"?"active":""}" href="recurring.html">Recurring Gold</a>
        <a class="${active==="wallet"?"active":""}" href="wallet.html">My Gold</a>
        <a class="${active==="offers"?"active":""}" href="offers.html">Offers</a>
        <a class="${active==="orders"?"active":""}" href="orders.html">Orders</a>
      </nav>
      <div class="actions">
        <a class="btn btn-ghost" href="notifications.html">Alerts (${s.notifications.filter(n=>n.unread).length})</a>
        <a class="btn btn-ghost" href="cart.html">Cart (${GS.cartCount()})</a>
        ${session
          ? `<a class="btn btn-dark" href="account.html">${session.name.split(" ")[0]}</a>`
          : `<a class="btn btn-gold" href="login.html">Sign in</a>`}
      </div>
    </div></header>
  `);
  document.body.insertAdjacentHTML("beforeend", `<footer class="footer"><div class="wrap">Demo prototype for business walkthrough · Flexible recurring investment · No fixed premium · Gold weight credited at applicable rate · Not a live payment system.</div></footer><div class="toast"></div>`);
}

function renderAdminChrome(active) {
  document.body.innerHTML = `
    <div class="admin-shell">
      <aside class="side">
        <a class="brand" href="../index.html" style="margin:0 0 22px; color:#f3e6c8;">
          <span class="brand-mark">A</span>
          <span>Aurelia Admin<small style="color:#c4a15a">RBAC · MFA</small></span>
        </a>
        <a class="${active==="dash"?"active":""}" href="dashboard.html">Daily dashboard</a>
        <a class="${active==="recurring"?"active":""}" href="recurring-dashboard.html">Recurring operations</a>
        <a class="${active==="sales"?"active":""}" href="sales.html">Online / Offline sales</a>
        <a class="${active==="users"?"active":""}" href="users.html">Users & people</a>
        <a class="${active==="roles"?"active":""}" href="roles.html">Roles & access</a>
        <a class="${active==="catalog"?"active":""}" href="catalog.html">Categories & products</a>
        <a class="${active==="offers"?"active":""}" href="offers.html">Offers</a>
        <a class="${active==="price"?"active":""}" href="gold-price.html">Gold prices</a>
        <a class="${active==="notes"?"active":""}" href="notifications.html">Customer notifications</a>
        <a href="../index.html" style="margin-top:24px">← Customer site</a>
      </aside>
      <main class="admin-main" id="admin-root"></main>
    </div>
    <div class="toast"></div>
  `;
}

function requireCustomer() {
  if (!GS.state().session) location.href = "login.html";
}
function requireAdmin() {
  const s = GS.state().session;
  if (!s || s.role !== "admin") location.href = "login.html";
}
