// Part 1 content. U = lessons, q() = fixed question, t() = question with fresh numbers each time.
// Question ids are unit + order, so only ever append inside a unit.
const U = [], BANK = [], CASES = [];
const n = x => Math.round(x).toLocaleString('en-US');
const usd = x => x < 0 ? '$(' + n(-x) + ')' : '$' + n(x);
const pct = (x, d = 1) => (x * 100).toFixed(d) + '%';
const fu = (x, good) => usd(Math.abs(x)) + (x === 0 ? '' : good ? ' favorable' : ' unfavorable');
const cnt = {};
const nid = u => u + '-' + (cnt[u] = (cnt[u] || 0) + 1);
const q = (u, s, c, w, ...x) => BANK.push({ id: nid(u), u, make: () => ({ s, o: [[c, w], [x[0], x[1]], [x[2], x[3]], [x[4], x[5]]] }) });
const t = (u, f) => BANK.push({ id: nid(u), u, calc: 1, make: R => { const [s, c, w, x] = f(R); return { s, num: 1, o: [[c, w], ...x] }; } });
const L = (id, ar, en, html, f, ex, trap) => U.push({ id, ar, en, html, f, ex, trap });

/* ───────── A. External financial reporting ───────── */
L('1A1', 'القوائم المالية والتدفقات النقدية', 'Financial statements and cash flows', `
<p>كل قائمة بتجاوب سؤال مختلف، والامتحان بيختبر هل عارف كل رقم مكانه فين.</p>
<ul><li><b>Balance sheet</b>: الشركة عندها إيه وعليها إيه في <b>تاريخ معين</b>. عيبه إن أصول كتير بالتكلفة التاريخية، وحاجات مهمة زي سمعة الشركة المولدة داخليًا ومهارة الموظفين مش ظاهرة أصلًا.</li>
<li><b>Income statement</b>: الأداء خلال <b>فترة</b> على أساس الاستحقاق.</li>
<li><b>Comprehensive income</b>: صافي الربح + OCI. أهم بنود OCI: أرباح وخسائر غير محققة على <b>AFS debt securities</b>، فروق ترجمة العملات، تعديلات المعاشات، والجزء الفعال من cash flow hedge.</li>
<li><b>Cash flows</b>: النقدية دخلت وخرجت منين: Operating وInvesting وFinancing.</li></ul>
<h3>التصنيف في US GAAP</h3>
<ul><li><b>Operating</b>: تحصيل العملاء، دفع الموردين والمرتبات والضرايب، وكمان <b>الفوائد المدفوعة، والفوائد والتوزيعات المستلمة</b>.</li>
<li><b>Investing</b>: شراء وبيع الأصول الثابتة والاستثمارات، ومنح القروض وتحصيل أصلها.</li>
<li><b>Financing</b>: إصدار وشراء أسهم الشركة، الاقتراض وسداد <b>أصل</b> القرض، و<b>التوزيعات المدفوعة</b>.</li></ul>
<h3>الطريقة غير المباشرة، خطوة بخطوة</h3>
<ol><li>ابدأ بصافي الربح.</li><li>أضف المصروفات غير النقدية (إهلاك، استنفاد).</li><li>اطرح أرباح بيع الأصول وأضف خسائرها، لأن المتحصل كله هيظهر في Investing.</li><li>أصل متداول <b>زاد</b>: اطرح. التزام متداول <b>زاد</b>: أضف.</li></ol>`,
[['CFO (indirect)', 'Net income + Depreciation − Gains + Losses − Δ Operating current assets + Δ Operating current liabilities'], ['Comprehensive income', 'Net income + OCI']],
'صافي ربح 90,000، إهلاك 12,000، ربح بيع معدة 5,000، العملاء زادوا 8,000 والموردين زادوا 3,000.<br><b dir="ltr">90,000 + 12,000 − 5,000 − 8,000 + 3,000 = 92,000</b>',
'ربح بيع الأصل بيتطرح مش بيتضاف. لو سبته، هتحسبه مرتين: مرة في التشغيل ومرة جوه متحصلات البيع في الاستثمار.');

t('1A1', R => { const ni = R(80, 200, 5) * 1e3, d = R(10, 40, 2) * 1e3, g = R(3, 9) * 1e3, ar = R(5, 19, 2) * 1e3, ap = R(2, 12, 2) * 1e3, a = ni + d - g - ar + ap;
  return [`A company reports net income of ${usd(ni)}, depreciation of ${usd(d)}, a gain on sale of equipment of ${usd(g)}, an increase in accounts receivable of ${usd(ar)}, and an increase in accounts payable of ${usd(ap)}. What is net cash provided by operating activities under the indirect method?`,
    usd(a), `${n(ni)} + ${n(d)} − ${n(g)} − ${n(ar)} + ${n(ap)} = ${n(a)}`,
    [[usd(a + 2 * g), 'ضاف ربح البيع بدل ما يطرحه.'], [usd(ni + d - g + ar - ap), 'عكس إشارات العملاء والموردين.'], [usd(a - d), 'نسي يضيف الإهلاك، وهو مصروف غير نقدي.']]]; });
t('1A1', R => { const p = R(60, 150, 10) * 1e3, bv = R(20, 40, 5) * 1e3, g = R(2, 8) * 1e3, dv = R(10, 30, 3) * 1e3;
  return [`During the year a company purchased equipment for ${usd(p)} cash, sold old equipment with a carrying amount of ${usd(bv)} at a gain of ${usd(g)}, and paid dividends of ${usd(dv)}. What is net cash from investing activities?`,
    usd(bv + g - p), `متحصل البيع = ${n(bv)} + ${n(g)} = ${n(bv + g)}. صافي الاستثمار = ${n(bv + g)} − ${n(p)}`,
    [[usd(bv - p), 'استخدم القيمة الدفترية بدل النقدية المستلمة فعلًا (الدفترية + الربح).'], [usd(bv + g - p - dv), 'التوزيعات المدفوعة Financing مش Investing.'], [usd(g - p), 'الربح لوحده مش نقدية. النقدية هي متحصل البيع كله.']]]; });
q('1A1', 'Under U.S. GAAP, how is cash paid for interest on a bank loan classified in the statement of cash flows?',
  'Operating activity', 'US GAAP بيربط الفوائد بصافي الربح، فدفعها Operating.',
  'Financing activity', 'سداد أصل القرض هو اللي Financing، مش الفايدة.',
  'Investing activity', 'Investing بيخص الأصول طويلة الأجل والاستثمارات.',
  'Noncash disclosure', 'الفايدة اتدفعت نقدًا فعلًا، يبقى لازم تظهر جوه القائمة.');
q('1A1', 'Which item is reported in other comprehensive income rather than net income?',
  'Unrealized gain on available-for-sale debt securities', 'الـ AFS debt بيتقيم بالـ fair value، والفرق غير المحقق بيروح OCI لحد البيع.',
  'Unrealized gain on trading debt securities', 'الـ trading فروقه بتدخل صافي الربح على طول.',
  'Gain on sale of a building used in operations', 'ربح محقق، يبقى في صافي الربح.',
  'Loss from a discontinued operation', 'بيظهر في صافي الربح تحت بند منفصل بعد الضريبة.');

L('1A2', 'العملاء والمخزون والاستثمارات', 'Receivables, inventory and investments', `
<h3>العملاء</h3>
<p>بتظهر بصافي القيمة المتوقع تحصيلها. لو الشركة بتحسب المخصص من أعمار الديون (aging)، فالناتج هو <b>الرصيد المطلوب للمخصص</b>، مش المصروف. المصروف هو الفرق بين المطلوب والموجود.</p>
<p><b>Factoring without recourse</b>: بيع كامل، والمشتري شايل خطر عدم السداد. <b>With recourse</b>: البائع لسه ضامن.</p>
<h3>المخزون</h3>
<p>لما الأسعار <b>ترتفع</b>:</p>
<ul><li><b>FIFO</b>: الـ COGS قديم ورخيص، فالربح والضريبة ومخزون آخر المدة <b>أعلى</b>.</li><li><b>LIFO</b>: الـ COGS حديث وغالي، فالربح والضريبة <b>أقل</b>. وممنوع في IFRS.</li></ul>
<p>القياس اللاحق: FIFO والمتوسط على <b>lower of cost and NRV</b>. أما LIFO وretail method فعلى lower of cost or market.</p>
<h3>أثر أخطاء المخزون</h3>
<p>مخزون آخر المدة زاد غلط ← COGS قل ← الربح زاد. والسنة اللي بعدها بيحصل العكس، فالخطأ بيصحح نفسه على سنتين.</p>
<h3>سندات الدين</h3>
<ul><li><b>Held-to-maturity</b>: بالتكلفة المستهلكة.</li><li><b>Trading</b>: fair value، والفروق في صافي الربح.</li><li><b>Available-for-sale</b>: fair value، والفروق في OCI.</li></ul>`,
[['Bad debt expense (aging)', 'Required ending allowance − Existing credit balance  (or + debit balance)'], ['COGS', 'Beginning inventory + Purchases − Ending inventory'], ['NRV', 'Selling price − Costs to complete and sell']],
'الـ aging بيقول المخصص المطلوب 14,000 والرصيد الحالي دائن 3,500.<br>المصروف = <b dir="ltr">14,000 − 3,500 = 10,500</b>. لو الرصيد كان <u>مدين</u> 3,500 يبقى المصروف 17,500.',
'إشارة رصيد المخصص قبل التسوية هي فخ كلاسيكي: دائن اطرح، مدين اجمع.');

t('1A2', R => { const need = R(12, 40, 2) * 1e3, b = R(3, 9, 2) * 1e3;
  return [`An aging schedule indicates that ${usd(need)} of accounts receivable will be uncollectible. The allowance for credit losses has a debit balance of ${usd(b)} before adjustment. What is the credit loss expense for the year?`,
    usd(need + b), `الرصيد المدين لازم يتغطى الأول: ${n(need)} + ${n(b)} = ${n(need + b)}`,
    [[usd(need), 'ده رصيد المخصص المطلوب، مش المصروف.'], [usd(need - b), 'كان هيبقى صح لو الرصيد دائن.'], [usd(b), 'ده الرصيد الحالي بس.']]]; });
t('1A2', R => { const a = R(100, 200, 10), c1 = R(10, 14), b = R(200, 400, 20), c2 = c1 + R(2, 4), s = a + R(50, 120, 10), e = a + b - s;
  return [`A company had beginning inventory of ${a} units at $${c1} and purchased ${b} units at $${c2}. It sold ${s} units. Under the periodic FIFO method, what is ending inventory?`,
    usd(e * c2), `الوحدات المتبقية = ${a} + ${b} − ${s} = ${e}. في FIFO المتبقي من الأحدث: ${e} × $${c2}`,
    [[usd(e <= a ? e * c1 : a * c1 + (e - a) * c2), 'ده مخزون LIFO: ساب الأقدم في المخزن.'], [usd(e * (a * c1 + b * c2) / (a + b)), 'ده Weighted average.'], [usd(s * c2), 'ضرب الوحدات المباعة بدل المتبقية.']]]; });
q('1A2', 'In a period of rising prices, a company that uses LIFO instead of FIFO will report',
  'lower net income and lower income taxes', 'LIFO بيحمّل COGS بأحدث وأغلى تكلفة، فالربح والضريبة أقل.',
  'higher net income and higher income taxes', 'ده أثر FIFO.',
  'lower cost of goods sold and higher ending inventory', 'العكس: COGS أعلى والمخزون أقل.',
  'higher ending inventory and lower income taxes', 'الضريبة أقل صح، بس المخزون بيبقى أقل لأنه بأسعار قديمة.');
q('1A2', 'Ending inventory for Year 1 was overstated. If the error is not corrected, what is the effect on Year 2 net income?',
  'Understated', 'مخزون آخر Year 1 هو أول المدة في Year 2، فالـ COGS يزيد والربح يقل.',
  'Overstated', 'ده أثر Year 1 مش Year 2.',
  'No effect', 'الأثر الصفري على مجموع السنتين، مش على Year 2 لوحدها.',
  'Overstated by twice the error', 'مفيش مضاعفة، الخطأ بيتعكس بنفس قيمته.');

L('1A3', 'الأصول الثابتة والإيجارات والضريبة المؤجلة', 'Long-lived assets, leases and deferred taxes', `
<h3>الإهلاك</h3>
<p><b>Double-declining balance</b>: المعدل = 2 ÷ العمر، ويتضرب في <b>القيمة الدفترية أول السنة</b> من غير ما تطرح الخردة. بس بتقف لما الدفترية توصل للخردة.</p>
<h3>الاضمحلال في US GAAP: خطوتين</h3>
<ol><li><b>Recoverability test</b>: قارن الدفترية بالتدفقات <b>غير المخصومة</b>. لو التدفقات أكبر أو تساوي، مفيش اضمحلال وخلاص.</li><li>لو أقل: الخسارة = الدفترية − <b>fair value</b>.</li></ol>
<p>ممنوع عكس الخسارة لأصل محتفظ به للاستخدام. في IFRS خطوة واحدة (مقارنة بالـ recoverable amount) والعكس مسموح، إلا الشهرة.</p>
<h3>الإيجار عند المستأجر</h3>
<p>بيبقى <b>Finance lease</b> لو تحقق أي معيار: انتقال الملكية، خيار شراء مؤكد استخدامه، المدة تغطي معظم العمر، القيمة الحالية تساوي تقريبًا كل القيمة العادلة، أو أصل متخصص بلا استخدام بديل. الاتنين بيظهروا على الميزانية كـ ROU asset وlease liability، والفرق في المصروف: Finance فيه فايدة + استنفاد (أعلى في البداية)، وOperating مصروف واحد ثابت.</p>
<h3>الضريبة المؤجلة</h3>
<ul><li>ربح المحاسبة أعلى من الضريبي <b>النهارده</b> بسبب فرق مؤقت: هتدفع بعدين = <b>DTL</b>. مثاله إهلاك ضريبي أسرع.</li><li>العكس = <b>DTA</b>. مثاله مصروف ضمان بيتخصم ضريبيًا عند الدفع.</li><li><b>Permanent difference</b> زي فوايد سندات البلديات: لا DTA ولا DTL.</li></ul>`,
[['DDB', '(2 ÷ Useful life) × Beginning carrying amount'], ['Impairment loss (US GAAP)', 'Carrying amount − Fair value, only if undiscounted cash flows < Carrying amount'], ['Deferred tax', 'Temporary difference × Enacted future tax rate']],
'أصل دفتريته 500,000، تدفقاته غير المخصومة 470,000، وقيمته العادلة 420,000. الاختبار: 470 أقل من 500، يبقى مضمحل. الخسارة = <b dir="ltr">500,000 − 420,000 = 80,000</b>',
'التدفقات غير المخصومة بوابة بس. ماتستخدمهاش أبدًا في حساب قيمة الخسارة.');

t('1A3', R => { const c = R(50, 200, 10) * 1e3, l = [4, 5, 8, 10][R(0, 3)], s = c * .1, y2 = c * (1 - 2 / l) * 2 / l;
  return [`Equipment costing ${usd(c)} has a ${l}-year life and a salvage value of ${usd(s)}. Using the double-declining-balance method, what is depreciation expense for Year 2?`,
    usd(y2), `المعدل ${pct(2 / l, 0)}. دفترية أول Year 2 = ${n(c * (1 - 2 / l))}، × ${pct(2 / l, 0)} = ${n(y2)}`,
    [[usd(c * 2 / l), 'ده إهلاك Year 1.'], [usd((c - s) * (1 - 2 / l) * 2 / l), 'طرح الخردة من الأساس، وده غلط في DDB.'], [usd((c - s) / l), 'ده Straight-line.']]]; });
t('1A3', R => { const ca = R(40, 90, 5) * 1e4, u = ca - R(1, 3) * 1e4, fv = u - R(4, 9) * 1e4;
  return [`A machine held for use has a carrying amount of ${usd(ca)}, expected undiscounted future cash flows of ${usd(u)}, and a fair value of ${usd(fv)}. Under U.S. GAAP, what impairment loss is recognized?`,
    usd(ca - fv), `التدفقات ${n(u)} أقل من الدفترية ${n(ca)} يبقى فيه اضمحلال. الخسارة = ${n(ca)} − ${n(fv)}`,
    [[usd(ca - u), 'استخدم التدفقات غير المخصومة في القياس، وهي للاختبار بس.'], ['$0', 'كان صح لو التدفقات غير المخصومة غطت الدفترية.'], [usd(u - fv), 'لازم تبدأ من القيمة الدفترية.']]]; });
t('1A3', R => { const b = R(20, 60, 5) * 1e3, x = b + R(10, 40, 5) * 1e3, r = [21, 25, 30][R(0, 2)] / 100;
  return [`In its first year, a company records book depreciation of ${usd(b)} and tax depreciation of ${usd(x)}. The enacted tax rate is ${pct(r, 0)} and there are no other differences. What is reported at year-end?`,
    `Deferred tax liability of ${usd((x - b) * r)}`, `الفرق المؤقت ${n(x - b)} × ${pct(r, 0)}. وفّرت ضريبة النهارده وهتدفعها بعدين، يبقى التزام.`,
    [[`Deferred tax asset of ${usd((x - b) * r)}`, 'الرقم صح والاتجاه غلط: الخصم الضريبي الأكبر الآن معناه ضريبة أكبر بعدين.'], [`Deferred tax liability of ${usd(x - b)}`, 'نسي يضرب في معدل الضريبة.'], [`Deferred tax liability of ${usd(x * r)}`, 'الضريبة المؤجلة على الفرق بس، مش على الإهلاك كله.']]]; });
q('1A3', 'For a lessee, which statement distinguishes an operating lease from a finance lease under U.S. GAAP?',
  'The operating lease recognizes a single, generally straight-line lease cost', 'التشغيلي مصروف واحد ثابت، والتمويلي فايدة + استنفاد منفصلين.',
  'Only the finance lease records a right-of-use asset and a lease liability', 'الاتنين بيتسجلوا لو المدة أكتر من 12 شهر.',
  'The operating lease has a higher total cost over the full lease term', 'الإجمالي على المدة كلها واحد، والتوقيت بس بيختلف.',
  'Only the operating lease can include an option to purchase the asset', 'خيار شراء مؤكد استخدامه بيخلي العقد Finance.');

L('1A4', 'الإيراد والتجميع والتقارير المتكاملة', 'Revenue, consolidation and integrated reporting', `
<h3>الإيراد: خمس خطوات</h3>
<ol><li>حدد العقد.</li><li>حدد التزامات الأداء (performance obligations).</li><li>حدد سعر المعاملة.</li><li>وزّع السعر بنسبة <b>standalone selling prices</b>.</li><li>اعترف لما العميل ياخد <b>السيطرة</b>، في لحظة أو على مدى زمني.</li></ol>
<p>العقود طويلة الأجل على مدى زمني بتتقاس غالبًا بـ <b>cost-to-cost</b>. ولو العقد كله متوقع يخسر، الخسارة <b>كلها</b> تتسجل فورًا.</p>
<h3>القوائم المجمعة</h3>
<ul><li>لو عندك سيطرة (غالبًا أكتر من 50% من حقوق التصويت) تجمع <b>100%</b> من أصول والتزامات التابعة، وتظهر حصة الأقلية كـ <b>noncontrolling interest</b> جوه حقوق الملكية.</li>
<li>استبعد كل معاملات المجموعة: مبيعات ومشتريات داخلية، أرصدة مدينة ودائنة، و<b>الربح غير المحقق</b> في المخزون اللي لسه جوه المجموعة.</li>
<li>من 20% إلى 50% مع نفوذ مؤثر: <b>equity method</b>، والتوزيعات بتقلل الاستثمار ومش إيراد.</li></ul>
<h3>Integrated reporting</h3>
<p>بيوضح إزاي الشركة بتخلق قيمة على المدى القصير والمتوسط والطويل باستخدام <b>ست رؤوس أموال</b>: financial, manufactured, intellectual, human, social and relationship, natural.</p>`,
[['Allocated price', 'Transaction price × (SSP of item ÷ Total SSP)'], ['% complete', 'Costs incurred to date ÷ Total estimated costs'], ['Gross profit to date', '% complete × (Contract price − Total estimated costs)']],
'عقد بـ 1,000,000، صرفنا 300,000 ومتوقع نصرف 500,000 كمان. نسبة الإنجاز = <b dir="ltr">300 ÷ 800 = 37.5%</b>، والربح المعترف به = <b dir="ltr">37.5% × 200,000 = 75,000</b>',
'المقام في cost-to-cost هو إجمالي التكلفة (المصروف + المتبقي)، مش المتبقي لوحده.');

t('1A4', R => { const a = R(6, 12) * 100, b = R(2, 5) * 100, p = Math.round((a + b) * .8), x = p * a / (a + b);
  return [`A company sells a device with a one-year service plan for a bundled price of ${usd(p)}. The standalone selling prices are ${usd(a)} for the device and ${usd(b)} for the service. How much revenue is recognized when the device is delivered?`,
    usd(x), `${n(p)} × ${a} ÷ ${a + b} = ${n(x)}`,
    [[usd(p), 'الخدمة التزام أداء منفصل لسه ما اتنفذش.'], [usd(a), 'لازم يوزع الخصم، مش ياخد السعر المنفصل كامل.'], [usd(p - b), 'ده residual approach، والأصل هو التوزيع النسبي.']]]; });
t('1A4', R => { const c1 = R(2, 5) * 1e5, c2 = c1 + R(1, 4) * 1e5, pr = c1 + c2 + R(2, 5) * 1e5, k = c1 / (c1 + c2), g = pr - c1 - c2;
  return [`A contractor has a fixed-price contract of ${usd(pr)}. In Year 1 it incurred costs of ${usd(c1)} and estimates ${usd(c2)} more to complete. Using cost-to-cost, what gross profit is recognized in Year 1?`,
    usd(k * g), `نسبة الإنجاز ${n(c1)} ÷ ${n(c1 + c2)} = ${pct(k)}، × إجمالي الربح ${n(g)}`,
    [[usd(c1 / c2 * g), 'استخدم التكلفة المتبقية في المقام بدل الإجمالية.'], [usd(g), 'ده ربح العقد كله، وهو لسه ما خلصش.'], [usd(k * pr), 'ده الإيراد مش مجمل الربح.']]]; });
q('1A4', 'A parent sold goods to its wholly owned subsidiary at a profit. All of the goods remain in the subsidiary’s ending inventory. In the consolidated statements, the parent should eliminate',
  'the intercompany sale and the unrealized profit in inventory', 'من وجهة نظر المجموعة مفيش بيع حصل، فالمخزون يرجع لتكلفته الأصلية.',
  'the intercompany profit only', 'والمبيعات والمشتريات الداخلية كمان لازم تتشال.',
  'nothing, because the subsidiary is a separate legal entity', 'التجميع بيبص للكيان الاقتصادي مش القانوني.',
  'nothing until the goods are resold to outside customers', 'العكس: الربح يتعترف بيه بعد البيع للخارج، وقبلها يتستبعد.');
q('1A4', 'In the International Integrated Reporting Framework, employees’ skills and experience are an example of',
  'human capital', 'المهارات والخبرة والدافعية = human capital.',
  'intellectual capital', 'ده براءات الاختراع والأنظمة والمعرفة المملوكة للمنظمة.',
  'social and relationship capital', 'ده العلاقات مع المجتمع وأصحاب المصلحة.',
  'manufactured capital', 'ده المباني والمعدات والبنية التحتية.');

/* ───────── B. Planning, budgeting, forecasting ───────── */
L('1B1', 'الاستراتيجية ونماذج التنبؤ', 'Strategy and forecasting', `
<h3>أدوات الاستراتيجية</h3>
<ul><li><b>SWOT</b>: القوة والضعف <b>داخليين</b>، والفرص والتهديدات <b>خارجيين</b>.</li>
<li><b>Porter’s five forces</b>: المنافسة الحالية، تهديد الداخلين، تهديد البدائل، قوة المشترين، قوة الموردين. كل ما القوى زادت، ربحية الصناعة قلت.</li>
<li><b>Generic strategies</b>: Cost leadership وDifferentiation وFocus.</li>
<li><b>BCG matrix</b>: Star (نمو وحصة عاليين)، Cash cow (نمو قليل وحصة عالية)، Question mark (نمو عالي وحصة قليلة)، Dog.</li></ul>
<h3>Regression</h3>
<p dir="ltr">y = a + bx</p>
<p>a هي الجزء الثابت وb هي المتغير لكل وحدة. و<b>R²</b> هي نسبة التغير في y اللي بيفسرها x. الارتباط مش سببية، والتوقع بره المدى التاريخي خطر.</p>
<h3>Learning curve</h3>
<p>في نموذج <b>cumulative average-time</b>: كل ما الكمية <b>تتضاعف</b>، المتوسط التراكمي لكل وحدة ينزل لنسبة المنحنى. منحنى 80% بيعني المتوسط الجديد = 80% من القديم.</p>
<h3>Expected value</h3>
<p>مجموع كل نتيجة × احتمالها. مناسب للقرارات المتكررة ولمتخذ قرار محايد للمخاطر، وبيتجاهل التشتت.</p>`,
[['Regression', 'y = a + bx'], ['Learning curve', 'New cumulative average = Old average × Learning rate (each doubling)'], ['Expected value', 'Σ (Probability × Outcome)']],
'أول وحدة خدت 100 ساعة ومنحنى 80%. المتوسط عند وحدتين 80، وعند 4 وحدات 64. الإجمالي لأربع وحدات = <b dir="ltr">4 × 64 = 256</b> ساعة.',
'السؤال ممكن يطلب الوقت <u>الإضافي</u> مش الإجمالي. للوحدات 2 إلى 4 يبقى 256 − 100 = 156.');

t('1B1', R => { const h = R(10, 40, 5) * 10, r = [.8, .9, .7][R(0, 2)], x = 4 * h * r * r;
  return [`The first batch of a new product required ${h} direct labor hours. A ${pct(r, 0)} cumulative average-time learning curve applies. What are the total labor hours expected for the first four batches?`,
    n(x) + ' hours', `المتوسط بعد مضاعفتين = ${h} × ${r} × ${r} = ${n(h * r * r)}، × 4 دفعات`,
    [[n(h * r * r) + ' hours', 'ده المتوسط لكل دفعة، مش الإجمالي.'], [n(4 * h * r) + ' hours', 'طبّق المنحنى مرة واحدة. من 1 إلى 4 مضاعفتين.'], [n(x - h) + ' hours', 'ده الوقت الإضافي للدفعات 2–4 بس.']]]; });
t('1B1', R => { const a = R(20, 60, 5) * 1e3, b = R(4, 15), x = R(20, 60, 5) * 100;
  return [`A regression of monthly maintenance cost on machine hours gives an intercept of ${usd(a)} and a slope of $${b}. What is the estimated maintenance cost for a month with ${n(x)} machine hours?`,
    usd(a + b * x), `${n(a)} + ${b} × ${n(x)} = ${n(a + b * x)}`,
    [[usd(b * x), 'نسي الجزء الثابت.'], [usd(a), 'ده الثابت لوحده.'], [usd(a + b * x * 12), 'ضرب المتغير في 12 شهر والسؤال عن شهر واحد.']]]; });
t('1B1', R => { const a = R(6, 12) * 1e4, b = R(2, 5) * 1e4, c = -R(1, 3) * 1e4, e = .3 * a + .5 * b + .2 * c;
  return [`A product launch has a 30% chance of a ${usd(a)} profit, a 50% chance of a ${usd(b)} profit, and a 20% chance of a ${usd(-c)} loss. What is the expected value?`,
    usd(e), `0.3×${n(a)} + 0.5×${n(b)} − 0.2×${n(-c)} = ${n(e)}`,
    [[usd(e - 2 * .2 * c), 'جمع الخسارة بدل ما يطرحها.'], [usd((a + b + c) / 3), 'متوسط بسيط تجاهل الاحتمالات.'], [usd(b), 'دي النتيجة الأكثر احتمالًا، مش القيمة المتوقعة.']]]; });
q('1B1', 'In a SWOT analysis, a new government subsidy available to all companies in the industry is',
  'an opportunity', 'عامل خارجي إيجابي = Opportunity.',
  'a strength', 'القوة لازم تكون داخلية وتخص الشركة.',
  'a weakness', 'لا هو داخلي ولا سلبي.',
  'a threat', 'خارجي صح، بس أثره إيجابي.');
q('1B1', 'A regression model has a coefficient of determination of 0.81. This means that',
  '81% of the variation in the dependent variable is explained by the model', 'ده تعريف R² بالظبط.',
  'the correlation coefficient between the two variables is 0.81', 'r هي الجذر: ±0.90.',
  'changes in the independent variable cause 81% of the total cost', 'R² ما بتثبتش سببية، ولا بتقيس نسبة من التكلفة.',
  'the forecast will be correct in 81% of future periods', 'مش احتمال صحة التوقع.');
q('1B1', 'A business unit with a high relative market share in a low-growth industry is classified in the BCG matrix as a',
  'cash cow', 'بتولد نقدية أكتر من احتياجها، والنمو قليل فمش محتاجة استثمار كبير.',
  'star', 'الـ star نموها عالي.',
  'question mark', 'نمو عالي وحصة قليلة.',
  'dog', 'حصتها قليلة ونموها قليل.');
q('1B1', 'Which condition most increases the bargaining power of buyers in Porter’s five forces model?',
  'Buyers can switch suppliers at little cost', 'سهولة التحويل بتدي المشتري ورقة ضغط.',
  'The product is highly differentiated', 'التميز بيقلل البدائل فيضعف المشتري.',
  'There are many small, fragmented buyers', 'التشتت بيضعف قوتهم.',
  'Buyers lack information about supplier costs', 'نقص المعلومات بيضعف موقفهم.');

L('1B2', 'مناهج إعداد الموازنة', 'Budgeting concepts and methods', `
<h3>أنواع الموازنات</h3>
<ul><li><b>Static / Master budget</b>: على مستوى نشاط واحد.</li>
<li><b>Flexible budget</b>: بتعدل الإيراد والتكاليف المتغيرة <b>للمستوى الفعلي</b>، والثابت زي ما هو. هي أساس تقييم الأداء.</li>
<li><b>Zero-based</b>: كل بند يتبرر من الصفر كل فترة. قوي ضد الهدر لكنه مكلف ومستهلك للوقت.</li>
<li><b>Incremental</b>: موازنة السنة اللي فاتت + تعديل. سهل، بس بيورّث الهدر.</li>
<li><b>Rolling / continuous</b>: كل ما شهر يخلص يضاف شهر جديد، فدايمًا قدامك 12 شهر.</li>
<li><b>Activity-based</b>: يبدأ من الأنشطة ومسبباتها.</li>
<li><b>Project budget</b>: لمشروع محدد بعمره كله حتى لو عدّى السنة المالية.</li></ul>
<h3>السلوك البشري</h3>
<ul><li><b>Participative (bottom-up)</b>: التزام ومعلومات أحسن، بس خطر <b>budgetary slack</b>: تقليل الإيراد المتوقع أو تضخيم التكلفة عن قصد.</li>
<li><b>Authoritative (top-down)</b>: أسرع ومتوافق مع الاستراتيجية، بس التزام أقل.</li>
<li><b>Standards</b>: الـ ideal بتفترض كمال وبتحبط، والـ practical (attainable) صعبة بس ممكنة، وده الأفضل غالبًا للتحفيز.</li></ul>
<p>أهم عامل نجاح: <b>دعم الإدارة العليا</b>.</p>`,
[['Flexible budget', '(Actual units × Budgeted CM per unit) − Budgeted fixed costs'], ['Budgetary slack', 'Intentional understatement of revenue or overstatement of cost']],
'الموازنة 10,000 وحدة بمتغير 6 وثابت 40,000 (إجمالي 100,000). الفعلي 12,000 وحدة. Flexible budget = <b dir="ltr">12,000 × 6 + 40,000 = 112,000</b>',
'ماتزودش الثابت بنسبة الزيادة في النشاط. 100,000 × 1.2 = 120,000 غلط.');

t('1B2', R => { const u = R(8, 15) * 1e3, a = u + R(1, 4) * 1e3, v = R(4, 12), f = R(30, 80, 5) * 1e3;
  return [`A master budget based on ${n(u)} units shows variable costs of ${usd(u * v)} and fixed costs of ${usd(f)}. Actual output was ${n(a)} units, within the relevant range. What total cost appears in the flexible budget?`,
    usd(a * v + f), `المتغير للوحدة $${v}. ${n(a)} × ${v} + ${n(f)} = ${n(a * v + f)}`,
    [[usd(u * v + f), 'دي الموازنة الثابتة الأصلية.'], [usd((u * v + f) * a / u), 'زوّد الثابت كمان مع النشاط.'], [usd(a * v), 'نسي التكاليف الثابتة.']]]; });
q('1B2', 'Which budgeting method requires managers to justify every expenditure as if the activity were being started for the first time?',
  'Zero-based budgeting', 'كل decision package بيتبرر من الصفر.',
  'Incremental budgeting', 'بيبدأ من موازنة السنة السابقة.',
  'Continuous budgeting', 'بيضيف فترة جديدة كل ما فترة تخلص.',
  'Flexible budgeting', 'بيعدل الموازنة لمستوى النشاط الفعلي.');
q('1B2', 'A sales manager expects to sell 10,000 units but submits a budget of 9,000 units. This is an example of',
  'budgetary slack', 'قلل الهدف عن قصد عشان يبقى سهل يتحقق.',
  'goal congruence', 'العكس: مصلحته الشخصية اتعارضت مع مصلحة الشركة.',
  'a rolling forecast', 'ده أسلوب زمني، مش تلاعب.',
  'management by exception', 'ده التركيز على الانحرافات المهمة.');
q('1B2', 'The main advantage of a rolling (continuous) budget is that it',
  'keeps management focused on a full planning horizon at all times', 'دايمًا فيه 12 شهر قدام.',
  'requires less preparation time than an annual budget', 'بالعكس، محتاج تحديث مستمر.',
  'eliminates the need for sales forecasts', 'كل الموازنات بتبدأ من توقع المبيعات.',
  'prevents managers from building slack into estimates', 'مفيش أسلوب بيمنع ده تمامًا.');
q('1B2', 'Compared with a top-down budget, a participative budget is most likely to',
  'increase managers’ commitment to achieving the budget', 'اللي شارك في وضع الهدف بيلتزم بيه أكتر.',
  'be completed in less time', 'المشاركة بتاخد وقت أطول.',
  'reduce the risk of budgetary slack', 'بتزود الخطر، لأن المدير هو اللي بيقدر الأرقام.',
  'reflect only the strategic view of top management', 'ده وصف الـ top-down.');
q('1B2', 'Which type of cost standard is generally most effective for motivating employees?',
  'Practical standards that are challenging but attainable', 'بتسمح بأعطال وراحة طبيعية، وصعبة كفاية تحفّز.',
  'Ideal standards that allow no waste or downtime', 'مستحيلة تقريبًا، فبتحبط.',
  'Historical averages from prior years', 'بتثبّت عدم الكفاءة القديمة.',
  'Loose standards that are always exceeded', 'مفيهاش تحدي ولا معلومة مفيدة.');

L('1B3', 'الموازنة الشاملة والنقدية', 'Master budget, cash and pro forma statements', `
<h3>الترتيب</h3>
<p>كله بيبدأ من <b>Sales budget</b>، وبعده الإنتاج، وبعده المواد والعمالة والأعباء، وبعده COGS والمصاريف، وفي الآخر النقدية والقوائم التقديرية.</p>
<p>النصف الأول اسمه <b>operating budget</b> (آخره قائمة الدخل التقديرية)، والتاني <b>financial budget</b> (الرأسمالية والنقدية والميزانية).</p>
<h3>قاعدة واحدة لكل موازنات الكميات</h3>
<p class="key">المطلوب = الاحتياج + مخزون آخر المدة المستهدف − مخزون أول المدة</p>
<p>في الإنتاج الاحتياج هو المبيعات، وفي المواد الاحتياج هو <b>الإنتاج × الكمية لكل وحدة</b>، مش المبيعات.</p>
<h3>موازنة النقدية</h3>
<ul><li>التحصيلات والمدفوعات بتواريخ النقدية مش الفواتير.</li><li>الإهلاك <b>مالوش مكان</b> هنا.</li><li>لو الرصيد أقل من الحد الأدنى، الفرق اقتراض.</li></ul>
<h3>External financing needed</h3>
<p>لما المبيعات تزيد، الأصول بتزيد معاها، وجزء بيتمول تلقائيًا من الالتزامات العفوية (موردين ومستحقات) والأرباح المحتجزة. الباقي هو EFN.</p>`,
[['Production', 'Sales + Desired ending FG − Beginning FG'], ['Purchases', 'Production × Material per unit + Desired ending RM − Beginning RM'], ['EFN', '(A/S)ΔS − (L/S)ΔS − (Margin × New sales × Retention)']],
'مبيعات 20,000، مستهدف آخر المدة 3,000، أول المدة 2,000. الإنتاج = <b dir="ltr">20,000 + 3,000 − 2,000 = 21,000</b>. لو الوحدة بتاخد 2 رطل والمواد أول المدة 5,000 وآخرها 6,000: المشتريات = <b dir="ltr">42,000 + 6,000 − 5,000 = 43,000</b> رطل.',
'أكبر غلطة: حساب مشتريات المواد من المبيعات بدل الإنتاج.');

t('1B3', R => { const s = R(20, 60, 5) * 1e3, e = R(3, 8) * 1e3, b = e - R(1, 2) * 1e3;
  return [`A company forecasts sales of ${n(s)} units. Beginning finished goods inventory is ${n(b)} units and desired ending inventory is ${n(e)} units. How many units should be produced?`,
    n(s + e - b), `${n(s)} + ${n(e)} − ${n(b)} = ${n(s + e - b)}`,
    [[n(s + b - e), 'عكس أول وآخر المدة.'], [n(s), 'تجاهل التغير في المخزون.'], [n(s + e), 'نسي يستخدم المخزون الموجود أول المدة.']]]; });
t('1B3', R => { const p = R(10, 30, 2) * 1e3, k = R(2, 4), b = R(3, 6) * 1e3, e = b + R(1, 3) * 1e3, c = R(3, 8), qn = p * k + e - b;
  return [`Budgeted production is ${n(p)} units, and each unit requires ${k} pounds of material costing $${c} per pound. Beginning material inventory is ${n(b)} pounds and desired ending inventory is ${n(e)} pounds. What is the budgeted cost of material purchases?`,
    usd(qn * c), `${n(p)} × ${k} + ${n(e)} − ${n(b)} = ${n(qn)} رطل × $${c}`,
    [[usd(p * k * c), 'دي تكلفة المستخدم في الإنتاج، من غير تغير المخزون.'], [usd((p * k - e + b) * c), 'عكس المخزونين.'], [usd((p + e - b) * c), 'نسي يضرب في الكمية لكل وحدة.']]]; });
t('1B3', R => { const a = R(10, 30, 2) * 1e4, b = a + R(2, 6) * 1e4, x = .6 * b + .38 * a;
  return [`All sales are on credit. A company collects 60% in the month of sale and 38% in the following month; 2% is uncollectible. Sales were ${usd(a)} in May and ${usd(b)} in June. What are June cash collections?`,
    usd(x), `60% × ${n(b)} + 38% × ${n(a)} = ${n(x)}`,
    [[usd(.6 * a + .38 * b), 'بدّل الشهرين.'], [usd(.6 * b + .4 * a), 'حصّل الديون المعدومة كمان.'], [usd(.6 * b), 'نسي تحصيلات مبيعات مايو.']]]; });
t('1B3', R => { const o = R(10, 30, 2) * 1e3, i = R(100, 200, 10) * 1e3, d = i + R(5, 15) * 1e3, dp = R(4, 9) * 1e3, m = o - 5e3 + R(5, 10) * 1e3, x = m - (o + i - d);
  return [`A company starts the month with ${usd(o)} cash and requires a minimum balance of ${usd(m)}. It expects receipts of ${usd(i)} and operating costs of ${usd(d + dp)}, which include ${usd(dp)} of depreciation. How much must it borrow?`,
    usd(x), `المدفوعات النقدية = ${n(d)}. الرصيد قبل التمويل = ${n(o + i - d)}. المطلوب ${n(m)} − ${n(o + i - d)} = ${n(x)}`,
    [[usd(x + dp), 'حسب الإهلاك كأنه نقدية خارجة.'], [usd(m), 'ده الحد الأدنى نفسه، مش العجز.'], [usd(x + o), 'نسي رصيد أول المدة.']]]; });
t('1B3', R => { const s = R(4, 10) * 1e5, g = .2, a = .6, l = .15, m = .05, ret = .6, d = s * g, e = a * d - l * d - m * (s + d) * ret;
  return [`Current sales are ${usd(s)} and are expected to grow 20%. Assets equal 60% of sales and spontaneous liabilities equal 15% of sales. The profit margin is 5% and 40% of earnings are paid as dividends. What external financing is needed?`,
    usd(e), `زيادة الأصول ${n(a * d)} − زيادة الالتزامات ${n(l * d)} − أرباح محتجزة ${n(m * (s + d) * ret)}`,
    [[usd(a * d - l * d), 'نسي الأرباح المحتجزة.'], [usd(a * d - l * d - m * (s + d) * .4), 'استخدم نسبة التوزيع 40% بدل الاحتجاز 60%.'], [usd(a * d - l * d - m * (s + d)), 'اعتبر الربح كله محتجز.']]]; });
q('1B3', 'Which budget is normally prepared first in a manufacturing company’s master budget?',
  'Sales budget', 'كل الكميات بعد كده معتمدة على توقع المبيعات.',
  'Production budget', 'محتاج المبيعات الأول.',
  'Cash budget', 'من آخر الموازنات، لأنها بتجمع نتايج الكل.',
  'Direct materials budget', 'محتاج موازنة الإنتاج الأول.');
q('1B3', 'Which item would NOT appear in a cash budget?',
  'Depreciation of factory equipment', 'مصروف غير نقدي.',
  'Quarterly dividend payment', 'نقدية خارجة فعلية.',
  'Principal repayment on a bank loan', 'نقدية خارجة حتى لو مش مصروف.',
  'Purchase of a delivery truck', 'نقدية خارجة وقت الشراء.');

/* ───────── C. Performance management ───────── */
L('1C1', 'تحليل الانحرافات', 'Cost and variance measures', `
<p>الفكرة كلها: قسّم الفرق بين الفعلي والموازنة لأسباب، عشان تعرف <b>تسأل مين</b>.</p>
<h3>المستوى الأول: Static مقابل Flexible</h3>
<ul><li><b>Sales volume variance</b> = Flexible − Static. سببه الكمية.</li><li><b>Flexible budget variance</b> = Actual − Flexible. سببه الأسعار والكفاءة.</li></ul>
<h3>المستوى التاني: المواد والعمالة</h3>
<ul><li><b>Price / Rate</b> = <span dir="ltr">AQ × (AP − SP)</span></li><li><b>Usage / Efficiency</b> = <span dir="ltr">SP × (AQ − SQ)</span></li></ul>
<p class="key">SQ هي الكمية المعيارية <b>للإنتاج الفعلي</b>، مش للإنتاج المخطط.</p>
<h3>الأعباء</h3>
<ul><li><b>VOH spending</b> = <span dir="ltr">AH × (Actual rate − Std rate)</span></li><li><b>VOH efficiency</b> = <span dir="ltr">Std rate × (AH − SH)</span>. سببه كفاءة <u>الأساس</u> (الساعات) مش الأعباء نفسها.</li><li><b>FOH spending (budget)</b> = Actual − Budgeted.</li><li><b>FOH volume</b> = Budgeted − Applied. مقياس استخدام طاقة، مش رقابة تكلفة.</li></ul>
<h3>الأسباب المترابطة</h3>
<p>مواد أرخص بجودة أقل ← price favorable، بس usage unfavorable وغالبًا labor efficiency unfavorable. ماتكافئش مدير المشتريات قبل ما تشوف الصورة كلها.</p>`,
[['Price variance', 'AQ × (AP − SP)'], ['Efficiency variance', 'SP × (AQ − SQ allowed)'], ['FOH volume variance', 'Budgeted FOH − (SH allowed × FOH rate)'], ['Sales price variance', 'Actual units × (Actual price − Budgeted price)']],
'أنتجنا 1,000 وحدة، المعيار 2 رطل بـ $5، والفعلي 2,100 رطل بـ $4.80.<br>Price = <b dir="ltr">2,100 × 0.20 = 420 F</b>. Usage = <b dir="ltr">5 × (2,100 − 2,000) = 500 U</b>',
'في التكاليف: فعلي أكبر من المعيار = unfavorable. في الإيرادات العكس.');

t('1C1', R => { const aq = R(20, 60, 2) * 100, sp = R(5, 12), d = [-.4, -.2, .3, .5][R(0, 3)], sq = aq - R(1, 4) * 100, v = aq * d;
  return [`Standard material price is $${sp.toFixed(2)} per pound. During the month, ${n(aq)} pounds were purchased and used at $${(sp + d).toFixed(2)} per pound. The standard quantity allowed for actual output was ${n(sq)} pounds. What is the direct material price variance?`,
    fu(v, v < 0), `${n(aq)} × (${(sp + d).toFixed(2)} − ${sp.toFixed(2)}) = ${n(Math.abs(v))}`,
    [[fu(v, v > 0), 'القيمة صح والاتجاه غلط. سعر أقل من المعيار = favorable.'], [fu(sq * d, v < 0), 'استخدم الكمية المعيارية. انحراف السعر على الكمية الفعلية.'], [fu(sp * (aq - sq), false), 'ده usage variance.']]]; });
t('1C1', R => { const u = R(20, 60, 5) * 100, h = 2, sr = R(15, 30), ah = u * h + (R(0, 1) ? 1 : -1) * R(2, 6) * 100, v = sr * (ah - u * h), ar = sr + 1;
  return [`The labor standard is ${h} hours per unit at $${sr} per hour. Actual output was ${n(u)} units, using ${n(ah)} hours at $${ar} per hour. What is the direct labor efficiency variance?`,
    fu(v, v < 0), `الساعات المسموحة ${n(u * h)}. ${sr} × (${n(ah)} − ${n(u * h)}) = ${n(Math.abs(v))}`,
    [[fu(v, v > 0), 'عكس الاتجاه. ساعات أقل من المسموح = favorable.'], [fu(ar * (ah - u * h), v < 0), 'استخدم المعدل الفعلي. الكفاءة بالمعدل المعياري.'], [fu(ah, false), 'ده rate variance: ساعات فعلية × فرق المعدل.']]]; });
t('1C1', R => { const ah = R(30, 70, 2) * 100, sh = ah - R(2, 6) * 100, r = R(3, 9), act = ah * r + R(1, 3) * 1e3;
  return [`Variable overhead is applied at $${r} per direct labor hour. Actual hours were ${n(ah)}, standard hours allowed were ${n(sh)}, and actual variable overhead was ${usd(act)}. What is the variable overhead efficiency variance?`,
    fu(r * (ah - sh), false), `${r} × (${n(ah)} − ${n(sh)}) = ${n(r * (ah - sh))}، والفعلي أكبر من المسموح`,
    [[fu(act - ah * r, false), 'ده spending variance.'], [fu(act - sh * r, false), 'ده إجمالي الانحراف: spending + efficiency.'], [fu(r * (ah - sh), true), 'ساعات أكتر من المسموح = unfavorable.']]]; });
t('1C1', R => { const den = R(8, 14) * 1e3, r = R(6, 12), f = den * r, sh = den - R(1, 3) * 500, ac = f + R(1, 4) * 1e3 + 500;
  return [`Budgeted fixed overhead is ${usd(f)}, based on ${n(den)} denominator hours. Standard hours allowed for actual output were ${n(sh)}, and actual fixed overhead was ${usd(ac)}. What is the fixed overhead volume variance?`,
    fu(f - sh * r, false), `المعدل $${r}. المحمّل = ${n(sh * r)}. ${n(f)} − ${n(sh * r)} = ${n(f - sh * r)}، والطاقة مش مستغلة بالكامل`,
    [[fu(ac - f, false), 'ده spending (budget) variance.'], [fu(ac - sh * r, false), 'ده إجمالي under-applied.'], [fu(f - sh * r, true), 'إنتاج أقل من المخطط = unfavorable.']]]; });
t('1C1', R => { const u = R(8, 14) * 1e3, a = u + R(1, 3) * 500, cm = R(6, 15), p = cm + R(8, 15);
  return [`A company budgeted sales of ${n(u)} units at a price of $${p} and a contribution margin of $${cm} per unit. Actual sales were ${n(a)} units. What is the sales volume variance in terms of contribution margin?`,
    fu((a - u) * cm, true), `(${n(a)} − ${n(u)}) × ${cm} = ${n((a - u) * cm)}`,
    [[fu((a - u) * p, true), 'استخدم السعر بدل هامش المساهمة.'], [fu((a - u) * cm, false), 'مبيعات أكتر = favorable.'], [fu((a - u) * (p - cm), false), 'ده أثر التكلفة المتغيرة بس.']]]; });
q('1C1', 'A company bought lower-quality materials at a discount. Which pattern of variances is most likely?',
  'Favorable material price and unfavorable material usage', 'سعر أقل، بس هدر أكتر.',
  'Unfavorable material price and favorable material usage', 'العكس تمامًا: ده شراء مواد أجود وأغلى.',
  'Favorable material price and favorable labor efficiency', 'المواد الرديئة عادة بتبطّأ العمالة.',
  'Unfavorable labor rate and favorable material usage', 'جودة المواد مش بتأثر على معدل الأجر.');
q('1C1', 'Management by exception means that managers',
  'focus attention on significant deviations from plan', 'الوقت يروح للانحرافات المهمة، موجبة أو سالبة.',
  'investigate every unfavorable variance', 'ده بيضيع الوقت، والانحراف الموجب الكبير كمان يستحق تحقيق.',
  'exempt certain departments from budget control', 'مفيش استثناء من الرقابة.',
  'ignore favorable variances', 'الموجب الكبير ممكن يكشف معيار ضعيف أو جودة منخفضة.');

L('1C2', 'مراكز المسؤولية وأسعار التحويل', 'Responsibility centers and transfer pricing', `
<h3>المراكز الأربعة</h3>
<ul><li><b>Cost center</b>: مسؤول عن التكلفة بس (صيانة).</li><li><b>Revenue center</b>: الإيراد بس (فريق مبيعات).</li><li><b>Profit center</b>: إيراد وتكلفة.</li><li><b>Investment center</b>: إيراد وتكلفة <b>والأصول المستثمرة</b>، ويتقيم بـ ROI وRI.</li></ul>
<p><b>Controllability</b>: قيّم المدير على اللي يقدر يتحكم فيه بس.</p>
<h3>التقرير القطاعي</h3>
<p>Sales − Variable = <b>Contribution margin</b>. اطرح الثابت المباشر القابل للتحكم = controllable margin (تقييم <u>المدير</u>). اطرح باقي الثابت المباشر = <b>segment margin</b> (تقييم <u>القطاع</u>). التكاليف المشتركة بعد كده وما تتوزعش عشوائي.</p>
<h3>سعر التحويل</h3>
<p class="key">الحد الأدنى للبائع = التكلفة المتغيرة + تكلفة الفرصة البديلة</p>
<ul><li>فيه طاقة عاطلة: الفرصة البديلة صفر، فالحد الأدنى هو المتغير.</li><li>طاقة كاملة: الفرصة = هامش المساهمة الضايع، فالحد الأدنى = سعر السوق (ناقص أي وفر).</li><li>الحد الأقصى للمشتري = سعر المورد الخارجي.</li></ul>
<p>طرق التسعير: market (الأفضل مع سوق تنافسي)، cost، negotiated، وdual pricing.</p>`,
[['Minimum transfer price', 'Variable cost per unit + Opportunity cost per unit'], ['Segment margin', 'Contribution margin − Traceable fixed costs']],
'قسم متغيره 30 وبيبيع بره بـ 50 وطاقته كاملة. الحد الأدنى = <b dir="ltr">30 + (50 − 30) = 50</b>. لو فيه طاقة عاطلة يبقى 30.',
'التكلفة الثابتة ما تدخلش في الحد الأدنى إلا لو هتزيد بسبب الأمر الداخلي.');

t('1C2', R => { const v = R(20, 40), f = R(5, 12), m = v + f + R(8, 20), s = R(1, 3);
  return [`Division A has excess capacity. Its product sells externally for $${m}, with variable manufacturing cost of $${v}, allocated fixed cost of $${f}, and a $${s} variable selling cost that is avoided on internal sales. What is the minimum price Division A should accept from Division B?`,
    '$' + v, 'فيه طاقة عاطلة، فالفرصة البديلة صفر. ومصروف البيع مش هيحصل داخليًا.',
    [['$' + (v + s), 'مصروف البيع اتوفّر، فما يدخلش.'], ['$' + (v + f), 'الثابت الموزع مش هيتغير، فمش ملائم.'], ['$' + m, 'سعر السوق حد أدنى بس لو الطاقة كاملة.']]]; });
t('1C2', R => { const s = R(4, 9) * 1e5, v = s * .55, d = R(6, 12) * 1e4, c = R(3, 6) * 1e4, cm = s - v;
  return [`A segment has sales of ${usd(s)}, variable costs of ${usd(v)}, traceable fixed costs of ${usd(d)}, and allocated common corporate costs of ${usd(c)}. What is the segment margin?`,
    usd(cm - d), `${n(s)} − ${n(v)} − ${n(d)} = ${n(cm - d)}`,
    [[usd(cm), 'ده contribution margin.'], [usd(cm - d - c), 'طرح تكاليف مشتركة مش هتختفي لو القطاع اتقفل.'], [usd(cm - c), 'طرح المشترك وساب المباشر.']]]; });
q('1C2', 'A manager who controls revenues, costs, and the level of invested assets is responsible for',
  'an investment center', 'التحكم في الأصول هو الفارق.',
  'a profit center', 'إيراد وتكلفة من غير الأصول.',
  'a cost center', 'تكلفة بس.',
  'a revenue center', 'إيراد بس.');
q('1C2', 'The selling division is operating at full capacity and can sell all output externally. To benefit the company as a whole, the transfer price should be based on',
  'market price', 'كل وحدة داخلية بتضيّع بيعة خارجية، فالفرصة البديلة هي هامش السوق.',
  'variable cost', 'صح بس مع طاقة عاطلة.',
  'full absorption cost', 'بيتجاهل الهامش الضايع.',
  'standard fixed cost', 'ما بيغطيش حتى المتغير.');
q('1C2', 'Which cost should be excluded when evaluating the performance of a plant manager?',
  'Allocated corporate headquarters rent', 'مش تحت سيطرته.',
  'Direct material scrap in the plant', 'نتيجة قراراته التشغيلية.',
  'Overtime of plant supervisors', 'هو اللي بيجدول الشغل.',
  'Plant maintenance supplies', 'تكلفة مباشرة تحت تحكمه.');
q('1C2', 'Under dual-rate (dual) transfer pricing,',
  'the seller records market price while the buyer records variable cost', 'الاتنين مبسوطين، وفيه تسوية على مستوى الشركة.',
  'both divisions record the average of cost and market price', 'ده سعر واحد متفاوض عليه.',
  'the seller must charge two customers different prices', 'ده price discrimination.',
  'the buyer pays a fixed fee and no variable charge', 'مش تعريف dual pricing.');

L('1C3', 'ROI وRI وبطاقة الأداء المتوازن', 'Performance measures', `
<h3>ROI مقابل RI</h3>
<ul><li><b>ROI</b> نسبة، سهلة المقارنة بين أحجام مختلفة. وبتتفكك: <span dir="ltr">Margin × Turnover</span>.</li>
<li><b>RI</b> مبلغ: الربح بعد تحميل تكلفة على الأصول.</li></ul>
<p>مشكلة ROI: مدير بيحقق 25% هيرفض مشروع بيجيب 18% رغم إن المطلوب 12%، لأنه هينزل متوسطه. ده <b>suboptimization</b>. الـ RI بيحلها لأن أي مشروع فوق المعدل المطلوب بيزوده.</p>
<p>وانتبه لقياس الأصول: القيمة الدفترية الصافية بتقل كل سنة، فالـ ROI بيتحسن لوحده وبيشجع على التمسك بالأصول القديمة.</p>
<h3>Balanced scorecard</h3>
<ol><li><b>Financial</b></li><li><b>Customer</b>: رضا، احتفاظ، حصة سوقية.</li><li><b>Internal business process</b>: جودة، زمن دورة.</li><li><b>Learning and growth</b>: تدريب، دوران الموظفين، أنظمة.</li></ol>
<p>العلاقة سبب ونتيجة من تحت لفوق، وبتترسم في <b>strategy map</b>. الـ <b>leading indicators</b> (زي ساعات التدريب) بتتنبأ، والـ <b>lagging</b> (زي الربح) بتأكد اللي حصل.</p>
<h3>ربحية العميل</h3>
<p>عميل إيراده كبير ممكن يكون خسران بعد تكلفة خدمته: طلبات صغيرة كتير، شحن مستعجل، مرتجعات.</p>`,
[['ROI', 'Operating income ÷ Average operating assets = Margin × Turnover'], ['Residual income', 'Operating income − (Required rate × Average operating assets)'], ['EVA', 'NOPAT − WACC × (Total assets − Current liabilities)']],
'ربح 240,000 على أصول 1,200,000، والمطلوب 14%. ROI = <b>20%</b>. RI = <b dir="ltr">240,000 − 168,000 = 72,000</b>',
'لما السؤال يقول "هل المدير هيقبل المشروع؟" قارن بالـ ROI الحالي لو مقياسه ROI، وبالمعدل المطلوب لو مقياسه RI.');

t('1C3', R => { const a = R(10, 30, 2) * 1e5, r = R(16, 26), s = a * [1.25, 1.5, 2][R(0, 2)], i = a * r / 100;
  return [`A division has sales of ${usd(s)}, operating income of ${usd(i)}, and average operating assets of ${usd(a)}. What is its return on investment?`,
    pct(r / 100), `${n(i)} ÷ ${n(a)} = ${pct(r / 100)}`,
    [[pct(i / s), 'ده profit margin.'], [pct(s / a), 'ده asset turnover مكتوب كنسبة، مش العائد.'], [pct(i / (s - i)), 'قسم على التكاليف.']]]; });
t('1C3', R => { const a = R(10, 30, 2) * 1e5, k = R(10, 14), i = a * (k + R(3, 8)) / 100;
  return [`An investment center earned operating income of ${usd(i)} on average operating assets of ${usd(a)}. The required rate of return is ${k}%. What is residual income?`,
    usd(i - a * k / 100), `${n(i)} − ${k}% × ${n(a)} = ${n(i - a * k / 100)}`,
    [[usd(a * k / 100), 'ده الحد الأدنى المطلوب للربح.'], [usd(i * (1 - k / 100)), 'طبق المعدل على الربح بدل الأصول.'], [usd(i), 'ما طرحش تكلفة رأس المال.']]]; });
q('1C3', 'A division currently earns an ROI of 24%. The company’s required return is 12%. A new project would earn 17%. If the manager is evaluated only on ROI, the manager will most likely',
  'reject the project, although it benefits the company', 'هينزل متوسطه عن 24%، رغم إن 17% أعلى من 12%.',
  'accept the project, because it exceeds the required return', 'ده سلوك المدير لو مقياسه RI.',
  'accept the project, because it raises the division’s ROI', '17% أقل من 24%، فهيخفضه.',
  'reject the project, because it harms the company', 'المشروع مفيد للشركة.');
q('1C3', 'In a balanced scorecard, employee turnover rate belongs to which perspective?',
  'Learning and growth', 'بيقيس قدرات الناس والمناخ.',
  'Internal business process', 'ده الجودة وزمن العمليات.',
  'Customer', 'ده رضا العملاء والاحتفاظ بيهم.',
  'Financial', 'ده الربح والعائد.');
q('1C3', 'Which measure is a leading indicator of future financial performance?',
  'Customer satisfaction score', 'رضا العميل بيتنبأ بالمبيعات الجاية.',
  'Return on equity', 'نتيجة محققة = lagging.',
  'Net income for the quarter', 'نتيجة محققة.',
  'Operating cash flow last year', 'بيوصف الماضي.');
t('1C3', R => { const rev = R(20, 40, 2) * 1e4, cg = rev * .7, o = R(20, 60, 5), co = R(4, 7) * 100, rt = R(5, 15), cr = 200;
  return [`A customer generated revenue of ${usd(rev)} with cost of goods sold of ${usd(cg)}. The customer placed ${o} orders at ${usd(co)} each and made ${rt} returns at $${cr} each. What is the customer’s profitability?`,
    usd(rev - cg - o * co - rt * cr), `${n(rev - cg)} − ${n(o * co)} − ${n(rt * cr)}`,
    [[usd(rev - cg), 'ده مجمل الربح من غير تكلفة الخدمة.'], [usd(rev - cg - o * co), 'نسي تكلفة المرتجعات.'], [usd(rev - cg - o * co + rt * cr), 'ضاف المرتجعات بدل ما يطرحها.']]]; });
q('1C3', 'Using net book value rather than gross book value of assets to compute ROI',
  'causes ROI to rise over time even if income is unchanged', 'المقام بيقل بالإهلاك.',
  'causes ROI to fall over time even if income is unchanged', 'العكس.',
  'encourages managers to replace old assets quickly', 'بالعكس، بيشجعهم يحتفظوا بالقديم.',
  'has no effect, because depreciation is noncash', 'الإهلاك بيغير المقام مباشرة.');

/* ───────── D. Cost management ───────── */
L('1D1', 'سلوك التكلفة والتكلفة المتغيرة والمشتركة', 'Cost measurement concepts', `
<h3>سلوك التكلفة</h3>
<ul><li><b>Variable</b>: ثابت للوحدة، ومتغير في الإجمالي.</li><li><b>Fixed</b>: ثابت في الإجمالي، وبيقل للوحدة مع زيادة الحجم.</li><li><b>Mixed</b>: بتفصله بـ <b>high-low</b> أو regression.</li><li><b>Step</b>: ثابت لمدى صغير وبعده يقفز.</li></ul>
<p>كل ده صحيح جوه الـ <b>relevant range</b> بس.</p>
<h3>Absorption مقابل Variable costing</h3>
<p>الفرق الوحيد: <b>fixed manufacturing overhead</b>. في absorption تكلفة منتج بتتخزن، وفي variable مصروف فترة.</p>
<ul><li>إنتاج أكبر من مبيعات: ربح absorption <b>أعلى</b>.</li><li>إنتاج أقل: ربح absorption <b>أقل</b>.</li><li>متساويين: نفس الربح.</li></ul>
<p>المعيار الخارجي (GAAP) لازم absorption. وخطره إن المدير ممكن يزود الإنتاج عشان يرفع الربح.</p>
<h3>Joint costs</h3>
<p>توزيعها عند الـ split-off: بالكميات، بقيمة المبيعات عند الانفصال، أو بـ <b>estimated NRV</b> (سعر نهائي − تكلفة إضافية). التوزيع <b>مالوش علاقة</b> بقرار البيع أو التصنيع الإضافي. الـ <b>by-product</b> قيمته قليلة، وغالبًا إيراده يخفض التكلفة المشتركة.</p>`,
[['High-low variable rate', '(Cost at high activity − Cost at low activity) ÷ (High activity − Low activity)'], ['Absorption − Variable income', '(Production − Sales) × FOH per unit'], ['Estimated NRV', 'Final sales value − Separable costs']],
'إنتاج 10,000 ومبيعات 8,000، وثابت الوحدة $4. ربح absorption أعلى بـ <b dir="ltr">2,000 × 4 = 8,000</b>',
'في high-low اختار أعلى وأقل <u>نشاط</u>، مش أعلى وأقل تكلفة.');

t('1D1', R => { const lo = R(20, 40, 2) * 100, hi = lo + R(10, 30, 2) * 100, v = R(4, 12), f = R(10, 40, 2) * 1e3;
  return [`Maintenance cost was ${usd(f + v * hi)} at ${n(hi)} machine hours (the highest activity) and ${usd(f + v * lo)} at ${n(lo)} machine hours (the lowest). Using the high-low method, what is the monthly fixed cost?`,
    usd(f), `المتغير = ${n(v * (hi - lo))} ÷ ${n(hi - lo)} = $${v}. الثابت = ${n(f + v * hi)} − ${v} × ${n(hi)}`,
    [[usd(v * (hi - lo)), 'ده فرق التكلفة بين النقطتين.'], [usd(v * lo), 'ده المتغير عند أقل نشاط.'], [usd(f + v * (hi - lo)), 'طرح المتغير عند نقطة غلط.']]]; });
t('1D1', R => { const p = R(10, 20) * 1e3, d = R(1, 4) * 1e3, s = p - d, foh = R(3, 9), vi = R(6, 12) * 1e4;
  return [`A company produced ${n(p)} units and sold ${n(s)}. Fixed manufacturing overhead is $${foh} per unit, and there was no beginning inventory. If income under variable costing is ${usd(vi)}, what is income under absorption costing?`,
    usd(vi + d * foh), `المخزون زاد ${n(d)} × $${foh} = ${n(d * foh)} ثابت اتخزن بدل ما يتحمل على الفترة`,
    [[usd(vi - d * foh), 'الاتجاه غلط: الإنتاج أكبر من المبيعات، فـ absorption أعلى.'], [usd(vi), 'بيتساووا بس لو المخزون ما اتغيرش.'], [usd(vi + s * foh), 'استخدم الوحدات المباعة بدل زيادة المخزون.']]]; });
t('1D1', R => { const j = R(8, 16, 2) * 1e4, sa = R(12, 20) * 1e4, ca = R(1, 3) * 1e4, sb = R(6, 10) * 1e4, cb = R(1, 2) * 1e4, na = sa - ca, nb = sb - cb;
  return [`Joint costs of ${usd(j)} produce products X and Y. After further processing costing ${usd(ca)}, X can be sold for ${usd(sa)}. After further processing costing ${usd(cb)}, Y can be sold for ${usd(sb)}. Using the estimated net realizable value method, how much joint cost is allocated to X?`,
    usd(j * na / (na + nb)), `NRV لـ X = ${n(na)} وY = ${n(nb)}. ${n(j)} × ${n(na)} ÷ ${n(na + nb)}`,
    [[usd(j * sa / (sa + sb)), 'استخدم المبيعات النهائية من غير طرح التكاليف المنفصلة.'], [usd(j / 2), 'قسّم بالتساوي.'], [usd(j * nb / (na + nb)), 'ده نصيب Y.']]]; });
q('1D1', 'Within the relevant range, what happens when production volume increases?',
  'Fixed cost per unit decreases and variable cost per unit is unchanged', 'الثابت بيتوزع على وحدات أكتر.',
  'Fixed cost per unit is unchanged and variable cost per unit decreases', 'عكس التعريفين.',
  'Total fixed cost increases and variable cost per unit is unchanged', 'إجمالي الثابت ما بيتغيرش جوه المدى.',
  'Total variable cost is unchanged and fixed cost per unit decreases', 'إجمالي المتغير بيزيد مع الحجم.');
q('1D1', 'Which cost is treated as a product cost under absorption costing but as a period cost under variable costing?',
  'Fixed manufacturing overhead', 'ده الفرق الوحيد بين النظامين.',
  'Variable manufacturing overhead', 'تكلفة منتج في الاتنين.',
  'Fixed selling and administrative expense', 'مصروف فترة في الاتنين.',
  'Direct labor', 'تكلفة منتج في الاتنين.');

L('1D2', 'أنظمة التكاليف: أوامر ومراحل وABC', 'Costing systems', `
<h3>اختار النظام</h3>
<ul><li><b>Job order</b>: منتجات مميزة حسب الطلب (مقاولات، طباعة).</li><li><b>Process</b>: وحدات متجانسة بالجملة (بترول، دهانات).</li><li><b>ABC</b>: أعباء كبيرة ومنتجات متنوعة.</li><li><b>Life-cycle costing</b>: من البحث والتطوير لحد خدمة ما بعد البيع.</li></ul>
<h3>Equivalent units</h3>
<ul><li><b>Weighted average</b> = المكتمل المحول + (آخر المدة × نسبة الإنجاز). بيخلط شغل الفترة السابقة.</li><li><b>FIFO</b> = WA − (أول المدة × النسبة المنجزة <u>قبل كده</u>). شغل الفترة الحالية بس.</li></ul>
<p>مادة بتتضاف في أول العملية: آخر المدة عندها 100% مواد. و<b>conversion costs</b> (عمالة + أعباء) حسب نسبة الإنجاز.</p>
<h3>التلف</h3>
<p><b>Normal spoilage</b> جزء من تكلفة الوحدات السليمة. و<b>Abnormal</b> خسارة فترة فورًا.</p>
<h3>ABC</h3>
<ol><li>حدد الأنشطة وتكلفة كل cost pool.</li><li>اختار cost driver سببي.</li><li>احسب المعدل.</li><li>حمّل حسب الاستهلاك.</li></ol>
<p>المستويات: unit وbatch وproduct-sustaining وfacility. النظام التقليدي عادة <b>بيظلم المنتج كبير الحجم</b> (overcost) وبيدلل المنتج قليل الحجم المعقد (undercost).</p>`,
[['EU (weighted average)', 'Units completed + Ending WIP × % complete'], ['EU (FIFO)', 'EU (WA) − Beginning WIP × % complete at start'], ['Activity rate', 'Cost pool ÷ Total driver quantity']],
'أول المدة 2,000 (40%)، اكتمل 20,000، آخر المدة 3,000 (60%). WA = <b dir="ltr">20,000 + 1,800 = 21,800</b>. FIFO = <b dir="ltr">21,800 − 800 = 21,000</b>',
'نسبة إنجاز أول المدة ما تدخلش أبدًا في weighted average.');

t('1D2', R => { const c = R(20, 50, 5) * 1e3, e = R(2, 8) * 1e3, k = [.4, .6, .7, .3][R(0, 3)], b = R(2, 5) * 1e3;
  return [`A process had beginning work-in-process of ${n(b)} units (50% complete as to conversion). During the month ${n(c)} units were completed and transferred out, and ending work-in-process was ${n(e)} units, ${pct(k, 0)} complete as to conversion. What are equivalent units for conversion costs using the weighted-average method?`,
    n(c + e * k), `${n(c)} + ${n(e)} × ${pct(k, 0)} = ${n(c + e * k)}`,
    [[n(c + e * k - b * .5), 'ده FIFO: طرح شغل الفترة السابقة.'], [n(c + e), 'اعتبر آخر المدة مكتمل.'], [n(c), 'تجاهل آخر المدة.']]]; });
t('1D2', R => { const c = R(20, 50, 5) * 1e3, e = R(2, 8) * 1e3, b = R(2, 6) * 1e3, k = [.3, .4, .7][R(0, 2)], j = .6, wa = c + e * j;
  return [`Beginning work-in-process was ${n(b)} units, ${pct(k, 0)} complete. The department completed ${n(c)} units, and ending work-in-process was ${n(e)} units, 60% complete. What are equivalent units of conversion under FIFO?`,
    n(wa - b * k), `WA = ${n(wa)}، ناقص شغل الفترة السابقة ${n(b)} × ${pct(k, 0)}`,
    [[n(wa), 'ده weighted average.'], [n(wa - b), 'طرح أول المدة كله بدل الجزء المنجز.'], [n(wa - b * (1 - k)), 'طرح النسبة المتبقية بدل المنجزة قبل كده.']]]; });
t('1D2', R => { const p1 = R(6, 12) * 1e4, d1 = R(2, 5) * 100, p2 = R(3, 8) * 1e4, d2 = R(4, 10) * 1e3, a1 = R(20, 60, 5), a2 = R(5, 12) * 100, x = p1 / d1 * a1 + p2 / d2 * a2;
  return [`A company uses activity-based costing. Setup costs are ${usd(p1)} for ${n(d1)} setups, and machining costs are ${usd(p2)} for ${n(d2)} machine hours. Product K uses ${a1} setups and ${n(a2)} machine hours. How much overhead is assigned to Product K?`,
    usd(x), `${n(p1)}÷${n(d1)}×${a1} + ${n(p2)}÷${n(d2)}×${n(a2)} = ${n(x)}`,
    [[usd((p1 + p2) / d2 * a2), 'معدل واحد على ساعات الماكينات = النظام التقليدي.'], [usd(p1 / d1 * a1), 'نسي تكلفة التشغيل على الماكينات.'], [usd(p2 / d2 * a2), 'نسي تكلفة الإعداد.']]]; });
q('1D2', 'Compared with activity-based costing, a traditional system that allocates overhead on direct labor hours tends to',
  'overcost high-volume simple products and undercost low-volume complex products', 'المنتج كبير الحجم بياخد نصيب ساعات كبير رغم إنه مش سبب التعقيد.',
  'undercost high-volume simple products and overcost low-volume complex products', 'العكس.',
  'allocate more total overhead to production as a whole', 'الإجمالي واحد، والتوزيع هو اللي بيختلف.',
  'treat batch-level costs as product-sustaining costs', 'التقليدي ما بيفرقش بين المستويات أصلًا.');
q('1D2', 'How is the cost of abnormal spoilage treated in a process costing system?',
  'As a loss of the period', 'مش متوقع ولا جزء طبيعي من الإنتاج.',
  'As part of the cost of good units completed', 'دي معاملة normal spoilage.',
  'As an addition to ending work-in-process only', 'مش بيتخزن.',
  'As a reduction of sales revenue', 'مالوش علاقة بالإيراد.');

L('1D3', 'الأعباء وسلاسل الإمداد والجودة', 'Overhead, supply chain and process improvement', `
<h3>تحميل الأعباء</h3>
<p>المعدل المسبق = أعباء <b>مقدرة</b> ÷ أساس <b>مقدر</b>. المحمّل = المعدل × الأساس <b>الفعلي</b>. لو الفعلي أكبر من المحمّل: <b>underapplied</b> ويزود COGS.</p>
<h3>توزيع أقسام الخدمات</h3>
<ul><li><b>Direct</b>: لأقسام الإنتاج بس، وبيتجاهل الخدمات المتبادلة.</li><li><b>Step-down</b>: اعتراف جزئي باتجاه واحد.</li><li><b>Reciprocal</b>: اعتراف كامل بالمعادلات، وهو الأدق.</li></ul>
<h3>سلسلة الإمداد</h3>
<ul><li><b>Lean / JIT</b>: نظام <b>pull</b>، مخزون شبه صفر، موردين أقل بعلاقات أقوى. الخطر: أي توقف في الإمداد يوقف الإنتاج.</li><li><b>MRP</b>: نظام <b>push</b> مبني على جدول الإنتاج.</li><li><b>Theory of constraints</b>: حدد الاختناق ← استغله ← أخضع الباقي له ← وسّعه ← كرر. <b>Throughput margin</b> = المبيعات − المواد المباشرة.</li></ul>
<h3>تكاليف الجودة</h3>
<ul><li><b>Prevention</b>: تدريب، تصميم، تقييم موردين.</li><li><b>Appraisal</b>: فحص واختبار.</li><li><b>Internal failure</b>: قبل ما يوصل للعميل (rework, scrap).</li><li><b>External failure</b>: بعد ما يوصل (ضمان، مرتجعات، سمعة).</li></ul>
<p>دولار في prevention بيوفر أكتر منه في failure. وكمان <b>Kaizen</b> تحسين صغير مستمر، و<b>value chain</b> بتحدد الأنشطة اللي بتضيف قيمة للعميل.</p>`,
[['Predetermined OH rate', 'Estimated overhead ÷ Estimated allocation base'], ['Applied overhead', 'Rate × Actual base'], ['Throughput margin', 'Sales − Direct materials']],
'مقدر 600,000 على 30,000 ساعة = $20. الفعلي 31,000 ساعة و635,000 أعباء. المحمّل 620,000، يبقى <b>underapplied 15,000</b>.',
'المعدل من أرقام مقدرة بالكامل. ماتقسمش فعلي على فعلي.');

t('1D3', R => { const h = R(20, 40, 2) * 1e3, r = R(8, 20), ah = h - R(1, 3) * 1e3, ap = ah * r, ac = ap + (R(0, 1) ? 1 : -1) * R(4, 15) * 1e3;
  const w = (x, o) => usd(Math.abs(x)) + (o ? ' overapplied' : ' underapplied');
  return [`Overhead was estimated at ${usd(h * r)} on ${n(h)} machine hours. Actual overhead was ${usd(ac)} and actual machine hours were ${n(ah)}. Overhead for the year was`,
    w(ap - ac, ap > ac), `المعدل $${r}. المحمّل = ${n(ap)} مقابل فعلي ${n(ac)}`,
    [[w(ap - ac, ap < ac), 'الاتجاه غلط: فعلي أكبر من المحمّل = underapplied.'], [w(h * r - ac, h * r > ac), 'قارن الفعلي بالمقدر بدل المحمّل.'], [w(h * r - ap, false), 'ده فرق المقدر والمحمّل بس.']]]; });
q('1D3', 'Which is an internal failure cost?',
  'Rework of defective units found before shipment', 'اتكشف قبل العميل.',
  'Warranty repairs', 'بعد ما وصل للعميل = external failure.',
  'Inspection of incoming materials', 'فحص = appraisal.',
  'Quality training for employees', 'منع = prevention.');
q('1D3', 'According to the theory of constraints, the first step in improving throughput is to',
  'identify the bottleneck operation', 'من غير ما تحدد القيد، أي تحسين تاني بلا أثر.',
  'increase output at every workstation', 'بيكوّم مخزون قدام الاختناق.',
  'buy additional capacity for the bottleneck', 'خطوة متأخرة، بعد الاستغلال الكامل.',
  'reduce direct labor cost', 'مش بيزود الإنتاجية الكلية.');
q('1D3', 'Which condition is most important to the success of a just-in-time production system?',
  'Reliable suppliers that deliver high-quality materials on time', 'مفيش مخزون أمان يغطي أي تأخير أو عيب.',
  'Large safety stocks of critical components', 'ده عكس فكرة JIT.',
  'Long production runs that minimize setups', 'JIT محتاج setups سريعة ودفعات صغيرة.',
  'Many competing suppliers for every item', 'JIT بيفضل عدد قليل بعلاقات قوية.');
q('1D3', 'Which method of allocating service department costs fully recognizes services provided among service departments?',
  'Reciprocal method', 'بيحل معادلات آنية لكل الخدمات المتبادلة.',
  'Direct method', 'بيتجاهلها تمامًا.',
  'Step-down method', 'بيعترف باتجاه واحد بس.',
  'Physical units method', 'دي طريقة توزيع تكاليف مشتركة.');

/* ───────── E. Internal controls ───────── */
L('1E1', 'الحوكمة وCOSO وSOX', 'Governance, risk and compliance', `
<h3>COSO: خمس مكونات</h3>
<ol><li><b>Control environment</b>: الأساس. النزاهة، tone at the top، دور المجلس.</li><li><b>Risk assessment</b></li><li><b>Control activities</b>: اعتمادات، مطابقات، فصل مهام.</li><li><b>Information and communication</b></li><li><b>Monitoring</b>: تقييم مستمر أو منفصل.</li></ol>
<p>الأهداف التلاتة: operations وreporting وcompliance. الرقابة بتدي <b>reasonable assurance</b> مش مطلقة، وحدودها الطبيعية: خطأ بشري، تواطؤ، وتجاوز الإدارة.</p>
<h3>فصل المهام</h3>
<p>ما يجتمعش عند شخص واحد: <b>Authorization, Recording, Custody</b>، وReconciliation كمان.</p>
<h3>أنواع الرقابة</h3>
<p><b>Preventive</b> تمنع قبل ما يحصل، <b>Detective</b> تكتشف بعد (تسوية البنك)، <b>Corrective</b> تصلح.</p>
<h3>القوانين</h3>
<ul><li><b>SOX 302</b>: الـ CEO والـ CFO بيشهدوا شخصيًا على التقارير.</li><li><b>SOX 404</b>: تقرير الإدارة عن ICFR، وشهادة المراجع للشركات الأكبر.</li><li><b>SOX 301</b>: لجنة المراجعة مستقلة ومسؤولة عن تعيين المراجع والإشراف عليه.</li><li><b>PCAOB</b>: بيشرف على مراجعي الشركات العامة، والمنهج top-down risk-based.</li><li><b>FCPA</b>: يمنع رشوة مسؤولين أجانب، وبيلزم الشركات المسجلة بدفاتر ورقابة كافية.</li></ul>
<h3>خطر المراجعة</h3>
<p dir="ltr">Audit risk = Inherent risk × Control risk × Detection risk</p>
<p>لو الرقابة ضعيفة، المراجع لازم يقلل detection risk بفحص أكتر.</p>`,
[['Audit risk', 'Inherent risk × Control risk × Detection risk'], ['Segregation of duties', 'Authorization / Recording / Custody / Reconciliation']],
'أمين خزنة بيستلم الشيكات وبيسجل المقبوضات في حسابات العملاء. ده جمع custody مع recording، ويسمح بـ lapping. الحل: موظف تاني يسجل من قائمة مقبوضات مستقلة.',
'الإدارة مسؤولة عن نظام الرقابة، مش المراجع. المراجع بيقيّم بس.');

q('1E1', 'Which COSO component is considered the foundation for all other components of internal control?',
  'Control environment', 'بيحدد ثقافة المنظمة والنزاهة.',
  'Control activities', 'سياسات وإجراءات مبنية فوق البيئة.',
  'Monitoring activities', 'بتقيم المكونات التانية.',
  'Risk assessment', 'بيحدد المخاطر، بس مش الأساس.');
q('1E1', 'Which combination of duties assigned to one employee creates the greatest control weakness?',
  'Receiving customer checks and recording receipts in customer accounts', 'Custody + Recording = فرصة لإخفاء سرقة بـ lapping.',
  'Approving purchase orders and approving vendor selection', 'الاتنين authorization.',
  'Recording sales and recording purchases', 'الاتنين recording.',
  'Preparing the bank reconciliation and reviewing budget variances', 'الاتنين وظايف رقابية.');
q('1E1', 'Under Section 302 of the Sarbanes-Oxley Act, who must certify the accuracy of periodic financial reports?',
  'The chief executive officer and the chief financial officer', 'شهادة شخصية من الاتنين.',
  'The external auditor and the audit committee chair', 'المراجع بيبدي رأي، مش بيشهد بموجب 302.',
  'The internal audit director and the controller', 'مش مطلوبين بموجب 302.',
  'The full board of directors', 'المجلس بيشرف، والشهادة على المدير التنفيذي والمالي.');
q('1E1', 'A bank reconciliation prepared by an employee independent of cash handling is best described as a',
  'detective control', 'بتكتشف الخطأ بعد حدوثه.',
  'preventive control', 'ما بتمنعش العملية الأصلية.',
  'compensating control', 'ممكن في سياق معين، بس وصفها الأساسي detective.',
  'general IT control', 'مش رقابة على بيئة الأنظمة.');
q('1E1', 'Internal control provides only reasonable assurance because',
  'collusion and management override can defeat controls', 'حدود متأصلة في أي نظام.',
  'external auditors test only a sample of transactions', 'ده حد للمراجعة، مش للرقابة.',
  'controls are designed only for financial reporting', 'أهداف COSO كمان تشغيلية والتزام.',
  'boards of directors are not independent', 'الاستقلال متطلب، ومش السبب.');
q('1E1', 'Which body must be directly responsible for appointing and overseeing the external auditor of a U.S. public company?',
  'The audit committee', 'SOX 301.',
  'The chief financial officer', 'تضارب مصالح: المراجع بيفحص شغله.',
  'The PCAOB', 'بيشرف على شركات المراجعة، ما بيعينهاش.',
  'The internal audit department', 'بينسق مع المراجع بس.');
q('1E1', 'If an auditor assesses control risk as high, the auditor should',
  'decrease detection risk by performing more substantive testing', 'عشان يحافظ على audit risk المقبول.',
  'increase detection risk by reducing substantive testing', 'هيزود الخطر الكلي.',
  'decrease inherent risk by redesigning the client’s controls', 'المراجع ما يقدرش يغير inherent risk.',
  'issue an adverse opinion on the financial statements', 'ضعف الرقابة لوحده مش معناه تحريف في القوائم.');
q('1E1', 'The Foreign Corrupt Practices Act requires SEC registrants to',
  'maintain accurate books and adequate internal accounting controls', 'الشق المحاسبي من القانون.',
  'rotate external audit firms every five years', 'SOX بيطلب تدوير الشريك مش الشركة.',
  'disclose all payments made to foreign suppliers', 'المدفوعات التجارية العادية مش مقصودة.',
  'obtain SEC approval for each foreign contract', 'مفيش متطلب زي ده.');

L('1E2', 'رقابة الأنظمة وأمن المعلومات', 'System controls and security', `
<h3>General مقابل Application</h3>
<ul><li><b>General controls</b>: على البيئة كلها. الوصول، تطوير وتغيير البرامج، تشغيل مركز البيانات، النسخ الاحتياطي.</li><li><b>Application controls</b>: على برنامج أو معاملة، في <b>input, processing, output</b>.</li></ul>
<p>لو الـ general ضعيفة، ما ينفعش تعتمد على الـ application.</p>
<h3>رقابة الإدخال</h3>
<ul><li><b>Check digit</b>: يكتشف رقم حساب مكتوب غلط.</li><li><b>Limit / range check</b>: ساعات عمل أكبر من 80 تترفض.</li><li><b>Validity check</b>: الكود موجود في الملف؟</li><li><b>Completeness check</b>: كل الخانات اتملت؟</li><li><b>Batch / control total</b>: مجموع له معنى (إجمالي الفواتير). <b>Hash total</b>: مجموع بلا معنى مالي (أرقام الموظفين).</li></ul>
<h3>الأمان</h3>
<p>Firewall يصفي حركة الشبكة، Encryption يحمي البيانات أثناء النقل والتخزين، MFA يتأكد من الهوية، وaccess بمبدأ <b>least privilege</b>. و<b>Phishing</b> بيستهدف البشر، فعلاجه الأول التدريب.</p>
<p>فصل مهام IT: <b>المبرمجين ما يوصلوش لبيئة الإنتاج</b>.</p>
<h3>استمرارية العمل</h3>
<ul><li><b>Hot site</b>: جاهز فورًا وغالي. <b>Warm</b>: أجهزة من غير بيانات محدثة. <b>Cold</b>: مكان وكهرباء بس.</li><li><b>RPO</b>: أقصى بيانات تتحمل تخسرها (بيحدد تكرار النسخ). <b>RTO</b>: أقصى وقت توقف.</li></ul>`,
[['RPO', 'Maximum tolerable data loss → backup frequency'], ['RTO', 'Maximum tolerable downtime → recovery site choice']],
'شركة بتاخد نسخة كل ليلة، والنظام وقع 3 العصر. هتخسر معاملات اليوم كله. لو الـ RPO ساعة واحدة، النسخ الليلي مش كفاية.',
'Hash total وcontrol total: الاتنين مجاميع، والفرق إن الـ hash مالوش معنى مالي.');

q('1E2', 'Which is an application control?',
  'A limit check on hours entered for payroll', 'بتخص إدخال برنامج معين.',
  'Restricting physical access to the data center', 'General control.',
  'Approval of program changes before release', 'General control.',
  'Daily backup of all servers', 'General control.');
q('1E2', 'Adding employee identification numbers in a payroll batch to detect lost records is an example of a',
  'hash total', 'مجموع مالوش معنى مالي، بيستخدم للتأكد من الاكتمال.',
  'check digit', 'رقم زيادة جوه الكود نفسه.',
  'record count', 'بيعد السجلات، مش بيجمع قيم.',
  'limit check', 'بيقارن قيمة بحد أقصى.');
q('1E2', 'A check digit is most effective at detecting',
  'a transposed digit in a customer account number', 'الخوارزمية بتطلع رقم مختلف فيترفض.',
  'an invoice amount above the authorized limit', 'ده limit check.',
  'a missing sales invoice in a sequence', 'ده sequence check.',
  'a sale to a customer who exceeded a credit limit', 'ده اختبار ائتمان.');
q('1E2', 'Which duties should be separated within an information technology department?',
  'Application programming and computer operations', 'المبرمج اللي يشغل الإنتاج يقدر يغير البرنامج ويخفي الأثر.',
  'Systems analysis and user requirements gathering', 'مكملين لبعض.',
  'Help desk support and user training', 'مفيش تعارض رقابي.',
  'Network monitoring and firewall maintenance', 'عادة نفس فريق الأمن.');
q('1E2', 'A company cannot tolerate more than 30 minutes of lost transactions after a system failure. This requirement is its',
  'recovery point objective', 'أقصى فقد بيانات مقبول.',
  'recovery time objective', 'ده زمن التوقف، مش فقد البيانات.',
  'risk appetite', 'مفهوم عام على مستوى المنظمة.',
  'service-level rebate', 'شرط تعاقدي مع المورد.');
q('1E2', 'Which alternative processing facility allows the fastest resumption of operations after a disaster?',
  'Hot site', 'مجهز ببيانات وأجهزة شغالة.',
  'Cold site', 'مكان وكهرباء بس، والأبطأ.',
  'Warm site', 'أسرع من البارد وأبطأ من الساخن.',
  'Off-site tape storage', 'تخزين مش موقع تشغيل.');
q('1E2', 'The best primary defense against phishing attacks is',
  'employee security awareness training', 'الهجوم بيستهدف قرار الموظف.',
  'encryption of stored data', 'الموظف نفسه هيسلم بيانات الدخول.',
  'an uninterruptible power supply', 'بيحمي من انقطاع الكهرباء.',
  'sequentially numbered documents', 'رقابة على المستندات الورقية.');

/* ───────── F. Technology and analytics ───────── */
L('1F1', 'أنظمة المعلومات وحوكمة البيانات', 'Information systems, data governance and finance technology', `
<h3>الأنظمة</h3>
<ul><li><b>AIS</b>: دورات الإيراد والمصروف والإنتاج والرواتب والتقارير.</li><li><b>ERP</b>: قاعدة بيانات واحدة لكل الأقسام. ميزته: بيانات موحدة بلا تكرار. عيبه: تكلفة وتعقيد وتغيير في العمليات.</li><li><b>Data warehouse</b>: بيانات تاريخية من مصادر كتير للتحليل. <b>Data mart</b>: جزء منها لقسم واحد.</li><li><b>EPM</b>: يربط الاستراتيجية بالموازنات والأداء.</li></ul>
<h3>حوكمة البيانات</h3>
<p>سياسات تضمن التوفر والجودة والأمان والاستخدام الصحيح. الأطر: <b>COBIT</b> لحوكمة تقنية المعلومات، و<b>COSO</b> للرقابة الداخلية.</p>
<p>دورة حياة البيانات: <span dir="ltr">Capture → Maintenance → Synthesis → Usage → Analytics → Publication → Archival → Purging</span>. ولازم record retention policy واضحة.</p>
<h3>SDLC</h3>
<p dir="ltr">Analysis → Design → Development → Testing → Implementation → Maintenance</p>
<p>كل ما الخطأ يتكشف بدري، تكلفته أقل.</p>
<h3>التقنيات</h3>
<ul><li><b>RPA</b>: يؤتمت مهام <b>متكررة وقواعدها واضحة</b>. مش مناسب للحكم المهني.</li><li><b>AI / ML</b>: يتعلم أنماط من البيانات.</li><li><b>Cloud</b>: SaaS (برنامج جاهز)، PaaS (منصة تطوير)، IaaS (خوادم وتخزين).</li><li><b>Blockchain</b>: سجل موزع، القيود المعتمدة فيه صعب جدًا تتغير. <b>Smart contracts</b> بتتنفذ تلقائيًا.</li></ul>`,
[['Data life cycle', 'Capture → Maintenance → Synthesis → Usage → Analytics → Publication → Archival → Purging'], ['Cloud layers', 'SaaS (application) / PaaS (platform) / IaaS (infrastructure)']],
'مطابقة 5,000 فاتورة شهريًا مع أوامر الشراء بقواعد ثابتة: RPA ممتاز. تقدير مخصص قضية قانونية: لأ، محتاج حكم.',
'RPA بيتبع قواعد وما بيتعلمش. اللي بيتعلم من البيانات هو machine learning.');

q('1F1', 'The primary advantage of an enterprise resource planning system is that it',
  'integrates data from all functions in a common database', 'مصدر واحد للحقيقة.',
  'requires no change to existing business processes', 'غالبًا بيحتاج إعادة هندسة.',
  'is inexpensive and quick to implement', 'مكلف وبياخد وقت.',
  'eliminates the need for access controls', 'المركزية بتزود أهمية الرقابة.');
q('1F1', 'Which task is the best candidate for robotic process automation?',
  'Matching invoices to purchase orders and receiving reports', 'متكررة وبقواعد واضحة.',
  'Estimating the outcome of pending litigation', 'محتاجة حكم مهني.',
  'Negotiating contract terms with a new supplier', 'تفاعل بشري.',
  'Deciding whether to enter a foreign market', 'قرار استراتيجي غير متكرر.');
q('1F1', 'A company subscribes to accounting software that the vendor hosts, maintains, and updates. This is an example of',
  'software as a service', 'التطبيق نفسه مقدم كخدمة.',
  'infrastructure as a service', 'خوادم وتخزين بس.',
  'platform as a service', 'بيئة لتطوير تطبيقاتك.',
  'an on-premises system', 'ده تشغيل داخلي على أجهزة الشركة.');
q('1F1', 'Which characteristic of blockchain is most valuable for creating a reliable audit trail?',
  'Validated records are extremely difficult to alter', 'الـ immutability بيخلي الأثر موثوق.',
  'Transactions are stored by a single trusted authority', 'السجل موزع، مش مركزي.',
  'All data must be entered manually by auditors', 'مفيش علاقة.',
  'Records are deleted automatically each year', 'السجلات دايمة.');
q('1F1', 'A data mart differs from a data warehouse in that a data mart',
  'serves a specific department or subject area', 'جزء متخصص أصغر.',
  'stores data from the entire organization', 'ده الـ warehouse.',
  'processes daily operational transactions', 'ده operational database.',
  'contains only unstructured data', 'ده أقرب لـ data lake.');
q('1F1', 'Which framework is designed specifically for the governance and management of enterprise information and technology?',
  'COBIT', 'من ISACA ومخصص لـ IT governance.',
  'COSO Internal Control – Integrated Framework', 'رقابة داخلية بشكل عام.',
  'International Integrated Reporting Framework', 'خاص بالتقارير.',
  'IFRS Accounting Standards', 'معايير محاسبية.');
q('1F1', 'In which phase of the systems development life cycle is the correction of an error generally least costly?',
  'Requirements analysis', 'قبل ما يتبني أي حاجة.',
  'Testing', 'الكود اتكتب خلاص.',
  'Implementation', 'المستخدمين اتأثروا.',
  'Maintenance', 'الأغلى: النظام شغال.');

L('1F2', 'تحليل البيانات والعرض المرئي', 'Data analytics and visualization', `
<h3>أربع أنواع تحليل</h3>
<ul><li><b>Descriptive</b>: إيه اللي حصل؟</li><li><b>Diagnostic</b>: ليه حصل؟</li><li><b>Predictive</b>: إيه اللي هيحصل؟</li><li><b>Prescriptive</b>: نعمل إيه؟</li></ul>
<h3>Big data</h3>
<p>Volume وVelocity وVariety وVeracity وValue. البيانات structured (جداول) أو semi-structured (XML, JSON) أو unstructured (صور وإيميلات).</p>
<h3>الأساليب</h3>
<ul><li><b>Classification</b>: فئات <b>معروفة مسبقًا</b> (supervised). <b>Clustering</b>: يكتشف مجموعات <b>مش معروفة</b> (unsupervised).</li><li><b>Regression</b>: يتنبأ برقم. <b>Logistic</b>: نتيجة نعم/لأ.</li><li><b>Time series</b>: trend, seasonal, cyclical, irregular.</li><li><b>Sensitivity analysis</b>: متغير واحد يتغير. <b>Monte Carlo</b>: آلاف المحاولات العشوائية لعدة متغيرات، والناتج توزيع احتمالي. <b>Goal seek</b>: يرجع من النتيجة للمدخل.</li></ul>
<h3>جودة النموذج</h3>
<p><b>Overfitting</b>: حافظ بيانات التدريب بضوضائها وبيفشل على الجديد. <b>Underfitting</b>: أبسط من اللازم. و<b>standard error of estimate</b> بيقيس بُعد النقاط عن الخط.</p>
<h3>اختار الرسم</h3>
<ul><li>اتجاه زمني: <b>line</b>.</li><li>مقارنة فئات: <b>bar</b>.</li><li>علاقة بين متغيرين: <b>scatter</b>.</li><li>توزيع تكراري: <b>histogram</b>. وتوزيع مع القيم الشاذة: <b>boxplot</b>.</li></ul>
<p>محور ما بيبدأش من صفر في bar chart بيضخم الفروق.</p>`,
[['Analytics ladder', 'Descriptive → Diagnostic → Predictive → Prescriptive'], ['Correlation', 'r ranges from −1 to +1;  R² = r² (simple regression)']],
'المبيعات نزلت 8% (descriptive)، بسبب خروج عميل كبير (diagnostic)، ومتوقع تنزل 5% كمان (predictive)، والأفضل تحويل ميزانية التسويق لعملاء متوسطين (prescriptive).',
'لو الفئات معروفة قبل ما تبدأ يبقى classification، ولو الخوارزمية هي اللي طلعتها يبقى clustering.');

q('1F2', 'An analysis that recommends the product mix that will maximize profit given resource limits is an example of',
  'prescriptive analytics', 'بيوصي بقرار.',
  'predictive analytics', 'بيتوقع بس.',
  'descriptive analytics', 'بيلخص الماضي.',
  'diagnostic analytics', 'بيشرح السبب.');
q('1F2', 'A company wants to group customers by purchasing behavior without defining the groups in advance. Which technique is most appropriate?',
  'Clustering', 'Unsupervised: المجموعات بتطلع من البيانات.',
  'Classification', 'محتاج فئات معروفة مسبقًا.',
  'Linear regression', 'بيتنبأ برقم.',
  'Time series analysis', 'بيحلل قيم عبر الزمن.');
q('1F2', 'A predictive model performs extremely well on training data but poorly on new data. The model is most likely',
  'overfitted', 'حفظ الضوضاء بدل النمط.',
  'underfitted', 'كان هيبقى ضعيف على التدريب كمان.',
  'unbiased', 'مش ده وصف المشكلة.',
  'homoscedastic', 'خاصية لتباين الأخطاء.');
q('1F2', 'Which chart is best for examining the relationship between advertising expense and sales revenue across 50 stores?',
  'Scatter plot', 'نقطة لكل فرع بمتغيرين.',
  'Pie chart', 'أجزاء من كل.',
  'Line chart', 'اتجاه عبر الزمن.',
  'Histogram', 'توزيع متغير واحد.');
q('1F2', 'A technique that runs thousands of trials using random values from probability distributions of several inputs is',
  'Monte Carlo simulation', 'الناتج توزيع كامل للنتايج.',
  'sensitivity analysis', 'متغير واحد في المرة.',
  'goal seek analysis', 'يحل مدخل واحد لنتيجة مستهدفة.',
  'exponential smoothing', 'أسلوب تنبؤ سلاسل زمنية.');
q('1F2', 'Uncertainty about the accuracy and trustworthiness of data refers to which characteristic of big data?',
  'Veracity', 'صدق وجودة البيانات.',
  'Velocity', 'السرعة.',
  'Variety', 'تنوع الأشكال.',
  'Volume', 'الحجم.');
q('1F2', 'Ice cream sales that rise every summer and fall every winter are an example of which time series component?',
  'Seasonal', 'نمط متكرر جوه السنة.',
  'Cyclical', 'دورات أطول من سنة مرتبطة بالاقتصاد.',
  'Trend', 'اتجاه طويل الأجل.',
  'Irregular', 'عشوائي غير متوقع.');
q('1F2', 'A bar chart of quarterly profit begins its vertical axis at $900,000 instead of zero. The main concern is that the chart',
  'exaggerates the differences between quarters', 'طول العمود ما بقاش متناسب مع القيمة.',
  'understates the differences between quarters', 'العكس.',
  'cannot display data for more than four quarters', 'مفيش علاقة.',
  'should have been a pie chart', 'الأرباح الربعية مش أجزاء للمقارنة كده.');

/* ───────── Case-based questions, Part 1 ───────── */
CASES.push({ id: 'p1-master', p: 1, title: 'Harbor Outdoor: budget and cash', html: `
<p>Harbor Outdoor makes a single camping stove. The controller is preparing the budget for the second quarter. The company sells every stove for $50 and all sales are on credit.</p>
<table><tr><th>Month</th><th>April</th><th>May</th><th>June</th></tr><tr><td>Budgeted sales (units)</td><td>8,000</td><td>10,000</td><td>12,000</td></tr></table>
<p>Company policy is to hold finished goods equal to 20% of the next month’s sales. This policy was met on March 31. Each stove uses 3 pounds of steel at $4 per pound, and steel on hand at the end of each month must equal 10% of the next month’s production needs. Production planned for June is 12,200 units.</p>
<p>Collections are 70% in the month of sale and 28% in the next month, and 2% is never collected. The sales manager has privately told the controller that May demand will probably be 11,000 units, but asked that the budget stay at 10,000 so the team “has some room.”</p>`, qs: [
  { k: 'num', s: 'How many units should be produced in May?', a: 10000 + .2 * 12000 - .2 * 10000, w: '10,000 + 2,400 − 2,000 = 10,400' },
  { k: 'num', s: 'How many pounds of steel should be purchased in May?', a: 10400 * 3 + .1 * 12200 * 3 - .1 * 10400 * 3, w: 'احتياج مايو 31,200 + مستهدف 10% من يونيو 3,660 − أول المدة 3,120 = 31,740' },
  { k: 'num', s: 'What are budgeted cash collections in May, in dollars?', a: .7 * 500000 + .28 * 400000, w: '70% × 500,000 + 28% × 400,000 = 462,000' },
  { k: 'one', s: 'The sales manager’s request is best described as', o: ['Budgetary slack', 'Zero-based budgeting', 'A flexible budget', 'Goal congruence'], a: 0, w: 'خفض الهدف عن قصد = slack.' },
  { k: 'multi', s: 'Which items belong in the cash budget? Select all that apply.', o: ['Payments to steel suppliers', 'Depreciation on the assembly line', 'Repayment of loan principal', 'Credit loss expense'], a: [0, 2], w: 'الإهلاك ومصروف الديون المعدومة غير نقديين.' },
  { k: 'num', s: 'If actual May sales are 11,000 units, by how many units is the budgeted sales volume exceeded?', a: 1000, w: '11,000 − 10,000 = 1,000' }] });
CASES.push({ id: 'p1-variance', p: 1, title: 'Delta Cabinets: variance review', html: `
<p>Delta Cabinets uses a standard cost system. The standard cost card for one cabinet includes 10 board feet of wood at $6 per board foot and 2 direct labor hours at $25 per hour. Fixed overhead is budgeted at $90,000 per month and applied on the basis of 6,000 denominator labor hours.</p>
<p>In March the company planned to make 3,000 cabinets and actually made 2,800. Actual results were:</p>
<table><tr><th>Item</th><th>Actual</th></tr><tr><td>Wood purchased and used</td><td>30,000 board feet, $165,000</td></tr><tr><td>Direct labor</td><td>5,900 hours, $150,450</td></tr><tr><td>Fixed overhead</td><td>$93,000</td></tr></table>
<p>In February the purchasing manager changed to a cheaper wood supplier and received a bonus for the saving. The production supervisor reported more cracked boards and extra sanding time in March, and she has been asked to explain the labor results.</p>`, qs: [
  { k: 'num', s: 'What is the material price variance? Enter the amount without sign.', a: 15000, w: '30,000 × 6 = 180,000 مقابل 165,000 = 15,000 favorable' },
  { k: 'num', s: 'What is the material usage variance? Enter the amount without sign.', a: (30000 - 28000) * 6, w: '6 × (30,000 − 2,800×10) = 12,000 unfavorable' },
  { k: 'num', s: 'What is the labor efficiency variance? Enter the amount without sign.', a: (5900 - 5600) * 25, w: '25 × (5,900 − 5,600) = 7,500 unfavorable' },
  { k: 'num', s: 'What is the fixed overhead volume variance? Enter the amount without sign.', a: 90000 - 5600 * 15, w: 'المعدل 15. 90,000 − 5,600×15 = 6,000 unfavorable' },
  { k: 'one', s: 'Who is most likely responsible for the unfavorable usage and efficiency variances?', o: ['The purchasing manager', 'The production supervisor', 'The sales manager', 'The payroll department'], a: 0, w: 'قرار المورد الأرخص خفض الجودة، فزاد الهدر والوقت.' },
  { k: 'match', s: 'Mark each variance as favorable or unfavorable.', o: ['Favorable', 'Unfavorable'], rows: [['Material price', 0], ['Labor rate', 1], ['Fixed overhead spending', 1]], w: 'Labor rate: 150,450 ÷ 5,900 = 25.50 أعلى من 25. والثابت الفعلي 93,000 أعلى من 90,000.' }] });
CASES.push({ id: 'p1-controls', p: 1, title: 'Medline Supply: controls and segment results', html: `
<p>Medline Supply is a public company with two divisions. The new internal audit manager reviewed the cash process and found that one clerk opens the mail, deposits customer checks, posts receipts to customer accounts, and prepares the monthly bank reconciliation. Programmers can move their own code changes into the live billing system. Backups are taken once a day at midnight, although the operations director says the company cannot afford to lose more than one hour of billing data.</p>
<p>The audit manager also received the following annual results. The required rate of return is 12%.</p>
<table><tr><th></th><th>Clinic</th><th>Home care</th></tr><tr><td>Sales</td><td>$4,000,000</td><td>$2,500,000</td></tr><tr><td>Operating income</td><td>$480,000</td><td>$400,000</td></tr><tr><td>Average operating assets</td><td>$3,000,000</td><td>$1,600,000</td></tr></table>
<p>Home care’s manager, whose bonus depends only on ROI, recently rejected a $500,000 project expected to earn $90,000 a year.</p>`, qs: [
  { k: 'multi', s: 'Which duties of the clerk should be assigned to someone else because he has custody of the checks? Select all that apply.', o: ['Posting receipts to customer accounts', 'Preparing the bank reconciliation', 'Depositing the checks at the bank'], a: [0, 1], w: 'الإيداع نفسه custody. التسجيل والتسوية لازم ينفصلوا.' },
  { k: 'one', s: 'The programmers’ access to the live billing system is a weakness in', o: ['General controls', 'Application input controls', 'Output controls', 'Physical controls'], a: 0, w: 'إدارة تغيير البرامج من الـ general controls.' },
  { k: 'one', s: 'The backup schedule fails to meet the company’s', o: ['Recovery point objective', 'Recovery time objective', 'Hash total', 'Retention policy'], a: 0, w: 'ساعة واحدة أقصى فقد بيانات = RPO، والنسخ كل 24 ساعة.' },
  { k: 'num', s: 'What is the Clinic division’s residual income, in dollars?', a: 480000 - .12 * 3e6, w: '480,000 − 360,000 = 120,000' },
  { k: 'num', s: 'What is Home care’s current ROI, as a percentage?', a: 25, w: '400,000 ÷ 1,600,000 = 25%' },
  { k: 'num', s: 'By how much would the rejected project have increased Home care’s residual income, in dollars?', a: 90000 - 60000, w: '90,000 − 12% × 500,000 = 30,000. المشروع عائده 18%، أقل من 25% بس أعلى من 12%.' }] });
