// ========================================
// 案件一覧画面 - JavaScript
// ========================================

let currentFilter = 'all';
let currentSearchTerm = '';
let currentSortKey = 'updated_at';
let currentSortOrder = 'desc';

// ========================================
// ページ初期化
// ========================================

document.addEventListener('DOMContentLoaded', function() {
  loadProjects();
  setupEventListeners();
});

// ========================================
// イベントリスナーの設定
// ========================================

function setupEventListeners() {
  // 検索ボックス
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', function(e) {
      currentSearchTerm = e.target.value;
      loadProjects();
    });
  }

  // フィルタタブ
  document.querySelectorAll('[data-filter]').forEach(tab => {
    tab.addEventListener('click', function() {
      document.querySelectorAll('[data-filter]').forEach(t => t.classList.remove('active'));
      this.classList.add('active');
      currentFilter = this.getAttribute('data-filter');
      loadProjects();
    });
  });
}

// ========================================
// 案件の読み込みと表示
// ========================================

function loadProjects() {
  let projects = getProjects();

  // 検索フィルタ
  if (currentSearchTerm) {
    projects = searchData(projects, currentSearchTerm, [
      'name',
      'project_number',
      'location',
      'description'
    ]);
  }

  // ステータスフィルタ
  if (currentFilter !== 'all') {
    projects = filterData(projects, 'status', currentFilter);
  }

  // ソート
  projects = sortData(projects, currentSortKey, currentSortOrder);

  // テーブル表示
  renderProjectsTable(projects);

  // 件数表示を更新
  updateResultCount(projects.length);
}

// ========================================
// 案件テーブルのレンダリング
// ========================================

function renderProjectsTable(projects) {
  const tbody = document.getElementById('projects-tbody');
  if (!tbody) return;

  tbody.innerHTML = '';

  if (projects.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" style="text-align: center; padding: 40px; color: var(--grey-500);">
          <span class="material-icons" style="font-size: 48px; display: block; margin-bottom: 16px;">search_off</span>
          該当する案件が見つかりません
        </td>
      </tr>
    `;
    return;
  }

  projects.forEach(project => {
    const enriched = enrichProjectData(project);

    const tr = document.createElement('tr');
    tr.className = 'project-row';
    tr.style.cursor = 'pointer';
    tr.onclick = (e) => {
      // ボタンクリック時は無視
      if (e.target.closest('button') || e.target.closest('.icon-button')) {
        return;
      }
      window.location.href = `project-detail.html?id=${project.id}`;
    };

    tr.innerHTML = `
      <td>
        <div class="project-cell-main">
          <span class="material-icons" style="font-size: 18px; color: #F59E0B;">construction</span>
          <strong>${escapeHtml(project.name)}</strong>
        </div>
        <div class="project-cell-sub">${escapeHtml(project.project_number)}</div>
        <div class="project-cell-meta">
          <span class="material-icons" style="font-size: 14px;">location_on</span>
          <span>${escapeHtml(project.location || '-')}</span>
        </div>
      </td>
      <td>${escapeHtml(enriched.customer.name)}</td>
      <td>${getProjectStatusBadge(project.status)}</td>
      <td>
        <div style="margin-bottom: 4px;">${formatDate(project.start_date)} 〜 ${formatDate(project.end_date)}</div>
        <div style="font-size: 12px; color: var(--grey-500);">予算: ${formatCurrency(project.budget)}</div>
      </td>
      <td>
        ${getProgressBar(project.progress)}
      </td>
      <td>
        <button class="icon-button" onclick="event.stopPropagation(); showProjectMenu(event, ${project.id})">
          <span class="material-icons">more_vert</span>
        </button>
      </td>
    `;

    tbody.appendChild(tr);
  });
}

// ========================================
// 結果件数の更新
// ========================================

function updateResultCount(count) {
  const countElement = document.getElementById('result-count');
  if (countElement) {
    countElement.textContent = `${count}件`;
  }
}

// ========================================
// 案件メニュー表示
// ========================================

function showProjectMenu(event, projectId) {
  event.stopPropagation();

  const actions = [
    { label: '詳細を見る', action: () => location.href = `project-detail.html?id=${projectId}` },
    { label: '編集', action: () => showEditProject Form(projectId) },
    { label: '削除', action: () => deleteProjectConfirm(projectId) }
  ];

  const menu = actions.map(a => a.label).join('\n');
  const choice = prompt(`案件アクション:\n\n${menu}\n\n番号を入力してください (1-${actions.length}):`);

  const index = parseInt(choice) - 1;
  if (index >= 0 && index < actions.length) {
    actions[index].action();
  }
}

// ========================================
// 新規案件作成
// ========================================

function showNewProjectForm() {
  const name = prompt('案件名:');
  if (!name) return;

  const customers = getCustomers();
  const customerList = customers.map((c, i) => `${i + 1}. ${c.name}`).join('\n');
  const customerChoice = prompt(`顧客を選択:\n\n${customerList}\n\n番号を入力:`);
  const customerIndex = parseInt(customerChoice) - 1;

  if (customerIndex < 0 || customerIndex >= customers.length) {
    alert('無効な顧客選択です');
    return;
  }

  const customerId = customers[customerIndex].id;

  const location = prompt('所在地:') || '';
  const description = prompt('説明:') || '';
  const budget = parseFloat(prompt('予算 (円):') || '0');

  const users = getUsers();
  const userList = users.map((u, i) => `${i + 1}. ${u.name}`).join('\n');
  const userChoice = prompt(`担当者を選択:\n\n${userList}\n\n番号を入力:`);
  const userIndex = parseInt(userChoice) - 1;

  if (userIndex < 0 || userIndex >= users.length) {
    alert('無効な担当者選択です');
    return;
  }

  const assigneeId = users[userIndex].id;

  const project = {
    name,
    customer_id: customerId,
    status: 'planning',
    start_date: new Date().toISOString().split('T')[0],
    end_date: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    budget,
    actual_cost: 0,
    assignee_id: assigneeId,
    progress: 0,
    location,
    description
  };

  saveProject(project);
  alert('案件を作成しました');
  loadProjects();
}

// ========================================
// 案件編集
// ========================================

function showEditProjectForm(projectId) {
  alert('編集機能は準備中です');
}

// ========================================
// 案件削除
// ========================================

function deleteProjectConfirm(projectId) {
  const project = getProject(projectId);
  if (!project) return;

  if (confirm(`案件「${project.name}」を削除しますか？`)) {
    deleteProject(projectId);
    alert('案件を削除しました');
    loadProjects();
  }
}
