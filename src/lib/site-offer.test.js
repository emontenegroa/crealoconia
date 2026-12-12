import { test, expect } from 'bun:test';
import { SITE_OFFER } from './site-offer.ts';

test('el precio del plan es 490000 CLP y se paga una sola vez', () => {
  expect(SITE_OFFER.priceClp).toBe(490000);
  expect(SITE_OFFER.paymentType).toBe('one-time');
});
test('la renovación anual es 245000 CLP desde el segundo año', () => {
  expect(SITE_OFFER.annualRenewalClp).toBe(245000);
  expect(SITE_OFFER.renewalStartsYear).toBe(2);
});
test('incluye un año de hosting y mantención', () => {
  expect(SITE_OFFER.includedHostingYears).toBe(1);
  expect(SITE_OFFER.includedMaintenanceYears).toBe(1);
});
test('el equipo incluye cuatro asistentes', () => {
  expect(SITE_OFFER.assistantCount).toBe(4);
});
test('el plazo de entrega es 24 horas', () => {
  expect(SITE_OFFER.deliveryHours).toBe(24);
});
test('la cifra de confianza es doce negocios', () => {
  expect(SITE_OFFER.trustedBusinessCount).toBe(12);
});
