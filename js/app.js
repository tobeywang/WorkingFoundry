const moduleRoutes = {
  announcements: 'announcements.html',
  skills: 'skills.html',
  workflow: 'workflow.html',
  'project-tasks': 'project-tasks.html',
  agency: 'agency.html'
};

const currentPage = window.location.pathname.split('/').pop() || 'index.html';

const announcementData = [
  {
    id: 1,
    type: 'dept',
    typeName: '部門宣導',
    title: '2025 部門 KPI 與跨團隊協作重點',
    date: '2025/12/11',
    author: '部門主管',
    excerpt: '請各組提前檢視目標指標與協作節點，預留測試與驗收時間。',
    relatedSkill: '目標設定與溝通',
    relatedTasks: '月度資產負債表申報, 主管機關法遵報表',
    attachments: ['2025_KPI_Draft.pdf', 'Collaboration_Points.xlsx'],
    relatedAgency: '基金申報'
  },
  {
    id: 2,
    type: 'train',
    typeName: '教育訓練',
    title: '年度資安意識強化線上課程',
    date: '2025/12/04',
    author: '人資/IT',
    excerpt: '年底前需完成互動課程與測驗，將列入績效考核。',
    participants: '張小明, 李美玲, 王大華, 陳小芳, 林志明, 黃美容, 吳德安, 曾靖雯, 陳志豪',
    relatedTasks: '年度資安訓練, 資安測驗',
    relatedSkill: '安全控管',
    relatedAgency: '系統需求'
  },
  {
    id: 3,
    type: 'job',
    typeName: '職能宣導',
    title: '新版 CRM 作業流程更新說明',
    date: '2025/12/02',
    author: '業務小組',
    excerpt: '針對銷售與客服同仁，強化系統操作規範與例外情境處理。',
    relatedTasks: 'CRM 操作手冊更新, 客服例外處理流程',
    relatedSkill: '系統操作',
    relatedAgency: '基金結帳'
  },
  {
    id: 4,
    type: 'dept',
    typeName: '部門宣導',
    title: '年終部門聚餐與外部會客安排',
    date: '2025/12/01',
    author: '行政組',
    excerpt: '聚餐地點與時間投票正在進行，會客日程請洽行政協調。',
    relatedTasks: '聚餐投票, 會客日程協調',
    relatedSkill: '活動協調',
    relatedAgency: '行政庶務'
  }
];

const skillCategories = [
  {
    name: '基金管理技能',
    items: ['基金淨值計算', '投資組合分析', '風險評估', '績效報告製作']
  },
  {
    name: '申報作業技能',
    items: ['法規遵循', '報表製作', '資料審核', '文件管理']
  },
  {
    name: '系統操作技能',
    items: ['資料庫管理', '報表系統操作', '資料整合與匯出']
  }
];

const employees = [
  {
    name: '張小明',
    department: '基金部',
    section: '國內投資科',
    years: 6,
    age: 32,
    skills: [
      { name: '基金淨值計算', red: 2, yellow: 0, green: 1, periods: [{ start: '2022/01/01', end: '2023/06/30' }, { start: '2024/01/01' }] },
      { name: '投資組合分析', red: 0, yellow: 0, green: 1, periods: [{ start: '2023/01/01' }] },
      { name: '風險評估', red: 0, yellow: 1, green: 1, periods: [{ start: '2024/01/01' }] },
      { name: '績效報告製作', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '法規遵循', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '報表製作', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '資料審核', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '文件管理', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '資料整合與匯出', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] }
    ],
    mboScores: [5, 4, 5, 5, 4],
    certifications: ['期貨商業務員', 'ESG 投資分析師', 'CFA Level 2', '風險管理師', '投資分析師'],
    keyTalent: {
      kpiAchievementRate: 200,  // KPI超額達成率 (%)
      keyCertCount: 5,           // 關鍵證照數量
      improvementROI: 300000,    // 改善案效益 (元)
      mentoringHours: 60         // 內部講師/導師時數
    }
  },
  {
    name: '李美玲',
    department: '結帳部',
    section: '基金會計科',
    years: 4,
    age: 29,
    skills: [
      { name: '報表製作', red: 1, yellow: 1, green: 0, periods: [{ start: '2023/01/01', end: '2024/12/31' }] },
      { name: '法規遵循', red: 0, yellow: 1, green: 1, periods: [{ start: '2024/01/01' }] },
      { name: '資料審核', red: 0, yellow: 0, green: 0, periods: [{ start: '2025/01/01' }] },
      { name: '文件管理', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '報表系統操作', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '資料整合與匯出', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '基金淨值計算', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '投資組合分析', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] }
    ],
    mboScores: [4, 4, 3, 4, 4],
    certifications: ['信託業務員', '洗錢防制人員'],
    keyTalent: {
      kpiAchievementRate: 95,
      keyCertCount: 1,
      improvementROI: 50000,
      mentoringHours: 16
    }
  },
  {
    name: '王大華',
    department: '基金部',
    section: '國內投資科',
    years: 3,
    age: 28,
    skills: [
      { name: '績效報告製作', red: 0, yellow: 0, green: 3, periods: [{ start: '2023/01/01' }] },
      { name: '資料整合與匯出', red: 0, yellow: 0, green: 2, periods: [{ start: '2024/01/01' }] },
      { name: '基金淨值計算', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '投資組合分析', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '風險評估', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '法規遵循', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '報表製作', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '資料審核', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '文件管理', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] }
    ],
    mboScores: [5, 5, 5],
    certifications: ['證券分析師 (CSIA)', 'CFA Level 1'],
    keyTalent: {
      kpiAchievementRate: 125,
      keyCertCount: 2,
      improvementROI: 200000,
      mentoringHours: 32
    }
  },
  {
    name: '陳小芳',
    department: '結帳部',
    section: '基金會計科',
    years: 2,
    age: 26,
    skills: [
      { name: '報表系統操作', red: 0, yellow: 1, green: 1, periods: [{ start: '2024/01/01' }] },
      { name: '文件管理', red: 0, yellow: 0, green: 1, periods: [{ start: '2025/01/01' }] },
      { name: '報表製作', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '資料審核', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '法規遵循', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '資料整合與匯出', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '基金淨值計算', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '投資組合分析', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] }
    ],
    mboScores: [4, 4],
    certifications: ['金融市場常識與職業道德'],
    keyTalent: {
      kpiAchievementRate: 100,
      keyCertCount: 0,
      improvementROI: 30000,
      mentoringHours: 8
    }
  },
  {
    name: '林志明',
    department: '基金部',
    section: '國外投資科',
    years: 5,
    age: 35,
    skills: [
      { name: '基金淨值計算', red: 0, yellow: 0, green: 2, periods: [{ start: '2023/01/01' }] },
      { name: '風險評估', red: 0, yellow: 0, green: 1, periods: [{ start: '2024/01/01' }] },
      { name: '資料庫管理', red: 0, yellow: 0, green: 1, periods: [{ start: '2025/01/01' }] },
      { name: '投資組合分析', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '績效報告製作', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '法規遵循', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '報表製作', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '資料審核', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '資料整合與匯出', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] }
    ],
    mboScores: [5, 4, 4, 5, 5],
    certifications: ['FRM', 'PMP'],
    keyTalent: {
      kpiAchievementRate: 118,
      keyCertCount: 2,
      improvementROI: 150000,
      mentoringHours: 28
    }
  },
  {
    name: '黃美容',
    department: '結帳部',
    section: '財務會計科',
    years: 3,
    age: 30,
    skills: [
      { name: '法規遵循', red: 0, yellow: 2, green: 0, periods: [{ start: '2023/01/01' }] },
      { name: '報表製作', red: 0, yellow: 1, green: 1, periods: [{ start: '2024/01/01' }] },
      { name: '資料審核', red: 0, yellow: 0, green: 0, periods: [{ start: '2025/01/01' }] },
      { name: '文件管理', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '報表系統操作', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '資料整合與匯出', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '基金淨值計算', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '投資組合分析', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] }
    ],
    mboScores: [3, 4, 3],
    certifications: ['內控內稽'],
    keyTalent: {
      kpiAchievementRate: 90,
      keyCertCount: 1,
      improvementROI: 25000,
      mentoringHours: 12
    }
  },
  {
    name: '吳德安',
    department: '基金部',
    section: '國外投資科',
    years: 4,
    age: 31,
    skills: [
      { name: '投資組合分析', red: 0, yellow: 0, green: 3, periods: [{ start: '2023/01/01' }] },
      { name: '績效報告製作', red: 0, yellow: 0, green: 2, periods: [{ start: '2024/01/01' }] },
      { name: '風險評估', red: 0, yellow: 0, green: 1, periods: [{ start: '2025/01/01' }] },
      { name: '基金淨值計算', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '法規遵循', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '報表製作', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '資料審核', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '文件管理', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '資料整合與匯出', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '資料庫管理', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] }
    ],
    mboScores: [5, 5, 4, 5],
    certifications: ['證券商高級業務員', '期貨商業務員'],
    keyTalent: {
      kpiAchievementRate: 122,
      keyCertCount: 2,
      improvementROI: 180000,
      mentoringHours: 36
    }
  },
  {
    name: '曾靖雯',
    department: '結帳部',
    section: '財務會計科',
    years: 1,
    age: 24,
    skills: [
      { name: '文件管理', red: 0, yellow: 0, green: 1, periods: [{ start: '2025/01/01' }] },
      { name: '報表系統操作', red: 0, yellow: 0, green: 0, periods: [{ start: '2025/06/01' }] },
      { name: '資料整合與匯出', red: 0, yellow: 0, green: 0, periods: [{ start: '2025/09/01' }] },
      { name: '報表製作', red: 0, yellow: 0, green: 0, periods: [{ start: '2025/01/01' }] },
      { name: '資料審核', red: 0, yellow: 0, green: 0, periods: [{ start: '2025/01/01' }] },
      { name: '法規遵循', red: 0, yellow: 0, green: 0, periods: [{ start: '2025/01/01' }] },
      { name: '基金淨值計算', red: 0, yellow: 0, green: 0, periods: [{ start: '2025/01/01' }] },
      { name: '投資組合分析', red: 0, yellow: 0, green: 0, periods: [{ start: '2025/01/01' }] }
    ],
    mboScores: [4],
    certifications: ['多益 850分'],
    keyTalent: {
      kpiAchievementRate: 105,
      keyCertCount: 0,
      improvementROI: 15000,
      mentoringHours: 4
    }
  },
  {
    name: '陳志豪',
    department: '系統部',
    section: '系統開發科',
    years: 2,
    age: 27,
    skills: [
      { name: '資料庫管理', red: 0, yellow: 1, green: 2, periods: [{ start: '2024/01/01' }] },
      { name: '資料整合與匯出', red: 0, yellow: 0, green: 2, periods: [{ start: '2024/06/01' }] },
      { name: '系統操作', red: 0, yellow: 0, green: 0, periods: [{ start: '2025/01/01' }] },
      { name: '基金淨值計算', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '投資組合分析', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '風險評估', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '法規遵循', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] },
      { name: '報表製作', red: 0, yellow: 0, green: 0, periods: [{ start: '2024/01/01' }] }
    ],
    mboScores: [4, 5],
    certifications: ['AWS Certified Solutions Architect', 'SQL Server MCSA'],
    keyTalent: {
      kpiAchievementRate: 110,
      keyCertCount: 2,
      improvementROI: 300000,
      mentoringHours: 20
    }
  }
];

const skillMatrix = [
  {
    category: '基金管理技能',
    rows: [
      { work: '基金淨值計算', holders: '張小明、林志明', count: 2, riskLevel: 'high', riskCount: 5 },
      { work: '投資組合分析', holders: '張小明、王大華、吳德安', count: 3, riskLevel: 'medium', riskCount: 3 },
      { work: '風險評估', holders: '張小明、林志明、吳德安', count: 3, riskLevel: 'low', riskCount: 1 },
      { work: '績效報告製作', holders: '王大華、吳德安', count: 2, riskLevel: 'low', riskCount: 0 }
    ]
  },
  {
    category: '申報作業技能',
    rows: [
      { work: '法規遵循', holders: '李美玲、黃美容', count: 2, riskLevel: 'high', riskCount: 7 },
      { work: '報表製作', holders: '李美玲、陳小芳、黃美容', count: 3, riskLevel: 'medium', riskCount: 4 },
      { work: '資料審核', holders: '李美玲、黃美容', count: 2, riskLevel: 'medium', riskCount: 2 },
      { work: '文件管理', holders: '陳小芳、曾靖雯', count: 2, riskLevel: 'low', riskCount: 0 }
    ]
  },
  {
    category: '系統操作技能',
    rows: [
      { work: '資料庫管理', holders: '陳志豪、林志明', count: 2, riskLevel: 'low', riskCount: 1 },
      { work: '報表系統操作', holders: '陳小芳、曾靖雯', count: 2, riskLevel: 'low', riskCount: 1 },
      { work: '資料整合與匯出', holders: '王大華、曾靖雯、陳志豪', count: 3, riskLevel: 'medium', riskCount: 3 }
    ]
  }
];

// list of skill names that should show the automation icon
const automatedSkills = [
  // add skill names here, e.g. '報表製作', '資料整合與匯出'
  '報表製作',
  '資料整合與匯出',
  '基金淨值計算',
  '資料審核'
];

const skillDetailsData = {
  '基金淨值計算': {
    red: [
      { date: '2025/11/10', user: '張小明', issue: '淨值計算公式引用錯誤', measures: ['更新 Excel 範本', '增加複核機制', '人員重新教育訓練'] },
      { date: '2025/12/05', user: '張小明', issue: '匯率資料抓取延遲導致淨值延後發布', measures: ['建立自動化匯率監控系統', '設定異常警示通知'] }
    ],
    yellow: [],
    green: [
      { date: '2025/10/20', user: '張小明', desc: '優化淨值計算自動化腳本，縮短 15 分鐘作業時間' },
      { date: '2025/11/15', user: '林志明', desc: '提出淨值核對自動化建議' },
      { date: '2025/12/10', user: '林志明', desc: '建立淨值異常檢核表' }
    ]
  },
  '投資組合分析': {
    red: [],
    yellow: [],
    green: [
      { date: '2025/11/01', user: '張小明', desc: '導入新版分析工具' },
      { date: '2025/12/12', user: '吳德安', desc: '優化報表呈現方式' },
      { date: '2025/12/15', user: '吳德安', desc: '建立自動化分析模組' },
      { date: '2025/12/18', user: '吳德安', desc: '提出跨部門資料整合方案' }
    ]
  },
  '風險評估': {
    red: [],
    yellow: [
      { date: '2025/12/01', user: '張小明', issue: '風險指標參數設定偏移', measures: ['建立參數定期校對流程'] }
    ],
    green: [
      { date: '2025/11/20', user: '張小明', desc: '建立風險預警模型' },
      { date: '2025/12/05', user: '吳德安', desc: '優化風險報告格式' }
    ]
  },
  '報表製作': {
    red: [
      { date: '2025/11/25', user: '李美玲', issue: '月報數據加總錯誤', measures: ['增加系統自動校對功能', '雙人覆核流程強化'] }
    ],
    yellow: [
      { date: '2025/12/10', user: '李美玲', issue: '報表格式未依最新規範調整', measures: ['建立格式檢查清單'] },
      { date: '2025/12/15', user: '黃美容', issue: '報表提交時間延遲', measures: ['調整作業排程'] }
    ],
    green: [
      { date: '2025/12/18', user: '黃美容', desc: '提出報表自動化生成方案' }
    ]
  },
  '法規遵循': {
    red: [],
    yellow: [
      { date: '2025/11/15', user: '李美玲', issue: '法規更新追蹤遺漏', measures: ['訂閱法規自動通知服務'] },
      { date: '2025/12/01', user: '黃美容', issue: '申報文件存檔不全', measures: ['建立文件歸檔標準作業程序'] },
      { date: '2025/12/05', user: '黃美容', issue: '法規解釋理解偏差', measures: ['定期舉辦內部研討會'] }
    ],
    green: [
      { date: '2025/12/10', user: '李美玲', desc: '建立法規遵循檢查清單' }
    ]
  },
  '資料庫管理': {
    red: [],
    yellow: [
      { date: '2025/12/12', user: '陳志豪', issue: '索引重建時間過長影響效能', measures: ['調整維護排程至離峰時段'] }
    ],
    green: [
      { date: '2025/11/30', user: '陳志豪', desc: '優化資料庫查詢效能' },
      { date: '2025/12/05', user: '陳志豪', desc: '建立自動備份監控腳本' },
      { date: '2025/12/10', user: '林志明', desc: '提出資料庫架構優化建議' },
      { date: '2025/12/15', user: '林志明', desc: '建立資料清理自動化流程' }
    ]
  }
};

const autoIconHtml = '<span class="auto-icon" title="自動化" aria-label="自動化">' +
  '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
  '<path fill-rule="evenodd" clip-rule="evenodd" d="M14 2C14 2.74028 13.5978 3.38663 13 3.73244V4H20C21.6569 4 23 5.34315 23 7V19C23 20.6569 21.6569 22 20 22H4C2.34315 22 1 20.6569 1 19V7C1 5.34315 2.34315 4 4 4H11V3.73244C10.4022 3.38663 10 2.74028 10 2C10 0.895431 10.8954 0 12 0C13.1046 0 14 0.895431 14 2ZM4 6H11H13H20C20.5523 6 21 6.44772 21 7V19C21 19.5523 20.5523 20 20 20H4C3.44772 20 3 19.5523 3 19V7C3 6.44772 3.44772 6 4 6ZM15 11.5C15 10.6716 15.6716 10 16.5 10C17.3284 10 18 10.6716 18 11.5C18 12.3284 17.3284 13 16.5 13C15.6716 13 15 12.3284 15 11.5ZM16.5 8C14.567 8 13 9.567 13 11.5C13 13.433 14.567 15 16.5 15C18.433 15 20 13.433 20 11.5C20 9.567 18.433 8 16.5 8ZM7.5 10C6.67157 10 6 10.6716 6 11.5C6 12.3284 6.67157 13 7.5 13C8.32843 13 9 12.3284 9 11.5C9 10.6716 8.32843 10 7.5 10ZM4 11.5C4 9.567 5.567 8 7.5 8C9.433 8 11 9.567 11 11.5C11 13.433 9.433 15 7.5 15C5.567 15 4 13.433 4 11.5ZM10.8944 16.5528C10.6474 16.0588 10.0468 15.8586 9.55279 16.1056C9.05881 16.3526 8.85858 16.9532 9.10557 17.4472C9.68052 18.5971 10.9822 19 12 19C13.0178 19 14.3195 18.5971 14.8944 17.4472C15.1414 16.9532 14.9412 16.3526 14.4472 16.1056C13.9532 15.8586 13.3526 16.0588 13.1056 16.5528C13.0139 16.7362 12.6488 17 12 17C11.3512 17 10.9861 16.7362 10.8944 16.5528Z" fill="currentColor"/>' +
  '</svg></span>';

const sopIconHtml = '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="width: 1em; height: 1em; display: inline-block; vertical-align: -0.125em;" aria-hidden="true">' +
  '<path d="M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2Z" fill="#3b82f6"/>' +
  '<path d="M14 2V8H20L14 2Z" fill="#1e40af"/>' +
  '<path d="M7 12H17V14H7V12Z" fill="white"/>' +
  '<path d="M7 16H17V18H7V16Z" fill="white"/>' +
  '</svg>';

const kanbanTasks = [
  {
    id: 1,
    title: '撰寫週報告',
    deadline: '今天截止',
    description: '整理本週成果並提出改善方向。',
    category: '每週',
    status: '待處理',
    relatedAnnouncementId: 1,
    relatedSkill: '報表製作'
  },
  {
    id: 2,
    title: '部門會議資料準備',
    deadline: '3天後',
    description: '收集 KPI 進度與資安測試結果。',
    category: '每週',
    status: '進行中',
    relatedAnnouncementId: 1,
    relatedSkill: '目標設定與溝通'
  },
  {
    id: 3,
    title: '月度銷售報表',
    deadline: '5天後',
    description: '整合 CRM 與財務系統資料。',
    category: '每月',
    status: '待處理',
    relatedAnnouncementId: 3,
    relatedSkill: '系統操作'
  },
  {
    id: 4,
    title: '客戶需求調研',
    deadline: '明天',
    description: '完成線上問卷並整理重點。',
    category: '日常',
    status: '進行中',
    relatedAnnouncementId: 3,
    relatedSkill: '系統操作'
  },
  {
    id: 5,
    title: '季度策略討論',
    deadline: '10天後',
    description: '擬定下一季產品策略與時程。',
    category: '每季',
    status: '待審核',
    relatedAnnouncementId: 2,
    relatedSkill: '安全控管'
  },
  {
    id: 6,
    title: '產品規格文件',
    deadline: '已過期 2天',
    description: '補齊文件後送交主管審核。',
    category: '每月',
    status: '待審核',
    relatedAnnouncementId: 2,
    relatedSkill: '系統操作'
  }
];

const jobData = [
  {
    id: 1,
    title: '基金申報',
    tasks: [
      {
        name: '月度資產負債表申報',
        owner: '張小明',
        deputy1: '李美玲',
        deputy2: '陳志豪',
        deputy3: '王大華',
        desc: '每月10日前完成檔案上傳與核對。',
        time: '09:00',
        sops: [
          { title: '資產負債表申報流程', path: '\\共享資料夾\SOP\基金申報\資產負債表申報流程_v2.3.pdf' },
          { title: '檔案上傳檢核表', path: '\\共享資料夾\SOP\基金申報\檔案上傳檢核表.xlsx' }
        ]
      },
      {
        name: '主管機關法遵報表',
        owner: '張小明',
        deputy1: '陳志豪',
        deputy2: '李美玲',
        deputy3: '林志明',
        desc: '流動性風險指標填報 (金管會)。',
        time: '14:30',
        sops: [
          { title: '金管會法遵報表填報指引', path: '\\共享資料夾\SOP\基金申報\金管會法遵報表填報指引_v1.5.pdf' },
          { title: '流動性風險指標計算說明', path: '\\共享資料夾\SOP\基金申報\流動性風險指標計算.docx' },
          { title: '報表範例與常見問題', path: '\\共享資料夾\SOP\基金申報\報表範例FAQ.pdf' },
          { title: '依據法源：金融監督管理委員會報表規範', path: '\\共享資料夾\SOP\基金申報\依據法源_報表規範.pdf' }
        ]
      },
      {
        name: '基金淨值計算',
        owner: '張小明',
        deputy1: '林志明',
        deputy2: '李美玲',
        deputy3: '吳德安',
        desc: '每日基金淨值核算與發布。',
        time: '08:30',
        sops: [
          { title: '淨值計算作業手冊', path: '\\共享資料夾\SOP\基金管理\淨值計算作業手冊.pdf' }
        ]
      },
      {
        name: '投資組合分析',
        owner: '張小明',
        deputy1: '王大華',
        deputy2: '吳德安',
        deputy3: '林志明',
        desc: '週度投資組合風險與績效分析。',
        time: '10:00',
        sops: [
          { title: '投組分析工具使用說明', path: '\\共享資料夾\SOP\基金管理\投組分析工具.docx' }
        ]
      },
      {
        name: '風險評估',
        owner: '張小明',
        deputy1: '吳德安',
        deputy2: '林志明',
        deputy3: '李美玲',
        desc: '每日風險指標監控與異常回報。',
        time: '11:00',
        sops: [
          { title: '風險評估作業要點', path: '\\共享資料夾\SOP\基金管理\風險評估作業要點.pdf' }
        ]
      },
      {
        name: '績效報告製作',
        owner: '張小明',
        deputy1: '王大華',
        deputy2: '吳德安',
        deputy3: '陳志豪',
        desc: '月度基金績效報告彙整。',
        time: '15:00',
        sops: [
          { title: '績效報告製作手冊', path: '\\共享資料夾\SOP\基金管理\績效報告製作手冊.pdf' }
        ]
      },
      {
        name: '境外基金申報作業',
        owner: '王大華',
        deputy1: '林志明',
        deputy2: '張小明',
        deputy3: '曾靖雯',
        desc: '境外基金月報與季報申報。',
        time: '10:00',
        sops: [
          { title: '境外基金申報作業規範', path: '\\共享資料夾\SOP\基金申報\境外基金申報作業規範_v3.1.pdf' },
          { title: '依據法源：境外基金申報相關辦法', path: '\\共享資料夾\SOP\基金申報\依據法源_境外基金申報辦法.pdf' }
        ]
      },
      {
        name: '投信投顧公會報表',
        owner: '李美玲',
        deputy1: '張小明',
        deputy2: '陳小芳',
        deputy3: '黃美容',
        desc: '公會規定之定期申報表。',
        time: '13:00',
        sops: [
          { title: '公會報表填報手冊', path: '\\共享資料夾\SOP\基金申報\公會報表填報手冊.pdf' },
          { title: '報表系統操作說明', path: '\\共享資料夾\SOP\基金申報\報表系統操作說明.pptx' }
        ]
      },
      {
        name: '資料整合與匯出',
        owner: '王大華',
        deputy1: '曾靖雯',
        deputy2: '陳志豪',
        deputy3: '張小明',
        desc: '整合各系統資料並匯出報表。',
        time: '16:30',
        sops: [
          { title: '資料整合與匯出流程', path: '\\共享資料夾\SOP\系統操作\資料整合與匯出.pdf' }
        ]
      }
    ]
  },
  {
    id: 2,
    title: '基金結帳',
    tasks: [
      {
        name: '每日 NAV 計算',
        owner: '李美玲',
        deputy1: '張小明',
        deputy2: '林志明',
        deputy3: '陳小芳',
        desc: '核對交易明細並發佈淨值。',
        time: '08:30',
        sops: [
          { title: 'NAV計算標準作業流程', path: '\\共享資料夾\SOP\基金結帳\NAV計算標準作業流程_v4.2.pdf' },
          { title: '交易明細核對檢查表', path: '\\共享資料夾\SOP\基金結帳\交易明細核對檢查表.xlsx' },
          { title: '依據法源：基金淨值計算相關規定', path: '\\共享資料夾\SOP\基金結帳\依據法源_淨值計算規定.pdf' }
        ]
      },
      {
        name: '收益分配作業',
        owner: '陳小芳',
        deputy1: '陳志豪',
        deputy2: '曾靖雯',
        deputy3: '李美玲',
        desc: '季配息基金公告與匯款。',
        time: '10:00',
        sops: [
          { title: '收益分配作業指引', path: '\\共享資料夾\SOP\基金結帳\收益分配作業指引_v2.0.pdf' },
          { title: '配息計算與匯款流程', path: '\\共享資料夾\SOP\基金結帳\配息計算與匯款流程.docx' }
        ]
      },
      {
        name: '月底基金結算',
        owner: '黃美容',
        deputy1: '李美玲',
        deputy2: '陳小芳',
        deputy3: '張小明',
        desc: '基金淨值結算與對帳。',
        time: '16:00',
        sops: [
          { title: '月底結算作業手冊', path: '\\共享資料夾\SOP\基金結帳\月底結算作業手冊_v3.5.pdf' }
        ]
      },
      {
        name: '基金費用計算',
        owner: '陳志豪',
        deputy: '曾靖雯',
        desc: '管理費、保管費等費用計提。',
        time: '09:00',
        sops: [
          { title: '費用計算標準與公式', path: '\\共享資料夾\SOP\基金結帳\費用計算標準與公式.pdf' },
          { title: '費用計提檢核表', path: '\\共享資料夾\SOP\基金結帳\費用計提檢核表.xlsx' }
        ]
      },
      {
        name: '交易資料核對',
        owner: '吳德安',
        deputy: '陳志豪',
        desc: '與保管銀行交易資料核對。',
        time: '08:30',
        sops: [
          { title: '保管銀行資料核對流程', path: '\\共享資料夾\SOP\基金結帳\保管銀行資料核對流程_v2.1.pdf' }
        ]
      }
    ]
  },
  {
    id: 3,
    title: '系統需求',
    tasks: [
      {
        name: '新商品系統 UAT',
        owner: '陳志豪',
        deputy: '張主管',
        desc: '設定新基金參數並測試。',
        time: '11:00',
        sops: [
          { title: 'UAT測試規範與流程', path: '\共享資料夾\SOP\系統需求\UAT測試規範與流程_v1.8.pdf' },
          { title: '新基金參數設定指引', path: '\共享資料夾\SOP\系統需求\新基金參數設定指引.docx' }
        ]
      },
      {
        name: 'Bug 追蹤與修復',
        owner: '陳志豪',
        deputy: '王大明',
        desc: '彙整系統異常並追蹤 IT。',
        sops: [
          { title: 'Bug回報與追蹤流程', path: '\共享資料夾\SOP\系統需求\Bug回報與追蹤流程.pdf' }
        ]
      },
      {
        name: '系統權限管理',
        owner: '張主管',
        deputy: '陳志豪',
        desc: '使用者權限審核與調整。',
        time: '14:30',
        sops: [
          { title: '權限管理規範', path: '\共享資料夾\SOP\系統需求\權限管理規範_v2.0.pdf' },
          { title: '權限申請與審核表單', path: '\共享資料夾\SOP\系統需求\權限申請與審核表單.xlsx' }
        ]
      },
      {
        name: '資料備份檢查',
        owner: '陳志豪',
        deputy: '林小華',
        desc: '確認每日資料備份完整性。',
        time: '17:00',
        sops: [
          { title: '資料備份檢查清單', path: '\共享資料夾\SOP\系統需求\資料備份檢查清單.pdf' },
          { title: '備份異常處理程序', path: '\共享資料夾\SOP\系統需求\備份異常處理程序.docx' }
        ]
      }
    ]
  },
  {
    id: 4,
    title: '行政庶務',
    tasks: [
      {
        name: '部門費用請款',
        owner: '林小華',
        deputy: '王大明',
        desc: '交際費、差旅費與設備採購請款。',
        sops: [
          { title: '費用請款流程與單據', path: '\共享資料夾\SOP\行政庶務\費用請款流程與單據_v1.3.pdf' }
        ]
      },
      {
        name: '會議室預約管理',
        owner: '林小華',
        deputy: '李小美',
        desc: '協調部門會議室使用。',
        time: '13:00',
        sops: [
          { title: '會議室預約系統使用說明', path: '\共享資料夾\SOP\行政庶務\會議室預約系統使用說明.pdf' }
        ]
      },
      {
        name: '文件歸檔作業',
        owner: '林小華',
        deputy: '王大明',
        desc: '月度文件整理與歸檔。',
        time: '15:00',
        sops: [
          { title: '文件歸檔管理辦法', path: '\共享資料夾\SOP\行政庶務\文件歸檔管理辦法_v2.2.pdf' },
          { title: '文件分類與編號規則', path: '\共享資料夾\SOP\行政庶務\文件分類與編號規則.xlsx' }
        ]
      }
    ]
  }
];

const personnelStatusData = [
  {
    id: 1,
    type: 'leave',
    employee: '張小明',
    startDate: '2025/12/26',
    endDate: '2025/12/30',
    reason: '特休',
    status: '已核准',
    assignments: [
      { taskName: '月度資產負債表申報', target: '李美玲', startDate: '2025/12/26', endDate: '2025/12/30' },
      { taskName: '主管機關法遵報表', target: '陳志豪', startDate: '2025/12/26', endDate: '2025/12/30' },
      { taskName: '基金淨值計算', target: '林志明', startDate: '2025/12/26', endDate: '2025/12/30' },
      { taskName: '投資組合分析', target: '王大華', startDate: '2025/12/26', endDate: '2025/12/30' },
      { taskName: '風險評估', target: '吳德安', startDate: '2025/12/26', endDate: '2025/12/30' },
      { taskName: '績效報告製作', target: '王大華', startDate: '2025/12/26', endDate: '2025/12/30' }
    ]
  },
  {
    id: 2,
    type: 'handover',
    employee: '王大華',
    effectiveDate: '2026/01/01',
    reason: '離職交接',
    status: '進行中',
    assignments: [
      { taskName: '境外基金申報作業', target: '林志明', startDate: '2026/01/01', endDate: '' },
      { taskName: '資料整合與匯出', target: '曾靖雯', startDate: '2026/01/01', endDate: '' }
    ]
  }
];

// 職能作業程序數據
const procedureData = [
  {
    id: 1,
    name: '基金申報流程',
    category: '基金申報',
    departments: ['基金部', '財務部'],
    description: '涵蓋月度資產負債表申報與主管機關法遵報表的完整流程',
    owner: '張小明',
    createdDate: '2025/10/15',
    lastUpdated: '2025/12/20',
    effectiveDate: '2026/01/01',
    version: '2.1',
    versions: [
      { 
        version: '2.1', 
        date: '2025/12/20', 
        author: '張小明', 
        changes: '優化財務數據驗證流程，新增時間規範',
        steps: [
          { step: 1, dept: '基金部', action: '彙整基金資料', time: '09:00', responsible: '張小明' },
          { step: 2, dept: '基金部', action: '審核資料完整性', time: '10:30', responsible: '李美玲' },
          { step: 3, dept: '財務部', action: '財務數據驗證', time: '13:00', responsible: '王財務' },
          { step: 4, dept: '基金部', action: '上傳至主管機關系統', time: '15:00', responsible: '張小明' }
        ]
      },
      { 
        version: '2.0', 
        date: '2025/11/15', 
        author: '張小明', 
        changes: '配合新系統調整申報流程',
        steps: [
          { step: 1, dept: '基金部', action: '彙整基金資料', time: '09:00', responsible: '張小明' },
          { step: 2, dept: '基金部', action: '審核資料完整性', time: '11:00', responsible: '李美玲' },
          { step: 3, dept: '財務部', action: '財務數據驗證', time: '14:00', responsible: '王財務' },
          { step: 4, dept: '基金部', action: '上傳至新系統', time: '16:00', responsible: '張小明' }
        ]
      },
      { 
        version: '1.0', 
        date: '2025/10/15', 
        author: '李美玲', 
        changes: '初始版本建立',
        steps: [
          { step: 1, dept: '基金部', action: '彙整基金資料', time: '', responsible: '張小明' },
          { step: 2, dept: '基金部', action: '審核資料完整性', time: '', responsible: '李美玲' },
          { step: 3, dept: '基金部', action: '上傳至主管機關系統', time: '', responsible: '張小明' }
        ]
      }
    ],
    steps: [
      { step: 1, dept: '基金部', action: '彙整基金資料', time: '09:00', responsible: '張小明' },
      { step: 2, dept: '基金部', action: '審核資料完整性', time: '10:30', responsible: '李美玲' },
      { step: 3, dept: '財務部', action: '財務數據驗證', time: '13:00', responsible: '王財務' },
      { step: 4, dept: '基金部', action: '上傳至主管機關系統', time: '15:00', responsible: '張小明' }
    ],
    documents: [
      { name: '申報流程圖', path: '\\共享資料夾\SOP\職能\基金申報流程圖.pdf', stepIndex: null },
      { name: '檢核清單', path: '\\共享資料夾\SOP\職能\申報檢核清單.xlsx', stepIndex: 2 }
    ],
    comments: [
      { id: 1, author: '張小明', date: '2025/12/20', content: '請注意月底前3天需提前準備' },
      { id: 2, author: '李美玲', date: '2025/12/21', content: '財務部審核時間通常需要2天' }
    ]
  },
  {
    id: 2,
    name: '基金淨值計算作業',
    category: '基金結帳',
    departments: ['基金部'],
    description: '每日基金淨值計算、核對與發布的標準作業程序',
    owner: '李美玲',
    createdDate: '2025/09/01',
    lastUpdated: '2025/12/18',
    effectiveDate: '2026/01/05',
    version: '1.5',
    versions: [
      { 
        version: '1.5', 
        date: '2025/12/18', 
        author: '李美玲', 
        changes: '新增作業時間規範，優化系統自動化流程',
        steps: [
          { step: 1, dept: '基金部', action: '收集交易資料', time: '08:30', responsible: '李美玲' },
          { step: 2, dept: '基金部', action: '計算淨值', time: '09:00', responsible: '系統自動' },
          { step: 3, dept: '基金部', action: '人工核對', time: '09:30', responsible: '陳小芳' },
          { step: 4, dept: '基金部', action: '發布淨值', time: '10:00', responsible: '李美玲' }
        ]
      },
      { 
        version: '1.2', 
        date: '2025/10/20', 
        author: '陳小芳', 
        changes: '更新核對標準',
        steps: [
          { step: 1, dept: '基金部', action: '收集交易資料', time: '08:30', responsible: '李美玲' },
          { step: 2, dept: '基金部', action: '計算淨值', time: '09:00', responsible: '系統自動' },
          { step: 3, dept: '基金部', action: '人工核對', time: '09:30', responsible: '陳小芳' },
          { step: 4, dept: '基金部', action: '發布淨值', time: '10:30', responsible: '李美玲' }
        ]
      },
      { 
        version: '1.0', 
        date: '2025/09/01', 
        author: '李美玲', 
        changes: '初始版本建立',
        steps: [
          { step: 1, dept: '基金部', action: '收集交易資料', time: '', responsible: '李美玲' },
          { step: 2, dept: '基金部', action: '計算淨值', time: '', responsible: '系統自動' },
          { step: 3, dept: '基金部', action: '人工核對並發布', time: '', responsible: '李美玲' }
        ]
      }
    ],
    steps: [
      { step: 1, dept: '基金部', action: '收集交易資料', time: '08:30', responsible: '李美玲' },
      { step: 2, dept: '基金部', action: '計算淨值', time: '09:00', responsible: '系統自動' },
      { step: 3, dept: '基金部', action: '人工核對', time: '09:30', responsible: '陳小芳' },
      { step: 4, dept: '基金部', action: '發布淨值', time: '10:00', responsible: '李美玲' }
    ],
    documents: [
      { name: 'NAV計算說明', path: '\\共享資料夾\SOP\職能\NAV計算說明.pdf', stepIndex: null }
    ],
    comments: [
      { id: 1, author: '陳小芳', date: '2025/12/18', content: '系統升級後計算速度提升30%' }
    ]
  },
  {
    id: 3,
    name: '系統需求提報與追蹤',
    category: '系統需求',
    departments: ['基金部', 'IT部'],
    description: '從需求提出、評估、開發到上線的完整流程',
    owner: '陳志豪',
    createdDate: '2025/08/10',
    lastUpdated: '2025/12/15',
    effectiveDate: '2025/12/20',
    version: '3.0',
    versions: [
      { 
        version: '3.0', 
        date: '2025/12/15', 
        author: '陳志豪', 
        changes: '新增UAT測試規範，調整上線時間',
        steps: [
          { step: 1, dept: '基金部', action: '填寫需求單', time: '09:00', responsible: '需求提出人' },
          { step: 2, dept: 'IT部', action: '需求評估', time: '14:00', responsible: 'IT主管' },
          { step: 3, dept: 'IT部', action: '開發實作', time: '09:00', responsible: 'IT團隊' },
          { step: 4, dept: '基金部', action: 'UAT測試', time: '10:00', responsible: '陳志豪' },
          { step: 5, dept: 'IT部', action: '上線部署', time: '16:00', responsible: 'IT團隊' }
        ]
      },
      { 
        version: '2.1', 
        date: '2025/11/01', 
        author: '王IT', 
        changes: '優化需求評估流程',
        steps: [
          { step: 1, dept: '基金部', action: '填寫需求單', time: '09:00', responsible: '需求提出人' },
          { step: 2, dept: 'IT部', action: '需求評估', time: '14:00', responsible: 'IT主管' },
          { step: 3, dept: 'IT部', action: '開發實作', time: '', responsible: 'IT團隊' },
          { step: 4, dept: 'IT部', action: '上線部署', time: '17:00', responsible: 'IT團隊' }
        ]
      },
      { 
        version: '2.0', 
        date: '2025/09/10', 
        author: '陳志豪', 
        changes: '增加開發追蹤機制',
        steps: [
          { step: 1, dept: '基金部', action: '填寫需求單', time: '', responsible: '需求提出人' },
          { step: 2, dept: 'IT部', action: '需求評估與開發', time: '', responsible: 'IT團隊' },
          { step: 3, dept: 'IT部', action: '上線部署', time: '', responsible: 'IT團隊' }
        ]
      },
      { 
        version: '1.0', 
        date: '2025/08/10', 
        author: '陳志豪', 
        changes: '初始版本建立',
        steps: [
          { step: 1, dept: '基金部', action: '填寫需求單', time: '', responsible: '需求提出人' },
          { step: 2, dept: 'IT部', action: '開發與上線', time: '', responsible: 'IT團隊' }
        ]
      }
    ],
    steps: [
      { step: 1, dept: '基金部', action: '填寫需求單', time: '09:00', responsible: '需求提出人' },
      { step: 2, dept: 'IT部', action: '需求評估', time: '14:00', responsible: 'IT主管' },
      { step: 3, dept: 'IT部', action: '開發實作', time: '09:00', responsible: 'IT團隊' },
      { step: 4, dept: '基金部', action: 'UAT測試', time: '10:00', responsible: '陳志豪' },
      { step: 5, dept: 'IT部', action: '上線部署', time: '16:00', responsible: 'IT團隊' }
    ],
    documents: [
      { name: '需求單範本', path: '\\共享資料夾\SOP\職能\系統需求單範本.docx', stepIndex: 1 },
      { name: 'UAT測試規範', path: '\\共享資料夾\SOP\職能\UAT測試規範.pdf', stepIndex: 4 }
    ],
    comments: [
      { id: 1, author: '陳志豪', date: '2025/12/15', content: 'UAT階段至少需要5個工作天' },
      { id: 2, author: '王IT', date: '2025/12/16', content: '請確保需求單描述清楚，避免重複溝通' }
    ]
  },
  {
    id: 4,
    name: '跨部門資料核對作業',
    category: '基金結帳',
    departments: ['基金部', '財務部', '資訊部'],
    description: '與保管銀行及內部系統的資料核對流程',
    owner: '吳德安',
    createdDate: '2025/11/01',
    lastUpdated: '2025/12/22',
    effectiveDate: '2026/01/01',
    version: '1.2',
    versions: [
      { 
        version: '1.2', 
        date: '2025/12/22', 
        author: '吳德安', 
        changes: '新增時間規範，優化差異處理流程',
        steps: [
          { step: 1, dept: '基金部', action: '匯出交易資料', time: '09:00', responsible: '吳德安' },
          { step: 2, dept: '資訊部', action: '提供系統資料', time: '10:00', responsible: '系統自動' },
          { step: 3, dept: '財務部', action: '核對銀行對帳單', time: '13:00', responsible: '財務人員' },
          { step: 4, dept: '基金部', action: '差異分析與處理', time: '15:00', responsible: '吳德安' }
        ]
      },
      { 
        version: '1.1', 
        date: '2025/11/25', 
        author: '財務人員', 
        changes: '更新銀行對帳單核對標準',
        steps: [
          { step: 1, dept: '基金部', action: '匯出交易資料', time: '09:00', responsible: '吳德安' },
          { step: 2, dept: '資訊部', action: '提供系統資料', time: '10:00', responsible: '系統自動' },
          { step: 3, dept: '財務部', action: '核對銀行對帳單', time: '14:00', responsible: '財務人員' },
          { step: 4, dept: '基金部', action: '差異分析與處理', time: '16:00', responsible: '吳德安' }
        ]
      },
      { 
        version: '1.0', 
        date: '2025/11/01', 
        author: '吳德安', 
        changes: '初始版本建立',
        steps: [
          { step: 1, dept: '基金部', action: '匯出交易資料', time: '', responsible: '吳德安' },
          { step: 2, dept: '財務部', action: '核對銀行對帳單', time: '', responsible: '財務人員' },
          { step: 3, dept: '基金部', action: '差異處理', time: '', responsible: '吳德安' }
        ]
      }
    ],
    steps: [
      { step: 1, dept: '基金部', action: '匯出交易資料', time: '09:00', responsible: '吳德安' },
      { step: 2, dept: '資訊部', action: '提供系統資料', time: '10:00', responsible: '系統自動' },
      { step: 3, dept: '財務部', action: '核對銀行對帳單', time: '13:00', responsible: '財務人員' },
      { step: 4, dept: '基金部', action: '差異分析與處理', time: '15:00', responsible: '吳德安' }
    ],
    documents: [
      { name: '核對作業手冊', path: '\\共享資料夾\SOP\職能\資料核對手冊.pdf' }
    ],
    comments: [
      { id: 1, author: '吳德安', date: '2025/12/22', content: '月底核對時間較長，請提早安排' }
    ]
  },
  {
    id: 5,
    name: '費用報銷申請',
    category: '行政庶務',
    departments: ['全體部門', '行政部', '財務部'],
    description: '員工費用報銷申請、審核與撥款流程',
    owner: '林小華',
    createdDate: '2025/07/20',
    lastUpdated: '2025/11/30',
    effectiveDate: '2025/12/01',
    version: '2.3',
    versions: [
      { 
        version: '2.3', 
        date: '2025/11/30', 
        author: '林小華', 
        changes: '新增5000元以上需比價記錄的規定',
        steps: [
          { step: 1, dept: '申請人', action: '填寫費用報銷單', time: '09:00', responsible: '各同仁' },
          { step: 2, dept: '部門主管', action: '審核報銷內容', time: '14:00', responsible: '各部門主管' },
          { step: 3, dept: '行政部', action: '單據與流程確認', time: '10:00', responsible: '林小華' },
          { step: 4, dept: '財務部', action: '執行撥款作業', time: '15:00', responsible: '財務人員' }
        ]
      },
      { 
        version: '2.0', 
        date: '2025/09/15', 
        author: '林小華', 
        changes: '簡化審核流程，加快撥款速度',
        steps: [
          { step: 1, dept: '申請人', action: '填寫費用報銷單', time: '09:00', responsible: '各同仁' },
          { step: 2, dept: '部門主管', action: '審核報銷內容', time: '14:00', responsible: '各部門主管' },
          { step: 3, dept: '行政部', action: '單據與流程確認', time: '10:00', responsible: '林小華' },
          { step: 4, dept: '財務部', action: '執行撥款作業', time: '16:00', responsible: '財務人員' }
        ]
      },
      { 
        version: '1.5', 
        date: '2025/08/10', 
        author: '財務部', 
        changes: '調整單據格式',
        steps: [
          { step: 1, dept: '申請人', action: '填寫費用報銷單', time: '', responsible: '各同仁' },
          { step: 2, dept: '部門主管', action: '審核報銷內容', time: '', responsible: '各部門主管' },
          { step: 3, dept: '財務部', action: '確認與撥款', time: '', responsible: '財務人員' }
        ]
      },
      { 
        version: '1.0', 
        date: '2025/07/20', 
        author: '林小華', 
        changes: '初始版本建立',
        steps: [
          { step: 1, dept: '申請人', action: '填寫費用報銷單', time: '', responsible: '各同仁' },
          { step: 2, dept: '主管', action: '審核', time: '', responsible: '主管' },
          { step: 3, dept: '財務部', action: '撥款', time: '', responsible: '財務人員' }
        ]
      }
    ],
    steps: [
      { step: 1, dept: '申請人', action: '填寫費用報銷單', time: '09:00', responsible: '各同仁' },
      { step: 2, dept: '部門主管', action: '審核報銷內容', time: '14:00', responsible: '各部門主管' },
      { step: 3, dept: '行政部', action: '單據與流程確認', time: '10:00', responsible: '林小華' },
      { step: 4, dept: '財務部', action: '執行撥款作業', time: '15:00', responsible: '財務人員' }
    ],
    documents: [
      { name: '費用報銷單範本', path: '\\共享資料夾\SOP\行政\費用報銷單.xlsx', stepIndex: 1 },
      { name: '費用報銷管理辦法', path: '\\共享資料夾\SOP\行政\費用報銷管理辦法.pdf', stepIndex: null }
    ],
    comments: [
      { id: 1, author: '林小華', date: '2025/11/30', content: '超過5000元的費用需要附上比價記錄' }
    ]
  }
];

// 專案任務數據
const projectTaskData = [
  {
    id: 1,
    name: '新基金IPO上市專案',
    status: '進行中',
    startDate: '2026/01/15',
    endDate: '2026/03/30',
    departments: ['基金部', '財務部', '法務部'],
    description: '新基金產品上市專案，包含產品設計、法規申報、募集準備等完整流程',
    owner: '張小明',
    progress: 45,
    steps: [
      { 
        step: 1, 
        dept: '基金部', 
        action: '產品設計與市場調研', 
        datetime: '2026/01/15 09:00', 
        responsible: '張小明',
        status: '已完成',
        completedDate: '2026/01/20 17:30'
      },
      { 
        step: 2, 
        dept: '法務部', 
        action: '法律文件準備與審核', 
        datetime: '2026/01/21 10:00', 
        responsible: '法務顧問',
        status: '已完成',
        completedDate: '2026/02/05 16:00'
      },
      { 
        step: 3, 
        dept: '基金部', 
        action: '向主管機關提交申報文件', 
        datetime: '2026/02/06 09:30', 
        responsible: '李美玲',
        status: '進行中',
        completedDate: null
      },
      { 
        step: 4, 
        dept: '財務部', 
        action: '募集帳戶設立與資金規劃', 
        datetime: '2026/02/20 14:00', 
        responsible: '王財務',
        status: '待開始',
        completedDate: null
      },
      { 
        step: 5, 
        dept: '基金部', 
        action: '通路洽談與募集準備', 
        datetime: '2026/03/01 10:00', 
        responsible: '張小明',
        status: '待開始',
        completedDate: null
      },
      { 
        step: 6, 
        dept: '基金部', 
        action: '正式募集與上市', 
        datetime: '2026/03/25 09:00', 
        responsible: '張小明',
        status: '待開始',
        completedDate: null
      }
    ],
    documents: [
      { name: 'IPO專案計畫書', path: '\\專案文件\\IPO\\專案計畫.pdf' },
      { name: '產品說明書草案', path: '\\專案文件\\IPO\\產品說明書.docx' }
    ],
    comments: [
      { id: 1, author: '張小明', date: '2026/02/10 14:30', content: '主管機關要求補充市場分析資料' },
      { id: 2, author: '李美玲', date: '2026/02/11 09:15', content: '已補充完畢，預計本週內可完成審查' }
    ]
  },
  {
    id: 2,
    name: 'Q1基金配息作業',
    status: '規劃中',
    startDate: '2026/03/01',
    endDate: '2026/03/31',
    departments: ['基金部', '財務部'],
    description: '第一季度基金配息作業，包含配息計算、公告、發放等流程',
    owner: '李美玲',
    progress: 15,
    steps: [
      { 
        step: 1, 
        dept: '基金部', 
        action: '配息試算與確認', 
        datetime: '2026/03/01 09:00', 
        responsible: '李美玲',
        status: '規劃中',
        completedDate: null
      },
      { 
        step: 2, 
        dept: '財務部', 
        action: '配息資金準備與審核', 
        datetime: '2026/03/10 10:00', 
        responsible: '王財務',
        status: '待開始',
        completedDate: null
      },
      { 
        step: 3, 
        dept: '基金部', 
        action: '配息公告發布', 
        datetime: '2026/03/15 09:00', 
        responsible: '李美玲',
        status: '待開始',
        completedDate: null
      },
      { 
        step: 4, 
        dept: '財務部', 
        action: '執行配息發放', 
        datetime: '2026/03/25 10:00', 
        responsible: '王財務',
        status: '待開始',
        completedDate: null
      },
      { 
        step: 5, 
        dept: '基金部', 
        action: '配息完成確認與通知', 
        datetime: '2026/03/31 15:00', 
        responsible: '李美玲',
        status: '待開始',
        completedDate: null
      }
    ],
    documents: [
      { name: '配息計算規則', path: '\\專案文件\\配息\\計算規則.xlsx' },
      { name: '配息公告範本', path: '\\專案文件\\配息\\公告範本.docx' }
    ],
    comments: [
      { id: 1, author: '李美玲', date: '2026/02/20 10:30', content: '本季配息率預估為2.5%，需與董事會確認' }
    ]
  },
  {
    id: 3,
    name: '年度系統升級專案',
    status: '進行中',
    startDate: '2026/02/01',
    endDate: '2026/04/30',
    departments: ['資訊部', '基金部', '財務部'],
    description: '核心交易系統年度升級，包含新功能開發、測試與上線',
    owner: '陳IT主管',
    progress: 60,
    steps: [
      { 
        step: 1, 
        dept: '資訊部', 
        action: '需求訪談與規格確認', 
        datetime: '2026/02/01 09:00', 
        responsible: '陳IT主管',
        status: '已完成',
        completedDate: '2026/02/15 17:00'
      },
      { 
        step: 2, 
        dept: '資訊部', 
        action: '系統開發與功能實作', 
        datetime: '2026/02/16 09:00', 
        responsible: '開發團隊',
        status: '已完成',
        completedDate: '2026/03/20 18:30'
      },
      { 
        step: 3, 
        dept: '資訊部', 
        action: 'UAT測試環境建置', 
        datetime: '2026/03/21 09:00', 
        responsible: '系統工程師',
        status: '進行中',
        completedDate: null
      },
      { 
        step: 4, 
        dept: '基金部', 
        action: '使用者測試與驗收', 
        datetime: '2026/03/25 09:00', 
        responsible: '張小明',
        status: '待開始',
        completedDate: null
      },
      { 
        step: 5, 
        dept: '資訊部', 
        action: '正式環境部署', 
        datetime: '2026/04/15 20:00', 
        responsible: '陳IT主管',
        status: '待開始',
        completedDate: null
      },
      { 
        step: 6, 
        dept: '資訊部', 
        action: '上線監控與支援', 
        datetime: '2026/04/16 08:00', 
        responsible: '全體IT',
        status: '待開始',
        completedDate: null
      }
    ],
    documents: [
      { name: '系統升級規格書', path: '\\專案文件\\系統升級\\規格書.pdf' },
      { name: 'UAT測試案例', path: '\\專案文件\\系統升級\\測試案例.xlsx' }
    ],
    comments: [
      { id: 1, author: '陳IT主管', date: '2026/03/22 16:00', content: 'UAT環境已完成，請相關人員準備測試' },
      { id: 2, author: '張小明', date: '2026/03/23 09:30', content: '已安排測試團隊，下週一開始進行UAT' }
    ]
  },
  {
    id: 4,
    name: '境外基金引進專案',
    status: '已完成',
    startDate: '2025/11/01',
    endDate: '2026/01/31',
    departments: ['基金部', '法務部'],
    description: '引進海外優質基金產品，拓展產品線',
    owner: '王大華',
    progress: 100,
    steps: [
      { 
        step: 1, 
        dept: '基金部', 
        action: '海外基金產品評估', 
        datetime: '2025/11/01 09:00', 
        responsible: '王大華',
        status: '已完成',
        completedDate: '2025/11/15 17:00'
      },
      { 
        step: 2, 
        dept: '法務部', 
        action: '跨境合約談判', 
        datetime: '2025/11/16 10:00', 
        responsible: '法務顧問',
        status: '已完成',
        completedDate: '2025/12/10 16:30'
      },
      { 
        step: 3, 
        dept: '基金部', 
        action: '申請境外基金銷售許可', 
        datetime: '2025/12/11 09:00', 
        responsible: '王大華',
        status: '已完成',
        completedDate: '2026/01/10 15:00'
      },
      { 
        step: 4, 
        dept: '基金部', 
        action: '產品上架與通路推廣', 
        datetime: '2026/01/15 09:00', 
        responsible: '王大華',
        status: '已完成',
        completedDate: '2026/01/31 17:00'
      }
    ],
    documents: [
      { name: '境外基金評估報告', path: '\\專案文件\\境外基金\\評估報告.pdf' },
      { name: '合作合約', path: '\\專案文件\\境外基金\\合約.pdf' }
    ],
    comments: [
      { id: 1, author: '王大華', date: '2026/01/31 17:30', content: '專案順利完成，首月銷售成績良好' }
    ]
  }
];

const dom = {
  personalDashboard: document.getElementById('personalDashboard'),
  announcementGrid: document.getElementById('announcementGrid'),
  announcementForm: document.getElementById('announcementForm'),
  announcementTabs: document.getElementById('announcementTabs'),
  announcementModal: document.getElementById('announcementModal'),
  closeAnnouncementModal: document.getElementById('closeAnnouncementModal'),
  skillPanels: document.querySelectorAll('.skill-panel'),
  skillTabs: document.getElementById('skillTabs'),
  kanbanBoard: document.getElementById('kanbanBoard'),
  taskSearch: document.getElementById('taskSearch'),
  taskModal: document.getElementById('taskModal'),
  taskModalBody: document.getElementById('modalBody'),
  addTaskModal: document.getElementById('addTaskModal'),
  agencyBoard: document.getElementById('agencyBoard'),
  agencySearch: document.getElementById('agencySearch'),
  agencyTimeline: document.getElementById('agencyTimeline'),
  viewModeCard: document.getElementById('viewModeCard'),
  viewModeTimeline: document.getElementById('viewModeTimeline'),
  addAgencyModal: document.getElementById('addAgencyModal'),
  sopModal: document.getElementById('sopModal'),
  sopModalBody: document.getElementById('sopModalBody'),
  detailModal: document.getElementById('detailModal'),
  detailModalBody: document.querySelector('#detailModal #modalBody'),
  detailModalTitle: document.querySelector('#detailModal #modalTitle'),
  workEditModal: document.getElementById('workEditModal'),
  workEditList: document.getElementById('workEditList'),
  workEditEmployeeInfo: document.getElementById('workEditEmployeeInfo'),
  transferTarget: document.getElementById('transferTarget'),
  addWorkCategory: document.getElementById('addWorkCategory'),
  addWorkItem: document.getElementById('addWorkItem'),
  addWorkBtn: document.getElementById('addWorkBtn'),
  skillTimeRange: document.getElementById('skillTimeRange'),
  statusEditModal: document.getElementById('statusEditModal'),
  statusEditForm: document.getElementById('statusEditForm'),
  statusType: document.getElementById('statusType'),
  statusEmployee: document.getElementById('statusEmployee'),
  leaveFields: document.getElementById('leaveFields'),
  handoverFields: document.getElementById('handoverFields'),
  closeStatusEditModal: document.getElementById('closeStatusEditModal'),
  detailedHandoverBtn: document.getElementById('detailedHandoverBtn'),
  handoverDetailModal: document.getElementById('handoverDetailModal'),
  closeHandoverDetailModal: document.getElementById('closeHandoverDetailModal'),
  sourceTaskList: document.getElementById('sourceTaskList'),
  assignTarget: document.getElementById('assignTarget'),
  assignStartDate: document.getElementById('assignStartDate'),
  assignEndDate: document.getElementById('assignEndDate'),
  confirmAssignBtn: document.getElementById('confirmAssignBtn'),
  assignedList: document.getElementById('assignedList'),
  saveHandoverDetailBtn: document.getElementById('saveHandoverDetailBtn'),
  handoverEmployeeName: document.getElementById('handoverEmployeeName'),
  statusTaskListContainer: document.getElementById('statusTaskListContainer'),
  statusTaskList: document.getElementById('statusTaskList'),
  statusSelectAllBtn: document.getElementById('statusSelectAllBtn'),
  statusDeselectAllBtn: document.getElementById('statusDeselectAllBtn'),
  procedureList: document.getElementById('procedureList'),
  addProcedureBtn: document.getElementById('addProcedureBtn'),
  addProcedureModal: document.getElementById('addProcedureModal'),
  procedureDetailModal: document.getElementById('procedureDetailModal'),
  procedureDetailBody: document.getElementById('procedureDetailBody')
};

let currentAnnouncementFilter = 'all';
let currentTaskSearch = '';

function goToModule(moduleKey, focusType, focusValue) {
  const targetPage = moduleRoutes[moduleKey];
  if (!targetPage) return;
  if (focusType && focusValue) {
    sessionStorage.setItem('moduleFocus', JSON.stringify({ type: focusType, value: focusValue }));
  }
  if (currentPage === targetPage) {
    if (focusType && focusValue) {
      applyModuleFocus({ type: focusType, value: focusValue });
    }
    return;
  }
  window.location.href = targetPage;
}

function applyModuleFocus(payload) {
  if (!payload) return;
  const { type, value } = payload;
  if (!type || value === undefined || value === null) return;
  if (type === 'skill') {
    highlightSkill(value);
  } else if (type === 'announcement') {
    highlightAnnouncement(value);
  } else if (type === 'task') {
    highlightTask(value);
  }
}

function applyFocusFromStorage() {
  const raw = sessionStorage.getItem('moduleFocus');
  if (!raw) return;
  try {
    const payload = JSON.parse(raw);
    applyModuleFocus(payload);
  } catch (error) {
    console.error('模組焦點解析失敗', error);
  }
  sessionStorage.removeItem('moduleFocus');
}

function highlightTask(taskId) {
  if (!taskId) return;
  const selector = `[data-task-id="${taskId}"]`;
  const card = document.querySelector(selector);
  if (!card) return;
  card.classList.add('highlight');
  setTimeout(() => card.classList.remove('highlight'), 2000);
}

function renderPersonalDashboard() {
  if (!dom.personalDashboard) return;
  const employee = employees.find(e => e.name === '張小明');
  if (!employee) return;

  // Use skillCategories as the source of truth for all possible skills
  const allWorkItems = [...new Set(skillCategories.flatMap(cat => cat.items))];
  const totalWorkCount = allWorkItems.length;
  const employeeSkillNames = employee.skills.map(s => s.name);
  const knownItemsCount = allWorkItems.filter(item => employeeSkillNames.includes(item)).length;
  const completionRatio = totalWorkCount > 0 ? Math.round((knownItemsCount / totalWorkCount) * 100) : 0;

  const mboAvg = (employee.mboScores.reduce((a, b) => a + b, 0) / employee.mboScores.length).toFixed(1);
  const totalRed = employee.skills.reduce((sum, s) => sum + (s.red || 0), 0);
  const totalYellow = employee.skills.reduce((sum, s) => sum + (s.yellow || 0), 0);
  const totalGreen = employee.skills.reduce((sum, s) => sum + (s.green || 0), 0);

  dom.personalDashboard.innerHTML = `
    <section class="module-section" style="background: #fff; border-radius: 16px; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1); padding: 24px; border: 1px solid #e2e8f0;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; border-bottom: 1px solid #f1f5f9; padding-bottom: 15px;">
        <h2 style="font-size: 1.25rem; color: #1e293b; margin: 0; display: flex; align-items: center; gap: 8px;">
          <span style="font-size: 1.5rem;">📊</span> 個人職能儀表板
          <span style="font-size: 0.9rem; color: #64748b; font-weight: normal; margin-left: 10px; background: #f1f5f9; padding: 2px 10px; border-radius: 20px;">年資: ${employee.years}年</span>
        </h2>
      </div>
      
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px;">
        <!-- 左側：基本資訊與指標 -->
        <div style="display: flex; flex-direction: column; gap: 15px;">
          <div style="background: #f8fafc; padding: 15px; border-radius: 12px; border: 1px solid #f1f5f9;">
            <div style="font-size: 0.85rem; color: #64748b; margin-bottom: 8px;">職能指標統計 (點擊查看歷年明細)</div>
            <div class="employee-indicators clickable-indicators" style="margin: 0; justify-content: flex-start; gap: 15px; cursor: pointer;" onclick="openEmployeeYearlyDetailModal('${employee.name}')">
              <div class="indicator-item" title="總作業風險通報">
                <span class="dot dot-red"></span> <strong style="font-size: 1.1rem;">${totalRed}</strong>
              </div>
              <div class="indicator-item" title="總作業疏失">
                <span class="dot dot-yellow"></span> <strong style="font-size: 1.1rem;">${totalYellow}</strong>
              </div>
              <div class="indicator-item" title="總貢獻度/優化">
                <span class="dot dot-green"></span> <strong style="font-size: 1.1rem;">${totalGreen}</strong>
              </div>
              <div class="indicator-item mbo-mini" title="過去 3 至 5 年績效分數平均">
                <span class="label">📊 MBO:</span>
                <span class="mbo-value" style="font-size: 1.1rem;">${mboAvg}</span>
              </div>
            </div>
          </div>

          <div style="background: #f0f9ff; padding: 15px; border-radius: 12px; border: 1px solid #bae6fd; cursor: pointer;" onclick="openCompletionDetailModal('${employee.name}')">
            <div style="font-size: 0.85rem; color: #0369a1; margin-bottom: 8px; font-weight: 600;">職能完成比例 (點擊查看詳情)</div>
            <div style="display: flex; align-items: center; gap: 10px;">
              <div style="font-size: 1.5rem; font-weight: bold; color: #0284c7;">${knownItemsCount}/${totalWorkCount}</div>
              <div style="font-size: 1.1rem; color: #0ea5e9;">(${completionRatio}%)</div>
            </div>
          </div>
          
          <div style="background: #f8fafc; padding: 15px; border-radius: 12px; border: 1px solid #f1f5f9;">
            <div style="font-size: 0.85rem; color: #64748b; margin-bottom: 8px;">專業證照</div>
            <div class="cert-tags" style="display: flex; flex-wrap: wrap; gap: 6px;">
              ${employee.certifications.map(cert => `<span class="cert-tag" style="margin: 0; background: #fff; border: 1px solid #e2e8f0;">${cert}</span>`).join('')}
            </div>
          </div>
        </div>

        <!-- 右側：核心職能 -->
        <div style="grid-column: span 2;">
          <div style="font-size: 0.85rem; color: #64748b; margin-bottom: 10px;">核心職能</div>
          <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 10px;">
          ${employee.skills.map(skillObj => {
            const skillName = skillObj.name;
            
            // 定義目前負責的工作項目
            const currentlyAssigned = ['法規遵循', '報表製作', '基金淨值計算'];
            const isAssigned = currentlyAssigned.includes(skillName);
            
            // 根據是否負責設定樣式 (參考完成比例的淺藍色漸層)
            const cardStyle = isAssigned 
              ? 'background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%); border: 1px solid #bae6fd; box-shadow: 0 2px 4px rgba(0,123,255,0.05);' 
              : 'background: #fff; border: 1px solid #e2e8f0;';
            
            const textStyle = isAssigned
              ? 'font-weight: 600; color: #0369a1;'
              : 'font-weight: 500; color: #334155;';
          
            let lightsHtml = '';
            if (skillObj.red > 0) lightsHtml += `<span class="mini-light red clickable" onclick="openDetailModal('${skillName}', 'red')">${skillObj.red}</span>`;
            if (skillObj.yellow > 0) lightsHtml += `<span class="mini-light yellow clickable" onclick="openDetailModal('${skillName}', 'yellow')">${skillObj.yellow}</span>`;
            if (skillObj.green > 0) lightsHtml += `<span class="mini-light green clickable" onclick="openDetailModal('${skillName}', 'green')">${skillObj.green}</span>`;
            
            return `
              <div style="${cardStyle} padding: 10px 12px; border-radius: 8px; display: flex; justify-content: space-between; align-items: center; transition: all 0.2s;">
                <span style="${textStyle} font-size: 0.9rem;">
                  ${isAssigned ? '📌 ' : ''}${skillName}${automatedSkills.includes(skillName) ? autoIconHtml : ''}
                </span>
                <div style="display: flex; gap: 4px;">${lightsHtml}</div>
              </div>
            `;
          }).join('')}
          </div>
        </div>
      </div>

      <!-- 指標說明 -->
      <div class="employee-legend" style="margin-top: 24px; padding: 12px 16px; background: #f8fafc; border-radius: 12px; border: 1px solid #e2e8f0; font-size: 0.85rem; color: #64748b; display: flex; align-items: center; gap: 24px; flex-wrap: wrap;">
        <h5 style="margin: 0; color: #1e293b; white-space: nowrap;">指標說明：</h5>
        <span title="代表嚴重的作業風險通報單" style="white-space: nowrap;"><span class="dot dot-red"></span> 作業風險通報</span>
        <span title="代表輕微或內部的作業疏失" style="white-space: nowrap;"><span class="dot dot-yellow"></span> 作業疏失</span>
        <span title="代表員工的貢獻度與優化建議" style="white-space: nowrap;"><span class="dot dot-green"></span> 貢獻度/優化</span>
        <span title="過去 3 至 5 年績效分數平均" style="white-space: nowrap;">📊 MBO 平均</span>
      </div>
    </section>
  `;
}

function renderAnnouncements(filter = 'all') {
  if (!dom.announcementGrid) return;
  const list = announcementData.filter(item => filter === 'all' || item.type === filter);
  if (!list.length) {
    dom.announcementGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #5a6879;">目前沒有符合條件的公告。</p>';
    return;
  }
  dom.announcementGrid.innerHTML = list
    .map(item => {
      return `
        <article class="announcement-card" data-announcement-id="${item.id}">
          <span class="tag">${item.typeName}</span>
          <div class="meta">${item.date} · ${item.author}</div>
          <h3>${item.title}</h3>
          <p>${item.excerpt}</p>
          ${item.relatedTasks ? `
            <div class="tasks-section" style="margin-top: 8px;">
              <div style="font-size: 0.8rem; color: #64748b; margin-bottom: 4px;">📋 關聯作業：</div>
              <div class="task-tags" style="display: flex; flex-wrap: wrap; gap: 4px;">
                ${item.relatedTasks.split(/[,，]+/).filter(t => t.trim()).map(task => `<span style="background: #e0f2fe; color: #0369a1; padding: 2px 8px; border-radius: 4px; font-size: 0.75rem; border: 1px solid #bae6fd;">${task.trim()}</span>`).join('')}
              </div>
            </div>
          ` : ''}
          ${item.attachments && item.attachments.length > 0 ? `
            <div class="attachments-section" style="margin-top: 8px;">
              <div style="font-size: 0.8rem; color: #64748b; margin-bottom: 4px;">📎 附件：</div>
              <div class="attachment-list" style="display: flex; flex-wrap: wrap; gap: 8px;">
                ${item.attachments.map(file => `<span style="font-size: 0.75rem; color: #3b82f6; text-decoration: underline; cursor: pointer;">${file}</span>`).join('')}
              </div>
            </div>
          ` : ''}
          ${item.participants ? `
            <div class="participants-section" style="margin-top: 12px;">
              <div style="font-size: 0.8rem; color: #64748b; margin-bottom: 4px;">👥 參與人員：</div>
              <div class="participant-tags" style="display: flex; flex-wrap: wrap; gap: 4px;">
                ${item.participants.split(/[,，\s]+/).filter(n => n.trim()).map(name => `<span style="background: #f1f5f9; color: #475569; padding: 2px 8px; border-radius: 4px; font-size: 0.75rem; border: 1px solid #e2e8f0;">${name.trim()}</span>`).join('')}
              </div>
            </div>
          ` : ''}          
        </article>
      `;
    })
    .join('');
}

function scrollToSection(id) {
  const target = document.getElementById(id);
  if (!target) return;
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function highlightAnnouncement(id) {
  if (!id) return;
  const card = document.querySelector(`[data-announcement-id="${id}"]`);
  if (!card) return;
  card.classList.add('highlight');
  setTimeout(() => card.classList.remove('highlight'), 2000);
}

function highlightSkill(skillName) {
  if (!skillName) return;
  const matches = document.querySelectorAll(`[data-skill="${skillName}"]`);
  const elements = new Set();
  matches.forEach(el => {
    const container = el.closest('.skill-card, .employee-card, .announcement-card');
    if (container) {
      elements.add(container);
    }
  });
  elements.forEach(el => el.classList.add('highlight'));
  setTimeout(() => elements.forEach(el => el.classList.remove('highlight')), 2000);
}

function setupAnnouncementFilters() {
  if (!dom.announcementTabs) return;
  dom.announcementTabs.addEventListener('click', event => {
    const button = event.target.closest('button[data-filter]');
    if (!button) return;
    dom.announcementTabs.querySelectorAll('button').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    currentAnnouncementFilter = button.dataset.filter;
    renderAnnouncements(currentAnnouncementFilter);
  });
}

function setupAnnouncementsForm() {
  if (!dom.announcementForm) return;

  const typeSelect = document.getElementById('announcementType');
  const participantsRow = document.getElementById('participantsRow');
  const taskListDatalist = document.getElementById('taskList');

  // 動態生成單項作業清單
  if (taskListDatalist) {
    const allTasks = [];
    jobData.forEach(category => {
      category.tasks.forEach(task => {
        if (!allTasks.includes(task.name)) {
          allTasks.push(task.name);
        }
      });
    });
    taskListDatalist.innerHTML = allTasks.map(taskName => `<option value="${taskName}"></option>`).join('');
  }
  
  if (typeSelect && participantsRow) {
    typeSelect.addEventListener('change', () => {
      participantsRow.style.display = typeSelect.value === 'train' ? 'flex' : 'none';
    });
  }

  dom.announcementForm.addEventListener('submit', event => {
    event.preventDefault();
    const type = document.getElementById('announcementType').value;
    const title = document.getElementById('announcementTitle').value.trim();
    const excerpt = document.getElementById('announcementExcerpt').value.trim();
    const participants = document.getElementById('announcementParticipants').value.trim();
    const tasks = document.getElementById('announcementTasks').value.trim();
    const attachmentInput = document.getElementById('announcementAttachments');
    const attachments = attachmentInput ? Array.from(attachmentInput.files).map(f => f.name) : [];

    if (!title || !excerpt) return;
    const timestamp = new Date();
    const newItem = {
      id: Date.now(),
      type,
      typeName: type === 'dept' ? '部門宣導' : type === 'job' ? '職能宣導' : '教育訓練',
      title,
      excerpt,
      participants: type === 'train' ? participants : '',
      date: `${timestamp.getFullYear()}/${(timestamp.getMonth() + 1).toString().padStart(2, '0')}/${timestamp
        .getDate()
        .toString()
        .padStart(2, '0')}`,
      author: '我 (主管)',
      relatedTasks: tasks,
      attachments: attachments,
      relatedAgency: '行政庶務'
    };
    announcementData.unshift(newItem);
    renderAnnouncements(currentAnnouncementFilter);
    dom.announcementForm.reset();
    if (participantsRow) participantsRow.style.display = 'none';
    if (dom.announcementModal) dom.announcementModal.classList.remove('show');
    highlightAnnouncement(newItem.id);
  });

  const jumpBtn = document.getElementById('newAnnouncement');
  if (jumpBtn && dom.announcementModal) {
    jumpBtn.addEventListener('click', () => {
      dom.announcementModal.classList.add('show');
    });
  }

  if (dom.closeAnnouncementModal && dom.announcementModal) {
    dom.closeAnnouncementModal.addEventListener('click', () => {
      dom.announcementModal.classList.remove('show');
    });
    window.addEventListener('click', (e) => {
      if (e.target === dom.announcementModal) {
        dom.announcementModal.classList.remove('show');
      }
    });
  }
}

function setupAnnouncementActions() {
  if (!dom.announcementGrid) return;
  dom.announcementGrid.addEventListener('click', event => {
    const button = event.target.closest('button[data-module-target]');
    if (!button) return;
    handleModuleButton(button);
  });
}

function getSkillRisk(skillName) {
  for (const block of skillMatrix) {
    for (const row of block.rows) {
      if (row.work === skillName) {
        return { level: row.riskLevel || 'low', count: row.riskCount || 0 };
      }
    }
  }
  return { level: 'low', count: 0 };
}

function openDetailModal(skillName, type) {
  if (!dom.detailModal || !dom.detailModalBody) return;
  
  const data = skillDetailsData[skillName];
  if (!data || !data[type]) {
    dom.detailModalBody.innerHTML = '<p style="text-align: center; padding: 20px;">目前尚無相關紀錄。</p>';
    dom.detailModalTitle.textContent = `${skillName} - 詳情`;
    dom.detailModal.classList.add('show');
    return;
  }

  let title = '';
  let html = '';

  if (type === 'red') {
    title = `${skillName} - 作業風險通報明細`;
    html = `
      <table class="skills-table">
        <thead>
          <tr>
            <th style="width: 100px;">日期</th>
            <th style="width: 80px;">人員</th>
            <th>問題描述</th>
            <th>改善措施</th>
          </tr>
        </thead>
        <tbody>
          ${data.red.map(item => `
            <tr>
              <td>${item.date}</td>
              <td>${item.user}</td>
              <td>${item.issue}</td>
              <td>
                <ul style="margin: 0; padding-left: 16px;">
                  ${item.measures.map(m => `<li>${m}</li>`).join('')}
                </ul>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  } else if (type === 'yellow') {
    title = `${skillName} - 作業疏失明細`;
    html = `
      <table class="skills-table">
        <thead>
          <tr>
            <th style="width: 100px;">日期</th>
            <th style="width: 80px;">人員</th>
            <th>問題描述</th>
            <th>改善措施</th>
          </tr>
        </thead>
        <tbody>
          ${data.yellow.map(item => `
            <tr>
              <td>${item.date}</td>
              <td>${item.user}</td>
              <td>${item.issue}</td>
              <td>
                <ul style="margin: 0; padding-left: 16px;">
                  ${item.measures.map(m => `<li>${m}</li>`).join('')}
                </ul>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  } else if (type === 'green') {
    title = `${skillName} - 貢獻度/優化明細`;
    html = `
      <table class="skills-table">
        <thead>
          <tr>
            <th style="width: 100px;">日期</th>
            <th style="width: 80px;">人員</th>
            <th>貢獻內容</th>
          </tr>
        </thead>
        <tbody>
          ${data.green.map(item => `
            <tr>
              <td>${item.date}</td>
              <td>${item.user}</td>
              <td>${item.desc}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  }

  dom.detailModalTitle.textContent = title;
  dom.detailModalBody.innerHTML = html;
  dom.detailModal.classList.add('show');
}

function showOvertimeAnalysisDetail(deptName) {
  if (!dom.detailModal || !dom.detailModalBody) return;
  
  // 使用全局保存的hierarchy来获取准确的部门员工列表
  const hierarchy = window.currentDeptHierarchy || {};
  const deptSections = hierarchy[deptName] || {};
  
  // 从部门的所有科室中收集员工
  const deptEmployees = [];
  Object.keys(deptSections).forEach(secName => {
    if (Array.isArray(deptSections[secName])) {
      deptEmployees.push(...deptSections[secName]);
    }
  });
  
  // 如果没有hierarchy数据，回退到使用筛选方式
  if (deptEmployees.length === 0) {
    const allCurrentEmployees = window.currentDeptEmployees || employees;
    deptEmployees.push(...allCurrentEmployees.filter(emp => emp.department === deptName));
  }
  
  // 从全局保存的部门指标中获取数据（确保一致性）
  const deptMetrics = window.currentDeptMetrics || {};
  const metrics = deptMetrics[deptName];
  
  // 计算总加班时数和分类（使用当前员工的overtimeAnalysis）
  let totalHours = 0;
  const categoryTotals = {
    automation: 0,
    efficiency: 0,
    workload: 0,
    training: 0,
    other: 0
  };
  
  deptEmployees.forEach(emp => {
    if (emp.overtimeAnalysis) {
      totalHours += emp.overtimeAnalysis.overtimeHours;
      const cats = emp.overtimeAnalysis.categories;
      categoryTotals.automation += cats.automation;
      categoryTotals.efficiency += cats.efficiency;
      categoryTotals.workload += cats.workload;
      categoryTotals.training += cats.training;
      categoryTotals.other += cats.other;
    }
  });
  
  // 验证：如果有保存的指标，使用指标中的总时数以确保一致性
  if (metrics && metrics.overtime && metrics.overtime.totalHours !== undefined) {
    totalHours = metrics.overtime.totalHours;
  }
  
  // 按加班時數排序
  deptEmployees.sort((a, b) => (b.overtimeAnalysis?.overtimeHours || 0) - (a.overtimeAnalysis?.overtimeHours || 0));
  
  // 验证：计算明细总和
  const detailSum = categoryTotals.automation + categoryTotals.efficiency + 
                    categoryTotals.workload + categoryTotals.training + categoryTotals.other;
  
  // 统计各科室人数
  const sectionStats = {};
  deptEmployees.forEach(emp => {
    if (!sectionStats[emp.section]) {
      sectionStats[emp.section] = 0;
    }
    sectionStats[emp.section]++;
  });
  
  let html = `
    <div style="margin-bottom: 20px;">
      <h4 style="color: #1e293b; margin-bottom: 10px;">💰 部門加班時數總覽 (月估計)</h4>
      <div style="background: #f0f9ff; border: 1px solid #bae6fd; border-radius: 6px; padding: 10px; margin-bottom: 12px; font-size: 0.85rem; color: #0369a1;">
        <strong>📊 統計範圍:</strong> ${deptName} 
        <span style="margin-left: 15px;"><strong>總人數:</strong> ${deptEmployees.length}人</span>
        <span style="margin-left: 15px;"><strong>科室分佈:</strong> 
          ${Object.entries(sectionStats).map(([sec, count]) => `${sec}(${count}人)`).join('、')}
        </span>
      </div>
      <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 15px;">
        <div style="background: #f8fafc; padding: 15px; border-radius: 8px; border: 2px solid #ff8a00; text-align: center;">
          <div style="font-size: 0.85rem; color: #64748b;">總加班時數</div>
          <div style="font-size: 2rem; font-weight: bold; color: #1e293b; margin: 5px 0;">${totalHours}</div>
          <div style="font-size: 0.8rem; color: #64748b;">小時/月</div>
        </div>
        <div style="background: #fef2f2; padding: 15px; border-radius: 8px; border: 1px solid #fecaca; text-align: center;">
          <div style="font-size: 0.85rem; color: #64748b;">人均時數</div>
          <div style="font-size: 1.5rem; font-weight: bold; color: #ef4444; margin: 5px 0;">${(totalHours / deptEmployees.length).toFixed(1)}</div>
          <div style="font-size: 0.8rem; color: #64748b;">小時/人/月</div>
        </div>
        <div style="background: #fffbeb; padding: 15px; border-radius: 8px; border: 1px solid #fde68a; text-align: center;">
          <div style="font-size: 0.85rem; color: #64748b;">需關注人數</div>
          <div style="font-size: 1.5rem; font-weight: bold; color: #f59e0b; margin: 5px 0;">${deptEmployees.filter(e => e.overtimeAnalysis?.overtimeHours > 30).length}</div>
          <div style="font-size: 0.8rem; color: #64748b;">> 30小時/月</div>
        </div>
      </div>
      <div style="background: #f8fafc; padding: 12px; border-radius: 8px; font-size: 0.9rem;">
        <h5 style="margin: 0 0 8px 0; color: #475569;">📊 加班時數分類統計</h5>
        <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px;">
          <div style="text-align: center; padding: 8px; background: white; border-radius: 4px;">
            <div style="font-size: 0.75rem; color: #64748b;">🤖 自動化需求</div>
            <div style="font-size: 1.2rem; font-weight: bold; color: #ef4444;">${categoryTotals.automation}</div>
            <div style="font-size: 0.7rem; color: #94a3b8;">${((categoryTotals.automation / totalHours) * 100).toFixed(0)}%</div>
          </div>
          <div style="text-align: center; padding: 8px; background: white; border-radius: 4px;">
            <div style="font-size: 0.75rem; color: #64748b;">⚡ 效能問題</div>
            <div style="font-size: 1.2rem; font-weight: bold; color: #f59e0b;">${categoryTotals.efficiency}</div>
            <div style="font-size: 0.7rem; color: #94a3b8;">${((categoryTotals.efficiency / totalHours) * 100).toFixed(0)}%</div>
          </div>
          <div style="text-align: center; padding: 8px; background: white; border-radius: 4px;">
            <div style="font-size: 0.75rem; color: #64748b;">📦 工作量過大</div>
            <div style="font-size: 1.2rem; font-weight: bold; color: #8b5cf6;">${categoryTotals.workload}</div>
            <div style="font-size: 0.7rem; color: #94a3b8;">${((categoryTotals.workload / totalHours) * 100).toFixed(0)}%</div>
          </div>
          <div style="text-align: center; padding: 8px; background: white; border-radius: 4px;">
            <div style="font-size: 0.75rem; color: #64748b;">📚 技能培訓</div>
            <div style="font-size: 1.2rem; font-weight: bold; color: #3b82f6;">${categoryTotals.training}</div>
            <div style="font-size: 0.7rem; color: #94a3b8;">${((categoryTotals.training / totalHours) * 100).toFixed(0)}%</div>
          </div>
          <div style="text-align: center; padding: 8px; background: white; border-radius: 4px;">
            <div style="font-size: 0.75rem; color: #64748b;">📋 其他</div>
            <div style="font-size: 1.2rem; font-weight: bold; color: #64748b;">${categoryTotals.other}</div>
            <div style="font-size: 0.7rem; color: #94a3b8;">${((categoryTotals.other / totalHours) * 100).toFixed(0)}%</div>
          </div>
        </div>
      </div>
      <div style="background: #f0f9ff; border: 1px solid #bae6fd; border-radius: 6px; padding: 8px; margin-top: 10px; font-size: 0.8rem; color: #0369a1;">
        <strong>✓ 數據驗證:</strong> 分類總和 = ${detailSum}小時 
        ${Math.abs(detailSum - totalHours) > 0.1 ? `<span style="color: #dc2626;">⚠️ 與總計不符 (差異: ${(detailSum - totalHours).toFixed(1)}小時)</span>` : '<span style="color: #059669;">✓ 數據一致</span>'}
      </div>
    </div>
    
    <div style="margin-bottom: 20px;">
      <h4 style="color: #1e293b; margin-bottom: 10px;">👥 各員工加班時數明細 (按時數排序)</h4>
      <table class="skills-table">
        <thead>
          <tr>
            <th style="width: 50px;">排名</th>
            <th style="width: 100px;">姓名</th>
            <th style="width: 120px;">科室</th>
            <th style="width: 90px;">總時數/月</th>
            <th style="width: 70px;">🤖自動化</th>
            <th style="width: 70px;">⚡效能</th>
            <th style="width: 70px;">📦工作量</th>
            <th style="width: 70px;">📚培訓</th>
            <th style="width: 70px;">📋其他</th>
            <th style="width: 80px;">操作</th>
          </tr>
        </thead>
        <tbody>
          ${deptEmployees.map((emp, idx) => {
            const ot = emp.overtimeAnalysis;
            const hours = ot?.overtimeHours || 0;
            const cats = ot?.categories || {};
            const color = hours > 30 ? '#ef4444' : hours > 15 ? '#f59e0b' : '#10b981';
            
            // 计算该员工的分类总和验证
            const empCatSum = (cats.automation || 0) + (cats.efficiency || 0) + 
                             (cats.workload || 0) + (cats.training || 0) + (cats.other || 0);
            const hasDiscrepancy = Math.abs(empCatSum - hours) > 0.1;
            
            return `
              <tr ${hasDiscrepancy ? 'style="background: #fef2f2;"' : ''}>
                <td style="text-align: center; font-weight: bold; color: ${color};">#${idx + 1}</td>
                <td><strong>${emp.name}</strong></td>
                <td style="font-size: 0.85rem; color: #64748b;">${emp.section}</td>
                <td style="text-align: center; font-size: 1.1rem; font-weight: bold; color: ${color};">
                  ${hours}h
                  ${hasDiscrepancy ? '<div style="font-size: 0.65rem; color: #dc2626;">⚠️差異</div>' : ''}
                </td>
                <td style="text-align: center; ${cats.automation > 0 ? 'background: #fef2f2;' : ''}">${cats.automation || 0}</td>
                <td style="text-align: center; ${cats.efficiency > 0 ? 'background: #fffbeb;' : ''}">${cats.efficiency || 0}</td>
                <td style="text-align: center; ${cats.workload > 0 ? 'background: #faf5ff;' : ''}">${cats.workload || 0}</td>
                <td style="text-align: center; ${cats.training > 0 ? 'background: #eff6ff;' : ''}">${cats.training || 0}</td>
                <td style="text-align: center;">${cats.other || 0}</td>
                <td style="text-align: center;">
                  <button class="btn btn--ghost btn--sm" onclick="showEmployeeOvertimeDetail('${emp.name}')" style="padding: 4px 8px; font-size: 0.8rem;">
                    詳情
                  </button>
                </td>
              </tr>
            `;
          }).join('')}
          <tr style="background: #f8fafc; font-weight: bold; border-top: 2px solid #cbd5e1;">
            <td colspan="3" style="text-align: right; padding-right: 10px;">合計：</td>
            <td style="text-align: center; font-size: 1.1rem; color: #1e293b;">${totalHours}h</td>
            <td style="text-align: center; color: #ef4444;">${categoryTotals.automation}</td>
            <td style="text-align: center; color: #f59e0b;">${categoryTotals.efficiency}</td>
            <td style="text-align: center; color: #8b5cf6;">${categoryTotals.workload}</td>
            <td style="text-align: center; color: #3b82f6;">${categoryTotals.training}</td>
            <td style="text-align: center; color: #64748b;">${categoryTotals.other}</td>
            <td></td>
          </tr>
        </tbody>
      </table>
    </div>
    
    <div style="margin-bottom: 20px;">
      <h4 style="color: #1e293b; margin-bottom: 10px;">📋 按科室分組統計</h4>
      <div style="display: grid; gap: 10px;">
        ${Object.entries(sectionStats).map(([secName, count]) => {
          // 计算该科室的加班时数统计
          const secEmployees = deptEmployees.filter(e => e.section === secName);
          const secTotalHours = secEmployees.reduce((sum, e) => sum + (e.overtimeAnalysis?.overtimeHours || 0), 0);
          const secAvgHours = count > 0 ? (secTotalHours / count).toFixed(1) : 0;
          const secMaxHours = Math.max(...secEmployees.map(e => e.overtimeAnalysis?.overtimeHours || 0));
          const secColor = secAvgHours > 25 ? '#ef4444' : secAvgHours > 15 ? '#f59e0b' : '#10b981';
          
          return `
            <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px; display: flex; justify-content: space-between; align-items: center;">
              <div style="flex: 1;">
                <div style="font-weight: bold; color: #1e293b; margin-bottom: 4px;">${secName}</div>
                <div style="font-size: 0.85rem; color: #64748b;">
                  人數: ${count}人 | 人員: ${secEmployees.map(e => e.name).join('、')}
                </div>
              </div>
              <div style="display: flex; gap: 15px; align-items: center;">
                <div style="text-align: center;">
                  <div style="font-size: 0.75rem; color: #64748b;">科室總計</div>
                  <div style="font-size: 1.3rem; font-weight: bold; color: ${secColor};">${secTotalHours}h</div>
                </div>
                <div style="text-align: center;">
                  <div style="font-size: 0.75rem; color: #64748b;">人均時數</div>
                  <div style="font-size: 1.1rem; font-weight: bold; color: ${secColor};">${secAvgHours}h</div>
                </div>
                <div style="text-align: center;">
                  <div style="font-size: 0.75rem; color: #64748b;">最高</div>
                  <div style="font-size: 1.1rem; font-weight: bold; color: #64748b;">${secMaxHours}h</div>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
  
  dom.detailModalTitle.textContent = `${deptName} - 加班時數分析報告`;
  dom.detailModalBody.innerHTML = html;
  dom.detailModal.classList.add('show');
}

function showEmployeeOvertimeDetail(employeeName) {
  if (!dom.detailModal || !dom.detailModalBody) return;
  
  // 使用全局保存的当前渲染员工数据
  const allCurrentEmployees = window.currentDeptEmployees || employees;
  const emp = allCurrentEmployees.find(e => e.name === employeeName);
  if (!emp || !emp.overtimeAnalysis) {
    dom.detailModalBody.innerHTML = '<p style="text-align: center; padding: 20px;">找不到該員工的加班數據。</p>';
    dom.detailModalTitle.textContent = `${employeeName} - 加班時數詳情`;
    dom.detailModal.classList.add('show');
    return;
  }
  
  const ot = emp.overtimeAnalysis;
  const cats = ot.categories;
  const totalHours = ot.overtimeHours;
  
  const totalRed = emp.skills.reduce((sum, s) => sum + (s.red || 0), 0);
  const totalYellow = emp.skills.reduce((sum, s) => sum + (s.yellow || 0), 0);
  const totalGreen = emp.skills.reduce((sum, s) => sum + (s.green || 0), 0);
  const mboAvg = emp.mboScores.length > 0 ? (emp.mboScores.reduce((a, b) => a + b, 0) / emp.mboScores.length).toFixed(1) : 0;
  
  const color = totalHours > 30 ? '#ef4444' : totalHours > 15 ? '#f59e0b' : '#10b981';
  const status = totalHours > 30 ? '⚠️ 超標' : totalHours > 15 ? '⚡ 偏高' : '✓ 正常';
  
  let html = `
    <div style="margin-bottom: 20px;">
      <div style="display: flex; align-items: center; justify-content: space-between; background: #f8fafc; padding: 15px; border-radius: 8px; border: 2px solid ${color};">
        <div>
          <h4 style="margin: 0 0 5px 0; color: #1e293b;">${emp.name} - ${emp.section}</h4>
          <div style="font-size: 0.85rem; color: #64748b;">部門: ${emp.department} | 年資: ${emp.years}年 | MBO均分: ${mboAvg}</div>
        </div>
        <div style="text-align: right;">
          <div style="font-size: 0.85rem; color: #64748b;">月加班時數</div>
          <div style="font-size: 2.5rem; font-weight: bold; color: ${color};">${totalHours}</div>
          <div style="font-size: 0.9rem; color: ${color}; font-weight: 600;">${status}</div>
        </div>
      </div>
    </div>
    
    <div style="margin-bottom: 20px;">
      <h4 style="color: #1e293b; margin-bottom: 10px;">📊 加班時數分類明細</h4>
      <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px;">
        <div style="background: ${cats.automation > 0 ? '#fef2f2' : '#f8fafc'}; padding: 12px; border-radius: 8px; border: 1px solid ${cats.automation > 0 ? '#fecaca' : '#e2e8f0'};">
          <div style="display: flex; align-items: center; justify-content: space-between;">
            <div>
              <div style="font-size: 0.85rem; color: #64748b; margin-bottom: 4px;">🤖 自動化需求</div>
              <div style="font-size: 1.8rem; font-weight: bold; color: ${cats.automation > 0 ? '#ef4444' : '#94a3b8'};">${cats.automation}</div>
              <div style="font-size: 0.75rem; color: #94a3b8;">${cats.automation > 0 ? ((cats.automation / totalHours) * 100).toFixed(0) : 0}%</div>
            </div>
            <div style="font-size: 0.75rem; color: #64748b; line-height: 1.4; max-width: 120px;">
              ${cats.automation > 0 ? '建議導入RPA或流程自動化' : '無此類需求'}
            </div>
          </div>
        </div>
        
        <div style="background: ${cats.efficiency > 0 ? '#fffbeb' : '#f8fafc'}; padding: 12px; border-radius: 8px; border: 1px solid ${cats.efficiency > 0 ? '#fde68a' : '#e2e8f0'};">
          <div style="display: flex; align-items: center; justify-content: space-between;">
            <div>
              <div style="font-size: 0.85rem; color: #64748b; margin-bottom: 4px;">⚡ 效能問題</div>
              <div style="font-size: 1.8rem; font-weight: bold; color: ${cats.efficiency > 0 ? '#f59e0b' : '#94a3b8'};">${cats.efficiency}</div>
              <div style="font-size: 0.75rem; color: #94a3b8;">${cats.efficiency > 0 ? ((cats.efficiency / totalHours) * 100).toFixed(0) : 0}%</div>
            </div>
            <div style="font-size: 0.75rem; color: #64748b; line-height: 1.4; max-width: 120px;">
              ${cats.efficiency > 0 ? '建議加強培訓與績效輔導' : '效能表現良好'}
            </div>
          </div>
        </div>
        
        <div style="background: ${cats.workload > 0 ? '#faf5ff' : '#f8fafc'}; padding: 12px; border-radius: 8px; border: 1px solid ${cats.workload > 0 ? '#e9d5ff' : '#e2e8f0'};">
          <div style="display: flex; align-items: center; justify-content: space-between;">
            <div>
              <div style="font-size: 0.85rem; color: #64748b; margin-bottom: 4px;">📦 工作量過大</div>
              <div style="font-size: 1.8rem; font-weight: bold; color: ${cats.workload > 0 ? '#8b5cf6' : '#94a3b8'};">${cats.workload}</div>
              <div style="font-size: 0.75rem; color: #94a3b8;">${cats.workload > 0 ? ((cats.workload / totalHours) * 100).toFixed(0) : 0}%</div>
            </div>
            <div style="font-size: 0.75rem; color: #64748b; line-height: 1.4; max-width: 120px;">
              ${cats.workload > 0 ? '建議重新分配工作或增員' : '工作量適中'}
            </div>
          </div>
        </div>
        
        <div style="background: ${cats.training > 0 ? '#eff6ff' : '#f8fafc'}; padding: 12px; border-radius: 8px; border: 1px solid ${cats.training > 0 ? '#bfdbfe' : '#e2e8f0'};">
          <div style="display: flex; align-items: center; justify-content: space-between;">
            <div>
              <div style="font-size: 0.85rem; color: #64748b; margin-bottom: 4px;">📚 技能培訓</div>
              <div style="font-size: 1.8rem; font-weight: bold; color: ${cats.training > 0 ? '#3b82f6' : '#94a3b8'};">${cats.training}</div>
              <div style="font-size: 0.75rem; color: #94a3b8;">${cats.training > 0 ? ((cats.training / totalHours) * 100).toFixed(0) : 0}%</div>
            </div>
            <div style="font-size: 0.75rem; color: #64748b; line-height: 1.4; max-width: 120px;">
              ${cats.training > 0 ? '需加強技能培訓投入' : '技能水平足夠'}
            </div>
          </div>
        </div>
      </div>
      
      <div style="background: #f8fafc; padding: 12px; border-radius: 8px; border: 1px solid #e2e8f0; margin-top: 12px;">
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <div>
            <div style="font-size: 0.85rem; color: #64748b; margin-bottom: 4px;">📋 其他因素</div>
            <div style="font-size: 1.5rem; font-weight: bold; color: #64748b;">${cats.other}</div>
            <div style="font-size: 0.75rem; color: #94a3b8;">${cats.other > 0 ? ((cats.other / totalHours) * 100).toFixed(0) : 0}%</div>
          </div>
          <div style="font-size: 0.75rem; color: #64748b; line-height: 1.4;">
            臨時性工作、會議、協調溝通等
          </div>
        </div>
      </div>
    </div>
    
    <div style="margin-bottom: 20px;">
      <h4 style="color: #1e293b; margin-bottom: 10px;">📈 績效與風險指標</h4>
      <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px;">
        <div style="background: #fef2f2; padding: 10px; border-radius: 6px; text-align: center;">
          <div style="font-size: 0.75rem; color: #64748b;">風險通報</div>
          <div style="font-size: 1.3rem; font-weight: bold; color: #ef4444;"><span class="dot dot-red"></span> ${totalRed}</div>
        </div>
        <div style="background: #fffbeb; padding: 10px; border-radius: 6px; text-align: center;">
          <div style="font-size: 0.75rem; color: #64748b;">作業疏失</div>
          <div style="font-size: 1.3rem; font-weight: bold; color: #f59e0b;"><span class="dot dot-yellow"></span> ${totalYellow}</div>
        </div>
        <div style="background: #f0fdf4; padding: 10px; border-radius: 6px; text-align: center;">
          <div style="font-size: 0.75rem; color: #64748b;">貢獻度</div>
          <div style="font-size: 1.3rem; font-weight: bold; color: #10b981;"><span class="dot dot-green"></span> ${totalGreen}</div>
        </div>
        <div style="background: #f8fafc; padding: 10px; border-radius: 6px; text-align: center;">
          <div style="font-size: 0.75rem; color: #64748b;">MBO均分</div>
          <div style="font-size: 1.3rem; font-weight: bold; color: #3b82f6;">${mboAvg}</div>
        </div>
      </div>
    </div>
    
    <div style="background: #fffbeb; border: 1px solid #fde68a; border-radius: 8px; padding: 12px;">
      <h5 style="margin: 0 0 8px 0; color: #92400e;">💡 改善建議</h5>
      <ul style="margin: 0; padding-left: 20px; font-size: 0.9rem; color: #78350f; line-height: 1.8;">
        ${cats.automation > 5 ? '<li>優先考慮導入自動化工具，減少重複性工作時間</li>' : ''}
        ${cats.efficiency > 5 ? '<li>安排專項培訓或一對一輔導，提升工作效率</li>' : ''}
        ${cats.workload > 10 ? '<li>評估工作分配合理性，考慮人力調配或流程優化</li>' : ''}
        ${cats.training > 5 ? '<li>制定系統性培訓計劃，縮短學習曲線</li>' : ''}
        ${totalHours > 30 ? '<li><strong>總加班時數偏高，建議全面檢視工作流程與人力配置</strong></li>' : ''}
        ${totalHours <= 15 ? '<li>✓ 目前加班時數在合理範圍內，繼續保持</li>' : ''}
      </ul>
    </div>
  `;
  
  dom.detailModalTitle.textContent = `${employeeName} - 加班時數詳細分析`;
  dom.detailModalBody.innerHTML = html;
  dom.detailModal.classList.add('show');
}

// 將函數添加到全局作用域以供 HTML onclick 調用
window.showOvertimeAnalysisDetail = showOvertimeAnalysisDetail;

function openUserSummaryModal(userName, type) {
  if (!dom.detailModal || !dom.detailModalBody) return;

  const typeMap = { red: '作業風險通報', yellow: '作業疏失', green: '貢獻度/優化' };
  const typeLabel = typeMap[type] || type;
  
  // Collect all items for this user and type across all skills
  const allItems = [];
  for (const skillName in skillDetailsData) {
    const skillData = skillDetailsData[skillName];
    if (skillData[type]) {
      skillData[type].forEach(item => {
        if (item.user === userName) {
          allItems.push({ ...item, skillName });
        }
      });
    }
  }

  if (allItems.length === 0) {
    dom.detailModalBody.innerHTML = `<p style="text-align: center; padding: 20px;">目前尚無相關紀錄。</p>`;
    dom.detailModalTitle.textContent = `${userName} - ${typeLabel} 總覽`;
    dom.detailModal.classList.add('show');
    return;
  }

  // Sort by date descending
  allItems.sort((a, b) => new Date(b.date) - new Date(a.date));

  let html = '';
  if (type === 'red' || type === 'yellow') {
    html = `
      <table class="skills-table">
        <thead>
          <tr>
            <th style="width: 100px;">日期</th>
            <th style="width: 120px;">職能項目</th>
            <th>問題描述</th>
            <th>改善措施</th>
          </tr>
        </thead>
        <tbody>
          ${allItems.map(item => `
            <tr>
              <td>${item.date}</td>
              <td style="font-weight: 600;">${item.skillName}</td>
              <td>${item.issue}</td>
              <td>
                <ul style="margin: 0; padding-left: 16px;">
                  ${item.measures.map(m => `<li>${m}</li>`).join('')}
                </ul>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  } else {
    html = `
      <table class="skills-table">
        <thead>
          <tr>
            <th style="width: 100px;">日期</th>
            <th style="width: 120px;">職能項目</th>
            <th>貢獻/優化內容</th>
          </tr>
        </thead>
        <tbody>
          ${allItems.map(item => `
            <tr>
              <td>${item.date}</td>
              <td style="font-weight: 600;">${item.skillName}</td>
              <td>${item.desc}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  }

  dom.detailModalBody.innerHTML = html;
  dom.detailModalTitle.textContent = `${userName} - ${typeLabel} 總覽`;
  dom.detailModal.classList.add('show');
}

function openEmployeeYearlyDetailModal(employeeName) {
  if (!dom.detailModal || !dom.detailModalBody) return;
  const employee = employees.find(e => e.name === employeeName);
  if (!employee) return;

  const currentYear = 2025;
  const yearsOfService = employee.years;
  const yearlyStats = [];

  // Aggregate data by year
  for (let i = 0; i < yearsOfService; i++) {
    const year = currentYear - i;
    if (year < 2020) break; // Limit to last few years for demo

    const mbo = employee.mboScores[i] !== undefined ? employee.mboScores[i] : '-';
    
    let red = 0, yellow = 0, green = 0;
    for (const skill in skillDetailsData) {
      const data = skillDetailsData[skill];
      if (data.red) red += data.red.filter(item => item.user === employeeName && item.date.startsWith(year.toString())).length;
      if (data.yellow) yellow += data.yellow.filter(item => item.user === employeeName && item.date.startsWith(year.toString())).length;
      if (data.green) green += data.green.filter(item => item.user === employeeName && item.date.startsWith(year.toString())).length;
    }

    // For demo purposes, if it's a past year and we have no data, add some random variety
    if (year < 2025 && red === 0 && yellow === 0 && green === 0) {
      // Just for visual effect in the demo
      if (year === 2024) { red = 0; yellow = 1; green = 2; }
      if (year === 2023) { red = 1; yellow = 0; green = 3; }
    }

    yearlyStats.push({ year, red, yellow, green, mbo });
  }

  const html = `
    <div class="yearly-summary-container">
      <p style="margin-bottom: 15px; color: #64748b; font-size: 0.9rem;">點擊年度資料可查看該年度的詳細職能表現與 MBO 評分落點。</p>
      <table class="skills-table">
        <thead>
          <tr>
            <th style="width: 100px;">年度</th>
            <th style="text-align: center;">作業風險通報 <span class="dot dot-red"></span></th>
            <th style="text-align: center;">作業疏失 <span class="dot dot-yellow"></span></th>
            <th style="text-align: center;">貢獻度/優化 <span class="dot dot-green"></span></th>
            <th style="text-align: center;">MBO 分數</th>
          </tr>
        </thead>
        <tbody>
          ${yearlyStats.map(s => `
            <tr>
              <td style="font-weight: bold; color: #1e293b;">${s.year} 年度</td>
              <td style="text-align: center;">
                <span class="badge ${s.red > 0 ? 'badge--red' : ''}" style="min-width: 30px; display: inline-block;">${s.red}</span>
              </td>
              <td style="text-align: center;">
                <span class="badge ${s.yellow > 0 ? 'badge--yellow' : ''}" style="min-width: 30px; display: inline-block;">${s.yellow}</span>
              </td>
              <td style="text-align: center;">
                <span class="badge ${s.green > 0 ? 'badge--green' : ''}" style="min-width: 30px; display: inline-block;">${s.green}</span>
              </td>
              <td style="text-align: center;">
                <div style="display: flex; align-items: center; justify-content: center; gap: 5px;">
                  <span style="font-weight: bold; color: #2563eb; font-size: 1.1rem;">${s.mbo}</span>
                  <small style="color: #94a3b8;">/ 5</small>
                </div>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
      <div style="margin-top: 20px; padding: 15px; background: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0;">
        <h5 style="margin: 0 0 10px 0; color: #475569; font-size: 0.9rem;">💡 數據說明</h5>
        <ul style="margin: 0; padding-left: 20px; font-size: 0.85rem; color: #64748b; line-height: 1.6;">
          <li><strong>作業風險通報：</strong> 涉及重大流程或外部影響之事件。</li>
          <li><strong>作業疏失：</strong> 內部作業流程中可控之小誤差。</li>
          <li><strong>貢獻度/優化：</strong> 提出流程改善、自動化建議或跨團隊協助。</li>
          <li><strong>MBO：</strong> 年度目標達成率評分（1-5分）。</li>
        </ul>
      </div>
    </div>
  `;

  dom.detailModalTitle.textContent = `${employeeName} - 歷年職能績效明細`;
  dom.detailModalBody.innerHTML = html;
  dom.detailModal.classList.add('show');
}

function openCompletionDetailModal(employeeName) {
  if (!dom.detailModal || !dom.detailModalBody) return;
  const employee = employees.find(e => e.name === employeeName);
  if (!employee) return;

  // Use skillCategories as the source of truth for all possible skills
  const allWorkItems = [...new Set(skillCategories.flatMap(cat => cat.items))];
  const employeeSkillNames = employee.skills.map(s => s.name);

  const html = `
    <div class="completion-detail-container">
      <p style="margin-bottom: 15px; color: #64748b; font-size: 0.9rem;">
        職能完成比例反映員工在「職能分類」中已具備的項目。
      </p>
      <table class="skills-table">
        <thead>
          <tr>
            <th>職能項目</th>
            <th style="text-align: center; width: 100px;">狀態</th>
          </tr>
        </thead>
        <tbody>
          ${allWorkItems.map(item => {
            const hasSkill = employeeSkillNames.includes(item);
            return `
              <tr>
                <td>${item}${automatedSkills.includes(item) ? autoIconHtml : ''}</td>
                <td style="text-align: center;">
                  ${hasSkill 
                    ? '<span class="badge badge--green">已具備</span>' 
                    : '<span class="badge" style="background: #f1f5f9; color: #94a3b8;">未具備</span>'}
                </td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;

  dom.detailModalTitle.textContent = `${employeeName} - 職能完成比例詳情`;
  dom.detailModalBody.innerHTML = html;
  dom.detailModal.classList.add('show');
}

function closeDetailModal() {
  if (dom.detailModal) {
    dom.detailModal.classList.remove('show');
  }
}

function openWorkEditModal(employeeName) {
  if (!dom.workEditModal || !dom.workEditList) return;
  
  dom.workEditEmployeeInfo.textContent = `人員：${employeeName}`;
  
  // Find all tasks owned by this employee
  const employeeTasks = [];
  jobData.forEach(category => {
    category.tasks.forEach(task => {
      if (task.owner === employeeName) {
        employeeTasks.push({ ...task, category: category.title });
      }
    });
  });

  if (employeeTasks.length === 0) {
    dom.workEditList.innerHTML = '<tr><td colspan="3" style="text-align: center; padding: 20px;">目前無指派工作</td></tr>';
  } else {
    dom.workEditList.innerHTML = employeeTasks.map((task, idx) => `
      <tr>
        <td><input type="checkbox" class="work-checkbox" data-task-name="${task.name}" data-category="${task.category}"></td>
        <td>${task.name}</td>
        <td><span class="tag" style="font-size: 0.7rem; padding: 2px 6px;">${task.category}</span></td>
      </tr>
    `).join('');
  }

  // Populate transfer targets (other employees)
  const otherEmployees = employees.filter(e => e.name !== employeeName);
  dom.transferTarget.innerHTML = '<option value="">選擇人員...</option>' + 
    otherEmployees.map(e => `<option value="${e.name}">${e.name}</option>`).join('');

  // Populate add work categories
  dom.addWorkCategory.innerHTML = '<option value="">請選擇分類...</option>' + 
    skillCategories.map(cat => `<option value="${cat.name}">${cat.name}</option>`).join('');
  dom.addWorkItem.innerHTML = '<option value="">請先選擇分類</option>';

  dom.workEditModal.classList.add('show');
}

function setupWorkEditEvents() {
  const closeBtn = document.getElementById('closeWorkEditModal');
  const selectAll = document.getElementById('selectAllWork');
  const removeBtn = document.getElementById('removeWorkBtn');
  const transferBtn = document.getElementById('transferWorkBtn');

  closeBtn?.addEventListener('click', () => dom.workEditModal.classList.remove('show'));
  
  selectAll?.addEventListener('change', (e) => {
    const checkboxes = dom.workEditList.querySelectorAll('.work-checkbox');
    checkboxes.forEach(cb => cb.checked = e.target.checked);
  });

  removeBtn?.addEventListener('click', () => {
    const selected = Array.from(dom.workEditList.querySelectorAll('.work-checkbox:checked'))
      .map(cb => cb.dataset.taskName);
    
    if (selected.length === 0) {
      alert('請先勾選工作');
      return;
    }

    if (confirm(`確定要移除這 ${selected.length} 項工作嗎？`)) {
      // In a real app, we would update the data. Here we just simulate.
      selected.forEach(taskName => {
        jobData.forEach(cat => {
          const t = cat.tasks.find(tk => tk.name === taskName);
          if (t) t.owner = '未指派';
        });
      });
      alert('工作已移除');
      dom.workEditModal.classList.remove('show');
      // Re-render if needed, but since this is a demo, we'll just close
    }
  });

  transferBtn?.addEventListener('click', () => {
    const selected = Array.from(dom.workEditList.querySelectorAll('.work-checkbox:checked'))
      .map(cb => cb.dataset.taskName);
    const target = dom.transferTarget.value;

    if (selected.length === 0) {
      alert('請先勾選工作');
      return;
    }
    if (!target) {
      alert('請選擇移轉對象');
      return;
    }

    if (confirm(`確定要將 ${selected.length} 項工作移轉給 ${target} 嗎？`)) {
      selected.forEach(taskName => {
        jobData.forEach(cat => {
          const t = cat.tasks.find(tk => tk.name === taskName);
          if (t) t.owner = target;
        });
      });
      alert(`工作已移轉至 ${target}`);
      dom.workEditModal.classList.remove('show');
    }
  });

  // Handle category change to populate items
  dom.addWorkCategory?.addEventListener('change', (e) => {
    const categoryName = e.target.value;
    if (!categoryName) {
      dom.addWorkItem.innerHTML = '<option value="">請先選擇分類</option>';
      return;
    }
    const category = skillCategories.find(c => c.name === categoryName);
    if (category) {
      dom.addWorkItem.innerHTML = '<option value="">請選擇工作...</option>' + 
        category.items.map(item => `<option value="${item}">${item}</option>`).join('');
    }
  });

  // Handle add work button
  dom.addWorkBtn?.addEventListener('click', () => {
    const category = dom.addWorkCategory.value;
    const item = dom.addWorkItem.value;
    const employeeName = dom.workEditEmployeeInfo.textContent.replace('人員：', '');

    if (!category || !item) {
      alert('請選擇分類與工作項目');
      return;
    }

    // Find the task in jobData or create a placeholder
    let taskFound = false;
    jobData.forEach(cat => {
      const t = cat.tasks.find(tk => tk.name === item);
      if (t) {
        t.owner = employeeName;
        taskFound = true;
      }
    });

    if (!taskFound) {
      // If not in jobData, we could add it to a category, but for demo we'll just alert
      alert(`已將「${item}」指派給 ${employeeName}`);
    } else {
      alert(`已將「${item}」指派給 ${employeeName}`);
    }
    
    dom.workEditModal.classList.remove('show');
  });

  window.addEventListener('click', (e) => {
    if (e.target === dom.workEditModal) dom.workEditModal.classList.remove('show');
  });
}

function computeEmployeeRisk(employee) {
  const weight = { high: 3, medium: 2, low: 1 };
  let weighted = 0;
  let total = 0;
  for (const s of employee.skills) {
    const r = getSkillRisk(s);
    const c = r.count || 0;
    weighted += c * (weight[r.level] || 1);
    total += c;
  }
  let level = 'low';
  if (weighted >= 15) level = 'high';
  else if (weighted >= 6) level = 'medium';
  return { level, total, weighted, score: weighted };
}

function isSkillInTimeRange(skillObj, range) {
  if (range === 'all') return true;
  if (!skillObj.periods || skillObj.periods.length === 0) return true;

  const currentYear = 2025;
  let targetYears = [];
  if (range === '3years') targetYears = [currentYear, currentYear - 1, currentYear - 2];
  else if (range === '2years') targetYears = [currentYear, currentYear - 1];
  else targetYears = [parseInt(range)];

  return skillObj.periods.some(p => {
    const startYear = parseInt(p.start.split('/')[0]);
    const endYear = p.end ? parseInt(p.end.split('/')[0]) : currentYear;
    return targetYears.some(y => y >= startYear && y <= endYear);
  });
}

function calculateRiskScore(employee) {
  const totalRed = employee.skills.reduce((sum, s) => sum + (s.red || 0), 0);
  const totalYellow = employee.skills.reduce((sum, s) => sum + (s.yellow || 0), 0);
  const totalGreen = employee.skills.reduce((sum, s) => sum + (s.green || 0), 0);
  const mboAvg = employee.mboScores.length > 0 ? (employee.mboScores.reduce((a, b) => a + b, 0) / employee.mboScores.length) : 0;
  const certCount = employee.certifications.length;
  const tenure = employee.years;

  // 1-10分計算公式：基礎分5分 + 風險加分 - 正向抵銷分
  // 風險加分：Red×0.5 + Yellow×0.3（最多+5分）
  // 正向抵銷：Green×0.2 + MBO平均×0.1 + 證照數×0.1 + 年資×0.05（最多-5分）
  const riskAdd = Math.min((totalRed * 0.5) + (totalYellow * 0.3), 5);
  const positiveDeduct = Math.min((totalGreen * 0.2) + (mboAvg * 0.1) + (certCount * 0.1) + (tenure * 0.05), 5);
  
  let score = 5 + riskAdd - positiveDeduct;
  
  // 確保分數在1-10範圍內
  score = Math.max(1, Math.min(10, score));
  
  return Math.round(score * 10) / 10;
}

function getRiskColor(riskScore) {
  // 1-3分: 綠色 (低風險)
  // 4-6分: 橙色 (中等風險)
  // 7-10分: 紅色 (高風險)
  const score = parseFloat(riskScore);
  if (score <= 3) return '#22c55e'; // 綠色
  if (score <= 6) return '#f59e0b'; // 橙色
  return '#ef4444'; // 紅色
}

function getRiskLabel(riskScore) {
  const score = parseFloat(riskScore);
  if (score <= 3) return '✓ 低風險';
  if (score <= 6) return '⚠ 中風險';
  return '⚡ 高風險';
}

function renderDepartmentsPanel(panel, employees) {
  if (!panel) return;

  // 保存当前渲染使用的员工数据到全局，供弹窗使用
  window.currentDeptEmployees = employees;

  // Group by Department -> Section
  const hierarchy = {};
  employees.forEach(emp => {
    if (!hierarchy[emp.department]) hierarchy[emp.department] = {};
    if (!hierarchy[emp.department][emp.section]) hierarchy[emp.department][emp.section] = [];
    hierarchy[emp.department][emp.section].push(emp);
  });

  // Calculate Risk Scores, Key Talent Scores, Turnover and Demographics
  const deptMetrics = {};
  let companyRisk = 0;
  let companyTalent = 0;
  let companyEmpCount = 0;
  
  // 年齡和年資分組範圍
  const getAgeGroup = (age) => {
    if (age < 25) return '25歲以下';
    if (age < 30) return '25-29歲';
    if (age < 35) return '30-34歲';
    if (age < 40) return '35-39歲';
    return '40歲以上';
  };
  
  const getTenureGroup = (years) => {
    if (years <= 3) return '1-3年(淺)';
    if (years <= 6) return '4-6年(中)';
    if (years <= 20) return '6-20年';
    return '20年以上';
  };
  
  // 加班費分析函數：計算加班時數和分類
  const analyzeOvertimeNeed = (emp) => {
    const totalRed = emp.skills.reduce((sum, s) => sum + (s.red || 0), 0);
    const totalYellow = emp.skills.reduce((sum, s) => sum + (s.yellow || 0), 0);
    const totalGreen = emp.skills.reduce((sum, s) => sum + (s.green || 0), 0);
    const mboAvg = emp.mboScores.length > 0 ? (emp.mboScores.reduce((a, b) => a + b, 0) / emp.mboScores.length) : 0;
    
    // 自動化需求分析 (高重複性工作 + 低綠色指標)
    const automationScore = (totalRed * 0.5 + totalYellow * 0.3) - (totalGreen * 0.2);
    const needAutomation = automationScore > 3;
    
    // 效能問題分析 (高風險 + 低MBO)
    const efficiencyScore = (totalRed * 0.4 + totalYellow * 0.2) + (5 - mboAvg) * 0.8;
    const hasEfficiencyIssue = efficiencyScore > 4 && mboAvg < 4;
    
    // 計算加班時數（基於風險指標和效能問題）
    let overtimeHours = 0;
    const categories = {
      automation: 0,      // 自動化需求導致的加班
      efficiency: 0,      // 效能問題導致的加班
      workload: 0,        // 工作量過大
      training: 0,        // 技能不足需培訓
      other: 0            // 其他原因
    };
    
    // 自動化需求時數（每個Red/Yellow增加時數）
    if (needAutomation) {
      categories.automation = Math.round((totalRed * 3 + totalYellow * 2) * 0.8);
    }
    
    // 效能問題時數
    if (hasEfficiencyIssue) {
      categories.efficiency = Math.round((totalRed * 2.5 + totalYellow * 1.5 + (5 - mboAvg) * 3) * 0.7);
    }
    
    // 工作量過大（基於Red+Yellow總數）
    const totalIssues = totalRed + totalYellow;
    if (totalIssues >= 5) {
      categories.workload = Math.round(totalIssues * 1.2);
    }
    
    // 技能不足（MBO低且沒有Green）
    if (mboAvg < 3.5 && totalGreen < 2) {
      categories.training = Math.round((4 - mboAvg) * 4);
    }
    
    // 其他隨機因素（模擬）
    if (totalRed > 0 || totalYellow > 1) {
      categories.other = Math.round(Math.random() * 5 + 2);
    }
    
    overtimeHours = categories.automation + categories.efficiency + 
                    categories.workload + categories.training + categories.other;
    
    return {
      needAutomation,
      hasEfficiencyIssue,
      automationScore: automationScore.toFixed(1),
      efficiencyScore: efficiencyScore.toFixed(1),
      overtimeHours: Math.round(overtimeHours),
      categories: categories
    };
  };

  Object.keys(hierarchy).forEach(deptName => {
    let deptRisk = 0;
    let deptTalent = 0;
    let deptEmpCount = 0;
    const ageDistribution = {};
    const tenureDistribution = {};
    const deptYearsArray = []; // 收集部門內所有員工的年資
    
    // 加班費分析統計
    let automationNeeded = 0; // 需要自動化的員工數
    let efficiencyIssues = 0; // 有效能問題的員工數
    const automationEmployees = []; // 需要自動化的員工名單
    const efficiencyEmployees = []; // 有效能問題的員工名單
    let totalOvertimeHours = 0; // 總加班時數
    
    const sections = hierarchy[deptName];
    
    Object.keys(sections).forEach(secName => {
      let secRisk = 0;
      let secTalent = 0;
      const secAgeDistribution = {};
      const secTenureDistribution = {};
      const secYearsArray = []; // 收集科室內所有員工的年資
      const emps = sections[secName];
      
      emps.forEach(emp => {
        // 計算風險指數
        const risk = calculateRiskScore(emp);
        emp.riskScore = risk;
        secRisk += risk;
        
        // 計算關鍵人才指數
        const talentResult = calculateKeyTalentIndex(emp);
        emp.talentScore = talentResult.total;
        secTalent += talentResult.total;
        
        // 加班費分析
        const overtimeAnalysis = analyzeOvertimeNeed(emp);
        emp.overtimeAnalysis = overtimeAnalysis;
        totalOvertimeHours += overtimeAnalysis.overtimeHours;
        if (overtimeAnalysis.needAutomation) {
          automationNeeded++;
          automationEmployees.push(emp.name);
        }
        if (overtimeAnalysis.hasEfficiencyIssue) {
          efficiencyIssues++;
          efficiencyEmployees.push(emp.name);
        }
        
        // 年齡分佈
        const ageGroup = getAgeGroup(emp.age);
        secAgeDistribution[ageGroup] = (secAgeDistribution[ageGroup] || 0) + 1;
        ageDistribution[ageGroup] = (ageDistribution[ageGroup] || 0) + 1;
        
        // 年資分佈
        const tenureGroup = getTenureGroup(emp.years);
        secTenureDistribution[tenureGroup] = (secTenureDistribution[tenureGroup] || 0) + 1;
        tenureDistribution[tenureGroup] = (tenureDistribution[tenureGroup] || 0) + 1;
        
        // 收集年資數據用於統計分析
        secYearsArray.push(emp.years);
        deptYearsArray.push(emp.years);
      });
      
      sections[secName].riskScore = secRisk;
      sections[secName].avgRisk = (secRisk / emps.length).toFixed(1);
      sections[secName].talentScore = secTalent;
      sections[secName].avgTalent = (secTalent / emps.length).toFixed(1);
      sections[secName].ageDistribution = secAgeDistribution;
      sections[secName].tenureDistribution = secTenureDistribution;
      sections[secName].yearsArray = secYearsArray; // 保存年資陣列供後續使用
      
      deptRisk += secRisk;
      deptTalent += secTalent;
      deptEmpCount += emps.length;
    });
    
    deptMetrics[deptName] = {
      risk: {
        total: deptRisk,
        avg: deptEmpCount > 0 ? (deptRisk / deptEmpCount).toFixed(1) : 0
      },
      talent: {
        total: deptTalent,
        avg: deptEmpCount > 0 ? (deptTalent / deptEmpCount).toFixed(1) : 0
      },
      turnover: 0, // 模擬流動率 (後續可從實際離職數據計算)
      ageDistribution,
      tenureDistribution,
      yearsArray: deptYearsArray, // 保存部門年資陣列
      overtime: {
        automationNeeded,
        efficiencyIssues,
        automationEmployees,
        efficiencyEmployees,
        totalHours: totalOvertimeHours
      }
    };
    
    companyRisk += deptRisk;
    companyTalent += deptTalent;
    companyEmpCount += deptEmpCount;
  });
  
  const companyAvgRisk = companyEmpCount > 0 ? (companyRisk / companyEmpCount).toFixed(1) : 0;
  const companyAvgTalent = companyEmpCount > 0 ? (companyTalent / companyEmpCount).toFixed(1) : 0;

  // 保存hierarchy和deptMetrics到全局，供弹窗使用（在数据填充完成后）
  window.currentDeptHierarchy = hierarchy;
  window.currentDeptMetrics = deptMetrics;

  // Render
  let html = `
    <div class="employee-legend" style="margin-bottom: 24px; padding: 16px; background: #fff; border-radius: 12px; border: 1px solid #e2e8f0; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
      <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; margin-bottom: 12px;">
        <div>
          <h5 style="margin: 0 0 8px 0; color: #1e293b; font-size: 0.9rem;">全公司作業風險指數 (1-10分)</h5>
          <div style="font-size: 1.5rem; font-weight: bold; color: ${getRiskColor(companyAvgRisk)};">${companyAvgRisk}</div>
          <div style="font-size: 0.75rem; color: #64748b; margin-top: 4px;">${getRiskLabel(companyAvgRisk)}</div>
        </div>
        <div>
          <h5 style="margin: 0 0 8px 0; color: #1e293b; font-size: 0.9rem;">全公司關鍵人才指數 (1-10分)</h5>
          <div style="font-size: 1.5rem; font-weight: bold; color: ${companyAvgTalent >= 9 ? '#10b981' : companyAvgTalent >= 4 ? '#3b82f6' : '#ef4444'};">${companyAvgTalent}</div>
          <div style="font-size: 0.75rem; color: #64748b; margin-top: 4px;">
            ${companyAvgTalent >= 9 ? '🌟 關鍵人才' : companyAvgTalent >= 4 ? '⚖️ 中庸' : '⚠️ 不適用'}
          </div>
        </div>
      </div>
      <div style="font-size: 0.8rem; color: #64748b; border-top: 1px solid #f1f5f9; padding-top: 8px;">
        <div>風險指數 (1-10分): 基礎5分 + 風險加分(Red×0.5+Yellow×0.3, 最多+5) - 正向抵銷(Green×0.2+MBO×0.1+證照×0.1+年資×0.05, 最多-5)</div>
        <div style="margin-top: 4px;">人才指數: KPI達成率(3) + 技能廣度(2.5) + 技能深度(2) + 改善ROI(1.5) + 導師時數(1) = 10分</div>
        <div style="margin-top: 4px;">評級標準: 9-10分=關鍵人才 | 4-8分=中庸 | ≤3分=不適用</div>
      </div>
    </div>
    <div class="department-list">
  `;

  Object.keys(hierarchy).forEach(deptName => {
    const sections = hierarchy[deptName];
    const metrics = deptMetrics[deptName];
    
    // 計算部門人數
    const deptEmpCount = Object.values(sections).reduce((sum, emps) => sum + emps.length, 0);
    
    // 年齡結構摘要
    const ageGroups = Object.entries(metrics.ageDistribution)
      .sort((a, b) => {
        const order = ['25歲以下', '25-29歲', '30-34歲', '35-39歲', '40歲以上'];
        return order.indexOf(a[0]) - order.indexOf(b[0]);
      })
      .map(([group, count]) => `${group}:${count}人`)
      .join(' | ');
    
    // 年資結構摘要
    const tenureGroups = Object.entries(metrics.tenureDistribution)
      .sort((a, b) => {
        const order = ['1-3年(淺)', '4-6年(中)', '6-20年', '20年以上'];
        return order.indexOf(a[0]) - order.indexOf(b[0]);
      })
      .map(([group, count]) => `${group}:${count}人`)
      .join(' | ');
    
    // 人才等級徽章顏色
    const talentColor = metrics.talent.avg >= 9 ? '#10b981' : metrics.talent.avg >= 4 ? '#3b82f6' : '#ef4444';
    const talentLabel = metrics.talent.avg >= 9 ? '關鍵人才' : metrics.talent.avg >= 4 ? '中庸' : '不適用';
    
    html += `
      <details class="dept-details" open style="margin-bottom: 16px; background: #fff; border-radius: 12px; border: 1px solid #e2e8f0; overflow: hidden;">
        <summary style="padding: 16px; background: #f8fafc; cursor: pointer; list-style: none;">
          <div style="display: flex; justify-content: space-between; align-items: start; gap: 16px;">
            <div style="flex: 1;">
              <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 8px;">
                <h3 style="margin: 0; font-size: 1.1rem; color: #1e293b;">${deptName}</h3>
                <span class="tag" style="background: #e2e8f0; color: #475569;">${Object.keys(sections).length}科 / ${deptEmpCount}人</span>
              </div>
              <div style="font-size: 0.85rem; color: #64748b; line-height: 1.6;">
                <div><strong>年齡結構:</strong> ${ageGroups}</div>
                <div><strong>年資結構:</strong> ${tenureGroups}</div>
                <div><strong>流動率:</strong> ${metrics.turnover}% (模擬值)</div>
                <div style="margin-top: 8px; padding-top: 8px; border-top: 1px solid #e2e8f0;">
                  <div style="display: flex; align-items: center; justify-content: space-between;">
                    <div>
                      <strong style="color: #ff8a00;">💰 加班費分析 (月估計):</strong>
                      <span style="color: #1e293b; margin-left: 8px; font-weight: bold; font-size: 1.1rem;">${metrics.overtime.totalHours}小時</span>
                      ${metrics.overtime.automationNeeded > 0 ? 
                        `<span style="color: #ef4444; margin-left: 12px; font-size: 0.9rem;">🤖${metrics.overtime.automationNeeded}人需自動化</span>` : ''
                      }
                      ${metrics.overtime.efficiencyIssues > 0 ? 
                        `<span style="color: #f59e0b; margin-left: 8px; font-size: 0.9rem;">⚡${metrics.overtime.efficiencyIssues}人效能待改善</span>` : ''
                      }
                    </div>
                    ${metrics.overtime.totalHours > 0 ? `
                    <button class="btn btn--ghost btn--sm" onclick="showOvertimeAnalysisDetail('${deptName}')" 
                      style="background: white; border: 1px solid #ff8a00; color: #ff8a00; padding: 4px 10px; font-size: 0.85rem; margin-left: 10px;">
                      明細
                    </button>
                    ` : ''}
                  </div>
                </div>
              </div>
            </div>
            <div style="display: flex; gap: 24px; align-items: center;">
              <div style="text-align: right;">
                <div style="font-size: 0.8rem; color: #64748b;">作業風險</div>
                <div style="font-size: 1.3rem; font-weight: 600; color: ${getRiskColor(metrics.risk.avg)};">${metrics.risk.avg}</div>
                <div style="font-size: 0.65rem; color: ${getRiskColor(metrics.risk.avg)};">${getRiskLabel(metrics.risk.avg)}</div>
              </div>
              <div style="text-align: right;">
                <div style="font-size: 0.8rem; color: #64748b;">關鍵人才</div>
                <div style="font-size: 1.3rem; font-weight: 600; color: ${talentColor};">${metrics.talent.avg}</div>
                <div style="font-size: 0.7rem; color: ${talentColor};">${talentLabel}</div>
              </div>
              <span class="details-arrow">▼</span>
            </div>
          </div>
        </summary>
        <div class="dept-content" style="padding: 16px;">
    `;
    
    Object.keys(sections).forEach(secName => {
      const emps = sections[secName];
      const secAvgRisk = sections[secName].avgRisk;
      const secAvgTalent = sections[secName].avgTalent;
      
      // 科室年齡結構
      const secAgeGroups = Object.entries(sections[secName].ageDistribution)
        .sort((a, b) => {
          const order = ['25歲以下', '25-29歲', '30-34歲', '35-39歲', '40歲以上'];
          return order.indexOf(a[0]) - order.indexOf(b[0]);
        })
        .map(([group, count]) => `${group}:${count}`)
        .join(' | ');
      
      // 科室年資結構
      const secTenureGroups = Object.entries(sections[secName].tenureDistribution)
        .sort((a, b) => {
          const order = ['1-3年(淺)', '4-6年(中)', '6-20年', '20年以上'];
          return order.indexOf(a[0]) - order.indexOf(b[0]);
        })
        .map(([group, count]) => `${group}:${count}`)
        .join(' | ');
      
      // 科室人才等級
      const secTalentColor = secAvgTalent >= 9 ? '#10b981' : secAvgTalent >= 4 ? '#3b82f6' : '#ef4444';
      const secTalentLabel = secAvgTalent >= 9 ? '關鍵人才' : secAvgTalent >= 4 ? '中庸' : '不適用';
      
      html += `
        <details class="section-details" style="margin-bottom: 12px; border: 1px solid #f1f5f9; border-radius: 8px;">
          <summary style="padding: 12px; background: #fff; cursor: pointer; list-style: none;">
            <div style="display: flex; justify-content: space-between; align-items: start;">
              <div style="flex: 1;">
                <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px;">
                  <h4 style="margin: 0; font-size: 1rem; color: #334155;">${secName}</h4>
                  <span class="tag" style="background: #f1f5f9; color: #64748b; font-size: 0.8rem;">${emps.length}人</span>
                </div>
                <div style="font-size: 0.75rem; color: #94a3b8;">
                  <div>年齡: ${secAgeGroups}</div>
                  <div>年資: ${secTenureGroups}</div>
                </div>
              </div>
              <div style="display: flex; gap: 16px; align-items: center;">
                <div style="text-align: right;">
                  <div style="font-size: 0.75rem; color: #64748b;">風險</div>
                  <div style="font-size: 1.1rem; font-weight: 600; color: ${getRiskColor(secAvgRisk)};">${secAvgRisk}</div>
                  <div style="font-size: 0.65rem; color: ${getRiskColor(secAvgRisk)};">${getRiskLabel(secAvgRisk)}</div>
                </div>
                <div style="text-align: right;">
                  <div style="font-size: 0.75rem; color: #64748b;">人才</div>
                  <div style="font-size: 1.1rem; font-weight: 600; color: ${secTalentColor};">${secAvgTalent}</div>
                  <div style="font-size: 0.65rem; color: ${secTalentColor};">${secTalentLabel}</div>
                </div>
                <span class="details-arrow" style="font-size: 0.8rem;">▼</span>
              </div>
            </div>
          </summary>
          <div class="section-content" style="padding: 12px; background: #f8fafc;">
            <table class="skills-table" style="margin: 0;">
              <thead>
                <tr>
                  <th>姓名</th>
                  <th>年齡</th>
                  <th>年資</th>
                  <th>風險通報</th>
                  <th>作業疏失</th>
                  <th>貢獻度</th>
                  <th>MBO</th>
                  <th>證照</th>
                  <th>風險指數</th>
                  <th>人才指數</th>
                  <th title="點擊查看加班時數明細">💰加班時數/月</th>
                </tr>
              </thead>
              <tbody>
      `;
      
      emps.forEach(emp => {
        const totalRed = emp.skills.reduce((sum, s) => sum + (s.red || 0), 0);
        const totalYellow = emp.skills.reduce((sum, s) => sum + (s.yellow || 0), 0);
        const totalGreen = emp.skills.reduce((sum, s) => sum + (s.green || 0), 0);
        const mboAvg = emp.mboScores.length > 0 ? (emp.mboScores.reduce((a, b) => a + b, 0) / emp.mboScores.length).toFixed(1) : 0;
        const talentGrade = getGrade(emp.talentScore);
        const talentGradeClass = getGradeClass(emp.talentScore);
        
        html += `
          <tr style="cursor: pointer;" onclick="switchToEmployeeTab('${emp.name}')" title="點擊跳轉至員工列表">
            <td><strong>${emp.name}</strong></td>
            <td style="text-align: center;">${emp.age}</td>
            <td style="text-align: center;">${emp.years}年</td>
            <td style="text-align: center;"><span class="dot dot-red"></span> ${totalRed}</td>
            <td style="text-align: center;"><span class="dot dot-yellow"></span> ${totalYellow}</td>
            <td style="text-align: center;"><span class="dot dot-green"></span> ${totalGreen}</td>
            <td style="text-align: center;">${mboAvg}</td>
            <td style="text-align: center;">${emp.certifications.length}</td>
            <td style="text-align: center;">
              <div style="font-weight: bold; color: ${getRiskColor(emp.riskScore)};">${emp.riskScore}</div>
              <div style="font-size: 0.75rem; color: ${getRiskColor(emp.riskScore)};">${getRiskLabel(emp.riskScore)}</div>
            </td>
            <td style="text-align: center;">
              <span class="grade-badge grade-${talentGradeClass}">${talentGrade}</span>
              <div style="font-size: 0.85rem; color: #64748b; margin-top: 2px;">${emp.talentScore.toFixed(1)}/10</div>
            </td>
            <td style="text-align: center;">
              <div style="cursor: pointer; padding: 4px; border-radius: 4px; transition: background 0.2s;" 
                   onclick="showEmployeeOvertimeDetail('${emp.name}')" 
                   onmouseover="this.style.background='#f8fafc'" 
                   onmouseout="this.style.background='transparent'"
                   title="點擊查看加班時數明細">
                <div style="font-size: 1.1rem; font-weight: bold; color: ${emp.overtimeAnalysis.overtimeHours > 30 ? '#ef4444' : emp.overtimeAnalysis.overtimeHours > 15 ? '#f59e0b' : '#10b981'};">
                  ${emp.overtimeAnalysis.overtimeHours}
                </div>
                <div style="font-size: 0.7rem; color: #94a3b8;">小時</div>
                ${emp.overtimeAnalysis.needAutomation || emp.overtimeAnalysis.hasEfficiencyIssue ? 
                  `<div style="font-size: 0.65rem; color: #64748b; margin-top: 2px;">
                    ${emp.overtimeAnalysis.needAutomation ? '🤖' : ''}
                    ${emp.overtimeAnalysis.hasEfficiencyIssue ? '⚡' : ''}
                  </div>` : 
                  ''}
              </div>
            </td>
          </tr>
        `;
      });
      
      html += `
              </tbody>
            </table>
          </div>
        </details>
      `;
    });
    
    html += `
        </div>
      </details>
    `;
  });

  html += `</div>`;
  panel.innerHTML = html;
}

function switchToEmployeeTab(employeeName) {
  const empTab = document.querySelector('button[data-target="employees"]');
  if (empTab) empTab.click();
  
  // Scroll to employee card
  setTimeout(() => {
    const cards = document.querySelectorAll('.employee-card');
    for (const card of cards) {
      if (card.querySelector('h4').textContent.includes(employeeName)) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.style.border = '2px solid #3b82f6';
        setTimeout(() => { card.style.border = ''; }, 2000);
        break;
      }
    }
  }, 100);
}

function initSkillPanels(timeRange = 'all') {
  if (!dom.skillTabs || !dom.skillPanels.length) return;
  const categoriesPanel = document.querySelector('.skill-panel[data-panel="categories"]');
  const employeesPanel = document.querySelector('.skill-panel[data-panel="employees"]');
  const overviewPanel = document.querySelector('.skill-panel[data-panel="overview"]');
  const statusPanel = document.querySelector('.skill-panel[data-panel="status"]');
  const departmentsPanel = document.querySelector('.skill-panel[data-panel="departments"]');
  if (!categoriesPanel || !employeesPanel || !overviewPanel || !statusPanel || !departmentsPanel) return;

  renderPersonnelStatus(statusPanel);

  // Use skillCategories as the source of truth for all possible skills
  const allWorkItems = [...new Set(skillCategories.flatMap(cat => cat.items))];
  const totalWorkCount = allWorkItems.length;

  // Filter employees' skills based on timeRange
  const filteredEmployees = employees.map(emp => ({
    ...emp,
    skills: emp.skills.filter(s => isSkillInTimeRange(s, timeRange))
  }));

  renderDepartmentsPanel(departmentsPanel, filteredEmployees);

  categoriesPanel.innerHTML = `
    <div class="skill-grid">
      ${skillCategories
        .map(
          category => `
            <article class="skill-card" data-skill="${category.name}">
              <h4>${category.name}</h4>
              <ul>
                ${category.items.map(item => `<li data-skill="${item}">${item}${automatedSkills.includes(item) ? autoIconHtml : ''}</li>`).join('')}
              </ul>
            </article>
          `
        )
        .join('')}
    </div>
  `;
  employeesPanel.innerHTML = `
    <div class="employee-legend" style="margin-bottom: 24px; padding: 12px 16px; background: #fff; border-radius: 12px; border: 1px solid #e2e8f0; font-size: 0.9rem; color: #475569; box-shadow: 0 2px 4px rgba(0,0,0,0.05); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px;">
      <div style="display: flex; align-items: center; gap: 24px; flex-wrap: wrap; flex: 1; min-width: 0;">
        <h5 style="margin: 0; color: #1e293b; white-space: nowrap; flex: none;">指標說明</h5>
        <span title="代表嚴重的作業風險通報單" style="white-space: nowrap;"><span class="dot dot-red"></span> 作業風險通報</span>
        <span title="代表輕微或內部的作業疏失" style="white-space: nowrap;"><span class="dot dot-yellow"></span> 作業疏失</span>
        <span title="代表員工的貢獻度與優化建議" style="white-space: nowrap;"><span class="dot dot-green"></span> 貢獻度/優化</span>
        <span title="過去 3 至 5 年績效分數平均" style="white-space: nowrap;"><span style="margin-right: 4px;">📊</span> MBO 平均</span>
      </div>
      <button id="toggleAllDetails" class="btn btn--sm btn--ghost" style="padding: 4px 12px; font-size: 0.85rem; border: 1px solid #e2e8f0; background: #f8fafc; color: #475569; min-width: 96px;">全部展開</button>
    </div>
    <div class="employee-list">
      ${filteredEmployees
        .map(employee => {
          const mboAvg = (employee.mboScores.reduce((a, b) => a + b, 0) / employee.mboScores.length).toFixed(1);
          
          // Calculate completion ratio
          const employeeSkillNames = employee.skills.map(s => s.name);
          const knownItemsCount = allWorkItems.filter(item => employeeSkillNames.includes(item)).length;
          const completionRatio = totalWorkCount > 0 ? Math.round((knownItemsCount / totalWorkCount) * 100) : 0;

          // Calculate totals from individual skills
          const totalRed = employee.skills.reduce((sum, s) => sum + (s.red || 0), 0);
          const totalYellow = employee.skills.reduce((sum, s) => sum + (s.yellow || 0), 0);
          const totalGreen = employee.skills.reduce((sum, s) => sum + (s.green || 0), 0);

          return `
          <article class="employee-card">
            <div class="employee-card__head" style="display: flex; justify-content: space-between; align-items: center;">
              <div>
                <h4>${employee.name} <small class="employee-seniority">${employee.years}年</small></h4>
                <p class="employee-dept" style="margin: 0;">${employee.department}</p>
              </div>
              
              <div class="completion-ratio-box" style="text-align: center; cursor: pointer; background: #f0f9ff; border: 1px solid #bae6fd; padding: 4px 12px; border-radius: 8px; transition: all 0.2s;" onclick="openCompletionDetailModal('${employee.name}')" title="點擊查看職能完成比例詳情">
                <div style="font-size: 0.7rem; color: #0369a1; font-weight: 600; margin-bottom: 2px;">職能完成比例</div>
                <div style="font-size: 0.9rem; color: #0284c7; font-weight: bold;">${knownItemsCount}/${totalWorkCount} (${completionRatio}%)</div>
              </div>

              <button class="btn-small" style="background: #f1f5f9; color: #475569; border: 1px solid #e2e8f0; padding: 4px 8px; border-radius: 4px; cursor: pointer;" onclick="openWorkEditModal('${employee.name}')" title="編輯/移轉工作">⚙️ 編輯工作</button>
            </div>
            
            <div class="employee-indicators clickable-indicators" style="cursor: pointer;" onclick="openEmployeeYearlyDetailModal('${employee.name}')" title="點擊查看歷年明細">
              <div class="indicator-item" title="總作業風險通報">
                <span class="dot dot-red"></span> <strong>${totalRed}</strong>
              </div>
              <div class="indicator-item" title="總作業疏失">
                <span class="dot dot-yellow"></span> <strong>${totalYellow}</strong>
              </div>
              <div class="indicator-item" title="總貢獻度/優化">
                <span class="dot dot-green"></span> <strong>${totalGreen}</strong>
              </div>
              <div class="indicator-item mbo-mini" title="過去 3 至 5 年績效分數平均">
                <span class="label">📊 MBO:</span>
                <span class="mbo-value">${mboAvg}</span>
              </div>
            </div>

            <div class="employee-certs">
              <span class="label">📜 專業證照:</span>
              <div class="cert-tags">
                ${employee.certifications.map(cert => `<span class="cert-tag">${cert}</span>`).join('')}
              </div>
            </div>

            <div class="skills-categories-container">
              ${(() => {
                const grouped = skillCategories.map(cat => {
                  const catSkills = employee.skills.filter(s => cat.items.includes(s.name));
                  const catRed = catSkills.reduce((sum, s) => sum + (s.red || 0), 0);
                  const catYellow = catSkills.reduce((sum, s) => sum + (s.yellow || 0), 0);
                  const catGreen = catSkills.reduce((sum, s) => sum + (s.green || 0), 0);
                  return { name: cat.name, skills: catSkills, red: catRed, yellow: catYellow, green: catGreen };
                }).filter(cat => cat.skills.length > 0);

                // Handle skills not in any category
                const categorizedSkillNames = skillCategories.flatMap(cat => cat.items);
                const otherSkills = employee.skills.filter(s => !categorizedSkillNames.includes(s.name));
                if (otherSkills.length > 0) {
                  const otherRed = otherSkills.reduce((sum, s) => sum + (s.red || 0), 0);
                  const otherYellow = otherSkills.reduce((sum, s) => sum + (s.yellow || 0), 0);
                  const otherGreen = otherSkills.reduce((sum, s) => sum + (s.green || 0), 0);
                  grouped.push({ name: '其他職能', skills: otherSkills, red: otherRed, yellow: otherYellow, green: otherGreen });
                }

                return grouped.map(cat => {
                  let catLightsHtml = '';
                  if (cat.red > 0) catLightsHtml += `<span class="mini-light red" title="作業風險通報">${cat.red}</span>`;
                  if (cat.yellow > 0) catLightsHtml += `<span class="mini-light yellow" title="作業疏失">${cat.yellow}</span>`;
                  if (cat.green > 0) catLightsHtml += `<span class="mini-light green" title="貢獻度/優化">${cat.green}</span>`;

                  return `
                    <details class="skill-category-details" style="margin-bottom: 8px; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
                      <summary style="padding: 8px 12px; background: #f8fafc; cursor: pointer; display: flex; align-items: center; justify-content: space-between; list-style: none;">
                        <div style="display: flex; align-items: center; gap: 8px;">
                          <span style="font-weight: 600; color: #334155; font-size: 0.9rem;">${cat.name}</span>
                          <div class="category-lights" style="display: flex; gap: 4px;">
                            ${catLightsHtml}
                          </div>
                        </div>
                        <span class="details-arrow" style="font-size: 0.8rem; color: #94a3b8;">▼</span>
                      </summary>
                      <div class="skills-tags" style="padding: 10px; background: #fff; display: flex; flex-wrap: wrap; gap: 8px;">
                        ${cat.skills.map(skillObj => {
                          const skillName = skillObj.name;
                          let lightsHtml = '';
                          if (skillObj.red > 0) lightsHtml += `<span class="mini-light red clickable" title="作業風險通報" onclick="openDetailModal('${skillName}', 'red')">${skillObj.red}</span>`;
                          if (skillObj.yellow > 0) lightsHtml += `<span class="mini-light yellow clickable" title="作業疏失" onclick="openDetailModal('${skillName}', 'yellow')">${skillObj.yellow}</span>`;
                          if (skillObj.green > 0) lightsHtml += `<span class="mini-light green clickable" title="貢獻度/優化" onclick="openDetailModal('${skillName}', 'green')">${skillObj.green}</span>`;
                          
                          const periodsHtml = skillObj.periods ? `<div class="skill-periods" style="font-size: 0.7rem; color: #94a3b8; margin-top: 4px; line-height: 1.2; border-top: 1px dashed #e2e8f0; padding-top: 4px;">${skillObj.periods.map(p => `${p.start} ~ ${p.end || '至今'}`).join('<br>')}</div>` : '';

                          return `
                            <span class="skill-tag" style="margin: 0; padding: 6px 10px; font-size: 0.85rem; display: flex; flex-direction: column; align-items: flex-start; gap: 2px;">
                              <div style="display: flex; align-items: center; justify-content: space-between; width: 100%; gap: 8px;">
                                <span class="skill-name" style="font-weight: 500;">${skillName}${automatedSkills.includes(skillName) ? autoIconHtml : ''}</span>
                                <span class="skill-lights">${lightsHtml}</span>
                              </div>
                              ${periodsHtml}
                            </span>`;
                        }).join('')}
                      </div>
                    </details>
                  `;
                }).join('');
              })()}
            </div>
          </article>
        `
        })
        .join('')}
    </div>
  `;
// 在 initSkillPanels 函數內部的 overviewPanel.innerHTML 區塊中修改

// 在 app.js 的 initSkillPanels 函數中替換 overviewPanel 的渲染邏輯

overviewPanel.innerHTML = `
    <div class="employee-legend" style="margin-bottom: 24px; padding: 12px 16px; background: #fff; border-radius: 12px; border: 1px solid #e2e8f0; font-size: 0.9rem; color: #475569; box-shadow: 0 2px 4px rgba(0,0,0,0.05); display: flex; align-items: center; gap: 24px; flex-wrap: wrap;">
      <h5 style="margin: 0; color: #1e293b; white-space: nowrap;">角色識別說明：</h5>
      <span style="white-space: nowrap; display: flex; align-items: center; gap: 4px;">
        <span style="background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%); border: 1px solid #bae6fd; padding: 1px 6px; border-radius: 4px; font-weight: 600; color: #0369a1; font-size: 0.8rem;">👤 主要經辦</span>
      </span>
      <span style="white-space: nowrap; display: flex; align-items: center; gap: 4px;">
        <span style="background: #dcfce7; border: 1px solid #86efac; padding: 1px 6px; border-radius: 4px; font-weight: 600; color: #166534; font-size: 0.8rem;">第一代理</span>
      </span>
      <span style="white-space: nowrap; display: flex; align-items: center; gap: 4px;">
        <span style="background: #fef3c7; border: 1px solid #fde047; padding: 1px 6px; border-radius: 4px; font-weight: 600; color: #854d0e; font-size: 0.8rem;">第二代理</span>
      </span>
      <span style="white-space: nowrap; color: #94a3b8; font-size: 0.8rem;">(其餘為具備此職能之人員)</span>
    </div>

    ${skillMatrix
      .map(
        block => `
          <h4>${block.category}</h4>
          <table class="skills-table">
            <thead>
              <tr>
                <th>職能項目</th>
                <th>具備人數</th>
                <th>員工</th> <th style="text-align: center;">作業風險通報</th>
                <th style="text-align: center;">作業疏失</th>
                <th style="text-align: center;">貢獻度/優化</th>
              </tr>
            </thead>
            <tbody>
              ${block.rows
                .map(
                  row => {
                    // 取得 jobData 中的人員配置資訊
                    const taskInfo = jobData.flatMap(j => j.tasks).find(t => t.name === row.work);
                    const owner = taskInfo?.owner;
                    const dep1 = taskInfo?.deputy1 || taskInfo?.deputy;
                    const dep2 = taskInfo?.deputy2;

                    let rTotal = 0, yTotal = 0, gTotal = 0;
                    let holders = [];
                    filteredEmployees.forEach(emp => {
                      const s = emp.skills.find(sk => sk.name === row.work);
                      if (s) {
                        rTotal += (s.red || 0);
                        yTotal += (s.yellow || 0);
                        gTotal += (s.green || 0);
                        holders.push(emp.name);
                      }
                    });
                    
                    if (holders.length === 0 && timeRange !== 'all') return '';

                    // 處理人員清單的顏色顯示
                    const holdersHtml = holders.map(h => {
                      let style = 'padding: 2px 8px; border-radius: 4px; display: inline-block; margin: 2px 0; font-size: 0.9rem;';
                      
                      if (h === owner) {
                        return `<span style="${style} background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%); border: 1px solid #bae6fd; font-weight: 600; color: #0369a1;" title="主要經辦人">👤 ${h}</span>`;
                      } else if (h === dep1) {
                        return `<span style="${style} background: #dcfce7; border: 1px solid #86efac; font-weight: 600; color: #166534;" title="第一代理人">${h}</span>`;
                      } else if (h === dep2) {
                        return `<span style="${style} background: #fef3c7; border: 1px solid #fde047; font-weight: 600; color: #854d0e;" title="第二代理人">${h}</span>`;
                      }
                      return `<span style="margin: 0 4px; color: #64748b;">${h}</span>`;
                    }).join('');

                    return `
                    <tr>
                      <td>${row.work}${automatedSkills.includes(row.work) ? autoIconHtml : ''}</td>
                      <td>${holders.length}</td>
                      <td>${holdersHtml}</td>
                      <td style="text-align: center;"><span class="risk-badge risk-high small clickable" onclick="openDetailModal('${row.work}', 'red')">${rTotal}</span></td>
                      <td style="text-align: center;"><span class="risk-badge risk-medium small clickable" onclick="openDetailModal('${row.work}', 'yellow')">${yTotal}</span></td>
                      <td style="text-align: center;"><span class="risk-badge risk-low small clickable" onclick="openDetailModal('${row.work}', 'green')">${gTotal}</span></td>
                    </tr>
                  `;
                  }
                )
                .join('')}
            </tbody>
          </table>
        `
      )
      .join('')}
  `;
  
  // Time range filter event
  if (dom.skillTimeRange && !dom.skillTimeRange.dataset.listenerAdded) {
    dom.skillTimeRange.addEventListener('change', (e) => {
      initSkillPanels(e.target.value);
    });
    dom.skillTimeRange.dataset.listenerAdded = 'true';
  }

  if (!dom.skillTabs.dataset.listenerAdded) {
    dom.skillTabs.addEventListener('click', event => {
      const button = event.target.closest('button[data-target]');
      if (!button) return;
      dom.skillTabs.querySelectorAll('button').forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      dom.skillPanels.forEach(panel => panel.classList.remove('active'));
      const target = document.querySelector(`.skill-panel[data-panel="${button.dataset.target}"]`);
      target?.classList.add('active');
    });
    dom.skillTabs.dataset.listenerAdded = 'true';
  }
  
  // Ensure the correct panel is active if not already set
  if (!Array.from(dom.skillPanels).some(p => p.classList.contains('active'))) {
    document.querySelector('.skill-panel[data-panel="categories"]')?.classList.add('active');
  }

  // Toggle all details in employees panel
  document.getElementById('toggleAllDetails')?.addEventListener('click', (e) => {
    const details = employeesPanel.querySelectorAll('.skill-category-details');
    const isAnyClosed = Array.from(details).some(d => !d.open);
    details.forEach(d => d.open = isAnyClosed);
    e.target.textContent = isAnyClosed ? '全部收合' : '全部展開';
  });
}

function calculateKeyTalentIndex(employee) {
  // 关键人才指数计算逻辑 (10分制)
  const kt = employee.keyTalent || {};
  
  // 1. 绩效产出 (KPI超额达成率) - 满分3分
  const kpiScore = kt.kpiAchievementRate ? Math.max(0, Math.min(3, (kt.kpiAchievementRate - 100) * 0.03)) : 0;
  
  // 2. 技能广度 (非目前负责的技能数量) - 满分2.5分
  const extraSkills = Math.max(0, employee.skills.length - 3);
  const skillBreadthScore = Math.min(2.5, extraSkills * 0.3);
  
  // 3. 技能深度 (关键证照数量) - 满分2分
  const certScore = Math.min(2, kt.keyCertCount * 1);
  
  // 4. 改善贡献 (ROI) - 满分1.5分
  const roiScore = kt.improvementROI ? Math.min(1.5, (kt.improvementROI / 20000) * 0.3) : 0;
  
  // 5. 传承影响 (导师时数) - 满分1分
  const mentoringScore = kt.mentoringHours ? Math.min(1, (kt.mentoringHours / 40)) : 0;
  
  const totalScore = kpiScore + skillBreadthScore + certScore + roiScore + mentoringScore;
  
  return {
    total: Math.round(totalScore * 10) / 10,
    kpiScore: Math.round(kpiScore * 10) / 10,
    skillBreadthScore: Math.round(skillBreadthScore * 10) / 10,
    certScore: Math.round(certScore * 10) / 10,
    roiScore: Math.round(roiScore * 10) / 10,
    mentoringScore: Math.round(mentoringScore * 10) / 10
  };
}

function getGrade(score) {
  if (score >= 9) return '關鍵人才';
  if (score >= 4) return '中庸';
  return '不適用';
}

function getGradeClass(score) {
  if (score >= 9) return 'key';
  if (score >= 4) return 'average';
  return 'na';
}

function renderKeyTalentPanel(panel, employees) {
  if (!panel) return;

  // Calculate Key Talent Index for all employees
  const talentData = employees.map(emp => {
    const index = calculateKeyTalentIndex(emp);
    return { ...emp, keyTalentIndex: index };
  }).sort((a, b) => b.keyTalentIndex.total - a.keyTalentIndex.total);

  panel.innerHTML = `
    <div style="margin-bottom: 24px;">
      <h3 style="margin-bottom: 16px; color: #1e293b; display: flex; align-items: center; gap: 8px;">
        <span style="font-size: 1.5rem;">🌟</span>
        關鍵人才指數評估 (10分制)
      </h3>
      
      <div style="background: #f8fafc; padding: 16px; border-radius: 12px; border: 1px solid #e2e8f0; margin-bottom: 20px;">
        <h5 style="margin: 0 0 12px 0; color: #475569; font-size: 0.9rem;">📊 評估維度說明</h5>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; font-size: 0.85rem;">
          <div style="background: #fff; padding: 10px; border-radius: 8px; border: 1px solid #e2e8f0;">
            <div style="font-weight: 600; color: #3b82f6; margin-bottom: 4px;">📈 績效產出 (3分)</div>
            <div style="color: #64748b;">KPI超額達成率</div>
          </div>
          <div style="background: #fff; padding: 10px; border-radius: 8px; border: 1px solid #e2e8f0;">
            <div style="font-weight: 600; color: #8b5cf6; margin-bottom: 4px;">🎯 技能廣度 (2.5分)</div>
            <div style="color: #64748b;">跨領域技能掌握數</div>
          </div>
          <div style="background: #fff; padding: 10px; border-radius: 8px; border: 1px solid #e2e8f0;">
            <div style="font-weight: 600; color: #ec4899; margin-bottom: 4px;">🏆 技能深度 (2分)</div>
            <div style="color: #64748b;">關鍵專業證照數量</div>
          </div>
          <div style="background: #fff; padding: 10px; border-radius: 8px; border: 1px solid #e2e8f0;">
            <div style="font-weight: 600; color: #10b981; margin-bottom: 4px;">💡 改善貢獻 (1.5分)</div>
            <div style="color: #64748b;">流程改善效益(ROI)</div>
          </div>
          <div style="background: #fff; padding: 10px; border-radius: 8px; border: 1px solid #e2e8f0;">
            <div style="font-weight: 600; color: #f59e0b; margin-bottom: 4px;">👥 傳承影響 (1分)</div>
            <div style="color: #64748b;">指導分享累計時數</div>
          </div>
        </div>
        <div style="margin-top: 12px; padding-top: 12px; border-top: 1px solid #e2e8f0; font-size: 0.8rem; color: #64748b;">
          💡 評級標準：關鍵人才 (9-10分) / 中庸 (4-8分) / 不適用 (≤3分)
        </div>
      </div>
    </div>

    <table class="skills-table">
      <thead>
        <tr>
          <th style="width: 60px;">排名</th>
          <th>姓名</th>
          <th>部門</th>
          <th style="width: 100px;">評級</th>
          <th style="width: 90px;">總分</th>
          <th style="text-align: center;">績效產出<br/>(3)</th>
          <th style="text-align: center;">技能廣度<br/>(2.5)</th>
          <th style="text-align: center;">技能深度<br/>(2)</th>
          <th style="text-align: center;">改善貢獻<br/>(1.5)</th>
          <th style="text-align: center;">傳承影響<br/>(1)</th>
          <th style="width: 100px;">操作</th>
        </tr>
      </thead>
      <tbody>
        ${talentData.map((emp, idx) => {
          const gradeLabel = getGrade(emp.keyTalentIndex.total);
          const gradeClass = getGradeClass(emp.keyTalentIndex.total);
          const kt = emp.keyTalent || {};
          
          return `
            <tr style="${emp.keyTalentIndex.total >= 9 ? 'background: #f0fdf4;' : ''}">
              <td style="text-align: center; font-weight: bold; color: ${idx === 0 ? '#dc2626' : idx === 1 ? '#ea580c' : idx === 2 ? '#ca8a04' : '#64748b'};">
                ${idx < 3 ? '🏆 ' : ''}${idx + 1}
              </td>
              <td><strong>${emp.name}</strong></td>
              <td>${emp.department}</td>
              <td style="text-align: center;">
                <span class="grade-badge grade-${gradeClass}">${gradeLabel}</span>
              </td>
              <td style="text-align: center; font-size: 1.1rem; font-weight: bold; color: ${emp.keyTalentIndex.total >= 9 ? '#10b981' : emp.keyTalentIndex.total >= 4 ? '#3b82f6' : '#ef4444'};">
                ${emp.keyTalentIndex.total}/10
              </td>
              <td style="text-align: center;" title="KPI達成率: ${kt.kpiAchievementRate || 0}%">
                ${emp.keyTalentIndex.kpiScore}
              </td>
              <td style="text-align: center;" title="技能數量: ${emp.skills.length}">
                ${emp.keyTalentIndex.skillBreadthScore}
              </td>
              <td style="text-align: center;" title="證照數量: ${kt.keyCertCount || 0}">
                ${emp.keyTalentIndex.certScore}
              </td>
              <td style="text-align: center;" title="改善效益: ${(kt.improvementROI || 0).toLocaleString()}元">
                ${emp.keyTalentIndex.roiScore}
              </td>
              <td style="text-align: center;" title="指導時數: ${kt.mentoringHours || 0}小時">
                ${emp.keyTalentIndex.mentoringScore}
              </td>
              <td style="text-align: center;">
                <button class="btn-small" onclick="openKeyTalentDetailModal('${emp.name}')" style="padding: 4px 8px; font-size: 0.8rem;">詳情</button>
              </td>
            </tr>
          `;
        }).join('')}
      </tbody>
    </table>
  `;
}

function openKeyTalentDetailModal(employeeName) {
  const employee = employees.find(e => e.name === employeeName);
  if (!employee || !dom.detailModal || !dom.detailModalBody) return;

  const kt = employee.keyTalent || {};
  const index = calculateKeyTalentIndex(employee);
  
  const html = `
    <div style="max-width: 800px; margin: 0 auto;">
      <div style="background: #f0f9ff; padding: 20px; border-radius: 12px; border: 1px solid #bae6fd; margin-bottom: 20px;">
        <h4 style="margin: 0 0 16px 0; color: #0369a1; font-size: 1.2rem;">綜合評估</h4>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
          <div>
            <div style="font-size: 0.85rem; color: #64748b; margin-bottom: 4px;">總分</div>
            <div style="font-size: 2rem; font-weight: bold; color: #0284c7;">${index.total}</div>
          </div>
          <div>
            <div style="font-size: 0.85rem; color: #64748b; margin-bottom: 4px;">部門</div>
            <div style="font-size: 1.2rem; font-weight: 600; color: #1e293b;">${employee.department}</div>
          </div>
        </div>
      </div>

      <h5 style="margin: 20px 0 12px 0; color: #475569;">各維度評分明細</h5>
      <div style="display: flex; flex-direction: column; gap: 12px;">
        <div style="background: #fff; padding: 16px; border-radius: 8px; border: 1px solid #e2e8f0;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
            <span style="font-weight: 600; color: #3b82f6;">📈 績效產出</span>
            <span style="font-weight: bold; color: #3b82f6; font-size: 1.1rem;">${index.kpiScore} / 30</span>
          </div>
          <div style="font-size: 0.85rem; color: #64748b;">KPI達成率: ${kt.kpiAchievementRate || 0}%</div>
          <div style="background: #e0f2fe; height: 8px; border-radius: 4px; margin-top: 8px; overflow: hidden;">
            <div style="background: #3b82f6; height: 100%; width: ${(index.kpiScore / 30 * 100)}%; transition: width 0.3s;"></div>
          </div>
        </div>

        <div style="background: #fff; padding: 16px; border-radius: 8px; border: 1px solid #e2e8f0;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
            <span style="font-weight: 600; color: #8b5cf6;">🎯 技能廣度</span>
            <span style="font-weight: bold; color: #8b5cf6; font-size: 1.1rem;">${index.skillBreadthScore} / 25</span>
          </div>
          <div style="font-size: 0.85rem; color: #64748b;">掌握技能數量: ${employee.skills.length} 項</div>
          <div style="background: #f3e8ff; height: 8px; border-radius: 4px; margin-top: 8px; overflow: hidden;">
            <div style="background: #8b5cf6; height: 100%; width: ${(index.skillBreadthScore / 25 * 100)}%; transition: width 0.3s;"></div>
          </div>
        </div>

        <div style="background: #fff; padding: 16px; border-radius: 8px; border: 1px solid #e2e8f0;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
            <span style="font-weight: 600; color: #ec4899;">🏆 技能深度</span>
            <span style="font-weight: bold; color: #ec4899; font-size: 1.1rem;">${index.certScore} / 20</span>
          </div>
          <div style="font-size: 0.85rem; color: #64748b;">關鍵證照數量: ${kt.keyCertCount || 0} 張</div>
          <div style="font-size: 0.8rem; color: #94a3b8; margin-top: 4px;">證照: ${employee.certifications.join(', ') || '無'}</div>
          <div style="background: #fce7f3; height: 8px; border-radius: 4px; margin-top: 8px; overflow: hidden;">
            <div style="background: #ec4899; height: 100%; width: ${(index.certScore / 20 * 100)}%; transition: width 0.3s;"></div>
          </div>
        </div>

        <div style="background: #fff; padding: 16px; border-radius: 8px; border: 1px solid #e2e8f0;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
            <span style="font-weight: 600; color: #10b981;">💡 改善貢獻</span>
            <span style="font-weight: bold; color: #10b981; font-size: 1.1rem;">${index.roiScore} / 15</span>
          </div>
          <div style="font-size: 0.85rem; color: #64748b;">累計效益: ${(kt.improvementROI || 0).toLocaleString()} 元</div>
          <div style="background: #d1fae5; height: 8px; border-radius: 4px; margin-top: 8px; overflow: hidden;">
            <div style="background: #10b981; height: 100%; width: ${(index.roiScore / 15 * 100)}%; transition: width 0.3s;"></div>
          </div>
        </div>

        <div style="background: #fff; padding: 16px; border-radius: 8px; border: 1px solid #e2e8f0;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
            <span style="font-weight: 600; color: #f59e0b;">👥 傳承影響</span>
            <span style="font-weight: bold; color: #f59e0b; font-size: 1.1rem;">${index.mentoringScore} / 10</span>
          </div>
          <div style="font-size: 0.85rem; color: #64748b;">指導時數: ${kt.mentoringHours || 0} 小時</div>
          <div style="background: #fef3c7; height: 8px; border-radius: 4px; margin-top: 8px; overflow: hidden;">
            <div style="background: #f59e0b; height: 100%; width: ${(index.mentoringScore / 10 * 100)}%; transition: width 0.3s;"></div>
          </div>
        </div>
      </div>
    </div>
  `;

  dom.detailModalTitle.textContent = `${employeeName} - 關鍵人才指數詳情`;
  dom.detailModalBody.innerHTML = html;
  dom.detailModal.classList.add('show');
}

function renderPersonnelStatus(panel) {
  if (!panel) return;
  
  // Get all employees and their current status
  const statusMap = {};
  personnelStatusData.forEach(item => {
    statusMap[item.employee] = item;
  });

  const allStatusList = employees.map(emp => {
    const statusInfo = statusMap[emp.name];
    if (statusInfo) return statusInfo;
    return {
      employee: emp.name,
      type: 'normal',
      status: '正常',
      reason: '-',
      proxy: '-',
      receiver: '-',
      startDate: '-',
      endDate: '-',
      effectiveDate: '-'
    };
  });

  panel.innerHTML = `
    <div style="margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center;">
      <h4 style="margin: 0;">📋 人員現況列表</h4>
      <button class="btn btn--primary btn--sm" onclick="openStatusEditModal()">➕ 登錄請假/交接</button>
    </div>
    <table class="skills-table">
      <thead>
        <tr>
          <th>類型</th>
          <th>人員</th>
          <th>時間區間 / 生效日期</th>
          <th>詳細指派</th>
          <th>原因/備註</th>
          <th>狀態</th>
        </tr>
      </thead>
      <tbody>
        ${allStatusList.map(item => {
          let typeTag = '';
          if (item.type === 'leave') typeTag = '<span class="tag" style="background: #fef3c7; color: #92400e;">代理 (暫時)</span>';
          else if (item.type === 'handover') typeTag = '<span class="tag" style="background: #fee2e2; color: #991b1b;">交接 (永久)</span>';
          else typeTag = '<span class="tag" style="background: #dcfce7; color: #166534;">正常</span>';

          // 找出該人負責的工作項目（供詳細指派按鈕顯示數量用）
          const employeeTasks = [];
          jobData.forEach(cat => cat.tasks.forEach(t => {
            if (t.owner === item.employee) employeeTasks.push(t);
          }));

          const detailsHtml = (item.type === 'normal') ? '-' :
            ((item.assignments && item.assignments.length > 0) ?
              `<button class="btn-small" onclick="viewAssignmentDetails('${item.employee}')">查看 ${item.assignments.length} 項指派</button>` :
              (employeeTasks.length > 0 ?
                `<button class="btn-small" onclick="viewAssignmentDetails('${item.employee}')">查看 ${employeeTasks.length} 項指派</button>` :
                '-'));

          return `
            <tr>
              <td>${typeTag}</td>
              <td><strong style="color: #3b82f6; cursor: pointer; text-decoration: underline;" onclick="viewPersonnelWorkDetails('${item.employee}')">${item.employee}</strong></td>
              <td>${item.type === 'leave' ? `${item.startDate} ~ ${item.endDate}` : (item.effectiveDate || '-')}</td>
              <td>${detailsHtml}</td>
              <td>${item.reason || '-'}</td>
              <td><span style="color: ${item.status === '已核准' || item.status === '正常' ? '#16a34a' : '#ca8a04'}">${item.status}</span></td>
            </tr>
          `;
        }).join('')}
      </tbody>
    </table>
  `;
}

function viewAssignmentDetails(employeeName) {
  const status = personnelStatusData.find(s => s.employee === employeeName);
  if (!status || !status.assignments) return;

  // 輔助函數：檢查人員狀態
  const checkAvailability = (name) => {
    const pStatus = personnelStatusData.find(s => s.employee === name);
    if (!pStatus) return { available: true, label: '' };
    if (pStatus.type === 'handover') return { available: false, label: '<span class="tag tag--danger" style="font-size:0.7rem; padding:2px 4px; background:#fee2e2; color:#991b1b;">離職中</span>' };
    if (pStatus.type === 'leave') return { available: false, label: '<span class="tag tag--warning" style="font-size:0.7rem; padding:2px 4px; background:#fef3c7; color:#92400e;">請假中</span>' };
    return { available: true, label: '' };
  };

  let html = `<table class="skills-table">
    <thead>
      <tr>
        <th>工作項目</th>
        <th>第1代理</th>
        <th>第2代理</th>
        <th>第3代理</th>
        <th>時間區間</th>
        <th>目前執行</th>
      </tr>
    </thead>
    <tbody>`;
    
  status.assignments.forEach(a => {
    const dateRange = a.endDate ? `${a.startDate} ~ ${a.endDate}` : a.startDate;
    
    // 從 jobData 找出該工作的代理人資訊
    let deputies = [
      { name: a.target || '-', level: '1st' },
      { name: '-', level: '2nd' },
      { name: '-', level: '3rd' }
    ];
    
    jobData.forEach(cat => cat.tasks.forEach(t => {
      if (t.name === a.taskName) {
        deputies[0].name = t.deputy1 || t.deputy || deputies[0].name;
        deputies[1].name = t.deputy2 || '-';
        deputies[2].name = t.deputy3 || '-';
      }
    }));

    // 判斷誰是目前真正的接手人 (第一個 Available 的人)
    let activeLevel = '';
    
    const deputyCells = deputies.map((d, idx) => {
      if (d.name === '-') return '<td>-</td>';
      const info = checkAvailability(d.name);
      let style = '';
      if (activeLevel === '' && info.available) {
        activeLevel = d.level;
        style = 'background: #dcfce7; font-weight: bold; border: 2px solid #16a34a;';
      }
      return `<td style="${style}">${d.name} ${info.label}</td>`;
    });

    html += `<tr>
      <td><strong>${a.taskName}</strong></td>
      ${deputyCells.join('')}
      <td>${dateRange}</td>
      <td><span class="tag" style="background: #1e293b; color: #fff;">${activeLevel ? activeLevel + ' 代理' : '需協調'}</span></td>
    </tr>`;
  });
  html += '</tbody></table>';

  dom.detailModalTitle.textContent = `${employeeName} - 詳細工作指派明細`;
  dom.detailModalBody.innerHTML = html;
  dom.detailModal.classList.add('show');
}

function viewPersonnelWorkDetails(employeeName) {
  const employee = employees.find(e => e.name === employeeName);
  
  // 1. Own Tasks (Based on employee's skills as requested)
  const ownTasks = [];
  if (employee && employee.skills) {
    employee.skills.forEach(s => {
      // Try to find category and time from jobData if exists
      let category = '其他';
      let time = '-';
      jobData.forEach(cat => {
        const task = cat.tasks.find(t => t.name === s.name);
        if (task) {
          category = cat.title;
          time = task.time || '-';
        }
      });
      ownTasks.push({ name: s.name, category, time });
    });
  }

  // 2. Deputy Tasks (where this person is the ACTIVE deputy or specifically assigned)
  const deputyTasks = [];
  
  const checkAvailability = (name) => {
    const pStatus = personnelStatusData.find(s => s.employee === name);
    if (!pStatus) return { available: true, label: '' };
    if (pStatus.type === 'handover') return { available: false, label: '離職中' };
    if (pStatus.type === 'leave') return { available: false, label: '請假中' };
    return { available: true, label: '' };
  };

  // A. Check Active Deputy Logic from jobData
  jobData.forEach(cat => cat.tasks.forEach(t => {
    const ownerStatus = checkAvailability(t.owner);
    if (!ownerStatus.available) {
      const deputies = [
        t.deputy1 || t.deputy,
        t.deputy2,
        t.deputy3
      ].filter(d => d && d !== '-');

      let activeDeputy = null;
      for (const dName of deputies) {
        const dStatus = checkAvailability(dName);
        if (dStatus.available) {
          activeDeputy = dName;
          break;
        }
      }

      if (activeDeputy === employeeName) {
        deputyTasks.push({ ...t, category: cat.title, originalOwner: t.owner, source: '系統代理' });
      }
    }
  }));

  // B. Check Manual Assignments from personnelStatusData
  personnelStatusData.forEach(status => {
    if (status.assignments) {
      status.assignments.forEach(a => {
        if (a.target === employeeName) {
          // Check if already added
          if (!deputyTasks.find(dt => dt.name === a.taskName && dt.originalOwner === status.employee)) {
            let taskInfo = null;
            jobData.forEach(cat => cat.tasks.forEach(t => {
              if (t.name === a.taskName) {
                taskInfo = { ...t, category: cat.title, originalOwner: status.employee, source: '手動指派' };
              }
            }));
            if (taskInfo) deputyTasks.push(taskInfo);
          }
        }
      });
    }
  });

  let html = `
    <div style="margin-bottom: 25px;">
      <h4 style="color: #1e293b; border-left: 4px solid #3b82f6; padding-left: 10px; margin-bottom: 12px; display: flex; align-items: center; gap: 8px;">
        <span style="font-size: 1.2rem;">👤</span> 本身負責工作
      </h4>
      ${ownTasks.length > 0 ? `
        <table class="skills-table">
          <thead>
            <tr>
              <th>工作項目</th>
              <th>分類</th>
              <th>預計時間</th>
            </tr>
          </thead>
          <tbody>
            ${ownTasks.map(t => `
              <tr>
                <td><strong>${t.name}</strong></td>
                <td>${t.category}</td>
                <td>${t.time || '-'}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      ` : '<p style="color: #64748b; padding: 10px 15px; background: #f8fafc; border-radius: 6px;">目前無負責工作。</p>'} 
    </div>

    <div>
      <h4 style="color: #1e293b; border-left: 4px solid #10b981; padding-left: 10px; margin-bottom: 12px; display: flex; align-items: center; gap: 8px;">
        <span style="font-size: 1.2rem;">🤝</span> 目前代理工作
      </h4>
      ${deputyTasks.length > 0 ? `
        <table class="skills-table">
          <thead>
            <tr>
              <th>工作項目</th>
              <th>原負責人</th>
              <th>分類</th>
              <th>預計時間</th>
              <th>來源</th>
            </tr>
          </thead>
          <tbody>
            ${deputyTasks.map(t => {
              const oStatus = checkAvailability(t.originalOwner);
              return `
                <tr>
                  <td><strong>${t.name}</strong></td>
                  <td>${t.originalOwner} <span class="tag" style="font-size: 0.7rem; padding: 2px 6px; background: ${oStatus.label === '離職中' ? '#fee2e2' : '#fef3c7'}; color: ${oStatus.label === '離職中' ? '#991b1b' : '#92400e'};">${oStatus.label}</span></td>
                  <td>${t.category}</td>
                  <td>${t.time || '-'}</td>
                  <td><span class="tag" style="background: #f1f5f9; color: #475569; font-size: 0.7rem;">${t.source || '代理'}</span></td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      ` : '<p style="color: #64748b; padding: 10px 15px; background: #f8fafc; border-radius: 6px;">目前無代理工作。</p>'} 
    </div>
  `;

  dom.detailModalTitle.textContent = `${employeeName} - 目前工作現況`;
  dom.detailModalBody.innerHTML = html;
  dom.detailModal.classList.add('show');
}

function openStatusEditModal() {
  if (!dom.statusEditModal) return;
  
  // Populate employee selects
  const employeeOptions = employees.map(e => `<option value="${e.name}">${e.name}</option>`).join('');
  dom.statusEmployee.innerHTML = '<option value="">請選擇人員...</option>' + employeeOptions;
  
  dom.statusEditModal.classList.add('show');
}

function setupStatusEvents() {
  if (!dom.statusType) return;
  
  let currentAssignments = [];

  // 監聽人員選擇，顯示其負責的工作項目
  dom.statusEmployee.addEventListener('change', () => {
    const employeeName = dom.statusEmployee.value;
    currentAssignments = []; // 切換人員時清空詳細指派
    
    if (!employeeName) {
      dom.statusTaskListContainer.style.display = 'none';
      return;
    }

    const employeeTasks = [];
    jobData.forEach(cat => {
      cat.tasks.forEach(t => {
        if (t.owner === employeeName) {
          employeeTasks.push({ name: t.name, category: cat.title });
        }
      });
    });

    if (employeeTasks.length > 0) {
      dom.statusTaskList.innerHTML = employeeTasks.map(t => `
        <div style="padding: 8px; border-bottom: 1px solid #f1f5f9; display: flex; align-items: center; gap: 10px;">
          <input type="checkbox" class="status-task-check" data-task-name="${t.name}">
          <div style="font-size: 0.9rem;">
            <strong>${t.name}</strong> <small style="color: #64748b;">(${t.category})</small>
          </div>
        </div>
      `).join('');
    } else {
      dom.statusTaskList.innerHTML = '<p style="padding: 10px; color: #64748b; font-size: 0.9rem;">此人員目前無負責工作。</p>';
    }
    dom.statusTaskListContainer.style.display = 'block';
  });

  dom.statusSelectAllBtn.addEventListener('click', () => {
    dom.statusTaskList.querySelectorAll('.status-task-check').forEach(cb => cb.checked = true);
  });

  dom.statusDeselectAllBtn.addEventListener('click', () => {
    dom.statusTaskList.querySelectorAll('.status-task-check').forEach(cb => cb.checked = false);
  });

  dom.statusType.addEventListener('change', () => {
    const isLeave = dom.statusType.value === 'leave';
    dom.leaveFields.style.display = isLeave ? 'block' : 'none';
    dom.handoverFields.style.display = isLeave ? 'none' : 'block';
    dom.detailedHandoverBtn.style.display = 'inline-block';
  });

  dom.detailedHandoverBtn.addEventListener('click', () => {
    const employeeName = dom.statusEmployee.value;
    if (!employeeName) {
      alert('請先選擇人員');
      return;
    }
    openHandoverDetailModal(employeeName);
  });

  function openHandoverDetailModal(employeeName) {
    dom.handoverEmployeeName.textContent = employeeName;
    currentAssignments = [];
    renderHandoverDetail();
    
    // Populate target select
    const employeeOptions = employees.map(e => `<option value="${e.name}">${e.name}</option>`).join('');
    dom.assignTarget.innerHTML = '<option value="">請選擇接手/代理人...</option>' + employeeOptions;
    
    // Populate source tasks
    const employeeTasks = [];
    jobData.forEach(cat => {
      cat.tasks.forEach(t => {
        if (t.owner === employeeName) {
          employeeTasks.push({ name: t.name, category: cat.title });
        }
      });
    });

    if (employeeTasks.length === 0) {
      dom.sourceTaskList.innerHTML = '<p style="color: #64748b; padding: 10px;">此人員目前無指派工作。</p>';
    } else {
      dom.sourceTaskList.innerHTML = employeeTasks.map(t => `
        <div style="padding: 10px; border-bottom: 1px solid #f1f5f9; display: flex; align-items: center; gap: 10px;">
          <input type="checkbox" class="task-check" data-task-name="${t.name}">
          <div>
            <div style="font-weight: 500;">${t.name}</div>
            <div style="font-size: 0.8rem; color: #64748b;">${t.category}</div>
          </div>
        </div>
      `).join('');
    }

    dom.handoverDetailModal.classList.add('show');
  }

  dom.confirmAssignBtn.addEventListener('click', () => {
    const target = dom.assignTarget.value;
    const startDate = dom.assignStartDate.value.replace(/-/g, '/');
    const endDate = dom.assignEndDate.value.replace(/-/g, '/');
    const selectedChecks = dom.sourceTaskList.querySelectorAll('.task-check:checked');

    if (!target || !startDate || selectedChecks.length === 0) {
      alert('請選擇接手人、開始日期並勾選工作項目');
      return;
    }

    selectedChecks.forEach(check => {
      const taskName = check.dataset.taskName;
      // Remove if already assigned
      currentAssignments = currentAssignments.filter(a => a.taskName !== taskName);
      currentAssignments.push({ taskName, target, startDate, endDate });
      check.checked = false;
      check.disabled = true;
      check.parentElement.style.opacity = '0.5';
    });

    renderHandoverDetail();
  });

  function renderHandoverDetail() {
    if (currentAssignments.length === 0) {
      dom.assignedList.innerHTML = '<p style="color: #94a3b8; text-align: center;">尚未設定指派</p>';
    } else {
      dom.assignedList.innerHTML = currentAssignments.map((a, index) => `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; padding-bottom: 8px; border-bottom: 1px dashed #e2e8f0;">
          <div>
            <strong>${a.taskName}</strong> → ${a.target}<br>
            <small style="color: #64748b;">(${a.startDate}${a.endDate ? ' ~ ' + a.endDate : ''})</small>
          </div>
          <button class="btn-small" style="color: #ef4444;" onclick="removeAssignment(${index})">移除</button>
        </div>
      `).join('');
    }
  }

  window.removeAssignment = (index) => {
    const removed = currentAssignments.splice(index, 1)[0];
    const check = dom.sourceTaskList.querySelector(`.task-check[data-task-name="${removed.taskName}"]`);
    if (check) {
      check.disabled = false;
      check.parentElement.style.opacity = '1';
    }
    renderHandoverDetail();
  };

  dom.saveHandoverDetailBtn.addEventListener('click', () => {
    if (currentAssignments.length === 0) {
      alert('請至少設定一項指派');
      return;
    }
    dom.handoverDetailModal.classList.remove('show');
    alert(`已暫存 ${currentAssignments.length} 項詳細指派，請點擊「儲存」完成登錄。`);
  });

  if (dom.statusEditForm) {
    dom.statusEditForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const type = dom.statusType.value;
      const employee = dom.statusEmployee.value;
      const reason = document.getElementById('statusReason').value;
      
      // 處理指派邏輯：優先使用詳細指派，若無則根據勾選項目套用全域設定
      let finalAssignments = currentAssignments.length > 0 ? [...currentAssignments] : null;
      
      if (!finalAssignments) {
        const selectedTasks = Array.from(dom.statusTaskList.querySelectorAll('.status-task-check:checked')).map(cb => cb.dataset.taskName);
        if (selectedTasks.length > 0) {
          const startDate = type === 'leave' ? document.getElementById('statusStartDate').value.replace(/-/g, '/') : document.getElementById('statusEffectiveDate').value.replace(/-/g, '/');
          const endDate = type === 'leave' ? document.getElementById('statusEndDate').value.replace(/-/g, '/') : '';
          
          if (startDate) {
            // 自動從 jobData 找出第1代理人作為預設 target
            finalAssignments = selectedTasks.map(taskName => {
              let target = '系統自動指派';
              jobData.forEach(cat => cat.tasks.forEach(t => {
                if (t.name === taskName) target = t.deputy1 || t.deputy || target;
              }));
              return { taskName, target, startDate, endDate };
            });
          }
        }
      }

      const newItem = {
        id: Date.now(),
        type,
        employee,
        reason,
        status: '待核准',
        assignments: finalAssignments
      };
      
      if (type === 'leave') {
        newItem.startDate = document.getElementById('statusStartDate').value.replace(/-/g, '/');
        newItem.endDate = document.getElementById('statusEndDate').value.replace(/-/g, '/');
      } else {
        newItem.effectiveDate = document.getElementById('statusEffectiveDate').value.replace(/-/g, '/');
      }
      
      personnelStatusData.unshift(newItem);
      const statusPanel = document.querySelector('.skill-panel[data-panel="status"]');
      renderPersonnelStatus(statusPanel);
      
      dom.statusEditForm.reset();
      dom.statusTaskListContainer.style.display = 'none';
      dom.detailedHandoverBtn.style.display = 'none';
      currentAssignments = [];
      dom.statusEditModal.classList.remove('show');
    });
  }
  
  if (dom.closeStatusEditModal) {
    dom.closeStatusEditModal.addEventListener('click', () => dom.statusEditModal.classList.remove('show'));
  }

  if (dom.closeHandoverDetailModal) {
    dom.closeHandoverDetailModal.addEventListener('click', () => dom.handoverDetailModal.classList.remove('show'));
  }
  
  window.addEventListener('click', (e) => {
    if (e.target === dom.statusEditModal) {
      dom.statusEditModal.classList.remove('show');
    }
    if (e.target === dom.handoverDetailModal) {
      dom.handoverDetailModal.classList.remove('show');
    }
  });
}

function renderKanban(searchTerm = '') {
  if (!dom.kanbanBoard) return;
  const columns = ['待處理', '進行中', '待審核', '已完成'];
  dom.kanbanBoard.innerHTML = '';
  const filtered = kanbanTasks.filter(task => {
    const keyword = searchTerm.toLowerCase();
    return (
      !keyword ||
      task.title.toLowerCase().includes(keyword) ||
      task.description.toLowerCase().includes(keyword) ||
      task.category.toLowerCase().includes(keyword)
    );
  });
  columns.forEach(status => {
    const column = document.createElement('div');
    column.className = 'kanban-column';
    column.innerHTML = `<div class="column-header">${status}</div>`;
    const container = document.createElement('div');
    filtered
      .filter(task => task.status === status)
      .forEach(task => container.appendChild(createTaskCard(task)));
    column.appendChild(container);
    dom.kanbanBoard.appendChild(column);
  });
}

function createTaskCard(task) {
  const card = document.createElement('article');
  card.className = 'task-card';
  card.dataset.taskId = task.id;
  card.innerHTML = `
    <div class="task-card__title">${task.title}</div>
    <div class="task-card__meta">${task.deadline} · ${task.category}</div>
    <p>${task.description}</p>
    <div class="task-card__actions">
      <button type="button" class="btn-small" data-action="details" data-task="${task.id}">詳情/筆記</button>
      <button type="button" class="btn-small" data-module-target="skills" data-focus-type="skill" data-focus-value="${task.relatedSkill}">關聯 ${task.relatedSkill}</button>
      <button type="button" class="btn-small" data-module-target="announcements" data-focus-type="announcement" data-focus-value="${task.relatedAnnouncementId}">相關公告</button>
    </div>
  `;
  return card;
}

function setupKanbanEvents() {
  if (!dom.kanbanBoard) return;
  dom.kanbanBoard.addEventListener('click', event => {
    const button = event.target.closest('button[data-action], button[data-module-target]');
    if (!button) return;
    if (button.dataset.moduleTarget) {
      handleModuleButton(button);
      return;
    }
    const action = button.dataset.action;
    if (action === 'details') {
      const task = kanbanTasks.find(t => t.id.toString() === button.dataset.task);
      openTaskModal(task);
    }
  });
}

function openTaskModal(task) {
  if (!task || !dom.taskModal || !dom.taskModalBody) return;
  dom.taskModalBody.innerHTML = `
    <p><strong>標題：</strong>${task.title}</p>
    <p><strong>截止：</strong>${task.deadline}</p>
    <p><strong>類別：</strong>${task.category}</p>
    <p>${task.description}</p>
    <p><strong>關聯職能：</strong>${task.relatedSkill}</p>
  `;
  dom.taskModal.classList.add('show');
}

function setupTaskModal() {
  if (!dom.taskModal) return;
  const closeButtons = dom.taskModal.querySelectorAll('[id^="modalClose"], #closeModal');
  closeButtons.forEach(btn => btn?.addEventListener('click', () => dom.taskModal.classList.remove('show')));
}

function setupNewTaskModal() {
  if (!dom.addTaskModal) return;
  const openAdd = document.getElementById('openAddTask');
  const closeAdd = document.getElementById('closeAddModal');
  const cancelAdd = document.getElementById('cancelNewTask');
  const saveNewTask = document.getElementById('saveNewTask');
  const toggle = show => dom.addTaskModal.classList.toggle('show', show);
  [openAdd, closeAdd, cancelAdd].forEach(btn => btn?.addEventListener('click', () => toggle(btn === openAdd)));
  saveNewTask?.addEventListener('click', () => {
    const title = document.getElementById('newTaskTitle').value.trim();
    const deadline = document.getElementById('newTaskDeadline').value.trim();
    const description = document.getElementById('newTaskDescription').value.trim();
    const category = document.getElementById('newTaskCategory').value;
    const status = document.getElementById('newTaskStatus').value;
    if (!title || !deadline || !description) return;
    const newTask = {
      id: Date.now(),
      title,
      deadline,
      description,
      category,
      status,
      relatedAnnouncementId: announcementData[0]?.id || 1,
      relatedSkill: '跨單位溝通'
    };
    kanbanTasks.unshift(newTask);
    renderKanban(currentTaskSearch);
    toggle(false);
  });
}

function setupTaskSearch() {
  if (!dom.taskSearch) return;
  dom.taskSearch.addEventListener('input', event => {
    currentTaskSearch = event.target.value.trim();
    renderKanban(currentTaskSearch);
  });
}

function renderAgencyBoard(filterTerm = '', category = 'all') {
  if (!dom.agencyBoard) return;
  const keyword = filterTerm.toLowerCase();
  
  // Flatten all tasks with their categories
  const allTasks = jobData.flatMap(job => 
    job.tasks.map(task => ({
      ...task,
      category: job.title
    }))
  );
  
  // Filter tasks
  const filteredTasks = allTasks.filter(task => {
    const matchesCategory = category === 'all' || task.category === category;
    const deputy = task.deputy || task.deputy1 || '';
    const matchesKeyword = !keyword || 
      task.name.toLowerCase().includes(keyword) ||
      task.owner.toLowerCase().includes(keyword) ||
      deputy.toLowerCase().includes(keyword);
    return matchesCategory && matchesKeyword;
  });
  
  dom.agencyBoard.innerHTML = filteredTasks
    .map((task, index) => `
      <div class="procedure-card" style="background: #fff; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; cursor: pointer; transition: all 0.2s;"
           data-task-index="${index}"
           data-action="show-sop"
           onmouseover="this.style.boxShadow='0 4px 12px rgba(0,0,0,0.1)'; this.style.borderColor='#3b82f6';"
           onmouseout="this.style.boxShadow=''; this.style.borderColor='#e2e8f0';">
        <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 12px;">
          <div style="flex: 1;">
            <h3 style="margin: 0 0 8px 0; color: #1e293b; font-size: 1rem;">${task.name}</h3>
            <span class="tag" style="background: #dbeafe; color: #1e40af; font-size: 0.75rem; padding: 2px 8px; border-radius: 4px;">${task.category}</span>
          </div>
          <div style="display: flex; gap: 4px; align-items: center; flex-wrap: wrap; justify-content: flex-end;">
            <span style="background: #f1f5f9; color: #475569; font-size: 0.7rem; padding: 2px 6px; border-radius: 4px;">經辦: ${task.owner}</span>
            <span style="background: #f1f5f9; color: #475569; font-size: 0.7rem; padding: 2px 6px; border-radius: 4px;">代理: ${task.deputy || task.deputy1 || '-'}</span>
          </div>
        </div>
        <p style="color: #64748b; font-size: 0.85rem; margin: 0 0 12px 0; line-height: 1.4;">${task.desc}</p>
        <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 8px; border-top: 1px solid #f1f5f9;">
          <div style="display: flex; gap: 12px; font-size: 0.75rem; color: #94a3b8; flex-wrap: wrap;">
            <span>👤 ${task.owner}</span>
            <span style="background: #dcfce7; color: #15803d; padding: 2px 6px; border-radius: 4px;">🕒 ${task.time || '時間未定'}</span>
          </div>
          <div style="display: flex; gap: 4px; align-items: center; flex-wrap: wrap;">
            <span style="background: #fef3c7; color: #92400e; font-size: 0.7rem; padding: 2px 6px; border-radius: 4px;">${task.sops ? task.sops.length : 0} 文件</span>
            ${task.steps && task.steps.length ? `<span style="background: #dbeafe; color: #1e40af; font-size: 0.7rem; padding: 2px 6px; border-radius: 4px;">${task.steps.length} 步驟</span>` : ''}
          </div>
        </div>
      </div>
    `)
    .join('');
  
  // Store filtered tasks for later reference
  window.currentFilteredTasks = filteredTasks;
}

let currentCategory = 'all';
let currentViewMode = 'card';

function setupAgencySearch() {
  if (!dom.agencySearch) return;
  dom.agencySearch.addEventListener('input', event => {
    if (currentViewMode === 'card') {
      renderAgencyBoard(event.target.value.trim(), currentCategory);
    } else {
      renderAgencyTimeline(event.target.value.trim(), currentCategory);
    }
  });
  
  // Setup category tabs
  const categoryTabs = document.querySelectorAll('.category-tab');
  categoryTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Update active state
      categoryTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      // Update current category and re-render
      currentCategory = tab.dataset.category;
      const searchTerm = dom.agencySearch.value.trim();
      if (currentViewMode === 'card') {
        renderAgencyBoard(searchTerm, currentCategory);
      } else {
        renderAgencyTimeline(searchTerm, currentCategory);
      }
    });
  });
  
  // Setup view mode toggle
  setupViewModeToggle();
}

function setupAgencyAddCard() {
  if (!dom.addAgencyModal) return;

  const openBtn = document.getElementById('openAddAgencyCard');
  const closeBtn = document.getElementById('closeAddAgencyModal');
  const cancelBtn = document.getElementById('cancelAddAgency');
  const saveBtn = document.getElementById('saveAgencyCard');
  const categorySelect = document.getElementById('agencyCategory');
  const nameInput = document.getElementById('agencyTaskName');
  const ownerInput = document.getElementById('agencyOwner');
  const deputyInput = document.getElementById('agencyDeputy');
  const timeInput = document.getElementById('agencyTime');
  const descInput = document.getElementById('agencyDesc');
  const sopList = document.getElementById('agencySopList');
  const addSopItemBtn = document.getElementById('addSopItem');

  const createSopItem = () => {
    const wrapper = document.createElement('div');
    wrapper.className = 'agency-sop-item';
    wrapper.style.cssText = 'display: grid; grid-template-columns: 140px 1fr 1fr auto; gap: 10px; align-items: center;';
    wrapper.innerHTML = `
      <select class="form-input agency-sop-type">
        <option value="SOP 文件">SOP 文件</option>
        <option value="依據法源 / 程序">依據法源 / 程序</option>
        <option value="其他類">其他類</option>
      </select>
      <input class="form-input agency-sop-title" type="text" placeholder="文件標題" />
      <input class="form-input agency-sop-path" type="text" placeholder="文件路徑" />
      <button type="button" class="btn btn--ghost btn--sm remove-sop-item">移除</button>
    `;
    return wrapper;
  };

  const resetForm = () => {
    nameInput.value = '';
    ownerInput.value = '';
    deputyInput.value = '';
    timeInput.value = '';
    descInput.value = '';
    if (sopList) {
      sopList.innerHTML = '';
      sopList.appendChild(createSopItem());
    }
  };

  const populateCategories = () => {
    if (!categorySelect) return;
    categorySelect.innerHTML = jobData
      .map(job => `<option value="${job.title}">${job.title}</option>`)
      .join('');
    const currentExists = jobData.some(job => job.title === currentCategory);
    if (currentExists) {
      categorySelect.value = currentCategory;
    }
  };

  const toggle = show => dom.addAgencyModal.classList.toggle('show', show);

  openBtn?.addEventListener('click', () => {
    populateCategories();
    resetForm();
    toggle(true);
  });
  [closeBtn, cancelBtn].forEach(btn => {
    btn?.addEventListener('click', () => toggle(false));
  });

  dom.addAgencyModal.addEventListener('click', e => {
    if (e.target === dom.addAgencyModal) {
      toggle(false);
    }
  });

  sopList?.addEventListener('click', e => {
    const removeBtn = e.target.closest('.remove-sop-item');
    if (!removeBtn) return;
    const item = removeBtn.closest('.agency-sop-item');
    if (item && sopList.children.length > 1) {
      item.remove();
    } else if (item) {
      item.querySelectorAll('input').forEach(input => {
        input.value = '';
      });
      const typeSelect = item.querySelector('.agency-sop-type');
      if (typeSelect) typeSelect.value = 'SOP 文件';
    }
  });

  addSopItemBtn?.addEventListener('click', () => {
    if (!sopList) return;
    sopList.appendChild(createSopItem());
  });

  saveBtn?.addEventListener('click', () => {
    const category = categorySelect?.value?.trim();
    const name = nameInput.value.trim();
    const owner = ownerInput.value.trim();
    const deputy = deputyInput.value.trim();
    const time = timeInput.value;
    const desc = descInput.value.trim();
    if (!category || !name || !owner || !desc) {
      alert('請填寫職能分類、作業名稱、經辦與摘要。');
      return;
    }

    const newTask = {
      name,
      owner,
      deputy1: deputy,
      desc,
      time,
      sops: []
    };

    if (sopList) {
      const items = Array.from(sopList.querySelectorAll('.agency-sop-item'));
      const docs = items.map(item => {
        const type = item.querySelector('.agency-sop-type')?.value?.trim();
        const title = item.querySelector('.agency-sop-title')?.value?.trim();
        const path = item.querySelector('.agency-sop-path')?.value?.trim();
        if (!title && !path) return null;
        return {
          type: type || '其他類',
          title: title || '未命名文件',
          path: path || ''
        };
      }).filter(Boolean);
      newTask.sops = docs;
    }

    const targetJob = jobData.find(job => job.title === category);
    if (!targetJob) {
      alert('找不到指定的職能分類。');
      return;
    }

    targetJob.tasks.unshift(newTask);

    const searchTerm = dom.agencySearch?.value?.trim() || '';
    if (currentViewMode === 'card') {
      renderAgencyBoard(searchTerm, currentCategory);
    } else {
      renderAgencyTimeline(searchTerm, currentCategory);
    }

    toggle(false);
  });
}

function setupViewModeToggle() {
  if (!dom.viewModeCard || !dom.viewModeTimeline) return;
  
  const switchView = (mode) => {
    currentViewMode = mode;
    
    // Update button states
    dom.viewModeCard.classList.toggle('active', mode === 'card');
    dom.viewModeTimeline.classList.toggle('active', mode === 'timeline');
    
    // Show/hide appropriate view
    if (mode === 'card') {
      dom.agencyBoard.style.display = 'grid';
      dom.agencyTimeline.style.display = 'none';
      renderAgencyBoard(dom.agencySearch.value.trim(), currentCategory);
    } else {
      dom.agencyBoard.style.display = 'none';
      dom.agencyTimeline.style.display = 'block';
      renderAgencyTimeline(dom.agencySearch.value.trim(), currentCategory);
    }
  };
  
  dom.viewModeCard.addEventListener('click', () => switchView('card'));
  dom.viewModeTimeline.addEventListener('click', () => switchView('timeline'));
}

function renderAgencyTimeline(filterTerm = '', category = 'all') {
  if (!dom.agencyTimeline) return;
  const keyword = filterTerm.toLowerCase();
  
  // Flatten all tasks with their categories
  const allTasks = jobData.flatMap(job => 
    job.tasks.map(task => ({
      ...task,
      category: job.title
    }))
  );
  
  // Filter tasks
  let filteredTasks = allTasks.filter(task => {
    const matchesCategory = category === 'all' || task.category === category;
    const deputy = task.deputy || task.deputy1 || '';
    const matchesKeyword = !keyword || 
      task.name.toLowerCase().includes(keyword) ||
      task.owner.toLowerCase().includes(keyword) ||
      deputy.toLowerCase().includes(keyword);
    return matchesCategory && matchesKeyword;
  });
  
  // Separate tasks with and without time
  const tasksWithTime = filteredTasks.filter(task => task.time);
  const tasksWithoutTime = filteredTasks.filter(task => !task.time);
  
  // Group tasks by time
  const tasksByTime = {};
  tasksWithTime.forEach(task => {
    if (!tasksByTime[task.time]) {
      tasksByTime[task.time] = [];
    }
    tasksByTime[task.time].push(task);
  });
  
  // Get sorted unique times
  const sortedTimes = Object.keys(tasksByTime).sort((a, b) => {
    const timeA = a.split(':').map(Number);
    const timeB = b.split(':').map(Number);
    return (timeA[0] * 60 + timeA[1]) - (timeB[0] * 60 + timeB[1]);
  });
  
  // Get current time
  const now = new Date();
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();
  const currentTimeInMinutes = currentHour * 60 + currentMinute;
  const currentTimeStr = `${String(currentHour).padStart(2, '0')}:${String(currentMinute).padStart(2, '0')}`;
  
  // Get hour range for hour markers
  let minHour = 24, maxHour = 0;
  sortedTimes.forEach(time => {
    const [hour] = time.split(':').map(Number);
    minHour = Math.min(minHour, hour);
    maxHour = Math.max(maxHour, hour);
  });
  
  // Build timeline HTML
  let timelineHTML = '<div class="timeline-container">';
  let currentTimeInserted = false;
  let lastProcessedHour = -1;
  
  sortedTimes.forEach((time, index) => {
    const [hour, minute] = time.split(':').map(Number);
    const timeInMinutes = hour * 60 + minute;
    const tasks = tasksByTime[time];
    
    // Add hour markers for整點
    if (hour !== lastProcessedHour && minute === 0) {
      timelineHTML += `
        <div class="timeline-hour-marker">
          <div class="hour-marker-line"></div>
          <span class="hour-marker-label">${String(hour).padStart(2, '0')}:00</span>
        </div>
      `;
    } else if (hour !== lastProcessedHour) {
      // Add hour marker even if first task is not at :00
      const hourTime = `${String(hour).padStart(2, '0')}:00`;
      const hourTimeInMinutes = hour * 60;
      
      // Check if we should insert current time marker before this hour
      if (!currentTimeInserted && hourTimeInMinutes > currentTimeInMinutes) {
        timelineHTML += `
          <div class="timeline-current-time" id="currentTimeMarker">
            <div class="timeline-time current-time-label">
              <span class="time-badge current">⏰ 目前時間</span>
              <span class="time-text">${currentTimeStr}</span>
            </div>
            <div class="timeline-content current-time-line">
              <div class="current-time-indicator"></div>
            </div>
          </div>
        `;
        currentTimeInserted = true;
      }
      
      timelineHTML += `
        <div class="timeline-hour-marker">
          <div class="hour-marker-line"></div>
          <span class="hour-marker-label">${hourTime}</span>
        </div>
      `;
    }
    lastProcessedHour = hour;
    
    // Insert current time marker if needed
    if (!currentTimeInserted && timeInMinutes > currentTimeInMinutes) {
      timelineHTML += `
        <div class="timeline-current-time" id="currentTimeMarker">
          <div class="timeline-time current-time-label">
            <span class="time-badge current">⏰ 目前時間</span>
            <span class="time-text">${currentTimeStr}</span>
          </div>
          <div class="timeline-content current-time-line">
            <div class="current-time-indicator"></div>
          </div>
        </div>
      `;
      currentTimeInserted = true;
    }
    
    // Render time slot with multiple tasks
    timelineHTML += `
      <div class="timeline-slot">
        <div class="timeline-time">
          <span class="time-badge">${time}</span>
        </div>
        <div class="timeline-content">
          <div class="timeline-tasks-grid">
    `;
    
    // Add all tasks for this time
    tasks.forEach((task, taskIndex) => {
      const globalIndex = allTasks.indexOf(task);
      timelineHTML += `
        <div class="timeline-task-card">
          <div class="timeline-task-header">
            <span class="task-badge">${task.category}</span>
            <h3>${task.name} <span title="查看SOP" data-task-index="${globalIndex}" data-action="show-sop" style="cursor: pointer;">${sopIconHtml}</span></h3>
          </div>
          <p class="task-desc">${task.desc}</p>
          <div class="task-person-row">
            <span class="label">經辦人</span>
            <span class="name">${task.owner}</span>
          </div>
          <div class="task-person-row">
            <span class="label">第一代理</span>
            <span class="name">${task.deputy || task.deputy1 || '-'}</span>
          </div>
        </div>
      `;
    });
    
    timelineHTML += `
          </div>
        </div>
      </div>
    `;
  });
  
  // If current time hasn't been inserted yet, add it at the end of timed tasks
  if (!currentTimeInserted && sortedTimes.length > 0) {
    timelineHTML += `
      <div class="timeline-current-time" id="currentTimeMarker">
        <div class="timeline-time current-time-label">
          <span class="time-badge current">⏰ 目前時間</span>
          <span class="time-text">${currentTimeStr}</span>
        </div>
        <div class="timeline-content current-time-line">
          <div class="current-time-indicator"></div>
        </div>
      </div>
    `;
  }
  
  // Add tasks without time at the bottom
  if (tasksWithoutTime.length > 0) {
    timelineHTML += '<div class="timeline-separator"><span>未指定時間的工作</span></div>';
    timelineHTML += '<div class="timeline-slot no-time-slot">';
    timelineHTML += '<div class="timeline-time"><span class="time-badge no-time-badge">--:--</span></div>';
    timelineHTML += '<div class="timeline-content"><div class="timeline-tasks-grid">';
    
    tasksWithoutTime.forEach(task => {
      const globalIndex = allTasks.indexOf(task);
      timelineHTML += `
        <div class="timeline-task-card">
          <div class="timeline-task-header">
            <span class="task-badge">${task.category}</span>
            <h3>${task.name} <span title="查看SOP" data-task-index="${globalIndex}" data-action="show-sop" style="cursor: pointer;">${sopIconHtml}</span></h3>
          </div>
          <p class="task-desc">${task.desc}</p>
          <div class="task-person-row">
            <span class="label">經辦人</span>
            <span class="name">${task.owner}</span>
          </div>
          <div class="task-person-row">
            <span class="label">第一代理</span>
            <span class="name">${task.deputy || task.deputy1 || '-'}</span>
          </div>
        </div>
      `;
    });
    
    timelineHTML += '</div></div></div>';
  }
  
  timelineHTML += '</div>';
  dom.agencyTimeline.innerHTML = timelineHTML;
  
  // Store all tasks for later reference
  window.currentAllTasks = allTasks;
  
  // Scroll to current time marker after rendering
  setTimeout(() => {
    const marker = document.getElementById('currentTimeMarker');
    if (marker) {
      marker.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, 100);
}

function setupGlobalScroll() {
  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-scroll]');
    if (!trigger) return;
    event.preventDefault();
    const target = trigger.dataset.scroll;
    if (moduleRoutes[target]) {
      goToModule(target);
    } else {
      scrollToSection(target);
    }
  });
}

function setupNavbar() {
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      if (confirm('確定要登出嗎？')) {
        alert('已登出');
        // 這裡可以導向登入頁面，目前僅作示意
      }
    });
  }
}

function openSopModal(task) {
  if (!dom.sopModal || !dom.sopModalBody) return;
  const docs = task?.sops || [];
  const getDocTypeLabel = (title, path, type) => {
    if (type) {
      return type;
    }
    const titleLower = (title || '').toLowerCase();
    const text = `${title || ''} ${path || ''}`.toLowerCase();
    
    // 優先檢查標題是否明確標示為依據法源
    if (titleLower.includes('依據法源') || titleLower.includes('依據：')) {
      return '依據法源 / 程序';
    }
    
    // 檢查是否為 SOP 文件
    if (titleLower.includes('sop') || titleLower.includes('標準作業') || titleLower.includes('作業流程')) {
      return 'SOP 文件';
    }
    
    // 檢查是否為法規類文件
    if (
      text.includes('法') ||
      text.includes('規範') ||
      text.includes('辦法') ||
      text.includes('要點') ||
      text.includes('指引') ||
      text.includes('準則') ||
      text.includes('規定')
    ) {
      return '依據法源 / 程序';
    }
    
    return '其他類';
  };
  const groupedDocs = docs.reduce((acc, doc) => {
    const label = getDocTypeLabel(doc.title, doc.path, doc.type);
    if (!acc[label]) acc[label] = [];
    acc[label].push(doc);
    return acc;
  }, {});

  const docsHtml = docs.length
    ? Object.entries(groupedDocs).map(([label, items]) => `
        <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px; margin-bottom: 10px;">
          <h5 style="margin: 0 0 10px 0; color: #1e293b; font-size: 0.95rem; display: flex; align-items: center; gap: 8px;">
            <span>📑 ${label}</span>
            <span style="color: #94a3b8; font-size: 0.75rem; font-weight: normal;">(${items.length} 份)</span>
          </h5>
          <ul style="list-style: disc; padding-left: 20px; margin: 0; display: flex; flex-direction: column; gap: 6px; color: #475569;">
            ${items.map(doc => `
              <li>
                <div style="font-weight: 600; color: #334155;">${doc.title || '未命名文件'}</div>
                <div style="font-size: 0.85rem; color: #6b7280; font-family: 'Courier New', monospace; word-break: break-all;">${doc.path || ''}</div>
              </li>
            `).join('')}
          </ul>
        </div>
      `).join('')
    : '<div style="color: #9ca3af;">無相關參考文件</div>';

  const steps = Array.isArray(task?.steps) ? task.steps : [];
  const stepsTable = steps.length
    ? `
      <div style="margin-top: 20px;">
        <h4 style="color: #1e293b; margin-bottom: 8px;">🧾 作業步驟（選填）</h4>
        <div style="overflow: auto; border: 1px solid #e2e8f0; border-radius: 8px;">
          <table style="width: 100%; border-collapse: collapse; font-size: 0.9rem; min-width: 520px;">
            <thead>
              <tr style="background: #f8fafc; color: #475569;">
                <th style="padding: 10px; border: 1px solid #e2e8f0; text-align: center; width: 70px;">步驟</th>
                <th style="padding: 10px; border: 1px solid #e2e8f0; text-align: left;">作業內容</th>
                <th style="padding: 10px; border: 1px solid #e2e8f0; text-align: center; width: 90px;">時間</th>
                <th style="padding: 10px; border: 1px solid #e2e8f0; text-align: left; width: 110px;">部門</th>
              </tr>
            </thead>
            <tbody>
              ${steps.map(step => {
                if (typeof step === 'string') {
                  return `
                    <tr>
                      <td style="padding: 8px; border: 1px solid #e2e8f0; text-align: center; background: #f8fafc;">-</td>
                      <td style="padding: 8px; border: 1px solid #e2e8f0;">${step}</td>
                      <td style="padding: 8px; border: 1px solid #e2e8f0; text-align: center;">-</td>
                      <td style="padding: 8px; border: 1px solid #e2e8f0;">-</td>
                    </tr>
                  `;
                }
                return `
                  <tr>
                    <td style="padding: 8px; border: 1px solid #e2e8f0; text-align: center; background: #f8fafc;">${step.step ?? '-'}</td>
                    <td style="padding: 8px; border: 1px solid #e2e8f0;">${step.action || '-'}</td>
                    <td style="padding: 8px; border: 1px solid #e2e8f0; text-align: center;">${step.time || '-'}</td>
                    <td style="padding: 8px; border: 1px solid #e2e8f0;">${step.dept || '-'}</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `
    : '';

  dom.sopModalBody.innerHTML = `
    <div style="margin-bottom: 20px;">
      <div style="display: flex; justify-content: space-between; align-items: start; gap: 12px; margin-bottom: 12px;">
        <div style="flex: 1;">
          <h2 style="margin: 0 0 8px 0; color: #1e293b; font-size: 1.25rem;">${task?.name || '作業資訊'}</h2>
          <div style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
            <span class="tag" style="background: #dbeafe; color: #1e40af;">${task?.category || '未分類'}</span>
            <span style="background: #f1f5f9; color: #475569; font-size: 0.85rem; padding: 4px 10px; border-radius: 4px;">經辦：${task?.owner || '-'}</span>
            <span style="background: #f1f5f9; color: #475569; font-size: 0.85rem; padding: 4px 10px; border-radius: 4px;">代理：${task?.deputy || task?.deputy1 || '-'}</span>
            <span style="background: #dcfce7; color: #15803d; font-size: 0.85rem; padding: 4px 10px; border-radius: 4px;">🕒 ${task?.time || '時間未定'}</span>
          </div>
        </div>
      </div>
      <p style="margin: 0; color: #64748b; line-height: 1.5;">${task?.desc || '無摘要'}</p>
    </div>

    <div style="margin-top: 20px;">
      <h4 style="color: #1e293b; margin-bottom: 8px;">🔎 作業重點</h4>
      <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px; color: #475569;">
        ${task?.highlights ? task.highlights : (task?.desc || '無摘要')}
      </div>
    </div>

    <div style="margin-top: 20px;">
      <h4 style="color: #1e293b; margin-bottom: 8px;">📁 相關文件</h4>
      <div style="display: flex; flex-direction: column; gap: 10px;">
        ${docsHtml}
      </div>
    </div>

    ${stepsTable}
  `;
  dom.sopModal.classList.add('show');
}

function setupSopModal() {
  if (!dom.sopModal) return;
  
  // Close button handlers
  const closeButtons = [document.getElementById('sopModalClose'), document.getElementById('closeSopModal')];
  closeButtons.forEach(btn => {
    btn?.addEventListener('click', () => dom.sopModal.classList.remove('show'));
  });
  
  // Click outside to close
  dom.sopModal.addEventListener('click', (e) => {
    if (e.target === dom.sopModal) {
      dom.sopModal.classList.remove('show');
    }
  });
  
  // Event delegation for SOP buttons
  document.addEventListener('click', (e) => {
    const sopButton = e.target.closest('[data-action="show-sop"]');
    if (!sopButton) return;
    
    const taskIndex = parseInt(sopButton.dataset.taskIndex, 10);
    let task;
    
    if (currentViewMode === 'card' && window.currentFilteredTasks) {
      task = window.currentFilteredTasks[taskIndex];
    } else if (currentViewMode === 'timeline' && window.currentAllTasks) {
      task = window.currentAllTasks[taskIndex];
    }
    
    if (task) {
      openSopModal(task);
    }
  });
}

function handleModuleButton(button) {
  const targetModule = button.dataset.moduleTarget;
  if (!targetModule) return;
  const focusType = button.dataset.focusType || button.dataset.action;
  const focusValue = button.dataset.focusValue ?? button.dataset.skill ?? button.dataset.announcement ?? button.dataset.task ?? button.dataset.agency;
  goToModule(targetModule, focusType, focusValue);
}

function setupDetailModal() {
  // Refresh references in case they were null during initial load
  dom.detailModal = document.getElementById('detailModal');
  dom.detailModalBody = document.querySelector('#detailModal #modalBody');
  dom.detailModalTitle = document.querySelector('#detailModal #modalTitle');

  if (!dom.detailModal) return;
  
  const closeBtn = document.getElementById('closeDetailModal');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      dom.detailModal.classList.remove('show');
    });
  }

  window.addEventListener('click', (e) => {
    if (e.target === dom.detailModal) {
      dom.detailModal.classList.remove('show');
    }
  });
}

// ========== 職能作業程序管理功能 ========== 
let currentProcedureFilter = 'all';
let currentProcedureId = null;

function renderProcedureList(filterCategory = 'all') {
  if (!dom.procedureList) return;
  
  const filteredProcs = filterCategory === 'all' 
    ? procedureData 
    : procedureData.filter(proc => proc.category === filterCategory);
  
  if (filteredProcs.length === 0) {
    dom.procedureList.innerHTML = '<div style="padding: 40px; text-align: center; color: #94a3b8;">目前沒有符合條件的作業程序</div>';
    return;
  }
  
  const html = filteredProcs.map(proc => `
    <div class="procedure-card" style="background: #fff; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; cursor: pointer; transition: all 0.2s;" 
         data-procedure-id="${proc.id}"
         onmouseover="this.style.boxShadow='0 4px 12px rgba(0,0,0,0.1)'; this.style.borderColor='#3b82f6';"
         onmouseout="this.style.boxShadow=''; this.style.borderColor='#e2e8f0';">
      <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 12px;">
        <div style="flex: 1;">
          <h3 style="margin: 0 0 8px 0; color: #1e293b; font-size: 1rem;">${proc.name}</h3>
          <span class="tag" style="background: #dbeafe; color: #1e40af; font-size: 0.75rem; padding: 2px 8px; border-radius: 4px;">${proc.category}</span>
        </div>
        <div style="display: flex; gap: 4px; align-items: center;">
          ${proc.departments.map(dept => `<span style="background: #f1f5f9; color: #475569; font-size: 0.7rem; padding: 2px 6px; border-radius: 4px;">${dept}</span>`).join('')}
        </div>
      </div>
      <p style="color: #64748b; font-size: 0.85rem; margin: 0 0 12px 0; line-height: 1.4;">${proc.description}</p>
      <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 8px; border-top: 1px solid #f1f5f9;">
        <div style="display: flex; gap: 12px; font-size: 0.75rem; color: #94a3b8;">
          <span>👤 ${proc.owner}</span>
          <span style="background: #dcfce7; color: #15803d; padding: 2px 6px; border-radius: 4px;">✅ ${proc.effectiveDate}</span>
          <span style="background: #fef3c7; color: #92400e; padding: 2px 6px; border-radius: 4px;">v${proc.version}</span>
        </div>
        <div style="display: flex; gap: 4px; align-items: center;">
          <span style="background: #fef3c7; color: #92400e; font-size: 0.7rem; padding: 2px 6px; border-radius: 4px;">${proc.steps.length} 步驟</span>
          <span style="background: #dbeafe; color: #1e40af; font-size: 0.7rem; padding: 2px 6px; border-radius: 4px;">${proc.comments.length} 留言</span>
        </div>
      </div>
    </div>
  `).join('');
  
  dom.procedureList.innerHTML = html;
  
  // Add click event to procedure cards
  document.querySelectorAll('.procedure-card').forEach(card => {
    card.addEventListener('click', () => {
      const procId = parseInt(card.dataset.procedureId);
      openProcedureDetail(procId);
    });
  });
}

function openProcedureDetail(procId, editMode = false) {
  currentProcedureId = procId;
  const proc = procedureData.find(p => p.id === procId);
  if (!proc || !dom.procedureDetailModal || !dom.procedureDetailBody) return;

  const header = dom.procedureDetailModal.querySelector('.modal__header');
  const footer = document.getElementById('procedureDetailFooter');
  
  // Clear previous header buttons
  const existingBtn = header.querySelector('.edit-proc-btn');
  if(existingBtn) existingBtn.remove();

  if (editMode) {
    footer.style.display = 'flex';
    renderProcedureDetailEdit(proc);
  } else {
    const editBtn = document.createElement('button');
    editBtn.id = 'editProcedureBtn';
    editBtn.className = 'btn btn--primary btn--sm edit-proc-btn';
    editBtn.textContent = '編輯';
    header.appendChild(editBtn);
    
    footer.style.display = 'none';
    renderProcedureDetailView(proc);
  }
  
  dom.procedureDetailModal.classList.add('show');
}

function renderProcedureDetailView(proc) {
  const stepsHtml = proc.steps.map(step => `
    <tr>
      <td style="padding: 8px; border: 1px solid #e2e8f0; text-align: center; background: #f8fafc;">${step.step}</td>
      <td style="padding: 8px; border: 1px solid #e2e8f0;">${step.action}</td>
      <td style="padding: 8px; border: 1px solid #e2e8f0; text-align: center;">${step.time || '-'}</td>
      <td style="padding: 8px; border: 1px solid #e2e8f0;">${step.dept}</td>
    </tr>
  `).join('');

  const documentsHtml = proc.documents.length > 0 ? `
    <div style="margin-top: 20px;">
      <h4 style="color: #1e293b; margin-bottom: 8px;">📁 相關文件</h4>
      <div style="display: flex; flex-direction: column; gap: 6px;">
        ${proc.documents.map(doc => {
          const stepInfo = doc.stepIndex !== null && doc.stepIndex !== undefined
            ? proc.steps.find(s => s.step === doc.stepIndex)
            : null;
          const stepBadge = stepInfo
            ? `<span style="background: #dbeafe; color: #1e40af; padding: 2px 8px; border-radius: 12px; font-size: 0.75rem;">🔗 步驟${stepInfo.step}: ${stepInfo.action}</span>`
            : '<span style="background: #f1f5f9; color: #64748b; padding: 2px 8px; border-radius: 12px; font-size: 0.75rem;">通用文件</span>';
          
          return `
          <div style="padding: 8px 12px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
            <span>📄</span>
            <span style="flex: 1; color: #334155; min-width: 150px;">${doc.name}</span>
            ${stepBadge}
            <span style="color: #64748b; font-size: 0.75rem;">${doc.path}</span>
          </div>
          `;
        }).join('')}
      </div>
    </div>
  ` : '';

  const commentsHtml = `
    <div style="margin-top: 20px;">
      <h4 style="color: #1e293b; margin-bottom: 12px;">💬 留言備註 (${proc.comments.length})</h4>
      <div id="commentsList" style="display: flex; flex-direction: column; gap: 12px; margin-bottom: 16px;">
        ${proc.comments.map(comment => `
          <div style="background: #f8fafc; padding: 12px; border-radius: 6px; border-left: 3px solid #3b82f6;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
              <span style="font-weight: 600; color: #1e293b;">${comment.author}</span>
              <span style="color: #94a3b8; font-size: 0.75rem;">${comment.date}</span>
            </div>
            <p style="margin: 0; color: #475569; line-height: 1.5;">${comment.content}</p>
          </div>
        `).join('')}
      </div>
      <div style="display: flex; gap: 8px;">
        <input type="text" id="newCommentInput" placeholder="輸入留言..." style="flex: 1; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 6px;">
        <button onclick="addComment(${proc.id})" class="btn btn--primary" style="padding: 8px 16px;">發送</button>
      </div>
    </div>
  `;

  dom.procedureDetailBody.innerHTML = `
    <div style="margin-bottom: 20px;">
      <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 12px;">
        <div style="flex: 1;">
          <h2 style="margin: 0 0 8px 0; color: #1e293b;">${proc.name}</h2>
          <div style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
            <span class="tag" style="background: #dbeafe; color: #1e40af;">${proc.category}</span>
            ${proc.departments.map(dept => `<span style="background: #f1f5f9; color: #475569; font-size: 0.85rem; padding: 4px 10px; border-radius: 4px;">${dept}</span>`).join('')}
            ${proc.allowMultiViewer === undefined ? '' : `<span style="background: #ecfeff; color: #0e7490; font-size: 0.85rem; padding: 4px 10px; border-radius: 4px;">${proc.allowMultiViewer ? '多單位可瀏覽' : '限指定單位'}</span>`}
          </div>
        </div>
      </div>
      <p style="color: #64748b; line-height: 1.6; margin-bottom: 12px;">${proc.description}</p>
      <div style="display: flex; gap: 16px; font-size: 0.85rem; color: #64748b; flex-wrap: wrap;">
        <span>👤 負責人：<strong style="color: #334155;">${proc.owner}</strong></span>
        <span>📅 建立日期：${proc.createdDate}</span>
        <span>🔄 最後更新：${proc.lastUpdated}</span>
        <span style="background: #dcfce7; color: #15803d; padding: 4px 10px; border-radius: 6px;">✅ 生效日：${proc.effectiveDate}</span>
        <span style="background: #fef3c7; color: #92400e; padding: 4px 10px; border-radius: 6px;">📌 版本：${proc.version}</span>
        <button onclick="toggleVersionHistory(${proc.id})" style="background: #e0e7ff; color: #3730a3; padding: 4px 12px; border-radius: 6px; border: none; cursor: pointer; font-size: 0.85rem;">📚 查看歷史版本</button>
      </div>
      <div id="versionHistory-${proc.id}" style="display: none; margin-top: 16px; padding: 12px; background: #fefce8; border-left: 4px solid #facc15; border-radius: 6px;">
        <h5 style="margin: 0 0 8px 0; color: #713f12; font-size: 0.9rem;">📚 版本歷史 <span style="font-weight: normal; font-size: 0.8rem;">(點擊版本查看詳細內容)</span></h5>
        <div style="display: flex; flex-direction: column; gap: 8px;">
          ${proc.versions.map((v, idx) => `
            <div onclick="viewVersion(${proc.id}, '${v.version}')" style="padding: 8px 12px; background: white; border-radius: 4px; ${idx === 0 ? 'border: 2px solid #facc15;' : 'border: 1px solid #e2e8f0;'} cursor: pointer; transition: all 0.2s;" onmouseover="this.style.boxShadow='0 2px 8px rgba(0,0,0,0.1)'; this.style.transform='translateY(-2px)';" onmouseout="this.style.boxShadow=''; this.style.transform='';">
              <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 4px;">
                <strong style="color: #1e293b; font-size: 0.95rem;">${idx === 0 ? '⭐ ' : ''}v${v.version}</strong>
                <span style="color: #64748b; font-size: 0.8rem;">${v.date}</span>
                <span style="color: #64748b; font-size: 0.8rem;">👤 ${v.author}</span>
                <span style="margin-left: auto; color: #3730a3; font-size: 0.75rem;">👁️ 查看</span>
              </div>
              <p style="margin: 0; color: #475569; font-size: 0.85rem;">${v.changes}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
    
    <div>
      <h4 style="color: #1e293b; margin-bottom: 12px;">📋 作業步驟</h4>
      <table style="width: 100%; border-collapse: collapse;">
        <thead>
          <tr style="background: #f8fafc;">
            <th style="padding: 8px; border: 1px solid #e2e8f0; width: 60px;">步驟</th>
            <th style="padding: 8px; border: 1px solid #e2e8f0;">作業內容</th>
            <th style="padding: 8px; border: 1px solid #e2e8f0; width: 80px;">時間</th>
            <th style="padding: 8px; border: 1px solid #e2e8f0; width: 100px;">部門</th>
          </tr>
        </thead>
        <tbody>
          ${stepsHtml}
        </tbody>
      </table>
    </div>
    
    ${documentsHtml}
    ${commentsHtml}
  `;
}

function renderProcedureDetailEdit(proc) {
    const stepsHtml = proc.steps.map(step => `
    <div class="step-row" style="display: flex; gap: 8px; margin-bottom: 8px; align-items: center;">
      <span style="width: 40px; text-align: center; color: #64748b;">${step.step}</span>
      <input type="text" class="form-control step-action" value="${step.action}" placeholder="作業內容" style="flex: 1;">
      <input type="text" class="form-control step-time" value="${step.time || ''}" placeholder="時間 (例: 14:00)" style="width: 100px;">
      <input type="text" class="form-control step-dept" value="${step.dept}" placeholder="部門" style="width: 120px;">
      <button type="button" class="btn btn--danger btn--sm remove-step-btn">移除</button>
    </div>
  `).join('');

  const documentsHtml = proc.documents.map(doc => `
    <div class="doc-row" style="display: flex; gap: 8px; margin-bottom: 8px; align-items: center;">
      <input type="text" class="form-control doc-name" value="${doc.name}" placeholder="文件名稱" style="width: 200px;">
      <input type="text" class="form-control doc-path" value="${doc.path}" placeholder="文件路徑" style="flex: 1;">
      <button type="button" class="btn btn--danger btn--sm remove-doc-btn">移除</button>
    </div>
  `).join('');

  dom.procedureDetailBody.innerHTML = `
    <div>
      <h4 style="color: #1e293b; margin-bottom: 12px;">📋 作業步驟 (編輯模式)</h4>
      <div id="steps-container">
        ${stepsHtml}
      </div>
      <button type="button" id="add-step-btn" class="btn btn--secondary btn--sm">＋ 新增步驟</button>
    </div>
    <div style="margin-top: 20px;">
      <h4 style="color: #1e293b; margin-bottom: 8px;">📁 相關文件 (編輯模式)</h4>
      <div id="docs-container">
        ${documentsHtml}
      </div>
      <button type="button" id="add-doc-btn" class="btn btn--secondary btn--sm">＋ 新增文件</button>
    </div>
  `;
}

function saveProcedureChanges() {
  if (currentProcedureId === null) return;

  const proc = procedureData.find(p => p.id === currentProcedureId);
  if (!proc) return;

  // Save steps
  const newSteps = [];
  document.querySelectorAll('#steps-container .step-row').forEach((row, index) => {
    const action = row.querySelector('.step-action').value.trim();
    const time = row.querySelector('.step-time').value.trim();
    const dept = row.querySelector('.step-dept').value.trim();
    if (action || dept) {
      newSteps.push({
        step: index + 1,
        dept,
        action,
        time,
        responsible: '' // 保留欄位以保持資料結構相容性
      });
    }
  });
  proc.steps = newSteps;

  // Save documents
  const newDocs = [];
  document.querySelectorAll('#docs-container .doc-row').forEach(row => {
    const name = row.querySelector('.doc-name').value.trim();
    const path = row.querySelector('.doc-path').value.trim();
    if (name && path) {
      newDocs.push({ name, path, stepIndex: null }); // stepIndex is simplified for now
    }
  });
  proc.documents = newDocs;
  
  // Update timestamp
  proc.lastUpdated = new Date().toISOString().split('T')[0].replace(/-/g, '/');

  // Re-render view mode and main list
  openProcedureDetail(currentProcedureId, false);
  renderProcedureList(currentProcedureFilter);
}

// Toggle version history visibility
function toggleVersionHistory(procId) {
  const historyDiv = document.getElementById(`versionHistory-${procId}`);
  if (historyDiv) {
    historyDiv.style.display = historyDiv.style.display === 'none' ? 'block' : 'none';
  }
}

// View specific version details
function viewVersion(procId, versionNumber) {
  const proc = procedureData.find(p => p.id === procId);
  if (!proc) return;
  
  const version = proc.versions.find(v => v.version === versionNumber);
  if (!version || !version.steps) return;
  
  // Create version detail modal content
  const stepsHtml = version.steps.map(step => `
    <tr>
      <td style="padding: 8px; border: 1px solid #e2e8f0; text-align: center; background: #f8fafc;">${step.step}</td>
      <td style="padding: 8px; border: 1px solid #e2e8f0;">${step.action}</td>
      <td style="padding: 8px; border: 1px solid #e2e8f0; text-align: center;">${step.time || '-'}</td>
      <td style="padding: 8px; border: 1px solid #e2e8f0;">${step.dept}</td>
    </tr>
  `).join('');
  
  const modalContent = `
    <div style="padding: 20px;">
      <div style="margin-bottom: 20px; padding: 16px; background: #fef3c7; border-left: 4px solid #f59e0b; border-radius: 6px;">
        <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 8px;">
          <h3 style="margin: 0; color: #92400e;">📚 歷史版本：v${version.version}</h3>
          <span style="background: white; color: #92400e; padding: 4px 12px; border-radius: 6px; font-size: 0.85rem;">${version.date}</span>
          <span style="color: #78350f; font-size: 0.9rem;">👤 ${version.author}</span>
        </div>
        <p style="margin: 0; color: #78350f; font-size: 0.9rem;">變更說明：${version.changes}</p>
      </div>
      
      <div style="background: #f8fafc; padding: 16px; border-radius: 8px; margin-bottom: 16px;">
        <h4 style="margin: 0 0 8px 0; color: #475569;">📋 作業程序：${proc.name}</h4>
        <p style="margin: 0; color: #64748b; font-size: 0.9rem;">${proc.description}</p>
      </div>
      
      <h4 style="color: #1e293b; margin-bottom: 12px;">📋 作業步驟</h4>
      <table style="width: 100%; border-collapse: collapse;">
        <thead>
          <tr style="background: #f8fafc;">
            <th style="padding: 8px; border: 1px solid #e2e8f0; width: 60px;">步驟</th>
            <th style="padding: 8px; border: 1px solid #e2e8f0;">作業內容</th>
            <th style="padding: 8px; border: 1px solid #e2e8f0; width: 80px;">時間</th>
            <th style="padding: 8px; border: 1px solid #e2e8f0; width: 100px;">部門</th>
          </tr>
        </thead>
        <tbody>
          ${stepsHtml}
        </tbody>
      </table>
      
      <div style="margin-top: 20px; padding: 12px; background: #e0f2fe; border-radius: 6px; text-align: center;">
        <p style="margin: 0; color: #0369a1; font-size: 0.9rem;">💡 這是歷史版本的內容，當前版本為 v${proc.version}</p>
      </div>
    </div>
  `;
  
  // Create or update modal
  let modal = document.getElementById('versionModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'versionModal';
    modal.className = 'modal';
    modal.innerHTML = `
      <div class="modal__content" style="max-width: 800px;">
        <div class="modal__header">
          <h3>📚 版本詳情</h3>
          <button id="versionModalClose" class="modal__close" aria-label="關閉">&times;</button>
        </div>
        <div id="versionModalBody" class="modal__body"></div>
      </div>
    `;
    document.body.appendChild(modal);
    
    // Add close event
    modal.querySelector('#versionModalClose').addEventListener('click', () => {
      modal.classList.remove('show');
    });
    
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('show');
      }
    });
  }
  
  document.getElementById('versionModalBody').innerHTML = modalContent;
  modal.classList.add('show');
}

function addComment(procId) {
  const input = document.getElementById('newCommentInput');
  if (!input || !input.value.trim()) return;
  
  const proc = procedureData.find(p => p.id === procId);
  if (!proc) return;
  
  const newComment = {
    id: proc.comments.length + 1,
    author: '管理員', // 實際應用中應該是當前登入用戶
    date: new Date().toISOString().split('T')[0].replace(/-/g, '/'),
    content: input.value.trim()
  };
  
  proc.comments.push(newComment);
  proc.lastUpdated = newComment.date;
  
  // Refresh the detail view
  openProcedureDetail(procId);
  renderProcedureList(currentProcedureFilter); // Update the card list
}

// Update document step options based on current steps
function updateDocStepOptions() {
  const stepRows = document.querySelectorAll('.step-row');
  const docRows = document.querySelectorAll('.doc-row');
  
  docRows.forEach(docRow => {
    const select = docRow.querySelector('.doc-step');
    if (!select) return;
    
    const currentValue = select.value;
    select.innerHTML = '<option value="">通用文件</option>';
    
    stepRows.forEach((stepRow, index) => {
      const action = stepRow.querySelector('.step-action')?.value.trim() || '步驟內容';
      const option = document.createElement('option');
      option.value = index + 1;
      option.textContent = `步驟${index + 1}: ${action}`;
      select.appendChild(option);
    });
    
    // Restore previous selection if still valid
    if (currentValue && select.querySelector(`option[value="${currentValue}"]`)) {
      select.value = currentValue;
    }
  });
}

function setupProcedureManagement() {
  if (!dom.addProcedureBtn && !dom.procedureDetailModal) return;
  
  // Open add procedure modal
  if(dom.addProcedureBtn) {
    dom.addProcedureBtn.addEventListener('click', () => {
      dom.addProcedureModal.classList.add('show');
    });
  }
  
  // --- Event Delegation for Detail Modal ---
  if (dom.procedureDetailModal) {
    dom.procedureDetailModal.addEventListener('click', e => {
      // Edit button in header
      if (e.target.matches('#editProcedureBtn')) {
        openProcedureDetail(currentProcedureId, true);
      }
      // Add Step
      if (e.target.id === 'add-step-btn') {
        const container = document.getElementById('steps-container');
        const newRow = document.createElement('div');
        newRow.className = 'step-row';
        newRow.style.cssText = 'display: flex; gap: 8px; margin-bottom: 8px; align-items: center;';
        const newStepNum = container.children.length + 1;
        newRow.innerHTML = `
          <span style="width: 40px; text-align: center; color: #64748b;">${newStepNum}</span>
          <input type="text" class="form-control step-action" placeholder="作業內容" style="flex: 1;">
          <input type="text" class="form-control step-time" placeholder="時間 (例: 14:00)" style="width: 100px;">
          <input type="text" class="form-control step-dept" placeholder="部門" style="width: 120px;">
          <button type="button" class="btn btn--danger btn--sm remove-step-btn">移除</button>
        `;
        container.appendChild(newRow);
      }
      // Remove Step
      if (e.target.matches('.remove-step-btn')) {
          e.target.closest('.step-row').remove();
          // Re-number steps
          document.querySelectorAll('#steps-container .step-row').forEach((row, index) => {
              row.querySelector('span').textContent = index + 1;
          });
      }
      // Add Document
      if (e.target.id === 'add-doc-btn') {
        const container = document.getElementById('docs-container');
        const newRow = document.createElement('div');
        newRow.className = 'doc-row';
        newRow.style.cssText = 'display: flex; gap: 8px; margin-bottom: 8px; align-items: center;';
        newRow.innerHTML = `
          <input type="text" class="form-control doc-name" placeholder="文件名稱" style="width: 200px;">
          <input type="text" class="form-control doc-path" placeholder="文件路徑" style="flex: 1;">
          <button type="button" class="btn btn--danger btn--sm remove-doc-btn">移除</button>
        `;
        container.appendChild(newRow);
      }
      // Remove Document
      if (e.target.matches('.remove-doc-btn')) {
        e.target.closest('.doc-row').remove();
      }
    });
  }

  // --- Footer and Other Modal Buttons ---
  const saveBtn = document.getElementById('saveProcedureBtn');
  const cancelBtn = document.getElementById('cancelProcedureEditBtn');
  if (saveBtn) saveBtn.addEventListener('click', saveProcedureChanges);
  if (cancelBtn) cancelBtn.addEventListener('click', () => openProcedureDetail(currentProcedureId, false));

  const closeButtons = [
    document.getElementById('addProcedureModalClose'),
    document.getElementById('cancelProcedureBtn'),
    document.getElementById('procedureDetailModalClose')
  ];
  
  closeButtons.forEach(btn => {
    if (btn) {
      btn.addEventListener('click', () => {
        dom.addProcedureModal?.classList.remove('show');
        dom.procedureDetailModal?.classList.remove('show');
      });
    }
  });
  
  // Add step/doc for ADD modal
  const addStepBtn = document.getElementById('addStepBtn');
  if (addStepBtn) {
    addStepBtn.addEventListener('click', () => {
      const stepsContainer = document.getElementById('procedureSteps');
      if (!stepsContainer) return;
      
      const newStep = document.createElement('div');
      newStep.className = 'step-row';
      newStep.style.cssText = 'display: flex; gap: 8px; margin-bottom: 8px; align-items: center;';
      newStep.innerHTML = `
        <input type="text" placeholder="部門" class="step-dept" style="width: 100px; padding: 6px; border: 1px solid #cbd5e1; border-radius: 4px;">
        <input type="text" placeholder="作業內容" class="step-action" oninput="updateDocStepOptions()" style="flex: 1; padding: 6px; border: 1px solid #cbd5e1; border-radius: 4px;">
        <input type="text" placeholder="時間 (例: 14:00)" class="step-time" style="width: 120px; padding: 6px; border: 1px solid #cbd5e1; border-radius: 4px;">
        <input type="text" placeholder="負責人" class="step-responsible" style="width: 100px; padding: 6px; border: 1px solid #cbd5e1; border-radius: 4px;">
        <button type="button" onclick="this.parentElement.remove(); updateDocStepOptions();" style="padding: 6px 10px; background: #ef4444; color: white; border: none; border-radius: 4px; cursor: pointer;">✕</button>
      `;
      stepsContainer.appendChild(newStep);
      updateDocStepOptions();
    });
  }
  
  const addDocBtn = document.getElementById('addDocBtn');
  if (addDocBtn) {
    addDocBtn.addEventListener('click', () => {
      const docsContainer = document.getElementById('procedureDocs');
      if (!docsContainer) return;
      
      const newDoc = document.createElement('div');
      newDoc.className = 'doc-row';
      newDoc.style.cssText = 'display: flex; gap: 8px; margin-bottom: 8px; align-items: center;';
      newDoc.innerHTML = `
        <input type="text" placeholder="文件名稱" class="doc-name" style="width: 200px; padding: 6px; border: 1px solid #cbd5e1; border-radius: 4px;">
        <input type="text" placeholder="文件路徑" class="doc-path" style="flex: 1; padding: 6px; border: 1px solid #cbd5e1; border-radius: 4px;">
        <select class="doc-step" style="width: 150px; padding: 6px; border: 1px solid #cbd5e1; border-radius: 4px;">
          <option value="">通用文件</option>
        </select>
        <button type="button" onclick="this.parentElement.remove()" style="padding: 6px 10px; background: #ef4444; color: white; border: none; border-radius: 4px; cursor: pointer;">✕</button>
      `;
      docsContainer.appendChild(newDoc);
      updateDocStepOptions();
    });
  }
  
  // Form submit
  const form = document.getElementById('addProcedureForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('procedureName').value.trim();
      const category = document.getElementById('procedureCategory').value;
      const departments = document.getElementById('procedureDepartments').value.split(',').map(d => d.trim()).filter(Boolean);
      const description = document.getElementById('procedureDescription').value.trim();
      const owner = document.getElementById('procedureOwner').value.trim();
      const allowMultiViewer = document.getElementById('procedureMultiViewer')?.checked ?? false;
      
      const stepRows = document.querySelectorAll('#addProcedureModal .step-row');
      const steps = Array.from(stepRows).map((row, index) => ({
        step: index + 1,
        dept: row.querySelector('.step-dept').value.trim(),
        action: row.querySelector('.step-action').value.trim(),
        time: row.querySelector('.step-time')?.value.trim() || '',
        responsible: row.querySelector('.step-responsible').value.trim()
      })).filter(step => step.dept || step.action || step.responsible);
      
      const docRows = document.querySelectorAll('#addProcedureModal .doc-row');
      const documents = Array.from(docRows).map(row => {
        const stepValue = row.querySelector('.doc-step').value;
        return {
          name: row.querySelector('.doc-name').value.trim(),
          path: row.querySelector('.doc-path').value.trim(),
          stepIndex: stepValue ? parseInt(stepValue) : null
        };
      }).filter(doc => doc.name && doc.path);
      
      const today = new Date().toISOString().split('T')[0].replace(/-/g, '/');
      const initialVersion = {
        version: '1.0',
        date: today,
        author: owner || '管理員',
        changes: '初始版本建立',
        steps: steps.map(step => ({
          step: step.step,
          dept: step.dept,
          action: step.action,
          time: step.time || '',
          responsible: step.responsible
        }))
      };
      const newProc = {
        id: procedureData.length + 1,
        name, category, departments, description, owner,
        createdDate: today, lastUpdated: today,
        effectiveDate: today,
        version: '1.0',
        versions: [initialVersion],
        steps, documents, comments: [],
        allowMultiViewer
      };
      
      procedureData.push(newProc);
      renderProcedureList(currentProcedureFilter);
      dom.addProcedureModal.classList.remove('show');
      form.reset();
      
      document.querySelectorAll('#procedureSteps .step-row:not(:first-child)').forEach(el => el.remove());
      document.querySelectorAll('#procedureDocs .doc-row').forEach(el => el.remove());
    });
  }
  
  // Close on outside click
  window.addEventListener('click', (e) => {
    if (e.target === dom.addProcedureModal) {
      dom.addProcedureModal.classList.remove('show');
    }
    if (e.target === dom.procedureDetailModal) {
      dom.procedureDetailModal.classList.remove('show');
    }
  });
}

function setupProcedureFilters() {
  const filterChips = document.querySelectorAll('.filter-chip');
  if (!filterChips.length) return;
  
  filterChips.forEach(chip => {
    chip.addEventListener('click', () => {
      // Update active state
      filterChips.forEach(c => {
        c.classList.remove('active');
        c.style.background = 'white';
        c.style.color = '#475569';
      });
      chip.classList.add('active');
      chip.style.background = '#3b82f6';
      chip.style.color = 'white';
      
      // Filter procedures
      const filterValue = chip.dataset.filter;
      currentProcedureFilter = filterValue;
      renderProcedureList(filterValue);
    });
  });
}

// ========== 專案任務管理功能 ========== 
let currentProjectTaskFilter = 'all';

function renderProjectTasks(filterStatus = 'all') {
  const taskList = document.getElementById('projectTaskList');
  if (!taskList) return;
  
  const filteredTasks = filterStatus === 'all' 
    ? projectTaskData 
    : projectTaskData.filter(task => task.status === filterStatus);
  
  if (filteredTasks.length === 0) {
    taskList.innerHTML = '<div style="padding: 40px; text-align: center; color: #94a3b8;">目前沒有符合條件的專案任務</div>';
    return;
  }
  
  const getStatusColor = (status) => {
    const colors = {
      '進行中': { bg: '#dbeafe', text: '#1e40af', icon: '🔄' },
      '已完成': { bg: '#dcfce7', text: '#15803d', icon: '✅' },
      '規劃中': { bg: '#fef3c7', text: '#92400e', icon: '📋' }
    };
    return colors[status] || colors['規劃中'];
  };
  
  const html = filteredTasks.map(task => {
    const statusStyle = getStatusColor(task.status);
    const progressPercent = task.progress || 0;
    
    return `
      <div class="procedure-card" style="background: #fff; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; cursor: pointer; transition: all 0.2s;" 
           data-task-id="${task.id}"
           onmouseover="this.style.boxShadow='0 4px 12px rgba(0,0,0,0.1)'; this.style.borderColor='#3b82f6';"
           onmouseout="this.style.boxShadow=''; this.style.borderColor='#e2e8f0';">
        <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 12px;">
          <div style="flex: 1;">
            <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
              <h3 style="margin: 0; color: #1e293b; font-size: 1rem;">${task.name}</h3>
              <span style="background: ${statusStyle.bg}; color: ${statusStyle.text}; font-size: 0.75rem; padding: 2px 8px; border-radius: 4px;">
                ${statusStyle.icon} ${task.status}
              </span>
            </div>
          </div>
        </div>
        <p style="color: #64748b; font-size: 0.85rem; margin: 0 0 12px 0; line-height: 1.4;">${task.description}</p>
        
        <!-- Progress bar -->
        <div style="margin-bottom: 12px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
            <span style="font-size: 0.75rem; color: #64748b;">進度</span>
            <span style="font-size: 0.75rem; color: #1e293b; font-weight: 600;">${progressPercent}%</span>
          </div>
          <div style="background: #f1f5f9; border-radius: 4px; height: 8px; overflow: hidden;">
            <div style="background: linear-gradient(to right, #3b82f6, #2563eb); height: 100%; width: ${progressPercent}%; transition: width 0.3s;"></div>
          </div>
        </div>
        
        <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 8px; border-top: 1px solid #f1f5f9;">
          <div style="display: flex; gap: 12px; font-size: 0.75rem; color: #94a3b8;">
            <span>👤 ${task.owner}</span>
            <span>📅 ${task.startDate} ~ ${task.endDate}</span>
          </div>
          <div style="display: flex; gap: 4px; align-items: center;">
            ${task.departments.slice(0, 2).map(dept => `<span style="background: #f1f5f9; color: #475569; font-size: 0.7rem; padding: 2px 6px; border-radius: 4px;">${dept}</span>`).join('')}
            ${task.departments.length > 2 ? `<span style="background: #f1f5f9; color: #475569; font-size: 0.7rem; padding: 2px 6px; border-radius: 4px;">+${task.departments.length - 2}</span>` : ''}
          </div>
        </div>
      </div>
    `;
  }).join('');
  
  taskList.innerHTML = html;
  
  // Add click event to task cards
  document.querySelectorAll('.procedure-card').forEach(card => {
    card.addEventListener('click', () => {
      const taskId = parseInt(card.dataset.taskId);
      openProjectTaskDetail(taskId);
    });
  });
}

function openProjectTaskDetail(taskId) {
  const task = projectTaskData.find(t => t.id === taskId);
  if (!task) return;
  
  const modal = document.getElementById('projectTaskDetailModal');
  const modalBody = document.getElementById('projectTaskDetailBody');
  if (!modal || !modalBody) return;
  
  const statusStyle = {
    '進行中': { bg: '#dbeafe', text: '#1e40af', icon: '🔄' },
    '已完成': { bg: '#dcfce7', text: '#15803d', icon: '✅' },
    '規劃中': { bg: '#fef3c7', text: '#92400e', icon: '📋' }
  }[task.status];
  
  const progressPercent = task.progress || 0;
  
  const stepsHtml = task.steps.map(step => {
    const stepStatusStyle = {
      '已完成': { bg: '#dcfce7', text: '#15803d', icon: '✅' },
      '進行中': { bg: '#dbeafe', text: '#1e40af', icon: '🔄' },
      '待開始': { bg: '#f1f5f9', text: '#64748b', icon: '⏳' },
      '規劃中': { bg: '#fef3c7', text: '#92400e', icon: '📋' }
    }[step.status];
    
    return `
      <div style="display: flex; gap: 16px; padding: 12px; background: #f8fafc; border-radius: 6px; margin-bottom: 8px;">
        <div style="flex-shrink: 0; width: 40px; height: 40px; background: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 600; color: #3b82f6; border: 2px solid #dbeafe;">
          ${step.step}
        </div>
        <div style="flex: 1;">
          <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 4px;">
            <div>
              <div style="font-weight: 500; color: #1e293b; margin-bottom: 2px;">${step.action}</div>
              <div style="font-size: 0.75rem; color: #64748b;">
                📅 ${step.datetime} | 👤 ${step.responsible} | 🏢 ${step.dept}
              </div>
            </div>
            <span style="background: ${stepStatusStyle.bg}; color: ${stepStatusStyle.text}; font-size: 0.7rem; padding: 2px 8px; border-radius: 4px; white-space: nowrap;">
              ${stepStatusStyle.icon} ${step.status}
            </span>
          </div>
          ${step.completedDate ? `<div style="font-size: 0.7rem; color: #15803d; margin-top: 4px;">✅ 完成於 ${step.completedDate}</div>` : ''}
        </div>
      </div>
    `;
  }).join('');
  
  const documentsHtml = task.documents.length > 0 ? `
    <div style="margin-top: 20px;">
      <h4 style="margin: 0 0 12px 0; color: #1e293b; font-size: 0.9rem;">📄 相關文件</h4>
      <div style="display: flex; flex-direction: column; gap: 8px;">
        ${task.documents.map(doc => `
          <div style="display: flex; align-items: center; gap: 8px; padding: 8px; background: #f8fafc; border-radius: 4px;">
            <span style="font-size: 1.2rem;">📎</span>
            <span style="flex: 1; color: #1e293b; font-size: 0.85rem;">${doc.name}</span>
            <span style="font-size: 0.75rem; color: #64748b; font-family: monospace;">${doc.path}</span>
          </div>
        `).join('')}
      </div>
    </div>
  ` : '';
  
  const commentsHtml = `
    <div style="margin-top: 20px;">
      <h4 style="color: #1e293b; margin-bottom: 12px;">💬 留言備註 (${task.comments.length})</h4>
      <div id="commentsList" style="display: flex; flex-direction: column; gap: 12px; margin-bottom: 16px;">
        ${task.comments.map(comment => `
          <div style="background: #f8fafc; padding: 12px; border-radius: 6px; border-left: 3px solid #3b82f6;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
              <span style="font-weight: 600; color: #1e293b;">${comment.author}</span>
              <span style="color: #94a3b8; font-size: 0.75rem;">${comment.date}</span>
            </div>
            <p style="margin: 0; color: #475569; line-height: 1.5;">${comment.content}</p>
          </div>
        `).join('')}
      </div>
      <div style="display: flex; gap: 8px;">
        <input type="text" id="newCommentInput" placeholder="輸入留言..." style="flex: 1; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 6px;">
        <button onclick="addProjectTaskComment(${task.id})" class="btn btn--primary" style="padding: 8px 16px;">發送</button>
      </div>
    </div>
  `;
  
  modalBody.innerHTML = `
    <div style="margin-bottom: 20px;">
      <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 12px;">
        <h2 style="margin: 0; color: #1e293b; font-size: 1.5rem;">${task.name}</h2>
        <span style="background: ${statusStyle.bg}; color: ${statusStyle.text}; font-size: 0.9rem; padding: 4px 12px; border-radius: 6px;">
          ${statusStyle.icon} ${task.status}
        </span>
      </div>
      
      <div style="display: flex; gap: 16px; color: #64748b; font-size: 0.85rem; margin-bottom: 12px;">
        <span>👤 負責人：${task.owner}</span>
        <span>📅 ${task.startDate} ~ ${task.endDate}</span>
      </div>
      
      <div style="display: flex; gap: 4px; flex-wrap: wrap; margin-bottom: 12px;">
        ${task.departments.map(dept => `<span style="background: #f1f5f9; color: #475569; font-size: 0.8rem; padding: 4px 10px; border-radius: 4px;">${dept}</span>`).join('')}
      </div>
      
      <p style="color: #475569; line-height: 1.6; margin-bottom: 16px;">${task.description}</p>
      
      <!-- Progress bar -->
      <div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
          <span style="font-size: 0.85rem; color: #64748b; font-weight: 500;">整體進度</span>
          <span style="font-size: 0.9rem; color: #1e293b; font-weight: 600;">${progressPercent}%</span>
        </div>
        <div style="background: #f1f5f9; border-radius: 6px; height: 12px; overflow: hidden;">
          <div style="background: linear-gradient(to right, #3b82f6, #2563eb); height: 100%; width: ${progressPercent}%; transition: width 0.3s;"></div>
        </div>
      </div>
    </div>
    
    <div style="margin-bottom: 20px;">
      <h4 style="margin: 0 0 12px 0; color: #1e293b; font-size: 0.9rem;">📋 作業步驟</h4>
      ${stepsHtml}
    </div>
    
    ${documentsHtml}
    ${commentsHtml}
  `;
  
  modal.classList.add('show');
}

function addProjectTaskComment(taskId) {
  const input = document.getElementById('newCommentInput');
  if (!input || !input.value.trim()) return;
  
  const task = projectTaskData.find(t => t.id === taskId);
  if (!task) return;
  
  const now = new Date();
  const dateStr = `${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, '0')}/${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  
  const newComment = {
    id: task.comments.length + 1,
    author: '管理員',
    date: dateStr,
    content: input.value.trim()
  };
  
  task.comments.push(newComment);
  
  // Refresh the detail view
  openProjectTaskDetail(taskId);
}

function setupProjectTaskFilters() {
  const filterChips = document.querySelectorAll('#projectTaskFilters .filter-chip');
  if (!filterChips.length) return;
  
  filterChips.forEach(chip => {
    chip.addEventListener('click', () => {
      // Update active state
      filterChips.forEach(c => {
        c.classList.remove('active');
        c.style.background = 'white';
        c.style.color = '#475569';
      });
      chip.classList.add('active');
      chip.style.background = '#3b82f6';
      chip.style.color = 'white';
      
      // Filter tasks
      const filterValue = chip.dataset.filter;
      currentProjectTaskFilter = filterValue;
      renderProjectTasks(filterValue);
    });
  });
}

function setupProjectTaskModal() {
  const modal = document.getElementById('projectTaskDetailModal');
  const closeBtn = document.getElementById('projectTaskDetailModalClose');
  
  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('show');
    });
  }
  
  if (modal) {
    window.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('show');
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  setupNavbar();
  setupDetailModal(); // Initialize modal logic for any page that has it
  if (dom.personalDashboard) {
    renderPersonalDashboard();
  }
  if (dom.announcementGrid) {
    renderAnnouncements();
    setupAnnouncementFilters();
    setupAnnouncementsForm();
    setupAnnouncementActions();
  }
  if (dom.skillPanels.length && dom.skillTabs) {
    initSkillPanels();
    setupWorkEditEvents();
    setupStatusEvents();
  }
  if (dom.kanbanBoard) {
    renderKanban();
    setupKanbanEvents();
    setupTaskModal();
    setupNewTaskModal();
    setupTaskSearch();
  }
  if (dom.agencyBoard) {
    renderAgencyBoard();
    setupAgencySearch();
    setupAgencyAddCard();
    setupSopModal();
  }
  if (dom.procedureList) {
    renderProcedureList();
    setupProcedureManagement();
    setupProcedureFilters();
  }
  // Initialize project tasks page
  const projectTaskList = document.getElementById('projectTaskList');
  if (projectTaskList) {
    renderProjectTasks();
    setupProjectTaskFilters();
    setupProjectTaskModal();
  }
  setupGlobalScroll();
  applyFocusFromStorage();
});