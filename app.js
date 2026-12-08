(function () {
  'use strict';

  const STORAGE_KEY = 'immoconakry_pro_v1';

  const PLANS = {
    essentiel: {
      id: 'essentiel',
      label: "Forfait Essentiel — jusqu'à 5 portes",
      price: 'Gratuit (Découverte)',
      limit: 5
    },
    pro: {
      id: 'pro',
      label: "Forfait Pro — jusqu'à 20 portes",
      price: '250 000 GNF / mois',
      limit: 20
    },
    agence: {
      id: 'agence',
      label: 'Forfait Agence — Portes illimitées',
      price: '650 000 GNF / mois',
      limit: Infinity
    }
  };

  const MONTHS_FR = [
    'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
  ];

  function getCurrentMonthStr() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    return `${y}-${m}`;
  }

  function getOffsetMonthStr(offset) {
    const d = new Date();
    d.setMonth(d.getMonth() + offset);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    return `${y}-${m}`;
  }

  function getTodayStr() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function buildDemoState() {
    const curMonth = getCurrentMonthStr();
    const prevMonth = getOffsetMonthStr(-1);

    return {
      settings: {
        agencyName: 'Kipé Immo Services',
        agencyPhone: '+224 622 48 90 12',
        agencyAddress: 'Kipé, Commune de Ratoma — Conakry',
        orangeMoney: '+224 628 10 20 30 (Marchand #144*4#)',
        mtnMomo: '+224 664 55 77 88 (MoMo *440#)',
        signatory: 'M. Abdoulaye Diallo, Gérant',
        planId: 'pro'
      },
      billedMonths: [curMonth],
      properties: [
        {
          id: 'prop-1',
          buildingName: 'Résidence Kipé Plaza',
          neighborhood: 'Kipé',
          type: 'Appartement',
          doorNumber: 'Appt A1',
          rent: 3500000,
          status: 'Occupé'
        },
        {
          id: 'prop-2',
          buildingName: 'Résidence Kipé Plaza',
          neighborhood: 'Kipé',
          type: 'Appartement',
          doorNumber: 'Appt A2',
          rent: 3500000,
          status: 'Occupé'
        },
        {
          id: 'prop-3',
          buildingName: 'Résidence Kipé Plaza',
          neighborhood: 'Kipé',
          type: 'Magasin',
          doorNumber: 'Magasin M1',
          rent: 4500000,
          status: 'Libre'
        },
        {
          id: 'prop-4',
          buildingName: 'Immeuble Lambanyi Centre',
          neighborhood: 'Lambanyi',
          type: 'Appartement',
          doorNumber: 'Porte 1B',
          rent: 2500000,
          status: 'Occupé'
        },
        {
          id: 'prop-5',
          buildingName: 'Immeuble Lambanyi Centre',
          neighborhood: 'Lambanyi',
          type: 'Studio',
          doorNumber: 'Studio S2',
          rent: 1500000,
          status: 'Occupé'
        },
        {
          id: 'prop-6',
          buildingName: 'Villa Sonfonia T7',
          neighborhood: 'Sonfonia',
          type: 'Appartement',
          doorNumber: 'Porte R2',
          rent: 1800000,
          status: 'Occupé'
        },
        {
          id: 'prop-7',
          buildingName: 'Galeries Coyah',
          neighborhood: 'Coyah',
          type: 'Magasin',
          doorNumber: 'Boutique B4',
          rent: 1200000,
          status: 'Libre'
        }
      ],
      tenants: [
        {
          id: 'ten-1',
          fullName: 'Mamadou Saliou Diallo',
          phone: '+224 622 31 45 67',
          propertyId: 'prop-1',
          entryDate: '2025-03-01',
          balance: 0
        },
        {
          id: 'ten-2',
          fullName: 'Fatoumata Binta Camara',
          phone: '+224 664 19 82 30',
          propertyId: 'prop-2',
          entryDate: '2025-06-15',
          balance: 3500000
        },
        {
          id: 'ten-3',
          fullName: 'Ibrahima Sory Bah',
          phone: '+224 628 74 11 09',
          propertyId: 'prop-4',
          entryDate: '2024-11-01',
          balance: 0
        },
        {
          id: 'ten-4',
          fullName: 'Aïssatou Barry',
          phone: '+224 621 90 33 54',
          propertyId: 'prop-5',
          entryDate: '2026-01-10',
          balance: 1500000
        },
        {
          id: 'ten-5',
          fullName: 'Ousmane Sylla',
          phone: '+224 662 40 58 12',
          propertyId: 'prop-6',
          entryDate: '2025-09-01',
          balance: 900000
        }
      ],
      payments: [
        {
          id: 'pay-1',
          receiptNo: 'QUIT-2026-1001',
          tenantId: 'ten-1',
          propertyId: 'prop-1',
          period: curMonth,
          amount: 3500000,
          channel: 'Orange Money Guinée',
          transactionId: 'OM261203.0941.C88214',
          date: `${curMonth}-03`
        },
        {
          id: 'pay-2',
          receiptNo: 'QUIT-2026-1002',
          tenantId: 'ten-3',
          propertyId: 'prop-4',
          period: curMonth,
          amount: 2500000,
          channel: 'MTN MoMo',
          transactionId: 'MOMO-849201447',
          date: `${curMonth}-05`
        },
        {
          id: 'pay-3',
          receiptNo: 'QUIT-2026-1003',
          tenantId: 'ten-5',
          propertyId: 'prop-6',
          period: curMonth,
          amount: 900000,
          channel: 'Espèces',
          transactionId: 'CAISSE-0042',
          date: `${curMonth}-06`
        },
        {
          id: 'pay-4',
          receiptNo: 'QUIT-2026-0998',
          tenantId: 'ten-2',
          propertyId: 'prop-2',
          period: prevMonth,
          amount: 3500000,
          channel: 'Orange Money Guinée',
          transactionId: 'OM261104.1620.A55190',
          date: `${prevMonth}-04`
        }
      ],
      tickets: [
        {
          id: 'tkt-1',
          propertyId: 'prop-1',
          category: 'Plomberie',
          description: 'Remplacement robinet mélangeur et joint colonne cuisine',
          cost: 350000,
          status: 'Résolu',
          date: `${curMonth}-02`
        },
        {
          id: 'tkt-2',
          propertyId: 'prop-4',
          category: 'Électricité',
          description: 'Remplacement disjoncteur différentiel suite surtension EDG',
          cost: 480000,
          status: 'En cours',
          date: `${curMonth}-06`
        },
        {
          id: 'tkt-3',
          propertyId: 'prop-6',
          category: 'Maçonnerie',
          description: 'Étanchéité terrasse et reprise enduit façade arrière',
          cost: 650000,
          status: 'En cours',
          date: `${prevMonth}-24`
        }
      ]
    };
  }

  let state = loadState();
  let activeTab = 'dashboard';
  let activeSubTab = 'tickets';

  // Bootstrap Modal Instances
  let propertyModal, tenantModal, paymentModal, maintenanceModal, receiptPreviewModal, appToast;
  let currentReceiptPaymentId = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.properties) && Array.isArray(parsed.tenants)) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Erreur lecture localStorage, chargement démo.', e);
    }
    const demo = buildDemoState();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(demo));
    return demo;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      showToast('Erreur de sauvegarde locale (mémoire pleine).', true);
    }
  }

  // ==================== HELPERS ====================
  function uid(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatGNF(value) {
    const num = Math.round(Number(value) || 0);
    const sign = num < 0 ? '-' : '';
    const absStr = Math.abs(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return `${sign}${absStr} GNF`;
  }

  function formatMonthLabel(ym) {
    if (!ym || !ym.includes('-')) return ym || '';
    const [year, month] = ym.split('-');
    const idx = parseInt(month, 10) - 1;
    return `${MONTHS_FR[idx] || month} ${year}`;
  }

  function formatDateFR(dateStr) {
    if (!dateStr || !dateStr.includes('-')) return dateStr || '';
    const [y, m, d] = dateStr.split('-');
    return `${d}/${m}/${y}`;
  }

  function normalizeGuineaPhone(raw) {
    let digits = String(raw || '').replace(/\D/g, '');
    if (digits.startsWith('00224')) digits = digits.slice(2);
    if (!digits.startsWith('224') && digits.length >= 8 && digits.length <= 9) {
      digits = '224' + digits;
    }
    if (digits.startsWith('224') && digits.length === 12) {
      const local = digits.slice(3);
      return `+224 ${local.slice(0, 3)} ${local.slice(3, 5)} ${local.slice(5, 7)} ${local.slice(7, 9)}`;
    }
    return raw.trim();
  }

  function toWhatsAppDigits(raw) {
    let digits = String(raw || '').replace(/\D/g, '');
    if (digits.startsWith('00224')) digits = digits.slice(2);
    if (!digits.startsWith('224')) digits = '224' + digits;
    return digits;
  }

  function getPropertyById(id) {
    return state.properties.find(p => p.id === id) || null;
  }

  function getTenantById(id) {
    return state.tenants.find(t => t.id === id) || null;
  }

  function getTenantForProperty(propId) {
    return state.tenants.find(t => t.propertyId === propId) || null;
  }

  function showToast(msg, isError = false) {
    const toastEl = document.getElementById('appToast');
    const msgEl = document.getElementById('appToastMessage');
    if (!toastEl || !msgEl) return;
    toastEl.classList.remove('text-bg-dark', 'text-bg-danger', 'text-bg-success');
    toastEl.classList.add(isError ? 'text-bg-danger' : 'text-bg-dark');
    msgEl.textContent = msg;
    appToast.show();
  }

  function updateNetworkIndicator() {
    const badge = document.getElementById('networkBadge');
    if (!badge) return;
    if (navigator.onLine) {
      badge.innerHTML = '<i class="bi bi-hdd-fill me-1"></i>Local • En ligne';
    } else {
      badge.innerHTML = '<i class="bi bi-wifi-off me-1"></i>Hors-ligne';
    }
  }

  // ==================== NAVIGATION ====================
  function switchTab(tabName, subTabName = null) {
    activeTab = tabName;

    document.querySelectorAll('.app-view').forEach(view => {
      view.classList.toggle('active', view.id === `view-${tabName}`);
    });

    document.querySelectorAll('.bottom-nav-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });

    const activeSection = document.getElementById(`view-${tabName}`);
    const title = activeSection ? activeSection.dataset.title : 'Tableau de bord';
    document.getElementById('headerSubTitle').textContent = `${title} • Conakry`;

    if (tabName === 'maintenance' && subTabName) {
      switchSubTab(subTabName);
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
    renderAll();
  }

  function switchSubTab(subTabName) {
    activeSubTab = subTabName;
    document.querySelectorAll('#maintenanceSubTabs .nav-link').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.subtab === subTabName);
    });
    document.querySelectorAll('.subtab-pane').forEach(pane => {
      pane.classList.toggle('active', pane.id === `subtab-${subTabName}`);
    });
  }

  // ==================== RENDERING ====================
  function renderHeaderAndSettings() {
    const s = state.settings;
    document.getElementById('headerAgencyName').textContent = s.agencyName || 'ImmoConakry Pro';

    const plan = PLANS[s.planId] || PLANS.pro;
    const totalDoors = state.properties.length;
    const limitLabel = plan.limit === Infinity ? 'Illimité' : `${plan.limit} portes`;
    const pct = plan.limit === Infinity ? 100 : Math.min(100, Math.round((totalDoors / plan.limit) * 100));

    document.getElementById('planTitleDisplay').textContent = plan.label;
    document.getElementById('planPriceDisplay').textContent = plan.price;
    document.getElementById('planUsageText').textContent =
      plan.limit === Infinity ? `${totalDoors} portes actives (${limitLabel})` : `${totalDoors} / ${plan.limit} portes`;
    document.getElementById('planUsageBar').style.width = `${pct}%`;

    document.getElementById('settingsPlanSelect').value = plan.id;
    document.getElementById('setAgencyName').value = s.agencyName || '';
    document.getElementById('setAgencyPhone').value = s.agencyPhone || '';
    document.getElementById('setAgencyAddress').value = s.agencyAddress || '';
    document.getElementById('setOrangeMoney').value = s.orangeMoney || '';
    document.getElementById('setMtnMomo').value = s.mtnMomo || '';
    document.getElementById('setSignatory').value = s.signatory || '';
  }

  function renderDashboard() {
    const selectedMonth = document.getElementById('dashboardMonthFilter').value || getCurrentMonthStr();

    const monthPayments = state.payments.filter(p => p.period === selectedMonth);
    const collectedTotal = monthPayments.reduce((sum, p) => sum + Number(p.amount || 0), 0);

    const arrearsTenants = state.tenants.filter(t => Number(t.balance || 0) > 0);
    const arrearsTotal = arrearsTenants.reduce((sum, t) => sum + Number(t.balance || 0), 0);

    const totalDoors = state.properties.length;
    const occupiedDoors = state.properties.filter(p => p.status === 'Occupé').length;
    const occupancyRate = totalDoors > 0 ? Math.round((occupiedDoors / totalDoors) * 100) : 0;

    const totalRepairs = state.tickets.reduce((sum, t) => sum + Number(t.cost || 0), 0);
    const openTickets = state.tickets.filter(t => t.status === 'En cours').length;

    document.getElementById('kpiCollected').textContent = formatGNF(collectedTotal);
    document.getElementById('kpiCollectedMeta').textContent = `${monthPayments.length} paiement(s) • ${formatMonthLabel(selectedMonth)}`;

    document.getElementById('kpiArrears').textContent = formatGNF(arrearsTotal);
    document.getElementById('kpiArrearsMeta').textContent = `${arrearsTenants.length} locataire(s) concerné(s)`;

    document.getElementById('kpiOccupancy').textContent = `${occupancyRate}%`;
    document.getElementById('kpiOccupancyMeta').textContent = `${occupiedDoors} / ${totalDoors} portes occupées`;

    document.getElementById('kpiRepairs').textContent = formatGNF(totalRepairs);
    document.getElementById('kpiRepairsMeta').textContent = `${openTickets} panne(s) en cours`;

    // Relances prioritaires
    const arrearsContainer = document.getElementById('dashboardArrearsList');
    if (arrearsTenants.length === 0) {
      arrearsContainer.innerHTML = `
        <div class="empty-state py-3">
          <i class="bi bi-check-circle-fill text-success"></i>
          <div class="small fw-semibold">Aucun arriéré en cours ! Tous les locataires sont à jour.</div>
        </div>`;
    } else {
      arrearsContainer.innerHTML = arrearsTenants
        .slice()
        .sort((a, b) => b.balance - a.balance)
        .slice(0, 4)
        .map(t => {
          const prop = getPropertyById(t.propertyId);
          const propLabel = prop ? `${prop.buildingName} • ${prop.doorNumber}` : 'Bien non assigné';
          return `
            <div class="item-card">
              <div class="d-flex justify-content-between align-items-start gap-2">
                <div class="min-w-0">
                  <div class="item-title text-truncate">${escapeHtml(t.fullName)}</div>
                  <div class="item-sub text-truncate">${escapeHtml(propLabel)}</div>
                </div>
                <span class="status-pill status-arrears">${formatGNF(t.balance)}</span>
              </div>
              <div class="d-flex gap-2 mt-2">
                <button type="button" class="btn btn-whatsapp btn-sm btn-card-action flex-fill" data-action="whatsapp-tenant" data-id="${t.id}">
                  <i class="bi bi-whatsapp me-1"></i>Rappel WhatsApp
                </button>
                <button type="button" class="btn btn-orange btn-sm btn-card-action flex-fill" data-action="pay-tenant" data-id="${t.id}">
                  <i class="bi bi-phone me-1"></i>Encaisser
                </button>
              </div>
            </div>`;
        }).join('');
    }

    // Derniers encaissements
    const recentContainer = document.getElementById('dashboardRecentPayments');
    const recentPayments = state.payments
      .slice()
      .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
      .slice(0, 4);

    if (recentPayments.length === 0) {
      recentContainer.innerHTML = `
        <div class="empty-state py-3">
          <i class="bi bi-wallet2"></i>
          <div class="small">Aucun paiement enregistré pour le moment.</div>
        </div>`;
    } else {
      recentContainer.innerHTML = recentPayments.map(p => renderPaymentCardHtml(p)).join('');
    }
  }

  function renderProperties() {
    const search = (document.getElementById('propertySearchInput').value || '').toLowerCase().trim();
    const nbFilter = document.getElementById('propertyNeighborhoodFilter').value;
    const statusFilter = document.getElementById('propertyStatusFilter').value;

    // Populate neighborhood filter dynamically
    const nbSelect = document.getElementById('propertyNeighborhoodFilter');
    const currentVal = nbSelect.value;
    const uniqueNeighborhoods = Array.from(new Set(state.properties.map(p => p.neighborhood))).sort();
    nbSelect.innerHTML = '<option value="">Tous les quartiers</option>' +
      uniqueNeighborhoods.map(nb => `<option value="${escapeHtml(nb)}">${escapeHtml(nb)}</option>`).join('');
    if (uniqueNeighborhoods.includes(currentVal)) nbSelect.value = currentVal;

    // Summary chips
    const total = state.properties.length;
    const occupied = state.properties.filter(p => p.status === 'Occupé').length;
    const free = total - occupied;
    const potentialRent = state.properties.reduce((s, p) => s + Number(p.rent || 0), 0);

    document.getElementById('propertySummaryChips').innerHTML = `
      <span class="summary-chip"><i class="bi bi-door-closed text-teal me-1"></i>${total} porte(s)</span>
      <span class="summary-chip"><i class="bi bi-check-circle-fill text-success me-1"></i>${occupied} occupée(s)</span>
      <span class="summary-chip"><i class="bi bi-circle text-info me-1"></i>${free} libre(s)</span>
      <span class="summary-chip"><i class="bi bi-cash text-warning me-1"></i>Potentiel : ${formatGNF(potentialRent)}/mois</span>
    `;

    const filtered = state.properties.filter(p => {
      const hay = `${p.buildingName} ${p.neighborhood} ${p.doorNumber} ${p.type}`.toLowerCase();
      if (search && !hay.includes(search)) return false;
      if (nbFilter && p.neighborhood !== nbFilter) return false;
      if (statusFilter && p.status !== statusFilter) return false;
      return true;
    });

    const container = document.getElementById('propertiesList');
    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <i class="bi bi-building"></i>
          <div class="fw-semibold mb-1">Aucun bien trouvé</div>
          <div class="small">Ajoutez une porte ou modifiez vos filtres.</div>
        </div>`;
      return;
    }

    container.innerHTML = filtered.map(p => {
      const tenant = getTenantForProperty(p.id);
      const isOccupied = p.status === 'Occupé';
      return `
        <div class="item-card">
          <div class="d-flex justify-content-between align-items-start gap-2 mb-1">
            <div class="min-w-0">
              <div class="item-title text-truncate">${escapeHtml(p.buildingName)} — ${escapeHtml(p.doorNumber)}</div>
              <div class="item-sub">
                <i class="bi bi-geo-alt-fill text-teal me-1"></i>${escapeHtml(p.neighborhood)} • ${escapeHtml(p.type)}
              </div>
            </div>
            <span class="status-pill ${isOccupied ? 'status-occupied' : 'status-free'}">
              ${escapeHtml(p.status)}
            </span>
          </div>
          <div class="d-flex justify-content-between align-items-center py-2 border-top border-bottom my-2">
            <div>
              <div class="small text-muted">Loyer mensuel</div>
              <div class="fw-bold text-teal">${formatGNF(p.rent)}</div>
            </div>
            <div class="text-end">
              <div class="small text-muted">Locataire actuel</div>
              <div class="small fw-semibold">${tenant ? escapeHtml(tenant.fullName) : '<span class="text-muted fst-italic">Vacant</span>'}</div>
            </div>
          </div>
          <div class="d-flex gap-2">
            <button type="button" class="btn btn-outline-secondary btn-sm btn-card-action flex-fill" data-action="edit-property" data-id="${p.id}">
              <i class="bi bi-pencil me-1"></i>Modifier
            </button>
            <button type="button" class="btn btn-outline-danger btn-sm btn-card-action" data-action="delete-property" data-id="${p.id}" aria-label="Supprimer">
              <i class="bi bi-trash"></i>
            </button>
          </div>
        </div>`;
    }).join('');
  }

  function renderTenants() {
    const search = (document.getElementById('tenantSearchInput').value || '').toLowerCase().trim();
    const balanceFilter = document.getElementById('tenantBalanceFilter').value;

    const filtered = state.tenants.filter(t => {
      const prop = getPropertyById(t.propertyId);
      const propTxt = prop ? `${prop.buildingName} ${prop.doorNumber} ${prop.neighborhood}` : '';
      const hay = `${t.fullName} ${t.phone} ${propTxt}`.toLowerCase();
      if (search && !hay.includes(search)) return false;
      if (balanceFilter === 'arrears' && Number(t.balance || 0) <= 0) return false;
      if (balanceFilter === 'clear' && Number(t.balance || 0) > 0) return false;
      return true;
    });

    const container = document.getElementById('tenantsList');
    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <i class="bi bi-people"></i>
          <div class="fw-semibold mb-1">Aucun locataire trouvé</div>
          <div class="small">Enregistrez un locataire pour suivre ses loyers et avis d'échéance.</div>
        </div>`;
      return;
    }

    container.innerHTML = filtered.map(t => {
      const prop = getPropertyById(t.propertyId);
      const hasArrears = Number(t.balance || 0) > 0;
      const propText = prop
        ? `${prop.buildingName} • ${prop.doorNumber} (${prop.neighborhood})`
        : 'Aucune porte attribuée';
      const rentText = prop ? formatGNF(prop.rent) : '—';

      return `
        <div class="item-card">
          <div class="d-flex justify-content-between align-items-start gap-2">
            <div class="min-w-0">
              <div class="item-title text-truncate">${escapeHtml(t.fullName)}</div>
              <div class="item-sub"><i class="bi bi-telephone-fill text-teal me-1"></i>${escapeHtml(t.phone)}</div>
              <div class="item-sub text-truncate"><i class="bi bi-door-open-fill me-1"></i>${escapeHtml(propText)}</div>
            </div>
            <span class="status-pill ${hasArrears ? 'status-arrears' : 'status-occupied'}">
              ${hasArrears ? 'Arriéré : ' + formatGNF(t.balance) : 'À jour (0 GNF)'}
            </span>
          </div>
          <div class="d-flex justify-content-between small text-muted mt-2 pt-2 border-top">
            <span>Entrée : <strong>${formatDateFR(t.entryDate)}</strong></span>
            <span>Loyer : <strong class="text-dark">${rentText}</strong></span>
          </div>
          <div class="d-flex gap-2 mt-2 flex-wrap">
            <button type="button" class="btn btn-whatsapp btn-sm btn-card-action flex-fill" data-action="whatsapp-tenant" data-id="${t.id}">
              <i class="bi bi-whatsapp me-1"></i>Envoyer rappel WhatsApp
            </button>
            <button type="button" class="btn btn-orange btn-sm btn-card-action" data-action="pay-tenant" data-id="${t.id}" title="Encaisser un loyer">
              <i class="bi bi-cash-coin"></i>
            </button>
            <button type="button" class="btn btn-outline-secondary btn-sm btn-card-action" data-action="edit-tenant" data-id="${t.id}" title="Modifier">
              <i class="bi bi-pencil"></i>
            </button>
            <button type="button" class="btn btn-outline-danger btn-sm btn-card-action" data-action="delete-tenant" data-id="${t.id}" title="Supprimer">
              <i class="bi bi-trash"></i>
            </button>
          </div>
        </div>`;
    }).join('');
  }

  function renderPaymentCardHtml(p) {
    const tenant = getTenantById(p.tenantId);
    const prop = getPropertyById(p.propertyId);
    const tenantName = tenant ? tenant.fullName : 'Locataire supprimé';
    const propLabel = prop ? `${prop.buildingName} • ${prop.doorNumber}` : 'Bien';

    let badgeClass = 'cash-badge';
    if (p.channel === 'Orange Money Guinée') badgeClass = 'om-badge';
    if (p.channel === 'MTN MoMo') badgeClass = 'momo-badge';

    return `
      <div class="item-card">
        <div class="d-flex justify-content-between align-items-start gap-2">
          <div class="min-w-0">
            <div class="item-title text-truncate">${escapeHtml(tenantName)}</div>
            <div class="item-sub text-truncate">${escapeHtml(propLabel)} • ${formatMonthLabel(p.period)}</div>
            <div class="item-sub">
              <span class="channel-badge ${badgeClass} me-1">${escapeHtml(p.channel)}</span>
              <span class="text-muted">Réf: ${escapeHtml(p.transactionId)}</span>
            </div>
          </div>
          <div class="text-end flex-shrink-0">
            <div class="fw-bold text-teal">${formatGNF(p.amount)}</div>
            <div class="small text-muted">${formatDateFR(p.date)}</div>
          </div>
        </div>
        <div class="d-flex gap-2 mt-2 pt-2 border-top">
          <button type="button" class="btn btn-outline-primary btn-sm btn-card-action flex-fill" data-action="pdf-receipt" data-id="${p.id}">
            <i class="bi bi-file-earmark-pdf-fill me-1"></i>Quittance PDF (${escapeHtml(p.receiptNo)})
          </button>
          <button type="button" class="btn btn-outline-teal btn-sm btn-card-action" data-action="preview-receipt" data-id="${p.id}" title="Aperçu / Imprimer" aria-label="Aperçu quittance">
            <i class="bi bi-eye-fill"></i>
          </button>
          <button type="button" class="btn btn-outline-danger btn-sm btn-card-action" data-action="delete-payment" data-id="${p.id}" aria-label="Supprimer paiement">
            <i class="bi bi-trash"></i>
          </button>
        </div>
      </div>`;
  }

  function renderPayments() {
    const channelFilter = document.getElementById('paymentChannelFilter').value;
    const monthFilter = document.getElementById('paymentMonthFilter').value;

    const omTotal = state.payments
      .filter(p => p.channel === 'Orange Money Guinée')
      .reduce((s, p) => s + Number(p.amount || 0), 0);
    const momoTotal = state.payments
      .filter(p => p.channel === 'MTN MoMo')
      .reduce((s, p) => s + Number(p.amount || 0), 0);
    const cashTotal = state.payments
      .filter(p => p.channel === 'Espèces')
      .reduce((s, p) => s + Number(p.amount || 0), 0);

    document.getElementById('totalOrangeMoney').textContent = formatGNF(omTotal);
    document.getElementById('totalMtnMomo').textContent = formatGNF(momoTotal);
    document.getElementById('totalCash').textContent = formatGNF(cashTotal);

    const filtered = state.payments
      .filter(p => {
        if (channelFilter && p.channel !== channelFilter) return false;
        if (monthFilter && p.period !== monthFilter) return false;
        return true;
      })
      .sort((a, b) => (b.date || '').localeCompare(a.date || ''));

    const container = document.getElementById('paymentsList');
    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <i class="bi bi-receipt"></i>
          <div class="fw-semibold mb-1">Aucun encaissement correspondant</div>
          <div class="small">Cliquez sur "Encaisser" pour enregistrer un paiement Mobile Money ou Espèces.</div>
        </div>`;
      return;
    }

    container.innerHTML = filtered.map(p => renderPaymentCardHtml(p)).join('');
  }

  function renderMaintenanceAndProfitability() {
    // 1. Tickets
    const statusFilter = document.getElementById('ticketStatusFilter').value;
    const categoryFilter = document.getElementById('ticketCategoryFilter').value;

    const filteredTickets = state.tickets
      .filter(t => {
        if (statusFilter && t.status !== statusFilter) return false;
        if (categoryFilter && t.category !== categoryFilter) return false;
        return true;
      })
      .sort((a, b) => (b.date || '').localeCompare(a.date || ''));

    const ticketsContainer = document.getElementById('ticketsList');
    if (filteredTickets.length === 0) {
      ticketsContainer.innerHTML = `
        <div class="empty-state">
          <i class="bi bi-wrench"></i>
          <div class="fw-semibold mb-1">Aucun ticket de maintenance</div>
          <div class="small">Tout est en bon état ou ajustez vos filtres.</div>
        </div>`;
    } else {
      ticketsContainer.innerHTML = filteredTickets.map(t => {
        const prop = getPropertyById(t.propertyId);
        const propLabel = prop ? `${prop.buildingName} • ${prop.doorNumber} (${prop.neighborhood})` : 'Immeuble';
        const isResolved = t.status === 'Résolu';
        return `
          <div class="item-card">
            <div class="d-flex justify-content-between align-items-start gap-2">
              <div class="min-w-0">
                <div class="d-flex align-items-center gap-2 mb-1">
                  <span class="badge bg-light text-dark border">${escapeHtml(t.category)}</span>
                  <span class="small text-muted">${formatDateFR(t.date)}</span>
                </div>
                <div class="item-title text-truncate">${escapeHtml(propLabel)}</div>
                <div class="small text-secondary mt-1">${escapeHtml(t.description)}</div>
              </div>
              <span class="status-pill ${isResolved ? 'status-resolved' : 'status-open'}">${escapeHtml(t.status)}</span>
            </div>
            <div class="d-flex justify-content-between align-items-center mt-2 pt-2 border-top">
              <div class="fw-bold text-danger">${formatGNF(t.cost)}</div>
              <div class="d-flex gap-1">
                <button type="button" class="btn btn-sm ${isResolved ? 'btn-outline-warning' : 'btn-outline-success'} btn-card-action" data-action="toggle-ticket" data-id="${t.id}">
                  <i class="bi ${isResolved ? 'bi-arrow-repeat' : 'bi-check2-circle'} me-1"></i>${isResolved ? 'Réouvrir' : 'Résolu'}
                </button>
                <button type="button" class="btn btn-outline-secondary btn-sm btn-card-action" data-action="edit-ticket" data-id="${t.id}">
                  <i class="bi bi-pencil"></i>
                </button>
                <button type="button" class="btn btn-outline-danger btn-sm btn-card-action" data-action="delete-ticket" data-id="${t.id}">
                  <i class="bi bi-trash"></i>
                </button>
              </div>
            </div>
          </div>`;
      }).join('');
    }

    // 2. Rentabilité nette par immeuble
    const buildingMap = {};
    state.properties.forEach(p => {
      const key = p.buildingName.trim();
      if (!buildingMap[key]) {
        buildingMap[key] = {
          buildingName: key,
          neighborhood: p.neighborhood,
          doorsCount: 0,
          propertyIds: new Set(),
          collected: 0,
          repairs: 0
        };
      }
      buildingMap[key].doorsCount += 1;
      buildingMap[key].propertyIds.add(p.id);
    });

    state.payments.forEach(pay => {
      const prop = getPropertyById(pay.propertyId);
      if (!prop) return;
      const key = prop.buildingName.trim();
      if (buildingMap[key]) {
        buildingMap[key].collected += Number(pay.amount || 0);
      }
    });

    state.tickets.forEach(tkt => {
      const prop = getPropertyById(tkt.propertyId);
      if (!prop) return;
      const key = prop.buildingName.trim();
      if (buildingMap[key]) {
        buildingMap[key].repairs += Number(tkt.cost || 0);
      }
    });

    const buildings = Object.values(buildingMap);
    const profContainer = document.getElementById('profitabilityList');
    if (buildings.length === 0) {
      profContainer.innerHTML = `<div class="empty-state"><i class="bi bi-graph-up"></i><div>Aucun immeuble enregistré.</div></div>`;
      return;
    }

    profContainer.innerHTML = buildings.map(b => {
      const net = b.collected - b.repairs;
      const isPositive = net >= 0;
      const marginPct = b.collected > 0 ? Math.max(0, Math.min(100, Math.round((net / b.collected) * 100))) : 0;

      return `
        <div class="item-card">
          <div class="d-flex justify-content-between align-items-start mb-2">
            <div>
              <div class="item-title">${escapeHtml(b.buildingName)}</div>
              <div class="item-sub">${escapeHtml(b.neighborhood)} • ${b.doorsCount} porte(s)</div>
            </div>
            <span class="badge ${isPositive ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'} fw-bold">
              Marge ${marginPct}%
            </span>
          </div>
          <div class="row g-2 text-center bg-light rounded-3 p-2 mb-2">
            <div class="col-4">
              <div class="small text-muted" style="font-size:0.68rem;">Loyers perçus</div>
              <div class="fw-bold text-success small">${formatGNF(b.collected)}</div>
            </div>
            <div class="col-4 border-start border-end">
              <div class="small text-muted" style="font-size:0.68rem;">Réparations</div>
              <div class="fw-bold text-danger small">${formatGNF(b.repairs)}</div>
            </div>
            <div class="col-4">
              <div class="small text-muted" style="font-size:0.68rem;">Net</div>
              <div class="fw-bold small ${isPositive ? 'profit-positive' : 'profit-negative'}">${formatGNF(net)}</div>
            </div>
          </div>
          <div class="progress" style="height: 6px;">
            <div class="progress-bar ${isPositive ? 'bg-success' : 'bg-danger'}" style="width: ${marginPct}%"></div>
          </div>
        </div>`;
    }).join('');
  }

  function renderAll() {
    renderHeaderAndSettings();
    renderDashboard();
    renderProperties();
    renderTenants();
    renderPayments();
    renderMaintenanceAndProfitability();
  }

  // ==================== MODAL OPENERS & FORMS ====================
  function openPropertyModal(propId = null) {
    const form = document.getElementById('propertyForm');
    form.reset();

    if (!propId) {
      const plan = PLANS[state.settings.planId] || PLANS.pro;
      if (state.properties.length >= plan.limit) {
        showToast(`Limite atteinte (${plan.limit} portes sur ${plan.label}). Passez au forfait supérieur.`, true);
        switchTab('maintenance', 'settings');
        return;
      }
      document.getElementById('propertyModalTitle').textContent = 'Ajouter un bien / porte';
      document.getElementById('propId').value = '';
      document.getElementById('propStatus').value = 'Libre';
    } else {
      const p = getPropertyById(propId);
      if (!p) return;
      document.getElementById('propertyModalTitle').textContent = 'Modifier le bien';
      document.getElementById('propId').value = p.id;
      document.getElementById('propBuildingName').value = p.buildingName;
      document.getElementById('propNeighborhood').value = p.neighborhood;
      document.getElementById('propType').value = p.type;
      document.getElementById('propDoorNumber').value = p.doorNumber;
      document.getElementById('propRent').value = p.rent;
      document.getElementById('propStatus').value = p.status;
    }
    propertyModal.show();
  }

  function populatePropertySelectForTenant(currentPropId = null) {
    const select = document.getElementById('tenantPropertyId');
    const available = state.properties.filter(p => {
      const occupant = getTenantForProperty(p.id);
      return !occupant || p.id === currentPropId;
    });

    if (available.length === 0) {
      select.innerHTML = '<option value="">Aucune porte libre disponible</option>';
      return false;
    }

    select.innerHTML = available.map(p =>
      `<option value="${p.id}">${escapeHtml(p.buildingName)} — ${escapeHtml(p.doorNumber)} (${escapeHtml(p.neighborhood)} • ${formatGNF(p.rent)})</option>`
    ).join('');
    return true;
  }

  function openTenantModal(tenantId = null) {
    const form = document.getElementById('tenantForm');
    form.reset();

    if (!tenantId) {
      const hasDoor = populatePropertySelectForTenant(null);
      if (!hasDoor) {
        showToast('Aucune porte libre disponible. Ajoutez d\'abord une porte libre.', true);
        return;
      }
      document.getElementById('tenantModalTitle').textContent = 'Ajouter un locataire';
      document.getElementById('tenantId').value = '';
      document.getElementById('tenantEntryDate').value = getTodayStr();
      document.getElementById('tenantBalance').value = 0;
    } else {
      const t = getTenantById(tenantId);
      if (!t) return;
      populatePropertySelectForTenant(t.propertyId);
      document.getElementById('tenantModalTitle').textContent = 'Modifier le locataire';
      document.getElementById('tenantId').value = t.id;
      document.getElementById('tenantFullName').value = t.fullName;
      document.getElementById('tenantPhone').value = t.phone;
      document.getElementById('tenantPropertyId').value = t.propertyId;
      document.getElementById('tenantEntryDate').value = t.entryDate;
      document.getElementById('tenantBalance').value = t.balance;
    }
    tenantModal.show();
  }

  function updatePaymentHintAndAmount() {
    const tenantId = document.getElementById('payTenantId').value;
    const t = getTenantById(tenantId);
    const hintEl = document.getElementById('payTenantHint');
    const amountEl = document.getElementById('payAmount');

    if (!t) {
      hintEl.textContent = '';
      return;
    }
    const prop = getPropertyById(t.propertyId);
    const rent = prop ? prop.rent : 0;
    const arrears = Number(t.balance || 0);
    hintEl.innerHTML = `Porte : <strong>${prop ? escapeHtml(prop.doorNumber) : '—'}</strong> • Loyer : <strong>${formatGNF(rent)}</strong> • Arriéré actuel : <strong class="${arrears > 0 ? 'text-danger' : 'text-success'}">${formatGNF(arrears)}</strong>`;
    amountEl.value = arrears > 0 ? arrears : rent;
  }

  function openPaymentModal(preselectTenantId = null) {
    if (state.tenants.length === 0) {
      showToast('Veuillez d\'abord ajouter un locataire.', true);
      return;
    }
    const form = document.getElementById('paymentForm');
    form.reset();

    const select = document.getElementById('payTenantId');
    select.innerHTML = state.tenants.map(t => {
      const prop = getPropertyById(t.propertyId);
      const label = prop ? `${t.fullName} (${prop.doorNumber} - ${prop.buildingName})` : t.fullName;
      return `<option value="${t.id}">${escapeHtml(label)}</option>`;
    }).join('');

    if (preselectTenantId) {
      select.value = preselectTenantId;
    }

    document.getElementById('payPeriod').value = getCurrentMonthStr();
    document.getElementById('payDate').value = getTodayStr();
    document.getElementById('chanOM').checked = true;
    document.getElementById('payAutoPdf').checked = true;
    updatePaymentHintAndAmount();

    paymentModal.show();
  }

  function openMaintenanceModal(ticketId = null) {
    if (state.properties.length === 0) {
      showToast('Ajoutez d\'abord un immeuble / porte.', true);
      return;
    }
    const form = document.getElementById('maintenanceForm');
    form.reset();

    const select = document.getElementById('ticketPropertyId');
    select.innerHTML = state.properties.map(p =>
      `<option value="${p.id}">${escapeHtml(p.buildingName)} — ${escapeHtml(p.doorNumber)} (${escapeHtml(p.neighborhood)})</option>`
    ).join('');

    if (!ticketId) {
      document.getElementById('maintenanceModalTitle').textContent = 'Signaler une panne / dépense';
      document.getElementById('ticketId').value = '';
      document.getElementById('ticketStatus').value = 'En cours';
      document.getElementById('ticketDate').value = getTodayStr();
    } else {
      const t = state.tickets.find(x => x.id === ticketId);
      if (!t) return;
      document.getElementById('maintenanceModalTitle').textContent = 'Modifier le ticket';
      document.getElementById('ticketId').value = t.id;
      document.getElementById('ticketPropertyId').value = t.propertyId;
      document.getElementById('ticketCategory').value = t.category;
      document.getElementById('ticketStatus').value = t.status;
      document.getElementById('ticketDescription').value = t.description;
      document.getElementById('ticketCost').value = t.cost;
      document.getElementById('ticketDate').value = t.date;
    }
    maintenanceModal.show();
  }

  // ==================== BUSINESS ACTIONS ====================
  function sendWhatsAppReminder(tenantId) {
    const t = getTenantById(tenantId);
    if (!t) return;
    const prop = getPropertyById(t.propertyId);
    const monthStr = document.getElementById('reminderMonthInput').value || getCurrentMonthStr();
    const monthLabel = formatMonthLabel(monthStr);
    const amountDue = Number(t.balance || 0) > 0 ? t.balance : (prop ? prop.rent : 0);
    const doorInfo = prop ? `${prop.buildingName} (${prop.doorNumber}, ${prop.neighborhood})` : 'Votre logement';
    const s = state.settings;

    const message = [
      `Bonjour ${t.fullName},`,
      ``,
      `Ceci est un avis d'échéance de *${s.agencyName}* concernant votre location : *${doorInfo}*.`,
      `• Période : *${monthLabel}*`,
      `• Montant à régler : *${formatGNF(amountDue)}*`,
      ``,
      `Vous pouvez régler par Mobile Money aux numéros marchands ci-dessous :`,
      `🟠 *Orange Money Guinée* : ${s.orangeMoney}`,
      `🟡 *MTN MoMo* : ${s.mtnMomo}`,
      ``,
      `Merci de nous transmettre l'ID de transaction après paiement afin de recevoir votre quittance PDF.`,
      `Cordialement, ${s.agencyName}`
    ].join('\n');

    const waDigits = toWhatsAppDigits(t.phone);
    const url = `https://wa.me/${waDigits}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  function billCurrentMonthRent() {
    const monthStr = document.getElementById('dashboardMonthFilter').value || getCurrentMonthStr();
    const monthLabel = formatMonthLabel(monthStr);

    if (state.billedMonths && state.billedMonths.includes(monthStr)) {
      if (!confirm(`Le loyer de ${monthLabel} a déjà été facturé. Voulez-vous quand même ajouter un mois de loyer aux locataires occupés ?`)) {
        return;
      }
    } else {
      if (!confirm(`Ajouter le loyer mensuel de ${monthLabel} au solde de tous les locataires actifs ?`)) {
        return;
      }
    }

    let count = 0;
    state.tenants.forEach(t => {
      const prop = getPropertyById(t.propertyId);
      if (prop && prop.status === 'Occupé') {
        t.balance = Number(t.balance || 0) + Number(prop.rent || 0);
        count++;
      }
    });

    if (!state.billedMonths) state.billedMonths = [];
    if (!state.billedMonths.includes(monthStr)) {
      state.billedMonths.push(monthStr);
    }

    saveState();
    renderAll();
    showToast(`Échéance ${monthLabel} générée pour ${count} locataire(s).`);
  }

  // ==================== PDF RECEIPT GENERATION (jsPDF + FALLBACK PREVIEW) ====================
  function pdfText(val) {
    return String(val === null || val === undefined ? '' : val)
      .replace(/[\u2013\u2014]/g, '-')
      .replace(/[\u2022]/g, '*')
      .replace(/[^\x20-\xFF]/g, ' ');
  }

  function getJsPdfCtor() {
    if (window.jspdf && typeof window.jspdf.jsPDF === 'function') return window.jspdf.jsPDF;
    if (typeof window.jsPDF === 'function') return window.jsPDF;
    return null;
  }

  function loadJsPdfFallback() {
    return new Promise(resolve => {
      const existing = getJsPdfCtor();
      if (existing) {
        resolve(existing);
        return;
      }
      const cdns = [
        'https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js',
        'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
        'https://unpkg.com/jspdf@2.5.1/dist/jspdf.umd.min.js'
      ];
      let idx = 0;

      function tryNext() {
        const ctor = getJsPdfCtor();
        if (ctor) {
          resolve(ctor);
          return;
        }
        if (idx >= cdns.length) {
          resolve(null);
          return;
        }
        const script = document.createElement('script');
        script.src = cdns[idx++];
        script.onload = () => resolve(getJsPdfCtor());
        script.onerror = tryNext;
        document.head.appendChild(script);
      }
      tryNext();
    });
  }

  function openReceiptPreviewModal(paymentId) {
    const p = state.payments.find(x => x.id === paymentId);
    if (!p) return;
    currentReceiptPaymentId = paymentId;

    const tenant = getTenantById(p.tenantId);
    const prop = getPropertyById(p.propertyId);
    const s = state.settings;
    const doorTxt = prop ? `${prop.buildingName} — ${prop.doorNumber} (${prop.neighborhood})` : 'Bien locatif';

    const container = document.getElementById('receiptPrintArea');
    container.innerHTML = `
      <div class="receipt-banner d-flex justify-content-between align-items-start gap-2 mb-3">
        <div>
          <div class="fw-bold fs-5">${escapeHtml(s.agencyName || 'ImmoConakry Pro')}</div>
          <div class="small opacity-75">${escapeHtml(s.agencyAddress || 'Conakry, Guinée')}</div>
          <div class="small opacity-75">Tél : ${escapeHtml(s.agencyPhone || '')}</div>
        </div>
        <div class="text-end">
          <div class="fw-bold">QUITTANCE DE LOYER</div>
          <div class="small">N° ${escapeHtml(p.receiptNo)}</div>
          <div class="small">Émise le : ${formatDateFR(p.date)}</div>
        </div>
      </div>

      <div class="row g-2 mb-3">
        <div class="col-12 col-md-6">
          <div class="p-2 bg-light rounded border h-100">
            <div class="small fw-bold text-teal mb-1">BAILLEUR / AGENCE</div>
            <div class="fw-bold">${escapeHtml(s.agencyName || '')}</div>
            <div class="small text-muted">${escapeHtml(s.agencyAddress || '')}</div>
            <div class="small text-muted">Tél : ${escapeHtml(s.agencyPhone || '')}</div>
          </div>
        </div>
        <div class="col-12 col-md-6">
          <div class="p-2 bg-light rounded border h-100">
            <div class="small fw-bold text-teal mb-1">LOCATAIRE & BIEN LOUÉ</div>
            <div class="fw-bold">${escapeHtml(tenant ? tenant.fullName : 'Locataire')}</div>
            <div class="small text-muted">Tél : ${escapeHtml(tenant ? tenant.phone : '—')}</div>
            <div class="small text-muted">${escapeHtml(doorTxt)}</div>
          </div>
        </div>
      </div>

      <table class="table table-sm table-bordered mb-3">
        <thead class="table-light">
          <tr>
            <th>Désignation du règlement</th>
            <th class="text-end">Valeur / Montant</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Période de loyer concernée</td><td class="text-end fw-semibold">${escapeHtml(formatMonthLabel(p.period))}</td></tr>
          <tr><td>Loyer mensuel contractuel</td><td class="text-end fw-semibold">${prop ? formatGNF(prop.rent) : '—'}</td></tr>
          <tr><td>Mode de paiement</td><td class="text-end fw-semibold">${escapeHtml(p.channel)}</td></tr>
          <tr><td>ID Transaction / Référence</td><td class="text-end fw-semibold">${escapeHtml(p.transactionId)}</td></tr>
          <tr><td>Date d'encaissement</td><td class="text-end fw-semibold">${formatDateFR(p.date)}</td></tr>
          <tr><td>Solde / Arriéré restant</td><td class="text-end fw-semibold">${tenant ? formatGNF(tenant.balance) : '0 GNF'}</td></tr>
        </tbody>
      </table>

      <div class="d-flex justify-content-between align-items-center p-3 rounded border border-success bg-success-subtle mb-3">
        <span class="fw-bold text-success-emphasis">MONTANT TOTAL ENCAISSÉ</span>
        <span class="fs-5 fw-bold text-success-emphasis">${formatGNF(p.amount)}</span>
      </div>

      <div class="d-flex justify-content-between align-items-center pt-2">
        <div class="receipt-stamp">
          PAYÉ
          <div style="font-size:0.65rem;font-weight:600;text-align:center;">${formatDateFR(p.date)}</div>
        </div>
        <div class="text-end">
          <div class="fw-bold small">Pour le Bailleur / L'Agence,</div>
          <div class="small mb-3">${escapeHtml(s.signatory || s.agencyName)}</div>
          <div class="border-top pt-1 small text-muted">Signature & Cachet</div>
        </div>
      </div>
    `;

    receiptPreviewModal.show();
  }

  async function generateReceiptPDF(paymentId, openFallbackOnError = true) {
    const p = state.payments.find(x => x.id === paymentId);
    if (!p) {
      showToast('Paiement introuvable pour générer la quittance.', true);
      return;
    }

    let JsPdfCtor = getJsPdfCtor();
    if (!JsPdfCtor) {
      JsPdfCtor = await loadJsPdfFallback();
    }

    if (!JsPdfCtor) {
      if (openFallbackOnError) {
        openReceiptPreviewModal(paymentId);
        showToast('Mode aperçu ouvert (jsPDF hors-ligne : utilisez Imprimer / PDF).');
      } else {
        showToast('jsPDF indisponible hors-ligne. Utilisez "Imprimer / Sauvegarder PDF".', true);
      }
      return;
    }

    try {
      const doc = new JsPdfCtor({ orientation: 'portrait', unit: 'mm', format: 'a4' });
      const tenant = getTenantById(p.tenantId);
      const prop = getPropertyById(p.propertyId);
      const s = state.settings || {};

      // Header Band (Teal)
      doc.setFillColor(15, 118, 110);
      doc.rect(0, 0, 210, 38, 'F');

      // Simple Vector Building Logo inside PDF
      doc.setFillColor(255, 255, 255);
      doc.roundedRect(14, 8, 18, 22, 2, 2, 'F');
      doc.setFillColor(15, 118, 110);
      doc.rect(17, 12, 4, 4, 'F');
      doc.rect(24, 12, 4, 4, 'F');
      doc.rect(17, 19, 4, 4, 'F');
      doc.rect(24, 19, 4, 4, 'F');
      doc.rect(21, 25, 4, 5, 'F');

      // Agency Name & Contacts
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(17);
      doc.text(pdfText(s.agencyName || 'ImmoConakry Pro'), 38, 16);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.text(pdfText(s.agencyAddress || 'Conakry, République de Guinée'), 38, 22);
      doc.text(pdfText(`Tél : ${s.agencyPhone || '+224'}`), 38, 28);

      // Receipt Tag Right
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(13);
      doc.text('QUITTANCE DE LOYER', 196, 16, { align: 'right' });
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.text(pdfText(`N° ${p.receiptNo || ''}`), 196, 23, { align: 'right' });
      doc.text(pdfText(`Émise le : ${formatDateFR(p.date)}`), 196, 29, { align: 'right' });

      // Info Boxes: Bailleur & Locataire
      doc.setTextColor(15, 23, 42);
      doc.setDrawColor(203, 213, 225);
      doc.setFillColor(248, 250, 252);

      // Left Box - Bailleur
      doc.roundedRect(14, 48, 88, 38, 3, 3, 'FD');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(15, 118, 110);
      doc.text('BAILLEUR / AGENCE', 19, 55);
      doc.setTextColor(15, 23, 42);
      doc.setFontSize(10.5);
      doc.text(pdfText(s.agencyName || 'Agence'), 19, 62);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      const addrLines = doc.splitTextToSize(pdfText(s.agencyAddress || 'Conakry'), 78);
      doc.text(addrLines, 19, 68);
      doc.text(pdfText(`Tél : ${s.agencyPhone || '-'}`), 19, 79);

      // Right Box - Locataire
      doc.setFillColor(248, 250, 252);
      doc.roundedRect(108, 48, 88, 38, 3, 3, 'FD');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(15, 118, 110);
      doc.text('LOCATAIRE & BIEN LOUÉ', 113, 55);
      doc.setTextColor(15, 23, 42);
      doc.setFontSize(10.5);
      doc.text(pdfText(tenant ? tenant.fullName : 'Locataire'), 113, 62);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.text(pdfText(`Tél : ${tenant ? tenant.phone : '-'}`), 113, 68);
      const doorTxt = prop ? `${prop.buildingName} - ${prop.doorNumber} (${prop.neighborhood})` : 'Bien locatif';
      const doorLines = doc.splitTextToSize(pdfText(doorTxt), 78);
      doc.text(doorLines, 113, 74);

      // Payment Details Table
      const tableTop = 98;
      doc.setFillColor(15, 118, 110);
      doc.rect(14, tableTop, 182, 10, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.text('DÉSIGNATION DU RÈGLEMENT', 19, tableTop + 6.5);
      doc.text('VALEUR / MONTANT', 191, tableTop + 6.5, { align: 'right' });

      const rows = [
        ['Période de loyer concernée', formatMonthLabel(p.period)],
        ['Loyer mensuel contractuel', prop ? formatGNF(prop.rent) : '-'],
        ['Mode de paiement', p.channel || '-'],
        ['ID Transaction / Référence', p.transactionId || '-'],
        ['Date d\'encaissement', formatDateFR(p.date)],
        ['Solde / Arriéré restant après paiement', tenant ? formatGNF(tenant.balance) : '0 GNF']
      ];

      let y = tableTop + 10;
      rows.forEach((row, index) => {
        if (index % 2 === 0) {
          doc.setFillColor(255, 255, 255);
        } else {
          doc.setFillColor(248, 250, 252);
        }
        doc.rect(14, y, 182, 11, 'F');
        doc.setDrawColor(226, 232, 240);
        doc.line(14, y + 11, 196, y + 11);

        doc.setTextColor(71, 85, 105);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9.5);
        doc.text(pdfText(row[0]), 19, y + 7);

        doc.setTextColor(15, 23, 42);
        doc.setFont('helvetica', 'bold');
        doc.text(pdfText(row[1]), 191, y + 7, { align: 'right' });
        y += 11;
      });

      // Total Paid Highlight Box
      y += 6;
      doc.setFillColor(236, 253, 245);
      doc.setDrawColor(16, 185, 129);
      doc.roundedRect(14, y, 182, 18, 3, 3, 'FD');
      doc.setTextColor(6, 95, 70);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.text('MONTANT TOTAL ENCAISSÉ', 20, y + 11);
      doc.setFontSize(15);
      doc.text(pdfText(formatGNF(p.amount)), 190, y + 11.5, { align: 'right' });

      // Official Stamp "PAYÉ"
      const stampX = 48;
      const stampY = y + 46;
      doc.setDrawColor(5, 150, 105);
      doc.setLineWidth(1.2);
      doc.roundedRect(stampX - 22, stampY - 11, 44, 18, 2, 2, 'S');
      doc.setLineWidth(0.4);
      doc.roundedRect(stampX - 20, stampY - 9, 40, 14, 1.5, 1.5, 'S');
      doc.setTextColor(5, 150, 105);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(18);
      doc.text('PAYÉ', stampX, stampY + 1.5, { align: 'center' });
      doc.setFontSize(7);
      doc.text(pdfText(formatDateFR(p.date)), stampX, stampY + 6.5, { align: 'center' });

      // Signatory Area
      doc.setTextColor(15, 23, 42);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.text('Pour le Bailleur / L\'Agence,', 140, y + 34);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.text(pdfText(s.signatory || s.agencyName || ''), 140, y + 42);
      doc.setDrawColor(148, 163, 184);
      doc.line(140, y + 55, 194, y + 55);
      doc.setFontSize(8);
      doc.setTextColor(100, 116, 139);
      doc.text('Signature & Cachet', 140, y + 60);

      // Legal Footer
      doc.setDrawColor(226, 232, 240);
      doc.line(14, 270, 196, 270);
      doc.setFontSize(8);
      doc.setTextColor(100, 116, 139);
      doc.text(
        pdfText(`Quittance générée par ${s.agencyName || 'ImmoConakry'} - Paiement vérifié via ${p.channel} (Réf: ${p.transactionId}).`),
        105,
        277,
        { align: 'center' }
      );
      doc.text(
        'Ce document vaut quittance de loyer pour la période indiquée, sous réserve d\'encaissement définitif.',
        105,
        282,
        { align: 'center' }
      );

      const safeName = (tenant ? tenant.fullName : 'Locataire').replace(/[^a-zA-Z0-9_-]/g, '_');
      const filename = `Quittance_${p.receiptNo || 'LOYER'}_${safeName}.pdf`;
      doc.save(filename);
      showToast(`Quittance ${p.receiptNo} téléchargée !`);
    } catch (err) {
      console.error('Erreur génération PDF jsPDF :', err);
      if (openFallbackOnError) {
        openReceiptPreviewModal(paymentId);
        showToast('Aperçu quittance ouvert (utilisez Imprimer / Sauvegarder PDF).');
      } else {
        showToast(`Erreur PDF : ${err.message || 'impossible de générer le fichier'}`, true);
      }
    }
  }

  // ==================== EVENT BINDINGS ====================
  function bindEvents() {
    // Bottom Navigation
    document.querySelectorAll('.bottom-nav-item').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Inline Navigation Links
    document.querySelectorAll('[data-nav]').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.nav));
    });

    // Header Settings Shortcut
    document.getElementById('btnOpenSettingsShortcut').addEventListener('click', () => {
      switchTab('maintenance', 'settings');
    });

    // Maintenance Sub-tabs
    document.querySelectorAll('#maintenanceSubTabs .nav-link').forEach(btn => {
      btn.addEventListener('click', () => switchSubTab(btn.dataset.subtab));
    });

    // Quick Actions
    document.getElementById('qaAddTenant').addEventListener('click', () => openTenantModal());
    document.getElementById('qaCollectRent').addEventListener('click', () => openPaymentModal());
    document.getElementById('qaReportIssue').addEventListener('click', () => openMaintenanceModal());
    document.getElementById('btnGenerateMonthlyRent').addEventListener('click', billCurrentMonthRent);

    // Header CTA Buttons
    document.getElementById('btnAddProperty').addEventListener('click', () => openPropertyModal());
    document.getElementById('btnAddTenant').addEventListener('click', () => openTenantModal());
    document.getElementById('btnAddPayment').addEventListener('click', () => openPaymentModal());
    document.getElementById('btnAddMaintenance').addEventListener('click', () => openMaintenanceModal());

    // Filters
    document.getElementById('dashboardMonthFilter').addEventListener('change', renderDashboard);
    document.getElementById('propertySearchInput').addEventListener('input', renderProperties);
    document.getElementById('propertyNeighborhoodFilter').addEventListener('change', renderProperties);
    document.getElementById('propertyStatusFilter').addEventListener('change', renderProperties);
    document.getElementById('tenantSearchInput').addEventListener('input', renderTenants);
    document.getElementById('tenantBalanceFilter').addEventListener('change', renderTenants);
    document.getElementById('paymentChannelFilter').addEventListener('change', renderPayments);
    document.getElementById('paymentMonthFilter').addEventListener('change', renderPayments);
    document.getElementById('ticketStatusFilter').addEventListener('change', renderMaintenanceAndProfitability);
    document.getElementById('ticketCategoryFilter').addEventListener('change', renderMaintenanceAndProfitability);

    // Payment Tenant Select Change
    document.getElementById('payTenantId').addEventListener('change', updatePaymentHintAndAmount);

    // Auto-fill reference helper when switching to Espèces
    document.querySelectorAll('input[name="payChannel"]').forEach(radio => {
      radio.addEventListener('change', () => {
        const txInput = document.getElementById('payTxId');
        if (radio.value === 'Espèces' && !txInput.value.trim()) {
          txInput.value = `CAISSE-${Math.floor(1000 + Math.random() * 9000)}`;
        } else if (radio.value !== 'Espèces' && txInput.value.startsWith('CAISSE-')) {
          txInput.value = '';
        }
      });
    });

    // Submit Property Form
    document.getElementById('propertyForm').addEventListener('submit', e => {
      e.preventDefault();
      const id = document.getElementById('propId').value;
      const data = {
        buildingName: document.getElementById('propBuildingName').value.trim(),
        neighborhood: document.getElementById('propNeighborhood').value,
        type: document.getElementById('propType').value,
        doorNumber: document.getElementById('propDoorNumber').value.trim(),
        rent: Math.max(0, Number(document.getElementById('propRent').value) || 0),
        status: document.getElementById('propStatus').value
      };

      if (id) {
        const idx = state.properties.findIndex(p => p.id === id);
        if (idx !== -1) state.properties[idx] = { ...state.properties[idx], ...data };
        showToast('Bien mis à jour avec succès.');
      } else {
        state.properties.unshift({ id: uid('prop'), ...data });
        showToast('Nouveau bien ajouté.');
      }

      saveState();
      propertyModal.hide();
      renderAll();
    });

    // Submit Tenant Form
    document.getElementById('tenantForm').addEventListener('submit', e => {
      e.preventDefault();
      const id = document.getElementById('tenantId').value;
      const newPropId = document.getElementById('tenantPropertyId').value;
      if (!newPropId) {
        showToast('Veuillez sélectionner une porte.', true);
        return;
      }

      const data = {
        fullName: document.getElementById('tenantFullName').value.trim(),
        phone: normalizeGuineaPhone(document.getElementById('tenantPhone').value),
        propertyId: newPropId,
        entryDate: document.getElementById('tenantEntryDate').value,
        balance: Math.max(0, Number(document.getElementById('tenantBalance').value) || 0)
      };

      if (id) {
        const idx = state.tenants.findIndex(t => t.id === id);
        if (idx !== -1) {
          const oldPropId = state.tenants[idx].propertyId;
          if (oldPropId && oldPropId !== newPropId) {
            const oldProp = getPropertyById(oldPropId);
            if (oldProp) oldProp.status = 'Libre';
          }
          state.tenants[idx] = { ...state.tenants[idx], ...data };
        }
        showToast('Fiche locataire mise à jour.');
      } else {
        state.tenants.unshift({ id: uid('ten'), ...data });
        showToast('Locataire ajouté avec succès.');
      }

      const assignedProp = getPropertyById(newPropId);
      if (assignedProp) assignedProp.status = 'Occupé';

      saveState();
      tenantModal.hide();
      renderAll();
    });

    // Submit Payment Form
    document.getElementById('paymentForm').addEventListener('submit', e => {
      e.preventDefault();
      const tenantId = document.getElementById('payTenantId').value;
      const tenant = getTenantById(tenantId);
      if (!tenant) return;

      const amount = Math.max(0, Number(document.getElementById('payAmount').value) || 0);
      const channel = document.querySelector('input[name="payChannel"]:checked').value;
      const period = document.getElementById('payPeriod').value;
      const date = document.getElementById('payDate').value;
      const transactionId = document.getElementById('payTxId').value.trim();
      const autoPdf = document.getElementById('payAutoPdf').checked;

      const nextNum = 1001 + state.payments.length;
      const year = (date || getTodayStr()).slice(0, 4);
      const payment = {
        id: uid('pay'),
        receiptNo: `QUIT-${year}-${nextNum}`,
        tenantId: tenant.id,
        propertyId: tenant.propertyId,
        period,
        amount,
        channel,
        transactionId,
        date
      };

      // Mise à jour automatique du solde / arriéré du locataire
      tenant.balance = Math.max(0, Number(tenant.balance || 0) - amount);
      state.payments.unshift(payment);

      saveState();
      paymentModal.hide();
      renderAll();
      showToast(`Encaissement de ${formatGNF(amount)} enregistré !`);

      if (autoPdf) {
        generateReceiptPDF(payment.id);
      }
    });

    // Submit Maintenance Form
    document.getElementById('maintenanceForm').addEventListener('submit', e => {
      e.preventDefault();
      const id = document.getElementById('ticketId').value;
      const data = {
        propertyId: document.getElementById('ticketPropertyId').value,
        category: document.getElementById('ticketCategory').value,
        status: document.getElementById('ticketStatus').value,
        description: document.getElementById('ticketDescription').value.trim(),
        cost: Math.max(0, Number(document.getElementById('ticketCost').value) || 0),
        date: document.getElementById('ticketDate').value
      };

      if (id) {
        const idx = state.tickets.findIndex(t => t.id === id);
        if (idx !== -1) state.tickets[idx] = { ...state.tickets[idx], ...data };
        showToast('Ticket mis à jour.');
      } else {
        state.tickets.unshift({ id: uid('tkt'), ...data });
        showToast('Ticket de panne enregistré.');
      }

      saveState();
      maintenanceModal.hide();
      renderAll();
    });

    // Settings Form & Plan Change
    document.getElementById('settingsPlanSelect').addEventListener('change', e => {
      state.settings.planId = e.target.value;
      saveState();
      renderHeaderAndSettings();
      showToast('Forfait SaaS mis à jour.');
    });

    document.getElementById('settingsForm').addEventListener('submit', e => {
      e.preventDefault();
      state.settings.agencyName = document.getElementById('setAgencyName').value.trim();
      state.settings.agencyPhone = normalizeGuineaPhone(document.getElementById('setAgencyPhone').value);
      state.settings.agencyAddress = document.getElementById('setAgencyAddress').value.trim();
      state.settings.orangeMoney = document.getElementById('setOrangeMoney').value.trim();
      state.settings.mtnMomo = document.getElementById('setMtnMomo').value.trim();
      state.settings.signatory = document.getElementById('setSignatory').value.trim();

      saveState();
      renderAll();
      showToast('Paramètres agence & Mobile Money enregistrés.');
    });

    // Export JSON Backup
    document.getElementById('btnExportBackup').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ImmoConakry_Sauvegarde_${getTodayStr()}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('Sauvegarde JSON téléchargée.');
    });

    // Reset Demo Data
    document.getElementById('btnResetDemo').addEventListener('click', () => {
      if (!confirm('Réinitialiser toutes les données avec les données de démonstration Conakry ?')) return;
      state = buildDemoState();
      saveState();
      renderAll();
      showToast('Données de démonstration restaurées.');
    });

    // Delegated Click Actions on Dynamic Cards
    document.getElementById('appMain').addEventListener('click', e => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;
      const id = btn.dataset.id;

      if (action === 'edit-property') {
        openPropertyModal(id);
      } else if (action === 'delete-property') {
        const tenant = getTenantForProperty(id);
        if (tenant) {
          showToast(`Impossible : porte occupée par ${tenant.fullName}.`, true);
          return;
        }
        if (confirm('Supprimer ce bien / porte ?')) {
          state.properties = state.properties.filter(p => p.id !== id);
          saveState();
          renderAll();
          showToast('Bien supprimé.');
        }
      } else if (action === 'edit-tenant') {
        openTenantModal(id);
      } else if (action === 'delete-tenant') {
        const t = getTenantById(id);
        if (!t) return;
        if (confirm(`Supprimer le locataire ${t.fullName} ? La porte redeviendra Libre.`)) {
          const prop = getPropertyById(t.propertyId);
          if (prop) prop.status = 'Libre';
          state.tenants = state.tenants.filter(x => x.id !== id);
          saveState();
          renderAll();
          showToast('Locataire supprimé.');
        }
      } else if (action === 'whatsapp-tenant') {
        sendWhatsAppReminder(id);
      } else if (action === 'pay-tenant') {
        openPaymentModal(id);
      } else if (action === 'pdf-receipt') {
        generateReceiptPDF(id, true);
      } else if (action === 'preview-receipt') {
        openReceiptPreviewModal(id);
      } else if (action === 'delete-payment') {
        if (confirm('Supprimer cet encaissement de l\'historique ?')) {
          state.payments = state.payments.filter(p => p.id !== id);
          saveState();
          renderAll();
          showToast('Encaissement supprimé.');
        }
      } else if (action === 'toggle-ticket') {
        const tkt = state.tickets.find(t => t.id === id);
        if (tkt) {
          tkt.status = tkt.status === 'Résolu' ? 'En cours' : 'Résolu';
          saveState();
          renderAll();
          showToast(`Ticket marqué : ${tkt.status}`);
        }
      } else if (action === 'edit-ticket') {
        openMaintenanceModal(id);
      } else if (action === 'delete-ticket') {
        if (confirm('Supprimer ce ticket de maintenance ?')) {
          state.tickets = state.tickets.filter(t => t.id !== id);
          saveState();
          renderAll();
          showToast('Ticket supprimé.');
        }
      }
    });

    document.getElementById('btnPrintReceiptModal').addEventListener('click', () => {
      window.print();
    });

    document.getElementById('btnRetryDownloadPdf').addEventListener('click', () => {
      if (currentReceiptPaymentId) {
        generateReceiptPDF(currentReceiptPaymentId, false);
      }
    });

    window.addEventListener('online', updateNetworkIndicator);
    window.addEventListener('offline', updateNetworkIndicator);
  }

  // ==================== INIT ====================
  document.addEventListener('DOMContentLoaded', () => {
    propertyModal = new bootstrap.Modal(document.getElementById('propertyModal'));
    tenantModal = new bootstrap.Modal(document.getElementById('tenantModal'));
    paymentModal = new bootstrap.Modal(document.getElementById('paymentModal'));
    maintenanceModal = new bootstrap.Modal(document.getElementById('maintenanceModal'));
    receiptPreviewModal = new bootstrap.Modal(document.getElementById('receiptPreviewModal'));
    appToast = new bootstrap.Toast(document.getElementById('appToast'), { delay: 3200 });

    const curMonth = getCurrentMonthStr();
    document.getElementById('dashboardMonthFilter').value = curMonth;
    document.getElementById('reminderMonthInput').value = curMonth;

    updateNetworkIndicator();
    bindEvents();
    renderAll();
  });
})();
