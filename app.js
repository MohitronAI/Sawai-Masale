const searchInput = document.querySelector("#menu-search");
const filterButtons = document.querySelectorAll(".filter-button");
const menuGrid = document.querySelector("#menu-grid");
const emptyMessage = document.querySelector("#empty-message");
const resultsMessage = document.querySelector("#results-message");
const menuStatus = document.querySelector("#menu-status");
const cartDialog = document.querySelector("#cart-dialog");
const cartItems = document.querySelector("#cart-items");
const cartTotal = document.querySelector("#cart-total");
const cartCount = document.querySelector("#cart-count");
const clearCartButton = document.querySelector("#clear-cart-button");
const checkoutButton = document.querySelector("#checkout-button");
const customerForm = document.querySelector("#customer-form");
const checkoutDialog = document.querySelector("#checkout-dialog");
const reviewDialog = document.querySelector("#order-review-dialog");
const whatsappOrderLink = document.querySelector("#whatsapp-order-link");
const whatsappReadyMessage = document.querySelector("#whatsapp-ready-message");
const cartStorageKey = "sawai-masale-cart-v1";

const products = window.SAWAI_PRODUCTS;
const menuSections = window.SAWAI_MENU_SECTIONS;
const productById = new Map(products.map((product) => [product.id, product]));

let activeFilter = "all";
let menuQuery = "";
let cart = loadCart();

function showMenuStatus(message) {
  menuStatus.textContent = message;
  menuStatus.hidden = false;
}

function configureShopContact() {
  const number = window.SAWAI_SHOP_CONFIG.whatsappNumber;
  if (!/^\d{10,15}$/.test(number)) {
    showMenuStatus("The shop WhatsApp number is invalid. Check the international number in products.js.");
    return;
  }

  const nationalNumber = number.startsWith("91") && number.length === 12
    ? number.slice(2)
    : null;
  const displayNumber = nationalNumber
    ? `+91 ${nationalNumber.slice(0, 5)} ${nationalNumber.slice(5)}`
    : `+${number}`;

  document.querySelectorAll("[data-shop-phone]").forEach((link) => {
    link.href = `tel:+${number}`;
  });
  document.querySelectorAll("[data-shop-whatsapp]").forEach((link) => {
    link.href = `https://wa.me/${number}`;
  });
  document.querySelector(".contact-number").textContent = displayNumber;
  document.querySelector(".footer-phone").textContent = `☎ ${displayNumber}`;
}

function loadCart() {
  try {
    const storedCart = localStorage.getItem(cartStorageKey);
    if (!storedCart) return [];

    const savedItems = JSON.parse(storedCart);
    if (!Array.isArray(savedItems)) throw new TypeError("Saved cart must be an array.");

    return savedItems.filter((item) => {
      return item
        && productById.has(item.productId)
        && Number.isInteger(item.quantity)
        && item.quantity > 0;
    }).map((item) => ({ productId: item.productId, quantity: item.quantity }));
  } catch (error) {
    console.error("Could not read the saved cart.", error);
    showMenuStatus("The saved cart could not be read. A new cart has been started.");
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(cartStorageKey, JSON.stringify(cart));
  } catch (error) {
    console.error("Could not save the cart.", error);
    showMenuStatus("The cart could not be saved in this browser. It may be lost when this page closes.");
  }
}

function makeElement(tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function createMenuProductRow(product) {
  const row = makeElement("li", "menu-product-row");
  row.dataset.baseId = product.baseId;

  const summary = makeElement("div", "menu-product-summary");
  const name = makeElement("span", "menu-product-name", product.name);
  name.title = product.description;
  const variants = product.variants.filter((variant) => variant.available !== false);
  const openButton = makeElement(
    "button",
    "menu-open-picker",
    variants.length ? "Add to Cart" : "Unavailable"
  );
  openButton.type = "button";
  openButton.disabled = variants.length === 0;
  openButton.dataset.openPicker = product.baseId;
  openButton.setAttribute("aria-expanded", "false");
  openButton.setAttribute("aria-controls", `menu-picker-${product.baseId}`);
  summary.append(name, openButton);

  const picker = makeElement("div", "menu-product-picker");
  picker.id = `menu-picker-${product.baseId}`;
  picker.hidden = true;
  const sizeLabel = makeElement("label", "", "Packet Size");
  sizeLabel.htmlFor = `menu-size-${product.baseId}`;
  const sizeSelect = makeElement("select", "menu-size-select");
  sizeSelect.id = `menu-size-${product.baseId}`;
  sizeSelect.dataset.variantSelect = product.baseId;
  variants.forEach((variant) => {
    const option = makeElement("option", "", variant.unit);
    option.value = variant.id;
    sizeSelect.append(option);
  });
  picker.append(sizeLabel, sizeSelect);

  const quantityRow = makeElement("div", "menu-picker-quantity");
  quantityRow.append(makeElement("span", "", "Packets"));
  const controls = makeElement("div", "quantity-controls");
  const decrease = makeElement("button", "", "−");
  decrease.type = "button";
  decrease.dataset.pickerQuantity = "-1";
  decrease.disabled = true;
  decrease.setAttribute("aria-label", `Decrease ${product.name} packet quantity`);
  const count = makeElement("span", "menu-picker-count", "1");
  count.setAttribute("aria-live", "polite");
  const increase = makeElement("button", "", "+");
  increase.type = "button";
  increase.dataset.pickerQuantity = "1";
  increase.setAttribute("aria-label", `Increase ${product.name} packet quantity`);
  controls.append(decrease, count, increase);
  quantityRow.append(controls);
  picker.append(quantityRow);

  const addButton = makeElement("button", "button button-gold menu-picker-add", "Add");
  addButton.type = "button";
  addButton.dataset.confirmAdd = product.baseId;
  picker.append(addButton);

  row.append(summary, picker);
  return row;
}

function renderMenu() {
  const visibleProducts = products.filter((product) => {
    const matchesCategory = activeFilter === "all" || product.category === activeFilter;
    const text = `${product.name} ${product.description} ${product.unit}`.toLocaleLowerCase("mr");
    return matchesCategory && text.includes(menuQuery);
  });
  const groupedProducts = new Map();

  visibleProducts.forEach((product) => {
    if (!groupedProducts.has(product.baseId)) {
      groupedProducts.set(product.baseId, {
        baseId: product.baseId,
        name: product.name,
        category: product.category,
        menuSection: product.menuSection,
        description: product.description,
        variants: []
      });
    }
    groupedProducts.get(product.baseId).variants.push(product);
  });

  menuGrid.replaceChildren();
  let visibleSections = 0;
  menuSections.forEach((section, index) => {
    const sectionProducts = [...groupedProducts.values()]
      .filter((product) => product.menuSection === section.id);
    if (sectionProducts.length === 0) return;

    const card = makeElement("article", "menu-card");
    card.id = section.id;
    card.dataset.menuSection = section.id;
    const heading = makeElement("div", "card-heading");
    heading.append(makeElement("span", "card-index", String(index + 1).padStart(2, "0")));
    heading.append(makeElement("h3", "", section.label));
    card.append(heading);

    const list = makeElement("ul", "menu-product-list");
    sectionProducts.forEach((product) => {
      list.append(createMenuProductRow(product));
    });

    card.append(list);
    menuGrid.append(card);
    visibleSections += 1;
  });

  emptyMessage.hidden = visibleSections > 0;
  resultsMessage.textContent = menuQuery
    ? `${visibleProducts.length} products found`
    : `${visibleProducts.length} packet sizes`;
}

function persistAndRenderCart() {
  saveCart();
  renderCart();
}

function addToCart(productId, quantity) {
  const product = productById.get(productId);
  if (!product || product.available === false || !product.unit || !Number.isInteger(quantity) || quantity < 1) return;

  const existingItem = cart.find((item) => item.productId === productId);
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({ productId, quantity });
  }

  persistAndRenderCart();
  showMenuStatus(`Added to cart: ${product.name} · ${product.unit}.`);
}

function updateCartQuantity(productId, amount) {
  const item = cart.find((entry) => entry.productId === productId);
  if (!item) return;

  item.quantity = Math.max(1, item.quantity + amount);
  persistAndRenderCart();
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.productId !== productId);
  persistAndRenderCart();
}

function createCartItem(item, product) {
  const row = makeElement("article", "cart-item");
  const image = makeElement("img", "cart-item-image");
  image.src = product.image || "assets/product-placeholder.svg";
  image.alt = "";
  row.append(image);

  const details = makeElement("div", "cart-item-details");
  details.append(makeElement("h3", "", product.name));
  details.append(makeElement("p", "cart-item-meta", `Packet Size: ${product.unit}`));
  const controls = makeElement("div", "quantity-controls");
  controls.append(makeElement("span", "cart-quantity-label", "Packets:"));

  const decrease = makeElement("button", "", "−");
  decrease.type = "button";
  decrease.dataset.cartAction = "decrease";
  decrease.dataset.productId = product.id;
  decrease.disabled = item.quantity <= 1;
  decrease.setAttribute("aria-label", `Decrease ${product.name} quantity`);
  const quantity = makeElement("span", "", String(item.quantity));
  quantity.setAttribute("aria-live", "polite");
  const increase = makeElement("button", "", "+");
  increase.type = "button";
  increase.dataset.cartAction = "increase";
  increase.dataset.productId = product.id;
  increase.setAttribute("aria-label", `Increase ${product.name} quantity`);
  controls.append(decrease, quantity, increase);
  details.append(controls);
  row.append(details);

  const right = makeElement("div", "cart-item-end");
  const remove = makeElement("button", "remove-cart-item", "Remove");
  remove.type = "button";
  remove.dataset.cartAction = "remove";
  remove.dataset.productId = product.id;
  right.append(remove);
  row.append(right);
  return row;
}

function renderCart() {
  cartItems.replaceChildren();
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
  cartCount.textContent = String(itemCount);
  document.querySelector("#open-cart").setAttribute(
    "aria-label",
    `Open cart, ${itemCount} ${itemCount === 1 ? "packet" : "packets"}`
  );

  if (cart.length === 0) {
    const empty = makeElement("div", "cart-empty");
    empty.append(makeElement("p", "", "Your cart is empty."));
    const browse = makeElement("button", "button button-gold", "Continue Shopping");
    browse.type = "button";
    browse.id = "browse-products";
    empty.append(browse);
    cartItems.append(empty);
    cartTotal.textContent = "0 packets";
    document.querySelector("#cart-order-notice").hidden = true;
    clearCartButton.disabled = true;
    checkoutButton.disabled = true;
    return;
  }

  document.querySelector("#cart-order-notice").hidden = false;
  clearCartButton.disabled = false;
  cart.forEach((item) => {
    const product = productById.get(item.productId);
    if (!product) return;
    cartItems.append(createCartItem(item, product));
  });

  cartTotal.textContent = `${itemCount} ${itemCount === 1 ? "packet" : "packets"}`;
  checkoutButton.disabled = false;
}

function normalizeIndianMobile(value) {
  const digits = value.replace(/\D/g, "");
  const nationalNumber = digits.length === 12 && digits.startsWith("91")
    ? digits.slice(2)
    : digits;
  return /^[6-9]\d{9}$/.test(nationalNumber) ? `+91 ${nationalNumber}` : null;
}

const tableTextSegmenter = typeof Intl.Segmenter === "function"
  ? new Intl.Segmenter("mr", { granularity: "grapheme" })
  : null;

function getTableTextWidth(value) {
  return tableTextSegmenter
    ? Array.from(tableTextSegmenter.segment(value)).length
    : Array.from(value).length;
}

function wrapTableCell(value, width) {
  const lines = [];
  let line = "";

  value.split(/\s+/).forEach((word) => {
    const candidate = line ? `${line} ${word}` : word;
    if (line && getTableTextWidth(candidate) > width) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  });

  if (line) lines.push(line);
  return lines.length ? lines : [""];
}

function formatOrderTable(items) {
  const products = items.map((item) => productById.get(item.productId));
  const longestProductName = Math.max(...products.map((product) => getTableTextWidth(product.name)));
  const longestProductWord = Math.max(...products.flatMap((product) => {
    return product.name.split(/\s+/).map(getTableTextWidth);
  }));
  const longestSizeWord = Math.max(...products.flatMap((product) => {
    return product.unit.split(/\s+/).map(getTableTextWidth);
  }));
  const widths = [
    Math.max(3, String(items.length).length),
    Math.max(longestProductWord, Math.min(24, Math.max(18, longestProductName))),
    Math.max(longestSizeWord, "PACK SIZE".length),
    3
  ];
  const border = (left, joint, right) => {
    return `${left}${widths.map((width) => "─".repeat(width + 2)).join(joint)}${right}`;
  };
  const row = (cells) => {
    return `│ ${cells.map((cell, index) => {
      return cell + " ".repeat(Math.max(0, widths[index] - getTableTextWidth(cell)));
    }).join(" │ ")} │`;
  };

  const tableRows = items.flatMap((item, index) => {
    const product = products[index];
    const productLines = wrapTableCell(product.name, widths[1]);
    const sizeLines = wrapTableCell(product.unit, widths[2]);
    const lineCount = Math.max(productLines.length, sizeLines.length);
    return Array.from({ length: lineCount }, (_, lineIndex) => row([
      lineIndex === 0 ? String(index + 1) : "",
      productLines[lineIndex] || "",
      sizeLines[lineIndex] || "",
      lineIndex === 0 ? String(item.quantity) : ""
    ]));
  });

  return [
    border("┌", "┬", "┐"),
    row(["No.", "PRODUCT", "PACK SIZE", "QTY"]),
    border("├", "┼", "┤"),
    ...tableRows,
    border("└", "┴", "┘")
  ].join("\n");
}

function buildWhatsAppMessage(details) {
  const totalPackets = cart.reduce((total, item) => total + item.quantity, 0);
  const totalProducts = new Set(cart.map((item) => productById.get(item.productId).baseId)).size;
  const lines = [
    "🛒 *NEW ORDER RECEIVED!*",
    "",
    "━━━━━━━━━━━━━━━━━━",
    "",
    "👤 *CUSTOMER DETAILS*",
    "",
    `Name    : ${details.name}`,
    `Mobile  : ${details.mobile}`,
    `Address : ${details.address}`,
    "",
    "━━━━━━━━━━━━━━━━━━",
    "",
    "📦 *ORDER ITEMS*",
    "",
    formatOrderTable(cart),
    "━━━━━━━━━━━━━━━━━━",
    "",
    "📊 *ORDER SUMMARY*",
    "",
    `Total Products : ${totalProducts}`,
    "",
    `Total Packets  : ${totalPackets}`,
    "",
    `📝 Additional Notes: ${details.notes || "None"}`,
    "",
    "━━━━━━━━━━━━━━━━━━",
    "",
    "🙏 *Thank you for your order!*"
  ];
  return lines.join("\n");
}

function renderReview(details) {
  const reviewCustomer = document.querySelector("#review-customer");
  const reviewItems = document.querySelector("#review-items");
  reviewCustomer.replaceChildren();
  reviewItems.replaceChildren();

  [
    `Name: ${details.name}`,
    `Mobile: ${details.mobile}`,
    `Address: ${details.address}`,
    ...(details.notes ? [`Additional Notes: ${details.notes}`] : [])
  ].forEach((line) => reviewCustomer.append(makeElement("p", "", line)));

  cart.forEach((item, index) => {
    const product = productById.get(item.productId);
    const row = makeElement("div", "review-item");
    const description = makeElement("div", "");
    description.append(makeElement("strong", "", `${index + 1}. ${product.name}`));
    description.append(makeElement("span", "", `Packet Size: ${product.unit} · Quantity: ${item.quantity} ${item.quantity === 1 ? "packet" : "packets"}`));
    row.append(description);
    reviewItems.append(row);
  });

  const totalPackets = cart.reduce((total, item) => total + item.quantity, 0);
  document.querySelector("#review-total").textContent = `${totalPackets} ${totalPackets === 1 ? "packet" : "packets"}`;
  const shopNumber = window.SAWAI_SHOP_CONFIG.whatsappNumber;
  if (!/^\d{10,15}$/.test(shopNumber)) {
    whatsappOrderLink.hidden = true;
    showMenuStatus("The WhatsApp number is invalid. Check the international number in products.js.");
    return;
  }

  const message = buildWhatsAppMessage(details);
  whatsappOrderLink.href = `https://wa.me/${shopNumber}?text=${encodeURIComponent(message)}`;
  whatsappOrderLink.hidden = false;
  whatsappReadyMessage.hidden = true;
}

const mobileNavToggle = document.querySelector("#mobile-nav-toggle");
const siteNavigation = document.querySelector("#site-navigation");

mobileNavToggle.addEventListener("click", () => {
  const isOpen = mobileNavToggle.getAttribute("aria-expanded") === "true";
  mobileNavToggle.setAttribute("aria-expanded", String(!isOpen));
  mobileNavToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  siteNavigation.classList.toggle("is-open", !isOpen);
});

siteNavigation.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link) return;

  if (link.id === "gift-box-nav") {
    activeFilter = "all";
    menuQuery = "";
    searchInput.value = "";
    filterButtons.forEach((button) => {
      const isActive = button.dataset.filter === "all";
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
    renderMenu();
  }

  mobileNavToggle.setAttribute("aria-expanded", "false");
  mobileNavToggle.setAttribute("aria-label", "Open navigation");
  siteNavigation.classList.remove("is-open");
});

document.querySelector("#search-toggle").addEventListener("click", () => {
  searchInput.scrollIntoView({ behavior: "smooth", block: "center" });
  searchInput.focus({ preventScroll: true });
});

searchInput.addEventListener("input", () => {
  menuQuery = searchInput.value.trim().toLocaleLowerCase("mr");
  renderMenu();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });
    renderMenu();
  });
});

menuGrid.addEventListener("click", (event) => {
  const openButton = event.target.closest("button[data-open-picker]");
  if (openButton) {
    const picker = openButton.closest(".menu-product-row").querySelector(".menu-product-picker");
    const shouldOpen = picker.hidden;
    menuGrid.querySelectorAll(".menu-product-picker:not([hidden])").forEach((openPicker) => {
      openPicker.hidden = true;
    });
    menuGrid.querySelectorAll("button[data-open-picker]").forEach((button) => {
      button.setAttribute("aria-expanded", "false");
    });
    picker.hidden = !shouldOpen;
    openButton.setAttribute("aria-expanded", String(shouldOpen));
    return;
  }

  const quantityButton = event.target.closest("button[data-picker-quantity]");
  if (quantityButton) {
    const row = quantityButton.closest(".menu-product-row");
    const count = row.querySelector(".menu-picker-count");
    const quantity = Math.max(1, Number(count.textContent) + Number(quantityButton.dataset.pickerQuantity));
    count.textContent = String(quantity);
    row.querySelector('[data-picker-quantity="-1"]').disabled = quantity === 1;
    return;
  }

  const addButton = event.target.closest("button[data-confirm-add]");
  if (addButton) {
    const row = addButton.closest(".menu-product-row");
    const productId = row.querySelector("select[data-variant-select]").value;
    const quantity = Number(row.querySelector(".menu-picker-count").textContent);
    addToCart(productId, quantity);
    row.querySelector(".menu-picker-count").textContent = "1";
    row.querySelector('[data-picker-quantity="-1"]').disabled = true;
    row.querySelector(".menu-product-picker").hidden = true;
    row.querySelector("button[data-open-picker]").setAttribute("aria-expanded", "false");
  }
});

document.querySelector("#open-cart").addEventListener("click", () => {
  renderCart();
  cartDialog.showModal();
});

cartItems.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-cart-action]");
  if (button) {
    const { cartAction, productId } = button.dataset;
    if (cartAction === "increase") updateCartQuantity(productId, 1);
    if (cartAction === "decrease") updateCartQuantity(productId, -1);
    if (cartAction === "remove") removeFromCart(productId);
    return;
  }

  if (event.target.closest("#browse-products")) {
    cartDialog.close();
    document.querySelector("#menu").scrollIntoView({ behavior: "smooth" });
  }
});

document.querySelector("#continue-shopping").addEventListener("click", () => {
  cartDialog.close();
  document.querySelector("#menu").scrollIntoView({ behavior: "smooth" });
});

clearCartButton.addEventListener("click", () => {
  if (cart.length === 0) return;
  cart = [];
  persistAndRenderCart();
});

checkoutButton.addEventListener("click", () => {
  if (checkoutButton.disabled || cart.length === 0) return;
  cartDialog.close();
  checkoutDialog.showModal();
});

customerForm.querySelectorAll("input, textarea").forEach((field) => {
  field.addEventListener("input", () => field.setCustomValidity(""));
});

customerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const nameInput = customerForm.elements.namedItem("name");
  const mobileInput = customerForm.elements.namedItem("mobile");
  const addressInput = customerForm.elements.namedItem("address");
  const normalizedMobile = normalizeIndianMobile(mobileInput.value);
  nameInput.setCustomValidity(nameInput.value.trim() ? "" : "Please enter your name.");
  mobileInput.setCustomValidity(normalizedMobile ? "" : "Enter a valid 10-digit Indian mobile number.");
  addressInput.setCustomValidity(addressInput.value.trim() ? "" : "Please enter your full delivery address.");
  if (!customerForm.reportValidity()) return;

  const details = {
    name: nameInput.value.trim(),
    mobile: normalizedMobile,
    address: addressInput.value.trim(),
    notes: customerForm.elements.namedItem("notes").value.trim()
  };
  renderReview(details);
  checkoutDialog.close();
  reviewDialog.showModal();
});

whatsappOrderLink.addEventListener("click", () => {
  whatsappReadyMessage.hidden = false;
});

document.querySelectorAll("[data-close-dialog]").forEach((button) => {
  button.addEventListener("click", () => {
    document.getElementById(button.dataset.closeDialog).close();
  });
});

configureShopContact();
renderMenu();
renderCart();
