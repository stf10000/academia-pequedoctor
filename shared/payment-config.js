/**
 * ============================================================================
 * CONFIGURACIÓN DE PAGOS Y CONTACTO — PEQUEDOCTOR
 * ============================================================================
 * Métodos activos: Banesco, Banco de Venezuela y Binance Pay.
 */
window.PEQUEDOCTOR_PAYMENT_CONFIG = {
  doctorName: "Dr. Stefano Pozzobon",
  brandName: "Pequedoctor",
  mainWebsiteUrl: "https://pequedoctor.wordpress.com/",
  academiaWordpressUrl: "https://pequedoctor.wordpress.com/academia/",

  // Número de WhatsApp (formato internacional sin '+' ni espacios) donde recibes los comprobantes
  whatsappNumber: "584247482393",
  supportEmail: "contacto@pequedoctor.com",

  methods: {
    banesco: {
      enabled: true,
      shortName: "Banesco",
      label: "Banesco (Pago Móvil / Transferencia)",
      sublabel: "Pago Móvil · Ahorro",
      badge: "Bolívares · Tasa BCV",
      isBolivares: true,
      logoKey: "banesco",
      instructions: "Realiza tu Pago Móvil o transferencia en Bolívares calculando el monto en USD a la tasa oficial del BCV del día y anota los últimos dígitos de referencia.",
      fields: [
        { label: "Banco", value: "0134 — Banesco Banco Universal", copyValue: "0134", copyable: false },
        { label: "Nombre del Titular", value: "Stefano Pozzobon", copyValue: "Stefano Pozzobon", copyable: true },
        { label: "Cédula / RIF", value: "V-17.663.788", copyValue: "17663788", copyable: true },
        { label: "Teléfono Pago Móvil", value: "0424-7482393", copyValue: "04247482393", copyable: true },
        { label: "Cuenta de Ahorro (Transferencia)", value: "0134-0030-05-0302125015", copyValue: "01340030050302125015", copyable: true }
      ]
    },

    venezuela: {
      enabled: true,
      shortName: "Banco de Venezuela",
      label: "Banco de Venezuela (Pago Móvil / Transferencia)",
      sublabel: "Pago Móvil · Corriente",
      badge: "Bolívares · Tasa BCV",
      isBolivares: true,
      logoKey: "venezuela",
      instructions: "Realiza tu Pago Móvil o transferencia al Banco de Venezuela calculando el monto en USD a la tasa oficial del BCV del día y anota los últimos dígitos de referencia.",
      fields: [
        { label: "Banco", value: "0102 — Banco de Venezuela (BDV)", copyValue: "0102", copyable: false },
        { label: "Nombre del Titular", value: "Stefano Pozzobon", copyValue: "Stefano Pozzobon", copyable: true },
        { label: "Cédula / RIF", value: "V-17.663.788", copyValue: "17663788", copyable: true },
        { label: "Teléfono Pago Móvil", value: "0424-7482393", copyValue: "04247482393", copyable: true },
        { label: "Cuenta Corriente (Transferencia)", value: "0102-0441-11-0000339535", copyValue: "01020441110000339535", copyable: true }
      ]
    },

    binancePay: {
      enabled: true,
      shortName: "Binance Pay",
      label: "Binance Pay",
      sublabel: "USDT · Sin comisión",
      badge: "USDT · Instantáneo",
      isBolivares: false,
      logoKey: "binance",
      instructions: "Abre tu app de Binance → Pay → Enviar → busca por correo o usuario de Binance Pay y envía el monto exacto en USDT.",
      fields: [
        { label: "Correo Binance Pay", value: "stefano10000@gmail.com", copyValue: "stefano10000@gmail.com", copyable: true },
        { label: "Usuario (Nickname)", value: "stf10000", copyValue: "stf10000", copyable: true },
        { label: "Moneda aceptada", value: "USDT (Monto exacto en USD)", copyable: false }
      ]
    }
  }
};
