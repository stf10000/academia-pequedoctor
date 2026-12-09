/**
 * Pasarela de Pago Propia Pequedoctor (Banesco, Banco de Venezuela, Binance Pay)
 * Incluye emblemas vectoriales SVG nítidos y se integra automáticamente en las landings y catálogo.
 */
(function () {
  const BRAND_LOGOS = {
    banesco: `<svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="0.75" y="0.75" width="34.5" height="34.5" rx="9.25" fill="#FFFFFF" stroke="#D5E4DF" stroke-width="1.5"/>
      <circle cx="23.8" cy="10.2" r="3.4" fill="#E31837"/>
      <path d="M6.5 23.5C10.4 17.6 16.5 14.8 25.4 15.6C20.2 17.1 15.5 20.1 12.1 24.8L6.5 23.5Z" fill="#007953"/>
      <path d="M9.8 27.6C14.3 22.7 20.4 19.9 29.5 19.8C24.7 22.1 20.4 25.1 17.2 28.8L9.8 27.6Z" fill="#009B67"/>
    </svg>`,

    venezuela: `<svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="0.75" y="0.75" width="34.5" height="34.5" rx="9.25" fill="#FFFFFF" stroke="#D9E0EC" stroke-width="1.5"/>
      <path d="M7.5 11.5L18.5 7.2L15.2 18.8L7.5 11.5Z" fill="#E30613"/>
      <path d="M18.5 7.2L28.5 13.4L15.2 18.8L18.5 7.2Z" fill="#003DA5"/>
      <path d="M15.2 18.8L28.5 13.4L21.4 21.6L15.2 18.8Z" fill="#BA0C2F"/>
      <text x="18" y="30.2" text-anchor="middle" fill="#003DA5" font-family="Plus Jakarta Sans, Segoe UI, Arial, sans-serif" font-weight="800" font-size="8.6" letter-spacing="0.4">BDV</text>
    </svg>`,

    binance: `<svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="36" height="36" rx="10" fill="#181A20"/>
      <path d="M18 7.6L24.1 13.7L21.4 16.4L18 13L14.6 16.4L11.9 13.7L18 7.6Z" fill="#F0B90B"/>
      <path d="M18 28.4L11.9 22.3L14.6 19.6L18 23L21.4 19.6L24.1 22.3L18 28.4Z" fill="#F0B90B"/>
      <path d="M7.6 18L10.3 15.3L13 18L10.3 20.7L7.6 18Z" fill="#F0B90B"/>
      <path d="M28.4 18L25.7 20.7L23 18L25.7 15.3L28.4 18Z" fill="#F0B90B"/>
      <path d="M18 15.2L20.8 18L18 20.8L15.2 18L18 15.2Z" fill="#F0B90B"/>
    </svg>`
  };

  window.PEQUEDOCTOR_BRAND_LOGOS = BRAND_LOGOS;

  function buildPayLogosStripHtml(methodsObj) {
    const entries = Object.entries(methodsObj || {}).filter(([, m]) => m && m.enabled !== false);
    if (!entries.length) return "";
    const chips = entries
      .map(([key, m]) => {
        const svg = BRAND_LOGOS[m.logoKey || key] || "";
        return `<span class="pq-pay-chip">${svg}<span>${m.shortName || m.label} <small>· ${m.sublabel || ""}</small></span></span>`;
      })
      .join("");
    return `<div class="pq-pay-logos-strip" aria-label="Métodos de pago disponibles">${chips}</div>`;
  }

  document.addEventListener("DOMContentLoaded", () => {
    const slug = document.body.getAttribute("data-product-slug");
    const catalog = window.PEQUEDOCTOR_CATALOG || {};
    const payCfg = window.PEQUEDOCTOR_PAYMENT_CONFIG || {};
    const methodsObj = payCfg.methods || {};
    const enabledEntries = Object.entries(methodsObj).filter(([, m]) => m && m.enabled !== false);
    const product = slug ? catalog[slug] : null;

    // Si existe un contenedor explícito de logos (p. ej. en el catálogo general), renderizarlo
    document.querySelectorAll("[data-pq-pay-strip]").forEach((el) => {
      el.innerHTML = buildPayLogosStripHtml(methodsObj);
    });

    // 1. Acordeón de FAQs en todas las landings
    const faqItems = document.querySelectorAll(".faq-item");
    faqItems.forEach((item) => {
      const btn = item.querySelector(".faq-q");
      if (!btn) return;
      btn.addEventListener("click", () => {
        const isOpen = item.classList.contains("open");
        faqItems.forEach((el) => el.classList.remove("open"));
        if (!isOpen) item.classList.add("open");
      });
    });

    if (!product || !enabledEntries.length) return;

    const bumpCheckbox = document.getElementById("bump-checkbox");
    const totalPriceEl = document.getElementById("total-price");
    const checkoutBtn = document.getElementById("checkout-btn");

    // Insertar tira visual de logos debajo del botón principal de compra en cada landing
    if (checkoutBtn && checkoutBtn.parentElement && !checkoutBtn.parentElement.querySelector(".pq-pay-logos-strip")) {
      checkoutBtn.insertAdjacentHTML("afterend", buildPayLogosStripHtml(methodsObj));
    }

    function getTotal(withBump) {
      return withBump ? product.basePrice + product.bumpPrice : product.basePrice;
    }

    function syncLandingOffer() {
      const withBump = !!(bumpCheckbox && bumpCheckbox.checked);
      const total = getTotal(withBump);
      if (totalPriceEl) totalPriceEl.textContent = `$${total}`;
      if (checkoutBtn) {
        checkoutBtn.textContent = withBump
          ? `Obtener Pack Completo (4 PDFs) — $${total} USD`
          : `Obtener mi Pack ahora (3 PDFs) — $${total} USD`;
      }
    }

    if (bumpCheckbox) {
      bumpCheckbox.addEventListener("change", syncLandingOffer);
      syncLandingOffer();
    }

    // 2. Construir pestañas dinámicamente con sus logos SVG
    let activeMethodKey = enabledEntries[0][0];
    const tabsHtml = enabledEntries
      .map(([key, m], idx) => {
        const svg = BRAND_LOGOS[m.logoKey || key] || "";
        return `
          <button type="button" class="pq-tab-btn${idx === 0 ? " active" : ""}" data-method="${key}">
            <span class="pq-tab-logo">${svg}</span>
            <span>
              ${m.shortName || m.label}
              <span class="pq-tab-sub">${m.sublabel || ""}</span>
            </span>
          </button>
        `;
      })
      .join("");

    // 3. Construir Modal de Pago dinámicamente
    const modalHtml = `
      <div class="pq-modal-backdrop" id="pq-checkout-modal" role="dialog" aria-modal="true" aria-labelledby="pq-modal-title">
        <div class="pq-modal">
          <div class="pq-modal-head">
            <div>
              <div class="pq-modal-kicker">Compra Directa · Entrega Cifrada Segura</div>
              <h3 class="pq-modal-title" id="pq-modal-title">${product.title}</h3>
            </div>
            <button type="button" class="pq-modal-close" id="pq-modal-close" aria-label="Cerrar">&times;</button>
          </div>

          <div class="pq-modal-body">
            <div class="pq-order-summary">
              <div>
                <div class="pq-order-pack-name" id="pq-summary-tier">Pack Base (3 Guías en PDF)</div>
                <div class="pq-order-pack-files" id="pq-summary-desc">${product.baseSummary}</div>
              </div>
              <div class="pq-order-price" id="pq-summary-price">$${product.basePrice} <small>USD</small></div>
            </div>

            <label class="pq-modal-bump-toggle" for="pq-modal-bump">
              <input type="checkbox" id="pq-modal-bump" />
              <span><strong>+$${product.bumpPrice} USD:</strong> Incluir también <em>${product.bumpTitle}</em> (Pack Completo de 4 PDFs)</span>
            </label>

            <div class="pq-step-label">Paso 1 · Elige tu banco o método y realiza el pago</div>
            <div class="pq-tabs" id="pq-method-tabs">
              ${tabsHtml}
            </div>

            <div class="pq-method-box" id="pq-method-details"></div>

            <div class="pq-step-label">Paso 2 · Reporta tu pago para enviarte tu Bóveda de Descarga</div>
            <div class="pq-error-msg" id="pq-form-error">Por favor completa tu nombre, correo, titular de quien transfirió y número de referencia.</div>

            <div class="pq-form-grid">
              <div class="pq-form-group">
                <label for="pq-buyer-name">Tu nombre y apellido *</label>
                <input type="text" id="pq-buyer-name" placeholder="Ej. María Pérez" autocomplete="name" required />
              </div>
              <div class="pq-form-group">
                <label for="pq-buyer-email">Tu correo electrónico *</label>
                <input type="email" id="pq-buyer-email" placeholder="tucorreo@ejemplo.com" autocomplete="email" required />
              </div>
              <div class="pq-form-group">
                <label for="pq-payer-name">Nombre de quien transfirió *</label>
                <input type="text" id="pq-payer-name" placeholder="Titular de la cuenta que pagó" required />
              </div>
              <div class="pq-form-group">
                <label for="pq-buyer-ref">N.º de referencia (4–6 dígitos) *</label>
                <input type="text" id="pq-buyer-ref" placeholder="Ej. 849201 o usuario Binance" required />
              </div>
            </div>

            <button type="button" class="pq-submit-wa" id="pq-send-wa">
              📲 Enviar Comprobante por WhatsApp y Recibir mi Pack
            </button>
            <button type="button" class="pq-submit-mail" id="pq-send-mail">
              ¿Estás en PC sin WhatsApp? Reportar pago por correo electrónico
            </button>

            <p class="pq-security-foot">
              🔒 Al verificar tu comprobante recibirás tu enlace personal a la <strong>Bóveda Cifrada Pequedoctor</strong> para descargar tus PDFs individuales o en un solo paquete <code>.zip</code>.
            </p>
          </div>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML("beforeend", modalHtml);

    const modal = document.getElementById("pq-checkout-modal");
    const closeBtn = document.getElementById("pq-modal-close");
    const modalBump = document.getElementById("pq-modal-bump");
    const summaryTier = document.getElementById("pq-summary-tier");
    const summaryDesc = document.getElementById("pq-summary-desc");
    const summaryPrice = document.getElementById("pq-summary-price");
    const methodDetails = document.getElementById("pq-method-details");
    const tabBtns = modal.querySelectorAll(".pq-tab-btn");
    const errorEl = document.getElementById("pq-form-error");

    function syncModalSummary() {
      const withBump = !!(bumpCheckbox && bumpCheckbox.checked);
      modalBump.checked = withBump;
      const total = getTotal(withBump);
      summaryPrice.innerHTML = `$${total} <small>USD</small>`;
      if (withBump) {
        summaryTier.textContent = "Pack Completo + Bono Especial (4 Guías en PDF)";
        summaryDesc.textContent = `${product.baseSummary} + ${product.bumpTitle}`;
      } else {
        summaryTier.textContent = "Pack Base (3 Guías en PDF)";
        summaryDesc.textContent = product.baseSummary;
      }
      renderMethodDetails();
    }

    function renderMethodDetails() {
      const m = methodsObj[activeMethodKey];
      if (!m) return;
      const withBump = modalBump.checked;
      const total = getTotal(withBump);
      const svg = BRAND_LOGOS[m.logoKey || activeMethodKey] || "";

      const fieldsHtml = (m.fields || [])
        .map((f) => {
          const copyVal = (f.copyValue || f.value || "").replace(/"/g, "&quot;");
          return `
            <div class="pq-field-row">
              <div class="pq-field-meta">
                <small>${f.label}</small>
                <strong>${f.value}</strong>
              </div>
              ${
                f.copyable
                  ? `<button type="button" class="pq-copy-btn" data-copy="${copyVal}">Copiar</button>`
                  : ""
              }
            </div>
          `;
        })
        .join("");

      const amountSuffix = m.isBolivares ? "(en Bs. a tasa BCV del día)" : "(en USDT)";

      methodDetails.innerHTML = `
        <div class="pq-method-header">
          <div class="pq-method-brand">
            ${svg}
            <div class="pq-method-brand-title">${m.label}</div>
          </div>
          ${m.badge ? `<span class="pq-method-badge">${m.badge}</span>` : ""}
        </div>
        <p class="pq-method-instr">${m.instructions}</p>
        <div class="pq-field-list">
          <div class="pq-field-row">
            <div class="pq-field-meta">
              <small>Monto a pagar</small>
              <strong>$${total} USD ${amountSuffix}</strong>
            </div>
            <button type="button" class="pq-copy-btn" data-copy="${total}">Copiar monto</button>
          </div>
          ${fieldsHtml}
        </div>
      `;

      methodDetails.querySelectorAll(".pq-copy-btn").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const val = btn.getAttribute("data-copy") || "";
          try {
            await navigator.clipboard.writeText(val);
            const prev = btn.textContent;
            btn.textContent = "✓ Copiado";
            setTimeout(() => {
              btn.textContent = prev;
            }, 1600);
          } catch (_) {
            prompt("Copia este dato:", val);
          }
        });
      });
    }

    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        tabBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeMethodKey = btn.getAttribute("data-method");
        renderMethodDetails();
      });
    });

    modalBump.addEventListener("change", () => {
      if (bumpCheckbox) {
        bumpCheckbox.checked = modalBump.checked;
        syncLandingOffer();
      }
      syncModalSummary();
    });

    function openModal(e) {
      if (e) e.preventDefault();
      syncModalSummary();
      modal.classList.add("is-open");
      document.body.style.overflow = "hidden";
    }

    function closeModal() {
      modal.classList.remove("is-open");
      document.body.style.overflow = "";
    }

    if (checkoutBtn) {
      checkoutBtn.addEventListener("click", openModal);
    }
    closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
    });

    const buyerNameInput = document.getElementById("pq-buyer-name");
    const payerNameInput = document.getElementById("pq-payer-name");
    let payerEditedManually = false;
    payerNameInput.addEventListener("input", () => {
      payerEditedManually = payerNameInput.value.trim().length > 0 && payerNameInput.value !== buyerNameInput.value;
    });
    buyerNameInput.addEventListener("input", () => {
      if (!payerEditedManually) {
        payerNameInput.value = buyerNameInput.value;
      }
    });

    function buildOrderMessage() {
      const name = buyerNameInput.value.trim();
      const email = document.getElementById("pq-buyer-email").value.trim();
      const payer = payerNameInput.value.trim();
      const ref = document.getElementById("pq-buyer-ref").value.trim();
      if (!name || !email || !payer || !ref || !email.includes("@")) {
        errorEl.style.display = "block";
        return null;
      }
      errorEl.style.display = "none";

      const withBump = modalBump.checked;
      const total = getTotal(withBump);
      const tierCode = withBump ? "FULL" : "BASE";
      const tierLabel = withBump ? "Pack Completo (4 PDFs)" : "Pack Base (3 PDFs)";
      const methodObj = methodsObj[activeMethodKey];
      const methodLabel = methodObj ? methodObj.label : activeMethodKey;

      const text = [
        "🩺 *PEDIDO ACADEMIA PEQUEDOCTOR*",
        `• *Programa:* ${product.title} [${product.slug}]`,
        `• *Paquete:* ${tierLabel} [${tierCode}] — $${total} USD`,
        `• *Método:* ${methodLabel}`,
        `• *Titular que pagó:* ${payer}`,
        `• *Referencia:* ${ref}`,
        `• *Nombre:* ${name}`,
        `• *Correo:* ${email}`,
        "",
        "Hola Dr. Stefano, acabo de realizar el pago de mi paquete de guías. Quedo atento/a a mi enlace de descarga."
      ].join("\n");

      return { name, email, payer, ref, total, tierLabel, text };
    }

    document.getElementById("pq-send-wa").addEventListener("click", () => {
      const order = buildOrderMessage();
      if (!order) return;
      const waPhone = payCfg.whatsappNumber || "584247482393";
      const url = `https://wa.me/${waPhone}?text=${encodeURIComponent(order.text)}`;
      window.open(url, "_blank", "noopener");
    });

    document.getElementById("pq-send-mail").addEventListener("click", () => {
      const order = buildOrderMessage();
      if (!order) return;
      const mail = payCfg.supportEmail || "contacto@pequedoctor.com";
      const subject = `Pago ${product.shortTitle} (${order.tierLabel}) - ${order.name}`;
      window.location.href = `mailto:${mail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(order.text.replace(/\*/g, ""))}`;
    });
  });
})();
