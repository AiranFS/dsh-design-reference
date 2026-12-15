// Keep the shared module usable from both the browser and the offline store.
export function resolveLocale(...hints) {
  for (const value of hints.flat()) {
    if (typeof value !== 'string') continue;
    const [language, ...parts] = value.trim().toLowerCase().split(/[.@]/, 1)[0].split(/[-_]/);
    if (language === 'en' || language === 'ja') return language;
    if (language !== 'zh') continue; // Includes auto and unsupported languages.
    if (parts.includes('hant')) return 'zh-TW';
    if (parts.includes('hans')) return 'zh-CN';
    return parts.some(p => ['tw', 'hk', 'mo'].includes(p)) ? 'zh-TW' : 'zh-CN';
  }
  return 'en';
}

// The simplified Chinese keys are the canonical tags stored in the index.
// The other columns are English, Traditional Chinese and Japanese.
export const tagLabels = {
  极简: ['Minimalist', '極簡', 'ミニマル'],
  暗色: ['Dark', '深色', 'ダーク'],
  浅色: ['Light', '淺色', 'ライト'],
  科技: ['Tech', '科技', 'テック'],
  加密货币: ['Cryptocurrency', '加密貨幣', '暗号資産'],
  金融: ['Finance', '金融', '金融'],
  效率: ['Productivity', '效率', '生産性'],
  协作: ['Collaboration', '協作', 'コラボレーション'],
  编辑风: ['Editorial', '編輯風', 'エディトリアル'],
  鲜艳: ['Vibrant', '鮮豔', '鮮やか'],
  电商: ['E-commerce', '電商', 'ECサイト'],
  人工智能: ['Artificial intelligence', '人工智慧', '人工知能'],
  紫色: ['Purple', '紫色', '紫色'],
  蓝色: ['Blue', '藍色', '青色'],
  绿色: ['Green', '綠色', '緑色'],
  橙色: ['Orange', '橙色', 'オレンジ'],
  红色: ['Red', '紅色', '赤色'],
  黑白: ['Monochrome', '黑白', 'モノクロ'],
  圆角: ['Rounded corners', '圓角', '角丸'],
  等宽: ['Monospace', '等寬', '等幅'],
  无衬线: ['Sans serif', '無襯線', 'サンセリフ'],
  按钮: ['Buttons', '按鈕', 'ボタン'],
  卡片: ['Cards', '卡片', 'カード'],
  表格: ['Tables', '表格', 'テーブル'],
  导航: ['Navigation', '導覽', 'ナビゲーション'],
  仪表盘: ['Dashboard', '儀表板', 'ダッシュボード'],
  工具栏: ['Toolbar', '工具列', 'ツールバー'],
  渐变: ['Gradient', '漸層', 'グラデーション'],
};

function lookup(dictionary, text, locale) {
  if (locale === 'zh-CN' || !Object.hasOwn(dictionary, text)) return text;
  return dictionary[text][locale === 'en' ? 0 : locale === 'zh-TW' ? 1 : 2];
}

export function translateTag(text, lang) {
  return lookup(tagLabels, text, resolveLocale(lang));
}

const messages = {
  '精确 slug': ['Exact slug', '精確 slug', 'slug の完全一致'],
  精确名称: ['Exact name', '精確名稱', '名称の完全一致'],
  精确别名: ['Exact alias', '精確別名', '別名の完全一致'],
  当前项目偏好: ['Current project preference', '目前專案偏好', '現在のプロジェクト設定'],
  名称匹配: ['Name match', '名稱相符', '名称が一致'],
  标签匹配: ['Tag match', '標籤相符', 'タグが一致'],
  色彩匹配: ['Color match', '色彩相符', '配色が一致'],
  排版匹配: ['Typography match', '排版相符', 'タイポグラフィが一致'],
  组件匹配: ['Component match', '元件相符', 'コンポーネントが一致'],
  间距匹配: ['Spacing match', '間距相符', '余白が一致'],
  圆角匹配: ['Corner radius match', '圓角相符', '角丸が一致'],
  '无 frontmatter，使用 Markdown 提取。': ['No front matter. Extracted from Markdown.', '缺少前置資料，已從 Markdown 擷取。', 'フロントマターがないため Markdown から抽出しました。'],
  '未检测到 Markdown 标题。': ['No Markdown headings found.', '未偵測到 Markdown 標題。', 'Markdown の見出しが見つかりません。'],
  '根许可文件发生变化，请复核来源。': ['The root license changed. Check the source.', '根目錄授權檔已變更，請核對來源。', 'ルートのライセンスが変更されました。出典を確認してください。'],
  请求已结束: ['Request ended', '請求已結束', 'リクエストが終了しました'],
  请求过大: ['Request too large', '請求過大', 'リクエストが大きすぎます'],
  '需要 JSON 对象': ['Expected a JSON object', '需要 JSON 物件', 'JSON オブジェクトが必要です'],
  'JSON 格式错误': ['Invalid JSON', 'JSON 格式錯誤', 'JSON の形式が正しくありません'],
  未知字段: ['Unknown field', '未知欄位', '不明なフィールド'],
  字段无效: ['Invalid field', '欄位無效', '無効なフィールド'],
  '需要 slug': ['A slug is required', '請指定 slug', 'slug が必要です'],
  需要明确项目和偏好操作: ['Specify the project and preference action', '請指定專案和偏好操作', 'プロジェクトと設定操作を指定してください'],
  未知更新操作: ['Unknown update action', '未知的更新操作', '不明な更新操作です'],
  '请输入完整提交 SHA': ['Enter the full commit SHA', '請輸入完整的提交 SHA', '完全なコミット SHA を入力してください'],
  请先检查版本: ['Check for updates first', '請先檢查版本', '先にバージョンを確認してください'],
  请选择回退版本: ['Select a version to restore', '請選擇要還原的版本', '復元するバージョンを選択してください'],
  路径无效: ['Invalid path', '路徑無效', 'パスが無効です'],
  来源无效: ['Invalid origin', '來源無效', 'オリジンが無効です'],
  '需要 application/json': ['Expected application/json', '請使用 application/json', 'application/json が必要です'],
  '上游文档被截断，请稍后重试': ['The source document was truncated. Try again later.', '來源文件遭截斷，請稍後重試', '取得元の文書が途中で切れました。後でもう一度お試しください。'],
  设计参考服务异常: ['Design reference service error', '設計參考服務異常', 'デザインリファレンスのサービスエラー'],
  '需要整数 limit': ['The limit must be an integer', 'limit 必須為整數', 'limit には整数を指定してください'],
  请在图库选择项目目录: ['Select a project directory in the gallery', '請在圖庫選擇專案目錄', 'ギャラリーでプロジェクトフォルダーを選択してください'],
  无效的索引编号: ['Invalid index ID', '無效的索引編號', 'インデックス ID が無効です'],
  索引版本校验失败: ['Index version verification failed', '索引版本驗證失敗', 'インデックスのバージョン検証に失敗しました'],
  当前版本记录无效: ['Invalid current version record', '目前版本記錄無效', '現在のバージョン情報が無効です'],
  请选择已保留的索引版本: ['Select a saved index version', '請選擇已保留的索引版本', '保存済みのインデックスを選択してください'],
  无效的分页参数: ['Invalid pagination parameters', '無效的分頁參數', 'ページ指定が無効です'],
  '未闭合的 YAML 元数据': ['Unclosed YAML front matter', 'YAML 前置資料未結束', 'YAML フロントマターが閉じられていません'],
  'YAML 解析失败': ['YAML parsing failed', 'YAML 解析失敗', 'YAML の解析に失敗しました'],
  元数据必须为映射: ['Metadata must be a mapping', '中繼資料必須為對應表', 'メタデータはマッピング形式で指定してください'],
  无效原文: ['Invalid source document', '無效的原文', '無効な原文'],
  '无效的 Git SHA': ['Invalid Git SHA', '無效的 Git SHA', 'Git SHA が無効です'],
  无效的仓库名称: ['Invalid repository name', '無效的儲存庫名稱', 'リポジトリ名が無効です'],
  'Git blob 校验失败': ['Git blob verification failed', 'Git blob 驗證失敗', 'Git blob の検証に失敗しました'],
  '无效的 Git 文件': ['Invalid Git file', '無效的 Git 檔案', '無効な Git ファイル'],
  索引格式错误: ['Invalid index format', '索引格式錯誤', 'インデックスの形式が正しくありません'],
  索引指纹错误: ['Index fingerprint mismatch', '索引指紋錯誤', 'インデックスのフィンガープリントが一致しません'],
  索引条目错误: ['Invalid index entry', '索引項目錯誤', '無効なインデックス項目'],
  缺失或截断的仓库树: ['Repository tree missing or truncated', '儲存庫樹狀結構遺失或遭截斷', 'リポジトリツリーが欠落しているか途中で切れています'],
  仓库树含重复路径: ['Duplicate path in repository tree', '儲存庫樹狀結構含有重複路徑', 'リポジトリツリー内でパスが重複しています'],
  无效源路径: ['Invalid source path', '無效的來源路徑', 'ソースパスが無効です'],
  需要明确项目目录: ['Specify a project directory', '請指定專案目錄', 'プロジェクトフォルダーを指定してください'],
  请输入项目绝对路径: ['Enter an absolute project path', '請輸入專案的絕對路徑', 'プロジェクトの絶対パスを入力してください'],
  未知偏好操作: ['Unknown preference action', '未知的偏好操作', '不明な設定操作です'],
  随包索引提交与指定版本有差异: ['Bundled index commit differs from the selected version', '內附索引的提交與指定版本相異', '同梱インデックスのコミットが指定バージョンと異なります'],
  已有更新正在执行: ['An update is already running', '已有更新正在執行', '更新がすでに進行中です'],
  无效查询参数: ['Invalid search parameters', '無效的查詢參數', '検索パラメーターが無効です'],
  '无效 slug': ['Invalid slug', '無效的 slug', 'slug が無効です'],
  '请使用检索结果中的精确 slug': ['Use the exact slug from the search results', '請使用搜尋結果中的完整 slug', '検索結果と完全に一致する slug を使ってください'],
  章节不存在: ['Section not found', '找不到章節', 'セクションが見つかりません'],
  本地数据读写失败: ['Failed to read or write local data', '本機資料讀寫失敗', 'ローカルデータの読み書きに失敗しました'],
  '上游响应 HTTP': ['Upstream HTTP response', '上游 HTTP 回應', '取得元の HTTP 応答'],
  缺少提取字段: ['Missing extracted fields', '缺少擷取欄位', '抽出できなかった項目'],
};

export function translateMessage(text, lang) {
  const locale = resolveLocale(lang);
  if (locale === 'zh-CN' || typeof text !== 'string') return text;
  const label = key => lookup(messages, key, locale);
  const reason = text.match(/^(名称匹配|标签匹配|色彩匹配|排版匹配|组件匹配|间距匹配|圆角匹配)「(.+)」$/u);
  if (reason) {
    const value = reason[1] === '标签匹配' ? translateTag(reason[2], locale) : reason[2];
    return label(reason[1]) + (locale === 'en' ? ' “' + value + '”' : '「' + value + '」');
  }
  const warning = text.match(/^已按单行字符串解析 (.+) 中的冒号。$/u);
  if (warning) {
    const key = warning[1];
    if (locale === 'en') return 'Treated the colon in ' + key + ' as part of a single-line string.';
    if (locale === 'ja') return key + ' のコロンを単一行の文字列の一部として解析しました。';
    return '已將 ' + key + ' 中的冒號視為單行字串的一部分。';
  }
  // Translate only recognized prefixes. Keep paths, slugs, fields and codes verbatim.
  const detail = text.match(/^(上游响应 HTTP|缺少提取字段|未知字段|字段无效|YAML 解析失败|无效原文|Git blob 校验失败|无效的 Git 文件|索引条目错误|设计参考服务异常) (.+)$/u);
  return detail ? label(detail[1]) + ' ' + detail[2] : label(text);
}
