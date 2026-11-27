import http from '@/utils/http';
import { defineStore } from 'pinia';


// Accettazione dei Termini d'uso da parte dell'admin dell'attivita': e'
// dell'attivita', non dell'utente, e il backend la tiene per versione dei
// termini (vedi TERMS_VERSION in hubstra-be). Finche' non e' data, l'admin
// vede la finestra di accettazione.
export const useTermsAcceptanceStore = defineStore('termsAcceptance', {
  state: () => ({
    version: '',
    accepted: true,
    message: ''
  }),
  actions: {
    init(func) {
      http.makeRequest('terms', 'GET', {}, (data) => {
        if (data.status == 'ok') {
          this.version = data.version;
          this.accepted = data.accepted;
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
