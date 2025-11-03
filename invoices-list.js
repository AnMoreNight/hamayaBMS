// ========================================
// 請求一覧画面 - 動的機能
// ========================================

// グローバル状態管理
let currentFilter = 'all';
let currentSearchTerm = '';
let currentSortKey = 'invoice_date';
let currentSortOrder = 'desc';

// ========================================
// 初期化
// ========================================

document.addEventListener('DOMContentLoaded', function() {
  loadInvoices();
  loadUnbilledDeliveries();
  showInvoiceAlerts();
  setupEventListeners();
});

function setupEventListeners() {
  // 検索入力
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', function(e) {
      currentSearchTerm = e.target.value;
      loadInvoices();
    });
  }

  // フィルタタブ
  const filterTabs = document.querySelectorAll('.filter-tab');
  filterTabs.forEach(tab => {
    tab.addEventListener('click', function() {
      // アクティブクラスの切り替え
      filterTabs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');

      // フィルタ適用
      currentFilter = this.dataset.filter;
      loadInvoices();
    });
  });
}

// ========================================
// データ読み込みと表示
// ========================================

function loadInvoices() {
  let invoices = getInvoices();

  // データエンリッチ（顧客名を結合）
  invoices = invoices.map(enrichInvoiceData);

  // 検索フィルタ
  if (currentSearchTerm) {
    invoices = searchData(invoices, currentSearchTerm, [
      'invoice_number', 'title', 'customer_name'
    ]);
  }

  // ステータスフィルタ
  if (currentFilter !== 'all') {
    invoices = filterData(invoices, 'status', currentFilter);
  }

  // ソート
  invoices = sortData(invoices, currentSortKey, currentSortOrder);

  // テーブル描画
  renderInvoicesTable(invoices);

  // 件数表示
  updateResultCount(invoices.length);

  // フィルタタブのカウント更新
  updateFilterTabCounts();
}

/**
 * 請求データを拡張（顧客名と期日超過日数を追加）
 */
function enrichInvoiceData(invoice) {
  const customer = getCustomer(invoice.customer_id);

  // 期日超過日数を計算
  let daysOverdue = 0;
  if (invoice.status === 'overdue' || invoice.status === 'issued') {
    const now = new Date();
    const dueDate = new Date(invoice.due_date);
    if (now > dueDate) {
      daysOverdue = Math.floor((now - dueDate) / (1000 * 60 * 60 * 24));
    }
  }

  return {
    ...invoice,
    customer_name: customer ? customer.name : '不明',
    days_overdue: daysOverdue
  };
}

/**
 * 請求テーブルを描画
 */
function renderInvoicesTable(invoices) {
  const tbody = document.getElementById('invoices-tbody');
  if (!tbody) return;

  if (invoices.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="8" style="text-align: center; padding: var(--spacing-xl); color: var(--text-muted);">
          請求がありません
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = invoices.map(invoice => {
    const isOverdue = invoice.status === 'overdue' || (invoice.status === 'issued' && invoice.days_overdue > 0);
    const rowClass = isOverdue ? 'row-danger' : '';

    const overdueWarning = isOverdue ? `<span style="color: var(--status-danger); font-size: 12px;"> ⚠️ ${invoice.days_overdue}日超過</span>` : '';

    return `
      <tr class="clickable-row ${rowClass}" onclick="viewInvoiceDetail(${invoice.id})">
        <td><strong>${escapeHtml(invoice.invoice_number)}</strong></td>
        <td>
          ${escapeHtml(invoice.customer_name)}
          ${isOverdue ? ' <span style="color: var(--status-danger);">⚠️</span>' : ''}
        </td>
        <td>${escapeHtml(invoice.title)}</td>
        <td>${formatDate(invoice.invoice_date)}</td>
        <td>
          ${formatDate(invoice.due_date)}
          ${overdueWarning}
        </td>
        <td style="text-align: right; font-weight: 600;">${formatCurrencyShort(invoice.total_with_tax)}</td>
        <td style="text-align: center;">
          ${getInvoiceStatusBadge(invoice.status)}
          ${invoice.status === 'paid' ? '<br><span style="font-size: 12px; color: var(--text-muted);">' + formatDate(invoice.payment_date) + '</span>' : ''}
        </td>
        <td style="text-align: center;">
          <button
            class="btn btn-icon btn-sm"
            onclick="event.stopPropagation(); deleteInvoiceConfirm(${invoice.id})"
            title="削除"
          >
            <span class="material-icons" style="font-size: 18px;">delete</span>
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

/**
 * 結果件数を更新
 */
function updateResultCount(count) {
  const resultCount = document.getElementById('result-count');
  if (resultCount) {
    resultCount.textContent = `${count}件`;
  }
}

/**
 * フィルタタブのカウントを更新
 */
function updateFilterTabCounts() {
  const invoices = getInvoices();
  const counts = {
    all: invoices.length,
    draft: invoices.filter(i => i.status === 'draft').length,
    issued: invoices.filter(i => i.status === 'issued').length,
    paid: invoices.filter(i => i.status === 'paid').length,
    overdue: invoices.filter(i => i.status === 'overdue').length
  };

  const filterTabs = document.querySelectorAll('.filter-tab');
  filterTabs.forEach(tab => {
    const filter = tab.dataset.filter;
    const count = counts[filter];
    if (count !== undefined) {
      const currentText = tab.textContent.replace(/\(\d+\)/, '').trim();
      tab.textContent = `${currentText}(${count})`;
    }
  });
}

// ========================================
// アラート機能
// ========================================

/**
 * 請求アラートを表示
 */
function showInvoiceAlerts() {
  const overdueInvoices = getOverdueInvoices();
  const unbilledDeliveries = getUnbilledDeliveries();

  const alertsContainer = document.getElementById('invoice-alerts');
  if (!alertsContainer) return;

  if (overdueInvoices.length === 0 && unbilledDeliveries.length === 0) {
    alertsContainer.innerHTML = '';
    return;
  }

  const alerts = [];

  if (overdueInvoices.length > 0) {
    alerts.push(`
      <div class="alert alert-danger">
        <span class="material-icons" style="vertical-align: middle;">error</span>
        <strong>期日超過:</strong> ${overdueInvoices.length}件の請求が支払期限を過ぎています
        <a href="#" onclick="currentFilter='overdue'; document.querySelector('[data-filter=overdue]').click(); return false;" style="margin-left: 16px;">確認する</a>
      </div>
    `);
  }

  if (unbilledDeliveries.length > 0) {
    alerts.push(`
      <div class="alert alert-warning">
        <span class="material-icons" style="vertical-align: middle;">warning</span>
        <strong>未請求納品:</strong> ${unbilledDeliveries.length}件の納品が未請求です
        <a href="#unbilled-deliveries-list" style="margin-left: 16px;">確認する</a>
      </div>
    `);
  }

  alertsContainer.innerHTML = alerts.join('');
}

/**
 * 未請求納品を読み込んで表示
 */
function loadUnbilledDeliveries() {
  const unbilledDeliveries = getUnbilledDeliveries();
  const enrichedDeliveries = unbilledDeliveries.map(delivery => {
    const customer = getCustomer(delivery.customer_id);
    const project = delivery.project_id ? getProject(delivery.project_id) : null;

    const now = new Date();
    const deliveryDate = new Date(delivery.delivery_date);
    const daysSince = Math.floor((now - deliveryDate) / (1000 * 60 * 60 * 24));

    return {
      ...delivery,
      customer_name: customer ? customer.name : '不明',
      project_name: project ? project.name : '-',
      days_since_delivery: daysSince
    };
  });

  // 日数でソート（古い順）
  enrichedDeliveries.sort((a, b) => b.days_since_delivery - a.days_since_delivery);

  renderUnbilledDeliveries(enrichedDeliveries);

  // 件数表示
  const unbilledCount = document.getElementById('unbilled-count');
  if (unbilledCount) {
    unbilledCount.textContent = `${enrichedDeliveries.length}件`;
  }
}

/**
 * 未請求納品を描画
 */
function renderUnbilledDeliveries(deliveries) {
  const container = document.getElementById('unbilled-deliveries-list');
  if (!container) return;

  if (deliveries.length === 0) {
    container.innerHTML = `
      <div style="padding: var(--spacing-lg); text-align: center; color: var(--text-muted);">
        <span class="material-icons" style="font-size: 48px; opacity: 0.3;">check_circle</span>
        <p style="margin-top: var(--spacing-sm);">未請求納品はありません</p>
      </div>
    `;
    return;
  }

  container.innerHTML = deliveries.map(delivery => {
    const isUrgent = delivery.days_since_delivery >= 7;
    const alertClass = isUrgent ? 'style="border-left: 3px solid var(--status-danger);"' : '';

    return `
      <div class="list-item" ${alertClass}>
        <div class="list-item-content">
          <div class="list-item-title">
            <strong>${escapeHtml(delivery.customer_name)}</strong> - ${escapeHtml(delivery.title)}
            ${isUrgent ? '<span style="color: var(--status-danger);"> ⚠️ 急</span>' : ''}
          </div>
          <div class="list-item-meta">
            <span>納品番号: ${delivery.delivery_number}</span>
            <span>案件: ${escapeHtml(delivery.project_name)}</span>
            <span>納品日: ${formatDate(delivery.delivery_date)} (${delivery.days_since_delivery}日経過)</span>
            <span>金額: ${formatCurrency(delivery.total_amount)}</span>
          </div>
        </div>
        <div class="list-item-actions">
          <button class="btn btn-primary btn-sm" onclick="createInvoiceFromDelivery(${delivery.id})">
            請求書作成
          </button>
        </div>
      </div>
    `;
  }).join('');
}

// ========================================
// CRUD操作
// ========================================

/**
 * 新規請求作成フォームを表示
 */
function showNewInvoiceForm() {
  const unbilledDeliveries = getUnbilledDeliveries();

  if (unbilledDeliveries.length === 0) {
    alert('未請求の納品がありません');
    return;
  }

  // 簡易的な選択（実運用ではモーダルフォームを使用）
  const deliveryList = unbilledDeliveries.map((d, index) => {
    const customer = getCustomer(d.customer_id);
    return `${index + 1}. ${customer ? customer.name : '不明'} - ${d.title} - ${formatCurrency(d.total_amount)}`;
  }).join('\n');

  const indexStr = prompt(`未請求納品を選択してください\n\n${deliveryList}\n\n番号を入力:`);
  if (!indexStr) return;

  const index = parseInt(indexStr) - 1;
  if (index < 0 || index >= unbilledDeliveries.length) {
    alert('無効な番号です');
    return;
  }

  const delivery = unbilledDeliveries[index];
  createInvoiceFromDelivery(delivery.id);
}

/**
 * 納品から請求書を作成
 */
function createInvoiceFromDelivery(deliveryId) {
  const delivery = getDelivery(deliveryId);
  if (!delivery) {
    alert('納品が見つかりません');
    return;
  }

  if (delivery.status === 'invoiced') {
    alert('この納品は既に請求済みです');
    return;
  }

  const customer = getCustomer(delivery.customer_id);
  if (!customer) {
    alert('顧客情報が見つかりません');
    return;
  }

  // 請求日と支払期限
  const invoiceDate = new Date();
  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + 30); // 30日後

  // 税額計算
  const taxAmount = Math.floor(delivery.total_amount * 0.1);
  const totalWithTax = delivery.total_amount + taxAmount;

  // 請求データ作成
  const newInvoice = {
    customer_id: delivery.customer_id,
    title: delivery.title,
    invoice_date: invoiceDate.toISOString().split('T')[0],
    due_date: dueDate.toISOString().split('T')[0],
    payment_due_date: dueDate.toISOString().split('T')[0],
    total_amount: delivery.total_amount,
    tax_amount: taxAmount,
    total_with_tax: totalWithTax,
    status: 'issued',
    delivery_ids: [deliveryId],
    notes: ''
  };

  // データ保存
  const saved = saveInvoice(newInvoice);

  if (saved) {
    // 納品のステータスを更新
    delivery.status = 'invoiced';
    delivery.invoice_id = saved.id;
    saveDelivery(delivery);

    alert(`請求書 ${saved.invoice_number} を作成しました\n金額: ${formatCurrency(totalWithTax)} (税込)`);

    // 画面を再読み込み
    loadInvoices();
    loadUnbilledDeliveries();
    showInvoiceAlerts();
  } else {
    alert('請求書の作成に失敗しました');
  }
}

/**
 * 請求詳細を表示
 */
function viewInvoiceDetail(invoiceId) {
  const invoice = getInvoice(invoiceId);
  if (!invoice) {
    alert('請求が見つかりません');
    return;
  }

  const enriched = enrichInvoiceData(invoice);
  const statusLabel = getStatusLabel(invoice.status);

  const overdueInfo = enriched.days_overdue > 0 ? `\n期日超過: ${enriched.days_overdue}日` : '';
  const paymentInfo = invoice.payment_date ? `\n入金日: ${formatDate(invoice.payment_date)}` : '';

  alert(
    `請求詳細\n\n` +
    `請求番号: ${invoice.invoice_number}\n` +
    `顧客: ${enriched.customer_name}\n` +
    `件名: ${invoice.title}\n` +
    `請求日: ${formatDate(invoice.invoice_date)}\n` +
    `支払期限: ${formatDate(invoice.due_date)}${overdueInfo}\n` +
    `金額(税込): ${formatCurrency(invoice.total_with_tax)}\n` +
    `ステータス: ${statusLabel}${paymentInfo}`
  );
}

/**
 * 請求削除（確認付き）
 */
function deleteInvoiceConfirm(invoiceId) {
  const invoice = getInvoice(invoiceId);
  if (!invoice) {
    alert('請求が見つかりません');
    return;
  }

  const confirmed = confirm(
    `請求 ${invoice.invoice_number} を削除しますか？\n\n` +
    `件名: ${invoice.title}\n` +
    `この操作は取り消せません。`
  );

  if (confirmed) {
    // 関連する納品のステータスをリセット
    if (invoice.delivery_ids && invoice.delivery_ids.length > 0) {
      invoice.delivery_ids.forEach(deliveryId => {
        const delivery = getDelivery(deliveryId);
        if (delivery) {
          delivery.status = 'delivered';
          delivery.invoice_id = null;
          saveDelivery(delivery);
        }
      });
    }

    deleteInvoice(invoiceId);
    alert('請求を削除しました');

    // 画面を再読み込み
    loadInvoices();
    loadUnbilledDeliveries();
    showInvoiceAlerts();
  }
}

/**
 * ステータスラベルを取得
 */
function getStatusLabel(status) {
  const statusMap = {
    draft: '下書き',
    issued: '発行済',
    paid: '入金済',
    overdue: '期日超過'
  };
  return statusMap[status] || status;
}
