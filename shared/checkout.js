/**
 * Pasarela de Pago Propia Pequedoctor (Pago Móvil, Binance Pay, Wally)
 * Se integra automáticamente en las 3 landings leyendo data-product-slug.
 */
(function () {
  document.addEventListener("DOMContentLoaded", () => {
    const slug = document.body.getAttribute("data-product-slug");
    const catalog = window.PEQUEDOCTOR_CATALOG || {};
    const payCfg = window.PEQUEDOCTOR_PAYMENT_CONFIG || {};
    const product = slug ? catalog[slug] : null;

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

    if (!product) return;

    const bumpCheckbox = document.getElementById("bump-checkbox");
    const totalPriceEl = document.getElementById("total-price");
    const checkoutBtn = document.getElementById("checkout-btn");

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

    // 2. Construir Modal de Pago dinámicamente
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

            <div class="pq-step-label">Paso 1 · Elige tu método y realiza el pago</div>
            <div class="pq-tabs" id="pq-method-tabs">
              <button type="button" class="pq-tab-btn active" data-method="pagoMovil">
                🇻🇪 Pago Móvil
                <span>Bs. Tasa BCV</span>
              </button>
              <button type="button" class="pq-tab-btn" data-method="binancePay">
                🟡 Binance Pay
                <span>USDT directo</span>
              </button>
              <button type="button" class="pq-tab-btn" data-method="wally">
                💳 Wally
                <span>USD Billetera</span>
              </button>
            </div>

            <div class="pq-method-box" id="pq-method-details"></div>

            <div class="pq-step-label">Paso 2 · Reporta tu pago para enviarte tu Bóveda de Descarga</div>
            <div class="pq-error-msg" id="pq-form-error">Por favor completa tu nombre, correo electrónico y número de referencia.</div>

            <div class="pq-form-grid">
              <div class="pq-form-group">
                <label for="pq-buyer-name">Tu nombre y apellido *</label>
                <input type="text" id="pq-buyer-name" placeholder="Ej. María Pérez" autocomplete="name" required />
              </div>
              <div class="pq-form-group">
                <label for="pq-buyer-email">Tu correo electrónico *</label>
                <input type="email" id="pq-buyer-email" placeholder="tucorreo@ejemplo.com" autocomplete="email" required />
              </div>
              <div class="pq-form-group full">
                <label for="pq-buyer-ref">Número de referencia / comprobante (últimos 4–6 dígitos) *</label>
                <input type="text" id="pq-buyer-ref" placeholder="Ej. Ref 849201 (o tu usuario de Binance / Wally)" required />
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

    let activeMethodKey = "pagoMovil";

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
      const methods = payCfg.methods || {};
      const m = methods[activeMethodKey];
      if (!m) return;
      const withBump = modalBump.checked;
      const total = getTotal(withBump);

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

      methodDetails.innerHTML = `
        <p class="pq-method-instr">${m.instructions}</p>
        <div class="pq-field-list">
          <div class="pq-field-row">
            <div class="pq-field-meta">
              <small>Monto a pagar</small>
              <strong>$${total} USD ${activeMethodKey === "pagoMovil" ? "(en Bs. a tasa BCV del día)" : ""}</strong>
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

    function buildOrderMessage() {
      const name = document.getElementById("pq-buyer-name").value.trim();
      const email = document.getElementById("pq-buyer-email").value.trim();
      const ref = document.getElementById("pq-buyer-ref").value.trim();
      if (!name || !email || !ref || !email.includes("@")) {
        errorEl.style.display = "block";
        return null;
      }
      errorEl.style.display = "none";

      const withBump = modalBump.checked;
      const total = getTotal(withBump);
      const tierCode = withBump ? "FULL" : "BASE";
      const tierLabel = withBump ? "Pack Completo (4 PDFs)" : "Pack Base (3 PDFs)";
      const methodObj = (payCfg.methods || {})[activeMethodKey];
      const methodLabel = methodObj ? methodObj.label : activeMethodKey;

      const text = [
        "🩺 *PEDIDO ACADEMIA PEQUEDOCTOR*",
        `• *Programa:* ${product.title} [${product.slug}]`,
        `• *Paquete:* ${tierLabel} [${tierCode}] — $${total} USD`,
        `• *Método:* ${methodLabel}`,
        `• *Referencia:* ${ref}`,
        `• *Nombre:* ${name}`,
        `• *Correo:* ${email}`,
        "",
        "Hola Dr. Stefano, acabo de realizar el pago de mi paquete de guías. Quedo atento/a a mi enlace de descarga."
      ].join("\n");

      return { name, email, ref, total, tierLabel, text };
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
