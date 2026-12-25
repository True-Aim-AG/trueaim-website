import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PageHero, SECTION } from "@/components/content";

const PUBLISH_DATE = "2026-05-21";
const LAST_UPDATED = "2026-12-25";

type TocItem = { id: string; label: string };

const TOC: TocItem[] = [
  { id: "roles", label: "1. Ruoli" },
  { id: "categories", label: "2. Categorie di dati personali che trattiamo" },
  { id: "lawful-bases", label: "3. Basi giuridiche del trattamento" },
  { id: "use", label: "4. Come utilizziamo i dati personali" },
  { id: "sub-processors", label: "5. Sub-responsabili e comunicazioni" },
  { id: "transfers", label: "6. Trasferimenti internazionali" },
  { id: "security", label: "7. Sicurezza" },
  { id: "retention", label: "8. Conservazione" },
  { id: "business-contacts", label: "9. Persone che potremmo contattare per motivi professionali" },
  { id: "rights", label: "10. I vostri diritti" },
  { id: "automated", label: "11. Processi decisionali automatizzati" },
  { id: "changes", label: "12. Modifiche a questa informativa" },
  { id: "contact", label: "13. Contatti" },
];

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <div className="min-h-screen">
      <PageHero compact title="Informativa sulla privacy" texture={{ name: "circ", position: "72% 18%" }}>
        <p className="mt-6 text-sm text-muted">
          <strong className="text-strong">Data di entrata in vigore:</strong> {PUBLISH_DATE} &nbsp;|&nbsp; <strong className="text-strong">Ultimo aggiornamento:</strong> {LAST_UPDATED}
        </p>
        <p className="mt-2 text-sm text-muted">
          Versioni precedenti:{" "}
          <Link href="/privacy-legacy" className="text-link hover:underline">
            v1 (feb 2026)
          </Link>
        </p>
      </PageHero>
      <section className={`${SECTION} pt-0`}>
        <div className="mx-auto max-w-[1232px] [&>*]:max-w-3xl [&>div>section:first-child>h2]:mt-0">

          <div className="mb-8">
            <h2 className="font-display text-lg font-semibold text-strong mb-4">Indice</h2>
            <ol className="space-y-1 list-none pl-0">
              {TOC.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-sm text-link hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <p className="text-body leading-[1.6]">
              True Aim AG («True Aim», «noi») fornisce una piattaforma multi-tenant per la gestione dei sinistri (il «Servizio»). La presente informativa sulla privacy descrive come raccogliamo, utilizziamo, comunichiamo e proteggiamo i dati personali quando i nostri clienti (i «Tenant») e i loro utenti finali (collettivamente, «voi») interagiscono con il nostro Servizio o con questo sito web.
            </p>

            <section id="roles" className="scroll-mt-24">
              <h2 className="font-display text-[28px] font-bold text-strong mt-14 mb-4">1. Ruoli</h2>
              <p className="text-body leading-[1.6]">
                Per i dati personali trasmessi da un Tenant sui propri utenti finali nell’ambito del Servizio, il Tenant è il titolare del trattamento e True Aim agisce come responsabile del trattamento in base a un accordo sul trattamento dei dati. Per i dati personali che raccogliamo direttamente, comprese le informazioni sugli account degli amministratori dei Tenant e i dati dei visitatori del sito di marketing, True Aim agisce come titolare del trattamento.
              </p>
            </section>

            <section id="categories" className="scroll-mt-24">
              <h2 className="font-display text-[28px] font-bold text-strong mt-14 mb-4">2. Categorie di dati personali che trattiamo</h2>
              <ul className="list-disc pl-6 marker:text-accent text-body leading-[1.6] space-y-2">
                <li><strong className="text-strong">Dati dell’account:</strong> nome, e-mail, organizzazione, ruolo, metadati di autenticazione.</li>
                <li><strong className="text-strong">Dati sui sinistri trasmessi dai Tenant:</strong> descrizioni dei sinistri, identificativi dei richiedenti, date del danno, numeri di polizza, documenti caricati.</li>
                <li><strong className="text-strong">Dati derivati:</strong> dati strutturati estratti dai documenti caricati dai nostri componenti di analisi documentale e di modelli linguistici.</li>
                <li><strong className="text-strong">Dati di utilizzo e telemetria:</strong> log applicativi, voci dell’audit trail, metadati delle richieste, metriche operative.</li>
                <li><strong className="text-strong">Dati del sito web:</strong> indirizzo IP, metadati del browser e pagine visitate, raccolti tramite i normali log del server. Solo dopo che avete accettato i cookie analitici, anche Google Tag Manager e Google Analytics 4 raccolgono questi dati. Solo dopo che avete accettato il tracciamento HubSpot, il tracker HubSpot riconosce il vostro browser nelle visite successive e collega le vostre visite a una richiesta di demo che inviate. La nostra <Link href="/cookies" className="text-link hover:underline">cookie policy</Link> elenca ogni cookie e la sua durata.</li>
                <li><strong className="text-strong">Dati del modulo di contatto:</strong> i dati che inserite nel modulo, insieme ai campi di attribuzione che il sito registra con il vostro invio: la prima pagina su cui siete arrivati, il sito di provenienza e i parametri di campagna (UTM), e la vostra risposta a &laquo;Come avete saputo di noi?&raquo; se la date. Questi dati sono inviati a HubSpot, il nostro CRM, e una copia è scritta in un foglio di calcolo nel nostro Google Workspace, che avvisa il nostro team via e-mail (vedi sezione 5). Nome, cognome, e-mail aziendale, azienda, ruolo, paese e area di interesse sono obbligatori: ci servono per sapere chi ci scrive, per quale azienda e mercato, e quale prodotto mostrarvi. Senza questi dati non possiamo rispondere alla vostra richiesta. Come avete saputo di noi, il volume di sinistri e il vostro messaggio sono facoltativi.</li>
                <li><strong className="text-strong">Log delle richieste del modulo di contatto:</strong> registriamo ogni richiesta inviata al servizio del nostro modulo di contatto. Una voce contiene l’ora, la durata, l’URL richiesto e lo stato della risposta, il vostro indirizzo IP e la posizione approssimativa che ne deriva (città, regione e paese). Contiene anche lo user agent del vostro browser, che indica il browser e il sistema operativo, e il motivo se rifiutiamo la richiesta o se questa non riesce. Il log non contiene ciò che inserite nel modulo.</li>
              </ul>
            </section>

            <section id="lawful-bases" className="scroll-mt-24">
              <h2 className="font-display text-[28px] font-bold text-strong mt-14 mb-4">3. Basi giuridiche del trattamento (GDPR / LPD svizzera)</h2>
              <p className="text-body leading-[1.6]">
                Questa tabella collega ogni finalità ai dati utilizzati e alla sua base giuridica secondo il GDPR. Dove la LPD svizzera richiede un motivo giustificativo, ci basiamo sullo stesso motivo.
              </p>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse text-left text-sm leading-[1.5] text-body">
                  <thead>
                    <tr className="border-b border-line-strong"><th scope="col" className="py-3 pr-4 font-semibold text-strong">Finalità</th><th scope="col" className="py-3 pr-4 font-semibold text-strong">Dati</th><th scope="col" className="py-3 pr-4 font-semibold text-strong">Base giuridica</th><th scope="col" className="py-3 pr-4 font-semibold text-strong">Il nostro interesse legittimo</th></tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-line align-top"><th scope="row" className="py-3 pr-4 font-medium text-strong">Rispondere alla vostra richiesta di demo o di contatto</th><td className="py-3 pr-4">Dati del modulo di contatto</td><td className="py-3 pr-4">Misure precontrattuali adottate su vostra richiesta (art. 6, par. 1, lett. b)</td><td className="py-3 pr-4">Non necessario</td></tr>
                    <tr className="border-b border-line align-top"><th scope="row" className="py-3 pr-4 font-medium text-strong">Registrare come ci avete trovati</th><td className="py-3 pr-4">Campi di attribuzione: pagina di arrivo, sito di provenienza, parametri UTM, come avete saputo di noi</td><td className="py-3 pr-4">Interesse legittimo (art. 6, par. 1, lett. f)</td><td className="py-3 pr-4">Sapere quali canali portano richieste, per usare bene il nostro budget di marketing</td></tr>
                    <tr className="border-b border-line align-top"><th scope="row" className="py-3 pr-4 font-medium text-strong">Seguire la vostra richiesta come potenziale cliente aziendale</th><td className="py-3 pr-4">Dati del modulo di contatto nel nostro CRM</td><td className="py-3 pr-4">Interesse legittimo (art. 6, par. 1, lett. f)</td><td className="py-3 pr-4">Vendere il nostro Servizio agli assicuratori e al loro personale. Potete opporvi in qualsiasi momento.</td></tr>
                    <tr className="border-b border-line align-top"><th scope="row" className="py-3 pr-4 font-medium text-strong">Gestire e proteggere questo sito</th><td className="py-3 pr-4">Dati del sito dai log del server</td><td className="py-3 pr-4">Interesse legittimo (art. 6, par. 1, lett. f)</td><td className="py-3 pr-4">Mantenere il sito disponibile e sicuro</td></tr>
                    <tr className="border-b border-line align-top"><th scope="row" className="py-3 pr-4 font-medium text-strong">Rilevare e fermare gli abusi del modulo di contatto</th><td className="py-3 pr-4">Log delle richieste del modulo di contatto</td><td className="py-3 pr-4">Interesse legittimo (art. 6, par. 1, lett. f)</td><td className="py-3 pr-4">Proteggere il modulo di contatto e i nostri sistemi da richieste automatizzate e abusive</td></tr>
                    <tr className="border-b border-line align-top"><th scope="row" className="py-3 pr-4 font-medium text-strong">Statistiche del sito</th><td className="py-3 pr-4">Dati di Google Analytics 4</td><td className="py-3 pr-4">Il vostro consenso (art. 6, par. 1, lett. a)</td><td className="py-3 pr-4">Non necessario</td></tr>
                    <tr className="border-b border-line align-top"><th scope="row" className="py-3 pr-4 font-medium text-strong">Collegare le vostre visite alla vostra richiesta di demo</th><td className="py-3 pr-4">Dati del tracciamento HubSpot</td><td className="py-3 pr-4">Il vostro consenso (art. 6, par. 1, lett. a)</td><td className="py-3 pr-4">Non necessario</td></tr>
                    <tr className="border-b border-line align-top"><th scope="row" className="py-3 pr-4 font-medium text-strong">Conservare la vostra scelta sui cookie</th><td className="py-3 pr-4">La vostra scelta di consenso</td><td className="py-3 pr-4">Obbligo legale di dimostrare il consenso (art. 6, par. 1, lett. c, e art. 7, par. 1)</td><td className="py-3 pr-4">Non necessario</td></tr>
                    <tr className="border-b border-line align-top"><th scope="row" className="py-3 pr-4 font-medium text-strong">Fornire il Servizio ai Tenant</th><td className="py-3 pr-4">Dati sui sinistri e dati derivati</td><td className="py-3 pr-4">Trattiamo questi dati per il Tenant, secondo le sue istruzioni e l’accordo sul trattamento dei dati. Il Tenant stabilisce la base giuridica.</td><td className="py-3 pr-4">Non applicabile</td></tr>
                    <tr className="border-b border-line align-top"><th scope="row" className="py-3 pr-4 font-medium text-strong">Gestire gli account utente e gli accessi dei Tenant</th><td className="py-3 pr-4">Dati dell’account</td><td className="py-3 pr-4">Interesse legittimo (art. 6, par. 1, lett. f)</td><td className="py-3 pr-4">Fornire il Servizio che la vostra organizzazione ha ordinato</td></tr>
                    <tr className="border-b border-line align-top"><th scope="row" className="py-3 pr-4 font-medium text-strong">Rilevare e prevenire incidenti di sicurezza</th><td className="py-3 pr-4">Dati di utilizzo e telemetria, audit trail</td><td className="py-3 pr-4">Interesse legittimo (art. 6, par. 1, lett. f)</td><td className="py-3 pr-4">Proteggere il Servizio e i dati dei Tenant</td></tr>
                    <tr className="border-b border-line align-top"><th scope="row" className="py-3 pr-4 font-medium text-strong">Adempiere ai nostri obblighi legali, ad esempio contabili</th><td className="py-3 pr-4">I dati che la legge richiede</td><td className="py-3 pr-4">Obbligo legale (art. 6, par. 1, lett. c)</td><td className="py-3 pr-4">Non necessario</td></tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section id="use" className="scroll-mt-24">
              <h2 className="font-display text-[28px] font-bold text-strong mt-14 mb-4">4. Come utilizziamo i dati personali</h2>
              <p className="text-body leading-[1.6]">
                Per fornire e gestire il Servizio; autenticare gli utenti; rilevare, indagare e prevenire incidenti di sicurezza; adempiere agli obblighi di legge; e migliorare il Servizio in forma aggregata e non identificativa. Non vendiamo dati personali e non utilizziamo i dati dei Tenant per addestrare modelli di base.
              </p>
            </section>

            <section id="sub-processors" className="scroll-mt-24">
              <h2 className="font-display text-[28px] font-bold text-strong mt-14 mb-4">5. Sub-responsabili e comunicazioni</h2>
              <p className="text-body leading-[1.6]">
                Ospitiamo il Servizio su Microsoft Azure nella regione Switzerland North. L’elenco operativo dei nostri sub-responsabili attivi, con il servizio fornito da ciascuno, le categorie di dati personali interessate e il luogo del trattamento, è pubblicato come allegato 2 del nostro accordo sul trattamento dei dati per i clienti, disponibile su richiesta.
              </p>
              <p className="text-body leading-[1.6] mt-3">
                Gli strumenti usati internamente (controllo del codice sorgente, CI/CD, CRM) che non trattano dati di produzione dei Tenant non sono sub-responsabili verso i clienti e non vi sono elencati. Non comunichiamo dati personali ad altri terzi, salvo obbligo di legge o istruzione esplicita di un Tenant.
              </p>
              <p className="text-body leading-[1.6] mt-3">
                Questo sito web utilizza i seguenti servizi. Nessuno di essi riceve dati dei Tenant o dei sinistri tramite questo sito.
              </p>
              <ul className="list-disc pl-6 marker:text-accent text-body leading-[1.6] space-y-2 mt-3">
                <li><strong className="text-strong">Microsoft Azure</strong> (Microsoft Ireland Operations Limited): ospita questo sito e conserva il log delle richieste del modulo di contatto in Azure Application Insights, nella regione Switzerland North.</li>
                <li><strong className="text-strong">Google Tag Manager e Google Analytics 4</strong> (Google Ireland Limited): caricati solo dopo che avete accettato i cookie analitici; misurano le visualizzazioni di pagina e le interazioni; GA4 non registra né conserva gli indirizzi IP; nessun dato personale viene inserito nel data layer.</li>
                <li><strong className="text-strong">HubSpot</strong> (HubSpot Ireland Limited, ospitato nel data center europeo di HubSpot in Germania): riceve gli invii del modulo di contatto, compresi i campi di attribuzione indicati nella sezione 2. Solo dopo che avete accettato il tracciamento HubSpot, registra anche le vostre visite a questo sito e le collega al vostro invio. Il tracciamento HubSpot ha una propria scelta nel banner dei cookie, separata dagli analitici.</li>
                <li><strong className="text-strong">Google Workspace</strong> (Google Ireland Limited): un foglio di calcolo nel nostro Google Workspace riceve una copia di ogni invio del modulo di contatto e invia una notifica e-mail al nostro team.</li>
                <li><strong className="text-strong">Firon Marketing LLC</strong> (Stati Uniti): l’agenzia che lavora sulle prestazioni del nostro sito, con accesso a Google Tag Manager, Google Analytics e Google Search Console; non ha accesso ai dati dei clienti o dei Tenant.</li>
              </ul>
            </section>

            <section id="transfers" className="scroll-mt-24">
              <h2 className="font-display text-[28px] font-bold text-strong mt-14 mb-4">6. Trasferimenti internazionali</h2>
              <p className="text-body leading-[1.6]">
                I dati personali trattati nel Servizio sono conservati in Svizzera. I dati del modulo di contatto sono conservati nell’Unione europea, nel data center europeo di HubSpot e nel nostro Google Workspace. Il log delle richieste del modulo di contatto è conservato in Svizzera. Firon Marketing LLC, la nostra agenzia web, ha sede negli Stati Uniti e ha accesso a Google Tag Manager e Google Analytics. Quando Google, HubSpot o un fornitore del nostro elenco dei sub-responsabili trattano dati personali al di fuori di Svizzera, UE o SEE, compresi gli Stati Uniti, ci basiamo sull’EU-U.S. e sullo Swiss-U.S. Data Privacy Framework o sulle clausole contrattuali standard. Il nostro elenco dei sub-responsabili indica il luogo e la base del trasferimento per ciascun fornitore.
              </p>
            </section>

            <section id="security" className="scroll-mt-24">
              <h2 className="font-display text-[28px] font-bold text-strong mt-14 mb-4">7. Sicurezza</h2>
              <p className="text-body leading-[1.6]">
                Proteggiamo i dati personali con controlli amministrativi, tecnici e fisici, tra cui la cifratura in transito e a riposo, la segregazione della rete, l’accesso secondo il principio del minimo privilegio, l’autenticazione a più fattori e il monitoraggio continuo. Le nostre misure di sicurezza sono descritte più in dettaglio su{" "}
                <Link href="/security" className="text-link hover:underline">
                  trueaim.ai/security
                </Link>
                .
              </p>
            </section>

            <section id="retention" className="scroll-mt-24">
              <h2 className="font-display text-[28px] font-bold text-strong mt-14 mb-4">8. Conservazione</h2>
              <p className="text-body leading-[1.6]">
                Conserviamo i dati personali solo per il tempo necessario alle finalità della sezione 3, o per il tempo richiesto dalla legge. Valgono questi periodi:
              </p>
              <ul className="list-disc pl-6 marker:text-accent text-body leading-[1.6] space-y-2 mt-3">
                <li><strong className="text-strong">Dati del modulo di contatto e dati dei potenziali clienti:</strong> in HubSpot e nel nostro Google Workspace: conservati finché il rapporto commerciale è attivo, e cancellati quando non ci servono più.</li>
                <li><strong className="text-strong">Google Analytics 4:</strong> dati sugli eventi 2 mesi, dati utente 14 mesi.</li>
                <li><strong className="text-strong">Log delle richieste del modulo di contatto:</strong> 30 giorni, poi cancellazione automatica.</li>
                <li><strong className="text-strong">Log del server del sito:</strong> a parte il log delle richieste del modulo di contatto, non conserviamo log del server propri. Microsoft Azure, il nostro hosting, tratta i dati di accesso per servire il sito e li conserva secondo le proprie regole.</li>
                <li><strong className="text-strong">Cookie e la vostra scelta di consenso:</strong> come indicato nella nostra <Link href="/cookies" className="text-link hover:underline">cookie policy</Link>.</li>
                <li><strong className="text-strong">Dati dei Tenant nel Servizio:</strong> cancellati o restituiti entro 90 giorni dalla fine del contratto del Tenant. Documenti dei sinistri: 7 anni dalla chiusura del sinistro, o alla fine del contratto se precedente. Dati personali nell’audit trail: cancellati o anonimizzati al più tardi alla fine del contratto. La registrazione del processo senza dati personali: 7 anni, come previsto dal contratto con il cliente.</li>
                <li><strong className="text-strong">Dati dell’account:</strong> inviti utente 30 giorni dopo l’accettazione o la scadenza; dati di utenti e appartenenze 90 giorni dopo la cancellazione.</li>
                <li><strong className="text-strong">Log di sicurezza del Servizio:</strong> 365 giorni. Voci che identificano utenti di un Tenant: 365 giorni, o fino alla fine del contratto se precedente.</li>
                <li><strong className="text-strong">Documenti contabili:</strong> 10 anni, come richiede il diritto svizzero (art. 958f CO).</li>
              </ul>
              <p className="text-body leading-[1.6] mt-3">
                L’accordo sul trattamento dei dati con ogni Tenant stabilisce i periodi vincolanti per i dati dei Tenant.
              </p>
            </section>

            <section id="business-contacts" className="scroll-mt-24">
              <h2 className="font-display text-[28px] font-bold text-strong mt-14 mb-4">9. Persone che potremmo contattare per motivi professionali</h2>
              <ul className="list-disc pl-6 marker:text-accent text-body leading-[1.6] space-y-2">
                <li><strong className="text-strong">Titolare del trattamento:</strong> True Aim AG, c/o Yarowa AG, Metallstrasse 9, 6300 Zug, Svizzera, è titolare del trattamento di questi dati. Contatto: <a href="mailto:privacy@trueaim.ai" className="text-link hover:underline">privacy@trueaim.ai</a>.</li>
                <li><strong className="text-strong">Dati:</strong> trattiamo nome, datore di lavoro, funzione e percorso professionale di persone che lavorano presso assicuratori e altre società del settore assicurativo in Europa.</li>
                <li><strong className="text-strong">Fonte:</strong> riceviamo questi dati dalle reti professionali dei nostri fondatori, del nostro personale e dei nostri consulenti.</li>
                <li><strong className="text-strong">Finalità:</strong> li utilizziamo per sapere chi conosciamo presso un assicuratore e per pianificare un contatto professionale. Non li vendiamo.</li>
                <li><strong className="text-strong">Base giuridica:</strong> il nostro interesse legittimo a trovare i giusti contatti professionali.</li>
                <li><strong className="text-strong">Destinatari:</strong> hanno accesso a questi dati il nostro personale commerciale e i consulenti da noi designati nominativamente. HubSpot (hosting nell’UE, con accesso dagli Stati Uniti nell’ambito dello Swiss-U.S. Data Privacy Framework) e il nostro fornitore di hosting in Svizzera li trattano per nostro conto.</li>
                <li><strong className="text-strong">Conservazione:</strong> cancelliamo i vostri dati se non li utilizziamo per 12 mesi.</li>
              </ul>
              <p className="text-body leading-[1.6] mt-3">
                Potete opporvi in qualsiasi momento. Scrivete a <a href="mailto:privacy@trueaim.ai" className="text-link hover:underline">privacy@trueaim.ai</a>: cancelleremo i vostri dati e non vi contatteremo più. Potete anche chiedere quali dati abbiamo su di voi.
              </p>
            </section>

            <section id="rights" className="scroll-mt-24">
              <h2 className="font-display text-[28px] font-bold text-strong mt-14 mb-4">10. I vostri diritti</h2>
              <p className="text-body leading-[1.6]">
                Nei limiti della legge applicabile (compresi GDPR e LPD svizzera), avete il diritto di accesso, rettifica, cancellazione, limitazione, portabilità e opposizione. Se siete utenti finali di un Tenant, rivolgetevi prima al Tenant; aiuteremo il Tenant a soddisfare la vostra richiesta. Per contattarci direttamente, scrivete a{" "}
                <a href="mailto:privacy@trueaim.ai" className="text-link hover:underline">privacy@trueaim.ai</a>. Avete inoltre il diritto di presentare reclamo a un’autorità di controllo. In Svizzera, l’Incaricato federale della protezione dei dati e della trasparenza (IFPDT); nell’UE, la vostra autorità locale per la protezione dei dati.
              </p>
              <p className="text-body leading-[1.6] mt-3">
                Potete opporvi in qualsiasi momento al trattamento basato sul nostro interesse legittimo. Quando ci basiamo sul vostro consenso (cookie analitici e tracciamento HubSpot), potete revocarlo in qualsiasi momento, con la stessa facilità con cui lo avete dato: aprite &laquo;Preferenze cookie&raquo; nel piè di pagina di ogni pagina. La revoca non pregiudica il trattamento effettuato prima di essa.
              </p>
            </section>

            <section id="automated" className="scroll-mt-24">
              <h2 className="font-display text-[28px] font-bold text-strong mt-14 mb-4">11. Processi decisionali automatizzati</h2>
              <p className="text-body leading-[1.6]">
                Il Servizio supporta una gestione dei sinistri con intervento umano. I risultati della nostra analisi documentale e dei nostri modelli linguistici sono raccomandazioni per gli operatori del Tenant; le decisioni finali sono prese dal personale autorizzato del Tenant. True Aim non prende nei confronti degli utenti finali alcuna decisione esclusivamente automatizzata che produca effetti giuridici o che li riguardi in modo analogamente significativo.
              </p>
            </section>

            <section id="changes" className="scroll-mt-24">
              <h2 className="font-display text-[28px] font-bold text-strong mt-14 mb-4">12. Modifiche a questa informativa</h2>
              <p className="text-body leading-[1.6]">
                Aggiorneremo questa informativa man mano che le nostre prassi evolvono. La data «Ultimo aggiornamento» in cima a questa pagina indica la revisione più recente. Le modifiche sostanziali saranno comunicate ai Tenant attivi.
              </p>
            </section>

            <section id="contact" className="scroll-mt-24">
              <h2 className="font-display text-[28px] font-bold text-strong mt-14 mb-4">13. Contatti</h2>
              <p className="text-body leading-[1.6]">
                True Aim AG, c/o Yarowa AG, Metallstrasse 9, 6300 Zug, Svizzera.<br />
                E-mail:{" "}
                <a href="mailto:privacy@trueaim.ai" className="text-link hover:underline">privacy@trueaim.ai</a>.
              </p>
            </section>

          </div>
        </div>
      </section>
    </div>
  );
}
