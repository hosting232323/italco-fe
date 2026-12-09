import http from '@/utils/http';
import { defineStore } from 'pinia';


// Accettazione dei Termini d'uso da parte dell'admin dell'attivita': e'
// dell'attivita', non dell'utente, e il backend la tiene per versione dei
// termini (vedi TERMS_VERSION in hubstra-be). Finche' non e' data, l'admin
// vede la finestra di accettazione.
export const useTermsAcceptanceStore = defineStore('termsAcceptance', {
  state: () => ({
    version: '',
    // Data da cui la nuova versione blocca l'admin (YYYY-MM-DD) e se sta gia' bloccando:
    // finche' non blocca, la finestra si puo' chiudere (vedi TERMS_EFFECTIVE_DATE in hubstra-be).
    effectiveFrom: '',
    required: true,
    // Non accettato finche' il backend non dice il contrario: se la lettura fallisce
    // la finestra deve comunque uscire, non sparire.
    accepted: false,
    message: ''
  }),
  actions: {
    init(func) {
      http.makeRequest('terms', 'GET', {}, (data) => {
        if (data.status == 'ok') {
          this.version = data.version;
          this.accepted = data.accepted;
          this.effectiveFrom = data.effective_from || '';
          this.required = data.required !== false;
        }
        if (func) func(data);
      });
    },
    accept(func) {
      this.message = '';
      const body = { terms: true, specific_clauses: true, version: this.version };
      http.makeRequest('terms', 'POST', { body }, (data) => {
        if (data.status == 'ok') this.accepted = true;
        else this.message = data.message || 'Errore nel salvataggio dell\'accettazione';
        if (func) func(data);
      });
    }
  }
});
