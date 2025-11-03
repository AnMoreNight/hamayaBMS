// ========================================
// 見積一覧画面 - 動的機能
// ========================================

// グローバル状態管理
let currentFilter = 'all';
let currentSearchTerm = '';
let currentSortKey = 'quotation_date';
let currentSortOrder = 'desc';

// ========================================
// 初期化
// ========================================

document.addEventListener('DOMContentLoaded', function() {
  loadQuotations();
  setupEventListeners();
});

function setupEventListeners() {
  // 検索入力
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', function(e) {
      currentSearchTerm = e.target.value;
      loadQuotations();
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
      loadQuotations();
    });
  });
}

// ========================================
// データ読み込みと表示
// ========================================

function loadQuotations() {
  let quotations = getQuotations();

  // データエンリッチ（顧客名と案件名を結合）
  quotations = quotations.map(enrichQuotationData);

  // 検索フィルタ
  if (currentSearchTerm) {
    quotations = searchData(quotations, currentSearchTerm, [
      'quotation_number', 'title', 'customer_name', 'project_name'
    ]);
  }

  // ステータスフィルタ
  if (currentFilter !== 'all') {
    quotations = filterData(quotations, 'status', currentFilter);
  }

  // ソート
  quotations = sortData(quotations, currentSortKey, currentSortOrder);

  // テーブル描画
  renderQuotationsTable(quotations);

  // 件数表示
  updateResultCount(quotations.length);

  // フィルタタブのカウント更新
  updateFilterTabCounts();
}

/**
 * 見積データを拡張（顧客名と案件名を追加）
 */
function enrichQuotationData(quotation) {
  const customer = getCustomer(quotation.customer_id);
  const project = quotation.project_id ? getProject(quotation.project_id) : null;

  return {
    ...quotation,
    customer_name: customer ? customer.name : '不明',
    project_name: project ? project.name : '-'
  };
}

/**
 * 見積テーブルを描画
 */
function renderQuotationsTable(quotations) {
  const tbody = document.getElementById('quotations-tbody');
  if (!tbody) return;

  if (quotations.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="8" style="text-align: center; padding: var(--spacing-xl); color: var(--text-muted);">
          見積がありません
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = quotations.map(quotation => {
    const isExpiringSoon = checkExpiringQuotation(quotation);
    const rowClass = isExpiringSoon ? 'row-warning' : '';

    return `
      <tr class="clickable-row ${rowClass}" onclick="viewQuotationDetail(${quotation.id})">
        <td><strong>${escapeHtml(quotation.quotation_number)}</strong></td>
        <td>${escapeHtml(quotation.customer_name)}</td>
        <td>${escapeHtml(quotation.title)}</td>
        <td>${formatDate(quotation.quotation_date)}</td>
        <td>
          ${formatDate(quotation.valid_until)}
          ${isExpiringSoon ? '<span style="color: var(--status-warning); font-size: 12px;"> ⚠️</span>' : ''}
        </td>
        <td style="text-align: right; font-weight: 600;">${formatCurrencyShort(quotation.total_amount)}</td>
        <td style="text-align: center;">
          ${getQuotationStatusBadge(quotation.status)}
        </td>
        <td style="text-align: center;">
          <button
            class="btn btn-icon btn-sm"
            onclick="event.stopPropagation(); deleteQuotationConfirm(${quotation.id})"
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
 * 有効期限が近い見積をチェック
 */
function checkExpiringQuotation(quotation) {
  if (quotation.status !== 'submitted') return false;

  const now = new Date();
  const validUntil = new Date(quotation.valid_until);
  const daysRemaining = Math.floor((validUntil - now) / (1000 * 60 * 60 * 24));

  return daysRemaining <= 7 && daysRemaining >= 0;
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
  const quotations = getQuotations();
  const counts = {
    all: quotations.length,
    draft: quotations.filter(q => q.status === 'draft').length,
    submitted: quotations.filter(q => q.status === 'submitted').length,
    accepted: quotations.filter(q => q.status === 'accepted').length,
    rejected: quotations.filter(q => q.status === 'rejected').length,
    expired: quotations.filter(q => q.status === 'expired').length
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
// CRUD操作
// ========================================

/**
 * 新規見積作成フォームを表示
 */
function showNewQuotationForm() {
  const customers = getCustomers();

  if (customers.length === 0) {
    alert('顧客が登録されていません。先に顧客を登録してください。');
    return;
  }

  // 簡易的なプロンプトベースの入力（実運用ではモーダルフォームを使用）
  const customerName = prompt('顧客名を入力してください');
  if (!customerName) return;

  const customer = customers.find(c => c.name.includes(customerName));
  if (!customer) {
    alert('顧客が見つかりません');
    return;
  }

  const title = prompt('件名を入力してください');
  if (!title) return;

  const amountStr = prompt('見積金額を入力してください（例: 10000000）');
  if (!amountStr) return;

  const amount = parseInt(amountStr);
  if (isNaN(amount) || amount <= 0) {
    alert('正しい金額を入力してください');
    return;
  }

  // 有効期限（30日後がデフォルト）
  const quotationDate = new Date();
  const validUntil = new Date();
  validUntil.setDate(validUntil.getDate() + 30);

  // 見積データ作成
  const newQuotation = {
    customer_id: customer.id,
    project_id: null,
    title: title,
    quotation_date: quotationDate.toISOString().split('T')[0],
    valid_until: validUntil.toISOString().split('T')[0],
    total_amount: amount,
    status: 'draft',
    assignee_id: 1, // デフォルト担当者
    items: [
      {
        id: 1,
        item_name: title,
        quantity: 1,
        unit: '式',
        unit_price: amount,
        amount: amount,
        notes: ''
      }
    ],
    notes: ''
  };

  // データ保存
  const saved = saveQuotation(newQuotation);

  if (saved) {
    alert(`見積 ${saved.quotation_number} を作成しました`);
    loadQuotations();
  } else {
    alert('見積の作成に失敗しました');
  }
}

/**
 * 見積詳細を表示
 */
function viewQuotationDetail(quotationId) {
  // 実際の実装では詳細画面に遷移
  // ここでは簡易的にアラート表示
  const quotation = getQuotation(quotationId);
  if (!quotation) {
    alert('見積が見つかりません');
    return;
  }

  const enriched = enrichQuotationData(quotation);

  alert(
    `見積詳細\n\n` +
    `見積番号: ${quotation.quotation_number}\n` +
    `顧客: ${enriched.customer_name}\n` +
    `件名: ${quotation.title}\n` +
    `見積日: ${formatDate(quotation.quotation_date)}\n` +
    `有効期限: ${formatDate(quotation.valid_until)}\n` +
    `金額: ${formatCurrency(quotation.total_amount)}\n` +
    `ステータス: ${getStatusLabel(quotation.status)}`
  );
}

/**
 * 見積削除（確認付き）
 */
function deleteQuotationConfirm(quotationId) {
  const quotation = getQuotation(quotationId);
  if (!quotation) {
    alert('見積が見つかりません');
    return;
  }

  const confirmed = confirm(
    `見積 ${quotation.quotation_number} を削除しますか？\n\n` +
    `件名: ${quotation.title}\n` +
    `この操作は取り消せません。`
  );

  if (confirmed) {
    deleteQuotation(quotationId);
    alert('見積を削除しました');
    loadQuotations();
  }
}

/**
 * ステータスラベルを取得
 */
function getStatusLabel(status) {
  const statusMap = {
    draft: '下書き',
    submitted: '提出済',
    accepted: '受注',
    rejected: '失注',
    expired: '期限切れ'
  };
  return statusMap[status] || status;
}
