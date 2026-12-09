import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createPinia, setActivePinia } from 'pinia';

import http from '@/utils/http';
import { useTermsAcceptanceStore } from '@/stores/termsAcceptance';


vi.mock('@/utils/http', () => ({
  default: { makeRequest: vi.fn() }
}));

beforeEach(() => {
  setActivePinia(createPinia());
  vi.clearAllMocks();
});


describe('termsAcceptance store', () => {
  it('legge data di entrata in vigore e se il blocco e\' gia\' attivo', () => {
    http.makeRequest.mockImplementation((_url, _method, _options, callback) =>
      callback({ status: 'ok', version: '2027-01-01', accepted: false, required: false, effective_from: '2027-02-01' })
    );
    const store = useTermsAcceptanceStore();

    store.init();

    expect(store.accepted).toBe(false);
    expect(store.required).toBe(false);
    expect(store.effectiveFrom).toBe('2027-02-01');
  });

  it('senza risposta del backend la finestra resta obbligatoria', () => {
    expect(useTermsAcceptanceStore().required).toBe(true);
  });
});
