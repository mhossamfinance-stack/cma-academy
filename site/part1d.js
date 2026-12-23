// Part 1, coverage set: original questions on subtopics the bank had little or nothing on. Append only.
tag(1, () => {
  t('1A1', R => { const s = R(2, 9) * 100, c = R(20, 40), p = c + R(5, 15), r = s / 2;
    return [`A company uses the cost method. It bought ${n(s)} of its own shares at $${c} and later reissued ${n(r)} of them at $${p}. What is the effect of the reissuance on net income?`, 'No effect', `الفرق ${n(r * (p - c))} بيروح paid-in capital. الشركة ما بتكسبش من التعامل في أسهمها.`,
      [[`Increase of ${usd(r * (p - c))}`, 'ده بيتسجل في paid-in capital، مش ربح.'], [`Increase of ${usd(r * p)}`, 'ده المتحصل كله.'], [`Decrease of ${usd(r * c)}`, 'دي تكلفة الأسهم المعاد إصدارها.']]]; });
  t('1A1', R => { const s = R(10, 50, 5) * 1e3, k = [5, 10][R(0, 1)], m = R(15, 40), sn = s * k / 100;
    return [`A company has ${n(s)} shares of $1 par common stock outstanding and declares a ${k}% stock dividend when the market price is $${m}. By how much are retained earnings reduced?`, usd(sn * m), `Small stock dividend بيتقيم بسعر السوق: ${n(sn)} × $${m}`,
      [[usd(sn), 'القيمة الاسمية للتوزيعات الكبيرة (أكتر من 20–25%).'], [usd(sn * (m - 1)), 'ده الجزء اللي بيروح paid-in capital.'], ['$0', 'فيه تحويل من الأرباح المحتجزة لرأس المال.']]]; });
  q('1A1', 'On which date does a company record a liability for a cash dividend?', 'Declaration date', 'ساعتها بينشأ التزام قانوني.', 'Date of record', 'بيحدد مين المستحق، ومفيش قيد.', 'Payment date', 'ساعتها الالتزام بيتسدد.', 'Ex-dividend date', 'تاريخ تداول في السوق.');
  q('1A1', 'The two fundamental qualitative characteristics of useful financial information are', 'relevance and faithful representation', 'الأساسيتين في الإطار المفاهيمي.', 'comparability and timeliness', 'معززتين (enhancing).', 'verifiability and understandability', 'معززتين.', 'conservatism and materiality', 'التحفظ مش خاصية أساسية.');
  q('1A1', 'How are the results of a discontinued operation presented in the income statement?', 'Net of tax, after income from continuing operations', 'عشان المستخدم يفصل المستمر عن المتوقف.', 'Before tax, as part of operating income', 'بتشوه نتيجة المستمر.', 'In other comprehensive income', 'جزء من صافي الربح.', 'Directly in retained earnings', 'ده لتصحيح أخطاء سابقة.');
});
tag(2, () => {
  q('1A2', 'Under the allowance method, writing off a specific uncollectible account has what effect on net accounts receivable?', 'No effect', 'العملاء والمخصص بيقلوا بنفس المبلغ.', 'Decrease', 'الأثر حصل وقت تكوين المخصص.', 'Increase', 'مفيش زيادة.', 'Decrease only if the account is over one year old', 'العمر ما بيغيرش القيد.');
  t('1A2', R => { const a = R(1, 4) * 100, c1 = R(10, 20), b = R(2, 5) * 100, c2 = c1 + R(2, 6), s = a + b - R(1, 2) * 50, av = (a * c1 + b * c2) / (a + b);
    return [`Beginning inventory was ${a} units at $${c1}, and ${b} units were purchased at $${c2}. The company sold ${s} units. Under the periodic weighted-average method, what is cost of goods sold?`, usd(s * av), `المتوسط = ${n(a * c1 + b * c2)} ÷ ${a + b} = ${av.toFixed(2)}، × ${s}`,
      [[usd(s * (c1 + c2) / 2), 'متوسط بسيط للسعرين من غير كميات.'], [usd((a + b - s) * av), 'ده مخزون آخر المدة.'], [usd(s <= b ? s * c2 : b * c2 + (s - b) * c1), 'ده LIFO.']]]; });
  q('1A2', 'A LIFO company sells more units than it purchases during a year of rising prices. The most likely result is', 'higher reported gross profit from old, low-cost layers', 'اسمها LIFO liquidation.', 'lower reported gross profit from new, high-cost layers', 'الطبقات القديمة أرخص.', 'an increase in the LIFO reserve', 'الاحتياطي بيقل.', 'no change in the cost of goods sold per unit', 'المتوسط بينزل.');
});
tag(3, () => {
  q('1A3', 'A company owns 5% of the common stock of a publicly traded company and has no significant influence. Changes in fair value are generally reported in', 'net income', 'قاعدة استثمارات حقوق الملكية في US GAAP.', 'other comprehensive income', 'ده لـ AFS debt.', 'retained earnings directly', 'بتمر على قائمة الدخل.', 'the notes only', 'لازم اعتراف.');
  t('1A3', R => { const c = R(10, 40, 2) * 1e4, l = [15, 17, 20][R(0, 2)], u = [5, 8, 10][R(0, 2)];
    return [`A company buys a patent for ${usd(c)}. Its remaining legal life is ${l} years and its estimated useful life is ${u} years. What is annual straight-line amortization?`, usd(c / u), `العمر الأقصر: ${n(c)} ÷ ${u}`,
      [[usd(c / l), 'استخدم العمر القانوني الأطول.'], ['$0', 'العمر محدد، فلازم استنفاد.'], [usd(c / (l + u)), 'جمع العمرين.']]]; });
});
tag(5, () => {
  q('1A3', 'A long-lived asset classified as held for sale is reported at', 'the lower of carrying amount or fair value less costs to sell', 'والإهلاك بيقف.', 'the higher of carrying amount or fair value', 'مفيش رفع فوق الدفترية.', 'original cost less salvage value', 'مش أساس القياس.', 'undiscounted future cash flows', 'دي لاختبار الأصول المحتفظ بها للاستخدام.');
});
tag(7, () => {
  q('1D1', 'A cost that can be traced to a cost object in an economically feasible way is a', 'direct cost', 'التتبع هو المعيار.', 'common cost', 'مشترك بين أكتر من cost object.', 'period cost', 'تصنيف توقيت مش تتبع.', 'sunk cost', 'تصنيف للقرارات.');
  q('1D1', 'The salary a student gives up to attend graduate school is an example of', 'an opportunity cost', 'منفعة البديل المتروك.', 'a sunk cost', 'مش تكلفة ماضية.', 'a joint cost', 'خاصة بمنتجات مشتركة.', 'a conversion cost', 'عمالة + أعباء تصنيع.');
  q('1D1', 'Supervisors must be added for every 20 machines in use. Supervisory salaries are best described as', 'a step cost', 'ثابت لمدى صغير ويقفز.', 'a variable cost', 'مش بيتغير مع كل وحدة.', 'a mixed cost', 'مفيش جزء متغير مستمر.', 'an opportunity cost', 'تكلفة مدفوعة فعلًا.');
  t('1D1', R => { const m = R(20, 60, 5) * 1e3, l = R(20, 60, 5) * 1e3 + 1e3, o = R(20, 60, 5) * 1e3 + 2e3;
    return [`A company incurred direct materials of ${usd(m)}, direct labor of ${usd(l)}, and manufacturing overhead of ${usd(o)}. What are its prime costs?`, usd(m + l), 'مواد مباشرة + عمالة مباشرة',
      [[usd(l + o), 'دي conversion costs.'], [usd(m + l + o), 'دي إجمالي تكلفة التصنيع.'], [usd(m + o), 'العمالة المباشرة جزء من prime.']]]; });
});
tag(8, () => {
  q('1D2', 'At which stage of a product’s life cycle are most of its total costs committed, even though few have yet been incurred?', 'Design', 'قرارات التصميم بتحدد التكاليف اللاحقة.', 'Production', 'التكلفة بتتصرف هنا، بس الالتزام بيها حصل قبلها.', 'Distribution', 'متأخرة.', 'Customer service', 'آخر مرحلة.');
});
tag(9, () => {
  q('1D3', 'Under normal costing, which amounts are charged to work-in-process?', 'Actual direct materials, actual direct labor, and applied overhead', 'الأعباء بمعدل مسبق × أساس فعلي.', 'Actual direct materials, actual direct labor, and actual overhead', 'ده actual costing.', 'Standard direct materials, standard direct labor, and standard overhead', 'ده standard costing.', 'Budgeted direct materials, budgeted direct labor, and actual overhead', 'مفيش نظام بالشكل ده.');
  t('1D3', R => { const w = R(1, 3) * 1e4, f = R(2, 4) * 1e4, c = 1e5 - w - f, u = R(5, 20) * 1e3;
    return [`Overhead was underapplied by ${usd(u)}. Before adjustment, ending work-in-process is ${usd(w)}, finished goods are ${usd(f)}, and cost of goods sold is ${usd(c)}. If the variance is prorated on these balances, how much is added to cost of goods sold?`, usd(u * c / 1e5), `${n(u)} × ${n(c)} ÷ 100,000`,
      [[usd(u), 'ده لو كله اتقفل في COGS.'], [usd(u * (w + f) / 1e5), 'ده نصيب المخزون.'], [usd(u / 3), 'قسّم بالتساوي على الحسابات.']]]; });
});
tag(12, () => {
  t('1B1', R => { const g = R(8, 15) * 1e4, b = R(2, 5) * 1e4, s = R(4, 6) * 1e4, p = [.4, .5, .6][R(0, 2)], ev = p * g - (1 - p) * b, best = Math.max(ev, s), wp = p * g + (1 - p) * s;
    return [`An expansion earns ${usd(g)} if demand is high (probability ${pct(p, 0)}) and loses ${usd(b)} if demand is low. Not expanding earns ${usd(s)} either way. What is the maximum amount the company should pay for a perfect forecast of demand?`, usd(wp - best), `بمعلومة كاملة: ${n(wp)}. أحسن قيمة متوقعة من غيرها: ${n(best)}`,
      [[usd(wp), 'دي القيمة المتوقعة مع المعلومة، ولازم تطرح أحسن بديل من غيرها.'], [usd(Math.abs(ev - s)), 'ده الفرق بين البديلين.'], [usd(g - s), 'تجاهل الاحتمالات.']]]; });
  q('1B1', 'Which analysis studies political, economic, social, technological, environmental, and legal factors?', 'PESTEL analysis', 'عوامل البيئة الخارجية الكلية.', 'BCG matrix', 'محفظة منتجات.', 'Value chain analysis', 'أنشطة داخلية.', 'Variance analysis', 'رقابة على الموازنة.');
});
tag(14, () => {
  t('1B3', R => { const s = [R(20, 30) * 1e3, R(31, 40) * 1e3], c = R(4, 9), f = R(3, 8) * 1e4, d = R(1, 2) * 1e4;
    return [`Variable selling expenses are budgeted at $${c} per unit sold. Fixed selling and administrative expenses are ${usd(f)} a month, including ${usd(d)} of depreciation. Budgeted sales are ${n(s[0])} units in May and ${n(s[1])} units in June. What cash is budgeted for selling and administrative expenses in June?`, usd(c * s[1] + f - d), `${c} × ${n(s[1])} + ${n(f)} − ${n(d)} إهلاك`,
      [[usd(c * s[1] + f), 'نسي يستبعد الإهلاك.'], [usd(c * s[0] + f - d), 'استخدم مبيعات مايو.'], [usd(c * s[1]), 'نسي المصاريف الثابتة.']]]; });
});
tag(15, () => {
  t('1C1', R => { const pa = R(4, 8), pb = pa + R(2, 6), q0 = R(4, 10) * 1e3, a = [.7, .5][R(0, 1)], std = .6 * pa + .4 * pb, act = a * pa + (1 - a) * pb, v = q0 * (act - std);
    return [`A blend’s standard mix is 60% Material A at $${pa} per pound and 40% Material B at $${pb} per pound. Actual usage totaled ${n(q0)} pounds, ${pct(a, 0)} of it Material A. What is the direct materials mix variance?`, fu(v, v < 0), `متوسط السعر المعياري بالمزيج الفعلي ${act.toFixed(2)} مقابل ${std.toFixed(2)}، × ${n(q0)}`,
      [[fu(v, v > 0), a > .6 ? 'مادة رخيصة أكتر = favorable.' : 'مادة غالية أكتر = unfavorable.'], [fu(q0 * Math.abs(a - .6) * pa, v < 0), 'حسب مادة A بس.'], [fu(q0 * Math.abs(a - .6) * pb, v < 0), 'حسب مادة B بس.']]]; });
  t('1C1', R => { const w = R(5, 12), sq = R(5, 12) * 1e3, aq = sq + R(1, 4) * 200;
    return [`Standard input for the output achieved was ${n(sq)} pounds at a weighted-average standard cost of $${w} per pound. Actual input was ${n(aq)} pounds. What is the direct materials yield variance?`, fu((aq - sq) * w, false), `(${n(aq)} − ${n(sq)}) × $${w}. مدخلات أكتر لنفس الناتج`,
      [[fu((aq - sq) * w, true), 'استخدم مدخلات أكتر من المسموح = unfavorable.'], [fu((aq - sq) * (w + 2), false), 'لازم متوسط التكلفة المعياري.'], [usd(0), 'الكميتين مختلفتين.']]]; });
  q('1C1', 'The direct materials usage (quantity) variance equals the sum of the', 'mix variance and yield variance', 'لما يكون فيه أكتر من مادة قابلة للاستبدال.', 'price variance and mix variance', 'السعر انحراف منفصل.', 'price variance and yield variance', 'السعر انحراف منفصل.', 'spending variance and volume variance', 'دي انحرافات أعباء.');
  t('1C1', R => { const ah = R(30, 70, 2) * 100, r = R(3, 9), d = R(1, 4) * 1e3, up = R(0, 1), act = ah * r + (up ? d : -d), sh = ah - 300;
    return [`Actual variable overhead was ${usd(act)} for ${n(ah)} actual direct labor hours. The standard rate is $${r} per hour, and ${n(sh)} standard hours were allowed. What is the variable overhead spending variance?`, fu(d, !up), `${n(act)} − ${n(ah)} × ${r} = ${up ? '' : '−'}${n(d)}`,
      [[fu(d, !!up), 'الاتجاه غلط.'], [fu(300 * r, false), 'ده efficiency variance.'], [fu(act - sh * r, act < sh * r), 'ده إجمالي انحراف الأعباء المتغيرة.']]]; });
});
tag(18, () => {
  q('1E2', 'Prenumbered shipping documents are accounted for each day. This control primarily addresses', 'completeness of recorded sales', 'رقم ناقص = شحنة ممكن ما اتسجلتش.', 'proper valuation of inventory', 'الترقيم ما بيقيسش القيمة.', 'authorization of credit sales', 'محتاج موافقة ائتمان.', 'accuracy of sales prices', 'محتاج مقارنة بقائمة الأسعار.');
  q('1E2', 'Before paying a vendor, the best combination of documents to match is the invoice,', 'purchase order, and receiving report', 'Three-way match: اتطلب، ووصل، واتفوتر.', 'bill of lading, and sales order', 'sales order خاص بمبيعاتنا.', 'packing slip, and bank statement', 'كشف البنك مش دليل استلام.', 'price list, and remittance advice', 'مش بيثبتوا الاستلام.');
  q('1E2', 'The receiving department’s copy of each purchase order omits the quantity ordered. The purpose is to', 'make receiving clerks count the goods independently', 'Blind copy: عشان ما ينقلش الرقم من الأمر.', 'reduce printing costs', 'مش الهدف.', 'allow purchasing to change the quantity later', 'هيبقى ضعف رقابي.', 'hide the vendor’s identity', 'المورد ظاهر عادي.');
  q('1E2', 'Which is the best control to prevent payroll checks for fictitious employees?', 'Human resources authorizes additions, separately from payroll processing', 'فصل الإضافة عن الصرف.', 'Payroll clerks distribute the checks they prepare', 'بيجمع مهام متعارضة.', 'Supervisors keep unclaimed checks', 'لازم تروح لجهة مستقلة زي الخزينة.', 'All employees are paid on the same day', 'مش بيمنع.');
  q('1E2', 'A company accepts data over the internet and adds a value computed from the message so the receiver can detect any change. This protects primarily', 'integrity', 'بيكشف أي تعديل أثناء النقل.', 'availability', 'استمرارية الخدمة.', 'confidentiality', 'محتاج تشفير.', 'scalability', 'قدرة على التوسع.');
});
tag(19, () => {
  q('1F1', 'Applying the COSO framework to data governance, assigning ownership of each data set to a named executive relates most closely to the', 'control environment', 'مسؤولية ومحاسبة واضحة.', 'monitoring activities component', 'متابعة وتقييم.', 'information and communication component', 'تدفق المعلومات.', 'risk assessment component', 'تحديد وتحليل المخاطر.');
  q('1F1', 'In a relational database, a field that uniquely identifies each record in a table is the', 'primary key', 'زي رقم العميل.', 'foreign key', 'بيربط بجدول تاني.', 'query', 'طلب بيانات.', 'data dictionary', 'وصف لتعريفات البيانات.');
  q('1F1', 'Which control best protects the quality of customer master data?', 'Restricting changes to authorized staff and logging every change', 'صلاحية + أثر مراجعة.', 'Allowing each department to keep its own copy', 'بيخلق نسخ متضاربة.', 'Deleting the change history each month', 'بيمسح الأثر.', 'Entering new customers twice', 'بيعمل تكرار.');
});
