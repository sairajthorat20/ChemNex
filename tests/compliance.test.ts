import { describe, it, expect } from 'vitest';
import {
  validateCasNumber,
  validateGSTIN,
  validatePAN,
  sanitizeSearchQuery,
  evaluateChemicalEligibility,
} from '@/lib/compliance';
import { signSessionToken, verifySessionToken } from '@/lib/session-token';

describe('CAS Registry Number Validator (Modulo-10 Checksum)', () => {
  it('accepts valid CAS numbers with correct check digits', () => {
    expect(validateCasNumber('56-81-5')).toEqual({ isValid: true }); // Glycerin
    expect(validateCasNumber('7732-18-5')).toEqual({ isValid: true }); // Water
    expect(validateCasNumber('67-63-0')).toEqual({ isValid: true }); // IPA
    expect(validateCasNumber('108-24-7')).toEqual({ isValid: true }); // Acetic Anhydride
  });

  it('rejects malformed CAS formats', () => {
    const res = validateCasNumber('56-81');
    expect(res.isValid).toBe(false);
    expect(res.error).toContain('Invalid CAS format');
  });

  it('rejects invalid CAS checksum digits', () => {
    const res = validateCasNumber('56-81-9');
    expect(res.isValid).toBe(false);
    expect(res.error).toContain('expected 5, received 9');
  });
});

describe('Indian Statutory Identifiers (GSTIN & PAN)', () => {
  it('validates and normalizes valid GSTIN numbers', () => {
    const res = validateGSTIN('  27aabcd1928l1z9 ');
    expect(res.isValid).toBe(true);
    expect(res.sanitized).toBe('27AABCD1928L1Z9');
  });

  it('rejects invalid GSTIN patterns', () => {
    expect(validateGSTIN('INVALID123').isValid).toBe(false);
    expect(validateGSTIN('27AABCD1928L1X9').isValid).toBe(false); // 14th char must be Z
  });

  it('validates and normalizes valid PAN numbers', () => {
    const res = validatePAN(' aabcd1928l ');
    expect(res.isValid).toBe(true);
    expect(res.sanitized).toBe('AABCD1928L');
  });

  it('rejects invalid PAN patterns', () => {
    expect(validatePAN('1234567890').isValid).toBe(false);
    expect(validatePAN('ABCDE12345').isValid).toBe(false);
  });
});

describe('Search Query XSS & Injection Sanitization', () => {
  it('strips dangerous HTML/script delimiters and trims output', () => {
    expect(sanitizeSearchQuery('<script>alert("xss")</script>Glycerin')).toBe(
      'scriptalertxssscriptGlycerin'
    );
    expect(sanitizeSearchQuery("56-81-5'; DROP TABLE chemicals;--")).toBe(
      '56-81-5 DROP TABLE chemicals--'
    );
  });

  it('enforces max query length of 100 chars and handles nullish values', () => {
    expect(sanitizeSearchQuery(null)).toBe('');
    expect(sanitizeSearchQuery(undefined)).toBe('');
    expect(sanitizeSearchQuery('A'.repeat(150)).length).toBe(100);
  });
});

describe('Regulatory Purchase Eligibility Engine', () => {
  it('marks non-hazardous glycerin as ELIGIBLE', () => {
    const result = evaluateChemicalEligibility('chem-001');
    expect(result.state).toBe('ELIGIBLE');
    expect(result.canProceedToRfq).toBe(true);
  });

  it('marks flammable IPA requiring PESO renewal as PENDING', () => {
    const result = evaluateChemicalEligibility('chem-ipa');
    expect(result.state).toBe('PENDING');
    expect(result.canProceedToRfq).toBe(false);
  });

  it('marks NCB controlled Acetic Anhydride as RESTRICTED', () => {
    const result = evaluateChemicalEligibility('chem-acetic');
    expect(result.state).toBe('RESTRICTED');
    expect(result.canProceedToRfq).toBe(false);
  });
});

describe('Signed Session Token Integrity', () => {
  it('signs and verifies session payloads cleanly and rejects tampered tokens', async () => {
    const token = await signSessionToken({
      id: 'usr-buyer-001',
      name: 'Rajesh Kulkarni',
      email: 'buyer@chemnex.in',
      role: 'BUYER',
      companyName: 'Bharat Formulations Pvt. Ltd.',
      isVerified: true,
    });

    const verified = await verifySessionToken(token);
    expect(verified).not.toBeNull();
    expect(verified?.email).toBe('buyer@chemnex.in');
    expect(verified?.role).toBe('BUYER');

    const tampered = token.slice(0, -4) + 'AAAA';
    expect(await verifySessionToken(tampered)).toBeNull();
  });
});
