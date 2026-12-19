import type { CategoryId } from '../data/tool-meta';
import type { Lang } from './languages';

/**
 * Tool and category names in each language. The tool registry keeps its English
 * names (they are the identifiers used by search, the sitemap and the URLs);
 * these are the display names the interface shows.
 *
 * A slug missing from a language falls back to the English name, so adding a
 * tool never breaks a page in another language.
 */
interface ToolText {
  name: string;
  description: string;
}

interface CategoryText {
  name: string;
  description: string;
}

const arTools: Record<string, ToolText> = {
  'json-formatter': {
    name: 'منسّق JSON',
    description: 'رتّب JSON بمسافات بادئة قابلة للضبط مع التحقق من الصياغة.',
  },
  'json-validator': {
    name: 'مدقّق JSON',
    description: 'تحقّق من صياغة JSON واحصل على خطأ مقروء مع السطر والعمود.',
  },
  'json-minifier': {
    name: 'ضاغط JSON',
    description: 'احذف المسافات الزائدة من JSON دون تغيير القيم أو الأنواع.',
  },
  'json-viewer': {
    name: 'عارض JSON',
    description: 'استعرض JSON كشجرة قابلة للطي مع الأنواع وعدد العناصر.',
  },
  'base64-encoder': {
    name: 'مشفّر وفاكّ Base64',
    description: 'حوّل النص إلى Base64 والعكس، بما في ذلك كل أحرف Unicode.',
  },
  'url-encoder': {
    name: 'مشفّر وفاكّ URL',
    description: 'رمّز أجزاء الرابط أو الرابط كاملًا بنسبة مئوية، ثم فكّ الترميز.',
  },
  'html-entity-encoder': {
    name: 'مشفّر كيانات HTML',
    description: 'اهرب أحرف HTML الخاصة وفكّ الكيانات المسمّاة أو الرقمية.',
  },
  'unicode-converter': {
    name: 'محوّل Unicode',
    description: 'حوّل النص إلى نقاط كود Unicode وتسلسلات الهروب، والعكس.',
  },
  'uuid-generator': {
    name: 'مولّد UUID',
    description: 'أنشئ قيم UUID v4 من مصدر آمن تشفيريًا.',
  },
  'password-generator': {
    name: 'مولّد كلمات المرور',
    description: 'أنشئ كلمات مرور قوية بحروف وطول تختارهما.',
  },
  'lorem-ipsum-generator': {
    name: 'مولّد نص بديل',
    description: 'أنشئ فقرات أو جملًا أو كلمات نص بديل.',
  },
  'timestamp-converter': {
    name: 'محوّل الطوابع الزمنية',
    description: 'حوّل طوابع Unix إلى تواريخ والتواريخ إلى طوابع.',
  },
  'color-converter': {
    name: 'محوّل الألوان',
    description: 'حوّل الألوان بين HEX وRGB وHSL ونسخها بالشفافية.',
  },
  'hash-generator': {
    name: 'مولّد التجزئة',
    description: 'أنشئ بصمات SHA-256 وSHA-384 وSHA-512 للنص.',
  },
  'regex-tester': {
    name: 'مختبِر التعابير النمطية',
    description: 'اختبر تعبيرًا نمطيًا على نص وافحص كل تطابق.',
  },
  'sql-formatter': {
    name: 'منسّق SQL',
    description: 'أعد تنسيق استعلامات SQL بكلمات مفتاحية ومسافات بادئة موحّدة.',
  },
  'mongodb-objectid-decoder': {
    name: 'فاكّ MongoDB ObjectId',
    description: 'فكّ ObjectId إلى طابعه الزمني وأجزاء الجهاز والعدّاد.',
  },
  'sql-explainer': {
    name: 'شارح استعلام SQL',
    description: 'قسّم جملة SELECT إلى بنودها واشرح وظيفة كل جزء.',
  },
  'cron-generator': {
    name: 'مولّد تعبيرات Cron',
    description: 'أنشئ جداول cron بخمسة حقول وتحقّق منها بلغة واضحة.',
  },
  'file-permissions-calculator': {
    name: 'حاسبة صلاحيات الملفات',
    description: 'حوّل بين صيغة chmod الرقمية والرمزية للصلاحيات.',
  },
  'nginx-config-helper': {
    name: 'مساعد إعداد Nginx',
    description: 'أنشئ قوالب server block للمواقع الثابتة والوسائط وHTTPS.',
  },
  'linux-command-reference': {
    name: 'مرجع أوامر Linux',
    description: 'ابحث في أوامر Linux الشائعة وخياراتها وأمثلتها الآمنة.',
  },
  'jwt-decoder': {
    name: 'فاكّ JWT',
    description: 'فكّ ترويسة JWT وحمولته وتحقّق من انتهاء صلاحيته.',
  },
  'password-strength-checker': {
    name: 'فاحص قوة كلمة المرور',
    description: 'قدّر قوة كلمة المرور من الطول والتنوّع والأنماط الشائعة.',
  },
  'security-headers-reference': {
    name: 'مرجع ترويسات الأمان',
    description: 'افهم CSP وHSTS وخيارات الإطار وسياسة المُحيل وسياسة الأذونات.',
  },
  'hash-identifier': {
    name: 'محدّد نوع التجزئة',
    description: 'خمّن خوارزمية التجزئة المحتملة من طول البصمة وصيغتها.',
  },
  'url-parser': {
    name: 'محلّل URL',
    description: 'قسّم الرابط إلى بروتوكول ومضيف ومنفذ ومسار ومعاملات وجزء.',
  },
  'dns-lookup': {
    name: 'استعلام DNS',
    description: 'استعلم عن سجلات A وAAAA وCNAME وMX وTXT وNS وSOA وCAA لنطاق.',
  },
  'ip-lookup': {
    name: 'استعلام IP',
    description: 'افحص عنوان IPv4 أو IPv6 ومعلومات شبكته العامة.',
  },
  'http-headers-checker': {
    name: 'فاحص ترويسات HTTP',
    description: 'افحص ترويسات الاستجابة التي يعيدها رابط، بما فيها ترويسات الأمان.',
  },
  'ssl-certificate-checker': {
    name: 'فاحص شهادة SSL/TLS',
    description: 'اقرأ جهة إصدار الشهادة وموضوعها وتواريخ صلاحيتها.',
  },
  'my-public-ip': {
    name: 'عنوان IP العام',
    description: 'اعرض عنوان IP العام الذي يستخدمه اتصالك.',
  },
};

const zhTools: Record<string, ToolText> = {
  'json-formatter': {
    name: 'JSON 格式化',
    description: '按可配置的缩进美化 JSON，并校验语法。',
  },
  'json-validator': {
    name: 'JSON 校验',
    description: '检查 JSON 语法，并给出带行号和列号的可读错误。',
  },
  'json-minifier': { name: 'JSON 压缩', description: '删除 JSON 中的空白，不改变任何值或类型。' },
  'json-viewer': {
    name: 'JSON 查看器',
    description: '以可折叠的树形结构浏览 JSON，显示类型和节点数量。',
  },
  'base64-encoder': {
    name: 'Base64 编码解码',
    description: '在文本与 Base64 之间互转，完整支持 Unicode。',
  },
  'url-encoder': {
    name: 'URL 编码解码',
    description: '对 URL 组成部分或整个 URL 做百分号编码，再解码回来。',
  },
  'html-entity-encoder': {
    name: 'HTML 实体编码',
    description: '转义 HTML 特殊字符，并解码命名或数字实体。',
  },
  'unicode-converter': {
    name: 'Unicode 转换',
    description: '在文本与 Unicode 码点、转义序列之间互转。',
  },
  'uuid-generator': { name: 'UUID 生成器', description: '用密码学安全的随机源生成 UUID v4。' },
  'password-generator': { name: '密码生成器', description: '按你选择的字符和长度生成强密码。' },
  'lorem-ipsum-generator': { name: '占位文本生成器', description: '生成占位段落、句子或单词。' },
  'timestamp-converter': { name: '时间戳转换', description: '在 Unix 时间戳与日期之间互转。' },
  'color-converter': {
    name: '颜色转换',
    description: '在 HEX、RGB、HSL 及其带透明度版本之间转换颜色。',
  },
  'hash-generator': {
    name: '哈希生成器',
    description: '生成文本的 SHA-256、SHA-384 和 SHA-512 摘要。',
  },
  'regex-tester': { name: '正则测试', description: '用文本测试正则表达式，并检查每一处匹配。' },
  'sql-formatter': {
    name: 'SQL 格式化',
    description: '用一致的关键字、缩进和换行重新排版 SQL 查询。',
  },
  'mongodb-objectid-decoder': {
    name: 'MongoDB ObjectId 解码',
    description: '把 ObjectId 拆解为时间戳、机器和计数器部分。',
  },
  'sql-explainer': {
    name: 'SQL 查询解释',
    description: '把 SELECT 语句拆成分句，解释每一部分的作用。',
  },
  'cron-generator': {
    name: 'Cron 表达式生成器',
    description: '用清晰的语言构建并校验五字段 cron 计划。',
  },
  'file-permissions-calculator': {
    name: '文件权限计算器',
    description: '在 chmod 数字与符号表示法之间互转。',
  },
  'nginx-config-helper': {
    name: 'Nginx 配置助手',
    description: '为静态站点、反向代理和 HTTPS 生成 server 块模板。',
  },
  'linux-command-reference': {
    name: 'Linux 命令参考',
    description: '搜索常用 Linux 命令、参数和安全示例。',
  },
  'jwt-decoder': { name: 'JWT 解码', description: '解码 JWT 的头部和载荷，并检查是否过期。' },
  'password-strength-checker': {
    name: '密码强度检查',
    description: '根据长度、字符多样性和常见模式估算密码强度。',
  },
  'security-headers-reference': {
    name: '安全响应头参考',
    description: '理解 CSP、HSTS、frame options、referrer policy 和 permissions policy。',
  },
  'hash-identifier': {
    name: '哈希类型识别',
    description: '根据摘要的长度和格式推测可能的哈希算法。',
  },
  'url-parser': {
    name: 'URL 解析',
    description: '把 URL 拆成协议、主机、端口、路径、查询参数和片段。',
  },
  'dns-lookup': {
    name: 'DNS 查询',
    description: '查询域名的 A、AAAA、CNAME、MX、TXT、NS、SOA 和 CAA 记录。',
  },
  'ip-lookup': { name: 'IP 查询', description: '查看 IPv4 或 IPv6 地址及其公网网络信息。' },
  'http-headers-checker': {
    name: 'HTTP 响应头检查',
    description: '检查 URL 返回的响应头，包括安全响应头。',
  },
  'ssl-certificate-checker': {
    name: 'SSL/TLS 证书检查',
    description: '读取证书的签发者、主体和有效期。',
  },
  'my-public-ip': { name: '我的公网 IP', description: '显示你的连接正在使用的公网 IP 地址。' },
};

const arCategories: Record<CategoryId, CategoryText> = {
  database: {
    name: 'قواعد البيانات',
    description: 'تنسيق SQL، وتحليل الاستعلامات، وفكّ MongoDB ObjectId.',
  },
  linux: { name: 'Linux', description: 'جداول cron، وصلاحيات الملفات، وNginx، ومرجع الأوامر.' },
  security: {
    name: 'الأمان',
    description: 'فحص JWT، وقوة كلمات المرور، وتحديد أنواع التجزئة، ومرجع الترويسات.',
  },
  web: {
    name: 'الويب والشبكة',
    description: 'تحليل URL، واستعلامات DNS وIP وترويسات HTTP وشهادات TLS.',
  },
  json: { name: 'JSON', description: 'نسّق JSON وتحقّق منه واضغطه واستكشفه.' },
  encoding: { name: 'الترميز', description: 'Base64 وURL وكيانات HTML وتحويل Unicode.' },
  generators: {
    name: 'المولّدات',
    description: 'UUID وكلمات المرور والتجزئات والألوان والطوابع الزمنية والنص البديل.',
  },
  regex: {
    name: 'التعابير النمطية',
    description: 'اختبر الأنماط وافحص التطابقات ومجموعات الالتقاط.',
  },
};

const zhCategories: Record<CategoryId, CategoryText> = {
  database: { name: '数据库', description: 'SQL 格式化、查询拆解和 MongoDB ObjectId 解码。' },
  linux: { name: 'Linux', description: 'Cron 计划、文件权限、Nginx 和命令参考。' },
  security: { name: '安全', description: 'JWT 检查、密码强度、哈希类型识别和响应头参考。' },
  web: { name: 'Web 与网络', description: 'URL 解析，以及 DNS、IP、HTTP 响应头和 TLS 证书查询。' },
  json: { name: 'JSON', description: '格式化、校验、压缩和浏览 JSON 文档。' },
  encoding: { name: '编码', description: 'Base64、URL、HTML 实体和 Unicode 转换。' },
  generators: { name: '生成器', description: 'UUID、密码、哈希、颜色、时间戳和占位文本。' },
  regex: { name: '正则', description: '测试模式、检查匹配和捕获组。' },
};

const toolText: Record<Lang, Record<string, ToolText>> = {
  en: {},
  ar: arTools,
  zh: zhTools,
};

const categoryText: Record<Lang, Partial<Record<CategoryId, CategoryText>>> = {
  en: {},
  ar: arCategories,
  zh: zhCategories,
};

export function localizedTool(lang: Lang, slug: string, english: ToolText): ToolText {
  return toolText[lang]?.[slug] ?? english;
}

export function localizedCategory(lang: Lang, id: CategoryId, english: CategoryText): CategoryText {
  return categoryText[lang]?.[id] ?? english;
}
