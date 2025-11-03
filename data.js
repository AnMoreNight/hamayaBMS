// ========================================
// HAMAYA モックシステム - データ管理
// ========================================

// ========================================
// LocalStorage キー定数
// ========================================
const STORAGE_KEYS = {
  CUSTOMERS: 'hamaya_customers',
  PROJECTS: 'hamaya_projects',
  CONTRACTS: 'hamaya_contracts',
  QUOTATIONS: 'hamaya_quotations',
  INVOICES: 'hamaya_invoices',
  DELIVERIES: 'hamaya_deliveries',
  USERS: 'hamaya_users',
  INITIALIZED: 'hamaya_initialized'
};

// ========================================
// 初期サンプルデータ
// ========================================

const INITIAL_USERS = [
  { id: 1, name: '田中太郎', email: 'tanaka@hamaya.com', role: '営業' },
  { id: 2, name: '鈴木花子', email: 'suzuki@hamaya.com', role: '営業' },
  { id: 3, name: '佐藤次郎', email: 'sato@hamaya.com', role: '施工管理' },
  { id: 4, name: '高橋美咲', email: 'takahashi@hamaya.com', role: '経理' },
  { id: 5, name: '伊藤健一', email: 'ito@hamaya.com', role: '営業' }
];

const INITIAL_CUSTOMERS = [
  {
    id: 1,
    customer_number: 'CUS-2024-001',
    name: '山田太郎',
    furigana: 'やまだたろう',
    customer_type: 'individual',
    rank: 'A',
    phone: '090-1234-5678',
    email: 'yamada@example.com',
    postal_code: '150-0001',
    prefecture: '東京都',
    city: '渋谷区',
    street: '神宮前1-1-1',
    building: '',
    assignee_id: 1,
    referral_source: 'Web広告',
    total_sales: 45000000,
    project_count: 5,
    notes: '優良顧客。定期的にリフォーム案件あり。',
    created_at: '2024-01-15T09:00:00Z',
    updated_at: '2025-02-01T14:30:00Z'
  },
  {
    id: 2,
    customer_number: 'CUS-2024-002',
    name: '佐藤商店',
    furigana: 'さとうしょうてん',
    customer_type: 'company',
    rank: 'B',
    phone: '03-1234-5678',
    email: 'info@sato-shoten.co.jp',
    postal_code: '160-0022',
    prefecture: '東京都',
    city: '新宿区',
    street: '新宿2-2-2',
    building: '新宿ビル3F',
    assignee_id: 2,
    referral_source: '紹介',
    total_sales: 12300000,
    project_count: 2,
    notes: '店舗改装が中心。',
    created_at: '2024-02-10T10:00:00Z',
    updated_at: '2025-01-20T11:00:00Z'
  },
  {
    id: 3,
    customer_number: 'CUS-2024-003',
    name: '田中一郎',
    furigana: 'たなかいちろう',
    customer_type: 'individual',
    rank: 'C',
    phone: '080-2345-6789',
    email: 'tanaka.ichiro@example.com',
    postal_code: '100-0001',
    prefecture: '東京都',
    city: '千代田区',
    street: '丸の内3-3-3',
    building: '',
    assignee_id: 1,
    referral_source: 'チラシ',
    total_sales: 3200000,
    project_count: 1,
    notes: '塗装工事完了。満足度高い。',
    created_at: '2024-03-05T13:00:00Z',
    updated_at: '2025-02-15T09:00:00Z'
  },
  {
    id: 4,
    customer_number: 'CUS-2024-004',
    name: '鈴木建設株式会社',
    furigana: 'すずきけんせつ',
    customer_type: 'company',
    rank: 'A',
    phone: '03-3456-7890',
    email: 'contact@suzuki-kensetsu.co.jp',
    postal_code: '105-0001',
    prefecture: '東京都',
    city: '港区',
    street: '虎ノ門4-4-4',
    building: '虎ノ門タワー10F',
    assignee_id: 5,
    referral_source: '既存顧客',
    total_sales: 38000000,
    project_count: 4,
    notes: '大手建設会社。下請け案件多数。',
    created_at: '2024-01-20T08:00:00Z',
    updated_at: '2025-02-20T16:00:00Z'
  },
  {
    id: 5,
    customer_number: 'CUS-2024-005',
    name: '高橋美咲',
    furigana: 'たかはしみさき',
    customer_type: 'individual',
    rank: 'B',
    phone: '090-3456-7890',
    email: 'misaki.takahashi@example.com',
    postal_code: '141-0001',
    prefecture: '東京都',
    city: '品川区',
    street: '北品川5-5-5',
    building: 'グリーンハイツ201',
    assignee_id: 2,
    referral_source: '紹介',
    total_sales: 15000000,
    project_count: 2,
    notes: 'リフォーム2件完了。次回は増築予定。',
    created_at: '2024-04-12T10:30:00Z',
    updated_at: '2025-01-10T14:00:00Z'
  },
  {
    id: 6,
    customer_number: 'CUS-2024-006',
    name: '伊藤電機',
    furigana: 'いとうでんき',
    customer_type: 'company',
    rank: 'C',
    phone: '042-1234-5678',
    email: 'ito-denki@example.com',
    postal_code: '180-0001',
    prefecture: '東京都',
    city: '武蔵野市',
    street: '吉祥寺6-6-6',
    building: '',
    assignee_id: 3,
    referral_source: 'Web広告',
    total_sales: 5800000,
    project_count: 1,
    notes: '店舗改装1件完了。',
    created_at: '2024-06-01T09:00:00Z',
    updated_at: '2024-12-20T10:00:00Z'
  },
  {
    id: 7,
    customer_number: 'CUS-2024-007',
    name: '渡辺健太',
    furigana: 'わたなべけんた',
    customer_type: 'individual',
    rank: 'A',
    phone: '090-4567-8901',
    email: 'kenta.w@example.com',
    postal_code: '154-0001',
    prefecture: '東京都',
    city: '世田谷区',
    street: '三軒茶屋7-7-7',
    building: '',
    assignee_id: 1,
    referral_source: '紹介',
    total_sales: 52000000,
    project_count: 6,
    notes: '大型案件多数。信頼関係良好。',
    created_at: '2023-11-10T08:00:00Z',
    updated_at: '2025-02-25T15:00:00Z'
  },
  {
    id: 8,
    customer_number: 'CUS-2024-008',
    name: '中村食品',
    furigana: 'なかむらしょくひん',
    customer_type: 'company',
    rank: 'B',
    phone: '03-5678-9012',
    email: 'nakamura-foods@example.com',
    postal_code: '110-0001',
    prefecture: '東京都',
    city: '台東区',
    street: '上野8-8-8',
    building: '上野プラザ2F',
    assignee_id: 2,
    referral_source: 'チラシ',
    total_sales: 18500000,
    project_count: 3,
    notes: '工場改修案件。定期メンテナンス契約あり。',
    created_at: '2024-02-28T11:00:00Z',
    updated_at: '2025-01-15T13:00:00Z'
  },
  {
    id: 9,
    customer_number: 'CUS-2025-009',
    name: '小林雅子',
    furigana: 'こばやしまさこ',
    customer_type: 'individual',
    rank: 'C',
    phone: '080-5678-9012',
    email: 'masako.k@example.com',
    postal_code: '166-0001',
    prefecture: '東京都',
    city: '杉並区',
    street: '阿佐ヶ谷9-9-9',
    building: 'サンハイツ305',
    assignee_id: 5,
    referral_source: 'Web広告',
    total_sales: 7200000,
    project_count: 1,
    notes: 'キッチンリフォーム完了。',
    created_at: '2025-01-05T10:00:00Z',
    updated_at: '2025-02-10T11:00:00Z'
  },
  {
    id: 10,
    customer_number: 'CUS-2025-010',
    name: '加藤工業',
    furigana: 'かとうこうぎょう',
    customer_type: 'company',
    rank: 'A',
    phone: '044-1234-5678',
    email: 'kato-kogyo@example.com',
    postal_code: '210-0001',
    prefecture: '神奈川県',
    city: '川崎市',
    street: '川崎10-10-10',
    building: '川崎工業ビル5F',
    assignee_id: 3,
    referral_source: '既存顧客',
    total_sales: 42000000,
    project_count: 5,
    notes: '工場建設・改修が中心。長期取引先。',
    created_at: '2023-09-15T09:00:00Z',
    updated_at: '2025-02-28T17:00:00Z'
  }
];

const INITIAL_PROJECTS = [
  {
    id: 1,
    project_number: 'PRJ-2025-0042',
    name: '山田様邸 新築工事',
    customer_id: 1,
    status: 'in_progress',
    start_date: '2025-03-01',
    end_date: '2025-08-31',
    budget: 50000000,
    actual_cost: 15000000,
    assignee_id: 1,
    progress: 35,
    location: '東京都渋谷区神宮前1-1-1',
    description: '木造2階建て住宅の新築工事。延床面積120㎡。',
    created_at: '2025-02-01T09:00:00Z',
    updated_at: '2025-03-15T14:00:00Z'
  },
  {
    id: 2,
    project_number: 'PRJ-2025-0038',
    name: '佐藤商店 改修工事',
    customer_id: 2,
    status: 'in_progress',
    start_date: '2025-02-15',
    end_date: '2025-05-31',
    budget: 15000000,
    actual_cost: 8000000,
    assignee_id: 2,
    progress: 55,
    location: '東京都新宿区新宿2-2-2',
    description: '店舗の内装改修。床・壁・天井の全面リニューアル。',
    created_at: '2025-01-20T10:00:00Z',
    updated_at: '2025-03-10T16:00:00Z'
  },
  {
    id: 3,
    project_number: 'PRJ-2024-0125',
    name: '田中PJ 塗装工事',
    customer_id: 3,
    status: 'completed',
    start_date: '2024-12-01',
    end_date: '2025-02-28',
    budget: 3500000,
    actual_cost: 3200000,
    assignee_id: 1,
    progress: 100,
    location: '東京都千代田区丸の内3-3-3',
    description: '外壁塗装工事。シリコン塗料使用。',
    created_at: '2024-11-15T09:00:00Z',
    updated_at: '2025-02-28T17:00:00Z'
  },
  {
    id: 4,
    project_number: 'PRJ-2025-0055',
    name: '鈴木建設 下請け工事',
    customer_id: 4,
    status: 'planning',
    start_date: '2025-04-01',
    end_date: '2025-09-30',
    budget: 28000000,
    actual_cost: 0,
    assignee_id: 5,
    progress: 0,
    location: '東京都港区虎ノ門4-4-4',
    description: 'オフィスビル内装工事の下請け。',
    created_at: '2025-03-01T10:00:00Z',
    updated_at: '2025-03-01T10:00:00Z'
  },
  {
    id: 5,
    project_number: 'PRJ-2024-0098',
    name: '高橋様邸 リフォーム',
    customer_id: 5,
    status: 'completed',
    start_date: '2024-09-01',
    end_date: '2024-11-30',
    budget: 12000000,
    actual_cost: 11500000,
    assignee_id: 2,
    progress: 100,
    location: '東京都品川区北品川5-5-5',
    description: 'キッチン・バス・トイレのフルリフォーム。',
    created_at: '2024-08-10T09:00:00Z',
    updated_at: '2024-12-01T15:00:00Z'
  },
  {
    id: 6,
    project_number: 'PRJ-2024-0112',
    name: '伊藤電機 店舗改装',
    customer_id: 6,
    status: 'completed',
    start_date: '2024-10-01',
    end_date: '2024-12-20',
    budget: 6000000,
    actual_cost: 5800000,
    assignee_id: 3,
    progress: 100,
    location: '東京都武蔵野市吉祥寺6-6-6',
    description: '電器店の店舗改装。LED照明導入。',
    created_at: '2024-09-15T10:00:00Z',
    updated_at: '2024-12-20T16:00:00Z'
  },
  {
    id: 7,
    project_number: 'PRJ-2025-0012',
    name: '渡辺様邸 増築工事',
    customer_id: 7,
    status: 'in_progress',
    start_date: '2025-01-15',
    end_date: '2025-06-30',
    budget: 25000000,
    actual_cost: 12000000,
    assignee_id: 1,
    progress: 48,
    location: '東京都世田谷区三軒茶屋7-7-7',
    description: '2階建てから3階建てへの増築。',
    created_at: '2024-12-01T09:00:00Z',
    updated_at: '2025-03-18T14:00:00Z'
  },
  {
    id: 8,
    project_number: 'PRJ-2024-0089',
    name: '中村食品 工場改修',
    customer_id: 8,
    status: 'completed',
    start_date: '2024-07-01',
    end_date: '2024-10-31',
    budget: 20000000,
    actual_cost: 18500000,
    assignee_id: 2,
    progress: 100,
    location: '東京都台東区上野8-8-8',
    description: '食品工場の衛生設備改修。',
    created_at: '2024-06-10T10:00:00Z',
    updated_at: '2024-11-01T15:00:00Z'
  },
  {
    id: 9,
    project_number: 'PRJ-2025-0028',
    name: '小林様邸 キッチンリフォーム',
    customer_id: 9,
    status: 'in_progress',
    start_date: '2025-02-01',
    end_date: '2025-03-31',
    budget: 7500000,
    actual_cost: 5000000,
    assignee_id: 5,
    progress: 70,
    location: '東京都杉並区阿佐ヶ谷9-9-9',
    description: 'システムキッチン入れ替え工事。',
    created_at: '2025-01-10T09:00:00Z',
    updated_at: '2025-03-15T11:00:00Z'
  },
  {
    id: 10,
    project_number: 'PRJ-2024-0145',
    name: '加藤工業 工場建設',
    customer_id: 10,
    status: 'in_progress',
    start_date: '2024-11-01',
    end_date: '2025-05-31',
    budget: 45000000,
    actual_cost: 28000000,
    assignee_id: 3,
    progress: 62,
    location: '神奈川県川崎市川崎10-10-10',
    description: '新工場建設プロジェクト。鉄骨造平屋建て。',
    created_at: '2024-10-01T09:00:00Z',
    updated_at: '2025-03-20T16:00:00Z'
  }
];

const INITIAL_CONTRACTS = [
  {
    id: 1,
    contract_number: 'CON-2025-042',
    project_id: 1,
    customer_id: 1,
    contract_date: '2025-02-28',
    contract_amount: 44500000,
    start_date: '2025-03-01',
    end_date: '2025-08-31',
    status: 'signed',
    payment_method: '銀行振込',
    warranty_period_years: 2,
    penalty_rate: 10,
    special_notes: '天候不良による工期延長は協議の上決定\n追加工事は別途見積を作成',
    assignee_id: 1,
    payment_schedules: [
      {
        id: 1,
        order: 1,
        amount: 13350000,
        percentage: 30,
        timing: '着工時',
        due_date: '2025-03-01',
        status: 'paid',
        paid_date: '2025-03-01',
        paid_amount: 13350000
      },
      {
        id: 2,
        order: 2,
        amount: 22250000,
        percentage: 50,
        timing: '上棟時',
        due_date: '2025-05-15',
        status: 'pending',
        paid_date: null,
        paid_amount: 0
      },
      {
        id: 3,
        order: 3,
        amount: 8900000,
        percentage: 20,
        timing: '完成時',
        due_date: '2025-08-31',
        status: 'pending',
        paid_date: null,
        paid_amount: 0
      }
    ],
    created_at: '2025-02-28T09:00:00Z',
    updated_at: '2025-03-01T14:30:00Z'
  },
  {
    id: 2,
    contract_number: 'CON-2025-038',
    project_id: 2,
    customer_id: 2,
    contract_date: '2025-02-10',
    contract_amount: 14000000,
    start_date: '2025-02-15',
    end_date: '2025-05-31',
    status: 'signed',
    payment_method: '銀行振込',
    warranty_period_years: 1,
    penalty_rate: 10,
    special_notes: '営業時間外の工事を優先',
    assignee_id: 2,
    payment_schedules: [
      {
        id: 4,
        order: 1,
        amount: 14000000,
        percentage: 100,
        timing: '完成時',
        due_date: '2025-05-31',
        status: 'pending',
        paid_date: null,
        paid_amount: 0
      }
    ],
    created_at: '2025-02-10T10:00:00Z',
    updated_at: '2025-02-10T10:00:00Z'
  },
  {
    id: 3,
    contract_number: 'CON-2024-125',
    project_id: 3,
    customer_id: 3,
    contract_date: '2024-11-20',
    contract_amount: 3200000,
    start_date: '2024-12-01',
    end_date: '2025-02-28',
    status: 'completed',
    payment_method: '銀行振込',
    warranty_period_years: 1,
    penalty_rate: 10,
    special_notes: '',
    assignee_id: 1,
    payment_schedules: [
      {
        id: 5,
        order: 1,
        amount: 3200000,
        percentage: 100,
        timing: '完成時',
        due_date: '2025-02-28',
        status: 'paid',
        paid_date: '2025-02-28',
        paid_amount: 3200000
      }
    ],
    created_at: '2024-11-20T09:00:00Z',
    updated_at: '2025-02-28T17:00:00Z'
  },
  {
    id: 4,
    contract_number: 'CON-2025-055',
    project_id: 4,
    customer_id: 4,
    contract_date: '2025-03-15',
    contract_amount: 26000000,
    start_date: '2025-04-01',
    end_date: '2025-09-30',
    status: 'draft',
    payment_method: '銀行振込',
    warranty_period_years: 2,
    penalty_rate: 10,
    special_notes: '鈴木建設の承認後に締結',
    assignee_id: 5,
    payment_schedules: [
      {
        id: 6,
        order: 1,
        amount: 7800000,
        percentage: 30,
        timing: '着工時',
        due_date: '2025-04-01',
        status: 'pending',
        paid_date: null,
        paid_amount: 0
      },
      {
        id: 7,
        order: 2,
        amount: 13000000,
        percentage: 50,
        timing: '中間検査時',
        due_date: '2025-07-01',
        status: 'pending',
        paid_date: null,
        paid_amount: 0
      },
      {
        id: 8,
        order: 3,
        amount: 5200000,
        percentage: 20,
        timing: '完成時',
        due_date: '2025-09-30',
        status: 'pending',
        paid_date: null,
        paid_amount: 0
      }
    ],
    created_at: '2025-03-15T10:00:00Z',
    updated_at: '2025-03-15T10:00:00Z'
  },
  {
    id: 5,
    contract_number: 'CON-2024-098',
    project_id: 5,
    customer_id: 5,
    contract_date: '2024-08-25',
    contract_amount: 11500000,
    start_date: '2024-09-01',
    end_date: '2024-11-30',
    status: 'completed',
    payment_method: '銀行振込',
    warranty_period_years: 2,
    penalty_rate: 10,
    special_notes: '',
    assignee_id: 2,
    payment_schedules: [
      {
        id: 9,
        order: 1,
        amount: 5750000,
        percentage: 50,
        timing: '着工時',
        due_date: '2024-09-01',
        status: 'paid',
        paid_date: '2024-09-01',
        paid_amount: 5750000
      },
      {
        id: 10,
        order: 2,
        amount: 5750000,
        percentage: 50,
        timing: '完成時',
        due_date: '2024-11-30',
        status: 'paid',
        paid_date: '2024-11-30',
        paid_amount: 5750000
      }
    ],
    created_at: '2024-08-25T09:00:00Z',
    updated_at: '2024-12-01T15:00:00Z'
  }
];

const INITIAL_QUOTATIONS = [
  {
    id: 1,
    quotation_number: 'QUO-2025-001',
    customer_id: 1,
    project_id: 1,
    quotation_date: '2025-02-15',
    valid_until: '2025-03-15',
    total_amount: 50000000,
    status: 'accepted',
    title: '山田様邸 新築工事見積',
    assignee_id: 1,
    items: [
      { id: 1, item_name: '基礎工事', quantity: 1, unit: '式', unit_price: 8000000, amount: 8000000, notes: '布基礎' },
      { id: 2, item_name: '木材（構造材）', quantity: 15, unit: '㎥', unit_price: 150000, amount: 2250000, notes: '桧材' },
      { id: 3, item_name: '屋根材', quantity: 150, unit: '㎡', unit_price: 8000, amount: 1200000, notes: 'ガルバリウム鋼板' },
      { id: 4, item_name: '外壁材', quantity: 200, unit: '㎡', unit_price: 15000, amount: 3000000, notes: 'サイディング' },
      { id: 5, item_name: '内装工事', quantity: 1, unit: '式', unit_price: 12000000, amount: 12000000, notes: 'クロス・床材込' },
      { id: 6, item_name: '設備工事', quantity: 1, unit: '式', unit_price: 8000000, amount: 8000000, notes: '水回り・電気' },
      { id: 7, item_name: '外構工事', quantity: 1, unit: '式', unit_price: 3500000, amount: 3500000, notes: '駐車場・門扉' },
      { id: 8, item_name: '諸経費', quantity: 1, unit: '式', unit_price: 12050000, amount: 12050000, notes: '現場管理費・一般管理費' }
    ],
    notes: '設計変更により金額が変動する可能性があります',
    created_at: '2025-02-15T09:00:00Z',
    updated_at: '2025-02-20T14:00:00Z'
  },
  {
    id: 2,
    quotation_number: 'QUO-2025-002',
    customer_id: 2,
    project_id: 2,
    quotation_date: '2025-02-01',
    valid_until: '2025-03-01',
    total_amount: 15000000,
    status: 'accepted',
    title: '佐藤商店 店舗改修工事見積',
    assignee_id: 2,
    items: [
      { id: 9, item_name: '解体工事', quantity: 1, unit: '式', unit_price: 2000000, amount: 2000000, notes: '既存内装撤去' },
      { id: 10, item_name: '床工事', quantity: 100, unit: '㎡', unit_price: 20000, amount: 2000000, notes: 'フローリング' },
      { id: 11, item_name: '壁工事', quantity: 200, unit: '㎡', unit_price: 8000, amount: 1600000, notes: 'クロス張替' },
      { id: 12, item_name: '天井工事', quantity: 100, unit: '㎡', unit_price: 10000, amount: 1000000, notes: 'システム天井' },
      { id: 13, item_name: '照明工事', quantity: 1, unit: '式', unit_price: 1500000, amount: 1500000, notes: 'LED照明' },
      { id: 14, item_name: '空調工事', quantity: 1, unit: '式', unit_price: 2500000, amount: 2500000, notes: '業務用エアコン' },
      { id: 15, item_name: '什器・備品', quantity: 1, unit: '式', unit_price: 3000000, amount: 3000000, notes: '陳列棚・レジカウンター' },
      { id: 16, item_name: '諸経費', quantity: 1, unit: '式', unit_price: 1400000, amount: 1400000, notes: '現場管理費等' }
    ],
    notes: '営業時間外の施工となるため、工期に余裕を見ています',
    created_at: '2025-02-01T10:00:00Z',
    updated_at: '2025-02-08T11:00:00Z'
  },
  {
    id: 3,
    quotation_number: 'QUO-2025-003',
    customer_id: 4,
    project_id: null,
    quotation_date: '2025-02-20',
    valid_until: '2025-03-20',
    total_amount: 18500000,
    status: 'submitted',
    title: '鈴木建設様 建材一括納品見積',
    assignee_id: 5,
    items: [
      { id: 17, item_name: '構造用合板', quantity: 500, unit: '枚', unit_price: 3500, amount: 1750000, notes: '12mm厚' },
      { id: 18, item_name: '石膏ボード', quantity: 800, unit: '枚', unit_price: 800, amount: 640000, notes: '9.5mm厚' },
      { id: 19, item_name: 'グラスウール断熱材', quantity: 300, unit: '㎡', unit_price: 2500, amount: 750000, notes: '100mm厚' },
      { id: 20, item_name: 'サッシ一式', quantity: 1, unit: '式', unit_price: 3500000, amount: 3500000, notes: 'アルミ樹脂複合' },
      { id: 21, item_name: 'システムキッチン', quantity: 5, unit: '台', unit_price: 450000, amount: 2250000, notes: 'スタンダードグレード' },
      { id: 22, item_name: 'ユニットバス', quantity: 5, unit: '台', unit_price: 350000, amount: 1750000, notes: '1616サイズ' },
      { id: 23, item_name: 'トイレ設備', quantity: 10, unit: '台', unit_price: 120000, amount: 1200000, notes: 'タンク付き便器' },
      { id: 24, item_name: '配送・諸経費', quantity: 1, unit: '式', unit_price: 6660000, amount: 6660000, notes: '分納対応含む' }
    ],
    notes: '3月中旬の受注確定を想定しています。分納スケジュールは別途調整',
    created_at: '2025-02-20T09:00:00Z',
    updated_at: '2025-02-20T09:00:00Z'
  },
  {
    id: 4,
    quotation_number: 'QUO-2025-004',
    customer_id: 7,
    project_id: 7,
    quotation_date: '2024-12-15',
    valid_until: '2025-01-15',
    total_amount: 25000000,
    status: 'accepted',
    title: '渡辺様邸 増築工事見積',
    assignee_id: 1,
    items: [
      { id: 25, item_name: '既存建物補強', quantity: 1, unit: '式', unit_price: 3000000, amount: 3000000, notes: '耐震補強含む' },
      { id: 26, item_name: '増築部基礎工事', quantity: 1, unit: '式', unit_price: 4000000, amount: 4000000, notes: 'べた基礎' },
      { id: 27, item_name: '増築部構造工事', quantity: 1, unit: '式', unit_price: 8000000, amount: 8000000, notes: '3階部分' },
      { id: 28, item_name: '屋根工事', quantity: 80, unit: '㎡', unit_price: 12000, amount: 960000, notes: '既存屋根改修含む' },
      { id: 29, item_name: '外壁工事', quantity: 120, unit: '㎡', unit_price: 15000, amount: 1800000, notes: '既存外壁改修含む' },
      { id: 30, item_name: '内装工事', quantity: 1, unit: '式', unit_price: 4000000, amount: 4000000, notes: '3階内装' },
      { id: 31, item_name: '設備工事', quantity: 1, unit: '式', unit_price: 2500000, amount: 2500000, notes: '配管・配線延長' },
      { id: 32, item_name: '諸経費', quantity: 1, unit: '式', unit_price: 1740000, amount: 1740000, notes: '現場管理費等' }
    ],
    notes: '既存建物の状態により追加工事が発生する可能性があります',
    created_at: '2024-12-15T09:00:00Z',
    updated_at: '2024-12-20T14:00:00Z'
  },
  {
    id: 5,
    quotation_number: 'QUO-2025-005',
    customer_id: 10,
    project_id: null,
    quotation_date: '2025-03-01',
    valid_until: '2025-04-01',
    total_amount: 32000000,
    status: 'submitted',
    title: '加藤工業様 第2工場建材見積',
    assignee_id: 3,
    items: [
      { id: 33, item_name: '鉄骨材', quantity: 80, unit: 'トン', unit_price: 180000, amount: 14400000, notes: 'H鋼・C鋼' },
      { id: 34, item_name: '折板屋根材', quantity: 600, unit: '㎡', unit_price: 8000, amount: 4800000, notes: 'ガルバリウム' },
      { id: 35, item_name: 'ALC外壁パネル', quantity: 400, unit: '㎡', unit_price: 12000, amount: 4800000, notes: '100mm厚' },
      { id: 36, item_name: '建具・シャッター', quantity: 1, unit: '式', unit_price: 3500000, amount: 3500000, notes: '大型シャッター含む' },
      { id: 37, item_name: '床材（コンクリート）', quantity: 600, unit: '㎡', unit_price: 6000, amount: 3600000, notes: '土間コン仕上' },
      { id: 38, item_name: '諸経費・配送費', quantity: 1, unit: '式', unit_price: 900000, amount: 900000, notes: '配送スケジュール調整含む' }
    ],
    notes: '4月着工予定。納期は要調整',
    created_at: '2025-03-01T10:00:00Z',
    updated_at: '2025-03-01T10:00:00Z'
  },
  {
    id: 6,
    quotation_number: 'QUO-2025-006',
    customer_id: 5,
    project_id: null,
    quotation_date: '2025-03-10',
    valid_until: '2025-04-10',
    total_amount: 8500000,
    status: 'draft',
    title: '高橋様邸 増築リフォーム見積（案）',
    assignee_id: 2,
    items: [
      { id: 39, item_name: '増築部基礎工事', quantity: 1, unit: '式', unit_price: 2000000, amount: 2000000, notes: 'べた基礎' },
      { id: 40, item_name: '増築部構造工事', quantity: 1, unit: '式', unit_price: 3500000, amount: 3500000, notes: '木造平屋' },
      { id: 41, item_name: '屋根・外壁工事', quantity: 1, unit: '式', unit_price: 1500000, amount: 1500000, notes: '既存建物と調和' },
      { id: 42, item_name: '内装・設備工事', quantity: 1, unit: '式', unit_price: 1000000, amount: 1000000, notes: '最小限の設備' },
      { id: 43, item_name: '諸経費', quantity: 1, unit: '式', unit_price: 500000, amount: 500000, notes: '現場管理費等' }
    ],
    notes: '詳細設計後に正式見積を提出予定',
    created_at: '2025-03-10T14:00:00Z',
    updated_at: '2025-03-10T14:00:00Z'
  },
  {
    id: 7,
    quotation_number: 'QUO-2024-087',
    customer_id: 8,
    project_id: null,
    quotation_date: '2024-11-20',
    valid_until: '2024-12-20',
    total_amount: 4500000,
    status: 'rejected',
    title: '中村食品様 追加改修工事見積',
    assignee_id: 2,
    items: [
      { id: 44, item_name: '冷蔵設備改修', quantity: 1, unit: '式', unit_price: 2500000, amount: 2500000, notes: '冷蔵室増設' },
      { id: 45, item_name: '電気工事', quantity: 1, unit: '式', unit_price: 1200000, amount: 1200000, notes: '電源容量増強' },
      { id: 46, item_name: '諸経費', quantity: 1, unit: '式', unit_price: 800000, amount: 800000, notes: '現場管理費等' }
    ],
    notes: '予算超過のため見送り。来期再検討',
    created_at: '2024-11-20T10:00:00Z',
    updated_at: '2024-12-01T09:00:00Z'
  },
  {
    id: 8,
    quotation_number: 'QUO-2024-092',
    customer_id: 6,
    project_id: null,
    quotation_date: '2024-12-01',
    valid_until: '2025-01-01',
    total_amount: 3200000,
    status: 'expired',
    title: '伊藤電機様 駐車場舗装工事見積',
    assignee_id: 3,
    items: [
      { id: 47, item_name: 'アスファルト舗装', quantity: 200, unit: '㎡', unit_price: 12000, amount: 2400000, notes: '厚さ5cm' },
      { id: 48, item_name: 'ライン引き', quantity: 1, unit: '式', unit_price: 300000, amount: 300000, notes: '区画線' },
      { id: 49, item_name: '諸経費', quantity: 1, unit: '式', unit_price: 500000, amount: 500000, notes: '重機回送費含む' }
    ],
    notes: '有効期限切れ。再見積が必要',
    created_at: '2024-12-01T09:00:00Z',
    updated_at: '2025-01-02T10:00:00Z'
  }
];

const INITIAL_DELIVERIES = [
  {
    id: 1,
    delivery_number: 'DEL-2025-001',
    project_id: 1,
    customer_id: 1,
    delivery_date: '2025-03-05',
    total_amount: 2250000,
    status: 'invoiced',
    invoice_id: 1,
    title: '山田様邸 構造材納品',
    items: [
      { id: 1, item_name: '木材（構造材）', quantity: 15, unit: '㎥', unit_price: 150000, amount: 2250000, notes: '桧材' }
    ],
    delivery_address: '東京都渋谷区神宮前1-1-1',
    receiver_name: '山田太郎',
    notes: '1回目納品完了',
    created_at: '2025-03-05T14:00:00Z',
    updated_at: '2025-03-10T09:00:00Z'
  },
  {
    id: 2,
    delivery_number: 'DEL-2025-002',
    project_id: 1,
    customer_id: 1,
    delivery_date: '2025-03-18',
    total_amount: 4200000,
    status: 'delivered',
    invoice_id: null,
    title: '山田様邸 屋根・外壁材納品',
    items: [
      { id: 2, item_name: '屋根材', quantity: 150, unit: '㎡', unit_price: 8000, amount: 1200000, notes: 'ガルバリウム鋼板' },
      { id: 3, item_name: '外壁材', quantity: 200, unit: '㎡', unit_price: 15000, amount: 3000000, notes: 'サイディング' }
    ],
    delivery_address: '東京都渋谷区神宮前1-1-1',
    receiver_name: '山田太郎',
    notes: '2回目納品完了。請求書未発行',
    created_at: '2025-03-18T14:00:00Z',
    updated_at: '2025-03-18T16:00:00Z'
  },
  {
    id: 3,
    delivery_number: 'DEL-2025-003',
    project_id: 2,
    customer_id: 2,
    delivery_date: '2025-02-20',
    total_amount: 3600000,
    status: 'invoiced',
    invoice_id: 2,
    title: '佐藤商店 床材・壁材納品',
    items: [
      { id: 4, item_name: '床材（フローリング）', quantity: 100, unit: '㎡', unit_price: 20000, amount: 2000000, notes: '無垢材' },
      { id: 5, item_name: '壁材（クロス）', quantity: 200, unit: '㎡', unit_price: 8000, amount: 1600000, notes: '防汚クロス' }
    ],
    delivery_address: '東京都新宿区新宿2-2-2',
    receiver_name: '佐藤一郎',
    notes: '1回目納品完了',
    created_at: '2025-02-20T14:00:00Z',
    updated_at: '2025-02-25T09:00:00Z'
  },
  {
    id: 4,
    delivery_number: 'DEL-2025-004',
    project_id: 2,
    customer_id: 2,
    delivery_date: '2025-03-15',
    total_amount: 4000000,
    status: 'delivered',
    invoice_id: null,
    title: '佐藤商店 空調・什器納品',
    items: [
      { id: 6, item_name: '業務用エアコン', quantity: 3, unit: '台', unit_price: 650000, amount: 1950000, notes: '天井埋込型' },
      { id: 7, item_name: '陳列棚', quantity: 10, unit: '台', unit_price: 120000, amount: 1200000, notes: 'スチール製' },
      { id: 8, item_name: 'レジカウンター', quantity: 1, unit: '台', unit_price: 850000, amount: 850000, notes: 'オーダーメイド' }
    ],
    delivery_address: '東京都新宿区新宿2-2-2',
    receiver_name: '佐藤一郎',
    notes: '2回目納品完了。請求書未発行',
    created_at: '2025-03-15T14:00:00Z',
    updated_at: '2025-03-15T16:00:00Z'
  },
  {
    id: 5,
    delivery_number: 'DEL-2025-005',
    project_id: 7,
    customer_id: 7,
    delivery_date: '2025-01-25',
    total_amount: 7000000,
    status: 'invoiced',
    invoice_id: 3,
    title: '渡辺様邸 増築部構造材納品',
    items: [
      { id: 9, item_name: '構造用集成材', quantity: 20, unit: '㎥', unit_price: 180000, amount: 3600000, notes: '3階用' },
      { id: 10, item_name: '構造用合板', quantity: 200, unit: '枚', unit_price: 3500, amount: 700000, notes: '12mm厚' },
      { id: 11, item_name: '断熱材', quantity: 150, unit: '㎡', unit_price: 3000, amount: 450000, notes: 'グラスウール' },
      { id: 12, item_name: 'サッシ', quantity: 8, unit: '箇所', unit_price: 180000, amount: 1440000, notes: 'アルミ樹脂複合' },
      { id: 13, item_name: '屋根材', quantity: 80, unit: '㎡', unit_price: 10000, amount: 800000, notes: 'ガルバリウム' }
    ],
    delivery_address: '東京都世田谷区三軒茶屋7-7-7',
    receiver_name: '渡辺健太',
    notes: '1回目納品完了',
    created_at: '2025-01-25T14:00:00Z',
    updated_at: '2025-01-30T09:00:00Z'
  },
  {
    id: 6,
    delivery_number: 'DEL-2025-006',
    project_id: 7,
    customer_id: 7,
    delivery_date: '2025-03-10',
    total_amount: 5500000,
    status: 'delivered',
    invoice_id: null,
    title: '渡辺様邸 内装・設備材納品',
    items: [
      { id: 14, item_name: '石膏ボード', quantity: 300, unit: '枚', unit_price: 800, amount: 240000, notes: '9.5mm厚' },
      { id: 15, item_name: 'フローリング材', quantity: 60, unit: '㎡', unit_price: 18000, amount: 1080000, notes: '無垢材' },
      { id: 16, item_name: 'キッチン設備', quantity: 1, unit: '台', unit_price: 850000, amount: 850000, notes: 'システムキッチン' },
      { id: 17, item_name: 'ユニットバス', quantity: 1, unit: '台', unit_price: 650000, amount: 650000, notes: '1616サイズ' },
      { id: 18, item_name: '洗面化粧台・トイレ', quantity: 1, unit: '式', unit_price: 580000, amount: 580000, notes: 'TOTO製' },
      { id: 19, item_name: '照明器具', quantity: 1, unit: '式', unit_price: 1200000, amount: 1200000, notes: 'LED照明一式' },
      { id: 20, item_name: '配線・配管材料', quantity: 1, unit: '式', unit_price: 900000, amount: 900000, notes: '延長工事用' }
    ],
    delivery_address: '東京都世田谷区三軒茶屋7-7-7',
    receiver_name: '渡辺健太',
    notes: '2回目納品完了。請求書未発行（10日経過）',
    created_at: '2025-03-10T14:00:00Z',
    updated_at: '2025-03-10T16:00:00Z'
  },
  {
    id: 7,
    delivery_number: 'DEL-2024-098',
    project_id: 3,
    customer_id: 3,
    delivery_date: '2024-12-10',
    total_amount: 1800000,
    status: 'invoiced',
    invoice_id: 4,
    title: '田中様邸 塗装材料納品',
    items: [
      { id: 21, item_name: 'シリコン塗料', quantity: 150, unit: 'kg', unit_price: 8000, amount: 1200000, notes: '外壁用' },
      { id: 22, item_name: '下地処理材', quantity: 100, unit: 'kg', unit_price: 3000, amount: 300000, notes: 'シーラー' },
      { id: 23, item_name: '足場材料', quantity: 1, unit: '式', unit_price: 300000, amount: 300000, notes: 'レンタル材' }
    ],
    delivery_address: '東京都千代田区丸の内3-3-3',
    receiver_name: '田中一郎',
    notes: '納品完了・請求済',
    created_at: '2024-12-10T14:00:00Z',
    updated_at: '2024-12-15T09:00:00Z'
  },
  {
    id: 8,
    delivery_number: 'DEL-2025-007',
    project_id: 10,
    customer_id: 10,
    delivery_date: '2024-11-20',
    total_amount: 14400000,
    status: 'invoiced',
    invoice_id: 5,
    title: '加藤工業 工場建設 鉄骨材納品',
    items: [
      { id: 24, item_name: 'H型鋼', quantity: 60, unit: 'トン', unit_price: 180000, amount: 10800000, notes: 'SS400' },
      { id: 25, item_name: 'C型鋼', quantity: 20, unit: 'トン', unit_price: 180000, amount: 3600000, notes: 'SS400' }
    ],
    delivery_address: '神奈川県川崎市川崎10-10-10',
    receiver_name: '加藤工業 資材部',
    notes: '1回目納品完了',
    created_at: '2024-11-20T14:00:00Z',
    updated_at: '2024-11-25T09:00:00Z'
  },
  {
    id: 9,
    delivery_number: 'DEL-2025-008',
    project_id: 10,
    customer_id: 10,
    delivery_date: '2025-02-15',
    total_amount: 13100000,
    status: 'delivered',
    invoice_id: null,
    title: '加藤工業 工場建設 屋根・外壁材納品',
    items: [
      { id: 26, item_name: '折板屋根材', quantity: 600, unit: '㎡', unit_price: 8000, amount: 4800000, notes: 'ガルバリウム' },
      { id: 27, item_name: 'ALC外壁パネル', quantity: 400, unit: '㎡', unit_price: 12000, amount: 4800000, notes: '100mm厚' },
      { id: 28, item_name: '大型シャッター', quantity: 3, unit: '台', unit_price: 850000, amount: 2550000, notes: 'W4000×H4000' },
      { id: 29, item_name: 'スチール建具', quantity: 1, unit: '式', unit_price: 950000, amount: 950000, notes: '事務所用建具一式' }
    ],
    delivery_address: '神奈川県川崎市川崎10-10-10',
    receiver_name: '加藤工業 資材部',
    notes: '2回目納品完了。請求書未発行（18日経過）',
    created_at: '2025-02-15T14:00:00Z',
    updated_at: '2025-02-15T16:00:00Z'
  },
  {
    id: 10,
    delivery_number: 'DEL-2025-009',
    project_id: 9,
    customer_id: 9,
    delivery_date: '2025-02-10',
    total_amount: 2800000,
    status: 'invoiced',
    invoice_id: 6,
    title: '小林様邸 キッチン設備納品',
    items: [
      { id: 30, item_name: 'システムキッチン', quantity: 1, unit: '台', unit_price: 1800000, amount: 1800000, notes: 'タカラスタンダード' },
      { id: 31, item_name: 'レンジフード', quantity: 1, unit: '台', unit_price: 180000, amount: 180000, notes: 'ブーツ型' },
      { id: 32, item_name: '食器洗浄機', quantity: 1, unit: '台', unit_price: 250000, amount: 250000, notes: 'ビルトイン型' },
      { id: 33, item_name: 'キッチンパネル', quantity: 10, unit: '㎡', unit_price: 12000, amount: 120000, notes: '不燃材' },
      { id: 34, item_name: '水栓金具', quantity: 1, unit: '式', unit_price: 150000, amount: 150000, notes: 'タッチレス水栓' },
      { id: 35, item_name: '配管・電気材料', quantity: 1, unit: '式', unit_price: 300000, amount: 300000, notes: '取付用' }
    ],
    delivery_address: '東京都杉並区阿佐ヶ谷9-9-9',
    receiver_name: '小林雅子',
    notes: '納品完了',
    created_at: '2025-02-10T14:00:00Z',
    updated_at: '2025-02-15T09:00:00Z'
  }
];

const INITIAL_INVOICES = [
  {
    id: 1,
    invoice_number: 'INV-2025-001',
    customer_id: 1,
    invoice_date: '2025-03-10',
    due_date: '2025-04-09',
    payment_due_date: '2025-04-09',
    total_amount: 2250000,
    tax_amount: 225000,
    total_with_tax: 2475000,
    status: 'issued',
    payment_date: null,
    payment_amount: 0,
    title: '山田様邸 構造材納品分',
    delivery_ids: [1],
    notes: '銀行振込にてお願いいたします',
    created_at: '2025-03-10T09:00:00Z',
    updated_at: '2025-03-10T09:00:00Z'
  },
  {
    id: 2,
    invoice_number: 'INV-2025-002',
    customer_id: 2,
    invoice_date: '2025-02-25',
    due_date: '2025-03-27',
    payment_due_date: '2025-03-27',
    total_amount: 3600000,
    tax_amount: 360000,
    total_with_tax: 3960000,
    status: 'issued',
    payment_date: null,
    payment_amount: 0,
    title: '佐藤商店 床材・壁材納品分',
    delivery_ids: [3],
    notes: '月末締め翌月末払い',
    created_at: '2025-02-25T09:00:00Z',
    updated_at: '2025-02-25T09:00:00Z'
  },
  {
    id: 3,
    invoice_number: 'INV-2025-003',
    customer_id: 7,
    invoice_date: '2025-01-30',
    due_date: '2025-03-01',
    payment_due_date: '2025-03-01',
    total_amount: 7000000,
    tax_amount: 700000,
    total_with_tax: 7700000,
    status: 'overdue',
    payment_date: null,
    payment_amount: 0,
    title: '渡辺様邸 増築部構造材納品分',
    delivery_ids: [5],
    notes: '期日超過（3日）。要フォローアップ',
    created_at: '2025-01-30T09:00:00Z',
    updated_at: '2025-03-02T10:00:00Z'
  },
  {
    id: 4,
    invoice_number: 'INV-2024-095',
    customer_id: 3,
    invoice_date: '2024-12-15',
    due_date: '2025-01-14',
    payment_due_date: '2025-01-14',
    total_amount: 1800000,
    tax_amount: 180000,
    total_with_tax: 1980000,
    status: 'paid',
    payment_date: '2025-01-10',
    payment_amount: 1980000,
    title: '田中様邸 塗装材料納品分',
    delivery_ids: [7],
    notes: '期日前入金。ありがとうございました',
    created_at: '2024-12-15T09:00:00Z',
    updated_at: '2025-01-10T14:00:00Z'
  },
  {
    id: 5,
    invoice_number: 'INV-2024-088',
    customer_id: 10,
    invoice_date: '2024-11-25',
    due_date: '2024-12-25',
    payment_due_date: '2024-12-25',
    total_amount: 14400000,
    tax_amount: 1440000,
    total_with_tax: 15840000,
    status: 'paid',
    payment_date: '2024-12-20',
    payment_amount: 15840000,
    title: '加藤工業 鉄骨材納品分',
    delivery_ids: [8],
    notes: '期日前入金。ありがとうございました',
    created_at: '2024-11-25T09:00:00Z',
    updated_at: '2024-12-20T14:00:00Z'
  },
  {
    id: 6,
    invoice_number: 'INV-2025-004',
    customer_id: 9,
    invoice_date: '2025-02-15',
    due_date: '2025-03-17',
    payment_due_date: '2025-03-17',
    total_amount: 2800000,
    tax_amount: 280000,
    total_with_tax: 3080000,
    status: 'issued',
    payment_date: null,
    payment_amount: 0,
    title: '小林様邸 キッチン設備納品分',
    delivery_ids: [10],
    notes: '銀行振込にてお願いいたします',
    created_at: '2025-02-15T09:00:00Z',
    updated_at: '2025-02-15T09:00:00Z'
  },
  {
    id: 7,
    invoice_number: 'INV-2025-005',
    customer_id: 4,
    invoice_date: '2025-01-20',
    due_date: '2025-02-19',
    payment_due_date: '2025-02-19',
    total_amount: 8500000,
    tax_amount: 850000,
    total_with_tax: 9350000,
    status: 'overdue',
    payment_date: null,
    payment_amount: 0,
    title: '鈴木建設様 1月度納品分（合算）',
    delivery_ids: [],
    notes: '期日超過（12日）。至急フォローアップ必要',
    created_at: '2025-01-20T09:00:00Z',
    updated_at: '2025-03-03T10:00:00Z'
  }
];

// ========================================
// データ初期化
// ========================================

function initializeData() {
  const initialized = localStorage.getItem(STORAGE_KEYS.INITIALIZED);

  if (!initialized) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(INITIAL_USERS));
    localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(INITIAL_CUSTOMERS));
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(INITIAL_PROJECTS));
    localStorage.setItem(STORAGE_KEYS.CONTRACTS, JSON.stringify(INITIAL_CONTRACTS));
    localStorage.setItem(STORAGE_KEYS.QUOTATIONS, JSON.stringify(INITIAL_QUOTATIONS));
    localStorage.setItem(STORAGE_KEYS.DELIVERIES, JSON.stringify(INITIAL_DELIVERIES));
    localStorage.setItem(STORAGE_KEYS.INVOICES, JSON.stringify(INITIAL_INVOICES));
    localStorage.setItem(STORAGE_KEYS.INITIALIZED, 'true');
    console.log('初期データを投入しました（見積・納品・請求データを含む）');
  }
}

// ページ読み込み時に初期化
initializeData();

// ========================================
// CRUD操作 - Users
// ========================================

function getUsers() {
  const data = localStorage.getItem(STORAGE_KEYS.USERS);
  return data ? JSON.parse(data) : [];
}

function getUser(id) {
  const users = getUsers();
  return users.find(u => u.id === parseInt(id));
}

// ========================================
// CRUD操作 - Customers
// ========================================

function getCustomers() {
  const data = localStorage.getItem(STORAGE_KEYS.CUSTOMERS);
  return data ? JSON.parse(data) : [];
}

function getCustomer(id) {
  const customers = getCustomers();
  return customers.find(c => c.id === parseInt(id));
}

function saveCustomer(customer) {
  const customers = getCustomers();

  if (customer.id) {
    // 更新
    const index = customers.findIndex(c => c.id === customer.id);
    if (index !== -1) {
      customers[index] = { ...customers[index], ...customer, updated_at: new Date().toISOString() };
    }
  } else {
    // 新規作成
    const maxId = customers.reduce((max, c) => Math.max(max, c.id), 0);
    const year = new Date().getFullYear();
    const number = String(maxId + 1).padStart(3, '0');

    customer.id = maxId + 1;
    customer.customer_number = `CUS-${year}-${number}`;
    customer.created_at = new Date().toISOString();
    customer.updated_at = new Date().toISOString();
    customer.total_sales = 0;
    customer.project_count = 0;

    customers.push(customer);
  }

  localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(customers));
  return customer;
}

function deleteCustomer(id) {
  let customers = getCustomers();
  customers = customers.filter(c => c.id !== parseInt(id));
  localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(customers));
}

// ========================================
// CRUD操作 - Projects
// ========================================

function getProjects() {
  const data = localStorage.getItem(STORAGE_KEYS.PROJECTS);
  return data ? JSON.parse(data) : [];
}

function getProject(id) {
  const projects = getProjects();
  return projects.find(p => p.id === parseInt(id));
}

function saveProject(project) {
  const projects = getProjects();

  if (project.id) {
    // 更新
    const index = projects.findIndex(p => p.id === project.id);
    if (index !== -1) {
      projects[index] = { ...projects[index], ...project, updated_at: new Date().toISOString() };
    }
  } else {
    // 新規作成
    const maxId = projects.reduce((max, p) => Math.max(max, p.id), 0);
    const year = new Date().getFullYear();
    const number = String(maxId + 1).padStart(4, '0');

    project.id = maxId + 1;
    project.project_number = `PRJ-${year}-${number}`;
    project.created_at = new Date().toISOString();
    project.updated_at = new Date().toISOString();

    projects.push(project);
  }

  localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
  return project;
}

function deleteProject(id) {
  let projects = getProjects();
  projects = projects.filter(p => p.id !== parseInt(id));
  localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
}

// ========================================
// CRUD操作 - Contracts
// ========================================

function getContracts() {
  const data = localStorage.getItem(STORAGE_KEYS.CONTRACTS);
  return data ? JSON.parse(data) : [];
}

function getContract(id) {
  const contracts = getContracts();
  return contracts.find(c => c.id === parseInt(id));
}

function saveContract(contract) {
  const contracts = getContracts();

  if (contract.id) {
    // 更新
    const index = contracts.findIndex(c => c.id === contract.id);
    if (index !== -1) {
      contracts[index] = { ...contracts[index], ...contract, updated_at: new Date().toISOString() };
    }
  } else {
    // 新規作成
    const maxId = contracts.reduce((max, c) => Math.max(max, c.id), 0);
    const year = new Date().getFullYear();
    const number = String(maxId + 1).padStart(3, '0');

    contract.id = maxId + 1;
    contract.contract_number = `CON-${year}-${number}`;
    contract.created_at = new Date().toISOString();
    contract.updated_at = new Date().toISOString();

    contracts.push(contract);
  }

  localStorage.setItem(STORAGE_KEYS.CONTRACTS, JSON.stringify(contracts));
  return contract;
}

function deleteContract(id) {
  let contracts = getContracts();
  contracts = contracts.filter(c => c.id !== parseInt(id));
  localStorage.setItem(STORAGE_KEYS.CONTRACTS, JSON.stringify(contracts));
}

// ========================================
// CRUD操作 - Quotations (見積)
// ========================================

function getQuotations() {
  const data = localStorage.getItem(STORAGE_KEYS.QUOTATIONS);
  return data ? JSON.parse(data) : [];
}

function getQuotation(id) {
  const quotations = getQuotations();
  return quotations.find(q => q.id === parseInt(id));
}

function saveQuotation(quotation) {
  const quotations = getQuotations();

  if (quotation.id) {
    // 更新
    const index = quotations.findIndex(q => q.id === quotation.id);
    if (index !== -1) {
      quotations[index] = { ...quotations[index], ...quotation, updated_at: new Date().toISOString() };
    }
  } else {
    // 新規作成
    const maxId = quotations.reduce((max, q) => Math.max(max, q.id), 0);
    const year = new Date().getFullYear();
    const number = String(maxId + 1).padStart(3, '0');

    quotation.id = maxId + 1;
    quotation.quotation_number = `QUO-${year}-${number}`;
    quotation.created_at = new Date().toISOString();
    quotation.updated_at = new Date().toISOString();

    quotations.push(quotation);
  }

  localStorage.setItem(STORAGE_KEYS.QUOTATIONS, JSON.stringify(quotations));
  return quotation;
}

function deleteQuotation(id) {
  let quotations = getQuotations();
  quotations = quotations.filter(q => q.id !== parseInt(id));
  localStorage.setItem(STORAGE_KEYS.QUOTATIONS, JSON.stringify(quotations));
}

// ========================================
// CRUD操作 - Deliveries (納品)
// ========================================

function getDeliveries() {
  const data = localStorage.getItem(STORAGE_KEYS.DELIVERIES);
  return data ? JSON.parse(data) : [];
}

function getDelivery(id) {
  const deliveries = getDeliveries();
  return deliveries.find(d => d.id === parseInt(id));
}

function saveDelivery(delivery) {
  const deliveries = getDeliveries();

  if (delivery.id) {
    // 更新
    const index = deliveries.findIndex(d => d.id === delivery.id);
    if (index !== -1) {
      deliveries[index] = { ...deliveries[index], ...delivery, updated_at: new Date().toISOString() };
    }
  } else {
    // 新規作成
    const maxId = deliveries.reduce((max, d) => Math.max(max, d.id), 0);
    const year = new Date().getFullYear();
    const number = String(maxId + 1).padStart(3, '0');

    delivery.id = maxId + 1;
    delivery.delivery_number = `DEL-${year}-${number}`;
    delivery.created_at = new Date().toISOString();
    delivery.updated_at = new Date().toISOString();

    deliveries.push(delivery);
  }

  localStorage.setItem(STORAGE_KEYS.DELIVERIES, JSON.stringify(deliveries));
  return delivery;
}

function deleteDelivery(id) {
  let deliveries = getDeliveries();
  deliveries = deliveries.filter(d => d.id !== parseInt(id));
  localStorage.setItem(STORAGE_KEYS.DELIVERIES, JSON.stringify(deliveries));
}

// 未請求の納品を取得（請求漏れアラート用）
function getUnbilledDeliveries() {
  const deliveries = getDeliveries();
  return deliveries.filter(d => d.status === 'delivered' && !d.invoice_id);
}

// 指定日数以上経過した未請求納品を取得
function getOverdueUnbilledDeliveries(days = 7) {
  const unbilled = getUnbilledDeliveries();
  const now = new Date();

  return unbilled.filter(d => {
    const deliveryDate = new Date(d.delivery_date);
    const daysPassed = Math.floor((now - deliveryDate) / (1000 * 60 * 60 * 24));
    return daysPassed >= days;
  });
}

// ========================================
// CRUD操作 - Invoices (請求)
// ========================================

function getInvoices() {
  const data = localStorage.getItem(STORAGE_KEYS.INVOICES);
  return data ? JSON.parse(data) : [];
}

function getInvoice(id) {
  const invoices = getInvoices();
  return invoices.find(i => i.id === parseInt(id));
}

function saveInvoice(invoice) {
  const invoices = getInvoices();

  if (invoice.id) {
    // 更新
    const index = invoices.findIndex(i => i.id === invoice.id);
    if (index !== -1) {
      invoices[index] = { ...invoices[index], ...invoice, updated_at: new Date().toISOString() };
    }
  } else {
    // 新規作成
    const maxId = invoices.reduce((max, i) => Math.max(max, i.id), 0);
    const year = new Date().getFullYear();
    const number = String(maxId + 1).padStart(3, '0');

    invoice.id = maxId + 1;
    invoice.invoice_number = `INV-${year}-${number}`;
    invoice.created_at = new Date().toISOString();
    invoice.updated_at = new Date().toISOString();

    invoices.push(invoice);
  }

  localStorage.setItem(STORAGE_KEYS.INVOICES, JSON.stringify(invoices));
  return invoice;
}

function deleteInvoice(id) {
  let invoices = getInvoices();
  invoices = invoices.filter(i => i.id !== parseInt(id));
  localStorage.setItem(STORAGE_KEYS.INVOICES, JSON.stringify(invoices));
}

// 期日超過の請求書を取得（未収金アラート用）
function getOverdueInvoices() {
  const invoices = getInvoices();
  const now = new Date();

  return invoices.filter(i => {
    if (i.status === 'overdue') return true;
    if (i.status === 'issued' && i.due_date) {
      const dueDate = new Date(i.due_date);
      return now > dueDate;
    }
    return false;
  });
}

// 指定期間内に提出された見積のフォローアップが必要なもの
function getQuotationsNeedingFollowup(daysAgo = 7) {
  const quotations = getQuotations();
  const now = new Date();

  return quotations.filter(q => {
    if (q.status !== 'submitted') return false;

    const quotationDate = new Date(q.quotation_date);
    const daysPassed = Math.floor((now - quotationDate) / (1000 * 60 * 60 * 24));
    return daysPassed >= daysAgo;
  });
}

// ========================================
// データリセット機能
// ========================================

function resetAllData() {
  localStorage.removeItem(STORAGE_KEYS.INITIALIZED);
  localStorage.removeItem(STORAGE_KEYS.USERS);
  localStorage.removeItem(STORAGE_KEYS.CUSTOMERS);
  localStorage.removeItem(STORAGE_KEYS.PROJECTS);
  localStorage.removeItem(STORAGE_KEYS.CONTRACTS);
  localStorage.removeItem(STORAGE_KEYS.QUOTATIONS);
  localStorage.removeItem(STORAGE_KEYS.DELIVERIES);
  localStorage.removeItem(STORAGE_KEYS.INVOICES);
  initializeData();
  console.log('全データをリセットしました（見積・納品・請求データを含む）');
  location.reload();
}
