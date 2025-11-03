// ========================================
// HAMAYA モックシステム - ユーティリティ
// ========================================

// ========================================
// 日付フォーマット
// ========================================

/**
 * 日付を YYYY/MM/DD 形式にフォーマット
 */
function formatDate(dateString) {
  if (!dateString) return '-';
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}/${month}/${day}`;
}

/**
 * 日付を YYYY年MM月DD日 形式にフォーマット
 */
function formatDateJa(dateString) {
  if (!dateString) return '-';
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  return `${year}年${month}月${day}日`;
}

/**
 * 相対時間を表示（例: 2時間前、3日前）
 */
function formatRelativeTime(dateString) {
  if (!dateString) return '-';

  const now = new Date();
  const date = new Date(dateString);
  const diffMs = now - date;
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);

  if (diffSec < 60) return 'たった今';
  if (diffMin < 60) return `${diffMin}分前`;
  if (diffHour < 24) return `${diffHour}時間前`;
  if (diffDay < 30) return `${diffDay}日前`;
  if (diffDay < 365) return `${Math.floor(diffDay / 30)}ヶ月前`;
  return `${Math.floor(diffDay / 365)}年前`;
}

// ========================================
// 金額フォーマット
// ========================================

/**
 * 金額を ¥1,234,567 形式にフォーマット
 */
function formatCurrency(amount) {
  if (amount === null || amount === undefined) return '-';
  return '¥' + Number(amount).toLocaleString('ja-JP');
}

/**
 * 金額を ¥12.3M などの短縮形にフォーマット
 */
function formatCurrencyShort(amount) {
  if (amount === null || amount === undefined) return '-';

  if (amount >= 100000000) {
    return '¥' + (amount / 100000000).toFixed(1) + '億';
  } else if (amount >= 10000000) {
    return '¥' + (amount / 10000000).toFixed(1) + '千万';
  } else if (amount >= 1000000) {
    return '¥' + (amount / 1000000).toFixed(1) + 'M';
  } else if (amount >= 1000) {
    return '¥' + (amount / 1000).toFixed(0) + 'K';
  } else {
    return '¥' + amount.toLocaleString('ja-JP');
  }
}

// ========================================
// ステータス表示
// ========================================

/**
 * 案件ステータスのバッジHTMLを生成
 */
function getProjectStatusBadge(status) {
  const statusMap = {
    planning: { label: '計画中', class: 'badge-warning' },
    in_progress: { label: '進行中', class: 'badge-primary' },
    completed: { label: '完了', class: 'badge-success' },
    on_hold: { label: '保留', class: 'badge-secondary' },
    cancelled: { label: 'キャンセル', class: 'badge-danger' }
  };

  const info = statusMap[status] || { label: status, class: 'badge-secondary' };
  return `<span class="badge ${info.class}">${info.label}</span>`;
}

/**
 * 契約ステータスのバッジHTMLを生成
 */
function getContractStatusBadge(status) {
  const statusMap = {
    draft: { label: '下書き', class: 'badge-secondary' },
    signed: { label: '締結済み', class: 'badge-success' },
    amending: { label: '変更契約中', class: 'badge-warning' },
    completed: { label: '完了', class: 'badge-info' }
  };

  const info = statusMap[status] || { label: status, class: 'badge-secondary' };
  return `<span class="badge ${info.class}">${info.label}</span>`;
}

/**
 * 見積ステータスのバッジHTMLを生成
 */
function getQuotationStatusBadge(status) {
  const statusMap = {
    draft: { label: '下書き', class: 'badge-secondary' },
    submitted: { label: '提出済', class: 'badge-warning' },
    accepted: { label: '受注', class: 'badge-success' },
    rejected: { label: '失注', class: 'badge-danger' },
    expired: { label: '期限切れ', class: 'badge-dark' }
  };

  const info = statusMap[status] || { label: status, class: 'badge-secondary' };
  return `<span class="badge ${info.class}">${info.label}</span>`;
}

/**
 * 請求ステータスのバッジHTMLを生成
 */
function getInvoiceStatusBadge(status) {
  const statusMap = {
    draft: { label: '下書き', class: 'badge-secondary' },
    issued: { label: '発行済', class: 'badge-primary' },
    paid: { label: '入金済', class: 'badge-success' },
    overdue: { label: '期日超過', class: 'badge-danger' }
  };

  const info = statusMap[status] || { label: status, class: 'badge-secondary' };
  return `<span class="badge ${info.class}">${info.label}</span>`;
}

/**
 * 納品ステータスのバッジHTMLを生成
 */
function getDeliveryStatusBadge(status) {
  const statusMap = {
    scheduled: { label: '予定', class: 'badge-info' },
    delivered: { label: '納品済', class: 'badge-warning' },
    invoiced: { label: '請求済', class: 'badge-success' }
  };

  const info = statusMap[status] || { label: status, class: 'badge-secondary' };
  return `<span class="badge ${info.class}">${info.label}</span>`;
}

/**
 * 顧客タイプのバッジHTMLを生成
 */
function getCustomerTypeBadge(type) {
  const typeMap = {
    individual: { label: '個人', class: 'badge-info' },
    company: { label: '法人', class: 'badge-primary' }
  };

  const info = typeMap[type] || { label: type, class: 'badge-secondary' };
  return `<span class="badge ${info.class}">${info.label}</span>`;
}

/**
 * 顧客ランクのバッジHTMLを生成
 */
function getCustomerRankBadge(rank) {
  const rankClass = `rank-${rank.toLowerCase()}`;
  return `<span class="customer-rank ${rankClass}">${rank}</span>`;
}

// ========================================
// 進捗率表示
// ========================================

/**
 * 進捗率バーのHTMLを生成
 */
function getProgressBar(progress) {
  const percentage = Math.min(100, Math.max(0, progress));
  let colorClass = 'progress-low';

  if (percentage >= 75) {
    colorClass = 'progress-high';
  } else if (percentage >= 40) {
    colorClass = 'progress-medium';
  }

  return `
    <div class="progress-bar">
      <div class="progress-fill ${colorClass}" style="width: ${percentage}%"></div>
      <span class="progress-text">${percentage}%</span>
    </div>
  `;
}

// ========================================
// 検索・フィルタ
// ========================================

/**
 * テキスト検索（複数フィールド対応）
 */
function searchData(data, searchTerm, fields) {
  if (!searchTerm || searchTerm.trim() === '') {
    return data;
  }

  const lowerTerm = searchTerm.toLowerCase();

  return data.filter(item => {
    return fields.some(field => {
      const value = getNestedValue(item, field);
      if (value === null || value === undefined) return false;
      return String(value).toLowerCase().includes(lowerTerm);
    });
  });
}

/**
 * ネストされたプロパティの値を取得
 */
function getNestedValue(obj, path) {
  return path.split('.').reduce((current, prop) => current?.[prop], obj);
}

/**
 * フィルタリング（単一条件）
 */
function filterData(data, filterKey, filterValue) {
  if (!filterValue || filterValue === '' || filterValue === 'all') {
    return data;
  }

  return data.filter(item => {
    const value = getNestedValue(item, filterKey);
    return value === filterValue;
  });
}

/**
 * ソート
 */
function sortData(data, sortKey, sortOrder = 'asc') {
  return [...data].sort((a, b) => {
    const aVal = getNestedValue(a, sortKey);
    const bVal = getNestedValue(b, sortKey);

    if (aVal === null || aVal === undefined) return 1;
    if (bVal === null || bVal === undefined) return -1;

    let comparison = 0;

    if (typeof aVal === 'string') {
      comparison = aVal.localeCompare(bVal);
    } else if (typeof aVal === 'number') {
      comparison = aVal - bVal;
    } else if (aVal instanceof Date || !isNaN(Date.parse(aVal))) {
      comparison = new Date(aVal) - new Date(bVal);
    }

    return sortOrder === 'asc' ? comparison : -comparison;
  });
}

// ========================================
// URLパラメータ
// ========================================

/**
 * URLパラメータを取得
 */
function getUrlParameter(name) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(name);
}

/**
 * URLパラメータを設定（ページ遷移なし）
 */
function setUrlParameter(name, value) {
  const url = new URL(window.location);
  url.searchParams.set(name, value);
  window.history.pushState({}, '', url);
}

// ========================================
// データの結合
// ========================================

/**
 * 案件データに顧客情報とユーザー情報を結合
 */
function enrichProjectData(project) {
  const customer = getCustomer(project.customer_id);
  const assignee = getUser(project.assignee_id);

  return {
    ...project,
    customer: customer || { name: '不明' },
    assignee: assignee || { name: '未割当' }
  };
}

/**
 * 契約データに案件・顧客・ユーザー情報を結合
 */
function enrichContractData(contract) {
  const project = getProject(contract.project_id);
  const customer = getCustomer(contract.customer_id);
  const assignee = getUser(contract.assignee_id);

  return {
    ...contract,
    project: project || { name: '不明' },
    customer: customer || { name: '不明' },
    assignee: assignee || { name: '未割当' }
  };
}

/**
 * 顧客データにユーザー情報を結合
 */
function enrichCustomerData(customer) {
  const assignee = getUser(customer.assignee_id);

  return {
    ...customer,
    assignee: assignee || { name: '未割当' }
  };
}

// ========================================
// バリデーション
// ========================================

/**
 * 必須フィールドのバリデーション
 */
function validateRequired(value, fieldName) {
  if (!value || (typeof value === 'string' && value.trim() === '')) {
    return `${fieldName}は必須です`;
  }
  return null;
}

/**
 * メールアドレスのバリデーション
 */
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email && !re.test(email)) {
    return 'メールアドレスの形式が正しくありません';
  }
  return null;
}

/**
 * 電話番号のバリデーション（日本）
 */
function validatePhone(phone) {
  const re = /^[\d-]+$/;
  if (phone && !re.test(phone)) {
    return '電話番号の形式が正しくありません';
  }
  return null;
}

/**
 * 数値のバリデーション
 */
function validateNumber(value, fieldName, min = null, max = null) {
  const num = Number(value);

  if (isNaN(num)) {
    return `${fieldName}は数値で入力してください`;
  }

  if (min !== null && num < min) {
    return `${fieldName}は${min}以上で入力してください`;
  }

  if (max !== null && num > max) {
    return `${fieldName}は${max}以下で入力してください`;
  }

  return null;
}

/**
 * 日付範囲のバリデーション
 */
function validateDateRange(startDate, endDate) {
  if (startDate && endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (start > end) {
      return '開始日は終了日より前である必要があります';
    }
  }
  return null;
}

// ========================================
// DOM操作ヘルパー
// ========================================

/**
 * エスケープHTML（XSS対策）
 */
function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}

/**
 * テーブル行のクリックイベントを設定
 */
function makeRowClickable(row, url) {
  row.style.cursor = 'pointer';
  row.addEventListener('click', (e) => {
    // ボタンクリック時は無視
    if (e.target.closest('button') || e.target.closest('.icon-button')) {
      return;
    }
    window.location.href = url;
  });
}

/**
 * モーダルを表示
 */
function showModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.style.display = 'flex';
  }
}

/**
 * モーダルを非表示
 */
function hideModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.style.display = 'none';
  }
}

/**
 * 確認ダイアログ
 */
function confirmAction(message) {
  return confirm(message);
}

/**
 * 成功メッセージ表示
 */
function showSuccessMessage(message) {
  alert(message);
}

/**
 * エラーメッセージ表示
 */
function showErrorMessage(message) {
  alert('エラー: ' + message);
}

// ========================================
// 統計計算
// ========================================

/**
 * ステータス別にカウント
 */
function countByStatus(data, statusField) {
  return data.reduce((acc, item) => {
    const status = item[statusField];
    acc[status] = (acc[status] || 0) + 1;
    return acc;
  }, {});
}

/**
 * 合計金額を計算
 */
function calculateTotalAmount(data, amountField) {
  return data.reduce((sum, item) => sum + (Number(item[amountField]) || 0), 0);
}

/**
 * 平均値を計算
 */
function calculateAverage(data, field) {
  if (data.length === 0) return 0;
  const sum = data.reduce((acc, item) => acc + (Number(item[field]) || 0), 0);
  return sum / data.length;
}
