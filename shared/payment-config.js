/**
 * ============================================================================
 * CONFIGURACIÓN DE PAGOS Y CONTACTO — PEQUEDOCTOR
 * ============================================================================
 * Edita únicamente los valores entre comillas de este archivo cuando quieras
 * actualizar tu banco de Pago Móvil, tu Binance ID o tu usuario de Wally.
 * Los cambios se reflejarán automáticamente en las 3 landings.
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
    pagoMovil: {
      enabled: true,
      label: "Pago Móvil / Transferencia",
      badge: "Bolívares (Tasa BCV del día)",
      instructions: "Realiza el pago en Bolívares calculando el monto en USD a la tasa oficial del BCV del día y anota los últimos dígitos de referencia.",
      fields: [
        { label: "Banco", value: "ACTUALIZAR_BANCO (Ej. Banesco / Mercantil / Provincial)", copyable: true },
        { label: "Teléfono Pago Móvil", value: "0424-7482393", copyValue: "04247482393", copyable: true },
        { label: "Cédula / RIF", value: "V-17663788", copyValue: "17663788", copyable: true },
        { label: "Titular", value: "Stefano Pozzobon", copyable: false },
        { label: "Cuenta (si transfieres)", value: "Consultar o usar Pago Móvil directo", copyable: false }
      ]
    },

    binancePay: {
      enabled: true,
      label: "Binance Pay",
      badge: "USDT · Sin comisión",
      instructions: "Abre tu app de Binance → Pay → Enviar → pega el Binance ID o correo y envía el monto exacto en USDT.",
      fields: [
        { label: "Binance ID (Pay ID)", value: "ACTUALIZAR_BINANCE_ID", copyable: true },
        { label: "Nombre en Binance", value: "Stefano Pozzobon (Pequedoctor)", copyable: false },
        { label: "Moneda aceptada", value: "USDT (Monto exacto en USD)", copyable: false }
      ]
    },

    wally: {
      enabled: true,
      label: "Wally",
      badge: "USD · Billetera Wally",
      instructions: "Abre tu app Wally Tech → Transferir a otro usuario Wally e ingresa los datos siguientes con el monto exacto en USD.",
      fields: [
        { label: "Usuario / Teléfono Wally", value: "+58 424-7482393 (Confirmar usuario Wally)", copyValue: "+584247482393", copyable: true },
        { label: "Correo asociado", value: "contacto@pequedoctor.com", copyable: true },
        { label: "Titular", value: "Stefano Pozzobon", copyable: false }
      ]
    }
  }
};
