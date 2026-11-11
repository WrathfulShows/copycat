import { describe, expect, it } from 'vitest';
import { buildDojoSignature, verifyDojoSignature } from './webhook-signature';

/**
 * The vector below is the worked example published at
 * docs.dojo.tech/development-resources/webhooks. If Dojo changes the digest
 * format, this test fails before a real payment is misread as unpaid.
 */
const DOC_SECRET = 'PDYkJQq6sESYHp_zJuTTBQ';
const DOC_BODY =
  '{"id":"evt_hnnHxIKR_Uy6bhZCusCltw","event":"payment_intent.created","accountId":"acc_test","createdAt":"2022-02-01T13:07:41.8667859Z","data":{"paymentIntentId":"pi_vpwd4ooAPEqyNAQe4z89WQ","paymentStatus":"Created","captureMode":"Auto"}}';
const DOC_SIGNATURE =
  'sha256=4B-49-F8-FE-25-A7-E6-7D-00-4F-A7-9C-F8-0B-63-00-C7-77-B4-F2-2D-E5-E1-22-84-FA-04-18-50-A1-76-FD';

describe('Dojo webhook signatures', () => {
  it('reproduces the digest from the official docs', () => {
    expect(buildDojoSignature(DOC_BODY, DOC_SECRET)).toBe(DOC_SIGNATURE);
  });

  it('accepts the documented signature', () => {
    expect(verifyDojoSignature(DOC_BODY, DOC_SECRET, DOC_SIGNATURE)).toBe(true);
  });

  it('accepts lowercase hex from proxies that normalise headers', () => {
    expect(
      verifyDojoSignature(DOC_BODY, DOC_SECRET, DOC_SIGNATURE.toLowerCase())
    ).toBe(true);
  });

  it('rejects a tampered body', () => {
    const tampered = DOC_BODY.replace('"paymentStatus":"Created"', '"paymentStatus":"Captured"');
    expect(verifyDojoSignature(tampered, DOC_SECRET, DOC_SIGNATURE)).toBe(false);
  });

  it('rejects the wrong secret', () => {
    expect(
      verifyDojoSignature(DOC_BODY, 'not-the-secret', DOC_SIGNATURE)
    ).toBe(false);
  });

  it('rejects a missing or empty signature', () => {
    expect(verifyDojoSignature(DOC_BODY, DOC_SECRET, null)).toBe(false);
    expect(verifyDojoSignature(DOC_BODY, DOC_SECRET, '')).toBe(false);
  });

  it('rejects a malformed signature without throwing', () => {
    expect(verifyDojoSignature(DOC_BODY, DOC_SECRET, 'sha256=00-11')).toBe(false);
  });

  it('rejects everything when no secret is configured', () => {
    expect(verifyDojoSignature(DOC_BODY, '', DOC_SIGNATURE)).toBe(false);
  });

  it('is sensitive to whitespace, because it signs the raw body', () => {
    const pretty = JSON.stringify(JSON.parse(DOC_BODY), null, 2);
    expect(verifyDojoSignature(pretty, DOC_SECRET, DOC_SIGNATURE)).toBe(false);
  });
});
