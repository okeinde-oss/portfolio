import { workflow, node, links } from '@n8n-as-code/transformer';

// <workflow-map>
// Workflow : Okprice Experts - Alerte engagement 48h
// Nodes   : 5  |  Connections: 4
//
// NODE INDEX
// ──────────────────────────────────────────────────────────────────
// Property name                    Node type (short)         Flags
// ChaqueHeure8h22h                   scheduleTrigger
// TestManuel                         manualTrigger
// BesoinsSansReponseDepuis36H        supabase                   [creds]
// PreparerLAlerte                    code
// EnvoyerLAlerteTelegram             telegram                   [creds]
//
// ROUTING MAP
// ──────────────────────────────────────────────────────────────────
// ChaqueHeure8h22h
//    → BesoinsSansReponseDepuis36H
//      → PreparerLAlerte
//        → EnvoyerLAlerteTelegram
// TestManuel
//    → BesoinsSansReponseDepuis36H (↩ loop)
// </workflow-map>

// =====================================================================
// METADATA DU WORKFLOW
// =====================================================================

@workflow({
    id: 'A_REMPLACER',
    name: 'Okprice Experts - Alerte engagement 48h',
    active: false,
    isArchived: false,
    settings: { timezone: 'Europe/Paris', executionOrder: 'v1' },
})
export class OkpriceExpertsAlerteEngagement48hWorkflow {
    // =====================================================================
    // CONFIGURATION DES NOEUDS
    // =====================================================================

    @node({
        id: '7829c3d8-9b66-456e-86c0-3100500f2bf7',
        name: 'Chaque heure 8h-22h',
        type: 'n8n-nodes-base.scheduleTrigger',
        version: 1.4,
        position: [0, 0],
    })
    ChaqueHeure8h22h = {
        rule: {
            interval: [
                {
                    field: 'cronExpression',
                    expression: '0 8-22 * * *',
                },
            ],
        },
    };

    @node({
        id: 'e9d9ddb7-5b14-41ea-9db7-2b049bf59f64',
        name: 'Test manuel',
        type: 'n8n-nodes-base.manualTrigger',
        version: 1,
        position: [0, 200],
    })
    TestManuel = {};

    @node({
        id: '340edd4f-327c-498f-bd27-3b0a630b1a45',
        name: 'Besoins sans réponse depuis 36 h',
        type: 'n8n-nodes-base.supabase',
        version: 1,
        position: [260, 100],
        credentials: { supabaseApi: { id: 'A_REMPLACER', name: 'Supabase account' } },
    })
    BesoinsSansReponseDepuis36H = {
        resource: 'row',
        operation: 'getAll',
        tableId: 'requests',
        returnAll: true,
        filterType: 'string',
        filterString:
            '=status=in.(nouveau,en_qualification)&created_at=lte.{{ $now.minus({ hours: 36 }).toUTC().toISO() }}',
        orderBy: 'created_at.asc',
    };

    @node({
        id: 'ecc0054c-6f5d-4e32-8b1e-81f29aae38c0',
        name: "Préparer l'alerte",
        type: 'n8n-nodes-base.code',
        version: 2,
        position: [520, 100],
    })
    PreparerLAlerte = {
        mode: 'runOnceForAllItems',
        language: 'javaScript',
        jsCode: `// Identifiant Telegram de la conversation qui reçoit les alertes
const TELEGRAM_CHAT_ID = 'A_REMPLACER';
const ADMIN_URL = 'https://okprice-experts.vercel.app/admin';

const H = 3600 * 1000;
const now = Date.now();
const memo = $getWorkflowStaticData('global');
memo.alerted = memo.alerted || {};

const fmt = (ms) => new Date(ms).toLocaleString('fr-FR', {
  timeZone: 'Europe/Paris', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit',
});
const duree = (ms) => {
  const h = Math.round(Math.abs(ms) / H);
  return h < 1 ? 'moins d\\'1 h' : h + ' h';
};

const depasses = [];
const bientot = [];
const enAttente = new Set();

for (const { json: r } of $input.all()) {
  if (!r || !r.id) continue;
  enAttente.add(r.id);
  const echeance = r.sla_due_at
    ? new Date(r.sla_due_at).getTime()
    : new Date(r.created_at).getTime() + 48 * H;
  const niveau = now >= echeance ? 'depasse' : 'bientot';
  const deja = memo.alerted[r.id];
  if (deja === niveau || deja === 'depasse') continue;
  memo.alerted[r.id] = niveau;

  const offre = r.offer === 'accompagnee' ? 'Accompagnée' : 'Standard';
  const ligne = '• ' + r.ref + ' : ' + r.title + ' (' + offre + ')\\n   échéance ' + fmt(echeance)
    + (niveau === 'depasse' ? ', dépassée de ' + duree(now - echeance) : ', reste ' + duree(echeance - now));
  (niveau === 'depasse' ? depasses : bientot).push(ligne);
}

// Oublie les besoins qui ont reçu des profils ou ont été clos
for (const id of Object.keys(memo.alerted)) {
  if (!enAttente.has(id)) delete memo.alerted[id];
}

if (depasses.length + bientot.length === 0) return [];

let texte = 'Okprice Experts : engagement 48 h\\n';
if (depasses.length) texte += '\\n🔴 Échéance dépassée (' + depasses.length + ')\\n' + depasses.join('\\n') + '\\n';
if (bientot.length) texte += '\\n🟠 Moins de 12 h restantes (' + bientot.length + ')\\n' + bientot.join('\\n') + '\\n';
texte += '\\nProposer des profils : ' + ADMIN_URL;

return [{ json: { chatId: TELEGRAM_CHAT_ID, texte } }];`,
    };

    @node({
        id: '5368742b-86fc-412b-9ce3-863b75d5d2e7',
        webhookId: 'A_REMPLACER',
        name: "Envoyer l'alerte Telegram",
        type: 'n8n-nodes-base.telegram',
        version: 1.2,
        position: [780, 100],
        credentials: { telegramApi: { id: 'A_REMPLACER', name: 'Telegram account' } },
    })
    EnvoyerLAlerteTelegram = {
        resource: 'message',
        operation: 'sendMessage',
        chatId: '={{ $json.chatId }}',
        text: '={{ $json.texte }}',
        additionalFields: {
            appendAttribution: false,
            disable_web_page_preview: true,
        },
    };

    // =====================================================================
    // ROUTAGE ET CONNEXIONS
    // =====================================================================

    @links()
    defineRouting() {
        this.ChaqueHeure8h22h.out(0).to(this.BesoinsSansReponseDepuis36H.in(0));
        this.TestManuel.out(0).to(this.BesoinsSansReponseDepuis36H.in(0));
        this.BesoinsSansReponseDepuis36H.out(0).to(this.PreparerLAlerte.in(0));
        this.PreparerLAlerte.out(0).to(this.EnvoyerLAlerteTelegram.in(0));
    }
}
