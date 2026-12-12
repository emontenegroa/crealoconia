// Shared commercial facts; keep derived copy tied to the same values.
export const SITE_OFFER = Object.freeze({
  priceClp: 490000,
  paymentType: 'one-time',
  annualRenewalClp: 245000,
  renewalStartsYear: 2,
  includedHostingYears: 1,
  includedMaintenanceYears: 1,
  assistantCount: 4,
  deliveryHours: 24,
  trustedBusinessCount: 12,
});

const formatClp = (value: number) => new Intl.NumberFormat('es-CL').format(value);
export const PLAN_PRICE = `$${formatClp(SITE_OFFER.priceClp)}`;
export const PLAN_DESCRIPTION = `Incluye sitio web profesional + tu equipo de marketing IA (${SITE_OFFER.assistantCount} asistentes) + dominio + primer año de hosting y mantención. Desde el segundo año, renovación anual de $${formatClp(SITE_OFFER.annualRenewalClp)}.`;
export const TRUST_MESSAGE = `+${SITE_OFFER.trustedBusinessCount} negocios ya tienen su sitio con IA`;
export const OFFER_TITLE = `Tu Sitio Web con IA en ${SITE_OFFER.deliveryHours} horas · ${PLAN_PRICE} | CrealoconIA`;
export const OFFER_DESCRIPTION = `Tu sitio web profesional con IA en ${SITE_OFFER.deliveryHours} horas por ${PLAN_PRICE} CLP pago único: web, ${SITE_OFFER.assistantCount} asistentes, dominio y primer año de hosting y mantención. Renovación anual: $${formatClp(SITE_OFFER.annualRenewalClp)} desde el segundo año.`;
