# HAMAYA システム - 動的モックプロトタイプ

建材会社向け業務管理システムのHTMLプロトタイプです。
**LocalStorageを使ってデータを管理し、ブラウザだけで動作する完全なモックシステムです。**

## 🎯 目的

- **社内デモ・プレゼンテーション用**: 実際の画面フローを体験可能
- **画面仕様の確認・レビュー**: デザインと操作性を確認
- **ユーザー体験のテスト**: 実際のデータで操作感をテスト
- **開発前の要件確認**: 機能と画面遷移を事前検証

## ✨ 特徴

- ✅ **サーバー不要**: HTMLファイルをブラウザで開くだけで動作
- ✅ **データ永続化**: LocalStorageでデータを保存（リロードしても残る）
- ✅ **CRUD操作**: データの作成・読み取り・更新・削除が可能
- ✅ **検索・フィルタ**: リアルタイム検索とステータスフィルタリング
- ✅ **ページ間連携**: 一覧から詳細へのシームレスな遷移
- ✅ **サンプルデータ**: 10件の顧客、10件の案件、5件の契約を自動生成

## 🚀 使い方

### 1. ファイルを開く

**方法1: Finderから直接開く（最も簡単）**
1. Finderで `/Users/dw1002/projects/hamaya-test/prototype/` フォルダを開く
2. `index.html` をダブルクリック
3. デフォルトのブラウザで画面が開きます

**方法2: ターミナルから開く**
```bash
cd /Users/dw1002/projects/hamaya-test/prototype
open index.html  # Mac
start index.html # Windows
```

**方法3: ブラウザに直接ドラッグ&ドロップ**
- `index.html` をブラウザウィンドウにドラッグ&ドロップ

### 2. 初回ロード時の動作

初回ロード時に、以下のサンプルデータが**自動的にLocalStorageに保存**されます：

| エンティティ | 件数 | 内容 |
|-------------|------|------|
| **顧客** | 10件 | 個人・法人、A/B/Cランク |
| **案件** | 10件 | 計画中・進行中・完了 |
| **契約** | 5件 | 下書き・締結済み・完了 |
| **ユーザー** | 5件 | 営業・施工管理・経理 |

### 3. データの確認方法

ブラウザの開発者ツールで、LocalStorageを確認できます：

1. `F12` または `Cmd + Option + I` で開発者ツールを開く
2. `Application` タブ > `Local Storage` > `file://` を選択
3. 以下のキーが表示されます：
   - `hamaya_customers` - 顧客データ
   - `hamaya_projects` - 案件データ
   - `hamaya_contracts` - 契約データ
   - `hamaya_users` - ユーザーデータ
   - `hamaya_initialized` - 初期化フラグ

### 4. 画面ナビゲーション

| 画面 | ファイル | 動的 | 機能 |
|------|----------|------|------|
| ダッシュボード | `index.html` | ✅ | KPI表示、最近の案件 |
| 案件一覧 | `projects.html` | ✅ | 検索、フィルタ、CRUD |
| 案件詳細 | `project-detail.html` | 📄 | 静的表示 |
| 顧客一覧 | `customers.html` | 📄 | 静的表示 |
| 顧客詳細 | `customer-detail.html` | 📄 | 静的表示 |
| 契約一覧 | `contracts.html` | 📄 | 静的表示 |
| 契約詳細 | `contract-detail.html` | 📄 | 静的表示 |

※ ✅ = 動的（データ連携）、📄 = 静的HTML

## 📁 ファイル構成

```
prototype/
├── README.md                    # このファイル
│
├── data.js                      # ⭐ データ管理（LocalStorage CRUD）
├── utils.js                     # ⭐ ユーティリティ関数（フォーマット、検索、フィルタ）
├── styles.css                   # 共通スタイル
│
├── index.html                   # ✅ ダッシュボード（動的）
├── projects.html                # ✅ 案件一覧（動的）
├── projects-list.js             # ⭐ 案件一覧用スクリプト
├── project-detail.html          # 📄 案件詳細（静的）
│
├── customers.html               # 📄 顧客一覧（静的）
├── customer-detail.html         # 📄 顧客詳細（静的）
│
├── contracts.html               # 📄 契約一覧（静的）
└── contract-detail.html         # 📄 契約詳細（静的）
```

## 🎨 実装状況

### ✅ 完全実装（動的）

#### **ダッシュボード** (`index.html`)

**機能:**
- ✅ KPI表示（LocalStorageから計算）
  - 今月契約額
  - 締結済み契約数
  - 進行中の案件数
  - 登録顧客数
- ✅ 最近の案件リスト（最新3件、リアルタイム更新）
- ✅ ページ間ナビゲーション（サイドバー）

**技術:**
- `data.js` からデータ取得
- `utils.js` で金額フォーマット、日付フォーマット
- 動的HTML生成

#### **案件一覧** (`projects.html`)

**機能:**
- ✅ データ一覧表示（LocalStorageから取得）
- ✅ リアルタイム検索（案件名、顧客名、案件番号、所在地）
- ✅ ステータスフィルタ
  - すべて
  - 計画中 (planning)
  - 進行中 (in_progress)
  - 完了 (completed)
  - 保留 (on_hold)
  - キャンセル (cancelled)
- ✅ 新規作成（簡易版 - プロンプト形式）
- ✅ 削除機能（確認ダイアログ付き）
- ✅ 詳細ページへの遷移（クリック）
- ✅ 結果件数表示

**技術:**
- `projects-list.js` で検索・フィルタロジック
- `enrichProjectData()` で顧客・担当者情報を結合
- 進捗バー表示

### 📄 静的実装（HTMLのみ）

以下の画面は**静的なHTMLファイル**として作成済みです。
同じパターンで動的化可能です。

- 案件詳細 (`project-detail.html`)
- 顧客一覧 (`customers.html`)
- 顧客詳細 (`customer-detail.html`)
- 契約一覧 (`contracts.html`)
- 契約詳細 (`contract-detail.html`)

## 🛠️ 機能詳細

### 案件一覧画面の使い方

#### 1. 検索

検索ボックスに入力すると、リアルタイムでフィルタリングされます。

**検索対象フィールド:**
- 案件名 (`name`)
- 案件番号 (`project_number`)
- 所在地 (`location`)
- 説明 (`description`)

#### 2. フィルタ

ステータスタブをクリックすると、該当するステータスの案件のみ表示されます。

**ステータス:**
- **すべて**: フィルタなし
- **計画中**: まだ着工していない案件
- **進行中**: 現在進行中の案件
- **完了**: 完成済みの案件
- **保留**: 一時停止中の案件
- **キャンセル**: 中止された案件

#### 3. 新規作成

「新規案件」ボタンをクリックすると、以下の情報を入力できます（簡易版）：

1. 案件名
2. 顧客選択（既存顧客から選択）
3. 所在地
4. 説明
5. 予算
6. 担当者選択

作成後、案件番号が自動採番されます（`PRJ-YYYY-NNNN`形式）。

#### 4. 削除

アクションメニュー（...ボタン）から削除を選択すると、確認ダイアログが表示されます。
削除すると、LocalStorageから完全に削除されます。

## 📊 データ構造

### 案件 (Projects)

```javascript
{
  id: 1,
  project_number: 'PRJ-2025-0042',      // 自動採番
  name: '山田様邸 新築工事',
  customer_id: 1,                        // 顧客ID（外部キー）
  status: 'in_progress',                 // ステータス
  start_date: '2025-03-01',              // 開始日
  end_date: '2025-08-31',                // 完了予定日
  budget: 50000000,                      // 予算
  actual_cost: 15000000,                 // 実費
  assignee_id: 1,                        // 担当者ID（外部キー）
  progress: 35,                          // 進捗率（0-100）
  location: '東京都渋谷区神宮前1-1-1',
  description: '木造2階建て住宅の新築工事',
  created_at: '2025-02-01T09:00:00Z',
  updated_at: '2025-03-15T14:00:00Z'
}
```

### 顧客 (Customers)

```javascript
{
  id: 1,
  customer_number: 'CUS-2024-001',       // 自動採番
  name: '山田太郎',
  furigana: 'やまだたろう',
  customer_type: 'individual',           // individual | company
  rank: 'A',                             // A (¥30M+) | B (¥10M+) | C (<¥10M)
  phone: '090-1234-5678',
  email: 'yamada@example.com',
  postal_code: '150-0001',
  prefecture: '東京都',
  city: '渋谷区',
  street: '神宮前1-1-1',
  building: '',
  assignee_id: 1,                        // 担当者ID
  referral_source: 'Web広告',            // 紹介元
  total_sales: 45000000,                 // 累計売上
  project_count: 5,                      // 案件数
  notes: '優良顧客。定期的にリフォーム案件あり。',
  created_at: '2024-01-15T09:00:00Z',
  updated_at: '2025-02-01T14:30:00Z'
}
```

### 契約 (Contracts)

```javascript
{
  id: 1,
  contract_number: 'CON-2025-042',       // 自動採番
  project_id: 1,                         // 案件ID
  customer_id: 1,                        // 顧客ID
  contract_date: '2025-02-28',           // 契約日
  contract_amount: 44500000,             // 契約金額
  start_date: '2025-03-01',              // 工期開始日
  end_date: '2025-08-31',                // 工期完了日
  status: 'signed',                      // draft | signed | amending | completed
  payment_method: '銀行振込',
  warranty_period_years: 2,              // 保証期間（年）
  penalty_rate: 10,                      // 違約金率（%）
  special_notes: '天候不良による工期延長は協議の上決定',
  assignee_id: 1,
  payment_schedules: [                   // 支払スケジュール配列
    {
      id: 1,
      order: 1,
      amount: 13350000,
      percentage: 30,
      timing: '着工時',
      due_date: '2025-03-01',
      status: 'paid',                    // pending | paid
      paid_date: '2025-03-01',
      paid_amount: 13350000
    },
    // ...
  ],
  created_at: '2025-02-28T09:00:00Z',
  updated_at: '2025-03-01T14:30:00Z'
}
```

## 🔧 カスタマイズ・拡張

### 他の画面を動的化する方法

案件一覧と同じパターンで、他の画面も動的化できます。

#### 例: 顧客一覧を動的化

**1. `customers-list.js` を作成:**

```javascript
// customers-list.js
let currentFilter = 'all';
let currentSearchTerm = '';

document.addEventListener('DOMContentLoaded', function() {
  loadCustomers();
  setupEventListeners();
});

function setupEventListeners() {
  // 検索
  const searchInput = document.getElementById('search-input');
  searchInput.addEventListener('input', function(e) {
    currentSearchTerm = e.target.value;
    loadCustomers();
  });

  // フィルタタブ
  document.querySelectorAll('[data-filter]').forEach(tab => {
    tab.addEventListener('click', function() {
      document.querySelectorAll('[data-filter]').forEach(t =>
        t.classList.remove('active')
      );
      this.classList.add('active');
      currentFilter = this.getAttribute('data-filter');
      loadCustomers();
    });
  });
}

function loadCustomers() {
  let customers = getCustomers(); // data.jsの関数

  // 検索
  if (currentSearchTerm) {
    customers = searchData(customers, currentSearchTerm, [
      'name', 'furigana', 'customer_number', 'email', 'phone'
    ]);
  }

  // フィルタ
  if (currentFilter !== 'all') {
    customers = filterData(customers, 'customer_type', currentFilter);
  }

  // テーブル表示
  renderCustomersTable(customers);
}

function renderCustomersTable(customers) {
  const tbody = document.getElementById('customers-tbody');
  tbody.innerHTML = '';

  customers.forEach(customer => {
    const enriched = enrichCustomerData(customer);
    const tr = document.createElement('tr');
    tr.style.cursor = 'pointer';
    tr.onclick = () => location.href = `customer-detail.html?id=${customer.id}`;

    tr.innerHTML = `
      <td>${escapeHtml(customer.name)}</td>
      <td>${getCustomerTypeBadge(customer.customer_type)}</td>
      <td>${getCustomerRankBadge(customer.rank)}</td>
      <td>${formatCurrency(customer.total_sales)}</td>
      <td>${escapeHtml(enriched.assignee.name)}</td>
      <td>
        <button class="icon-button" onclick="event.stopPropagation(); showCustomerMenu(event, ${customer.id})">
          <span class="material-icons">more_vert</span>
        </button>
      </td>
    `;

    tbody.appendChild(tr);
  });
}
```

**2. `customers.html` を更新:**

```html
<head>
  <!-- 既存のCSS、フォント読み込み -->
  <script src="data.js"></script>
  <script src="utils.js"></script>
  <script src="customers-list.js"></script>
</head>

<body>
  <!-- ... -->
  <input type="text" id="search-input" placeholder="検索..." />

  <!-- フィルタタブ -->
  <button class="filter-tab active" data-filter="all">すべて</button>
  <button class="filter-tab" data-filter="individual">個人</button>
  <button class="filter-tab" data-filter="company">法人</button>

  <!-- テーブル -->
  <tbody id="customers-tbody">
    <!-- データは動的に生成されます -->
  </tbody>
</body>
```

### データのリセット

ブラウザのコンソール（F12）で以下を実行すると、全データが初期状態にリセットされます：

```javascript
resetAllData();
```

ページがリロードされ、サンプルデータが再投入されます。

### 新しいサンプルデータの追加

`data.js` の `INITIAL_*` 配列に追加してください：

```javascript
const INITIAL_CUSTOMERS = [
  // 既存のデータ...
  {
    id: 11,
    customer_number: 'CUS-2025-011',
    name: '新規顧客',
    furigana: 'しんきこきゃく',
    customer_type: 'company',
    rank: 'C',
    phone: '03-0000-0000',
    email: 'new@example.com',
    postal_code: '100-0001',
    prefecture: '東京都',
    city: '千代田区',
    street: '丸の内1-1-1',
    building: '',
    assignee_id: 1,
    referral_source: '紹介',
    total_sales: 0,
    project_count: 0,
    notes: '',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];
```

その後、コンソールで `resetAllData()` を実行してください。

## 🎨 デザインシステム

### カラーパレット

| 用途 | カラー | 値 | 用例 |
|------|--------|-----|------|
| プライマリ | 紫 | `#875A7B` | ボタン、リンク、アイコン |
| 成功 | 緑 | `#10B981` | 完了ステータス、入金済み |
| 警告 | オレンジ | `#F59E0B` | 進行中ステータス、入金待ち |
| エラー | 赤 | `#EF4444` | 削除、キャンセル |
| 情報 | 青 | `#3B82F6` | 詳細、通知 |

### 顧客ランクのカラー

| ランク | 条件 | グラデーション |
|--------|------|----------------|
| **A** | ¥30M以上 | ゴールド (#FFD700 → #FFA500) |
| **B** | ¥10M以上 | シルバー (#C0C0C0 → #A8A8A8) |
| **C** | ¥10M未満 | ブルー (#3B82F6 → #2563EB) |

### スペーシング（8pxグリッド）

```css
--spacing-xs: 4px
--spacing-sm: 8px
--spacing-md: 16px
--spacing-lg: 24px
--spacing-xl: 32px
```

### タイポグラフィ

- **フォント**: Noto Sans JP (Google Fonts)
- **サイズ**: 12px 〜 30px
- **ウェイト**: 400 (Regular), 500 (Medium), 700 (Bold)

## 📱 レスポンシブ対応

全画面がレスポンシブデザインに対応しています：

### ブレークポイント

| デバイス | 幅 | 特徴 |
|----------|-----|------|
| **デスクトップ** | 1280px以上 | フル機能表示、サイドバー常時表示 |
| **タブレット** | 768px - 1279px | サイドバー折りたたみ、テーブル横スクロール |
| **モバイル** | ~767px | ハンバーガーメニュー、カード形式表示 |

### 確認方法

Chrome Developer Tools で確認：

1. `F12` で開発者ツールを開く
2. デバイスツールバーアイコン（📱）をクリック
3. 画面サイズを変更して確認

## ⚠️ 制限事項

### 現在の制限

- ❌ **サーバーなし**: バックエンドAPIは存在しません
- ❌ **ユーザー認証なし**: ログイン機能は実装されていません
- ❌ **PDF生成なし**: PDF出力は準備中です
- ❌ **画像アップロードなし**: ファイルアップロードは未実装です
- ❌ **複雑なバリデーション**: フォームバリデーションは基本的なもののみです
- ⚠️ **簡易フォーム**: 新規作成・編集はプロンプト形式（モーダルは準備中）

### ブラウザの制限

- **LocalStorage容量**: 通常5-10MBまで（約5000-10000件のレコード）
- **クロスドメイン**: `file://` プロトコルでは一部制限あり
- **複数タブ共有**: 同じブラウザの複数タブでデータを共有します

## 🔄 今後の拡張案

### Phase 1: 詳細画面の動的化

1. **URLパラメータ対応**:
   ```javascript
   const projectId = getUrlParameter('id');
   const project = getProject(projectId);
   ```

2. **動的データ表示**:
   - 案件詳細、顧客詳細、契約詳細
   - タブコンテンツの動的生成

### Phase 2: UI改善

1. **モーダルフォーム**: より洗練された編集フォーム
2. **バリデーション強化**: 入力チェックとエラー表示
3. **トースト通知**: 操作完了時のフィードバック

### Phase 3: 機能拡張

1. **ページネーション**: 大量データ対応
2. **ソート機能**: カラムヘッダーでソート
3. **エクスポート機能**: CSV/Excel出力
4. **グラフ表示**: Chart.jsを使った売上推移など

## 📞 トラブルシューティング

### Q1. データが表示されない

**確認事項:**
1. ブラウザのコンソール（F12）でエラーを確認
2. LocalStorageが有効か確認（プライベートブラウズモードではOFF）
3. `hamaya_initialized` キーがあるか確認

**解決方法:**
```javascript
// コンソールで実行
resetAllData();
```

### Q2. 検索・フィルタが動作しない

**確認事項:**
1. `projects-list.js` が正しく読み込まれているか
2. コンソールにエラーが出ていないか

**解決方法:**
ブラウザのキャッシュをクリアしてリロード（Cmd + Shift + R）

### Q3. スタイルが崩れる

**確認事項:**
1. `styles.css` が正しく読み込まれているか
2. インターネット接続（Google Fontsの読み込みに必要）

**解決方法:**
- ブラウザのキャッシュをクリア
- 別のブラウザで試す

### Q4. 「すべて」のフィルタで0件と表示される

**原因:**
データが初期化されていない

**解決方法:**
```javascript
resetAllData();
```

## 🐛 既知の問題

- [ ] 新規作成フォームがプロンプト形式（モーダル未実装）
- [ ] 編集機能が準備中
- [ ] ページネーションが静的
- [ ] ソート機能が未実装

## 📧 フィードバック

画面デザイン・機能についてのフィードバックをお願いします：
- ✅ レイアウトは見やすいですか？
- ✅ 色使いは適切ですか？
- ✅ 操作は直感的ですか？
- ✅ 追加・変更してほしい要素はありますか？

---

**作成日**: 2025年11月3日
**バージョン**: 1.0.0
**作成者**: Claude Code
**ライセンス**: 内部使用専用
