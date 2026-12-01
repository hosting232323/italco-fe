<template>
  <div
    ref="root"
    class="landing"
  >
    <landing-header
      @open-menu="openDialog('menu')"
      @open-demo="openDialog('demo')"
    />
    <main class="privacy">
      <div class="container">
        <article class="privacy-text">
          <p class="kicker">
            Le regole del servizio, in chiaro.
          </p>
          <h1>Termini e condizioni d’uso</h1>
          <p class="privacy-sub">
            della piattaforma Hubstra e dell’app Hubstra Delivery
          </p>
          <p class="privacy-date">
            Data di ultima modifica: 01/12/2026
          </p>
          <p>I presenti Termini regolano l’uso dei servizi Hubstra: il sito e il modulo di richiesta demo, la piattaforma web di gestione ordini, consegne e RAEE, il tracciamento pubblico dell’ordine e l’app mobile <strong>Hubstra Delivery</strong> per iOS e Android. Per usare i servizi il Cliente li accetta, insieme alle clausole indicate al punto 21, con le modalità descritte in quel punto. Se utilizzi la piattaforma per conto di un’azienda, dichiari di avere il potere di vincolarla.</p>
          <h2>1. Chi fornisce il servizio</h2>
          <p>Il servizio è fornito da Giovanni Colasanto, con sede legale in Via Andrea Doria 15, Molfetta BA 70056, P. IVA IT09007480727, contattabile all’indirizzo email giovanni.colasanto@pec.it (di seguito “Hubstra” o “il Fornitore”). Il trattamento dei dati personali è descritto nell’<a href="/privacy">informativa sulla privacy</a>, che fa parte integrante dei presenti Termini.</p>
          <h2>2. A chi è rivolto</h2>
          <p>Hubstra è un servizio professionale rivolto ad aziende e operatori della vendita e della consegna (di seguito “Cliente”). Il Cliente utilizza la piattaforma tramite i propri utenti, che possono avere ruolo di amministratore, cliente, delivery o operatore. Il destinatario di una consegna non è un utente della piattaforma: può soltanto consultare lo stato del proprio ordine tramite il link di tracciamento ricevuto via SMS.</p>
          <h2>3. Accesso e account</h2>
          <ul>
            <li>Le credenziali (email e password) sono create dall’amministratore dell’attività: non è possibile registrarsi autonomamente, né sulla piattaforma né nell’app.</li>
            <li>Le credenziali sono personali. Non vanno condivise né cedute e vanno custodite con cura; ogni attività svolta con un account è attribuita al suo titolare.</li>
            <li>Se sospetti un uso non autorizzato del tuo account devi avvisare subito l’amministratore dell’attività o il Fornitore.</li>
            <li>L’amministratore del Cliente è responsabile della creazione, della disattivazione e dei ruoli dei propri utenti, anche quando un collaboratore lascia l’azienda.</li>
          </ul>
          <h2>4. Cosa offre il servizio</h2>
          <p>Hubstra permette al Cliente di:</p>
          <ul>
            <li>registrare e seguire gli ordini di merci e articoli di ogni genere, con data e fascia di consegna;</li>
            <li>pianificare le consegne, organizzare i borderò, i mezzi e le zone di copertura e assegnarli agli utenti delivery;</li>
            <li>gestire i ritiri e i servizi collegati, compreso il modulo RAEE, dove attivato;</li>
            <li>far documentare la consegna dai corrieri con foto, firma del destinatario e note;</li>
            <li>informare il destinatario sull’avanzamento tramite link di tracciamento, email e SMS.</li>
          </ul>
          <p>Le funzioni sono offerte in pacchetti: la piattaforma di base e i moduli aggiuntivi, come il modulo RAEE e la pianificazione automatica degli ordini. Ciascun Cliente ha attivi solo i pacchetti concordati con il Fornitore (vedi punto 10); un modulo non attivato non è disponibile e non è incluso nel canone. La pianificazione automatica è uno strumento di supporto: i suoi suggerimenti vanno verificati dal Cliente e non garantiscono il risultato migliore. Il Fornitore può migliorare, modificare o sospendere singole funzioni, dandone avviso quando la modifica incide in modo rilevante sull’uso del servizio.</p>
          <h2>5. Uso consentito</h2>
          <p>Gli utenti si impegnano a usare il servizio in modo lecito e corretto. In particolare è vietato:</p>
          <ul>
            <li>accedere ad account, dati o aree della piattaforma per cui non si ha autorizzazione, o tentare di aggirare le misure di sicurezza e i limiti di ruolo;</li>
            <li>inserire dati falsi, di terzi senza titolo, o contenuti illeciti, offensivi o lesivi di diritti altrui;</li>
            <li>inserire nelle note o nei messaggi liberi dati relativi alla salute o altre informazioni particolarmente delicate, che non servono alla consegna;</li>
            <li>caricare file che contengano virus o codice dannoso, o sovraccaricare volutamente il servizio;</li>
            <li>copiare, decompilare, rivendere o sfruttare il servizio o parti di esso fuori da quanto previsto dall’accordo con il Cliente, né estrarne dati in modo automatizzato con strumenti non autorizzati;</li>
            <li>usare i dati di posizione, le foto o i dati dei destinatari per finalità diverse dalla gestione della consegna.</li>
          </ul>
          <p>Il Fornitore può sospendere o limitare un account in caso di violazione di questi Termini, di rischi per la sicurezza o di richiesta dell’autorità, avvisando quando possibile l’amministratore del Cliente.</p>
          <h2>6. Responsabilità del Cliente</h2>
          <ul>
            <li>Il Cliente è responsabile dell’esattezza e della liceità dei dati che inserisce (ordini, indirizzi, recapiti dei destinatari, prezzi, note) e di avere un titolo valido per trattarli.</li>
            <li>Il Cliente decide quali utenti abilitare e con quali ruoli, e risponde dell’uso che ne fanno.</li>
            <li>Il Cliente che attiva la rilevazione della posizione dei propri corrieri è responsabile degli adempimenti verso i lavoratori, tra cui l’accordo sindacale o l’autorizzazione dell’Ispettorato del Lavoro, ove previsti dall’art. 4 della L. 300/1970, e di informarli come richiesto dalla legge.</li>
            <li>Il Cliente è responsabile del rispetto della normativa applicabile alla propria attività, compresa quella sui rifiuti di apparecchiature elettriche ed elettroniche (RAEE) quando usa il relativo modulo. Hubstra è uno strumento di gestione e non sostituisce gli adempimenti documentali e autorizzativi del Cliente.</li>
            <li>Il Cliente rimane responsabile dell’erogazione del servizio di consegna ai propri clienti finali: Hubstra non effettua consegne, non trasporta merci e non è parte del rapporto tra il Cliente e il destinatario.</li>
          </ul>
          <h2>7. App mobile Hubstra Delivery</h2>
          <p>L’app è destinata agli utenti delivery abilitati dall’amministratore del Cliente ed è distribuita tramite gli store ufficiali o i canali di test indicati dal Cliente. Per funzionare chiede i permessi di posizione, fotocamera e galleria; senza di essi le funzioni che ne dipendono non sono disponibili, come spiegato nell’informativa sulla privacy. Il corriere si impegna a:</p>
          <ul>
            <li>attivare la rilevazione della posizione solo per il borderò che sta effettivamente consegnando e a completarlo a fine giro;</li>
            <li>mantenere l’app aggiornata: quando una versione non è più supportata può essere richiesto l’aggiornamento per continuare a usarla;</li>
            <li>non scattare foto di persone o luoghi non necessari alla documentazione della consegna o del ritiro.</li>
          </ul>
          <p>Le consegne compilate offline restano salvate sul dispositivo e sono inviate appena possibile: finché non risultano inviate, non sono visibili sulla piattaforma.</p>
          <h2>8. Tracciamento dell’ordine</h2>
          <p>Il link di tracciamento inviato ai destinatari è personale, valido 90 giorni dall’emissione, e mostra lo stato dell’ordine e, durante la consegna, la posizione più recente del corriere. Non va condiviso pubblicamente. Le indicazioni di orario e di posizione hanno natura informativa: possono variare per traffico, condizioni di consegna o altri eventi non prevedibili e non costituiscono un impegno a consegnare in un orario preciso.</p>
          <h2>9. Contenuti e proprietà intellettuale</h2>
          <p>Il software, il marchio Hubstra, i testi, la grafica e le banche dati del servizio sono del Fornitore o dei suoi licenzianti e sono protetti dalla legge. L’uso del servizio non trasferisce alcun diritto, ma solo una licenza personale, non esclusiva e non cedibile, per la durata dell’accordo e per le finalità qui descritte.</p>
          <p>I dati e i contenuti inseriti dal Cliente (ordini, foto, firme, documenti, note) restano del Cliente. Il Cliente concede al Fornitore il diritto di conservarli ed elaborarli nei limiti necessari a erogare il servizio, a garantirne la sicurezza e le copie di sicurezza, e ad adempiere agli obblighi di legge.</p>
          <h2>10. Pacchetti, canone e pagamento</h2>
          <p>La richiesta di demo è gratuita e non obbliga ad alcun acquisto.</p>
          <ul>
            <li><strong>Pacchetti e canone.</strong> I pacchetti da attivare sono concordati tra il Fornitore e il Cliente. In base ai pacchetti scelti è stabilito un canone mensile per ciascuna attività, in euro. Se i pacchetti cambiano, il canone è ridefinito d’accordo con il Cliente.</li>
            <li><strong>Addebito automatico.</strong> Il canone è addebitato ogni mese in modo automatico, con l’abbonamento che l’amministratore dell’attività sottoscrive dalla pagina di configurazione della piattaforma. Il pagamento avviene sulla pagina sicura del fornitore di pagamenti Stripe: il Fornitore non vede né conserva i dati della carta o del conto.</li>
            <li><strong>Variazioni del canone.</strong> Un nuovo importo concordato si applica dal rinnovo successivo, senza addebiti o crediti immediati.</li>
            <li><strong>Pagamento non riuscito.</strong> Se un addebito non va a buon fine, il Cliente deve aggiornare il metodo di pagamento dalla pagina di gestione dell’abbonamento. Finché il pagamento non è regolarizzato, il Fornitore può sospendere l’accesso dell’attività alla piattaforma; l’accesso è ripristinato appena il pagamento è confermato.</li>
            <li><strong>Limiti d’uso e SMS.</strong> Il canone comprende un numero di SMS per attività indicato nell’accordo; gli SMS oltre quel numero sono addebitati a consumo, al prezzo concordato. Il Fornitore può limitare l’invio quando rileva un uso anomalo o abusivo e può fissare limiti ragionevoli di spazio per foto e documenti, dandone avviso al Cliente.</li>
            <li><strong>Accordi scritti.</strong> I pacchetti attivati e il canone sono indicati nell’accordo concluso con il Cliente. In mancanza di diverso accordo, il rapporto è regolato da questi Termini.</li>
          </ul>
          <h2>11. Disponibilità del servizio e copie di sicurezza</h2>
          <p>Il Fornitore si impegna a erogare il servizio con la diligenza richiesta e ad adottare misure di sicurezza adeguate, tra cui comunicazioni cifrate, controllo degli accessi per ruolo e per azienda e copie di sicurezza periodiche, come descritto nell’informativa sulla privacy. Il servizio è però fornito “così com’è”: non si garantisce che sia privo di interruzioni o errori. Possono verificarsi sospensioni per manutenzione, aggiornamenti o cause esterne (per esempio guasti di rete o di fornitori terzi come hosting, posta elettronica, SMS e mappe). Quando possibile, le manutenzioni programmate sono comunicate in anticipo.</p>
          <h2>12. Limitazione di responsabilità</h2>
          <p>Nei limiti consentiti dalla legge, il Fornitore non risponde dei danni indiretti, del mancato guadagno, della perdita di opportunità commerciali o dei danni derivanti da dati inesatti inseriti dagli utenti, da uso non conforme ai presenti Termini, da ritardi o mancate consegne imputabili ai corrieri o al Cliente, o da malfunzionamenti di servizi di terzi. Quando una responsabilità sia accertata, il risarcimento è limitato, salvo dolo o colpa grave, a quanto pagato dal Cliente per il servizio nei dodici mesi precedenti l’evento. Nulla in questi Termini esclude o limita la responsabilità che per legge non può essere esclusa o limitata.</p>
          <h2>13. Durata, recesso e cessazione</h2>
          <p>L’abbonamento si rinnova ogni mese fino a disdetta. Il Cliente può disdirlo in qualsiasi momento dalla pagina di gestione dell’abbonamento: la disdetta ha effetto alla fine del periodo già pagato, fino ad allora il servizio resta attivo, e non dà diritto al rimborso del periodo in corso, salvo diverso accordo o obblighi di legge. Il Cliente può inoltre chiedere la disattivazione dei propri account, salvo quanto diversamente previsto dall’accordo concluso. Alla cessazione del rapporto i dati del Cliente sono cancellati o restituiti secondo i tempi indicati nell’informativa sulla privacy, e le copie di sicurezza sono eliminate entro i termini lì indicati. Restano in vigore, anche dopo la cessazione, le clausole che per loro natura devono sopravvivere, tra cui quelle su proprietà intellettuale, responsabilità e legge applicabile.</p>
          <h2>14. Riservatezza</h2>
          <p>Ciascuna parte tiene riservate le informazioni non pubbliche dell’altra di cui viene a conoscenza usando il servizio (dati commerciali, condizioni economiche, dati degli ordini, aspetti tecnici e di sicurezza) e le usa solo per eseguire il rapporto. L’obbligo vale per tutta la durata del rapporto e per i due anni successivi, e non si applica alle informazioni già pubbliche o che la legge o un’autorità impongono di comunicare. Il trattamento dei dati personali resta regolato dall’Allegato A.</p>
          <h2>15. Forza maggiore</h2>
          <p>Nessuna parte risponde di ritardi o inadempimenti dovuti a cause fuori dal proprio ragionevole controllo, come guasti di rete o dell’energia elettrica, interruzioni dei fornitori di hosting, comunicazioni o SMS, attacchi informatici nonostante misure adeguate, eventi naturali, provvedimenti delle autorità. Se l’impedimento dura più di 30 giorni, ciascuna parte può recedere dal rapporto con comunicazione scritta, senza penali.</p>
          <h2>16. Cessione del contratto</h2>
          <p>Il Cliente non può cedere il contratto né i diritti e gli obblighi che ne derivano senza il consenso scritto del Fornitore. Il Fornitore può cedere il contratto a un’impresa che prosegue il servizio, dandone comunicazione al Cliente, che in tal caso può recedere.</p>
          <h2>17. Assistenza</h2>
          <p>Per problemi di accesso, malfunzionamenti o dubbi sull’uso puoi scrivere dalla pagina <a href="/assistenza">Assistenza</a>. Indica il tuo ruolo, che cosa stavi facendo e, se possibile, uno screenshot.</p>
          <h2>18. Modifiche ai Termini</h2>
          <p>Il Fornitore può aggiornare questi Termini, per esempio per nuove funzioni o per modifiche di legge. La versione in vigore è sempre quella pubblicata all’indirizzo /termini, con la data di ultima modifica. Le correzioni e i chiarimenti che non incidono sui diritti del Cliente hanno effetto dalla pubblicazione. Le modifiche rilevanti sono comunicate al Cliente con almeno 30 giorni di preavviso e devono essere accettate di nuovo dall’amministratore con la stessa finestra di accettazione mostrata all’accesso; fino ad allora continua ad applicarsi la versione già accettata. Se non le accetta, il Cliente può recedere dal contratto con effetto dall’entrata in vigore delle modifiche, senza penali.</p>
          <h2>19. Legge applicabile e foro competente</h2>
          <p>I presenti Termini sono regolati dalla legge italiana. Per qualsiasi controversia tra il Fornitore e un Cliente che agisce per scopi professionali è competente in via esclusiva il Foro di Trani. Se l’utente è un consumatore, restano ferme le tutele inderogabili previste dalla legge, compreso il foro del luogo di residenza o domicilio.</p>
          <h2>20. Contatti</h2>
          <p>Per domande sui presenti Termini scrivi al Fornitore all’indirizzo indicato al punto 1.</p>
          <h2 id="approvazione-clausole">
            21. Approvazione specifica delle clausole
          </h2>
          <p>Ai sensi degli artt. 1341 e 1342 del Codice civile il Cliente dichiara di aver letto con attenzione e di approvare specificamente, con un’apposita accettazione separata da quella dei presenti Termini, le clausole seguenti:</p>
          <ul>
            <li>punto 4, ultimo periodo (modifica e sospensione di singole funzioni);</li>
            <li>punto 5, ultimo periodo, e punto 10, «Pagamento non riuscito» (sospensione dell’account e dell’accesso);</li>
            <li>punto 10, «Variazioni del canone» e «Limiti d’uso e SMS» (modifica del canone e limiti all’uso);</li>
            <li>punto 11 (servizio «così com’è» e interruzioni) e punto 12 (limitazione di responsabilità);</li>
            <li>punto 13 (rinnovo mensile, disdetta e assenza di rimborso);</li>
            <li>punto 16 (cessione del contratto);</li>
            <li>punto 18 (modifiche ai Termini);</li>
            <li>punto 19, solo il foro competente di Trani.</li>
          </ul>
          <p>L’accettazione dei Termini e l’approvazione specifica di queste clausole sono registrate dalla piattaforma, con data, utente, indirizzo IP e versione dei Termini, alla creazione dell’attività o al primo accesso dell’amministratore.</p>
          <h2>Allegato A – Trattamento dei dati personali (art. 28 GDPR)</h2>
          <p>Questo allegato è la nomina del Fornitore a Responsabile del trattamento da parte del Cliente e fa parte del contratto.</p>
          <h3>A1. Ruoli, oggetto e durata</h3>
          <p>Il Cliente è Titolare del trattamento dei dati che inserisce o raccoglie con la piattaforma; il Fornitore li tratta per suo conto, per fornire il servizio e per la durata del contratto.</p>
          <h3>A2. Dati e interessati</h3>
          <ul>
            <li><strong>Interessati:</strong> utenti e corrieri del Cliente, destinatari delle consegne.</li>
            <li><strong>Dati:</strong> email e identificativo degli utenti; nome, indirizzo e telefono dei destinatari; dati e note degli ordini; fotografie e firma di consegna; posizione dei corrieri durante la consegna; dati tecnici di accesso.</li>
          </ul>
          <h3>A3. Obblighi del Fornitore</h3>
          <ul>
            <li>Tratta i dati solo su istruzione documentata del Cliente, che sono questi Termini e le funzioni della piattaforma, e informa il Cliente se ritiene che un’istruzione violi la legge.</li>
            <li>Garantisce che le persone autorizzate al trattamento siano vincolate alla riservatezza.</li>
            <li>Adotta misure di sicurezza adeguate (art. 32): comunicazioni cifrate (HTTPS), password conservate in forma cifrata, accesso ai dati limitato per ruolo e per azienda, sessioni con scadenza, registri tecnici degli accessi e copie di sicurezza periodiche su un server separato situato in Italia.</li>
            <li>Assiste il Cliente nel rispondere alle richieste degli interessati e negli obblighi degli artt. 32-36 GDPR.</li>
          </ul>
          <h3>A4. Verifiche e ispezioni</h3>
          <p>Il Fornitore mette a disposizione del Cliente le informazioni necessarie a dimostrare il rispetto di questo allegato e consente verifiche e ispezioni (audit), anche tramite un revisore incaricato dal Cliente e vincolato alla riservatezza. Il Cliente le richiede con almeno 15 giorni di preavviso, non più di una volta l’anno salvo violazioni accertate, in orari lavorativi e in modo da non ostacolare il servizio; i costi sono a carico del Cliente.</p>
          <h3>A5. Fornitori (sub-responsabili)</h3>
          <p>Il Cliente autorizza in via generale il Fornitore a usare i fornitori elencati nell’<a href="/privacy">informativa sulla privacy</a>, con i compiti seguenti:</p>
          <ul>
            <li>Cloudflare (distribuzione delle pagine web e passaggio del traffico, API compresa)</li>
            <li>Resend (invio delle email del servizio)</li>
            <li>Vonage (invio degli SMS ai destinatari delle consegne)</li>
            <li>Telegram (avvisi tecnici interni su errori e controlli del servizio)</li>
            <li>Stripe (pagamento del canone: tratta i dati di pagamento dell’amministratore dell’attività, non i dati degli ordini)</li>
            <li>Google (mappe, suggerimento degli indirizzi e caratteri tipografici)</li>
            <li>OpenStreetMap (mappe)</li>
          </ul>
          <p>Il Fornitore impone a ciascun fornitore obblighi di protezione dei dati adeguati e risponde verso il Cliente del loro operato. Comunica al Cliente ogni aggiunta o sostituzione di fornitori con almeno 15 giorni di preavviso; entro questo termine il Cliente può opporsi per motivi legittimi legati alla protezione dei dati e, se non si trova una soluzione, recedere dal contratto.</p>
          <h3>A6. Trasferimenti fuori dall’Unione Europea</h3>
          <p>I dati sono trasferiti fuori dall’UE solo se necessario per erogare il servizio secondo le istruzioni del Cliente, e solo verso fornitori che offrono garanzie adeguate (Data Privacy Framework o clausole contrattuali standard), indicate per ciascun fornitore nell’informativa sulla privacy.</p>
          <h3>A7. Violazione dei dati</h3>
          <p>Il Fornitore informa il Cliente senza ingiustificato ritardo e comunque entro 48 ore da quando viene a conoscenza di una violazione dei dati personali, con le informazioni disponibili per la notifica all’autorità di controllo.</p>
          <h3>A8. Fine del contratto</h3>
          <p>Alla cessazione del contratto il Fornitore, a scelta del Cliente, restituisce o cancella i dati entro 30 giorni dalla richiesta o dalla cessazione. I dati restano nelle copie di sicurezza per ulteriori 20 giorni al massimo e sono poi eliminati con la loro rotazione. I periodi di conservazione durante il contratto sono quelli indicati nell’informativa sulla privacy.</p>
          <h3>A9. Obblighi del Cliente come Titolare</h3>
          <p>Il Cliente è responsabile della base giuridica del trattamento, dell’informativa ai propri collaboratori e ai destinatari delle consegne, della correttezza dei dati inseriti e degli adempimenti sulla posizione dei corrieri indicati al punto 6.</p>
        </article>
      </div>
    </main>
    <landing-footer @open-policy="openDialog('cookie')" />
    <landing-menu-dialog
      v-model="dialogs.menu"
      @open-demo="openDialog('demo')"
    />
    <landing-demo-dialog v-model="dialogs.demo" />
    <landing-cookie-dialog v-model="dialogs.cookie" />
  </div>
</template>

<script setup>
import '@/styles/landing.css';
import { computed, onBeforeUnmount, onMounted, reactive, watch } from 'vue';
import LandingCookieDialog from '@/components/landing/LandingCookieDialog.vue';
import LandingDemoDialog from '@/components/landing/LandingDemoDialog.vue';
import LandingFooter from '@/components/landing/LandingFooter.vue';
import LandingHeader from '@/components/landing/LandingHeader.vue';
import LandingMenuDialog from '@/components/landing/LandingMenuDialog.vue';

const previousTitle = document.title;

const dialogs = reactive({ menu: false, demo: false, cookie: false });
const anyDialogOpen = computed(() => Object.values(dialogs).some(Boolean));

// Menu e demo si escludono a vicenda; l'informativa cookie si apre sopra a quello che c'è.
const openDialog = (name) => {
  if (name !== 'cookie')
    dialogs.menu = dialogs.demo = false;
  dialogs[name] = true;
};

watch(anyDialogOpen, (open) => document.body.classList.toggle('landing-lock', open));

onMounted(() => {
  document.title = 'Termini e condizioni d’uso — HUBSTRA';
  document.documentElement.classList.add('landing-page');
});

onBeforeUnmount(() => {
  document.title = previousTitle;
  document.documentElement.classList.remove('landing-page');
  document.body.classList.remove('landing-lock');
});
</script>

<style scoped>
.privacy {
  padding: 150px 0 110px;
}
.privacy-text {
  max-width: 820px;
  margin-inline: auto;
}
.privacy-text h1 {
  font-size: clamp(40px,4.7vw,65px);
  line-height: 1.08;
  letter-spacing: -3px;
  font-weight: 600;
  margin: 0 0 22px;
}
.privacy-sub {
  font-size: 18px;
  line-height: 1.6;
  color: var(--muted);
  margin: 0 0 8px;
}
.privacy-date {
  font-size: 14px;
  color: var(--muted);
  margin: 0 0 12px;
}
.privacy-text h2 {
  font-size: 26px;
  font-weight: 500;
  letter-spacing: -1px;
  line-height: 1.25;
  margin: 56px 0 14px;
  padding-top: 28px;
  border-top: 1px solid var(--line);
}
.privacy-text p,
.privacy-text li {
  font-size: 16px;
  line-height: 1.75;
  color: #625b70;
}
.privacy-text p {
  margin: 0 0 14px;
}
.privacy-text strong {
  color: var(--ink);
  font-weight: 600;
}
.privacy-text ul {
  margin: 0 0 14px;
  padding-left: 22px;
}
.privacy-text li {
  margin-bottom: 8px;
}
.privacy-text a {
  color: var(--blue);
  text-decoration: underline;
}
@media (max-width: 650px) {
  .privacy {
    padding: 120px 0 80px;
  }
  .privacy-text h1 {
    font-size: 39px;
    letter-spacing: -2px;
  }
  .privacy-sub {
    font-size: 16px;
  }
  .privacy-text h2 {
    font-size: 22px;
    margin-top: 44px;
  }
  .privacy-text p,
  .privacy-text li {
    font-size: 15px;
  }
}
</style>
