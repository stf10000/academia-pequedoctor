/**
 * Pasarela de Pago Propia Pequedoctor (Banesco, Banco de Venezuela, Binance Pay)
 * Usa los logotipos vectoriales corporativos oficiales en shared/logos/*.svg.
 */
(function () {
  const scriptEl = document.currentScript;
  const sharedBaseUrl = scriptEl && scriptEl.src
    ? new URL("./", scriptEl.src).href
    : "../shared/";

  const OFFICIAL_LOGO_META = {
    banesco: { file: "logos/banesco.svg", alt: "Banesco", darkPlate: false },
    venezuela: { file: "logos/bdv.svg", alt: "Banco de Venezuela", darkPlate: false },
    binance: { file: "logos/binance.svg", alt: "Binance Pay", darkPlate: true }
  };

  function getLogoInfo(key) {
    const meta = OFFICIAL_LOGO_META[key] || OFFICIAL_LOGO_META.banesco;
    return {
      src: new URL(meta.file, sharedBaseUrl).href,
      alt: meta.alt,
      darkPlate: !!meta.darkPlate
    };
  }

  function buildPayLogosStripHtml(methodsObj) {
    const entries = Object.entries(methodsObj || {}).filter(([, m]) => m && m.enabled !== false);
    if (!entries.length) return "";
    const chips = entries
      .map(([key, m]) => {
        const logo = getLogoInfo(m.logoKey || key);
        return `
          <span class="pq-pay-chip">
            <span class="pq-pay-chip-logo${logo.darkPlate ? " is-dark" : ""}">
              <img src="${logo.src}" alt="${logo.alt}" />
            </span>
            <span>${m.sublabel || ""}</span>
          </span>
        `;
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

    // Renderizar tira de logos en contenedores marcados (ej. catálogo general)
    document.querySelectorAll("[data-pq-pay-strip]").forEach((el) => {
      el.innerHTML = buildPayLogosStripHtml(methodsObj);
    });

    // 1. Acordeón de FAQs en todas las landings
    const faqItems = document.querySelectorAll(".faq-item");
    faqItems.forEach((item) => {
      const btn = item.querySelector(".faq-q, .faq-question");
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

    // Insertar tira visual de logotipos oficiales debajo del botón de compra en cada landing
    if (checkoutBtn && checkoutBtn.parentElement && !checkoutBtn.parentElement.querySelector(".pq-pay-logos-strip")) {
      checkoutBtn.insertAdjacentHTML("afterend", buildPayLogosStripHtml(methodsObj));
    }

    function getProduct() {
      const currentSlug = document.body.getAttribute("data-product-slug") || slug;
      return catalog[currentSlug] || product;
    }

    function getTotal(withBump) {
      const p = getProduct();
      if (window.PEQUEDOCTOR_PICTO_OVERRIDE_PRICE != null && p.slug.indexOf("pictogramas-tea") === 0) {
        return window.PEQUEDOCTOR_PICTO_OVERRIDE_PRICE + (withBump ? p.bumpPrice : 0);
      }
      return withBump ? p.basePrice + p.bumpPrice : p.basePrice;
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

    // 2. Construir pestañas dinámicamente con los logotipos oficiales
    let activeMethodKey = enabledEntries[0][0];
    const tabsHtml = enabledEntries
      .map(([key, m], idx) => {
        const logo = getLogoInfo(m.logoKey || key);
        return `
          <button type="button" class="pq-tab-btn${idx === 0 ? " active" : ""}" data-method="${key}">
            <span class="pq-tab-logo-plate${logo.darkPlate ? " is-dark" : ""}">
              <img src="${logo.src}" alt="${logo.alt}" />
            </span>
            <span class="pq-tab-sub">${m.sublabel || ""}</span>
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
                <div class="pq-order-pack-name" id="pq-summary-tier">${product.tierLabel || "Pack Base (3 Guías en PDF)"}</div>
                <div class="pq-order-pack-files" id="pq-summary-desc">${product.baseSummary}</div>
              </div>
              <div class="pq-order-price" id="pq-summary-price">$${product.basePrice} <small>USD</small></div>
            </div>

            ${product.bumpPrice > 0 ? `<label class="pq-modal-bump-toggle" for="pq-modal-bump">
              <input type="checkbox" id="pq-modal-bump" />
              <span><strong>+$${product.bumpPrice} USD:</strong> Incluir también <em>${product.bumpTitle}</em> (Pack Completo de 4 PDFs)</span>
            </label>` : ""}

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
      const p = getProduct();
      const extraThemesLabel = window.PEQUEDOCTOR_PICTO_SELECTED_LABELS || "";
      const summaryLine = extraThemesLabel ? `Guía + ${extraThemesLabel}` : p.baseSummary;
      if (withBump) {
        summaryTier.textContent = p.slug.indexOf("pictogramas-tea") === 0
          ? "Pack Completo + Tableros Imprimibles A4"
          : "Pack Completo + Bono Especial (4 Guías en PDF)";
        summaryDesc.textContent = `${summaryLine} + ${p.bumpTitle}`;
      } else {
        summaryTier.textContent = p.slug.indexOf("pictogramas-tea") === 0
          ? "Pack Base (Guía + Temáticas elegidas)"
          : "Pack Base (3 Guías en PDF)";
        summaryDesc.textContent = summaryLine;
      }
      renderMethodDetails();
    }

    function renderMethodDetails() {
      const m = methodsObj[activeMethodKey];
      if (!m) return;
      const withBump = modalBump.checked;
      const total = getTotal(withBump);
      const logo = getLogoInfo(m.logoKey || activeMethodKey);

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
            <span class="pq-method-logo-plate${logo.darkPlate ? " is-dark" : ""}">
              <img src="${logo.src}" alt="${logo.alt}" />
            </span>
            <div class="pq-method-brand-title">${m.sublabel || m.label}</div>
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

      const p = getProduct();
      const selectedThemesText = window.PEQUEDOCTOR_PICTO_SELECTED_LABELS && p.slug.indexOf("pictogramas-tea") === 0
        ? `\n• *Temáticas:* ${window.PEQUEDOCTOR_PICTO_SELECTED_LABELS}`
        : "";
      const text = [
        "🩺 *PEDIDO ACADEMIA PEQUEDOCTOR*",
        `• *Programa:* ${p.title} [${p.slug}]${selectedThemesText}`,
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
      const p = getProduct();
      const subject = `Pago ${p.shortTitle} (${order.tierLabel}) - ${order.name}`;
      window.location.href = `mailto:${mail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(order.text.replace(/\*/g, ""))}`;
    });
  });
})();
