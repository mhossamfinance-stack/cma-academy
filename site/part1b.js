// Part 1, second set: 100 questions in the exam's domain weights. Loaded after part1.js; append only.

/* ── A ── */
q('1A1', 'A company acquires a building by issuing its own common stock to the seller. How is this transaction reported in the statement of cash flows?',
  'As a noncash investing and financing activity in a separate disclosure', 'مفيش نقدية اتحركت، فبيتفصح عنها منفصلة.',
  'As a cash outflow from investing activities at the building’s fair value', 'مفيش نقدية خرجت.',
  'As a cash inflow from financing activities at the stock’s fair value', 'مفيش نقدية دخلت.',
  'It is omitted from the financial statements because no cash changed hands', 'الإفصاح مطلوب.');
t('1A1', R => { const cg = R(300, 600, 20) * 1e3, i = R(5, 25, 2) * 1e3, a = R(4, 20, 3) * 1e3;
  return [`Cost of goods sold was ${usd(cg)}. During the year inventory increased by ${usd(i)} and accounts payable to suppliers increased by ${usd(a)}. Under the direct method, how much cash was paid to suppliers?`,
    usd(cg + i - a), `المشتريات = ${n(cg)} + ${n(i)} = ${n(cg + i)}، والمدفوع = المشتريات − زيادة الموردين ${n(a)}`,
    [[usd(cg - i + a), 'عكس الإشارتين.'], [usd(cg + i + a), 'زيادة الموردين معناها دفعت أقل.'], [usd(cg + i), 'دي المشتريات، مش المدفوع.']]]; });
t('1A1', R => { const b = R(20, 60, 5) * 1e4, ni = R(8, 20) * 1e4, e = b + ni - R(2, 6) * 1e4;
  return [`Retained earnings were ${usd(b)} at the beginning of the year and ${usd(e)} at the end. Net income was ${usd(ni)}. Assuming no other changes, what dividends were declared?`,
    usd(b + ni - e), `${n(b)} + ${n(ni)} − ${n(e)} = ${n(b + ni - e)}`,
    [[usd(e - b), 'ده صافي التغير في الأرباح المحتجزة.'], [usd(ni), 'ده الربح كله، وجزء منه اتحجز.'], [usd(ni + e - b), 'جمع التغير على الربح بدل ما يطرحه.']]]; });
q('1A1', 'Which user would be most interested in the statement of cash flows to judge whether a company can repay a short-term loan?',
  'A bank lending officer', 'المقرض بيهتم بتوليد النقدية من التشغيل.',
  'A tax inspector', 'بيهتم بالدخل الخاضع للضريبة.',
  'A labor union negotiator', 'بيهتم أكتر بالربحية والأجور.',
  'A production supervisor', 'بيستخدم تقارير تشغيلية داخلية.');

q('1A2', 'A company sells receivables to a factor without recourse. Which party bears the loss if customers do not pay?',
  'The factor', 'من غير حق رجوع: الخطر انتقل للمشتري.',
  'The company that sold the receivables', 'ده لو كان with recourse.',
  'Both parties equally', 'مفيش مشاركة إلا لو العقد قال.',
  'The company’s external auditor', 'مالوش علاقة بالخسارة.');
t('1A2', R => { const c = R(40, 80), p = c + R(5, 15), k = R(8, 25), u = R(2, 9) * 100, nrv = p - k, hit = nrv < c;
  return [`Inventory of ${n(u)} units cost $${c} per unit under FIFO. The selling price is $${p} and costs to complete and sell are $${k} per unit. At what total amount should the inventory be reported under U.S. GAAP?`,
    usd(Math.min(c, nrv) * u), `NRV = ${p} − ${k} = ${nrv}، والتكلفة ${c}. الأقل ${Math.min(c, nrv)} × ${n(u)}`,
    [[usd((hit ? c : nrv) * u), 'اختار الأعلى بدل الأقل.'], [usd(p * u), 'ده سعر البيع من غير طرح تكاليف البيع.'], [usd((Math.min(c, nrv) - 2) * u), 'مفيش خصم إضافي بعد الأقل من الاتنين.']]]; });
q('1A2', 'Goods are shipped FOB shipping point on December 30 and arrive on January 4. In whose December 31 inventory should they be included?',
  'The buyer’s', 'الملكية انتقلت عند الشحن.',
  'The seller’s', 'كان صح لو FOB destination.',
  'The carrier’s', 'الناقل ما بيملكش البضاعة.',
  'Neither party’s', 'لازم تكون عند طرف واحد.');
q('1A2', 'A company holds a bond that it has the positive intent and ability to keep until maturity. The investment is reported at',
  'amortized cost', 'Held-to-maturity: التغير في السوق مش مهم لأنه مش هيبيع.',
  'fair value through net income', 'ده trading.',
  'fair value through other comprehensive income', 'ده available-for-sale.',
  'the lower of cost or market', 'مش أساس قياس السندات.');

t('1A3', R => { const c = R(20, 60, 5) * 1e4, s = R(2, 5) * 1e4, tot = R(4, 9) * 1e5, u = R(4, 12) * 1e4, x = (c - s) / tot * u;
  return [`A machine costing ${usd(c)} has a salvage value of ${usd(s)} and is expected to produce ${n(tot)} units over its life. It produced ${n(u)} units this year. What is depreciation under the units-of-production method?`,
    usd(x), `(${n(c)} − ${n(s)}) ÷ ${n(tot)} × ${n(u)} = ${n(x)}`,
    [[usd(c / tot * u), 'نسي يطرح الخردة.'], [usd((c + s) / tot * u), 'جمع الخردة بدل ما يطرحها.'], [usd((c - s) / 10), 'افترض عمر زمني 10 سنين مش مذكور.']]]; });
q('1A3', 'Interest received on municipal bonds is included in book income but is never taxable. This item creates',
  'a permanent difference with no deferred tax', 'مش هيتعكس أبدًا، فمفيش ضريبة مؤجلة.',
  'a deferred tax liability', 'محتاج فرق مؤقت.',
  'a deferred tax asset', 'محتاج فرق مؤقت.',
  'an uncertain tax position', 'الإعفاء واضح في القانون.');
q('1A3', 'A company accrues warranty expense when products are sold, but deducts it for tax purposes when claims are paid. In the year of sale, this creates',
  'a deferred tax asset', 'المصروف الضريبي هييجي بعدين ويوفر ضريبة.',
  'a deferred tax liability', 'العكس: الدخل الضريبي النهارده أعلى من المحاسبي.',
  'a permanent difference', 'هيتعكس لما المطالبات تتدفع.',
  'no difference between book and tax income', 'التوقيت مختلف، ففيه فرق.');
q('1A3', 'A company distributes a 2-for-1 stock split. What is the effect on total stockholders’ equity?',
  'No change', 'عدد الأسهم بيتضاعف والقيمة الاسمية بتنزل للنص، والإجمالي ثابت.',
  'It doubles', 'عدد الأسهم بس اللي بيتضاعف.',
  'It decreases by the market value of the new shares', 'مفيش تحويل من الأرباح المحتجزة.',
  'Retained earnings decrease and paid-in capital increases', 'ده وصف stock dividend.');

t('1A4', R => { const c = R(3, 9) * 1e5, p = [25, 30, 40][R(0, 2)], ni = R(6, 20) * 1e4, d = R(2, 5) * 1e4;
  return [`On January 1, a company paid ${usd(c)} for ${p}% of the common stock of an investee, giving it significant influence. During the year the investee earned ${usd(ni)} and paid dividends of ${usd(d)}. What is the carrying amount of the investment at year-end?`,
    usd(c + (ni - d) * p / 100), `${n(c)} + ${p}% × ${n(ni)} − ${p}% × ${n(d)} = ${n(c + (ni - d) * p / 100)}`,
    [[usd(c + ni * p / 100), 'التوزيعات المستلمة بتقلل الاستثمار.'], [usd(c), 'ده cost basis، مش equity method.'], [usd(c + (ni + d) * p / 100), 'جمع التوزيعات بدل ما يطرحها.']]]; });
q('1A4', 'At the end of Year 1, a contractor estimates that a long-term contract will result in an overall loss of $80,000. The contract is 40% complete. What loss should be recognized to date?',
  '$80,000', 'الخسارة المتوقعة بتتسجل كلها فورًا.',
  '$32,000', 'نسبة الإنجاز بتتطبق على الأرباح، مش على خسارة متوقعة للعقد كله.',
  '$48,000', 'دي خسارة الجزء المتبقي.',
  '$0', 'التحفظ بيمنع التأجيل.');
q('1A4', 'A parent owns 80% of a subsidiary. In the consolidated balance sheet, the subsidiary’s assets are included at',
  '100%, with a noncontrolling interest shown in equity', 'السيطرة معناها تجميع كامل.',
  '80%, with no noncontrolling interest', 'ده proportionate consolidation ومش مسموح هنا.',
  '100%, with a noncontrolling interest shown as a liability', 'حصة الأقلية حقوق ملكية.',
  '80%, with the remaining 20% shown in the notes', 'مفيش تجميع جزئي بالشكل ده.');

/* ── B ── */
q('1B1', 'A company chooses to serve only left-handed golfers with specialized equipment. Which generic competitive strategy is this?',
  'Focus', 'شريحة ضيقة محددة.',
  'Cost leadership', 'هدفها أقل تكلفة على مستوى الصناعة.',
  'Broad differentiation', 'تميز بيستهدف السوق كله.',
  'Market penetration', 'أسلوب نمو أو تسعير، مش من الاستراتيجيات العامة لـ Porter.');
q('1B1', 'Which statement describes a mission statement rather than a vision statement?',
  'It explains the organization’s purpose and what it does today', 'المهمة: ليه إحنا موجودين وبنعمل إيه.',
  'It describes what the organization hopes to become', 'دي الرؤية.',
  'It sets quarterly targets for each department', 'دي أهداف تشغيلية.',
  'It lists the budget assumptions for the coming year', 'دي افتراضات موازنة.');
t('1B1', R => { const h = R(5, 20) * 100, r = [.8, .9, .7][R(0, 2)], w = R(18, 30), x = (2 * h * r - h) * w;
  return [`The first unit of a product took ${n(h)} labor hours. Labor cost is $${w} per hour and a ${pct(r, 0)} cumulative average-time learning curve applies. What is the expected labor cost of producing the second unit only?`,
    usd(x), `إجمالي وحدتين = 2 × ${n(h * r)} = ${n(2 * h * r)}، − ${n(h)} = ${n(2 * h * r - h)} ساعة × $${w}`,
    [[usd(h * r * w), 'ده متوسط الوحدتين، مش وقت التانية لوحدها.'], [usd(2 * h * r * w), 'دي تكلفة الوحدتين مع بعض.'], [usd(h * w), 'دي تكلفة الأولى من غير تعلم.']]]; });
q('1B1', 'Which situation is best suited to a multiple regression model rather than a simple regression model?',
  'Utility cost depends on both machine hours and outside temperature', 'متغيرين مستقلين أو أكتر.',
  'Shipping cost depends only on package weight', 'متغير واحد = simple.',
  'Rent is the same amount every month', 'ثابت، مش محتاج انحدار.',
  'Sales commissions are always 5% of sales', 'علاقة محددة ومعروفة، مش محتاجة تقدير.');
t('1B1', R => { const a = R(20, 40, 2) * 1e3, b = R(50, 90, 5) * 1e3, p = [.2, .3, .4][R(0, 2)], c = R(5, 12) * 1e3;
  return [`A company can continue its current product and earn ${usd(a)} for certain, or launch a new product with a ${pct(p, 0)} chance of earning ${usd(b)} and a ${pct(1 - p, 0)} chance of losing ${usd(c)}. What is the expected value of launching?`,
    usd(p * b - (1 - p) * c), `${p} × ${n(b)} − ${(1 - p).toFixed(1)} × ${n(c)} = ${n(p * b - (1 - p) * c)}`,
    [[usd(p * b), 'نسي احتمال الخسارة.'], [usd(p * b + (1 - p) * c), 'جمع الخسارة بدل ما يطرحها.'], [usd(p * b - (1 - p) * c - a), 'ده الفرق عن البديل المضمون، مش القيمة المتوقعة نفسها.']]]; });
q('1B1', 'Exponential smoothing with a high smoothing constant gives the greatest weight to',
  'the most recent observations', 'كل ما الثابت قرب من 1، التوقع بيجري ورا آخر قيمة.',
  'the oldest observations', 'وزن القديم بيقل بسرعة.',
  'all observations equally', 'ده المتوسط البسيط.',
  'the median observation', 'مش بيستخدم الوسيط.');
q('1B1', 'A cost analyst uses a regression built on activity between 4,000 and 9,000 hours to predict cost at 15,000 hours. The main weakness of this forecast is that',
  'it is outside the relevant range of the data', 'العلاقة ممكن تتغير بره المدى المرصود.',
  'regression cannot be used for cost estimation', 'من أشهر استخداماته.',
  'the intercept must equal zero at high activity', 'مفيش شرط زي ده.',
  'it relies on too many independent variables', 'فيه متغير واحد بس.');

q('1B2', 'An organization is planning a three-year software implementation. Which type of budget is most appropriate?',
  'Project budget', 'بيغطي عمر المشروع كله مش سنة مالية.',
  'Flexible budget', 'بيعدل لمستوى نشاط.',
  'Static annual operating budget', 'بيقطع المشروع على سنين.',
  'Incremental budget', 'محتاج فترة سابقة للمقارنة.');
q('1B2', 'Which is the most important reason that annual budgets should be linked to strategic plans?',
  'To direct resources toward the organization’s long-term goals', 'الموازنة ترجمة سنوية للاستراتيجية.',
  'To allow the budget to be prepared without department input', 'المشاركة مطلوبة.',
  'To ensure that actual results always equal the budget', 'مش واقعي ولا هدف.',
  'To reduce the need for variance analysis', 'التحليل بيفضل مطلوب.');
q('1B2', 'A weakness of incremental budgeting is that it',
  'tends to carry past inefficiencies into the future', 'بيبني على رقم السنة اللي فاتت من غير مساءلة.',
  'requires every activity to be justified from zero', 'ده zero-based.',
  'takes more time than any other method', 'من أسرع الطرق.',
  'cannot be used by government agencies', 'مستخدم فيها بكثرة.');
q('1B2', 'Who is normally responsible for coordinating the budget process and resolving disagreements among departments?',
  'The budget committee', 'بتضم الإدارة العليا وبتوفق بين الأقسام.',
  'The external auditor', 'مستقل عن الإعداد.',
  'The internal audit department', 'بيراجع الالتزام، مش بيقود الإعداد.',
  'The purchasing manager', 'مسؤول عن قسمه بس.');
t('1B2', R => { const p = R(1, 3) * 1e3, r = R(20, 60, 5), u = R(8, 16) * 1e3, c = R(2, 6) * 1e4, k = R(100, 300, 20), m = u / 100;
  return [`A company uses activity-based budgeting. It plans to produce ${n(u)} units in batches of 100. Each batch requires one setup costing ${usd(k)}. Unit-level overhead is $${(r / 10).toFixed(2)} per unit and facility-level overhead is ${usd(c)}. What is total budgeted overhead?`,
    usd(m * k + u * r / 10 + c), `${n(m)} دفعة × ${k} + ${n(u)} × ${(r / 10).toFixed(2)} + ${n(c)}`,
    [[usd(u * r / 10 + c), 'نسي تكلفة إعداد الدفعات.'], [usd(m * k + u * r / 10), 'نسي تكلفة المنشأة.'], [usd(u * k / 10 + u * r / 10 + c), 'حسب عدد الدفعات غلط: كل دفعة 100 وحدة.']]]; });

t('1B3', R => { const p = R(8, 20) * 1e3, h = [.5, 1.5, 2][R(0, 2)], w = R(16, 28);
  return [`Production is budgeted at ${n(p)} units and sales at ${n(p - 1000)} units. Each unit requires ${h} direct labor hours at $${w} per hour. What is the direct labor budget?`,
    usd(p * h * w), `${n(p)} × ${h} × $${w} (على الإنتاج)`,
    [[usd((p - 1000) * h * w), 'استخدم المبيعات بدل الإنتاج.'], [usd(p * w), 'نسي الساعات لكل وحدة.'], [usd(p * h), 'دي عدد الساعات، مش التكلفة.']]]; });
t('1B3', R => { const s = [R(8, 12) * 1e3, R(13, 16) * 1e3, R(17, 20) * 1e3], g = [.1, .2, .3][R(0, 2)];
  return [`Budgeted sales are ${n(s[0])} units in January, ${n(s[1])} in February, and ${n(s[2])} in March. The company holds ending finished goods equal to ${pct(g, 0)} of the next month’s sales. How many units should be produced in February?`,
    n(s[1] + g * s[2] - g * s[1]), `${n(s[1])} + ${n(g * s[2])} − ${n(g * s[1])} = ${n(s[1] + g * s[2] - g * s[1])}`,
    [[n(s[1] + g * s[2]), 'نسي مخزون أول المدة.'], [n(s[1] + g * s[1] - g * s[0]), 'حسب المخزون على الشهر الحالي بدل اللي بعده.'], [n(s[1] + g * s[1] - g * s[2]), 'عكس أول وآخر المدة.']]]; });
t('1B3', R => { const p = R(20, 50, 5) * 1e4, q2 = p + R(2, 8) * 1e4, k = [.4, .5, .7][R(0, 2)];
  return [`A company pays ${pct(k, 0)} of its purchases in the month of purchase and the remainder in the following month. Purchases were ${usd(p)} in March and ${usd(q2)} in April. What are April cash payments for purchases?`,
    usd(k * q2 + (1 - k) * p), `${pct(k, 0)} × ${n(q2)} + ${pct(1 - k, 0)} × ${n(p)}`,
    [[usd(q2), 'دي مشتريات أبريل، مش المدفوع.'], [usd(k * q2), 'نسي باقي مشتريات مارس.'], [usd(k * q2 + p), 'دفع مشتريات مارس كلها تاني.']]]; });
t('1B3', R => { const u = R(8, 20) * 1e3, dm = R(5, 12), dl = R(6, 14), oh = R(3, 9), b = R(2, 6) * 1e4, e = b + R(1, 3) * 1e4, m = u * (dm + dl + oh);
  return [`Budgeted production of ${n(u)} units has unit costs of $${dm} for materials, $${dl} for labor, and $${oh} for overhead. Beginning finished goods are ${usd(b)}, budgeted ending finished goods are ${usd(e)}, and there is no work-in-process. What is budgeted cost of goods sold?`,
    usd(m + b - e), `تكلفة المصنّع ${n(m)} + ${n(b)} − ${n(e)}`,
    [[usd(m), 'دي تكلفة المصنّع من غير تغير المخزون.'], [usd(m + e - b), 'عكس أول وآخر المدة.'], [usd(m + b), 'دي البضاعة المتاحة للبيع.']]]; });
q('1B3', 'Which budget is part of the financial budget rather than the operating budget?',
  'Capital expenditure budget', 'المالي: الرأسمالية والنقدية والقوائم التقديرية للميزانية والتدفقات.',
  'Direct labor budget', 'تشغيلي.',
  'Selling expense budget', 'تشغيلي.',
  'Production budget', 'تشغيلي.');
q('1B3', 'A company relaxes its credit terms from net 30 to net 60. If sales do not change, the most immediate effect on the cash budget is',
  'slower cash collections', 'العملاء هيدفعوا بعدين.',
  'lower credit loss expense', 'الأغلب إنها تزيد.',
  'faster inventory turnover', 'المبيعات ما اتغيرتش.',
  'higher cash disbursements to suppliers', 'شروط الموردين ما اتغيرتش.');
t('1B3', R => { const s = R(30, 80, 5) * 1e4, v = [.55, .6, .65][R(0, 2)], f = R(5, 9) * 1e4, i = R(5, 15) * 1e3, x = (s * (1 - v) - f - i) * .75;
  return [`A pro forma income statement assumes sales of ${usd(s)}, variable costs at ${pct(v, 0)} of sales, fixed costs of ${usd(f)}, interest expense of ${usd(i)}, and a 25% tax rate. What is projected net income?`,
    usd(x), `(${n(s * (1 - v))} − ${n(f)} − ${n(i)}) × 0.75 = ${n(x)}`,
    [[usd(x / .75), 'نسي الضريبة.'], [usd((s * (1 - v) - f) * .75), 'نسي الفايدة.'], [usd(x / 3), 'ضرب في معدل الضريبة 25% بدل 75%.']]]; });
q('1B3', 'If external financing needed is positive, which action would most directly reduce it?',
  'Lowering the dividend payout ratio', 'أرباح محتجزة أكتر = تمويل داخلي أكتر.',
  'Increasing the sales growth rate', 'بيزود الأصول المطلوبة.',
  'Paying suppliers more quickly', 'بيقلل التمويل العفوي.',
  'Holding larger inventories', 'بيزود الأصول.');

/* ── C ── */
t('1C1', R => { const u = R(8, 15) * 1e3, p = R(20, 40), d = R(1, 3), up = R(0, 1), ap = up ? p + d : p - d;
  return [`Budgeted sales were ${n(u + 1000)} units at $${p}. Actual sales were ${n(u)} units at $${ap}. What is the sales price variance?`,
    fu(u * d, up), `${n(u)} × (${ap} − ${p}). سعر فعلي ${up ? 'أعلى' : 'أقل'} في الإيراد = ${up ? 'favorable' : 'unfavorable'}`,
    [[fu(u * d, !up), 'في الإيرادات، السعر الأعلى favorable.'], [fu((u + 1000) * d, up), 'استخدم الوحدات المخططة بدل الفعلية.'], [fu(1000 * p, false), 'ده أثر الكمية بالسعر المخطط.']]]; });
t('1C1', R => { const u = R(8, 15) * 1e3, a = u - R(1, 2) * 1e3, p = R(20, 30), v = R(8, 14), f = R(3, 6) * 1e4, act = a * (p - v) - f + (R(0, 1) ? 1 : -1) * R(3, 9) * 1e3, fl = a * (p - v) - f;
  return [`The master budget is based on ${n(u)} units, a price of $${p}, variable cost of $${v} per unit, and fixed costs of ${usd(f)}. Actual volume was ${n(a)} units and actual operating income was ${usd(act)}. What is the total flexible budget variance for operating income?`,
    fu(act - fl, act > fl), `ربح الموازنة المرنة = ${n(a)} × ${p - v} − ${n(f)} = ${n(fl)} مقابل فعلي ${n(act)}`,
    [[fu(act - fl, act < fl), 'الاتجاه غلط: ربح فعلي أعلى = favorable.'], [fu(act - (u * (p - v) - f), act > u * (p - v) - f), 'قارن بالموازنة الثابتة.'], [fu((u - a) * (p - v), false), 'ده sales volume variance.']]]; });
t('1C1', R => { const ah = R(40, 90, 5) * 100, sr = R(18, 30), d = [.5, 1, 1.5][R(0, 2)], up = R(0, 1), pay = ah * (sr + (up ? d : -d));
  return [`A company paid ${usd(pay)} for ${n(ah)} direct labor hours. The standard rate is $${sr} per hour. What is the direct labor rate variance?`,
    fu(ah * d, !up), `المعدل الفعلي ${(pay / ah).toFixed(2)} مقابل ${sr}. ${n(ah)} × ${d}`,
    [[fu(ah * d, !!up), 'الاتجاه غلط. دفع أكتر من المعيار = unfavorable.'], [fu(ah * d * 2, !up), 'ضاعف فرق المعدل.'], [fu(ah * d / 2, !up), 'استخدم نص الساعات.']]]; });
t('1C1', R => { const f = R(6, 15) * 1e4, d = R(2, 9) * 1e3, up = R(0, 1), ap = f - R(3, 12) * 500;
  return [`Budgeted fixed overhead was ${usd(f)}, actual fixed overhead was ${usd(up ? f + d : f - d)}, and fixed overhead applied was ${usd(ap)}. What is the fixed overhead spending variance?`,
    fu(d, !up), `الفعلي − المخطط = ${n(d)}`,
    [[fu(d, !!up), 'الاتجاه غلط. صرف أكتر من المخطط = unfavorable.'], [fu(f - ap, false), 'ده volume variance.'], [fu((up ? f + d : f - d) - ap, (up ? f + d : f - d) < ap), 'ده الفرق الكلي بين الفعلي والمحمّل.']]]; });
q('1C1', 'A favorable direct labor rate variance combined with an unfavorable labor efficiency variance most likely results from',
  'using less experienced, lower-paid workers', 'أجر أقل ووقت أطول.',
  'using highly skilled, higher-paid workers', 'العكس: rate U وefficiency F.',
  'purchasing better-quality materials', 'المفروض تحسن الكفاءة.',
  'an unplanned general wage increase', 'بيعمل rate U.');
q('1C1', 'Which statement about the fixed overhead volume variance is correct?',
  'It arises when actual output differs from the output used to set the overhead rate', 'مقياس لاستخدام الطاقة.',
  'It measures how efficiently direct labor hours were used', 'ده efficiency variance.',
  'It shows that management overspent on fixed overhead', 'ده spending variance.',
  'It is included in variable costing income statements', 'في variable costing الثابت مصروف فترة، فمفيش volume variance.');
t('1C1', R => { const t0 = R(8, 14) * 1e3, a = R(5, 7), m1 = R(4, 6), m2 = m1 + R(4, 8), sh = R(30, 45, 5), as = sh + [5, 10][R(0, 1)], w = (m1 * (100 - sh) + m2 * sh) / 100, aw = (m1 * (100 - as) + m2 * as) / 100;
  return [`Budgeted sales mix is ${100 - sh}% Product A (contribution margin $${m1}) and ${sh}% Product B (contribution margin $${m2}). Actual total sales were ${n(t0)} units, of which ${as}% were Product B. What is the sales mix variance in contribution margin?`,
    fu(t0 * (aw - w), true), `متوسط الهامش الفعلي ${aw.toFixed(2)} − المخطط ${w.toFixed(2)}، × ${n(t0)}`,
    [[fu(t0 * (aw - w), false), 'المزيج اتحول للمنتج الأعلى هامش = favorable.'], [fu(t0 * (as - sh) / 100 * m2, true), 'حسب زيادة B ونسي نقص A.'], [fu(t0 * (as - sh) / 100 * m1, false), 'حسب نقص A بس.']]]; });
q('1C1', 'Why is comparing actual costs with a static budget misleading when actual volume differs from planned volume?',
  'Variable costs are expected to change with volume', 'لازم تعدل الموازنة للحجم الفعلي الأول.',
  'Fixed costs are expected to change with volume', 'الثابت مش بيتغير جوه المدى.',
  'Static budgets exclude all fixed costs', 'بتشمل الثابت والمتغير.',
  'Actual costs are not available until the audit is complete', 'مفيش علاقة بالمراجعة.');

q('1C2', 'The maintenance department of a factory, which has no revenue, is best treated as',
  'a cost center', 'بيتقيم على التكلفة والخدمة.',
  'a profit center', 'مالوش إيراد.',
  'an investment center', 'مش بيتحكم في استثمارات كبيرة.',
  'a revenue center', 'مالوش مبيعات.');
t('1C2', R => { const v = R(20, 40), m = v + R(15, 30), o = m - R(1, 5);
  return [`Division S makes a part at a variable cost of $${v} and sells all it can produce to outside customers for $${m}. Division B can buy an identical part from an outside supplier for $${o}. From the company’s viewpoint, Division B should`,
    `buy from the outside supplier, because it saves $${m - o} per unit`, `S بكامل طاقتها، فالتكلفة الحقيقية للتحويل $${m}، والمورد بـ $${o}`,
    [[`buy from Division S, because its variable cost is only $${v}`, 'نسي الهامش اللي S هتخسره من عملائها.'], [`buy from Division S, because it saves $${o - v} per unit`, 'صح بس لو S عندها طاقة عاطلة.'], ['be indifferent between the two sources', 'السعرين مختلفين.']]]; });
q('1C2', 'Allocating common corporate costs to segments based on sales revenue is criticized mainly because',
  'a segment’s share can change due to the sales of other segments', 'مدير القطاع بيتأثر بحاجة مش في إيده.',
  'common costs can never be allocated for any purpose', 'ممكن تتوزع للتسعير أو التقارير.',
  'sales revenue is always impossible to measure', 'من أسهل المقاييس.',
  'it understates total company operating income', 'إجمالي الشركة ما بيتغيرش بالتوزيع.');
q('1C2', 'A multinational sets a high transfer price on goods sold from a low-tax country to its subsidiary in a high-tax country. The most likely objective is to',
  'shift taxable income to the low-tax country', 'ربح أعلى للبائع في بلد الضريبة الأقل.',
  'shift taxable income to the high-tax country', 'العكس.',
  'reduce import duties in the buying country', 'السعر العالي بيزود الجمارك.',
  'increase the subsidiary’s reported profit', 'تكلفة الشراء العالية بتقلل ربحها.');
t('1C2', R => { const s = R(5, 12) * 1e5, v = s * .6, c = R(4, 9) * 1e4, nc = R(3, 6) * 1e4;
  return [`A segment has sales of ${usd(s)}, variable costs of ${usd(v)}, controllable fixed costs of ${usd(c)}, and traceable fixed costs not controllable by the manager of ${usd(nc)}. Which amount is best for evaluating the segment manager?`,
    usd(s - v - c), `${n(s)} − ${n(v)} − ${n(c)}: كل اللي تحت سيطرة المدير`,
    [[usd(s - v - c - nc), 'ده segment margin: بيقيم القطاع مش المدير.'], [usd(s - v), 'تجاهل الثابت اللي المدير بيتحكم فيه.'], [usd(s - v - nc), 'طرح غير القابل للتحكم وساب القابل.']]]; });

t('1C3', R => { const m = R(5, 12), at = [1.5, 2, 2.5][R(0, 2)], a2 = at + .5;
  return [`A division has a profit margin of ${m}% and asset turnover of ${at}. If it reduces assets so that turnover rises to ${a2} while margin is unchanged, ROI will`,
    `increase from ${(m * at).toFixed(1)}% to ${(m * a2).toFixed(1)}%`, `${m}% × ${at} = ${(m * at).toFixed(1)}%، و${m}% × ${a2} = ${(m * a2).toFixed(1)}%`,
    [[`decrease from ${(m * at).toFixed(1)}% to ${(m * at * at / a2).toFixed(1)}%`, 'زيادة الدوران بتزود العائد.'], [`remain at ${(m * at).toFixed(1)}%`, 'العائد = الهامش × الدوران، والدوران اتغير.'], [`increase from ${m.toFixed(1)}% to ${(m + .5).toFixed(1)}%`, 'جمع التغير على الهامش بدل الضرب.']]]; });
t('1C3', R => { const e = R(5, 12) * 1e5, ta = R(30, 50, 5) * 1e5, cl = R(4, 8) * 1e5, w = [8, 9, 10][R(0, 2)], x = e * .75 - (ta - cl) * w / 100;
  return [`A company has operating income of ${usd(e)}, total assets of ${usd(ta)}, current liabilities of ${usd(cl)}, a weighted-average cost of capital of ${w}%, and a tax rate of 25%. What is economic value added?`,
    usd(x), `NOPAT ${n(e * .75)} − ${w}% × ${n(ta - cl)} = ${n(x)}`,
    [[usd(e - (ta - cl) * w / 100), 'نسي الضريبة على الربح التشغيلي.'], [usd(e * .75 - ta * w / 100), 'نسي يطرح الالتزامات المتداولة من رأس المال.'], [usd(e * .75), 'ده NOPAT من غير تكلفة رأس المال.']]]; });
q('1C3', 'On-time delivery rate is most commonly placed in which balanced scorecard perspective?',
  'Internal business process', 'بيقيس جودة العمليات الداخلية.',
  'Learning and growth', 'ده الناس والأنظمة.',
  'Financial', 'مش مقياس مالي.',
  'Environmental compliance', 'مش من المنظورات الأربعة.');
q('1C3', 'A strategy map is primarily used to',
  'show cause-and-effect relationships among strategic objectives', 'بيربط أهداف المنظورات ببعض.',
  'schedule production activities on the shop floor', 'ده Gantt أو MRP.',
  'allocate corporate overhead to divisions', 'مالوش علاقة.',
  'record the location of the company’s facilities', 'مش خريطة جغرافية.');
q('1C3', 'Residual income has which disadvantage when comparing divisions?',
  'Larger divisions tend to report higher amounts because of their size', 'مبلغ مطلق، فالحجم بيأثر.',
  'It encourages managers to reject projects above the required return', 'دي مشكلة ROI.',
  'It ignores the cost of capital invested', 'بالعكس، بيطرحها.',
  'It cannot be computed for a division with positive income', 'ممكن يتحسب عادي.');
q('1C3', 'Which balanced scorecard implementation problem is most serious?',
  'Measures are not linked to the organization’s strategy', 'من غير الربط بتبقى مجرد قايمة مؤشرات.',
  'Both financial and nonfinancial measures are included', 'ده المطلوب.',
  'Targets are communicated to all employees', 'ممارسة جيدة.',
  'The number of measures is limited to a manageable set', 'ممارسة جيدة.');
q('1C3', 'Two divisions have identical operations, but one uses accelerated depreciation and the other uses straight-line. When comparing their ROI, management should',
  'adjust for the difference in depreciation methods', 'السياسة بتأثر على الربح والأصول، فلازم توحيد.',
  'ignore the difference because depreciation is noncash', 'بيأثر على ROI حتى لو غير نقدي.',
  'conclude that the division with higher ROI is better managed', 'ممكن يكون فرق محاسبي بس.',
  'replace ROI with total sales as the only measure', 'المبيعات ما بتقيسش العائد.');

/* ── D ── */
t('1D1', R => { const u = R(8, 14) * 1e3, a = u + 2e3, v = R(5, 12), f = R(3, 8) * 1e4;
  return [`At ${n(u)} units, total cost is ${usd(u * v + f)}, including fixed costs of ${usd(f)}. What is the total cost per unit at ${n(a)} units, within the same relevant range?`,
    '$' + (v + f / a).toFixed(2), `المتغير ${v} + ${n(f)} ÷ ${n(a)} = ${(v + f / a).toFixed(2)}`,
    [['$' + (v + f / u).toFixed(2), 'ده متوسط التكلفة عند الحجم القديم.'], ['$' + v.toFixed(2), 'ده المتغير بس.'], ['$' + ((u * v + f) / a).toFixed(2), 'نسي إن المتغير الإجمالي بيزيد مع الحجم.']]]; });
q('1D1', 'If inventory decreases during a period, operating income under absorption costing compared with variable costing will be',
  'lower, because fixed overhead from prior periods is released to cost of goods sold', 'ثابت قديم متخزن بيطلع مع البضاعة المباعة.',
  'higher, because fixed overhead is deferred in inventory', 'ده لما المخزون يزيد.',
  'the same, because total costs are identical', 'بيتساووا لما المخزون ما يتغيرش.',
  'higher, because variable costing excludes direct labor', 'العمالة المباشرة تكلفة منتج في الاتنين.');
t('1D1', R => { const u = R(8, 14) * 1e3, dm = R(5, 12), dl = R(4, 10), vo = R(2, 6), fo = R(3, 8), vs = R(1, 3);
  return [`Unit costs at ${n(u)} units are: direct materials $${dm}, direct labor $${dl}, variable overhead $${vo}, fixed overhead $${fo}, and variable selling $${vs}. What is the inventoriable cost per unit under variable costing?`,
    '$' + (dm + dl + vo), `${dm} + ${dl} + ${vo}: تكاليف التصنيع المتغيرة بس`,
    [['$' + (dm + dl + vo + fo), 'ده absorption costing.'], ['$' + (dm + dl + vo + vs), 'البيعي مصروف فترة حتى لو متغير.'], ['$' + (dm + dl), 'دي prime costs، نسي الأعباء المتغيرة.']]]; });
q('1D1', 'Direct labor plus manufacturing overhead is known as',
  'conversion cost', 'تكلفة تحويل المواد لمنتج.',
  'prime cost', 'مواد مباشرة + عمالة مباشرة.',
  'period cost', 'بيعية وإدارية.',
  'joint cost', 'تكلفة قبل نقطة الانفصال.');
q('1D1', 'The physical-unit method of allocating joint costs can produce misleading results when',
  'the products have very different selling prices per unit', 'منتج رخيص ممكن يظهر خسران.',
  'the products are measured in the same physical unit', 'ده شرط لاستخدامها أصلًا.',
  'all products are sold at the split-off point', 'مش سبب للتضليل.',
  'joint costs are small relative to separable costs', 'الأثر بيبقى أقل.');

t('1D2', R => { const m = R(10, 30) * 1e3, l = R(8, 20) * 1e3, h = R(3, 9) * 100, r = R(12, 25), u = R(2, 5) * 100;
  return [`Job 118 used direct materials of ${usd(m)}, direct labor of ${usd(l)}, and ${n(h)} machine hours. Overhead is applied at $${r} per machine hour. The job produced ${u} units. What is the cost per unit?`,
    '$' + ((m + l + h * r) / u).toFixed(2), `(${n(m)} + ${n(l)} + ${n(h * r)}) ÷ ${u}`,
    [['$' + ((m + l) / u).toFixed(2), 'نسي الأعباء.'], ['$' + ((m + h * r) / u).toFixed(2), 'نسي العمالة المباشرة.'], ['$' + ((l + h * r) / u).toFixed(2), 'نسي المواد المباشرة.']]]; });
t('1D2', R => { const eu = R(20, 40, 2) * 1e3, b = R(2, 6) * 1e4, c = eu * R(4, 9) - b;
  return [`Beginning work-in-process included conversion costs of ${usd(b)}, and conversion costs added during the month were ${usd(c)}. Equivalent units under the weighted-average method are ${n(eu)}. What is the conversion cost per equivalent unit?`,
    '$' + ((b + c) / eu).toFixed(2), `(${n(b)} + ${n(c)}) ÷ ${n(eu)}`,
    [['$' + (c / eu).toFixed(2), 'استخدم تكلفة الفترة بس، وده منطق FIFO.'], ['$' + (b / eu).toFixed(2), 'استخدم تكلفة أول المدة بس.'], ['$' + ((c - b) / eu).toFixed(2), 'طرح أول المدة بدل ما يجمعه.']]]; });
q('1D2', 'Which cost is a batch-level cost in activity-based costing?',
  'Machine setup for a production run', 'بتحصل مرة لكل دفعة مهما كان حجمها.',
  'Direct materials', 'Unit-level.',
  'Product design engineering', 'Product-sustaining.',
  'Plant security', 'Facility-level.');
q('1D2', 'Material is added at the beginning of a process. For ending work-in-process that is 30% complete as to conversion, the percentage of completion for materials is',
  '100%', 'المواد اتضافت كلها في الأول.',
  '30%', 'دي نسبة التحويل.',
  '70%', 'ده المتبقي من التحويل.',
  '0%', 'كان صح لو المواد بتتضاف في الآخر ولسه ما وصلش.');
q('1D2', 'Life-cycle costing differs from traditional product costing because it',
  'includes costs before and after production, such as design and customer support', 'من الفكرة لنهاية المنتج.',
  'excludes all manufacturing costs', 'بيشملها.',
  'is required for external financial reporting', 'GAAP بيستخدم تكلفة التصنيع.',
  'considers only the first year of a product’s sales', 'العمر كله.');

t('1D3', R => { const m = R(20, 50, 5) * 1e4, a = R(1, 4) * 1e4, h = a / 10, s1 = R(8, 16, 2) * 1e4, x = [30, 40, 60][R(0, 2)], y = 100 - x - 10;
  return [`Using the direct method, a maintenance department with costs of ${usd(s1)} serves another service department (10% of its hours), Assembly (${x}%), and Finishing (${y}%). How much maintenance cost is allocated to Assembly?`,
    usd(s1 * x / (x + y)), `الأساس أقسام الإنتاج بس: ${n(s1)} × ${x} ÷ ${x + y}`,
    [[usd(s1 * x / 100), 'حسب نصيب قسم الخدمة التاني، والـ direct method بيتجاهله.'], [usd(s1 * y / (x + y)), 'ده نصيب Finishing.'], [usd(s1 / 2), 'قسّم بالتساوي من غير أساس.']]]; });
q('1D3', 'Which cost of quality is most likely to increase first when a company begins a program to reduce defects?',
  'Prevention cost', 'تدريب وتصميم وتحسين عمليات قبل ما النتيجة تظهر.',
  'External failure cost', 'المفروض تنزل بعدين.',
  'Internal failure cost', 'المفروض تنزل بعدين.',
  'Warranty cost', 'external failure وبينزل.');
t('1D3', R => { const p = R(40, 90, 5), m = R(10, 25), h = R(2, 5), l = R(8, 15), x = (p - m) / h;
  return [`Under the theory of constraints, a product sells for $${p}, uses direct materials of $${m} and direct labor of $${l}, and requires ${h} hours on the bottleneck machine. What is its throughput margin per bottleneck hour?`,
    '$' + x.toFixed(2), `(${p} − ${m}) ÷ ${h}. المواد المباشرة هي الوحيدة اللي بتتطرح`,
    [['$' + ((p - m - l) / h).toFixed(2), 'TOC بيعتبر العمالة ثابتة في المدى القصير.'], ['$' + (p - m).toFixed(2), 'ده لكل وحدة، مش لكل ساعة اختناق.'], ['$' + (p / h).toFixed(2), 'نسي المواد المباشرة.']]]; });
q('1D3', 'In value chain analysis, a non-value-added activity is one that',
  'customers would not be willing to pay for', 'زي التخزين والنقل الداخلي وإعادة العمل.',
  'is performed by indirect employees', 'فيه أنشطة غير مباشرة بتضيف قيمة.',
  'cannot be measured in dollars', 'القياس مش المعيار.',
  'occurs before production begins', 'التصميم قبل الإنتاج وبيضيف قيمة.');
q('1D3', 'A hospital compares its patient check-in process with that of a leading hotel chain. This is an example of',
  'benchmarking against best practices', 'المقارنة ممكن تكون مع صناعة تانية.',
  'activity-based costing', 'أسلوب تحميل تكاليف.',
  'kaizen budgeting', 'خفض تدريجي للتكلفة في الموازنة.',
  'life-cycle costing', 'تكلفة عمر المنتج.');

/* ── E ── */
q('1E1', 'Which is the best example of a control that enforces segregation of duties in purchasing?',
  'The person who approves purchase orders does not receive the goods', 'فصل authorization عن custody.',
  'Purchase orders are printed on numbered forms', 'رقابة اكتمال، مش فصل مهام.',
  'The purchasing manager negotiates volume discounts', 'نشاط تشغيلي.',
  'Vendors are paid within 30 days of delivery', 'سياسة دفع.');
q('1E1', 'A small company cannot fully segregate cash duties. The most effective compensating control is',
  'close review of bank statements and reconciliations by the owner', 'إشراف مباشر بيعوض نقص الفصل.',
  'allowing the bookkeeper to sign checks to save time', 'بيزود الخطر.',
  'recording transactions only once a year', 'بيأخر الاكتشاف.',
  'removing the numbering from checks', 'بيضعف الرقابة.');
q('1E1', 'Section 404 of the Sarbanes-Oxley Act requires management to',
  'assess and report on the effectiveness of internal control over financial reporting', 'تقييم سنوي لـ ICFR.',
  'guarantee that the financial statements contain no errors', 'مفيش ضمان مطلق.',
  'rotate the chief financial officer every five years', 'التدوير للشريك في المراجعة.',
  'disclose its strategic plan to investors', 'مش مطلوب.');
q('1E1', 'In a top-down, risk-based audit of internal control, the auditor begins at the',
  'financial statement level and entity-level controls', 'من فوق لتحت: القوائم، الحسابات المهمة، وبعدها الرقابة.',
  'individual transaction level', 'ده bottom-up.',
  'petty cash fund', 'غالبًا مش مهم نسبيًا.',
  'prior-year management letter', 'مدخل مساعد، مش نقطة البداية.');
t('1E1', R => { const i = [.8, .9, .6][R(0, 2)], c = [.5, .4, .25][R(0, 2)], a = .05;
  return [`An auditor accepts audit risk of 5% and assesses inherent risk at ${pct(i, 0)} and control risk at ${pct(c, 0)}. What is the acceptable level of detection risk?`,
    pct(a / (i * c)), `5% ÷ (${i} × ${c}) = ${pct(a / (i * c))}`,
    [[pct(a * i * c), 'ضرب بدل ما يقسم.'], [pct(a / c), 'نسي inherent risk.'], [pct(a / i), 'نسي control risk.']]]; });
q('1E1', 'An external auditor concludes that the financial statements are materially misstated and that the effect is pervasive. The auditor should issue',
  'an adverse opinion', 'تحريف جوهري ومنتشر.',
  'a qualified opinion', 'جوهري بس مش منتشر.',
  'a disclaimer of opinion', 'لما ما يقدرش يجمع أدلة كفاية.',
  'an unmodified opinion', 'لما القوائم عادلة.');
q('1E1', 'Which activity is an example of the COSO monitoring component?',
  'Periodic internal audit reviews of control effectiveness', 'تقييم منفصل لعمل الرقابة.',
  'Requiring two signatures on large checks', 'Control activity.',
  'Identifying new cyber threats to the business', 'Risk assessment.',
  'Adopting a written code of conduct', 'Control environment.');
q('1E1', 'Who is ultimately responsible for establishing and maintaining an organization’s system of internal control?',
  'Management', 'الإدارة بتصمم وبتشغل، والمجلس بيشرف.',
  'External auditors', 'بيقيموا بس، ولازم يفضلوا مستقلين.',
  'Internal auditors', 'بيدوا تأكيد واستشارة.',
  'The Securities and Exchange Commission', 'جهة تنظيمية.');

q('1E2', 'An online order form will not accept a submission until the customer enters a postal code. This is a',
  'completeness check', 'بيتأكد إن كل الخانات المطلوبة اتملت.',
  'reasonableness check', 'بيقارن القيمة بعلاقة منطقية.',
  'check digit', 'رقم للتحقق من كود.',
  'hash total', 'مجموع لدفعة.');
q('1E2', 'Which control best prevents a terminated employee from accessing company systems?',
  'Immediate removal of the user account when employment ends', 'Preventive على الوصول.',
  'Monthly review of system access logs', 'Detective وبعد فوات الأوان.',
  'Encryption of backup tapes', 'بيحمي النسخ بس.',
  'A batch control total on payroll', 'رقابة معالجة.');
q('1E2', 'A user logs in with a password and then enters a code sent to a mobile device. This control is',
  'multifactor authentication', 'حاجة تعرفها + حاجة معاك.',
  'a firewall', 'بيصفي حركة الشبكة.',
  'data encryption', 'بيشفر المحتوى.',
  'a virtual private network', 'قناة اتصال آمنة.');
q('1E2', 'Malicious software encrypts a company’s files and demands payment to release them. The best preparation for this threat is',
  'regular backups stored offline and tested for recovery', 'بترجع البيانات من غير دفع.',
  'longer retention of paper invoices', 'مش عملي لاستعادة الأنظمة.',
  'an application limit check', 'رقابة إدخال.',
  'more frequent bank reconciliations', 'مالوش علاقة.');
q('1E2', 'In a systems flowchart, controls can be evaluated most effectively because the flowchart',
  'shows the flow of documents, data, and responsibilities', 'بيبين نقص الفصل والفجوات.',
  'proves that controls are operating as designed', 'محتاج اختبار فعلي.',
  'replaces the need to interview employees', 'بيكمل المقابلات.',
  'calculates the control risk percentage', 'مش أداة حساب.');
q('1E2', 'Which is an output control?',
  'Distributing payroll reports only to authorized recipients', 'بيحمي نتايج المعالجة.',
  'Requiring supervisor approval of time cards before entry', 'Input control.',
  'Matching the record count before and after an update', 'Processing control.',
  'Locking the server room', 'Physical general control.');
q('1E2', 'Testing a disaster recovery plan is important mainly because it',
  'reveals weaknesses before an actual disaster occurs', 'خطة من غير اختبار مجرد افتراض.',
  'eliminates the possibility of a disaster', 'ما بتمنعش الحدوث.',
  'removes the need for data backups', 'النسخ جزء من الخطة.',
  'transfers the risk to an insurance company', 'ده تأمين.');

/* ── F ── */
q('1F1', 'Which accounting information system cycle includes receiving goods and approving vendor invoices?',
  'Expenditure cycle', 'شراء واستلام ودفع.',
  'Revenue cycle', 'أوامر عملاء وفوترة وتحصيل.',
  'Conversion (production) cycle', 'تحويل المواد لمنتج.',
  'Financing cycle', 'اقتراض وأسهم.');
q('1F1', 'When financial and nonfinancial data are kept in separate systems that do not communicate, the most likely result is',
  'inconsistent data and time-consuming reconciliations', 'كل نظام له نسخة من الحقيقة.',
  'stronger data integrity', 'العكس.',
  'faster preparation of integrated reports', 'أبطأ.',
  'lower risk of duplicate records', 'التكرار بيزيد.');
q('1F1', 'A company’s policy requires customer data to be deleted seven years after the last transaction. This policy addresses which stage of the data life cycle?',
  'Purging', 'التخلص النهائي من البيانات.',
  'Capture', 'أول مرحلة: إدخال البيانات.',
  'Synthesis', 'إضافة قيمة بدمج البيانات.',
  'Publication', 'إتاحة النتايج للمستخدمين.');
q('1F1', 'Before analysis, an analyst corrects misspelled customer names and removes duplicate records. This step is called',
  'data cleansing', 'جزء من المعالجة المسبقة للبيانات.',
  'data visualization', 'العرض بالرسوم.',
  'data mining', 'البحث عن أنماط بعد التنضيف.',
  'data archiving', 'نقل القديم للتخزين.');
q('1F1', 'A self-executing agreement that releases payment automatically when delivery is recorded on a blockchain is called a',
  'smart contract', 'شروط العقد مكتوبة ككود.',
  'purchase requisition', 'طلب داخلي.',
  'letter of credit', 'ضمان من بنك.',
  'service-level agreement', 'مستوى خدمة متفق عليه.');
q('1F1', 'A major risk of moving accounting applications to a public cloud provider is',
  'dependence on the provider’s security and availability', 'فيه جزء من الرقابة بقى عند طرف تاني.',
  'the need to purchase more on-site servers', 'العكس.',
  'inability to increase capacity during busy periods', 'المرونة من أهم مزايا السحابة.',
  'loss of access from remote locations', 'الوصول من أي مكان ميزة.');
q('1F1', 'Which difference between robotic process automation and artificial intelligence is correct?',
  'RPA follows defined rules, while AI can learn from data', 'RPA بينفذ، وAI بيستنتج.',
  'RPA requires physical robots, while AI does not', 'RPA برنامج مش روبوت مادي.',
  'AI follows fixed rules, while RPA learns from experience', 'معكوس.',
  'AI is used only in manufacturing, while RPA is used only in finance', 'الاتنين في كل المجالات.');

q('1F2', 'Sales fell last quarter. An analyst drills into the data by region and product to find out why. This is an example of',
  'diagnostic analytics', 'بيجاوب على "ليه حصل؟".',
  'descriptive analytics', '"إيه اللي حصل؟" بس.',
  'predictive analytics', '"إيه اللي هيحصل؟".',
  'prescriptive analytics', '"نعمل إيه؟".');
q('1F2', 'Emails, images, and audio recordings are examples of',
  'unstructured data', 'مالهاش شكل جداول محدد.',
  'structured data', 'زي جدول قيود في قاعدة بيانات.',
  'relational data', 'جداول مرتبطة بمفاتيح.',
  'master data', 'بيانات أساسية زي ملف العملاء.');
t('1F2', R => { const r = R(5, 9) / 10, s = R(0, 1) ? -1 : 1;
  return [`The correlation coefficient between training hours and defects is ${(r * s).toFixed(1)}. In a simple regression, what proportion of the variation in one variable is explained by the other?`,
    pct(r * r, 0), `R² = r² = ${pct(r * r, 0)}`,
    [[pct(r, 0), 'دي قيمة r نفسها.'], [pct(1 - r * r, 0), 'ده الجزء غير المفسر.'], [pct(r / 2, 0), 'مفيش أساس للقسمة على 2.']]]; });
q('1F2', 'Structured Query Language (SQL) is primarily used to',
  'retrieve and manipulate data in relational databases', 'لغة الاستعلام القياسية.',
  'design presentation slides', 'مالوش علاقة.',
  'encrypt data sent over the internet', 'دي بروتوكولات تشفير.',
  'record journal entries on a blockchain', 'مش وظيفته.');
q('1F2', 'A manager changes only the interest rate in a model to see how net present value responds. This technique is',
  'sensitivity analysis', 'متغير واحد والباقي ثابت.',
  'Monte Carlo simulation', 'عدة متغيرات عشوائية.',
  'cluster analysis', 'تجميع بيانات متشابهة.',
  'regression analysis', 'تقدير علاقة من بيانات.');
q('1F2', 'Which chart best shows how total annual cost is accumulated from a starting amount through a series of increases and decreases?',
  'Waterfall chart', 'بيبين أثر كل خطوة على الإجمالي.',
  'Scatter plot', 'علاقة بين متغيرين.',
  'Histogram', 'توزيع تكراري.',
  'Pie chart', 'أجزاء من كل، من غير تسلسل.');
q('1F2', 'A bank wants to predict whether each loan applicant will default (yes or no). The most appropriate technique is',
  'logistic regression', 'الناتج احتمال لفئة ثنائية.',
  'linear regression', 'ناتجه رقم متصل.',
  'time series decomposition', 'بيحلل قيمة عبر الزمن.',
  'goal seek', 'بيرجع مدخل من نتيجة.');
q('1F2', 'The main limitation of a simulation model is that',
  'its results are only as reliable as its input assumptions', 'مدخلات غلط = نتايج غلط.',
  'it cannot handle more than one uncertain variable', 'دي ميزته الأساسية.',
  'it always produces a single exact answer', 'بينتج توزيع نتايج.',
  'it can be used only with historical data', 'بيستخدم توزيعات مفترضة كمان.');
