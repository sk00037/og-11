/* oG-11 Store — Jeans only */
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const JEANS_FITS = ["wide-leg", "straight", "bootcut", "baggy"];

function getCustomProducts() {
  return (JSON.parse(localStorage.getItem("customProducts")) || []).filter(
    (p) => p.fit && JEANS_FITS.includes(p.fit) && /jeans/i.test(p.name)
  );
}

function getProducts(category) {
  const all = [...JEANS_CATALOG, ...getCustomProducts()];
  if (!category) return all;
  return all.filter((p) => p.category === category);
}

function getProductById(id) {
  return getProducts().find((p) => String(p.id) === String(id));
}

function escapeHtml(str) {
  const d = document.createElement("div");
  d.textContent = String(str);
  return d.innerHTML;
}

function formatPrice(n) {
  return "Rs. " + Number(n).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function discountPercent(price, original) {
  if (!original || original <= price) return 0;
  return Math.round(((original - price) / original) * 100);
}

function priceBlock(p) {
  const pct = discountPercent(p.price, p.originalPrice);
  const old =
    p.originalPrice && p.originalPrice > p.price
      ? `<s>${formatPrice(p.originalPrice)}</s>`
      : "";
  const off = pct ? `<span class="pct-off">${pct}% OFF</span>` : "";
  return `<div class="price-line">${formatPrice(p.price)} ${old} ${off}</div>`;
}

function addToCart(name, price, size, image, id) {
  cart.push({ name, price, size: size || "—", image, id });
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  refreshCartDrawer();
  showToast("Added to cart");
}

function updateCartCount() {
  document.querySelectorAll(".cart-count").forEach((el) => {
    el.textContent = cart.length;
  });
}

function removeItem(i) {
  cart.splice(i, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  refreshCartDrawer();
  if (typeof renderCartPage === "function") renderCartPage();
}

function cartTotal() {
  return cart.reduce((s, i) => s + Number(i.price), 0);
}

function openCartDrawer() {
  document.getElementById("cart-drawer")?.classList.add("open");
  document.getElementById("cart-overlay")?.classList.add("open");
  document.body.style.overflow = "hidden";
  refreshCartDrawer();
}

function closeCartDrawer() {
  document.getElementById("cart-drawer")?.classList.remove("open");
  document.getElementById("cart-overlay")?.classList.remove("open");
  document.body.style.overflow = "";
}

function refreshCartDrawer() {
  const list = document.getElementById("drawer-items");
  const totalEl = document.getElementById("drawer-total");
  if (!list) return;

  if (!cart.length) {
    list.innerHTML = '<p class="drawer-empty">Your cart is empty</p>';
    if (totalEl) totalEl.textContent = formatPrice(0);
    return;
  }

  list.innerHTML = cart
    .map(
      (item, i) => `
    <div class="drawer-item">
      <img src="${escapeHtml(item.image || "")}" alt="">
      <div>
        <strong>${escapeHtml(item.name)}</strong>
        <span>Size ${escapeHtml(item.size)} · ${formatPrice(item.price)}</span>
      </div>
      <button type="button" onclick="removeItem(${i})" aria-label="Remove">×</button>
    </div>`
    )
    .join("");
  if (totalEl) totalEl.textContent = formatPrice(cartTotal());
}

function showToast(msg) {
  let t = document.getElementById("toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "toast";
    t.className = "toast";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2200);
}

function openProduct(id) {
  window.location.href = `product.html?id=${encodeURIComponent(id)}`;
}

function addProductSize(id, size) {
  const p = getProductById(id);
  if (!p) return;
  addToCart(p.name, p.price, size, p.image, p.id);
}

function openChooseModal(id) {
  const p = getProductById(id);
  if (!p) return;
  const modal = document.getElementById("choose-modal");
  const body = document.getElementById("choose-modal-body");
  if (!modal || !body) return;

  body.innerHTML = `
    <button type="button" class="modal-close" onclick="closeChooseModal()">×</button>
    <img src="${escapeHtml(p.image)}" alt="">
    <h3>${escapeHtml(p.name)}</h3>
    ${priceBlock(p)}
    <p class="modal-label">Select size</p>
    <div class="size-options">
      ${(p.sizes || [])
        .map(
          (s) =>
            `<button type="button" onclick="addProductSize('${escapeHtml(p.id)}','${escapeHtml(s)}'); closeChooseModal();">${escapeHtml(s)}</button>`
        )
        .join("")}
    </div>
    <button type="button" class="btn-full" onclick="openProduct('${escapeHtml(p.id)}')">View details</button>
  `;
  modal.classList.add("open");
  document.getElementById("modal-overlay")?.classList.add("open");
}

function closeChooseModal() {
  document.getElementById("choose-modal")?.classList.remove("open");
  document.getElementById("modal-overlay")?.classList.remove("open");
}

/* Offduty-style shop card */
function shopCardHTML(p) {
  const id = escapeHtml(p.id);
  const badge = p.badge ? `<span class="tag-sale">${escapeHtml(p.badge)}</span>` : "";
  const sizes = (p.sizes || [])
    .map(
      (s) =>
        `<button type="button" class="size-btn" onclick="event.stopPropagation(); addProductSize('${id}','${escapeHtml(s)}')">${escapeHtml(s)}</button>`
    )
    .join("");

  return `
  <article class="shop-card" data-id="${id}" data-fit="${escapeHtml(p.fit || "")}">
    <div class="shop-card-media">
      ${badge}
      <a href="product.html?id=${id}" class="shop-img-link">
        <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" loading="lazy">
      </a>
      <div class="shop-card-hover">
        <div class="hover-actions">
          <button type="button" onclick="addProductSize('${id}','${escapeHtml((p.sizes || [])[0] || "—")}')">Add</button>
          <button type="button" class="outline" onclick="openChooseModal('${id}')">Choose</button>
        </div>
        <div class="hover-sizes">${sizes}</div>
        <button type="button" class="hover-add-cart" onclick="openChooseModal('${id}')">Add to cart</button>
      </div>
    </div>
    <div class="shop-card-info">
      <a href="product.html?id=${id}"><h3>${escapeHtml(p.name)}</h3></a>
        <span class="review-line">${p.reviews || 0} reviews · ${escapeHtml(fitLabel(p.fit))}</span>
        ${priceBlock(p)}
      <div class="card-sizes-static">${sizes}</div>
    </div>
  </article>`;
}

/* Featured carousel card */
function featuredCardHTML(p) {
  const id = escapeHtml(p.id);
  const badge = p.badge ? `<span class="tag-sale">${escapeHtml(p.badge)}</span>` : "";
  return `
  <article class="feat-card">
    <div class="feat-media">
      ${badge}
      <a href="product.html?id=${id}"><img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" loading="lazy"></a>
      <div class="feat-hover">
        <button type="button" onclick="addProductSize('${id}','${escapeHtml((p.sizes || [])[0])}')">Add</button>
        <button type="button" class="outline" onclick="openChooseModal('${id}')">Choose</button>
      </div>
    </div>
    <a href="product.html?id=${id}"><h3>${escapeHtml(p.name)}</h3></a>
        <span class="review-line">${p.reviews || 0} reviews · ${escapeHtml(fitLabel(p.fit))}</span>
        ${priceBlock(p)}
  </article>`;
}

function lookCardHTML(p) {
  const id = escapeHtml(p.id);
  return `
  <a href="product.html?id=${id}" class="look-card">
    <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" loading="lazy">
    <div>
      <h4>${escapeHtml(p.name)}</h4>
      <span>${formatPrice(p.price)}</span>
    </div>
  </a>`;
}

function filterByTag(list, tag) {
  if (!tag || tag === "all") return list;
  return list.filter((p) => p.fit === tag);
}

function fitLabel(fit) {
  const labels = {
    "wide-leg": "Wide Leg",
    straight: "Straight Fit",
    bootcut: "Bootcut",
    baggy: "Baggy Fit",
  };
  return labels[fit] || fit;
}

function renderGrid(el, list) {
  if (!el) return;
  el.innerHTML = list.length
    ? list.map(shopCardHTML).join("")
    : '<p class="empty-msg">No products found.</p>';
}

function initShopFilters() {
  document.querySelectorAll(".shop-tabs").forEach((wrap) => {
    const grid = wrap.parentElement?.querySelector(".products-grid");
    const category = grid?.dataset.category || "";
    wrap.querySelectorAll("[data-tag]").forEach((btn) => {
      btn.addEventListener("click", () => {
        wrap.querySelectorAll("[data-tag]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        let list = getProducts(category || undefined);
        list = filterByTag(list, btn.dataset.tag);
        renderGrid(grid, list);
      });
    });
  });
}

function initSearch() {
  const input = document.getElementById("search-input");
  if (!input) return;
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    const grid = document.getElementById("main-shop-grid");
    if (!grid) return;
    const cat = grid.dataset.category || "";
    let list = getProducts(cat || undefined);
    if (q) list = list.filter((p) => p.name.toLowerCase().includes(q));
    renderGrid(grid, list);
  });
}

function initNewsletter() {
  document.getElementById("newsletter-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    showToast("Subscribed! Welcome to oG-11.");
    e.target.reset();
  });
}

function initMobileMenu() {
  const btn = document.querySelector(".menu-btn");
  const menu = document.querySelector(".mobile-menu");
  btn?.addEventListener("click", () => {
    menu?.classList.toggle("open");
    btn.setAttribute("aria-expanded", menu?.classList.contains("open") ? "true" : "false");
  });
}

function injectGlobalUI() {
  if (document.getElementById("cart-drawer")) return;

  const ui = document.createElement("div");
  ui.innerHTML = `
    <div id="cart-overlay" class="overlay" onclick="closeCartDrawer()"></div>
    <aside id="cart-drawer" class="cart-drawer">
      <div class="drawer-head">
        <h2>Cart</h2>
        <button type="button" onclick="closeCartDrawer()">×</button>
      </div>
      <div id="drawer-items" class="drawer-items"></div>
      <div class="drawer-foot">
        <p>Subtotal: <strong id="drawer-total">Rs. 0.00</strong></p>
        <a href="cart.html" class="btn-full">Checkout</a>
      </div>
    </aside>
    <div id="modal-overlay" class="overlay" onclick="closeChooseModal()"></div>
    <div id="choose-modal" class="choose-modal"></div>
  `;
  document.body.appendChild(ui);
}

function carouselNav(trackId, dir) {
  const track = document.getElementById(trackId);
  if (!track) return;
  track.scrollBy({ left: dir * 320, behavior: "smooth" });
}

function checkout() {
  if (!cart.length) {
    alert("Cart is empty");
    return;
  }
  const name = document.getElementById("co-name")?.value?.trim();
  const phone = document.getElementById("co-phone")?.value?.trim();
  const address = document.getElementById("co-address")?.value?.trim();
  if (!name || !phone || !address) {
    alert("Please fill name, phone and address.");
    return;
  }
  alert(`Order placed!\n\n${name}\n${phone}\n\nTotal: ${formatPrice(cartTotal())}\nPay on delivery.`);
  cart = [];
  localStorage.removeItem("cart");
  updateCartCount();
  refreshCartDrawer();
  if (typeof renderCartPage === "function") renderCartPage();
}

document.addEventListener("DOMContentLoaded", () => {
  injectGlobalUI();
  updateCartCount();
  refreshCartDrawer();
  initMobileMenu();
  initShopFilters();
  initSearch();
  initNewsletter();
});
