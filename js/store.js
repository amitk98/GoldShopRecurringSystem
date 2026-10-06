const GS = (() => {
  const KEY = "aurelia_goldshop_demo_v11";
  const seed = () => ({
    prices: [
      { purity: "24K", rate: 72580, source: "Manual / Admin", updatedAt: "2026-09-21 09:15" },
      { purity: "22K", rate: 66540, source: "Manual / Admin", updatedAt: "2026-09-21 09:15" }
    ],
    categories: [
      { id: "c1", name: "Necklaces", status: "Active" },
      { id: "c2", name: "Bangles", status: "Active" },
      { id: "c3", name: "Earrings", status: "Active" },
      { id: "c4", name: "Coins & Bars", status: "Active" },
      { id: "c5", name: "Rings", status: "Active" }
    ],
    products: [
      { id: "p1", name: "Temple Necklace", category: "Necklaces", purity: "22K", weight: 18.4, making: 4200, stock: 6, eligibleGold: true, offerId: "o1" },
      { id: "p2", name: "Kada Bangle Pair", category: "Bangles", purity: "22K", weight: 22.1, making: 2800, stock: 4, eligibleGold: true },
      { id: "p3", name: "Pearl Drop Earrings", category: "Earrings", purity: "22K", weight: 6.8, making: 1600, stock: 12, eligibleGold: true, offerId: "o2" },
      { id: "p4", name: "24K Gold Coin 8g", category: "Coins & Bars", purity: "24K", weight: 8, making: 0, stock: 30, eligibleGold: true },
      { id: "p5", name: "Solitaire Ring", category: "Rings", purity: "18K", weight: 4.2, making: 5100, stock: 3, eligibleGold: false },
      { id: "p6", name: "Lakshmi Coin 4g", category: "Coins & Bars", purity: "24K", weight: 4, making: 250, stock: 40, eligibleGold: true }
    ],
    offers: [
      { id: "o1", name: "Navratri Necklace", scope: "Product", target: "Temple Necklace", value: "Making 20% off", status: "Live", valid: "21 Sep – 5 Oct" },
      { id: "o2", name: "Festive Earrings", scope: "Category", target: "Earrings", value: "₹750 off making", status: "Live", valid: "Sep 2026" },
      { id: "o3", name: "All-Store Gold Week", scope: "All", target: "All eligible", value: "Rate lock 30 min", status: "Scheduled", valid: "1–7 Oct" }
    ],
    users: [
      { id: "u1", name: "Meera Iyer", email: "meera@demo.shop", role: "Customer", status: "Active", mfa: true },
      { id: "u2", name: "Rahul Shah", email: "rahul@demo.shop", role: "Customer", status: "Active", mfa: false },
      { id: "u3", name: "Priya Admin", email: "admin@goldshop.test", role: "Shop Admin", status: "Active", mfa: true },
      { id: "u4", name: "Arun Sales", email: "arun.offline@demo.shop", role: "Offline Sales", status: "Active", mfa: true }
    ],
    roles: [
      { name: "Shop Admin", perms: "Full catalogue, prices, users, offers, sales" },
      { name: "Elevated Admin", perms: "User deactivation, gold-price approve, RBAC" },
      { name: "Offline Sales", perms: "Record store sales, limited customer lookup" },
      { name: "Customer", perms: "Shop, invest, redeem, profile" }
    ],
    session: null,
    cart: [],
    ledger: [
      { id: "INV-1042", date: "2026-09-12 11:20", amount: 15000, purity: "24K", rate: 72110, weight: 2.080, status: "Posted" },
      { id: "INV-1058", date: "2026-09-18 16:04", amount: 8000, purity: "24K", rate: 72440, weight: 1.104, status: "Posted" }
    ],
    goldBalance: 3.184,
    invested: 23000,
    orders: [
      { id: "ORD-8812", date: "2026-09-08", items: "Lakshmi Coin 4g", amount: 29200, source: "Online", status: "Delivered" }
    ],
    sales: [
      { id: "S-2201", date: "2026-09-21", source: "Online", person: "—", amount: 86400, status: "Posted" },
      { id: "S-2202", date: "2026-09-21", source: "Offline", person: "Arun Sales", amount: 128500, status: "Reconciled" },
      { id: "S-2198", date: "2026-09-20", source: "Online", person: "—", amount: 54200, status: "Posted" },
      { id: "S-2194", date: "2026-09-20", source: "Offline", person: "Arun Sales", amount: 91000, status: "Pending" }
    ],
    notifications: [
      { id: "n1", type: "Purchase", title: "Order ORD-8812 confirmed", time: "8 Sep, 10:12", unread: false },
      { id: "n2", type: "Investment", title: "₹8,000 invested · 1.104g credited", time: "18 Sep, 16:04", unread: true },
      { id: "n3", type: "Offer", title: "Navratri Necklace making charges 20% off", time: "21 Sep, 08:00", unread: true },
      { id: "n4", type: "Price", title: "24K rate updated to ₹72,580 / 10g", time: "21 Sep, 09:15", unread: true }
    ],
    audit: [
      { at: "2026-09-21 09:15", actor: "Priya Admin", action: "Updated 24K / 22K gold rates" },
      { at: "2026-09-18 16:04", actor: "Meera Iyer", action: "Recurring investment INV-1058 posted" }
    ]
  });

  const load = () => {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) {
        const s = seed();
        save(s);
        return s;
      }
      return { ...seed(), ...JSON.parse(raw) };
    } catch {
      return seed();
    }
  };
  const save = (s) => localStorage.setItem(KEY, JSON.stringify(s));
  let state = load();

  const money = (n) => "₹" + Number(n).toLocaleString("en-IN", { maximumFractionDigits: 0 });
  const grams = (n) => Number(n).toFixed(3) + " g";
  const rate10g = (purity) => state.prices.find((p) => p.purity === purity)?.rate || 0;
  const ratePerGram = (purity) => rate10g(purity) / 10;
  const makingDiscount = (product) => {
    const offer = state.offers.find((o) => o.id === product.offerId && o.status === "Live");
    if (!offer) return { making: product.making, label: null };
    if (offer.value.includes("20%")) return { making: Math.round(product.making * 0.8), label: offer.name };
    if (offer.value.includes("750")) return { making: Math.max(0, product.making - 750), label: offer.name };
    return { making: product.making, label: offer.name };
  };
  const productPrice = (product) => {
    const gold = product.weight * ratePerGram(product.purity === "18K" ? "22K" : product.purity);
    const { making, label } = makingDiscount(product);
    return { gold, making, total: Math.round(gold + making), offer: label };
  };

  const api = {
    state: () => state,
    persist() { save(state); },
    money, grams, rate10g, ratePerGram, productPrice,
    login(email, role) {
      state.session = { email, role, name: role === "admin" ? "Priya Admin" : "Meera Iyer" };
      save(state);
    },
    logout() { state.session = null; save(state); },
    addToCart(id) {
      const line = state.cart.find((c) => c.id === id);
      if (line) line.qty += 1;
      else state.cart.push({ id, qty: 1 });
      save(state);
    },
    setQty(id, qty) {
      state.cart = state.cart.map((c) => c.id === id ? { ...c, qty } : c).filter((c) => c.qty > 0);
      save(state);
    },
    cartCount() { return state.cart.reduce((a, c) => a + c.qty, 0); },
    invest(amount, purity) {
      const rate = rate10g(purity);
      const weight = amount / (rate / 10);
      const rec = {
        id: "INV-" + (1100 + state.ledger.length),
        date: new Date().toISOString().slice(0, 16).replace("T", " "),
        amount, purity, rate, weight, status: "Posted"
      };
      state.ledger.unshift(rec);
      state.goldBalance = Number((state.goldBalance + weight).toFixed(3));
      state.invested += amount;
      state.notifications.unshift({
        id: "n" + Date.now(), type: "Investment",
        title: `${money(amount)} invested · ${grams(weight)} credited at ${money(rate)} / 10g`,
        time: "Just now", unread: true
      });
      state.audit.unshift({ at: rec.date, actor: state.session?.name || "Customer", action: "Recurring investment " + rec.id });
      save(state);
      return rec;
    },
    placeOrder({ payWithGold, extraCash, productIds, total }) {
      const id = "ORD-" + (8900 + state.orders.length);
      const items = productIds.map((pid) => state.products.find((p) => p.id === pid)?.name).join(", ");
      state.orders.unshift({ id, date: new Date().toISOString().slice(0, 10), items, amount: total, source: "Online", status: "Confirmed" });
      if (payWithGold > 0) {
        state.goldBalance = Number((state.goldBalance - payWithGold).toFixed(3));
        state.ledger.unshift({
          id: "RED-" + id, date: new Date().toISOString().slice(0, 16).replace("T", " "),
          amount: extraCash, purity: "24K", rate: rate10g("24K"), weight: -payWithGold, status: "Redeemed"
        });
      }
      state.cart = [];
      state.notifications.unshift({
        id: "n" + Date.now(), type: "Purchase", title: `Purchase ${id} confirmed`, time: "Just now", unread: true
      });
      state.sales.unshift({ id: "S-" + id.slice(4), date: new Date().toISOString().slice(0, 10), source: "Online", person: "—", amount: total, status: "Posted" });
      save(state);
      return id;
    },
    updatePrice(purity, rate, source) {
      const row = state.prices.find((p) => p.purity === purity);
      row.rate = Number(rate);
      row.source = source;
      row.updatedAt = new Date().toISOString().slice(0, 16).replace("T", " ");
      state.notifications.unshift({ id: "n" + Date.now(), type: "Price", title: `${purity} rate updated to ${money(rate)} / 10g`, time: "Just now", unread: true });
      state.audit.unshift({ at: row.updatedAt, actor: "Priya Admin", action: `Gold price ${purity} set to ${rate}` });
      save(state);
    },
    addCategory(name) {
      state.categories.push({ id: "c" + Date.now(), name, status: "Active" });
      save(state);
    },
    addProduct(p) {
      state.products.push({ id: "p" + Date.now(), stock: 5, eligibleGold: true, making: 0, ...p });
      save(state);
    },
    addOffer(o) {
      state.offers.unshift({ id: "o" + Date.now(), status: "Live", ...o });
      save(state);
    },
    addUser(u) {
      state.users.push({ id: "u" + Date.now(), status: "Active", mfa: true, ...u });
      save(state);
    },
    deactivateUser(id) {
      const u = state.users.find((x) => x.id === id);
      if (u) u.status = "Inactive";
      save(state);
    },
    addSale(s) {
      state.sales.unshift({ id: "S-" + Date.now().toString().slice(-4), status: "Pending", ...s });
      save(state);
    },
    reconcile(id) {
      const s = state.sales.find((x) => x.id === id);
      if (s) s.status = "Reconciled";
      save(state);
    },
    reset() { state = seed(); save(state); }
  };
  return api;
})();
