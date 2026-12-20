/**
 * Copy inside the tools themselves, keyed by the English string it replaces.
 *
 * The tools are small and mostly share the same words (Copy, Clear, Load
 * example), so the key is the English text rather than an invented id: a
 * missing translation falls back to English, and the page never shows a blank
 * label. `tr()` in the i18n context looks these up.
 */
export const toolStrings = {
  ar: {
    ObjectId: 'ObjectId',
    Clear: 'مسح',
    '24-character hex id': 'معرّف hex من 24 حرفًا',
    'Structure of an ObjectId': 'تركيب ObjectId',
    '4 bytes': '4 بايت',
    '- seconds since the Unix epoch.': '- ثوانٍ منذ بداية Unix epoch.',
    '5 bytes': '5 بايت',
    '- a random value per process.': '- قيمة عشوائية لكل عملية.',
    '3 bytes': '3 بايت',
    '- an incrementing counter, starting at a random value.':
      '- عدّاد يتزايد، يبدأ من قيمة عشوائية.',
    Decoded: 'مفكوك',
    'Timestamp (UTC)': 'الطابع الزمني (UTC)',
    'Local time': 'التوقيت المحلي',
    'Unix seconds': 'ثواني Unix',
    Counter: 'العدّاد',
    'Random value': 'قيمة عشوائية',
    Hex: 'Hex',
    'Copy ISO date': 'انسخ تاريخ ISO',
    'The timestamp is accurate to the second and records when the id was generated. That is usually when the document was inserted, but not guaranteed: an id can be generated earlier and written later, or provided by the client.':
      'الطابع الزمني دقيق إلى الثانية ويسجّل وقت إنشاء المعرّف. هذا عادةً وقت إدخال المستند، لكنه ليس مضمونًا: يمكن إنشاء المعرّف قبل ذلك وكتابته لاحقًا، أو أن يوفّره العميل.',
    'Paste an ObjectId to decode its timestamp and parts.':
      'الصق ObjectId لفكّ طابعه الزمني وأجزائه.',
    'SQL query': 'استعلام SQL',
    'Nothing is executed and no database is contacted. This is a reading aid for understanding a query, not an execution plan.':
      'لا شيء يُنفَّذ ولا تُستدعى أي قاعدة بيانات. هذه أداة قراءة لفهم الاستعلام، وليست خطة تنفيذ.',
    'No recognised SQL clause was found in this text.': 'لم يُعثر على بند SQL معروف في هذا النص.',
    Breakdown: 'التفصيل',
    'Paste a query to see its clauses explained.': 'الصق استعلامًا لترى بنوده مشروحة.',
    'Tables referenced:': 'الجداول المشار إليها:',
    'Logical execution order': 'ترتيب التنفيذ المنطقي',
    'SQL input': 'مدخل SQL',
    'Load example': 'حمّل مثالًا',
    Indent: 'المسافة البادئة',
    'Uppercase keywords': 'كلمات مفتاحية بحروف كبيرة',
    'String literals, quoted identifiers and comments are preserved exactly. The formatter does not validate SQL: it reformats the tokens it recognises and leaves anything else alone.':
      'النصوص الحرفية والمعرّفات بين علامات الاقتباس والتعليقات تبقى كما هي. المنسّق لا يتحقق من صحة SQL: يعيد تنسيق ما يتعرّف عليه من رموز ويترك الباقي كما هو.',
    Formatted: 'منسّق',
    Copy: 'نسخ',
    'Formatted SQL appears here.': 'تظهر SQL المنسّقة هنا.',
    'Formatted SQL': 'SQL منسّقة',
    lines: 'سطر',
    Direction: 'الاتجاه',
    Input: 'الإدخال',
    'Base64 is an encoding, not encryption: anyone can decode it. It is also a text format, so binary files are usually encoded in a different way for transport.':
      'Base64 ترميز وليس تشفيرًا: أي شخص يستطيع فكّه. وهو أيضًا صيغة نصية، لذا تُرمَّز الملفات الثنائية عادةً بطريقة أخرى للنقل.',
    'Use the output as the new input and reverse the direction':
      'استخدم النتيجة كمدخل جديد واعكس الاتجاه',
    Swap: 'عكس',
    'The converted value appears here.': 'تظهر القيمة المحوّلة هنا.',
    Output: 'النتيجة',
    characters: 'حرف',
    'Escape quotes': 'هروب علامات الاقتباس',
    'named entities plus decimal and hexadecimal numeric entities are supported. Unknown entities are left exactly as they are and listed below.':
      'الكيانات المسمّاة والرقمية العشرية والست عشرية مدعومة. الكيانات غير المعروفة تُترك كما هي وتُدرج أدناه.',
    'entity or entities were not recognised and were left unchanged:':
      'كيان أو كيانات لم يتم التعرف عليها وتركت دون تغيير:',
    Conversion: 'التحويل',
    'code points': 'نقاط الكود',
    'Code points are shown as U+XXXX. Characters above U+FFFF, such as emoji, need a surrogate pair in JavaScript, which the escape output shows as two \\u sequences.':
      'تظهر نقاط الكود بصيغة U+XXXX. الأحرف فوق U+FFFF، مثل الإيموجي، تحتاج زوجًا بديلًا في JavaScript، ويعرضه مخرج الهروب كتسلسلي \\u.',
    Scope: 'النطاق',
    'Input colour': 'لون الإدخال',
    'Any supported format': 'أي صيغة مدعومة',
    Conversions: 'التحويلات',
    'Contrast with white:': 'التباين مع الأبيض:',
    'Contrast with black:': 'التباين مع الأسود:',
    'WCAG AA asks for 4.5:1 for normal text and 3:1 for large text. The ratios above use the standard relative luminance formula.':
      'معيار WCAG AA يطلب 4.5:1 للنص العادي و3:1 للنص الكبير. النسب أعلاه تستخدم صيغة الإضاءة النسبية القياسية.',
    'Enter a valid colour to see every format.': 'أدخل لونًا صحيحًا لعرض كل الصيغ.',
    'Text to hash': 'النص المطلوب تجزئته',
    'Paste the text to hash': 'الصق النص المطلوب تجزئته',
    Algorithm: 'الخوارزمية',
    'SHA-256 computes all three digests': 'SHA-256 يحسب البصمات الثلاث',
    Digests: 'البصمات',
    'Digests appear here after you press Hash.': 'تظهر البصمات هنا بعد الضغط على «تجزئة».',
    'Hashing is one-way: it cannot be reversed. It is not encryption, and a bare hash is not a safe way to store passwords; use bcrypt, scrypt or Argon2 for that.':
      'التجزئة في اتجاه واحد: لا يمكن عكسها. وهي ليست تشفيرًا، والبصمة وحدها ليست طريقة آمنة لتخزين كلمات المرور؛ استخدم bcrypt أو scrypt أو Argon2 لذلك.',
    Options: 'خيارات',
    Unit: 'الوحدة',
    'How many': 'الكمية',
    'Start with Lorem ipsum': 'ابدأ بـ Lorem ipsum',
    Generate: 'توليد',
    'Press Generate.': 'اضغط «توليد».',
    'Generated text': 'النص المولّد',
    'characters. Placeholder text only: replace it before publishing.':
      'حرف. نص بديل فقط: استبدله قبل النشر.',
    Length: 'الطول',
    Uppercase: 'حروف كبيرة',
    Lowercase: 'حروف صغيرة',
    Numbers: 'أرقام',
    Symbols: 'رموز',
    'Exclude ambiguous characters': 'استبعد الأحرف المتشابهة',
    'Estimated entropy:': 'الإنتروبيا المقدّرة:',
    bits: 'بت',
    'possible characters)': 'حرفًا ممكنًا)',
    'Generated passwords': 'كلمات المرور المولّدة',
    'Copy all': 'انسخ الكل',
    'Choose your options and press Generate.': 'اختر خياراتك واضغط «توليد».',
    'Copy password': 'انسخ كلمة المرور',
    'Generated with crypto.getRandomValues and never stored, logged or sent anywhere. Save it in a password manager before closing this page.':
      'مولّدة بـ crypto.getRandomValues وغير محفوظة ولا مسجّلة ولا مرسلة إلى أي مكان. احفظها في مدير كلمات مرور قبل إغلاق الصفحة.',
    'Unix timestamp to date': 'طابع Unix إلى تاريخ',
    Now: 'الآن',
    Timestamp: 'الطابع الزمني',
    UTC: 'UTC',
    Day: 'اليوم',
    'Local time (': 'التوقيت المحلي (',
    'ISO 8601': 'ISO 8601',
    'relative to now.': 'بالنسبة إلى الآن.',
    'Date to timestamp': 'تاريخ إلى طابع زمني',
    'Date and time': 'التاريخ والوقت',
    "Interpreted in your browser's time zone (": 'يُفسَّر بتوقيت متصفحك (',
    Seconds: 'ثوانٍ',
    'Copy seconds': 'انسخ الثواني',
    Milliseconds: 'مللي ثانية',
    'Copy milliseconds': 'انسخ المللي ثانية',
    'UTC:': 'UTC:',
    'Generate UUIDs': 'توليد UUID',
    '1 to 500 at a time': 'من 1 إلى 500 في المرة',
    generated: 'مولّد',
    'Copy UUID': 'انسخ UUID',
    'Validate a UUID': 'تحقّق من UUID',
    UUID: 'UUID',
    Status: 'الحالة',
    Version: 'الإصدار',
    Variant: 'النوع',
    'Paste a UUID to check its structure, version and variant.':
      'الصق UUID لفحص بنيته وإصداره ونوعه.',
    'What is a version 4 UUID?': 'ما هو UUID الإصدار 4؟',
    'A 128-bit identifier built from 122 random bits, with fixed bits marking the version (4) and the RFC 4122 variant. Generated here with crypto.randomUUID or crypto.getRandomValues, so the values are suitable for identifiers. They are not secret, so do not use one as a password or a bearer token.':
      'معرّف 128 بت مبني من 122 بت عشوائية، مع بتات ثابتة تحدد الإصدار (4) ونوع RFC 4122. يُولَّد هنا بـ crypto.randomUUID أو crypto.getRandomValues، فالقيم صالحة كمعرّفات. لكنها ليست سرية، فلا تستخدمها كلمة مرور أو توكن وصول.',
    'JSON input': 'مدخل JSON',
    'Paste JSON here, for example {"hello":"world"}': 'الصق JSON هنا، مثل {"hello":"world"}',
    '2 spaces': 'مسافتان',
    '4 spaces': '4 مسافات',
    '8 spaces': '8 مسافات',
    Tab: 'Tab',
    'Sort keys alphabetically': 'رتّب المفاتيح أبجديًا',
    'Formatted JSON': 'JSON منسّق',
    'Formatted JSON appears here as you type.': 'تظهر JSON المنسّقة هنا أثناء الكتابة.',
    'Formatted output': 'المخرج المنسّق',
    Minified: 'مضغوط',
    'Minified JSON appears here.': 'تظهر JSON المضغوطة هنا.',
    'Minified output': 'المخرج المضغوط',
    Original: 'الأصل',
    Saved: 'محفوظ',
    'JSON to validate': 'JSON المطلوب التحقق منه',
    'Validation happens as you type. Nothing is sent anywhere: the check runs in this page.':
      'التحقق يحدث أثناء الكتابة. لا شيء يُرسل إلى أي مكان: الفحص يجري في هذه الصفحة.',
    Result: 'النتيجة',
    'Paste a JSON document to see whether it parses.': 'الصق مستند JSON لترى هل يُحلَّل أم لا.',
    'Valid JSON': 'JSON صحيح',
    'Root type': 'نوع الجذر',
    Size: 'الحجم',
    Depth: 'العمق',
    'Invalid JSON': 'JSON غير صحيح',
    Line: 'السطر',
    Column: 'العمود',
    'Common causes: a trailing comma, single quotes instead of double quotes, an unquoted key, or a comment. JSON does not allow any of them.':
      'أسباب شائعة: فاصلة زائدة في النهاية، أو علامات اقتباس مفردة بدل المزدوجة، أو مفتاح بلا اقتباس، أو تعليق. JSON لا يسمح بأي منها.',
    'Load tree': 'حمّل الشجرة',
    Tree: 'الشجرة',
    'Expand all': 'افتح الكل',
    'Collapse all': 'اطوِ الكل',
    'Load a document to explore it as a tree.': 'حمّل مستندًا لاستكشافه كشجرة.',
    'Build an expression': 'ابنِ تعبيرًا',
    'Copy expression': 'انسخ التعبير',
    'Common presets': 'قوالب شائعة',
    'Check an existing expression': 'افحص تعبيرًا موجودًا',
    'Cron expression': 'تعبير Cron',
    'Valid five-field expression': 'تعبير صحيح من خمسة حقول',
    Examples: 'أمثلة',
    'Find a command': 'ابحث عن أمر',
    'Search by command or task, for example chmod or find files':
      'ابحث بالأمر أو المهمة، مثل chmod أو find files',
    'Search commands': 'ابحث في الأوامر',
    commands: 'أمر',
    'Copy command': 'انسخ الأمر',
    'No command matches that search. Try a shorter word.':
      'لا يوجد أمر يطابق هذا البحث. جرّب كلمة أقصر.',
    Configuration: 'الإعداد',
    Scenario: 'الحالة',
    'Static site (HTTP)': 'موقع ثابت (HTTP)',
    'Reverse proxy (HTTP)': 'وسيط عكسي (HTTP)',
    'HTTPS with redirect (static)': 'HTTPS مع تحويل (ثابت)',
    Domain: 'النطاق',
    'The host name only, without https:// or a path.': 'اسم المضيف فقط، بدون https:// أو مسار.',
    'Upstream address': 'عنوان الخدمة الخلفية',
    Port: 'المنفذ',
    'Document root': 'جذر المستندات',
    'Max upload size': 'أقصى حجم للرفع',
    'Redirect www to the bare domain': 'حوّل www إلى النطاق المجرّد',
    'Add security headers': 'أضف ترويسات الأمان',
    'Generated server block': 'server block المولّد',
    'Nginx configuration': 'إعداد Nginx',
    'This is a starting template, not a tested configuration. Certificates, upstream health and file ownership depend on your server, so run':
      'هذا قالب بداية لا إعداد مختبر. الشهادات وسلامة الخدمة الخلفية وملكية الملفات تعتمد على سيرفرك، فشغّل',
    'before reloading.': 'قبل إعادة التحميل.',
    'Fix the domain on the left and the configuration appears here. Nothing is generated from a name that cannot work.':
      'صحّح النطاق على اليسار فيظهر الإعداد هنا. لا يُولَّد شيء من اسم لا يمكن أن يعمل.',
    Permissions: 'الصلاحيات',
    Reset: 'إعادة ضبط',
    Who: 'لمن',
    Digit: 'رقم',
    setuid: 'setuid',
    setgid: 'setgid',
    'sticky bit': 'sticky bit',
    Octal: 'Octal',
    'Copy octal': 'انسخ Octal',
    Symbolic: 'رمزي',
    'Copy symbolic': 'انسخ الرمزي',
    chmod: 'chmod',
    path: 'المسار',
    'Convert a mode': 'حوّل الصلاحية',
    'Octal mode': 'صلاحية Octal',
    'Use these permissions': 'استخدم هذه الصلاحيات',
    'Symbolic mode': 'الصلاحية الرمزية',
    'Common modes': 'صلاحيات شائعة',
    Pattern: 'النمط',
    Test: 'اختبار',
    'Regular expression pattern': 'تعبير نمطي',
    example: 'مثال',
    'Test text': 'نص الاختبار',
    'Paste the text to test the pattern against': 'الصق النص لاختبار النمط عليه',
    '/ 100,000 characters': '/ 100,000 حرف',
    'The pattern took longer than 2 seconds and was stopped. That usually means catastrophic backtracking; simplify nested quantifiers such as (a+)+.':
      'استغرق النمط أكثر من ثانيتين فأُوقف. هذا يعني عادةً تراجعًا كارثيًا؛ بسّط الكميات المتداخلة مثل (a+)+.',
    'Enter a pattern and press Test.': 'أدخل نمطًا واضغط «اختبار».',
    'Highlighted matches': 'التطابقات المظللة',
    'No matches.': 'لا توجد تطابقات.',
    'Matches (': 'التطابقات (',
    'ms)': 'مللي ثانية)',
    at: 'عند',
    'Groups:': 'المجموعات:',
    'Named:': 'المسمّاة:',
    Hash: 'التجزئة',
    'Paste a hash digest, a crypt-format string such as $2b$12$... or a hex value. Nothing is cracked or looked up online.':
      'الصق بصمة تجزئة، أو نصًا بصيغة crypt مثل $2b$12$...، أو قيمة hex. لا شيء يُكسر أو يُبحث عنه عبر الإنترنت.',
    'Possible algorithms': 'الخوارزميات المحتملة',
    'Paste a hash to see which algorithms could produce it.':
      'الصق بصمة لترى أي الخوارزميات قد تنتجها.',
    'Length:': 'الطول:',
    'No common algorithm matches this length. It may be a truncated digest, a custom format, or not a hash at all.':
      'لا توجد خوارزمية شائعة تطابق هذا الطول. قد تكون بصمة مقتطعة أو صيغة مخصّصة أو ليست بصمة أصلًا.',
    'Length narrows the field but never proves the algorithm: several algorithms produce the same output size, and a salt or pepper changes the value without changing the length.':
      'الطول يضيّق الاحتمالات لكنه لا يثبت الخوارزمية: عدة خوارزميات تنتج نفس الحجم، والملح يغيّر القيمة دون تغيير الطول.',
    Token: 'التوكن',
    JWT: 'JWT',
    'Paste a JSON Web Token (header.payload.signature)':
      'الصق JSON Web Token (header.payload.signature)',
    'Decoding is not verification': 'الفكّ ليس تحقّقًا',
    'This page only decodes the Base64URL parts. It does not check the signature, so a token that decodes cleanly can still be forged or tampered with. Never trust a token because it looks valid here.':
      'هذه الصفحة تفكّ أجزاء Base64URL فقط. لا تتحقق من التوقيع، فالتوكن الذي يُفكّ بنظافة قد يكون مزوّرًا أو معدّلًا. لا تثق بتوكن لأنه يبدو صحيحًا هنا.',
    'Paste a token to see its header and payload.': 'الصق توكنًا لترى ترويسته وحمولته.',
    Expires: 'ينتهي',
    Header: 'الترويسة',
    'Copy header': 'انسخ الترويسة',
    Payload: 'الحمولة',
    'Copy payload': 'انسخ الحمولة',
    'Signature (not verified):': 'التوقيع (غير محقَّق منه):',
    Password: 'كلمة المرور',
    'Type a password': 'اكتب كلمة المرور',
    'Type the password to test': 'اكتب كلمة المرور لاختبارها',
    '- about': '- نحو',
    'bits of entropy (estimate)': 'بت من الإنتروبيا (تقدير)',
    'The check runs in this page. The password is never stored, logged or sent anywhere.':
      'الفحص يجري في هذه الصفحة. كلمة المرور لا تُحفظ ولا تُسجَّل ولا تُرسل إلى أي مكان.',
    Checks: 'الفحوص',
    Suggestions: 'الاقتراحات',
    'This is a heuristic, not a guarantee. A password that scores well here can still be weak if it is reused or has appeared in a breach.':
      'هذا تقدير لا ضمان. كلمة مرور تحصل على درجة جيدة هنا قد تبقى ضعيفة إن أُعيد استخدامها أو ظهرت في تسريب.',
    'Find a header': 'ابحث عن ترويسة',
    'Search headers, for example CSP or frame': 'ابحث في الترويسات، مثل CSP أو frame',
    'Search headers': 'ابحث في الترويسات',
    Example: 'مثال',
    'Copy example': 'انسخ المثال',
    'Protects against:': 'يحمي من:',
    'No header matches that search.': 'لا توجد ترويسة تطابق هذا البحث.',
    'Domain name': 'اسم النطاق',
    'Record type': 'نوع السجل',
    'Browsers cannot make DNS queries, so the lookup goes through our endpoint to a DNS-over-HTTPS resolver (Google Public DNS, with Cloudflare as a fallback). Only the domain and record type are sent.':
      'المتصفحات لا تستطيع تنفيذ استعلامات DNS، لذا يمر الاستعلام عبر نقطتنا إلى محلّل DNS-over-HTTPS (Google Public DNS، وCloudflare كبديل). يُرسل النطاق ونوع السجل فقط.',
    Records: 'السجلات',
    'Asking the resolver...': 'جارٍ سؤال المحلّل...',
    'record(s)': 'سجل',
    Name: 'الاسم',
    Type: 'النوع',
    TTL: 'TTL',
    Value: 'القيمة',
    'Authority section': 'قسم السلطة',
    'Enter a domain and pick a record type.': 'أدخل نطاقًا واختر نوع السجل.',
    'URL to check': 'الرابط المطلوب فحصه',
    'A bare host name is upgraded to https. Only http and https are accepted.':
      'اسم مضيف مجرّد يُرفَع إلى https. يُقبل http وhttps فقط.',
    "Your browser cannot read another site's response headers, so our server makes the request and returns only the status line and headers. The page body is never downloaded, cookie values are never returned (only their names), and private or internal addresses are refused.":
      'متصفحك لا يستطيع قراءة ترويسات موقع آخر، لذا ينفّذ سيرفرنا الطلب ويعيد سطر الحالة والترويسات فقط. جسم الصفحة لا يُنزَّل أبدًا، وقيم الكوكيز لا تُعاد (أسماءها فقط)، والعناوين الخاصة والداخلية تُرفض.',
    Response: 'الاستجابة',
    'Requesting the URL from our server...': 'جارٍ طلب الرابط من سيرفرنا...',
    'Redirect chain': 'سلسلة التحويلات',
    'Security headers': 'ترويسات الأمان',
    'None of the common security headers are set on this response.':
      'لا توجد أي من ترويسات الأمان الشائعة في هذه الاستجابة.',
    'Not set:': 'غير مضبوطة:',
    'Cookies set (names only):': 'الكوكيز المضبوطة (الأسماء فقط):',
    All: 'كل',
    headers: 'الترويسات',
    'Enter a URL to see the headers it returns.': 'أدخل رابطًا لترى الترويسات التي يعيدها.',
    'IP address': 'عنوان IP',
    'IPv4 or IPv6 address': 'عنوان IPv4 أو IPv6',
    'IPv4 and IPv6 are both accepted. The address is validated before anything is sent.':
      'يُقبل IPv4 وIPv6. يُتحقق من العنوان قبل إرسال أي شيء.',
    'The address you enter is sent to a public IP information service (ipwho.is, with ip-api.com as a fallback) and nothing else is. The service is named under the result so you know where the answer came from.':
      'العنوان الذي تدخله يُرسل إلى خدمة معلومات IP عامة (ipwho.is، وip-api.com كبديل) ولا شيء غير ذلك. الخدمة مذكورة تحت النتيجة لتعرف مصدر الإجابة.',
    'Network information': 'معلومات الشبكة',
    'Asking the IP information service...': 'جارٍ سؤال خدمة معلومات IP...',
    'Geolocation is approximate. It usually points at a city or an ISP, never at a street address, and it is often wrong for mobile networks and VPNs.':
      'تحديد الموقع تقريبي. يشير عادةً إلى مدينة أو مزوّد خدمة، لا إلى عنوان شارع، وغالبًا يكون خاطئًا لشبكات الجوال والـVPN.',
    'Enter an IPv4 or IPv6 address to see its public network information.':
      'أدخل عنوان IPv4 أو IPv6 لترى معلومات شبكته العامة.',
    'Your connection': 'اتصالك',
    'This page asks the DevLune endpoint what address your request came from. That is the public address the rest of the internet sees, which may be a router, a mobile network or a VPN, not your device.':
      'تسأل هذه الصفحة نقطة DevLune عن العنوان الذي جاء منه طلبك. هذا هو العنوان العام الذي يراه بقية الإنترنت، وقد يكون راوترًا أو شبكة جوال أو VPN، لا جهازك.',
    'The only thing sent is the request itself. The address is not logged or stored: the endpoint reads it from the connection and returns it in the same response.':
      'الشيء الوحيد المُرسل هو الطلب نفسه. العنوان لا يُسجَّل ولا يُحفظ: النقطة تقرأه من الاتصال وتعيده في نفس الاستجابة.',
    'Public IP': 'IP العام',
    'Reading the address your request came from...': 'جارٍ قراءة العنوان الذي جاء منه طلبك...',
    'Press "Check again" to read your public address.': 'اضغط «تحقّق مرة أخرى» لقراءة عنوانك العام.',
    Host: 'المضيف',
    'Host name': 'اسم المضيف',
    'The host name only. Port 443 is always used.': 'اسم المضيف فقط. المنفذ 443 يُستخدم دائمًا.',
    'Our server opens a real TLS connection to the host and reads the certificate it presents. The host name is the only thing sent, and private or internal addresses are refused.':
      'يفتح سيرفرنا اتصال TLS حقيقيًا بالمضيف ويقرأ الشهادة التي يقدّمها. اسم المضيف هو الشيء الوحيد المُرسل، والعناوين الخاصة والداخلية تُرفض.',
    Certificate: 'الشهادة',
    'Completing the TLS handshake...': 'جارٍ إكمال مصافحة TLS...',
    chain: 'سلسلة',
    hostname: 'اسم المضيف',
    "The chain could not be verified against the server's trust store":
      'تعذّر التحقق من السلسلة مقابل مخزن الثقة في السيرفر',
    '. That can mean a self-signed certificate, a missing intermediate, or an expired root. The details above are still what the server presented.':
      '. قد يعني ذلك شهادة موقّعة ذاتيًا، أو وسيطًا ناقصًا، أو جذرًا منتهيًا. التفاصيل أعلاه هي ما قدّمه السيرفر فعلًا.',
    'Hostname check failed:': 'فشل فحص اسم المضيف:',
    'Chain (': 'السلسلة (',
    'issued by': 'صادرة من',
    'Enter a host name to read its certificate.': 'أدخل اسم مضيف لقراءة شهادته.',
    URL: 'الرابط',
    "Parsing uses the browser's own URL parser, so the components follow the WHATWG URL standard exactly.":
      'التحليل يستخدم محلّل URL في المتصفح نفسه، فالمكوّنات تتبع معيار WHATWG بدقة.',
    Components: 'المكوّنات',
    'Query parameters (': 'معاملات الاستعلام (',
    'This URL has no query parameters.': 'هذا الرابط بلا معاملات استعلام.',
    Key: 'المفتاح',
    'Paste a URL to see its parts.': 'الصق رابطًا لترى أجزاءه.',
    'Runs on our server.': 'المصدر:',
    'source:': 'مللي ثانية ·',
  } as Record<string, string>,
  zh: {
    ObjectId: 'ObjectId',
    Clear: '清空',
    '24-character hex id': '24 位十六进制 id',
    'Structure of an ObjectId': 'ObjectId 的结构',
    '4 bytes': '4 字节',
    '- seconds since the Unix epoch.': '- Unix 纪元以来的秒数。',
    '5 bytes': '5 字节',
    '- a random value per process.': '- 每个进程随机生成的值。',
    '3 bytes': '3 字节',
    '- an incrementing counter, starting at a random value.': '- 自增计数器，起始值是随机的。',
    Decoded: '已解码',
    'Timestamp (UTC)': '时间戳（UTC）',
    'Local time': '本地时间',
    'Unix seconds': 'Unix 秒',
    Counter: '计数器',
    'Random value': '随机值',
    Hex: '十六进制',
    'Copy ISO date': '复制 ISO 日期',
    'The timestamp is accurate to the second and records when the id was generated. That is usually when the document was inserted, but not guaranteed: an id can be generated earlier and written later, or provided by the client.':
      '时间戳精确到秒，记录的是 id 生成的时间。通常就是文档插入的时间，但并不保证：id 可能先生成、后写入，也可能由客户端提供。',
    'Paste an ObjectId to decode its timestamp and parts.':
      '粘贴一个 ObjectId，解码它的时间戳和各部分。',
    'SQL query': 'SQL 查询',
    'Nothing is executed and no database is contacted. This is a reading aid for understanding a query, not an execution plan.':
      '不会执行任何语句，也不会连接任何数据库。这是一个帮助理解查询的阅读工具，不是执行计划。',
    'No recognised SQL clause was found in this text.': '在这段文本里没有找到可识别的 SQL 子句。',
    Breakdown: '拆解',
    'Paste a query to see its clauses explained.': '粘贴一条查询，查看各子句的说明。',
    'Tables referenced:': '涉及的表：',
    'Logical execution order': '逻辑执行顺序',
    'SQL input': 'SQL 输入',
    'Load example': '载入示例',
    Indent: '缩进',
    'Uppercase keywords': '关键字大写',
    'String literals, quoted identifiers and comments are preserved exactly. The formatter does not validate SQL: it reformats the tokens it recognises and leaves anything else alone.':
      '字符串字面量、带引号的标识符和注释都原样保留。格式化器不校验 SQL：它只重排能识别的记号，其他内容保持不变。',
    Formatted: '已格式化',
    Copy: '复制',
    'Formatted SQL appears here.': '格式化后的 SQL 会显示在这里。',
    'Formatted SQL': '格式化后的 SQL',
    lines: '行',
    Direction: '方向',
    Input: '输入',
    'Base64 is an encoding, not encryption: anyone can decode it. It is also a text format, so binary files are usually encoded in a different way for transport.':
      'Base64 是编码，不是加密：任何人都能解码。它也是文本格式，所以二进制文件在传输时通常用别的方式编码。',
    'Use the output as the new input and reverse the direction': '把输出当作新的输入并反转方向',
    Swap: '对调',
    'The converted value appears here.': '转换后的值会显示在这里。',
    Output: '输出',
    characters: '字符',
    'Escape quotes': '转义引号',
    'named entities plus decimal and hexadecimal numeric entities are supported. Unknown entities are left exactly as they are and listed below.':
      '支持命名实体以及十进制和十六进制数字实体。无法识别的实体会原样保留，并列在下方。',
    'entity or entities were not recognised and were left unchanged:':
      '个实体未能识别，已原样保留：',
    Conversion: '转换结果',
    'code points': '码点',
    'Code points are shown as U+XXXX. Characters above U+FFFF, such as emoji, need a surrogate pair in JavaScript, which the escape output shows as two \\u sequences.':
      '码点以 U+XXXX 显示。U+FFFF 以上的字符（例如 emoji）在 JavaScript 中需要代理对，转义输出会显示为两个 \\u 序列。',
    Scope: '范围',
    'Input colour': '输入颜色',
    'Any supported format': '任何支持的格式',
    Conversions: '转换结果',
    'Contrast with white:': '与白色的对比度：',
    'Contrast with black:': '与黑色的对比度：',
    'WCAG AA asks for 4.5:1 for normal text and 3:1 for large text. The ratios above use the standard relative luminance formula.':
      'WCAG AA 要求正文 4.5:1、大字号文本 3:1。上面的比值使用标准的相对亮度公式。',
    'Enter a valid colour to see every format.': '输入有效颜色即可查看所有格式。',
    'Text to hash': '要计算哈希的文本',
    'Paste the text to hash': '粘贴要计算哈希的文本',
    Algorithm: '算法',
    'SHA-256 computes all three digests': 'SHA-256 会计算全部三种摘要',
    Digests: '摘要',
    'Digests appear here after you press Hash.': '按下「计算哈希」后，摘要会显示在这里。',
    'Hashing is one-way: it cannot be reversed. It is not encryption, and a bare hash is not a safe way to store passwords; use bcrypt, scrypt or Argon2 for that.':
      '哈希是单向的，无法还原。它不是加密，单独的哈希也不是保存密码的安全方式；请使用 bcrypt、scrypt 或 Argon2。',
    Options: '选项',
    Unit: '单位',
    'How many': '数量',
    'Start with Lorem ipsum': '以 Lorem ipsum 开头',
    Generate: '生成',
    'Press Generate.': '按「生成」。',
    'Generated text': '生成的文本',
    'characters. Placeholder text only: replace it before publishing.':
      '字符。仅为占位文本：发布前请替换。',
    Length: '长度',
    Uppercase: '大写字母',
    Lowercase: '小写字母',
    Numbers: '数字',
    Symbols: '符号',
    'Exclude ambiguous characters': '排除易混淆字符',
    'Estimated entropy:': '估算熵值：',
    bits: '位',
    'possible characters)': '个可用字符）',
    'Generated passwords': '生成的密码',
    'Copy all': '全部复制',
    'Choose your options and press Generate.': '选择选项后按「生成」。',
    'Copy password': '复制密码',
    'Generated with crypto.getRandomValues and never stored, logged or sent anywhere. Save it in a password manager before closing this page.':
      '使用 crypto.getRandomValues 生成，不会保存、记录或发送到任何地方。关闭页面前请存进密码管理器。',
    'Unix timestamp to date': 'Unix 时间戳转日期',
    Now: '现在',
    Timestamp: '时间戳',
    UTC: 'UTC',
    Day: '星期',
    'Local time (': '本地时间（',
    'ISO 8601': 'ISO 8601',
    'relative to now.': '相对于现在。',
    'Date to timestamp': '日期转时间戳',
    'Date and time': '日期和时间',
    "Interpreted in your browser's time zone (": '按浏览器所在时区解析（',
    Seconds: '秒',
    'Copy seconds': '复制秒',
    Milliseconds: '毫秒',
    'Copy milliseconds': '复制毫秒',
    'UTC:': 'UTC：',
    'Generate UUIDs': '生成 UUID',
    '1 to 500 at a time': '每次 1 到 500 个',
    generated: '已生成',
    'Copy UUID': '复制 UUID',
    'Validate a UUID': '校验 UUID',
    UUID: 'UUID',
    Status: '状态',
    Version: '版本',
    Variant: '变体',
    'Paste a UUID to check its structure, version and variant.':
      '粘贴一个 UUID，检查它的结构、版本和变体。',
    'What is a version 4 UUID?': '什么是版本 4 的 UUID？',
    'A 128-bit identifier built from 122 random bits, with fixed bits marking the version (4) and the RFC 4122 variant. Generated here with crypto.randomUUID or crypto.getRandomValues, so the values are suitable for identifiers. They are not secret, so do not use one as a password or a bearer token.':
      '一个 128 位标识符，由 122 个随机位构成，另有固定位标明版本（4）和 RFC 4122 变体。这里用 crypto.randomUUID 或 crypto.getRandomValues 生成，适合做标识符。它们不是秘密，所以不要当作密码或 bearer token 使用。',
    'JSON input': 'JSON 输入',
    'Paste JSON here, for example {"hello":"world"}': '在此粘贴 JSON，例如 {"hello":"world"}',
    '2 spaces': '2 个空格',
    '4 spaces': '4 个空格',
    '8 spaces': '8 个空格',
    Tab: '制表符',
    'Sort keys alphabetically': '按字母排序键',
    'Formatted JSON': '格式化后的 JSON',
    'Formatted JSON appears here as you type.': '格式化后的 JSON 会在输入时显示在这里。',
    'Formatted output': '格式化输出',
    Minified: '已压缩',
    'Minified JSON appears here.': '压缩后的 JSON 会显示在这里。',
    'Minified output': '压缩输出',
    Original: '原始',
    Saved: '已保存',
    'JSON to validate': '要校验的 JSON',
    'Validation happens as you type. Nothing is sent anywhere: the check runs in this page.':
      '输入时即时校验。不会发送到任何地方：检查就在本页完成。',
    Result: '结果',
    'Paste a JSON document to see whether it parses.': '粘贴一个 JSON 文档，查看它能否解析。',
    'Valid JSON': 'JSON 有效',
    'Root type': '根类型',
    Size: '大小',
    Depth: '深度',
    'Invalid JSON': 'JSON 无效',
    Line: '行',
    Column: '列',
    'Common causes: a trailing comma, single quotes instead of double quotes, an unquoted key, or a comment. JSON does not allow any of them.':
      '常见原因：多余的尾逗号、用单引号代替双引号、键没有加引号，或者出现注释。JSON 都不允许。',
    'Load tree': '载入树',
    Tree: '树',
    'Expand all': '全部展开',
    'Collapse all': '全部折叠',
    'Load a document to explore it as a tree.': '载入文档，以树形结构浏览。',
    'Build an expression': '构建表达式',
    'Copy expression': '复制表达式',
    'Common presets': '常用模板',
    'Check an existing expression': '检查已有表达式',
    'Cron expression': 'Cron 表达式',
    'Valid five-field expression': '有效的五字段表达式',
    Examples: '示例',
    'Find a command': '查找命令',
    'Search by command or task, for example chmod or find files':
      '按命令或任务搜索，例如 chmod 或 find files',
    'Search commands': '搜索命令',
    commands: '条命令',
    'Copy command': '复制命令',
    'No command matches that search. Try a shorter word.': '没有匹配的命令。换个更短的词试试。',
    Configuration: '配置',
    Scenario: '场景',
    'Static site (HTTP)': '静态站点（HTTP）',
    'Reverse proxy (HTTP)': '反向代理（HTTP）',
    'HTTPS with redirect (static)': 'HTTPS 并跳转（静态）',
    Domain: '域名',
    'The host name only, without https:// or a path.': '只填主机名，不带 https:// 或路径。',
    'Upstream address': '上游地址',
    Port: '端口',
    'Document root': '文档根目录',
    'Max upload size': '最大上传大小',
    'Redirect www to the bare domain': '把 www 跳转到裸域名',
    'Add security headers': '添加安全响应头',
    'Generated server block': '生成的 server 块',
    'Nginx configuration': 'Nginx 配置',
    'This is a starting template, not a tested configuration. Certificates, upstream health and file ownership depend on your server, so run':
      '这是一个起步模板，不是经过测试的配置。证书、上游健康和文件属主取决于你的服务器，所以重载前请先运行',
    'before reloading.': '。',
    'Fix the domain on the left and the configuration appears here. Nothing is generated from a name that cannot work.':
      '在左侧填好域名，配置就会出现在这里。无法工作的域名不会生成任何内容。',
    Permissions: '权限',
    Reset: '重置',
    Who: '对象',
    Digit: '数字',
    setuid: 'setuid',
    setgid: 'setgid',
    'sticky bit': '粘滞位',
    Octal: '八进制',
    'Copy octal': '复制八进制',
    Symbolic: '符号表示',
    'Copy symbolic': '复制符号表示',
    chmod: 'chmod',
    path: '路径',
    'Convert a mode': '转换权限',
    'Octal mode': '八进制权限',
    'Use these permissions': '使用这组权限',
    'Symbolic mode': '符号权限',
    'Common modes': '常见权限',
    Pattern: '模式',
    Test: '测试',
    'Regular expression pattern': '正则表达式',
    example: '示例',
    'Test text': '测试文本',
    'Paste the text to test the pattern against': '粘贴用来测试模式的文本',
    '/ 100,000 characters': '/ 100,000 字符',
    'The pattern took longer than 2 seconds and was stopped. That usually means catastrophic backtracking; simplify nested quantifiers such as (a+)+.':
      '模式执行超过 2 秒已被中止。这通常意味着灾难性回溯；请简化 (a+)+ 这类嵌套量词。',
    'Enter a pattern and press Test.': '输入模式后按「测试」。',
    'Highlighted matches': '高亮的匹配',
    'No matches.': '没有匹配。',
    'Matches (': '匹配（',
    'ms)': '毫秒）',
    at: '位置',
    'Groups:': '分组：',
    'Named:': '命名分组：',
    Hash: '哈希',
    'Paste a hash digest, a crypt-format string such as $2b$12$... or a hex value. Nothing is cracked or looked up online.':
      '粘贴哈希摘要、crypt 格式的字符串（如 $2b$12$...）或十六进制值。不会破解，也不会联网查询。',
    'Possible algorithms': '可能的算法',
    'Paste a hash to see which algorithms could produce it.': '粘贴哈希，查看哪些算法可能产生它。',
    'Length:': '长度：',
    'No common algorithm matches this length. It may be a truncated digest, a custom format, or not a hash at all.':
      '没有常见算法符合这个长度。可能是被截断的摘要、自定义格式，或者根本不是哈希。',
    'Length narrows the field but never proves the algorithm: several algorithms produce the same output size, and a salt or pepper changes the value without changing the length.':
      '长度能缩小范围，但永远不能证明算法：多种算法输出同样长度，而加盐会改变数值却不改变长度。',
    Token: '令牌',
    JWT: 'JWT',
    'Paste a JSON Web Token (header.payload.signature)':
      '粘贴 JSON Web Token（header.payload.signature）',
    'Decoding is not verification': '解码不等于验签',
    'This page only decodes the Base64URL parts. It does not check the signature, so a token that decodes cleanly can still be forged or tampered with. Never trust a token because it looks valid here.':
      '本页只解码 Base64URL 部分，不校验签名，所以能干净解码的令牌仍然可能是伪造或被篡改的。不要因为在这里看起来正常就信任它。',
    'Paste a token to see its header and payload.': '粘贴令牌，查看它的头部和载荷。',
    Expires: '过期时间',
    Header: '头部',
    'Copy header': '复制头部',
    Payload: '载荷',
    'Copy payload': '复制载荷',
    'Signature (not verified):': '签名（未校验）：',
    Password: '密码',
    'Type a password': '输入密码',
    'Type the password to test': '输入要测试的密码',
    '- about': '- 约',
    'bits of entropy (estimate)': '位熵（估算）',
    'The check runs in this page. The password is never stored, logged or sent anywhere.':
      '检查在本页完成。密码不会被保存、记录或发送到任何地方。',
    Checks: '检查项',
    Suggestions: '建议',
    'This is a heuristic, not a guarantee. A password that scores well here can still be weak if it is reused or has appeared in a breach.':
      '这只是启发式判断，不是保证。在这里得分不错的密码，如果被重复使用或出现在泄露数据中，依然可能很弱。',
    'Find a header': '查找响应头',
    'Search headers, for example CSP or frame': '搜索响应头，例如 CSP 或 frame',
    'Search headers': '搜索响应头',
    Example: '示例',
    'Copy example': '复制示例',
    'Protects against:': '防护对象：',
    'No header matches that search.': '没有匹配的响应头。',
    'Domain name': '域名',
    'Record type': '记录类型',
    'Browsers cannot make DNS queries, so the lookup goes through our endpoint to a DNS-over-HTTPS resolver (Google Public DNS, with Cloudflare as a fallback). Only the domain and record type are sent.':
      '浏览器无法直接查询 DNS，所以查询会经我们的接口交给 DNS-over-HTTPS 解析器（Google Public DNS，失败时用 Cloudflare）。只发送域名和记录类型。',
    Records: '记录',
    'Asking the resolver...': '正在询问解析器...',
    'record(s)': '条记录',
    Name: '名称',
    Type: '类型',
    TTL: 'TTL',
    Value: '值',
    'Authority section': '权威段',
    'Enter a domain and pick a record type.': '输入域名并选择记录类型。',
    'URL to check': '要检查的 URL',
    'A bare host name is upgraded to https. Only http and https are accepted.':
      '只填主机名会自动升级为 https。只接受 http 和 https。',
    "Your browser cannot read another site's response headers, so our server makes the request and returns only the status line and headers. The page body is never downloaded, cookie values are never returned (only their names), and private or internal addresses are refused.":
      '浏览器无法读取其他网站的响应头，所以由我们的服务器发起请求，只返回状态行和响应头。页面正文从不下载，Cookie 值从不返回（只返回名称），私有和内部地址一律拒绝。',
    Response: '响应',
    'Requesting the URL from our server...': '正在从我们的服务器请求该 URL...',
    'Redirect chain': '跳转链',
    'Security headers': '安全响应头',
    'None of the common security headers are set on this response.':
      '这个响应没有设置任何常见的安全响应头。',
    'Not set:': '未设置：',
    'Cookies set (names only):': '设置的 Cookie（仅名称）：',
    All: '全部',
    headers: '响应头',
    'Enter a URL to see the headers it returns.': '输入 URL，查看它返回的响应头。',
    'IP address': 'IP 地址',
    'IPv4 or IPv6 address': 'IPv4 或 IPv6 地址',
    'IPv4 and IPv6 are both accepted. The address is validated before anything is sent.':
      'IPv4 和 IPv6 都支持。发送任何内容之前都会先校验地址。',
    'The address you enter is sent to a public IP information service (ipwho.is, with ip-api.com as a fallback) and nothing else is. The service is named under the result so you know where the answer came from.':
      '你输入的地址会发送给一个公开的 IP 信息服务（ipwho.is，失败时用 ip-api.com），除此之外不发送任何内容。结果下方会写明是哪个服务，方便你判断答案来源。',
    'Network information': '网络信息',
    'Asking the IP information service...': '正在询问 IP 信息服务...',
    'Geolocation is approximate. It usually points at a city or an ISP, never at a street address, and it is often wrong for mobile networks and VPNs.':
      '地理位置是近似的。通常指向城市或运营商，绝不会是街道地址，而且对移动网络和 VPN 经常不准。',
    'Enter an IPv4 or IPv6 address to see its public network information.':
      '输入 IPv4 或 IPv6 地址，查看它的公网网络信息。',
    'Your connection': '你的连接',
    'This page asks the DevLune endpoint what address your request came from. That is the public address the rest of the internet sees, which may be a router, a mobile network or a VPN, not your device.':
      '本页向 DevLune 接口询问你的请求来自哪个地址。这是互联网其他部分看到的公网地址，可能是路由器、移动网络或 VPN，而不是你的设备。',
    'The only thing sent is the request itself. The address is not logged or stored: the endpoint reads it from the connection and returns it in the same response.':
      '唯一发送的就是请求本身。地址不会被记录或保存：接口从连接中读取，并在同一个响应里返回。',
    'Public IP': '公网 IP',
    'Reading the address your request came from...': '正在读取你的请求来源地址...',
    'Press "Check again" to read your public address.': '按「再检查一次」读取你的公网地址。',
    Host: '主机',
    'Host name': '主机名',
    'The host name only. Port 443 is always used.': '只填主机名。始终使用 443 端口。',
    'Our server opens a real TLS connection to the host and reads the certificate it presents. The host name is the only thing sent, and private or internal addresses are refused.':
      '我们的服务器会与主机建立真实的 TLS 连接，并读取它出示的证书。只发送主机名，私有和内部地址一律拒绝。',
    Certificate: '证书',
    'Completing the TLS handshake...': '正在完成 TLS 握手...',
    chain: '证书链',
    hostname: '主机名校验',
    "The chain could not be verified against the server's trust store":
      '无法用服务器的信任库验证证书链',
    '. That can mean a self-signed certificate, a missing intermediate, or an expired root. The details above are still what the server presented.':
      '。这可能意味着自签名证书、缺少中间证书，或者根证书已过期。上面的详细信息仍是服务器实际出示的内容。',
    'Hostname check failed:': '主机名校验失败：',
    'Chain (': '证书链（',
    'issued by': '签发者',
    'Enter a host name to read its certificate.': '输入主机名，读取它的证书。',
    URL: 'URL',
    "Parsing uses the browser's own URL parser, so the components follow the WHATWG URL standard exactly.":
      '解析使用浏览器自带的 URL 解析器，所以各部分严格遵循 WHATWG URL 标准。',
    Components: '组成部分',
    'Query parameters (': '查询参数（',
    'This URL has no query parameters.': '这个 URL 没有查询参数。',
    Key: '键',
    'Paste a URL to see its parts.': '粘贴 URL，查看它的各个部分。',
    'Runs on our server.': '来源：',
    'source:': '毫秒 ·',
  } as Record<string, string>,
};

/** Copy for the legal pages, keyed by the English sentence it replaces. */
export const legalStrings = {
  ar: {
    'Privacy policy': 'سياسة الخصوصية',
    'Last updated: 20 December 2026': 'آخر تحديث: 20 ديسمبر 2026',
    'The short version': 'باختصار',
    'DevLune has no accounts, and it does not follow you around the web. It counts page views with Vercel Web Analytics, a cookieless counter that records totals rather than people. Most tools process everything in your browser and never send it anywhere. The five network tools are the exception: they send one query to our own endpoint, which answers it and keeps no copy. The only information the site keeps in your own browser is your theme choice, your favourites and a short list of recently opened tools.':
      'DevLune بلا حسابات، ولا يتتبّعك في تنقّلك على الويب. يعدّ زيارات الصفحات بـVercel Web Analytics، وهو عدّاد بلا كوكيز يسجّل إجماليات لا أشخاصًا. معظم الأدوات تعالج كل شيء في متصفحك ولا ترسله إلى أي مكان. أدوات الشبكة الخمس هي الاستثناء: ترسل استعلامًا واحدًا إلى نقطتنا، وهي تجيب عنه ولا تحتفظ بنسخة. المعلومات الوحيدة التي يحفظها الموقع في متصفحك هي اختيار المظهر، والمفضلة، وقائمة قصيرة بالأدوات المفتوحة حديثًا.',
    'What we process': 'ما نعالجه',
    'Tool input, local tools.': 'مدخلات الأدوات المحلية.',
    "Text you paste into a local tool is handled in your browser by that tool's code. It is not transmitted to DevLune and it is not stored.":
      'النص الذي تلصقه في أداة محلية يعالجه كود تلك الأداة داخل متصفحك. لا يُرسل إلى DevLune ولا يُحفظ.',
    'Server-assisted queries.': 'الاستعلامات بمساعدة السيرفر.',
    'Five tools cannot run in a browser on their own: DNS Lookup, IP Lookup, HTTP Headers Checker, SSL/TLS Certificate Checker and My Public IP. For those, the query you enter (a domain, an IP address, a URL or a host name) is sent to a DevLune endpoint at':
      'خمس أدوات لا تستطيع العمل في المتصفح وحدها: DNS Lookup وIP Lookup وHTTP Headers Checker وSSL/TLS Certificate Checker وMy Public IP. في هذه الأدوات يُرسل ما تدخله (نطاق أو عنوان IP أو رابط أو اسم مضيف) إلى نقطة DevLune على',
    'on this domain. The endpoint validates it, refuses loopback, private, link-local and cloud metadata addresses, makes the lookup or connection, and returns the answer. It does not log the query, store it, or tie it to an identifier, and the answer is never cached between visitors.':
      'على هذا النطاق. تتحقق النقطة من المدخل، وترفض عناوين loopback والعناوين الخاصة وlink-local وعناوين بيانات السحابة، وتنفّذ الاستعلام أو الاتصال، وتعيد الإجابة. لا تسجّل الاستعلام ولا تحفظه ولا تربطه بأي معرّف، ولا تُخزَّن الإجابة مؤقتًا بين الزوار.',
    'Local preferences.': 'التفضيلات المحلية.',
    "The site stores three values in your browser's localStorage:":
      'يحفظ الموقع ثلاث قيم في localStorage في متصفحك:',
    '(light, dark or system),': '(فاتح أو داكن أو حسب النظام)،',
    '(the tools you starred) and': '(الأدوات التي أضفتها للمفضلة) و',
    '(up to eight recently opened tools). These are not cookies and they are not sent anywhere.':
      '(حتى ثماني أدوات مفتوحة حديثًا). هذه ليست كوكيز ولا تُرسل إلى أي مكان.',
    'Page views.': 'زيارات الصفحات.',
    'The site counts page views with Vercel Web Analytics. A visit records the page address, the site you arrived from, your approximate location (country and city), your browser, operating system and device type, and the time. Vercel tells visits apart with a temporary hash of the request instead of a cookie, and discards it within 24 hours. The numbers are aggregate: they are not tied to an account, to your IP address or to anything you type into a tool, with one exception. The text you type in the tools directory search box is part of the page address, so it is recorded with that view. There are no advertising scripts, third-party fonts, tracking pixels or social embeds on this site.':
      'يعدّ الموقع زيارات الصفحات بـVercel Web Analytics. تسجّل الزيارة عنوان الصفحة، والموقع الذي وصلت منه، وموقعك التقريبي (البلد والمدينة)، ومتصفحك ونظام تشغيلك ونوع جهازك، والوقت. يميّز Vercel بين الزيارات ببصمة مؤقتة مشتقّة من الطلب بدلًا من كوكي، ويتخلّص منها خلال 24 ساعة. الأرقام إجمالية: لا ترتبط بحساب ولا بعنوان IP ولا بما تكتبه في أي أداة، باستثناء واحد: النص الذي تكتبه في مربع البحث في دليل الأدوات جزء من عنوان الصفحة، فيُسجَّل مع الزيارة. لا توجد في هذا الموقع سكربتات إعلانات، ولا خطوط من طرف ثالث، ولا بكسلات تتبّع، ولا تضمينات شبكات اجتماعية.',
    'External requests': 'الطلبات الخارجية',
    'Local tools contact nothing. The application loads its own JavaScript, CSS and icon files from this domain only, including the page-view script.':
      'الأدوات المحلية لا تتصل بأي جهة. التطبيق يحمّل ملفات JavaScript وCSS والأيقونات الخاصة به من هذا النطاق فقط، بما في ذلك سكربت عدّ الزيارات.',
    'The five server-assisted tools make their requests from our endpoint, not from your browser:':
      'أدوات الشبكة الخمس تنفّذ طلباتها من نقطتنا، لا من متصفحك:',
    'asks Google Public DNS over HTTPS, with Cloudflare as a fallback. The domain and record type are sent.':
      'تسأل Google Public DNS عبر HTTPS، وCloudflare كبديل. يُرسل النطاق ونوع السجل.',
    'asks ipwho.is, with ip-api.com as a fallback. The address you enter is sent.':
      'تسأل ipwho.is، وip-api.com كبديل. يُرسل العنوان الذي تدخله.',
    'contact the host you name directly. Only the URL or host name is used.':
      'تتصل بالمضيف الذي تسمّيه مباشرة. يُستخدم الرابط أو اسم المضيف فقط.',
    'contacts no third party: the address comes from the request itself.':
      'لا تتصل بأي طرف ثالث: العنوان يأتي من الطلب نفسه.',
    'Each tool page repeats this under the input, names the source it used under the result, and the endpoints rate-limit requests per instance to stop abuse.':
      'صفحة كل أداة تكرّر هذا تحت الإدخال، وتذكر المصدر المستخدم تحت النتيجة، والنقاط تحدّ عدد الطلبات لكل نسخة لمنع الإساءة.',
    'Hosting and server logs': 'الاستضافة وسجلات السيرفر',
    "The site is served by Vercel. Like any web host, Vercel processes standard request information such as your IP address, the page requested, the time and your browser's user agent, and may keep short-lived logs for security and abuse prevention. DevLune adds no logging of its own, and the endpoints store nothing they are asked. One honest caveat: those platform logs can include the request URL, and for the five server-assisted tools the query is part of that URL. That is the same kind of record any web request produces, and it is why the input for those tools is limited to a domain, address, URL or host name rather than arbitrary text.":
      'الموقع يُقدَّم عبر Vercel. وكأي مستضيف ويب، تعالج Vercel معلومات الطلب القياسية مثل عنوان IP والصفحة المطلوبة والوقت ومعرّف المتصفح، وقد تحتفظ بسجلات قصيرة الأجل لأغراض الأمان ومنع الإساءة. لا يضيف DevLune أي تسجيل من عنده، والنقاط لا تحفظ شيئًا مما يُطلب منها. وهنا ملاحظة صريحة: تلك السجلات قد تتضمن رابط الطلب، وفي أدوات الشبكة الخمس يكون الاستعلام جزءًا من ذلك الرابط. هذا نفس نوع السجل الذي ينتجه أي طلب ويب، ولهذا يقتصر إدخال تلك الأدوات على نطاق أو عنوان أو رابط أو اسم مضيف، لا على نص حر.',
    'Your control over local data': 'تحكّمك في البيانات المحلية',
    'You can clear everything DevLune stores in two ways: use the "Clear local preferences" button on the tools directory, or clear site data for this domain in your browser settings. Both remove your theme choice, favourites and recent tools immediately. The page-view totals are the only thing kept on a server, and they are not linked to you, so there is nothing else to delete.':
      'يمكنك مسح كل ما يحفظه DevLune بطريقتين: زر «مسح التفضيلات المحلية» في دليل الأدوات، أو مسح بيانات الموقع لهذا النطاق من إعدادات المتصفح. كلاهما يزيل اختيار المظهر والمفضلة والأدوات الحديثة فورًا. إجماليات زيارات الصفحات هي الشيء الوحيد المحفوظ على سيرفر، وهي غير مرتبطة بك، لذا لا يوجد شيء آخر لحذفه.',
    Children: 'الأطفال',
    'DevLune is a developer tool intended for a general professional audience and is not directed at children under 13.':
      'DevLune أداة للمطوّرين موجّهة لجمهور مهني عام، وليست موجّهة للأطفال تحت 13 عامًا.',
    Changes: 'التغييرات',
    'If a future change affects what is processed or stored, this page will be updated before the change ships. The source code for the site is public, so the implementation can be compared with this policy at any time.':
      'إن أثّر تغيير مستقبلي في ما يُعالَج أو يُحفظ، ستُحدَّث هذه الصفحة قبل نشر التغيير. الكود المصدري للموقع منشور، فيمكن مقارنة التنفيذ بهذه السياسة في أي وقت.',
    Contact: 'التواصل',
    "Questions about this policy can go to the project's issue tracker, linked from the":
      'الأسئلة عن هذه السياسة يمكن أن تذهب إلى متتبّع مشكلات المشروع، عبر الرابط في',
    'contact page': 'صفحة التواصل',
    '. The code is at': '. والكود موجود على',
    'Terms of use': 'شروط الاستخدام',
    'Using DevLune': 'استخدام DevLune',
    'DevLune is free to use for personal and commercial work. You do not need an account. You may link to any tool, and you may use the output of a tool in your own projects without attribution.':
      'استخدام DevLune مجاني للأعمال الشخصية والتجارية. لا تحتاج إلى حساب. يمكنك الربط بأي أداة، واستخدام ناتج أي أداة في مشاريعك دون ذكر المصدر.',
    'Provided as is': 'كما هو',
    'The tools are provided "as is", without warranty of any kind, express or implied. Output is produced by deterministic code, but you remain responsible for checking anything you rely on. Do not use a result from this site as the only check on a security decision, a production configuration, a permission change or a legal or financial document.':
      'الأدوات تُقدَّم «كما هي»، دون أي ضمان صريح أو ضمني. الناتج ينتج عن كود محدَّد النتيجة، لكنك تبقى مسؤولًا عن التحقق من أي شيء تعتمد عليه. لا تجعل نتيجة من هذا الموقع هي الفحص الوحيد لقرار أمني أو إعداد إنتاجي أو تغيير صلاحيات أو مستند قانوني أو مالي.',
    'No professional advice': 'لا نصيحة مهنية',
    'The security, Linux, database and networking tools are educational aids. They do not replace testing against your own environment, and they do not constitute security, legal or professional advice.':
      'أدوات الأمان وLinux وقواعد البيانات والشبكة وسائل تعليمية. لا تُغني عن الاختبار في بيئتك، وليست نصيحة أمنية أو قانونية أو مهنية.',
    'Acceptable use': 'الاستخدام المقبول',
    'Do not attempt to disrupt the site or the service that hosts it.':
      'لا تحاول تعطيل الموقع أو الخدمة التي تستضيفه.',
    'Do not use the site to process material you have no right to process.':
      'لا تستخدم الموقع لمعالجة مواد لا يحق لك معالجتها.',
    'Do not present DevLune as your own product or use its name in a way that suggests endorsement.':
      'لا تقدّم DevLune كمنتج لك، ولا تستخدم اسمه بشكل يوحي بتأييده لك.',
    'Open source': 'مفتوح المصدر',
    'The source code is released under the MIT licence at': 'الكود المصدري منشور تحت رخصة MIT على',
    '. The licence governs your use of the code. These terms govern your use of this hosted instance.':
      '. الرخصة تنظّم استخدامك للكود. وهذه الشروط تنظّم استخدامك لهذه النسخة المستضافة.',
    'The tool set and these terms may change as the project develops. Material changes will be reflected on this page with a new date.':
      'قد تتغير الأدوات وهذه الشروط مع تطوّر المشروع. التغييرات الجوهرية ستظهر في هذه الصفحة بتاريخ جديد.',
    license: 'الترخيص',
    'MIT License': 'رخصة MIT',
    'DevLune is open source under the MIT licence. It is one of the most permissive licences available: you can use the code for almost anything, including commercial work, as long as you keep the copyright notice. The full text is below, followed by what it means in plain English.':
      'DevLune مفتوح المصدر تحت رخصة MIT. وهي من أكثر الرخص تسامحًا: يمكنك استخدام الكود في أي شيء تقريبًا، بما في ذلك العمل التجاري، ما دمت تحتفظ بإشعار حقوق النشر. النص الكامل أدناه، ويليه معناه بلغة واضحة.',
    'What it means in practice': 'ماذا يعني عمليًا',
    'You can': 'يمكنك',
    'You must': 'يجب عليك',
    'You do not': 'لست مضطرًا',
    'This paragraph is a summary for convenience, not a substitute for the licence. If the two ever disagree, the licence text below wins.':
      'هذه الفقرة ملخّص للتسهيل وليست بديلًا عن الرخصة. وإن اختلف الاثنان يومًا، فنص الرخصة أدناه هو المرجع.',
    'The full licence': 'الرخصة الكاملة',
    'LICENSE in the repository →': 'ملف LICENSE في المستودع ←',
    "The licence covers the source code. The site's written content, the name and the logo are not part of that grant. See the":
      'الرخصة تغطي الكود المصدري. محتوى الموقع المكتوب والاسم والشعار ليست جزءًا من هذا المنح. راجع',
    'terms of use': 'شروط الاستخدام',
    'for the hosted site and the': 'للموقع المستضاف و',
    'privacy policy': 'سياسة الخصوصية',
    'for what the site stores.': 'لمعرفة ما يحفظه الموقع.',
    'Use the code at work, at home, in a commercial product or in a class.':
      'استخدم الكود في العمل أو في المنزل أو في منتج تجاري أو في فصل دراسي.',
    'Copy it, change it, and build something different with it.':
      'انسخه وعدّله وابنِ به شيئًا مختلفًا.',
    'Ship it inside your own product, including a paid one.':
      'ضمّنه داخل منتجك، بما في ذلك منتج مدفوع.',
    'Publish your modified version, under any licence you like.':
      'انشر نسختك المعدّلة تحت أي رخصة تختارها.',
    'Keep the copyright line and this permission notice in every copy or substantial part of the software you distribute.':
      'احتفظ بسطر حقوق النشر وإشعار الإذن هذا في كل نسخة أو جزء جوهري من البرنامج توزّعه.',
    'Understand that the software comes with no warranty, and the authors are not liable for problems it causes.':
      'اعلم أن البرنامج بلا أي ضمان، وأن المؤلفين غير مسؤولين عن المشكلات التي يسببها.',
    'You do not have to share your changes back, and you do not have to open-source your product.':
      'لست مضطرًا لمشاركة تعديلاتك، ولا لفتح مصدر منتجك.',
    'You do not have to credit DevLune in your interface, only keep the notice in the source you distribute.':
      'لست مضطرًا لذكر DevLune في واجهتك، فقط احتفظ بالإشعار في الكود الذي توزّعه.',
    'You cannot use the DevLune name or logo as your own, because the licence covers the code, not the brand.':
      'لا يمكنك استخدام اسم DevLune أو شعاره كأنه لك، لأن الرخصة تغطي الكود لا العلامة.',
    and: 'و',
  } as Record<string, string>,
  zh: {
    'Privacy policy': '隐私政策',
    'Last updated: 20 December 2026': '最后更新：2026 年 12 月 20 日',
    'The short version': '简述',
    'DevLune has no accounts, and it does not follow you around the web. It counts page views with Vercel Web Analytics, a cookieless counter that records totals rather than people. Most tools process everything in your browser and never send it anywhere. The five network tools are the exception: they send one query to our own endpoint, which answers it and keeps no copy. The only information the site keeps in your own browser is your theme choice, your favourites and a short list of recently opened tools.':
      'DevLune 没有账号系统，也不会在网络上一路跟踪你。它用 Vercel Web Analytics 统计页面浏览量，这是一个不使用 Cookie 的计数器，记录的是总数而不是某个人。大多数工具完全在你的浏览器里处理，不会把内容发送到任何地方。五个网络工具是例外：它们向我们的接口发送一次查询，接口回答后不保留副本。网站保存在你自己浏览器里的信息只有主题选择、收藏，以及一小段最近打开的工具。',
    'What we process': '我们处理哪些内容',
    'Tool input, local tools.': '工具输入，本地工具。',
    "Text you paste into a local tool is handled in your browser by that tool's code. It is not transmitted to DevLune and it is not stored.":
      '你粘贴到本地工具里的文本，由该工具的代码在你的浏览器中处理。不会传送到 DevLune，也不会被保存。',
    'Server-assisted queries.': '服务器辅助的查询。',
    'Five tools cannot run in a browser on their own: DNS Lookup, IP Lookup, HTTP Headers Checker, SSL/TLS Certificate Checker and My Public IP. For those, the query you enter (a domain, an IP address, a URL or a host name) is sent to a DevLune endpoint at':
      '有五个工具无法只在浏览器里运行：DNS Lookup、IP Lookup、HTTP Headers Checker、SSL/TLS Certificate Checker 和 My Public IP。使用它们时，你输入的查询（域名、IP 地址、URL 或主机名）会发送到 DevLune 的接口',
    'on this domain. The endpoint validates it, refuses loopback, private, link-local and cloud metadata addresses, makes the lookup or connection, and returns the answer. It does not log the query, store it, or tie it to an identifier, and the answer is never cached between visitors.':
      '（就在本域名下）。该接口会校验输入，拒绝回环、私有、链路本地和云元数据地址，然后执行查询或建立连接并返回结果。它不记录查询、不保存查询，也不把它与任何标识符关联，结果从不在访客之间缓存。',
    'Local preferences.': '本地偏好设置。',
    "The site stores three values in your browser's localStorage:":
      '网站在你浏览器的 localStorage 中保存三个值：',
    '(light, dark or system),': '（浅色、深色或跟随系统），',
    '(the tools you starred) and': '（你收藏的工具）以及',
    '(up to eight recently opened tools). These are not cookies and they are not sent anywhere.':
      '（最多八个最近打开的工具）。它们不是 Cookie，也不会被发送到任何地方。',
    'Page views.': '页面浏览量。',
    'The site counts page views with Vercel Web Analytics. A visit records the page address, the site you arrived from, your approximate location (country and city), your browser, operating system and device type, and the time. Vercel tells visits apart with a temporary hash of the request instead of a cookie, and discards it within 24 hours. The numbers are aggregate: they are not tied to an account, to your IP address or to anything you type into a tool, with one exception. The text you type in the tools directory search box is part of the page address, so it is recorded with that view. There are no advertising scripts, third-party fonts, tracking pixels or social embeds on this site.':
      '网站用 Vercel Web Analytics 统计页面浏览量。每次访问会记录页面地址、你从哪个站点进来、大致位置（国家和城市）、浏览器、操作系统、设备类型和时间。Vercel 用一个临时的请求哈希而不是 Cookie 来区分访问，并在 24 小时内丢弃该哈希。这些数字是汇总值：不与账号、你的 IP 地址或你在工具里输入的内容关联，只有一个例外：你在工具目录搜索框里输入的文字是页面地址的一部分，会随这次浏览被记录。本站没有广告脚本、第三方字体、追踪像素或社交嵌入。',
    'External requests': '外部请求',
    'Local tools contact nothing. The application loads its own JavaScript, CSS and icon files from this domain only, including the page-view script.':
      '本地工具不与任何外部服务通信。应用只从本域名加载自己的 JavaScript、CSS 和图标文件，包括统计页面浏览的脚本。',
    'The five server-assisted tools make their requests from our endpoint, not from your browser:':
      '五个服务器辅助工具由我们的接口发起请求，而不是你的浏览器：',
    'asks Google Public DNS over HTTPS, with Cloudflare as a fallback. The domain and record type are sent.':
      '通过 HTTPS 询问 Google Public DNS，失败时改用 Cloudflare。只发送域名和记录类型。',
    'asks ipwho.is, with ip-api.com as a fallback. The address you enter is sent.':
      '询问 ipwho.is，失败时改用 ip-api.com。会发送你输入的地址。',
    'contact the host you name directly. Only the URL or host name is used.':
      '直接连接你指定的主机。只使用 URL 或主机名。',
    'contacts no third party: the address comes from the request itself.':
      '不联系任何第三方：地址来自请求本身。',
    'Each tool page repeats this under the input, names the source it used under the result, and the endpoints rate-limit requests per instance to stop abuse.':
      '每个工具页面都会在输入框下方重复说明，在结果下方写明所用的来源；接口按实例限制请求频率，以防滥用。',
    'Hosting and server logs': '托管与服务器日志',
    "The site is served by Vercel. Like any web host, Vercel processes standard request information such as your IP address, the page requested, the time and your browser's user agent, and may keep short-lived logs for security and abuse prevention. DevLune adds no logging of its own, and the endpoints store nothing they are asked. One honest caveat: those platform logs can include the request URL, and for the five server-assisted tools the query is part of that URL. That is the same kind of record any web request produces, and it is why the input for those tools is limited to a domain, address, URL or host name rather than arbitrary text.":
      '本站由 Vercel 提供。与任何网站托管商一样，Vercel 会处理标准的请求信息，例如你的 IP 地址、请求的页面、时间和浏览器标识，并可能保留短期日志用于安全和防滥用。DevLune 自己不做任何记录，接口也不保存被请求的内容。这里如实说明一点：这些平台日志可能包含请求的 URL，而五个服务器辅助工具的查询就是 URL 的一部分。这是任何网页请求都会产生的同类记录，也正是这些工具只接受域名、地址、URL 或主机名、而不接受任意文本的原因。',
    'Your control over local data': '你对本地数据的控制',
    'You can clear everything DevLune stores in two ways: use the "Clear local preferences" button on the tools directory, or clear site data for this domain in your browser settings. Both remove your theme choice, favourites and recent tools immediately. The page-view totals are the only thing kept on a server, and they are not linked to you, so there is nothing else to delete.':
      '清除 DevLune 保存的所有内容有两种方式：使用工具目录里的「清除本地偏好」按钮，或者在浏览器设置里清除本域名的站点数据。两种方式都会立即删除主题选择、收藏和最近使用。页面浏览的汇总数字是唯一保存在服务器上的东西，而且它们与你无关，所以没有别的需要删除。',
    Children: '儿童',
    'DevLune is a developer tool intended for a general professional audience and is not directed at children under 13.':
      'DevLune 是面向一般专业人群的开发者工具，并非面向 13 岁以下儿童。',
    Changes: '变更',
    'If a future change affects what is processed or stored, this page will be updated before the change ships. The source code for the site is public, so the implementation can be compared with this policy at any time.':
      '如果未来的变更影响到处理或保存的内容，本页会在变更上线前更新。网站源码是公开的，所以任何时候都可以把实际实现与这份政策对照。',
    Contact: '联系',
    "Questions about this policy can go to the project's issue tracker, linked from the":
      '关于本政策的问题可以提交到项目的问题追踪器，链接见',
    'contact page': '联系页面',
    '. The code is at': '。代码在',
    'Terms of use': '使用条款',
    'Using DevLune': '使用 DevLune',
    'DevLune is free to use for personal and commercial work. You do not need an account. You may link to any tool, and you may use the output of a tool in your own projects without attribution.':
      'DevLune 可免费用于个人和商业工作，无需账号。你可以链接到任何工具，也可以在自己的项目中使用工具的输出，无需署名。',
    'Provided as is': '按现状提供',
    'The tools are provided "as is", without warranty of any kind, express or implied. Output is produced by deterministic code, but you remain responsible for checking anything you rely on. Do not use a result from this site as the only check on a security decision, a production configuration, a permission change or a legal or financial document.':
      '这些工具按「现状」提供，不附带任何明示或暗示的保证。输出由结果确定的代码产生，但你仍需对自己依赖的任何结果负责。不要把本站的结果当作安全决策、生产配置、权限变更或法律、财务文件的唯一依据。',
    'No professional advice': '不构成专业建议',
    'The security, Linux, database and networking tools are educational aids. They do not replace testing against your own environment, and they do not constitute security, legal or professional advice.':
      '安全、Linux、数据库和网络工具都是学习辅助。它们不能替代在你自己环境中的测试，也不构成安全、法律或专业建议。',
    'Acceptable use': '可接受的使用',
    'Do not attempt to disrupt the site or the service that hosts it.':
      '不要试图干扰本站或托管本站的服务。',
    'Do not use the site to process material you have no right to process.':
      '不要用本站处理你无权处理的内容。',
    'Do not present DevLune as your own product or use its name in a way that suggests endorsement.':
      '不要把 DevLune 当作你自己的产品，也不要以暗示获得背书的方式使用它的名称。',
    'Open source': '开源',
    'The source code is released under the MIT licence at': '源码以 MIT 许可发布在',
    '. The licence governs your use of the code. These terms govern your use of this hosted instance.':
      '。许可规范你对代码的使用，本条款规范你对这个托管实例的使用。',
    'The tool set and these terms may change as the project develops. Material changes will be reflected on this page with a new date.':
      '工具集和本条款会随项目发展而变化。实质性变更会在本页以新的日期体现。',
    license: '许可',
    'MIT License': 'MIT 许可证',
    'DevLune is open source under the MIT licence. It is one of the most permissive licences available: you can use the code for almost anything, including commercial work, as long as you keep the copyright notice. The full text is below, followed by what it means in plain English.':
      'DevLune 以 MIT 许可开源。它是最宽松的许可之一：只要保留版权声明，你几乎可以用这段代码做任何事，包括商业用途。完整文本在下面，之后是它的通俗解释。',
    'What it means in practice': '实际意味着什么',
    'You can': '你可以',
    'You must': '你必须',
    'You do not': '你不必',
    'This paragraph is a summary for convenience, not a substitute for the licence. If the two ever disagree, the licence text below wins.':
      '本段只是便于理解的摘要，不能替代许可。如果两者有冲突，以下面的许可文本为准。',
    'The full licence': '完整许可',
    'LICENSE in the repository →': '仓库中的 LICENSE →',
    "The licence covers the source code. The site's written content, the name and the logo are not part of that grant. See the":
      '许可涵盖源码。网站的文字内容、名称和标识不在授权范围内。有关',
    'terms of use': '使用条款',
    'for the hosted site and the': '见托管站点的使用条款，有关',
    'privacy policy': '隐私政策',
    'for what the site stores.': '见网站保存的内容。',
    'Use the code at work, at home, in a commercial product or in a class.':
      '在工作、家里、商业产品或课堂上使用这段代码。',
    'Copy it, change it, and build something different with it.':
      '复制它、修改它，并用它做出不一样的东西。',
    'Ship it inside your own product, including a paid one.':
      '把它放进你自己的产品里，包括收费产品。',
    'Publish your modified version, under any licence you like.':
      '发布你修改后的版本，用你选择的任何许可。',
    'Keep the copyright line and this permission notice in every copy or substantial part of the software you distribute.':
      '在你分发的每一份副本或软件的实质性部分中，保留版权行和这份许可声明。',
    'Understand that the software comes with no warranty, and the authors are not liable for problems it causes.':
      '了解该软件不附带任何保证，作者不对它引起的问题负责。',
    'You do not have to share your changes back, and you do not have to open-source your product.':
      '你不必回传你的修改，也不必把自己的产品开源。',
    'You do not have to credit DevLune in your interface, only keep the notice in the source you distribute.':
      '你不必在界面上标注 DevLune，只需在你分发的源码中保留声明。',
    'You cannot use the DevLune name or logo as your own, because the licence covers the code, not the brand.':
      '你不能把 DevLune 的名称或标识当作自己的使用，因为许可涵盖的是代码，不是品牌。',
    and: '和',
  } as Record<string, string>,
};

/** Release notes and changelog copy, keyed by the English sentence. */
export const changelogStrings = {
  ar: {
    'A page per release, and the site in Arabic and Simplified Chinese':
      'صفحة لكل إصدار، والموقع بالعربية والصينية المبسّطة',
    'Every version has a page of its own, a language menu switches the whole site between English, Arabic and Simplified Chinese, and the tools, the legal pages and the release notes are translated.':
      'كل إصدار له صفحته الخاصة، وقائمة لغات تُبدّل الموقع كله بين الإنجليزية والعربية والصينية المبسّطة، والأدوات والصفحات القانونية وملاحظات الإصدارات مترجمة.',
    "**A page per version.** Each entry in the header's Releases menu opens `/releases/vX.Y.Z`, a page with that release alone: the tag, the name, the date, the latest badge, the GitHub link, the full notes and chips to the other versions. All versions still lists every release together, and the older `/releases#rel-vX.Y.Z` links still land on the list.":
      '**صفحة لكل إصدار.** كل عنصر في قائمة الإصدارات في الهيدر يفتح `/releases/vX.Y.Z`، صفحة فيها ذلك الإصدار وحده: الوسم والاسم والتاريخ وشارة الأحدث ورابط GitHub والملاحظات كاملة وشرائح تنقلك إلى الإصدارات الأخرى. أما «كل الإصدارات» فما زالت تسرد كل الإصدارات معًا، وروابط `/releases#rel-vX.Y.Z` القديمة تصل إلى القائمة كما كانت.',
    "A version that does not exist shows a clear 'version not found' panel with a link back to all versions, instead of an empty page.":
      'الإصدار غير الموجود يعرض لوحة واضحة تقول إن الإصدار غير موجود، مع رابط للرجوع إلى كل الإصدارات، بدل صفحة فارغة.',
    '**A language menu** in the header, next to the theme toggle: English, العربية and 简体中文. Each language is written in its own script, the current one is ticked, and the choice is remembered in the browser.':
      '**قائمة لغات** في الهيدر، بجوار زر الوضع الليلي: English والعربية و简体中文. كل لغة مكتوبة بخطها، واللغة الحالية معلَّمة بعلامة، والاختيار محفوظ في المتصفح.',
    'The whole site follows the language, `lang` and `dir` included. Arabic flips the layout to right-to-left, down to the navigation, the spacing, the arrows and the dropdowns; Chinese stays left-to-right; English stays the default.':
      'الموقع كله يتبع اللغة، بما في ذلك `lang` و`dir`. العربية تقلب التصميم إلى اليمين-يسار، حتى التنقل والمسافات والأسهم والقوائم المنسدلة؛ والصينية تبقى من اليسار إلى اليمين؛ والإنجليزية تبقى الأساس.',
    'The menu is a real button with `aria-expanded` and `aria-controls`, opens with Enter or Space, moves with the arrow keys, closes on Escape and returns focus, and its items are `menuitemradio` with `aria-checked`.':
      'القائمة زر حقيقي يحمل `aria-expanded` و`aria-controls`، تُفتح بـEnter أو Space، وتُتنقَّل بمفاتيح الأسهم، وتُغلق بـEscape وتعيد التركيز إلى الزر، وعناصرها من نوع `menuitemradio` مع `aria-checked`.',
    'On a phone the language menu is a row of three buttons in the side menu, under Releases.':
      'على الهاتف تظهر قائمة اللغات كصف من ثلاثة أزرار داخل القائمة الجانبية، تحت الإصدارات.',
    'Translated: the header, the footer, search, the home page, the tools directory, the categories, the tool pages, the releases list and the version pages, the changelog, about, contact, the guide, the 404 page, the names and descriptions of all 32 tools and the 8 categories, and the inside of every tool: labels, buttons, placeholders, output boxes and the how-to steps.':
      'المترجم: الهيدر والفوتر والبحث والصفحة الرئيسية ودليل الأدوات والفئات وصفحات الأدوات وقائمة الإصدارات وصفحات الإصدارات وسجل التغييرات وصفحة عن الموقع والتواصل والدليل وصفحة 404، وأسماء ووصف كل الأدوات الـ32 والفئات الثماني، وداخل كل أداة: التسميات والأزرار والخانات وصناديق النتائج وخطوات الاستخدام.',
    'Privacy, Terms and License are translated as well. The MIT licence text itself stays in English, because it is the legal instrument and a translated copy would not be the licence.':
      'صفحات الخصوصية والشروط والترخيص مترجمة أيضًا. أما نص ترخيص MIT نفسه فيبقى بالإنجليزية، لأنه الصك القانوني، والنسخة المترجمة منه لا تكون هي الترخيص.',
    'Search understands the translated names, so searching منسّق or 格式化 finds the JSON formatter.':
      'البحث يفهم الأسماء المترجمة، فالبحث بكلمة «منسّق» أو «格式化» يجد منسّق JSON.',
    'Release notes are translated too. They live in `src/data/releases.ts`, the same file that generates `CHANGELOG.md`, so a version added there is translated on the site at once; `npm run check:notes` prints any version still missing a translation.':
      'ملاحظات الإصدارات مترجمة كذلك. مكانها `src/data/releases.ts`، وهو الملف نفسه الذي يولّد `CHANGELOG.md`، فأي إصدار يُضاف هناك يُترجم على الموقع في الحال؛ و`npm run check:notes` يطبع أي إصدار ما زالت ترجمته ناقصة.',
    "The 'this part is English only' notices are gone, because the text they warned about is now translated.":
      'اختفى تنبيه «هذا الجزء بالإنجليزية فقط»، لأن النص الذي كان يحذّر منه صار مترجمًا.',
    'Technical terms stay in Latin script in every language: JSON, DNS, `/api` and the endpoint paths.':
      'المصطلحات التقنية تبقى بالحروف اللاتينية في كل لغة: JSON وDNS و`/api` ومسارات الـendpoints.',
    'A release published on GitHub before its notes are added to `src/data/releases.ts` shows the English notes and says the translation is not in yet.':
      'الإصدار الذي يُنشر على GitHub قبل إضافة ملاحظاته إلى `src/data/releases.ts` يعرض الملاحظات الإنجليزية ويقول إن الترجمة لم تصل بعد.',
    'Version pages that load in production': 'صفحات الإصدارات تفتح في بيئة الإنتاج',
    'Two fixes from the release day: version pages returned a 404 in production, and the English-only notice read backwards on Arabic pages.':
      'إصلاحان من يوم الإصدار: صفحات الإصدارات كانت تُرجع 404 في بيئة الإنتاج، وتنبيه «الإنجليزية فقط» كان يُقرأ معكوسًا في الصفحات العربية.',
    "**Version pages in production.** `/releases/v0.2.0` worked on a local preview and returned Vercel's own 404 on the live site, because the rewrite rule skipped every path containing a dot and a version tag has two. Every path now reaches the app except `/api` and the real static files: `assets`, `icons`, `favicon.svg`, `robots.txt`, `sitemap.xml` and `site.webmanifest`.":
      '**صفحات الإصدارات في بيئة الإنتاج.** كان `/releases/v0.2.0` يعمل في المعاينة المحلية ويُرجع صفحة 404 الخاصة بـVercel على الموقع الحقيقي، لأن قاعدة إعادة التوجيه كانت تتجاوز كل مسار يحتوي على نقطة، ووسم الإصدار فيه نقطتان. الآن كل مسار يصل إلى التطبيق ما عدا `/api` والملفات الثابتة الحقيقية: `assets` و`icons` و`favicon.svg` و`robots.txt` و`sitemap.xml` و`site.webmanifest`.',
    '**The English-only notice.** On a translated page it now follows the direction of the page it sits in, so it no longer reads backwards in Arabic.':
      '**تنبيه «الإنجليزية فقط».** صار في الصفحة المترجمة يتبع اتجاه الصفحة التي يوجد فيها، فلم يعد يُقرأ معكوسًا في العربية.',
    'Network tools, and copy that tells the truth': 'أدوات الشبكة، ونصوص تقول الحقيقة',
    'Five network tools with a real endpoint behind each one, a Versions page fed by GitHub, and copy across the site that says exactly what leaves the browser.':
      'خمس أدوات شبكة لكل واحدة نقطة حقيقية خلفها، وصفحة إصدارات تُغذّى من GitHub، ونصوص في الموقع كله تقول بالضبط ما يخرج من المتصفح.',
    '**DNS lookup** (`/api/dns-lookup`): A, AAAA, CNAME, MX, TXT, NS, SOA, CAA, SRV and PTR records for a hostname. Sends the hostname. Asks Google Public DNS, and falls back to Cloudflare if the first does not answer.':
      '**استعلام DNS** (`/api/dns-lookup`): سجلات A وAAAA وCNAME وMX وTXT وNS وSOA وCAA وSRV وPTR لاسم مضيف. يرسل اسم المضيف. يسأل Google Public DNS، ويعود إلى Cloudflare إن لم يجب الأول.',
    '**IP lookup** (`/api/ip-lookup`): country, region, city, coordinates, timezone, ASN, organisation and ISP for an address or hostname. Sends the address or hostname you type.':
      '**استعلام IP** (`/api/ip-lookup`): الدولة والمنطقة والمدينة والإحداثيات والمنطقة الزمنية وASN والمؤسسة ومزوّد الخدمة لعنوان أو اسم مضيف. يرسل العنوان أو اسم المضيف الذي تكتبه.',
    '**HTTP headers** (`/api/http-headers`): the status line, the response headers and the redirect chain for a URL, up to three redirects, with every destination checked before it is followed. Sends the URL.':
      '**ترويسات HTTP** (`/api/http-headers`): سطر الحالة وترويسات الاستجابة وسلسلة التحويلات لرابط، حتى ثلاثة تحويلات، مع فحص كل وجهة قبل اتباعها. يرسل الرابط.',
    '**TLS certificate** (`/api/ssl-certificate`): issuer, subject, validity window, subject alternative names and days remaining for a hostname, and it says so when a certificate has expired or is self-signed. Sends the hostname.':
      '**شهادة TLS** (`/api/ssl-certificate`): الجهة المُصدِرة والموضوع وفترة الصلاحية والأسماء البديلة والأيام المتبقية لاسم مضيف، وتقول ذلك صراحةً إن كانت الشهادة منتهية أو موقّعة ذاتيًا. يرسل اسم المضيف.',
    '**Public IP** (`/api/public-ip`): the address your connection arrives from, and whether it is IPv4 or IPv6. Sends nothing but the request itself; no third party is asked.':
      '**IP العام** (`/api/public-ip`): العنوان الذي يأتي منه اتصالك، وهل هو IPv4 أم IPv6. لا يرسل سوى الطلب نفسه؛ ولا يُسأل أي طرف ثالث.',
    'Guards on all five: the input is validated before any request leaves the server, each caller gets 20 requests a minute (60 for public IP), an upstream call times out after 7 to 8 seconds instead of hanging, and no query is written anywhere.':
      'حمايات على الخمس كلها: يُتحقق من المدخل قبل أن يخرج أي طلب من السيرفر، ولكل مستدعٍ 20 طلبًا في الدقيقة (60 للـIP العام)، والطلب الخارجي ينتهي بعد 7 إلى 8 ثوانٍ بدل أن يتعلّق، ولا يُكتب أي استعلام في أي مكان.',
    "**Versions page** at `/releases`, listing the repository's real GitHub releases through `/api/releases`, which caches the answer at the edge for a few minutes so the browser never calls GitHub directly.":
      '**صفحة الإصدارات** على `/releases`، تسرد إصدارات GitHub الحقيقية للمستودع عبر `/api/releases`، الذي يخزّن الإجابة عند الحافة لبضع دقائق حتى لا ينادي المتصفح GitHub مباشرة.',
    'Releases links in the header and the footer.': 'روابط الإصدارات في الهيدر والفوتر.',
    'Canonical URLs, Open Graph URLs, `robots.txt` and the sitemap now derive from one configured site URL instead of a hard-coded placeholder.':
      'الروابط الأساسية وروابط Open Graph و`robots.txt` وخريطة الموقع كلها تُشتق الآن من رابط موقع واحد مُعدّ، بدل قيمة ثابتة مكتوبة في الكود.',
    'The homepage, guide, about page, tools directory, footer and the per-tool privacy note now describe the network tools as server-assisted, and no longer claim that everything runs in the browser.':
      'الصفحة الرئيسية والدليل وصفحة عن الموقع ودليل الأدوات والفوتر وملاحظة الخصوصية في كل أداة تصف الآن أدوات الشبكة بأنها بمساعدة السيرفر، ولم تعد تدّعي أن كل شيء يعمل في المتصفح.',
    'The guide reads its tool count from the registry and lists the categories in their current order.':
      'الدليل يقرأ عدد الأدوات من سجل الأدوات ويسرد الفئات بترتيبها الحالي.',
    'Category order: database, Linux, security, web and network, JSON, encoding, generators, regex.':
      'ترتيب الفئات: قواعد البيانات، Linux، الأمان، الويب والشبكة، JSON، الترميز، المولّدات، التعابير النمطية.',
    'The Nginx helper no longer generates an HTTP-only configuration that redirects to `https`, and no longer lists `www` twice in `server_name`.':
      'مساعد Nginx لم يعد يولّد إعدادًا بـHTTP فقط يحوّل إلى `https`، ولم يعد يكرّر `www` في `server_name`.',
    'The Nginx helper rejects a domain that cannot work (an IP address, a space, a wildcard, a missing TLD, an illegal character) and says why, instead of producing a plausible but broken configuration.':
      'مساعد Nginx يرفض النطاق الذي لا يمكن أن يعمل (عنوان IP، مسافة، حرف بدل، بلا امتداد، حرف غير مسموح) ويقول السبب، بدل أن ينتج إعدادًا يبدو معقولًا لكنه معطوب.',
    'The five serverless functions import their helpers with explicit `.js` extensions, so the module build stops failing at runtime.':
      'الدوال الخمس بلا سيرفر تستورد مساعداتها بامتداد `.js` صريح، فتوقف فشل بناء الوحدات عند التشغيل.',
    'The network tools answer from this deployment, so a blocked upstream (a GitHub rate limit, a slow DNS server) shows as an error instead of a cached answer.':
      'أدوات الشبكة تجيب من هذا النشر، فأي عائق عند المصدر (حد طلبات GitHub، سيرفر DNS بطيء) يظهر كخطأ لا كإجابة مخزّنة.',
    'The rate limit is counted per running instance, so it slows a single caller down rather than enforcing a global quota.':
      'حد الطلبات يُحسب لكل نسخة عاملة، فهو يبطئ مستدعيًا واحدًا ولا يفرض حصة عامة.',
    'DNS answers come from a public resolver, not from your own: a record that exists only on a private resolver will not appear.':
      'إجابات DNS تأتي من محلّل عام لا من محلّلك: أي سجل موجود فقط على محلّل خاص لن يظهر.',
    'Canonical URLs and the sitemap point at the Vercel deployment until a custom domain is configured.':
      'الروابط الأساسية وخريطة الموقع تشير إلى نشر Vercel حتى يتم إعداد نطاق مخصّص.',
    'First public build: the foundation, the design system and 27 tools that run entirely in the browser.':
      'أول بناء عام: الأساس ونظام التصميم و27 أداة تعمل بالكامل في المتصفح.',
    'React 19, TypeScript strict, Vite, Tailwind CSS v4 and React Router, with ESLint, Prettier and Vitest configured.':
      'React 19 وTypeScript بوضع strict وVite وTailwind CSS v4 وReact Router، مع إعداد ESLint وPrettier وVitest.',
    'Dark, light and system themes, remembered in localStorage.':
      'مظاهر داكن وفاتح وحسب النظام، محفوظة في localStorage.',
    'Homepage, tools directory with search and category filters, favourites and recently used tools.':
      'الصفحة الرئيسية، ودليل أدوات ببحث ومرشّحات فئات، ومفضلة وأدوات مستخدمة حديثًا.',
    'JSON tools: formatter, validator, minifier and tree viewer.':
      'أدوات JSON: منسّق ومدقّق وضاغط وعارض شجري.',
    'Encoding tools: Base64, URL, HTML entities and Unicode conversion.':
      'أدوات الترميز: Base64 وURL وكيانات HTML وتحويل Unicode.',
    'Generators: UUID, password, lorem ipsum, timestamp, colour and SHA-256/384/512 hashes.':
      'المولّدات: UUID وكلمات المرور والنص البديل والطوابع الزمنية والألوان وتجزئات SHA-256/384/512.',
    'Regex tester with match highlighting, capture groups and a worker timeout.':
      'مختبِر تعابير نمطية بإبراز التطابقات ومجموعات الالتقاط ومهلة في الـworker.',
    'Database tools: SQL formatter, SQL explainer and MongoDB ObjectId decoder.':
      'أدوات قواعد البيانات: منسّق SQL وشارح SQL وفاكّ MongoDB ObjectId.',
    'Linux tools: cron generator, file permissions calculator, Nginx helper and command reference.':
      'أدوات Linux: مولّد cron وحاسبة صلاحيات الملفات ومساعد Nginx ومرجع الأوامر.',
    'Security tools: JWT decoder, password strength, security headers reference and hash identifier.':
      'أدوات الأمان: فاكّ JWT وقوة كلمات المرور ومرجع ترويسات الأمان ومحدّد نوع التجزئة.',
    'URL parser.': 'محلّل URL.',
    'Per-page titles, descriptions, canonical URLs and Open Graph tags, plus robots.txt and a generated sitemap.':
      'عناوين وأوصاف وروابط أساسية ووسوم Open Graph لكل صفحة، مع robots.txt وخريطة موقع مولّدة.',
    'Unit tests for the logic behind every tool.': 'اختبارات وحدة لمنطق كل أداة.',
    'Privacy policy, terms, about and contact pages.':
      'صفحات الخصوصية والشروط وعن الموقع والتواصل.',
    'MIT licence, contribution guide, code of conduct, security policy, issue and pull request templates, and a CI workflow.':
      'رخصة MIT ودليل المساهمة ومدونة السلوك وسياسة الأمان وقوالب المشكلات وطلبات الدمج وسير عمل تكامل مستمر.',
    'DNS, IP lookup, HTTP headers, TLS certificate and public IP tools are listed as planned and are not implemented: they need a serverless backend that validates input and rate-limits requests.':
      'أدوات DNS واستعلام IP وترويسات HTTP وشهادة TLS والـIP العام مذكورة كخطة ولم تُنفَّذ: تحتاج خلفية بلا سيرفر تتحقق من المدخلات وتحدّ عدد الطلبات.',
  } as Record<string, string>,
  zh: {
    'A page per release, and the site in Arabic and Simplified Chinese':
      '每个版本一个页面，网站支持阿拉伯语和简体中文',
    'Every version has a page of its own, a language menu switches the whole site between English, Arabic and Simplified Chinese, and the tools, the legal pages and the release notes are translated.':
      '每个版本都有自己的页面，语言菜单可在英语、阿拉伯语和简体中文之间切换整个网站，工具、法律页面和版本说明也都已翻译。',
    "**A page per version.** Each entry in the header's Releases menu opens `/releases/vX.Y.Z`, a page with that release alone: the tag, the name, the date, the latest badge, the GitHub link, the full notes and chips to the other versions. All versions still lists every release together, and the older `/releases#rel-vX.Y.Z` links still land on the list.":
      '**每个版本一个页面。** 顶栏「版本」菜单中的每一项会打开 `/releases/vX.Y.Z`，页面只显示该版本：标签、名称、日期、「最新」标记、GitHub 链接、完整说明，以及跳转到其他版本的按钮。而「所有版本」仍然一起列出全部版本，旧的 `/releases#rel-vX.Y.Z` 链接也照旧落到列表上。',
    "A version that does not exist shows a clear 'version not found' panel with a link back to all versions, instead of an empty page.":
      '不存在的版本会显示清楚的「找不到该版本」面板，并附上返回全部版本的链接，而不是一个空白页面。',
    '**A language menu** in the header, next to the theme toggle: English, العربية and 简体中文. Each language is written in its own script, the current one is ticked, and the choice is remembered in the browser.':
      '**语言菜单**位于顶栏、深色模式按钮旁边：English、العربية 和 简体中文。每种语言用自己的文字书写，当前语言带勾选标记，选择会保存在浏览器里。',
    'The whole site follows the language, `lang` and `dir` included. Arabic flips the layout to right-to-left, down to the navigation, the spacing, the arrows and the dropdowns; Chinese stays left-to-right; English stays the default.':
      '整个网站都跟随所选语言，包括 `lang` 和 `dir`。阿拉伯语会把布局翻转为从右到左，导航、间距、箭头和下拉菜单都跟着变；中文保持从左到右；英语仍是默认语言。',
    'The menu is a real button with `aria-expanded` and `aria-controls`, opens with Enter or Space, moves with the arrow keys, closes on Escape and returns focus, and its items are `menuitemradio` with `aria-checked`.':
      '菜单是一个真正的按钮，带有 `aria-expanded` 和 `aria-controls`，可用 Enter 或空格打开，用方向键移动，按 Escape 关闭并把焦点送回按钮，菜单项使用 `menuitemradio` 和 `aria-checked`。',
    'On a phone the language menu is a row of three buttons in the side menu, under Releases.':
      '在手机上，语言菜单是侧边菜单里的一行三个按钮，位于「版本」下面。',
    'Translated: the header, the footer, search, the home page, the tools directory, the categories, the tool pages, the releases list and the version pages, the changelog, about, contact, the guide, the 404 page, the names and descriptions of all 32 tools and the 8 categories, and the inside of every tool: labels, buttons, placeholders, output boxes and the how-to steps.':
      '已翻译：顶栏、页脚、搜索、首页、工具目录、分类、工具页面、版本列表与版本页面、更新日志、关于、联系、指南、404 页面、全部 32 个工具和 8 个分类的名称与描述，以及每个工具内部：标签、按钮、占位提示、结果框和使用步骤。',
    'Privacy, Terms and License are translated as well. The MIT licence text itself stays in English, because it is the legal instrument and a translated copy would not be the licence.':
      '隐私政策、服务条款和许可证也已翻译。MIT 许可证正文本身保持英文，因为它是法律文本，翻译副本并不构成许可证。',
    'Search understands the translated names, so searching منسّق or 格式化 finds the JSON formatter.':
      '搜索能识别翻译后的名称，搜索「منسّق」或「格式化」都能找到 JSON 格式化工具。',
    'Release notes are translated too. They live in `src/data/releases.ts`, the same file that generates `CHANGELOG.md`, so a version added there is translated on the site at once; `npm run check:notes` prints any version still missing a translation.':
      '版本说明同样已翻译。它们存放在 `src/data/releases.ts`，也就是生成 `CHANGELOG.md` 的同一个文件，所以在那里添加的版本会立刻在网站上以三种语言显示；`npm run check:notes` 会列出仍缺翻译的版本。',
    "The 'this part is English only' notices are gone, because the text they warned about is now translated.":
      '「此部分仅英文」的提示已删除，因为它所提醒的文字现在已经翻译。',
    'Technical terms stay in Latin script in every language: JSON, DNS, `/api` and the endpoint paths.':
      '技术名词在每种语言里都保留拉丁字母：JSON、DNS、`/api` 以及接口路径。',
    'A release published on GitHub before its notes are added to `src/data/releases.ts` shows the English notes and says the translation is not in yet.':
      '如果某个版本先在 GitHub 上发布、之后才把说明加进 `src/data/releases.ts`，页面会显示英文说明，并注明翻译尚未到位。',
    'Version pages that load in production': '生产环境中的版本页面可以打开了',
    'Two fixes from the release day: version pages returned a 404 in production, and the English-only notice read backwards on Arabic pages.':
      '发布当天的两个修复：版本页面在生产环境返回 404，以及「仅英文」提示在阿拉伯语页面上方向反了。',
    "**Version pages in production.** `/releases/v0.2.0` worked on a local preview and returned Vercel's own 404 on the live site, because the rewrite rule skipped every path containing a dot and a version tag has two. Every path now reaches the app except `/api` and the real static files: `assets`, `icons`, `favicon.svg`, `robots.txt`, `sitemap.xml` and `site.webmanifest`.":
      '**生产环境中的版本页面。** `/releases/v0.2.0` 在本地预览正常，在正式网站上却返回 Vercel 自己的 404，因为重写规则跳过了所有含点号的路径，而版本标签里有两个点。现在除了 `/api` 和真正的静态文件（`assets`、`icons`、`favicon.svg`、`robots.txt`、`sitemap.xml`、`site.webmanifest`），所有路径都会进入应用。',
    '**The English-only notice.** On a translated page it now follows the direction of the page it sits in, so it no longer reads backwards in Arabic.':
      '**「仅英文」提示。** 在翻译过的页面上，它现在跟随所在页面的方向，因此在阿拉伯语页面里不会再反向阅读。',
    'Network tools, and copy that tells the truth': '网络工具，以及说实话的文案',
    'Five network tools with a real endpoint behind each one, a Versions page fed by GitHub, and copy across the site that says exactly what leaves the browser.':
      '五个网络工具，每个背后都有一个真实接口；一个由 GitHub 提供数据的版本页面；以及全站说明白究竟有什么离开浏览器的文案。',
    '**DNS lookup** (`/api/dns-lookup`): A, AAAA, CNAME, MX, TXT, NS, SOA, CAA, SRV and PTR records for a hostname. Sends the hostname. Asks Google Public DNS, and falls back to Cloudflare if the first does not answer.':
      '**DNS 查询**（`/api/dns-lookup`）：查询主机名的 A、AAAA、CNAME、MX、TXT、NS、SOA、CAA、SRV 和 PTR 记录。发送主机名。询问 Google Public DNS，无响应时改用 Cloudflare。',
    '**IP lookup** (`/api/ip-lookup`): country, region, city, coordinates, timezone, ASN, organisation and ISP for an address or hostname. Sends the address or hostname you type.':
      '**IP 查询**（`/api/ip-lookup`）：地址或主机名对应的国家、地区、城市、坐标、时区、ASN、机构和运营商。发送你输入的地址或主机名。',
    '**HTTP headers** (`/api/http-headers`): the status line, the response headers and the redirect chain for a URL, up to three redirects, with every destination checked before it is followed. Sends the URL.':
      '**HTTP 响应头**（`/api/http-headers`）：URL 的状态行、响应头和跳转链，最多三次跳转，每个目标在跟随前都会检查。发送 URL。',
    '**TLS certificate** (`/api/ssl-certificate`): issuer, subject, validity window, subject alternative names and days remaining for a hostname, and it says so when a certificate has expired or is self-signed. Sends the hostname.':
      '**TLS 证书**（`/api/ssl-certificate`）：主机名对应证书的签发者、主体、有效期、备用名称和剩余天数；证书已过期或为自签名时会明确说明。发送主机名。',
    '**Public IP** (`/api/public-ip`): the address your connection arrives from, and whether it is IPv4 or IPv6. Sends nothing but the request itself; no third party is asked.':
      '**公网 IP**（`/api/public-ip`）：你的连接来自哪个地址，以及是 IPv4 还是 IPv6。除了请求本身不发送任何内容，也不询问任何第三方。',
    'Guards on all five: the input is validated before any request leaves the server, each caller gets 20 requests a minute (60 for public IP), an upstream call times out after 7 to 8 seconds instead of hanging, and no query is written anywhere.':
      '五个工具的共同防护：任何请求离开服务器前先校验输入；每个调用方每分钟 20 次（公网 IP 为 60 次）；上游调用 7 到 8 秒后超时而不是一直挂着；查询不会写到任何地方。',
    "**Versions page** at `/releases`, listing the repository's real GitHub releases through `/api/releases`, which caches the answer at the edge for a few minutes so the browser never calls GitHub directly.":
      '**版本页面** `/releases`，通过 `/api/releases` 列出仓库真实的 GitHub 发布，接口在边缘缓存几分钟，浏览器不会直接调用 GitHub。',
    'Releases links in the header and the footer.': '顶部和底部的版本链接。',
    'Canonical URLs, Open Graph URLs, `robots.txt` and the sitemap now derive from one configured site URL instead of a hard-coded placeholder.':
      '规范链接、Open Graph 链接、`robots.txt` 和站点地图现在都由一个配置的站点 URL 推导，而不是写死的占位值。',
    'The homepage, guide, about page, tools directory, footer and the per-tool privacy note now describe the network tools as server-assisted, and no longer claim that everything runs in the browser.':
      '首页、指南、关于页、工具目录、底部和每个工具的隐私说明，现在都把这些网络工具描述为服务器辅助，不再声称一切都在浏览器中运行。',
    'The guide reads its tool count from the registry and lists the categories in their current order.':
      '指南从工具注册表读取工具数量，并按当前顺序列出分类。',
    'Category order: database, Linux, security, web and network, JSON, encoding, generators, regex.':
      '分类顺序：数据库、Linux、安全、Web 与网络、JSON、编码、生成器、正则。',
    'The Nginx helper no longer generates an HTTP-only configuration that redirects to `https`, and no longer lists `www` twice in `server_name`.':
      'Nginx 助手不再生成只监听 HTTP 却跳转到 `https` 的配置，也不再在 `server_name` 里重复列出 `www`。',
    'The Nginx helper rejects a domain that cannot work (an IP address, a space, a wildcard, a missing TLD, an illegal character) and says why, instead of producing a plausible but broken configuration.':
      'Nginx 助手会拒绝无法工作的域名（IP 地址、空格、通配符、缺少顶级域、非法字符）并说明原因，而不是生成一份看起来合理却坏的配置。',
    'The five serverless functions import their helpers with explicit `.js` extensions, so the module build stops failing at runtime.':
      '五个无服务器函数用显式的 `.js` 扩展名导入辅助模块，模块构建不再在运行时失败。',
    'The network tools answer from this deployment, so a blocked upstream (a GitHub rate limit, a slow DNS server) shows as an error instead of a cached answer.':
      '网络工具从这次部署回答，所以上游受阻（GitHub 限流、DNS 服务器慢）会显示为错误，而不是缓存答案。',
    'The rate limit is counted per running instance, so it slows a single caller down rather than enforcing a global quota.':
      '限流按运行实例计数，所以它只是拖慢单个调用方，而不是执行全局配额。',
    'DNS answers come from a public resolver, not from your own: a record that exists only on a private resolver will not appear.':
      'DNS 答案来自公共解析器而不是你自己的解析器：只存在于私有解析器上的记录不会出现。',
    'Canonical URLs and the sitemap point at the Vercel deployment until a custom domain is configured.':
      '在配置自定义域名之前，规范链接和站点地图指向 Vercel 部署地址。',
    'First public build: the foundation, the design system and 27 tools that run entirely in the browser.':
      '首个公开版本：基础架构、设计系统，以及 27 个完全在浏览器中运行的工具。',
    'React 19, TypeScript strict, Vite, Tailwind CSS v4 and React Router, with ESLint, Prettier and Vitest configured.':
      'React 19、严格模式 TypeScript、Vite、Tailwind CSS v4 和 React Router，并配置了 ESLint、Prettier 和 Vitest。',
    'Dark, light and system themes, remembered in localStorage.':
      '深色、浅色和跟随系统主题，保存在 localStorage 中。',
    'Homepage, tools directory with search and category filters, favourites and recently used tools.':
      '首页、带搜索和分类筛选的工具目录、收藏和最近使用。',
    'JSON tools: formatter, validator, minifier and tree viewer.':
      'JSON 工具：格式化、校验、压缩和树形查看。',
    'Encoding tools: Base64, URL, HTML entities and Unicode conversion.':
      '编码工具：Base64、URL、HTML 实体和 Unicode 转换。',
    'Generators: UUID, password, lorem ipsum, timestamp, colour and SHA-256/384/512 hashes.':
      '生成器：UUID、密码、占位文本、时间戳、颜色和 SHA-256/384/512 哈希。',
    'Regex tester with match highlighting, capture groups and a worker timeout.':
      '正则测试器，带匹配高亮、捕获组和 worker 超时。',
    'Database tools: SQL formatter, SQL explainer and MongoDB ObjectId decoder.':
      '数据库工具：SQL 格式化、SQL 解释和 MongoDB ObjectId 解码。',
    'Linux tools: cron generator, file permissions calculator, Nginx helper and command reference.':
      'Linux 工具：cron 生成器、文件权限计算器、Nginx 助手和命令参考。',
    'Security tools: JWT decoder, password strength, security headers reference and hash identifier.':
      '安全工具：JWT 解码、密码强度、安全响应头参考和哈希类型识别。',
    'URL parser.': 'URL 解析。',
    'Per-page titles, descriptions, canonical URLs and Open Graph tags, plus robots.txt and a generated sitemap.':
      '每页的标题、描述、规范链接和 Open Graph 标签，外加 robots.txt 和生成的站点地图。',
    'Unit tests for the logic behind every tool.': '覆盖每个工具逻辑的单元测试。',
    'Privacy policy, terms, about and contact pages.': '隐私政策、条款、关于和联系页面。',
    'MIT licence, contribution guide, code of conduct, security policy, issue and pull request templates, and a CI workflow.':
      'MIT 许可、贡献指南、行为准则、安全政策、issue 与 pull request 模板，以及 CI 工作流。',
    'DNS, IP lookup, HTTP headers, TLS certificate and public IP tools are listed as planned and are not implemented: they need a serverless backend that validates input and rate-limits requests.':
      'DNS、IP 查询、HTTP 响应头、TLS 证书和公网 IP 工具列为计划中，尚未实现：它们需要一个校验输入并限流的无服务器后端。',
  } as Record<string, string>,
};

/** The "how to use it" steps and notes on every tool page. */
export const guideStrings = {
  ar: {
    'Paste or type a JSON document in the input panel.':
      'الصق مستند JSON أو اكتبه في لوحة الإدخال.',
    'Pick an indentation of 2, 4 or 8 spaces, or use tabs.':
      'اختر مسافة بادئة من 2 أو 4 أو 8 مسافات، أو استخدم Tab.',
    'Press Format to pretty-print the document, then copy the result.':
      'اضغط «تنسيق» لترتيب المستند ثم انسخ النتيجة.',
    'Formatting parses the document first, so invalid JSON is reported with the line and column instead of being reformatted.':
      'التنسيق يحلّل المستند أولًا، فـJSON غير الصحيح يُعرض مع السطر والعمود بدل أن يُعاد تنسيقه.',
    'Paste the JSON you want to check.': 'الصق JSON الذي تريد التحقق منه.',
    'Press Validate.': 'اضغط «تحقّق».',
    'Read the result: either a valid summary with the root type and key count, or an error with its position.':
      'اقرأ النتيجة: إما ملخّص صحيح بنوع الجذر وعدد المفاتيح، أو خطأ بموضعه.',
    'Paste a JSON document.': 'الصق مستند JSON.',
    'Press Minify to remove every unnecessary space and newline.':
      'اضغط «ضغط» لإزالة كل مسافة وسطر جديد غير ضروريين.',
    'Copy the compact result, or check the size comparison to see how much was saved.':
      'انسخ النتيجة المضغوطة، أو راجع مقارنة الحجم لتعرف كم وفّرت.',
    'The document is validated before minifying, so broken JSON is never compressed.':
      'يُتحقق من المستند قبل الضغط، فـJSON المعطوب لا يُضغط أبدًا.',
    'Press Load to build the tree.': 'اضغط «تحميل» لبناء الشجرة.',
    'Expand or collapse any object or array. Use Expand all and Collapse all for large documents.':
      'افتح أو اطوِ أي كائن أو مصفوفة. استخدم «افتح الكل» و«اطوِ الكل» للمستندات الكبيرة.',
    'Documents are capped at 2 MB so the page stays responsive.':
      'حجم المستند محدود بـ2 ميجابايت لتبقى الصفحة سريعة.',
    'Choose Encode or Decode.': 'اختر «ترميز» أو «فكّ الترميز».',
    'Paste your text or Base64 string.': 'الصق نصك أو سلسلة Base64.',
    'Press Convert, then copy the output.': 'اضغط «تحويل» ثم انسخ المخرج.',
    'Encoding is UTF-8 safe: non-ASCII characters round-trip correctly.':
      'الترميز آمن مع UTF-8: الأحرف غير اللاتينية تعود كما هي.',
    'Base64 is an encoding, not encryption, and it cannot represent arbitrary binary data faithfully as text.':
      'Base64 ترميز وليس تشفيرًا، ولا يمثّل البيانات الثنائية العشوائية كنص بدقة.',
    'Choose Component for a query value or path segment, or Full URL to keep :/?&=# intact.':
      'اختر «مكوّن» لقيمة استعلام أو جزء من المسار، أو «رابط كامل» للحفاظ على :/?&=#.',
    'Paste the value and press Convert.': 'الصق القيمة واضغط «تحويل».',
    'Component mode uses encodeURIComponent, which escapes reserved characters such as & and =.':
      'وضع المكوّن يستخدم encodeURIComponent، الذي يهرّب الأحرف المحجوزة مثل & و=.',
    'Full URL mode uses encodeURI, which leaves the URL structure readable.':
      'وضع الرابط الكامل يستخدم encodeURI، الذي يبقي بنية الرابط مقروءة.',
    'Paste the text or HTML entities.': 'الصق النص أو كيانات HTML.',
    'Press Convert and copy the result.': 'اضغط «تحويل» وانسخ النتيجة.',
    'Decoded output is shown as text only; it is never inserted into the page as HTML.':
      'المخرج المفكوك يُعرض كنص فقط، ولا يُدرج في الصفحة كـHTML أبدًا.',
    'Numeric entities such as &#169; and &#x1F600; are supported alongside named entities.':
      'الكيانات الرقمية مثل &#169; و&#x1F600; مدعومة إلى جانب الكيانات المسمّاة.',
    'Choose the direction: text to code points, text to escapes, or escapes to text.':
      'اختر الاتجاه: نص إلى نقاط كود، أو نص إلى تسلسلات هروب، أو هروب إلى نص.',
    'Paste the input.': 'الصق المدخل.',
    'Escapes use the \\uXXXX form; characters outside the Basic Multilingual Plane become a surrogate pair.':
      'الهروب يستخدم صيغة \\uXXXX؛ والأحرف خارج المستوى الأساسي متعدد اللغات تصبح زوجًا بديلًا.',
    'Choose how many UUIDs you need.': 'اختر عدد قيم UUID التي تحتاجها.',
    'Press Generate.': 'اضغط «توليد».',
    'Copy a single value or copy all of them at once.': 'انسخ قيمة واحدة أو انسخها كلها مرة واحدة.',
    'Values are version 4 UUIDs generated with crypto.getRandomValues.':
      'القيم من نوع UUID الإصدار 4 مولّدة بـcrypto.getRandomValues.',
    'The validator accepts any RFC 4122 UUID and reports its version and variant.':
      'المدقّق يقبل أي UUID من RFC 4122 ويذكر إصداره ونوعه.',
    'Set the length and choose the character sets to include.':
      'حدّد الطول واختر مجموعات الأحرف المطلوبة.',
    'Copy the password you want to use.': 'انسخ كلمة المرور التي تريد استخدامها.',
    'Randomness comes from crypto.getRandomValues, not Math.random.':
      'العشوائية تأتي من crypto.getRandomValues لا من Math.random.',
    'Generated passwords are never stored, logged or sent anywhere.':
      'كلمات المرور المولّدة لا تُحفظ ولا تُسجَّل ولا تُرسل إلى أي مكان.',
    'Choose paragraphs, sentences or words.': 'اختر فقرات أو جملًا أو كلمات.',
    'Set how many you need and press Generate.': 'حدّد الكمية واضغط «توليد».',
    'Copy the text into your design or document.': 'انسخ النص إلى تصميمك أو مستندك.',
    'Paste a Unix timestamp, or pick a date and time in the other panel.':
      'الصق طابع Unix الزمني، أو اختر تاريخًا ووقتًا في اللوحة الأخرى.',
    'Choose seconds or milliseconds for timestamps.':
      'اختر الثواني أو المللي ثانية للطوابع الزمنية.',
    'Press Convert to see UTC, your local time and ISO 8601 output.':
      'اضغط «تحويل» لترى UTC وتوقيتك المحلي ومخرج ISO 8601.',
    'Use the Now button to fill the current time.': 'استخدم زر «الآن» لملء الوقت الحالي.',
    'Paste a colour in HEX, RGB or HSL form.': 'الصق لونًا بصيغة HEX أو RGB أو HSL.',
    'Press Convert.': 'اضغط «تحويل».',
    'Copy any of the resulting formats, or use the preview swatch to check it.':
      'انسخ أي صيغة من النتائج، أو استخدم مربع المعاينة للتحقق.',
    'Alpha is preserved in RGBA and HSLA output.': 'الشفافية محفوظة في مخرج RGBA وHSLA.',
    'Paste the text to hash.': 'الصق النص المطلوب تجزئته.',
    'Choose SHA-256, SHA-384 or SHA-512.': 'اختر SHA-256 أو SHA-384 أو SHA-512.',
    'Press Hash and copy the hex digest.': 'اضغط «تجزئة» وانسخ البصمة السداسية عشرية.',
    'Hashes are computed with the Web Crypto API.': 'التجزئات تُحسب بـWeb Crypto API.',
    'Hashing is one-way and is not encryption; never use a bare hash to store passwords.':
      'التجزئة في اتجاه واحد وليست تشفيرًا؛ لا تستخدم بصمة مجرّدة لتخزين كلمات المرور.',
    'Enter a pattern without the surrounding slashes.':
      'أدخل نمطًا بدون الشرطتين المائلتين المحيطتين.',
    'Set the flags you need: g, i, m, s, u and y.': 'اضبط الأعلام التي تحتاجها: g وi وm وs وu وy.',
    'Paste the test text and press Test to see matches, positions and capture groups.':
      'الصق نص الاختبار واضغط «اختبار» لترى التطابقات ومواضعها ومجموعات الالتقاط.',
    'Patterns and test text are limited in size, and the match count is capped, to protect the page from catastrophic backtracking.':
      'حجم الأنماط ونص الاختبار محدود، وعدد التطابقات محدود، لحماية الصفحة من التراجع الكارثي.',
    'The tester runs JavaScript regular expressions in your browser; it does not use a backend engine.':
      'المختبِر يشغّل تعابير JavaScript النمطية في متصفحك، ولا يستخدم محرّكًا في الخادم.',
    'Paste a SQL query.': 'الصق استعلام SQL.',
    'Choose the indentation and whether keywords should be uppercased.':
      'اختر المسافة البادئة وهل تكون الكلمات المفتاحية بحروف كبيرة.',
    'Press Format and copy the result.': 'اضغط «تنسيق» وانسخ النتيجة.',
    'String literals, quoted identifiers and comments are preserved exactly.':
      'النصوص الحرفية والمعرّفات بين علامات الاقتباس والتعليقات تبقى كما هي بالضبط.',
    'The formatter does not validate SQL; it reformats tokens it recognises and leaves the rest untouched.':
      'المنسّق لا يتحقق من صحة SQL؛ يعيد تنسيق الرموز التي يتعرّف عليها ويترك الباقي كما هو.',
    'Paste a 24-character ObjectId.': 'الصق ObjectId من 24 حرفًا.',
    'Press Decode.': 'اضغط «فكّ».',
    'Read the timestamp, the 5-byte random value and the 3-byte counter.':
      'اقرأ الطابع الزمني والقيمة العشوائية ذات 5 بايتات والعدّاد ذا 3 بايتات.',
    'The timestamp is accurate to the second. It reflects when the id was generated, which is usually, but not always, when the document was created.':
      'الطابع الزمني دقيق إلى الثانية. يعكس وقت إنشاء المعرّف، وهو عادةً وقت إنشاء المستند وليس دائمًا.',
    'Paste a SELECT statement.': 'الصق جملة SELECT.',
    'Press Explain.': 'اضغط «اشرح».',
    'Read the clause breakdown, the tables and columns found, and the logical execution order.':
      'اقرأ تفصيل البنود والجداول والأعمدة الموجودة وترتيب التنفيذ المنطقي.',
    'Nothing is executed and no database connection is opened.':
      'لا شيء يُنفَّذ ولا يُفتح أي اتصال بقاعدة بيانات.',
    'Set the minute, hour, day of month, month and day of week fields.':
      'اضبط حقول الدقيقة والساعة ويوم الشهر والشهر ويوم الأسبوع.',
    'Read the generated expression and its plain-English description.':
      'اقرأ التعبير المولّد ووصفه بلغة واضحة.',
    'Copy the expression, or paste an existing one into the validator.':
      'انسخ التعبير، أو الصق تعبيرًا موجودًا في المدقّق.',
    'This builds standard five-field cron expressions. Extensions such as @reboot or seconds fields are implementation-specific and are reported as unsupported.':
      'هذا يبني تعبيرات cron قياسية بخمسة حقول. الامتدادات مثل @reboot أو حقل الثواني تخصّ تطبيقات معيّنة وتُعرض كغير مدعومة.',
    'Tick read, write and execute for owner, group and others.':
      'حدّد القراءة والكتابة والتنفيذ للمالك والمجموعة والآخرين.',
    'Read the octal value, for example 755, and the symbolic form, for example rwxr-xr-x.':
      'اقرأ القيمة الثمانية، مثل 755، والصيغة الرمزية، مثل rwxr-xr-x.',
    'Or type an octal or symbolic value in the other panel to see it broken down.':
      'أو اكتب قيمة ثمانية أو رمزية في اللوحة الأخرى لتراها مفصّلة.',
    'Choose a scenario: static site, reverse proxy, or HTTPS with a redirect.':
      'اختر الحالة: موقع ثابت، أو وسيط عكسي، أو HTTPS مع تحويل.',
    'Fill in the domain, root path or upstream address.':
      'املأ النطاق أو مسار الجذر أو عنوان الخدمة الخلفية.',
    'Copy the generated server block and review it for your environment.':
      'انسخ server block المولّد وراجعه لبيئتك.',
    'Generated configuration is a starting template. It is not guaranteed to work unchanged on your server, and it does not test your certificates.':
      'الإعداد المولّد قالب بداية. لا يُضمن أن يعمل كما هو على سيرفرك، ولا يختبر شهاداتك.',
    'Search by command name, for example chmod, or by what you want to do, for example find files.':
      'ابحث باسم الأمر، مثل chmod، أو بما تريد فعله، مثل find files.',
    'Open a command to see its description, common options and examples.':
      'افتح أمرًا لترى وصفه وخياراته الشائعة وأمثلته.',
    'Copy an example and adapt the paths before running it.':
      'انسخ مثالًا وعدّل المسارات قبل تشغيله.',
    'Nothing is executed here. Commands marked destructive are flagged with a warning.':
      'لا شيء يُنفَّذ هنا. الأوامر المدمّرة معلَّمة بتحذير.',
    'Paste a JSON Web Token.': 'الصق JSON Web Token.',
    'Press Decode to see the header and payload.': 'اضغط «فكّ» لترى الترويسة والحمولة.',
    'Check the exp claim against the current time to see whether the token has expired.':
      'قارن الحقل exp بالوقت الحالي لتعرف هل انتهت صلاحية التوكن.',
    'Decoding is not verification. This page never validates a signature, so a decoded token is not proof that it is authentic.':
      'الفكّ ليس تحقّقًا. هذه الصفحة لا تتحقق من التوقيع أبدًا، فالتوكن المفكوك ليس دليلًا على أنه أصلي.',
    'Tokens are never sent anywhere.': 'التوكنات لا تُرسل إلى أي مكان.',
    'Type a password.': 'اكتب كلمة مرور.',
    'Read the strength estimate and the suggestions.': 'اقرأ تقدير القوة والاقتراحات.',
    'Adjust the password and watch the estimate change.': 'عدّل كلمة المرور وراقب تغيّر التقدير.',
    'The estimate is a local heuristic based on length, character variety, repetition and a list of very common passwords. It cannot guarantee that a password is safe.':
      'التقدير استدلال محلي يعتمد على الطول وتنوّع الأحرف والتكرار وقائمة بكلمات المرور الشائعة جدًا. ولا يضمن أن كلمة المرور آمنة.',
    'The password is never stored or transmitted.': 'كلمة المرور لا تُحفظ ولا تُرسل أبدًا.',
    'Search or scroll to a header.': 'ابحث أو مرّر إلى ترويسة.',
    'Read what it protects against, an example value and the trade-offs.':
      'اقرأ ما تحمي منه وقيمة مثال والمقايضات.',
    'Copy the example into your server configuration and test it before deploying.':
      'انسخ المثال إلى إعداد سيرفرك واختبره قبل النشر.',
    'Paste a hash.': 'الصق بصمة.',
    'Press Identify.': 'اضغط «تحديد».',
    'Read the list of algorithms whose output length and format match.':
      'اقرأ قائمة الخوارزميات التي يطابق طول مخرجها وصيغتها البصمة.',
    'Length narrows the possibilities but never proves the algorithm. Hashes of the same length can come from different algorithms, and a prefix such as $2b$ is a strong hint but not a guarantee.':
      'الطول يضيّق الاحتمالات لكنه لا يثبت الخوارزمية. بصمات بنفس الطول قد تأتي من خوارزميات مختلفة، وبداية مثل $2b$ تلميح قوي لا ضمان.',
    'Paste a URL.': 'الصق رابطًا.',
    'Press Parse.': 'اضغط «تحليل».',
    'Read each component and the query parameter table.': 'اقرأ كل مكوّن وجدول معاملات الاستعلام.',
    'Relative URLs are reported as such, because they have no origin of their own.':
      'الروابط النسبية تُعرض كذلك، لأنها بلا أصل خاص بها.',
    'Type a domain name, for example example.com.': 'اكتب اسم نطاق، مثل example.com.',
    'Pick the record type you want: A, AAAA, CNAME, MX, TXT, NS, SOA, CAA, SRV or PTR.':
      'اختر نوع السجل: A أو AAAA أو CNAME أو MX أو TXT أو NS أو SOA أو CAA أو SRV أو PTR.',
    'Press Look up and read the records, their TTL values and the resolver status.':
      'اضغط «استعلام» واقرأ السجلات وقيم TTL وحالة المحلّل.',
    'Browsers cannot make DNS queries themselves, so the lookup runs through a DevLune endpoint that asks a DNS-over-HTTPS resolver: Google Public DNS first, Cloudflare as a fallback.':
      'المتصفحات لا تستطيع تنفيذ استعلامات DNS بنفسها، لذا يجري الاستعلام عبر نقطة DevLune تسأل محلّل DNS-over-HTTPS: Google Public DNS أولًا وCloudflare كبديل.',
    'NXDOMAIN means the name does not exist. An empty answer with NOERROR means the name exists but has no record of that type.':
      'NXDOMAIN يعني أن الاسم غير موجود. وإجابة فارغة مع NOERROR تعني أن الاسم موجود لكن ليس له سجل من هذا النوع.',
    'Enter an IPv4 address such as 1.1.1.1, or an IPv6 address such as 2606:4700:4700::1111.':
      'أدخل عنوان IPv4 مثل 1.1.1.1، أو عنوان IPv6 مثل 2606:4700:4700::1111.',
    'Press Look up.': 'اضغط «استعلام».',
    'Read the address version, country, region, city, ASN, organisation and ISP.':
      'اقرأ إصدار العنوان والدولة والمنطقة والمدينة وASN والمؤسسة ومزوّد الخدمة.',
    'The address is validated before anything is sent, and an invalid address is rejected without a request.':
      'يُتحقق من العنوان قبل إرسال أي شيء، والعنوان غير الصحيح يُرفض دون طلب.',
    'Geolocation is approximate and usually resolves to a city or an ISP. It is often wrong for mobile networks and VPNs, and it never reveals a street address.':
      'تحديد الموقع تقريبي ويشير عادةً إلى مدينة أو مزوّد خدمة. وغالبًا يكون خاطئًا لشبكات الجوال والـVPN، ولا يكشف عنوان شارع أبدًا.',
    'Enter a URL, or just a host name, which is upgraded to https.':
      'أدخل رابطًا، أو اسم مضيف فقط وسيُرفَع إلى https.',
    'Press Check.': 'اضغط «فحص».',
    'Read the status line, the final URL after redirects, the security headers that are present and the ones that are missing.':
      'اقرأ سطر الحالة والرابط النهائي بعد التحويلات وترويسات الأمان الموجودة والمفقودة.',
    "A browser cannot read another site's response headers, so the request is made by a DevLune endpoint. Only the status line and headers are returned: the page body is never downloaded and cookie values are never sent back, only their names.":
      'المتصفح لا يستطيع قراءة ترويسات موقع آخر، لذا ينفّذ الطلب نقطة DevLune. يُعاد سطر الحالة والترويسات فقط: جسم الصفحة لا يُنزَّل أبدًا وقيم الكوكيز لا تُعاد، بل أسماؤها فقط.',
    'The endpoint refuses loopback, private, link-local and cloud metadata addresses, follows at most three redirects and validates each one.':
      'النقطة ترفض عناوين loopback والعناوين الخاصة وlink-local وعناوين بيانات السحابة، وتتبع ثلاثة تحويلات كحد أقصى وتتحقق من كل واحد.',
    'Enter a host name, for example example.com.': 'أدخل اسم مضيف، مثل example.com.',
    'Read the subject, issuer, validity dates, days remaining, hostname check and the certificate chain.':
      'اقرأ الموضوع والجهة المُصدِرة وتواريخ الصلاحية والأيام المتبقية وفحص اسم المضيف وسلسلة الشهادات.',
    "The report says exactly what was observed. A trusted chain means the certificate verified against the server's trust store; if it did not, the reason is shown rather than hidden.":
      'التقرير يقول ما لوحظ بالضبط. السلسلة الموثوقة تعني أن الشهادة تحققت مقابل مخزن الثقة في السيرفر؛ وإن لم تتحقق يُعرض السبب لا يُخفى.',
    'Port 443 is always used, and private or internal addresses are refused before any connection is opened.':
      'المنفذ 443 يُستخدم دائمًا، والعناوين الخاصة والداخلية تُرفض قبل فتح أي اتصال.',
    'Open the tool: the address is read automatically.': 'افتح الأداة: يُقرأ العنوان تلقائيًا.',
    'Press Check again after switching networks or a VPN.':
      'اضغط «تحقّق مرة أخرى» بعد تغيير الشبكة أو الـVPN.',
    'Use Copy to take the address with you.': 'استخدم «نسخ» لأخذ العنوان معك.',
    'The address is the one the server sees, which may be a router, a mobile network or a VPN rather than your device.':
      'العنوان هو ما يراه السيرفر، وقد يكون راوترًا أو شبكة جوال أو VPN لا جهازك.',
    'Nothing is stored: the endpoint reads the address from the connection and returns it in the same response.':
      'لا شيء يُحفظ: النقطة تقرأ العنوان من الاتصال وتعيده في نفس الاستجابة.',
  } as Record<string, string>,
  zh: {
    'Paste or type a JSON document in the input panel.': '在输入面板中粘贴或输入 JSON 文档。',
    'Pick an indentation of 2, 4 or 8 spaces, or use tabs.':
      '选择 2、4 或 8 个空格缩进，或者用制表符。',
    'Press Format to pretty-print the document, then copy the result.':
      '按「格式化」美化文档，然后复制结果。',
    'Formatting parses the document first, so invalid JSON is reported with the line and column instead of being reformatted.':
      '格式化会先解析文档，所以无效 JSON 会连同行列号一起报错，而不是被重新排版。',
    'Paste the JSON you want to check.': '粘贴你要检查的 JSON。',
    'Press Validate.': '按「校验」。',
    'Read the result: either a valid summary with the root type and key count, or an error with its position.':
      '查看结果：要么是包含根类型和键数量的有效摘要，要么是带位置的错误。',
    'Paste a JSON document.': '粘贴一个 JSON 文档。',
    'Press Minify to remove every unnecessary space and newline.':
      '按「压缩」去掉所有不必要的空格和换行。',
    'Copy the compact result, or check the size comparison to see how much was saved.':
      '复制压缩后的结果，或者查看体积对比了解省了多少。',
    'The document is validated before minifying, so broken JSON is never compressed.':
      '压缩前会先校验文档，所以坏掉的 JSON 永远不会被压缩。',
    'Press Load to build the tree.': '按「载入」生成树。',
    'Expand or collapse any object or array. Use Expand all and Collapse all for large documents.':
      '展开或折叠任意对象和数组。大文档可以用「全部展开」和「全部折叠」。',
    'Documents are capped at 2 MB so the page stays responsive.': '文档上限 2 MB，以保证页面流畅。',
    'Choose Encode or Decode.': '选择「编码」或「解码」。',
    'Paste your text or Base64 string.': '粘贴你的文本或 Base64 字符串。',
    'Press Convert, then copy the output.': '按「转换」，然后复制输出。',
    'Encoding is UTF-8 safe: non-ASCII characters round-trip correctly.':
      '编码对 UTF-8 安全：非 ASCII 字符可以原样往返。',
    'Base64 is an encoding, not encryption, and it cannot represent arbitrary binary data faithfully as text.':
      'Base64 是编码而不是加密，也无法把任意二进制数据忠实地表示为文本。',
    'Choose Component for a query value or path segment, or Full URL to keep :/?&=# intact.':
      '查询值或路径片段选「组成部分」，想保留 :/?&=# 结构就选「完整 URL」。',
    'Paste the value and press Convert.': '粘贴内容并按「转换」。',
    'Component mode uses encodeURIComponent, which escapes reserved characters such as & and =.':
      '组成部分模式使用 encodeURIComponent，会转义 & 和 = 等保留字符。',
    'Full URL mode uses encodeURI, which leaves the URL structure readable.':
      '完整 URL 模式使用 encodeURI，URL 结构仍然可读。',
    'Paste the text or HTML entities.': '粘贴文本或 HTML 实体。',
    'Press Convert and copy the result.': '按「转换」并复制结果。',
    'Decoded output is shown as text only; it is never inserted into the page as HTML.':
      '解码后的内容只作为文本显示，绝不会作为 HTML 插入页面。',
    'Numeric entities such as &#169; and &#x1F600; are supported alongside named entities.':
      '除了命名实体，也支持 &#169; 和 &#x1F600; 这类数字实体。',
    'Choose the direction: text to code points, text to escapes, or escapes to text.':
      '选择方向：文本转码点、文本转转义序列，或转义序列转文本。',
    'Paste the input.': '粘贴输入内容。',
    'Escapes use the \\uXXXX form; characters outside the Basic Multilingual Plane become a surrogate pair.':
      '转义使用 \\uXXXX 形式；基本多文种平面之外的字符会变成代理对。',
    'Choose how many UUIDs you need.': '选择你需要的 UUID 数量。',
    'Press Generate.': '按「生成」。',
    'Copy a single value or copy all of them at once.': '可以复制单个值，也可以一次全部复制。',
    'Values are version 4 UUIDs generated with crypto.getRandomValues.':
      '这些是版本 4 的 UUID，由 crypto.getRandomValues 生成。',
    'The validator accepts any RFC 4122 UUID and reports its version and variant.':
      '校验器接受任何符合 RFC 4122 的 UUID，并报告其版本和变体。',
    'Set the length and choose the character sets to include.': '设置长度并选择要包含的字符集。',
    'Copy the password you want to use.': '复制你要使用的密码。',
    'Randomness comes from crypto.getRandomValues, not Math.random.':
      '随机性来自 crypto.getRandomValues，不是 Math.random。',
    'Generated passwords are never stored, logged or sent anywhere.':
      '生成的密码从不保存、记录或发送到任何地方。',
    'Choose paragraphs, sentences or words.': '选择段落、句子或单词。',
    'Set how many you need and press Generate.': '设定数量并按「生成」。',
    'Copy the text into your design or document.': '把文本复制到你的设计或文档里。',
    'Paste a Unix timestamp, or pick a date and time in the other panel.':
      '粘贴 Unix 时间戳，或者在另一个面板里选择日期和时间。',
    'Choose seconds or milliseconds for timestamps.': '时间戳选择秒或毫秒。',
    'Press Convert to see UTC, your local time and ISO 8601 output.':
      '按「转换」查看 UTC、本地时间和 ISO 8601 输出。',
    'Use the Now button to fill the current time.': '用「现在」按钮填入当前时间。',
    'Paste a colour in HEX, RGB or HSL form.': '粘贴 HEX、RGB 或 HSL 格式的颜色。',
    'Press Convert.': '按「转换」。',
    'Copy any of the resulting formats, or use the preview swatch to check it.':
      '复制任意一种结果格式，或者用预览色块确认。',
    'Alpha is preserved in RGBA and HSLA output.': 'RGBA 和 HSLA 输出会保留透明度。',
    'Paste the text to hash.': '粘贴要计算哈希的文本。',
    'Choose SHA-256, SHA-384 or SHA-512.': '选择 SHA-256、SHA-384 或 SHA-512。',
    'Press Hash and copy the hex digest.': '按「计算哈希」并复制十六进制摘要。',
    'Hashes are computed with the Web Crypto API.': '哈希由 Web Crypto API 计算。',
    'Hashing is one-way and is not encryption; never use a bare hash to store passwords.':
      '哈希是单向的，不是加密；绝不要用裸哈希保存密码。',
    'Enter a pattern without the surrounding slashes.': '输入模式时不要带首尾的斜杠。',
    'Set the flags you need: g, i, m, s, u and y.': '设置需要的标志：g、i、m、s、u 和 y。',
    'Paste the test text and press Test to see matches, positions and capture groups.':
      '粘贴测试文本并按「测试」，查看匹配、位置和捕获组。',
    'Patterns and test text are limited in size, and the match count is capped, to protect the page from catastrophic backtracking.':
      '模式和测试文本都有大小上限，匹配数量也有限制，以防页面遭遇灾难性回溯。',
    'The tester runs JavaScript regular expressions in your browser; it does not use a backend engine.':
      '测试器在你的浏览器中运行 JavaScript 正则，不使用后端引擎。',
    'Paste a SQL query.': '粘贴一条 SQL 查询。',
    'Choose the indentation and whether keywords should be uppercased.':
      '选择缩进，以及关键字是否大写。',
    'Press Format and copy the result.': '按「格式化」并复制结果。',
    'String literals, quoted identifiers and comments are preserved exactly.':
      '字符串字面量、带引号的标识符和注释原样保留。',
    'The formatter does not validate SQL; it reformats tokens it recognises and leaves the rest untouched.':
      '格式化器不校验 SQL；它只重排能识别的记号，其余保持不变。',
    'Paste a 24-character ObjectId.': '粘贴一个 24 字符的 ObjectId。',
    'Press Decode.': '按「解码」。',
    'Read the timestamp, the 5-byte random value and the 3-byte counter.':
      '查看时间戳、5 字节随机值和 3 字节计数器。',
    'The timestamp is accurate to the second. It reflects when the id was generated, which is usually, but not always, when the document was created.':
      '时间戳精确到秒。它反映的是 id 生成的时间，通常但不总是文档创建的时间。',
    'Paste a SELECT statement.': '粘贴一条 SELECT 语句。',
    'Press Explain.': '按「解释」。',
    'Read the clause breakdown, the tables and columns found, and the logical execution order.':
      '查看子句拆解、找到的表和列，以及逻辑执行顺序。',
    'Nothing is executed and no database connection is opened.':
      '不会执行任何语句，也不会打开数据库连接。',
    'Set the minute, hour, day of month, month and day of week fields.':
      '设置分钟、小时、日、月和星期字段。',
    'Read the generated expression and its plain-English description.':
      '查看生成的表达式及其通俗说明。',
    'Copy the expression, or paste an existing one into the validator.':
      '复制表达式，或者把已有表达式粘贴到校验器里。',
    'This builds standard five-field cron expressions. Extensions such as @reboot or seconds fields are implementation-specific and are reported as unsupported.':
      '这里生成标准五字段 cron 表达式。@reboot 或秒字段之类的扩展因实现而异，会标记为不支持。',
    'Tick read, write and execute for owner, group and others.':
      '为属主、组和其他人勾选读、写、执行。',
    'Read the octal value, for example 755, and the symbolic form, for example rwxr-xr-x.':
      '查看八进制值（例如 755）和符号形式（例如 rwxr-xr-x）。',
    'Or type an octal or symbolic value in the other panel to see it broken down.':
      '也可以在另一个面板输入八进制或符号值，查看它的拆解。',
    'Choose a scenario: static site, reverse proxy, or HTTPS with a redirect.':
      '选择场景：静态站点、反向代理，或带跳转的 HTTPS。',
    'Fill in the domain, root path or upstream address.': '填写域名、根路径或上游地址。',
    'Copy the generated server block and review it for your environment.':
      '复制生成的 server 块，并按你的环境复核。',
    'Generated configuration is a starting template. It is not guaranteed to work unchanged on your server, and it does not test your certificates.':
      '生成的配置是起步模板。不保证在你的服务器上原样可用，也不会测试你的证书。',
    'Search by command name, for example chmod, or by what you want to do, for example find files.':
      '按命令名搜索（例如 chmod），或按你想做的事搜索（例如 find files）。',
    'Open a command to see its description, common options and examples.':
      '打开一个命令，查看说明、常用参数和示例。',
    'Copy an example and adapt the paths before running it.': '复制示例，运行前先改好路径。',
    'Nothing is executed here. Commands marked destructive are flagged with a warning.':
      '这里不会执行任何东西。标记为破坏性的命令会带警告。',
    'Paste a JSON Web Token.': '粘贴一个 JSON Web Token。',
    'Press Decode to see the header and payload.': '按「解码」查看头部和载荷。',
    'Check the exp claim against the current time to see whether the token has expired.':
      '把 exp 声明与当前时间对比，判断令牌是否过期。',
    'Decoding is not verification. This page never validates a signature, so a decoded token is not proof that it is authentic.':
      '解码不等于验签。本页从不校验签名，所以解码成功不代表令牌是真的。',
    'Tokens are never sent anywhere.': '令牌不会发送到任何地方。',
    'Type a password.': '输入一个密码。',
    'Read the strength estimate and the suggestions.': '查看强度估算和建议。',
    'Adjust the password and watch the estimate change.': '调整密码，观察估算变化。',
    'The estimate is a local heuristic based on length, character variety, repetition and a list of very common passwords. It cannot guarantee that a password is safe.':
      '这个估算基于长度、字符多样性、重复情况和一份极常见密码列表，是本地启发式判断，无法保证密码安全。',
    'The password is never stored or transmitted.': '密码从不保存，也不传输。',
    'Search or scroll to a header.': '搜索或滚动到一个响应头。',
    'Read what it protects against, an example value and the trade-offs.':
      '查看它防护什么、示例值以及取舍。',
    'Copy the example into your server configuration and test it before deploying.':
      '把示例复制到你的服务器配置里，部署前先测试。',
    'Paste a hash.': '粘贴一个哈希。',
    'Press Identify.': '按「识别」。',
    'Read the list of algorithms whose output length and format match.':
      '查看输出长度和格式与之相符的算法列表。',
    'Length narrows the possibilities but never proves the algorithm. Hashes of the same length can come from different algorithms, and a prefix such as $2b$ is a strong hint but not a guarantee.':
      '长度能缩小范围，但永远不能证明算法。同样长度的哈希可能来自不同算法，$2b$ 之类的前缀是强提示，但不是保证。',
    'Paste a URL.': '粘贴一个 URL。',
    'Press Parse.': '按「解析」。',
    'Read each component and the query parameter table.': '查看每个组成部分和查询参数表。',
    'Relative URLs are reported as such, because they have no origin of their own.':
      '相对 URL 会标为相对，因为它们没有自己的来源。',
    'Type a domain name, for example example.com.': '输入域名，例如 example.com。',
    'Pick the record type you want: A, AAAA, CNAME, MX, TXT, NS, SOA, CAA, SRV or PTR.':
      '选择记录类型：A、AAAA、CNAME、MX、TXT、NS、SOA、CAA、SRV 或 PTR。',
    'Press Look up and read the records, their TTL values and the resolver status.':
      '按「查询」，查看记录、TTL 值和解析器状态。',
    'Browsers cannot make DNS queries themselves, so the lookup runs through a DevLune endpoint that asks a DNS-over-HTTPS resolver: Google Public DNS first, Cloudflare as a fallback.':
      '浏览器本身无法做 DNS 查询，所以查询经 DevLune 接口交给 DNS-over-HTTPS 解析器：先问 Google Public DNS，失败时用 Cloudflare。',
    'NXDOMAIN means the name does not exist. An empty answer with NOERROR means the name exists but has no record of that type.':
      'NXDOMAIN 表示该名称不存在。返回 NOERROR 但答案为空，表示名称存在但没有该类型的记录。',
    'Enter an IPv4 address such as 1.1.1.1, or an IPv6 address such as 2606:4700:4700::1111.':
      '输入 IPv4 地址（例如 1.1.1.1），或 IPv6 地址（例如 2606:4700:4700::1111）。',
    'Press Look up.': '按「查询」。',
    'Read the address version, country, region, city, ASN, organisation and ISP.':
      '查看地址版本、国家、地区、城市、ASN、机构和运营商。',
    'The address is validated before anything is sent, and an invalid address is rejected without a request.':
      '发送任何内容前都会先校验地址，无效地址会被直接拒绝，不发请求。',
    'Geolocation is approximate and usually resolves to a city or an ISP. It is often wrong for mobile networks and VPNs, and it never reveals a street address.':
      '地理位置是近似的，通常定位到城市或运营商。对移动网络和 VPN 经常不准，也从不会显示街道地址。',
    'Enter a URL, or just a host name, which is upgraded to https.':
      '输入 URL，或者只输入主机名，会自动升级为 https。',
    'Press Check.': '按「检查」。',
    'Read the status line, the final URL after redirects, the security headers that are present and the ones that are missing.':
      '查看状态行、跳转后的最终 URL、已设置和缺失的安全响应头。',
    "A browser cannot read another site's response headers, so the request is made by a DevLune endpoint. Only the status line and headers are returned: the page body is never downloaded and cookie values are never sent back, only their names.":
      '浏览器无法读取其他网站的响应头，所以由 DevLune 接口发起请求。只返回状态行和响应头：页面正文从不下载，Cookie 值从不返回，只返回名称。',
    'The endpoint refuses loopback, private, link-local and cloud metadata addresses, follows at most three redirects and validates each one.':
      '接口拒绝回环、私有、链路本地和云元数据地址，最多跟随三次跳转，并对每一次做校验。',
    'Enter a host name, for example example.com.': '输入主机名，例如 example.com。',
    'Read the subject, issuer, validity dates, days remaining, hostname check and the certificate chain.':
      '查看主体、签发者、有效期、剩余天数、主机名校验和证书链。',
    "The report says exactly what was observed. A trusted chain means the certificate verified against the server's trust store; if it did not, the reason is shown rather than hidden.":
      '报告只写实际观察到的内容。受信任的证书链表示证书通过了服务器的信任库校验；如果没通过，会显示原因而不是隐藏。',
    'Port 443 is always used, and private or internal addresses are refused before any connection is opened.':
      '始终使用 443 端口，私有或内部地址在建立连接前就被拒绝。',
    'Open the tool: the address is read automatically.': '打开工具即可：地址会自动读取。',
    'Press Check again after switching networks or a VPN.': '切换网络或 VPN 后按「再检查一次」。',
    'Use Copy to take the address with you.': '用「复制」把地址带走。',
    'The address is the one the server sees, which may be a router, a mobile network or a VPN rather than your device.':
      '这个地址是服务器看到的地址，可能是路由器、移动网络或 VPN，而不是你的设备。',
    'Nothing is stored: the endpoint reads the address from the connection and returns it in the same response.':
      '不会保存任何内容：接口从连接中读取地址，并在同一个响应里返回。',
  } as Record<string, string>,
};
