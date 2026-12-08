const STORAGE_KEY = 'immobilier-guinee-saas-v1';
const money = new Intl.NumberFormat('fr-GN', { maximumFractionDigits: 0 });
const today = new Date();
const seed = {
  properties: [
    { id: crypto.randomUUID(), name: 'Résidence Kipé', type: 'Immeuble', commune: 'Ratoma', neighbourhood: 'Kipé', units: 12, occupied: 10, rent: 1800000 },
    { id: crypto.randomUUID(), name: 'Villa Camayenne', type: 'Villa', commune: 'Dixinn', neighbourhood: 'Camayenne', units: 1, occupied: 1, rent: 3500000 },
    { id: crypto.randomUUID(), name: 'Boutiques Madina', type: 'Magasin', commune: 'Matam', neighbourhood: 'Madina', units: 4, occupied: 3, rent: 950000 }
  ],
  tenants: [
    { id: crypto.randomUUID(), name: 'Aïssatou Diallo', phone: '+224 620 00 00 01', unit: 'A-02', property: 'Résidence Kipé', rent: 1800000, status: 'À jour' },
    { id: crypto.randomUUID(), name: 'Mamadou Bah', phone: '+224 621 00 00 02', unit: 'Villa', property: 'Villa Camayenne', rent: 3500000, status: 'À jour' },
    { id: crypto.randomUUID(), name: 'Ibrahima Camara', phone: '+224 622 00 00 03', unit: 'B-04', property: 'Résidence Kipé', rent: 1800000, status: 'En retard' }
  ],
  payments: [
    { id: crypto.randomUUID(), tenant: 'Aïssatou Diallo', property: 'Résidence Kipé', amount: 1800000, method: 'Orange Money', date: new Date().toISOString().slice(0, 10), status: 'Confirmé' },
    { id: crypto.randomUUID(), tenant: 'Mamadou Bah', property: 'Villa Camayenne', amount: 3500000, method: 'Espèces', date: new Date(Date.now() - 86400000).toISOString().slice(0, 10), status: 'Confirmé' }
  ]
};
let db;
try { db = JSON.parse(localStorage.getItem(STORAGE_KEY)) || seed; } catch { db = seed; }
const app = document.getElementById('app');
const title = document.getElementById('page-title');

function save() { localStorage.setItem(STORAGE_KEY, JSON.stringify(db)); }
function gnf(value) { return `${money.format(Number(value) || 0)} GNF`; }
function escapeHtml(value = '') { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c])); }
function toast(message) {
  document.getElementById('toast-message').textContent = message;
  if (window.bootstrap) bootstrap.Toast.getOrCreateInstance(document.getElementById('app-toast')).show();
}
function occupancy() {
  const total = db.properties.reduce((sum, p) => sum + Number(p.units || 0), 0);
  const occupied = db.properties.reduce((sum, p) => sum + Number(p.occupied || 0), 0);
  return total ? Math.round(occupied / total * 100) : 0;
}
function collectedThisMonth() {
  const month = new Date().toISOString().slice(0, 7);
  return db.payments.filter(p => p.status === 'Confirmé' && p.date?.startsWith(month)).reduce((sum, p) => sum + Number(p.amount), 0);
}
function pageHeader(eyebrow, heading, text, action = '') {
  return `<div class="page-heading"><div><div class="eyebrow">${eyebrow}</div><h1>${heading}</h1><p>${text}</p></div>${action}</div>`;
}
function statCard(icon, label, value, note, color) {
  return `<div class="col-12 col-sm-6 col-xl-3"><div class="stat-card"><div class="stat-top"><span>${label}</span><span class="stat-icon ${color}"><i class="bi ${icon}"></i></span></div><div class="stat-value">${value}</div><div class="stat-note">${note}</div></div></div>`;
}
function paymentsTable(rows, showProperty = true) {
  if (!rows.length) return `<div class="empty-state"><i class="bi bi-receipt"></i><strong>Aucun encaissement</strong><span>Les paiements ajoutés apparaîtront ici.</span></div>`;
  return `<div class="table-responsive"><table class="table align-middle data-table"><thead><tr><th>Locataire</th>${showProperty ? '<th>Bien</th>' : ''}<th>Date</th><th>Moyen</th><th>Montant</th><th>Statut</th></tr></thead><tbody>${rows.slice().reverse().map(p => `<tr><td><strong>${escapeHtml(p.tenant)}</strong></td>${showProperty ? `<td>${escapeHtml(p.property || '—')}</td>` : ''}<td>${escapeHtml(p.date || '—')}</td><td>${escapeHtml(p.method)}</td><td class="amount-cell">${gnf(p.amount)}</td><td><span class="badge-soft ${p.status === 'Confirmé' ? 'success' : 'warning'}">${escapeHtml(p.status)}</span></td></tr>`).join('')}</tbody></table></div>`;
}
function renderDashboard() {
  title.textContent = 'Tableau de bord';
  const late = db.tenants.filter(t => t.status === 'En retard');
  app.innerHTML = `${pageHeader('VUE D’ENSEMBLE', 'Bonjour, gestionnaire 👋', 'Voici la situation de votre parc immobilier à Conakry.', '<a href="#/payments" class="btn btn-primary-custom"><i class="bi bi-plus-lg"></i> Enregistrer un paiement</a>')}
  <div class="row g-3 mb-4">${statCard('bi-buildings', 'Biens immobiliers', db.properties.length, `${db.properties.reduce((n,p)=>n+Number(p.units||0),0)} unités au total`, 'blue')}${statCard('bi-people', 'Locataires', db.tenants.length, `${late.length} paiement(s) en retard`, 'purple')}${statCard('bi-cash-stack', 'Encaissé ce mois', gnf(collectedThisMonth()), 'Paiements confirmés', 'green')}${statCard('bi-pie-chart', 'Taux d’occupation', `${occupancy()}%`, 'Sur les unités enregistrées', 'orange')}</div>
  <div class="row g-3"><div class="col-12 col-xl-8"><section class="panel"><div class="panel-heading"><div><h2>Derniers encaissements</h2><p>Activité récente sur votre parc</p></div><a href="#/payments" class="text-link">Tout voir <i class="bi bi-arrow-right"></i></a></div>${paymentsTable(db.payments.slice(-5))}</section></div><div class="col-12 col-xl-4"><section class="panel h-100"><div class="panel-heading"><div><h2>À suivre</h2><p>Points nécessitant votre attention</p></div><i class="bi bi-bell text-muted"></i></div>${late.length ? late.map(t => `<div class="attention-item"><span class="attention-icon"><i class="bi bi-exclamation-circle"></i></span><div><strong>${escapeHtml(t.name)}</strong><small>${escapeHtml(t.property)} · ${gnf(t.rent)}</small></div><span class="badge-soft warning">En retard</span></div>`).join('') : '<div class="empty-mini"><i class="bi bi-check2-circle"></i><span>Aucun impayé signalé.</span></div>'}<div class="quick-tip"><i class="bi bi-lightbulb"></i><span>Astuce : gardez les coordonnées des locataires à jour pour faciliter les relances.</span></div></section></div></div>`;
}
function renderProperties() {
  title.textContent = 'Biens immobiliers';
  app.innerHTML = `${pageHeader('VOTRE PATRIMOINE', 'Biens immobiliers', 'Consultez et ajoutez vos biens et unités locatives.', '<button class="btn btn-primary-custom" data-bs-toggle="collapse" data-bs-target="#property-form"><i class="bi bi-plus-lg"></i> Ajouter un bien</button>')}
  <div class="collapse mb-4" id="property-form"><section class="panel form-panel"><h2>Nouveau bien immobilier</h2><form id="add-property" class="row g-3"><div class="col-md-6"><label class="form-label">Nom du bien</label><input class="form-control" name="name" required placeholder="Ex. Immeuble Kipé"></div><div class="col-md-3"><label class="form-label">Type</label><select class="form-select" name="type"><option>Immeuble</option><option>Cour commune</option><option>Villa</option><option>Magasin</option></select></div><div class="col-md-3"><label class="form-label">Commune</label><input class="form-control" name="commune" required placeholder="Ratoma"></div><div class="col-md-4"><label class="form-label">Quartier</label><input class="form-control" name="neighbourhood" placeholder="Kipé"></div><div class="col-md-4"><label class="form-label">Nombre d’unités</label><input class="form-control" name="units" type="number" min="1" value="1" required></div><div class="col-md-4"><label class="form-label">Unités occupées</label><input class="form-control" name="occupied" type="number" min="0" value="0" required></div><div class="col-12 d-flex justify-content-end"><button class="btn btn-primary-custom" type="submit">Enregistrer le bien</button></div></form></section></div>
  <div class="row g-3">${db.properties.length ? db.properties.map(p => `<div class="col-12 col-md-6 col-xl-4"><article class="property-card"><div class="property-cover"><span class="property-type">${escapeHtml(p.type)}</span><i class="bi bi-buildings"></i><button class="delete-button" data-delete-property="${p.id}" aria-label="Supprimer ${escapeHtml(p.name)}"><i class="bi bi-trash"></i></button></div><div class="property-body"><div class="property-location"><i class="bi bi-geo-alt"></i> ${escapeHtml(p.neighbourhood || p.commune)}, ${escapeHtml(p.commune)}</div><h3>${escapeHtml(p.name)}</h3><div class="property-meta"><span><i class="bi bi-door-open"></i> ${p.units} unités</span><span><i class="bi bi-person-check"></i> ${p.occupied} occupées</span></div><div class="occupancy-track"><span style="width:${p.units ? Math.min(100, Math.round(p.occupied/p.units*100)) : 0}%"></span></div><small class="muted">${p.units ? Math.round(p.occupied/p.units*100) : 0}% occupé</small></div></article></div>`).join('') : '<div class="col-12"><div class="empty-state"><i class="bi bi-buildings"></i><strong>Aucun bien enregistré</strong><span>Ajoutez votre premier bien immobilier.</span></div></div>'}</div>`;
  document.getElementById('add-property').addEventListener('submit', event => {
    event.preventDefault(); const f = new FormData(event.currentTarget);
    const units = Number(f.get('units')); const occupied = Math.min(units, Number(f.get('occupied')));
    db.properties.push({ id: crypto.randomUUID(), name: f.get('name').trim(), type: f.get('type'), commune: f.get('commune').trim(), neighbourhood: f.get('neighbourhood').trim(), units, occupied, rent: 0 }); save(); render(); toast('Bien ajouté.');
  });
  app.querySelectorAll('[data-delete-property]').forEach(button => button.addEventListener('click', () => { if (!confirm('Supprimer ce bien de cet appareil ?')) return; db.properties = db.properties.filter(p => p.id !== button.dataset.deleteProperty); save(); render(); toast('Bien supprimé.'); }));
}
function renderTenants() {
  title.textContent = 'Locataires';
  const options = db.properties.map(p => `<option>${escapeHtml(p.name)}</option>`).join('');
  app.innerHTML = `${pageHeader('RELATIONS LOCATIVES', 'Locataires', 'Répertoire et statut de paiement de vos locataires.', '<button class="btn btn-primary-custom" data-bs-toggle="collapse" data-bs-target="#tenant-form"><i class="bi bi-person-plus"></i> Ajouter un locataire</button>')}
  <div class="collapse mb-4" id="tenant-form"><section class="panel form-panel"><h2>Nouveau locataire</h2><form id="add-tenant" class="row g-3"><div class="col-md-4"><label class="form-label">Nom complet</label><input class="form-control" name="name" required></div><div class="col-md-3"><label class="form-label">Téléphone</label><input class="form-control" name="phone" required placeholder="+224 6XX XX XX XX"></div><div class="col-md-2"><label class="form-label">Unité</label><input class="form-control" name="unit" required placeholder="A-01"></div><div class="col-md-3"><label class="form-label">Bien</label><select class="form-select" name="property">${options || '<option>À définir</option>'}</select></div><div class="col-md-4"><label class="form-label">Loyer mensuel (GNF)</label><input class="form-control" name="rent" type="number" min="0" required></div><div class="col-12 d-flex justify-content-end"><button class="btn btn-primary-custom">Enregistrer le locataire</button></div></form></section></div>
  <section class="panel"><div class="panel-heading"><div><h2>Répertoire</h2><p>${db.tenants.length} locataire(s) enregistré(s)</p></div></div><div class="table-responsive"><table class="table align-middle data-table"><thead><tr><th>Locataire</th><th>Téléphone</th><th>Bien / unité</th><th>Loyer mensuel</th><th>Statut</th><th></th></tr></thead><tbody>${db.tenants.map(t => `<tr><td><div class="tenant-name"><span class="avatar tenant-avatar">${escapeHtml(t.name.split(' ').map(x=>x[0]).slice(0,2).join('').toUpperCase())}</span><strong>${escapeHtml(t.name)}</strong></div></td><td>${escapeHtml(t.phone)}</td><td>${escapeHtml(t.property)} <span class="unit-tag">${escapeHtml(t.unit)}</span></td><td class="amount-cell">${gnf(t.rent)}</td><td><span class="badge-soft ${t.status === 'À jour' ? 'success' : 'warning'}">${escapeHtml(t.status)}</span></td><td><button class="btn btn-sm btn-light" data-delete-tenant="${t.id}" title="Supprimer"><i class="bi bi-trash"></i></button></td></tr>`).join('') || '<tr><td colspan="6" class="text-center py-5 text-muted">Aucun locataire enregistré.</td></tr>'}</tbody></table></div></section>`;
  document.getElementById('add-tenant').addEventListener('submit', event => { event.preventDefault(); const f = new FormData(event.currentTarget); db.tenants.push({ id: crypto.randomUUID(), name: f.get('name').trim(), phone: f.get('phone').trim(), unit: f.get('unit').trim(), property: f.get('property'), rent: Number(f.get('rent')), status: 'À jour' }); save(); render(); toast('Locataire ajouté.'); });
  app.querySelectorAll('[data-delete-tenant]').forEach(button => button.addEventListener('click', () => { if (!confirm('Supprimer ce locataire ?')) return; db.tenants = db.tenants.filter(t => t.id !== button.dataset.deleteTenant); save(); render(); toast('Locataire supprimé.'); }));
}
function renderPayments() {
  title.textContent = 'Encaissements';
  const tenantOptions = db.tenants.map(t => `<option>${escapeHtml(t.name)}</option>`).join('');
  const propertyOptions = db.properties.map(p => `<option>${escapeHtml(p.name)}</option>`).join('');
  app.innerHTML = `${pageHeader('SUIVI FINANCIER', 'Encaissements', 'Enregistrez les loyers reçus et consultez leur historique.', '<button class="btn btn-primary-custom" data-bs-toggle="collapse" data-bs-target="#payment-form"><i class="bi bi-plus-lg"></i> Nouveau paiement</button>')}
  <div class="row g-3 mb-4"><div class="col-12 col-md-4"><div class="mini-stat"><span>Encaissé ce mois</span><strong>${gnf(collectedThisMonth())}</strong><small>Confirmé dans cet appareil</small></div></div><div class="col-12 col-md-4"><div class="mini-stat"><span>Nombre de paiements</span><strong>${db.payments.length}</strong><small>Toutes périodes</small></div></div><div class="col-12 col-md-4"><div class="mini-stat"><span>Impayés signalés</span><strong>${db.tenants.filter(t=>t.status==='En retard').length}</strong><small>À relancer</small></div></div></div>
  <div class="collapse mb-4" id="payment-form"><section class="panel form-panel"><h2>Enregistrer un paiement</h2><form id="add-payment" class="row g-3"><div class="col-md-4"><label class="form-label">Locataire</label><select class="form-select" name="tenant" required>${tenantOptions || '<option value="">Ajoutez d’abord un locataire</option>'}</select></div><div class="col-md-4"><label class="form-label">Bien</label><select class="form-select" name="property">${propertyOptions || '<option>À définir</option>'}</select></div><div class="col-md-4"><label class="form-label">Montant reçu (GNF)</label><input class="form-control" name="amount" type="number" min="1" required></div><div class="col-md-4"><label class="form-label">Moyen de paiement</label><select class="form-select" name="method"><option>Espèces</option><option>Orange Money</option><option>MTN MoMo</option><option>Virement bancaire</option><option>Autre</option></select></div><div class="col-md-4"><label class="form-label">Date</label><input class="form-control" name="date" type="date" value="${today.toISOString().slice(0,10)}" required></div><div class="col-12 d-flex justify-content-end"><button class="btn btn-primary-custom">Confirmer le paiement</button></div></form></section></div>
  <section class="panel"><div class="panel-heading"><div><h2>Historique des paiements</h2><p>Les données affichées sont stockées localement.</p></div><button class="btn btn-sm btn-outline-secondary" id="export-csv"><i class="bi bi-download"></i> Exporter CSV</button></div>${paymentsTable(db.payments)}</section>`;
  document.getElementById('add-payment').addEventListener('submit', event => { event.preventDefault(); const f = new FormData(event.currentTarget); db.payments.push({ id: crypto.randomUUID(), tenant: f.get('tenant'), property: f.get('property'), amount: Number(f.get('amount')), method: f.get('method'), date: f.get('date'), status: 'Confirmé' }); const tenant = db.tenants.find(t => t.name === f.get('tenant')); if (tenant) tenant.status = 'À jour'; save(); render(); toast('Paiement enregistré sur cet appareil.'); });
  document.getElementById('export-csv').addEventListener('click', exportCsv);
}
function exportCsv() {
  const rows = [['Locataire','Bien','Date','Moyen','Montant GNF','Statut'], ...db.payments.map(p=>[p.tenant,p.property,p.date,p.method,p.amount,p.status])];
  const csv = '\ufeff' + rows.map(row=>row.map(v=>`"${String(v ?? '').replaceAll('"','""')}"`).join(';')).join('\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' })); const a = document.createElement('a'); a.href = url; a.download = 'encaissements-immobilier-guinee.csv'; a.click(); URL.revokeObjectURL(url);
}
function render() {
  const route = location.hash.replace('#/', '') || 'dashboard';
  const routes = { dashboard: renderDashboard, properties: renderProperties, tenants: renderTenants, payments: renderPayments };
  (routes[route] || renderDashboard)();
  document.querySelectorAll('[data-route]').forEach(link => link.classList.toggle('active', link.dataset.route === route));
  document.getElementById('sidebar').classList.remove('show');
}
window.addEventListener('hashchange', render);
document.getElementById('menu-toggle').addEventListener('click', () => document.getElementById('sidebar').classList.toggle('show'));
document.getElementById('today-label').textContent = new Intl.DateTimeFormat('fr-GN', { day: 'numeric', month: 'long', year: 'numeric' }).format(today);
window.addEventListener('online', () => { document.getElementById('connection-label').textContent = 'Connexion disponible'; });
window.addEventListener('offline', () => { document.getElementById('connection-label').textContent = 'Mode hors ligne'; });
document.getElementById('connection-label').textContent = navigator.onLine ? 'Connexion disponible' : 'Mode hors ligne';
let installPrompt;
window.addEventListener('beforeinstallprompt', event => { event.preventDefault(); installPrompt = event; const button = document.getElementById('install-button'); button.hidden = false; button.addEventListener('click', async () => { installPrompt.prompt(); installPrompt = null; button.hidden = true; }); });
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('./sw.js').catch(() => {});
render();
