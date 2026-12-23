// Part 2 content. Same helpers as part1.js; append only inside a unit.
const ann = (r, y) => +((1 - (1 + r) ** -y) / r).toFixed(3), pv1 = (r, y) => +((1 + r) ** -y).toFixed(3);

/* ───────── A. Financial statement analysis ───────── */
L('2A1', 'السيولة والرافعة المالية', 'Liquidity, solvency and leverage', `
<h3>قبل النسب: Common-size</h3>
<ul><li><b>Vertical</b>: كل بند ÷ المبيعات (قائمة الدخل) أو ÷ إجمالي الأصول (الميزانية).</li><li><b>Horizontal</b>: التغير عن سنة الأساس.</li></ul>
<h3>السيولة</h3>
<p>هل تقدر تسدد القريب؟ <b>Current ratio</b> بتشمل المخزون، و<b>Quick ratio</b> بتستبعده مع المصروفات المقدمة.</p>
<p class="key">خدعة سداد التزام بنقدية: لو النسبة أكبر من 1 بتزيد، ولو أقل من 1 بتقل.</p>
<h3>الملاءة</h3>
<p><b>Debt to equity</b> و<b>Debt to total assets</b> بيقيسوا هيكل التمويل، و<b>Times interest earned</b> بتقيس القدرة على دفع الفايدة.</p>
<h3>الرافعة</h3>
<ul><li><b>DOL</b>: أثر التكاليف الثابتة <u>التشغيلية</u>. لو DOL = 3 والمبيعات زادت 10%، الـ EBIT يزيد 30%.</li><li><b>DFL</b>: أثر <u>الفوايد</u>. بيحول تغير EBIT لتغير أكبر في EPS.</li><li><b>DTL</b> = DOL × DFL.</li></ul>
<p>الرافعة بتكبر المكسب والخسارة، فالعالية معناها مخاطرة أعلى. وDOL بيقل كل ما تبعد عن نقطة التعادل.</p>`,
[['Current ratio', 'Current assets ÷ Current liabilities'], ['Quick ratio', '(Cash + Marketable securities + Receivables) ÷ Current liabilities'], ['Times interest earned', 'EBIT ÷ Interest expense'], ['DOL', 'Contribution margin ÷ EBIT'], ['DFL', 'EBIT ÷ (EBIT − Interest)']],
'هامش مساهمة 600,000، EBIT 200,000، فايدة 50,000. DOL = <b>3.0</b>، DFL = <b dir="ltr">200 ÷ 150 = 1.33</b>، DTL = <b>4.0</b>. مبيعات +10% معناها EPS +40%.',
'Times interest earned بتستخدم EBIT، مش صافي الربح. لو معاك صافي الربح رجّع له الضريبة والفايدة.');

q('2A1', 'A company has a current ratio of 2.0. It pays $50,000 of accounts payable in cash. What happens to the current ratio and working capital?',
  'The current ratio increases; working capital is unchanged', 'مثال: 200/100 تبقى 150/50 = 3، والفرق لسه 100.',
  'The current ratio decreases; working capital is unchanged', 'ده لو النسبة كانت أقل من 1.',
  'The current ratio increases; working capital increases', 'البسط والمقام نقصوا بنفس المبلغ، فالفرق ثابت.',
  'Both are unchanged', 'النسبة بتتغير لأنها مش 1.');
t('2A1', R => { const c = R(4, 9) * 1e4, m = R(2, 5) * 1e4, a = R(8, 15) * 1e4, i = R(10, 20) * 1e4, p = R(1, 3) * 1e4, l = R(10, 18) * 1e4, x = (c + m + a) / l;
  return [`A company reports cash of ${usd(c)}, marketable securities of ${usd(m)}, accounts receivable of ${usd(a)}, inventory of ${usd(i)}, prepaid expenses of ${usd(p)}, and current liabilities of ${usd(l)}. What is the quick ratio?`,
    x.toFixed(2), `(${n(c)} + ${n(m)} + ${n(a)}) ÷ ${n(l)} = ${x.toFixed(2)}`,
    [[((c + m + a + i + p) / l).toFixed(2), 'ده current ratio.'], [((c + m) / l).toFixed(2), 'ده cash ratio، نسي العملاء.'], [((c + m + a + i) / l).toFixed(2), 'المخزون مش أصل سريع.']]]; });
t('2A1', R => { const i = R(3, 9) * 1e4, tx = .25, k = R(4, 9), e = i * k, ni = (e - i) * (1 - tx);
  return [`A company reports net income of ${usd(ni)}, interest expense of ${usd(i)}, and a 25% tax rate. What is times interest earned?`,
    k.toFixed(1), `EBT = ${n(ni)} ÷ 0.75 = ${n(e - i)}، EBIT = ${n(e)}، ÷ ${n(i)}`,
    [[(ni / i).toFixed(1), 'استخدم صافي الربح بدل EBIT.'], [(k - 1).toFixed(1), 'ده EBT ÷ الفايدة، ما رجّعش الفايدة.'], [((ni + i) / i).toFixed(1), 'رجّع الفايدة ونسي الضريبة.']]]; });
t('2A1', R => { const e = R(10, 30, 2) * 1e4, d = [2, 2.5, 3, 4][R(0, 3)], g = [5, 10, 20][R(0, 2)], cm = e * d;
  return [`A company has a contribution margin of ${usd(cm)} and operating income of ${usd(e)}. If sales volume increases by ${g}%, operating income will increase by`,
    pct(d * g / 100), `DOL = ${n(cm)} ÷ ${n(e)} = ${d}. ${d} × ${g}% = ${pct(d * g / 100)}`,
    [[pct(g / 100), 'تجاهل أثر التكاليف الثابتة.'], [pct(g / d / 100), 'قسم على DOL بدل ما يضرب.'], [pct((d + 1) * g / 100), 'ضاف 1 على DOL من غير سبب.']]]; });
t('2A1', R => { const e = R(20, 60, 5) * 1e4, i = e * [.2, .25, .4, .5][R(0, 3)], x = e / (e - i);
  return [`A company has earnings before interest and taxes of ${usd(e)} and interest expense of ${usd(i)}. It has no preferred stock. What is its degree of financial leverage?`,
    x.toFixed(2), `${n(e)} ÷ (${n(e)} − ${n(i)}) = ${x.toFixed(2)}`,
    [[(e / i).toFixed(2), 'ده times interest earned.'], [((e - i) / e).toFixed(2), 'مقلوب النسبة.'], [((e + i) / e).toFixed(2), 'جمع الفايدة بدل ما يطرحها.']]]; });
q('2A1', 'In a common-size balance sheet, each item is expressed as a percentage of',
  'total assets', 'الأساس في الميزانية هو إجمالي الأصول.',
  'net sales', 'ده أساس قائمة الدخل.',
  'total equity', 'مش الأساس المتعارف عليه.',
  'the base-year amount', 'ده horizontal analysis.');
q('2A1', 'A high degree of operating leverage indicates that a company',
  'has relatively high fixed operating costs', 'الثابت العالي بيكبر أثر تغير المبيعات.',
  'relies heavily on debt financing', 'دي الرافعة المالية.',
  'has relatively high variable costs', 'المتغير العالي بيقلل DOL.',
  'has low business risk', 'العكس، التذبذب أعلى.');

L('2A2', 'الربحية والنشاط ونسب السوق', 'Activity, profitability and market ratios', `
<h3>النشاط</h3>
<p>استخدم <b>المتوسط</b> في المقام. العملاء مع <b>Net credit sales</b>، والمخزون والموردين مع <b>COGS</b>.</p>
<p class="key">Cash conversion cycle = أيام المخزون + أيام التحصيل − أيام السداد</p>
<h3>DuPont</h3>
<p>بيفكك ROE لتلات أسئلة: بتكسب كام من كل دولار مبيعات؟ بتدوّر أصولك قد إيه؟ بتستخدم ديون قد إيه؟</p>
<p dir="ltr">ROE = Net margin × Asset turnover × Equity multiplier</p>
<p>شركتين ليهم نفس ROE ممكن واحدة تكون كفؤة والتانية مديونة. ده اللي السؤال بيختبره.</p>
<h3>ربحية السهم</h3>
<ul><li><b>Basic EPS</b>: اطرح توزيعات الممتاز، واقسم على <b>المتوسط المرجح</b> للأسهم.</li><li><b>Stock split / stock dividend</b>: أثر رجعي لأول الفترة. أما إصدار أسهم بنقدية فبيترجح بعدد الشهور.</li><li><b>Diluted</b>: يفترض تحويل الأدوات القابلة للتحويل لو بتخفض EPS.</li></ul>
<h3>السوق</h3>
<p><b>P/E</b> العالي غالبًا بيعكس توقع نمو. <b>Sustainable growth</b> = ROE × نسبة الاحتجاز.</p>`,
[['Receivables turnover', 'Net credit sales ÷ Average receivables'], ['Inventory turnover', 'COGS ÷ Average inventory'], ['DuPont ROE', '(NI ÷ Sales) × (Sales ÷ Assets) × (Assets ÷ Equity)'], ['Basic EPS', '(Net income − Preferred dividends) ÷ Weighted-average shares'], ['Sustainable growth', 'ROE × (1 − Dividend payout)']],
'100,000 سهم أول السنة، و30,000 اتصدروا أول سبتمبر (4 شهور). المتوسط = <b dir="ltr">100,000 + 30,000 × 4/12 = 110,000</b>',
'المخزون مع COGS مش المبيعات. لو قسمت المبيعات على المخزون الدوران هيطلع أعلى من الحقيقي.');

t('2A2', R => { const m = R(4, 12), at = [1.2, 1.5, 2, .8][R(0, 3)], em = [1.5, 2, 2.5, 1.8][R(0, 3)], x = m * at * em / 100;
  return [`A company has a net profit margin of ${m}%, total asset turnover of ${at}, and an equity multiplier of ${em}. What is its return on equity?`,
    pct(x), `${m}% × ${at} × ${em} = ${pct(x)}`,
    [[pct(m * at / 100), 'ده ROA، نسي الرافعة.'], [pct(m * em / 100), 'نسي معدل الدوران.'], [pct(m * at / em / 100), 'قسم على المضاعف بدل ما يضرب.']]]; });
t('2A2', R => { const s = R(20, 60, 5) * 1e5, b = R(15, 30) * 1e4, e = b + R(2, 8) * 1e4, d = 365 / (s * .8 / ((b + e) / 2));
  return [`Total sales were ${usd(s)}, of which 80% were on credit. Accounts receivable were ${usd(b)} at the beginning of the year and ${usd(e)} at the end. Using a 365-day year, what is the average collection period?`,
    d.toFixed(1) + ' days', `الدوران = ${n(s * .8)} ÷ ${n((b + e) / 2)} = ${(365 / d).toFixed(2)}. 365 ÷ ${(365 / d).toFixed(2)}`,
    [[(d * .8).toFixed(1) + ' days', 'استخدم كل المبيعات بدل الآجلة.'], [(365 * e / (s * .8)).toFixed(1) + ' days', 'استخدم رصيد آخر المدة بدل المتوسط.'], [(365 * b / (s * .8)).toFixed(1) + ' days', 'استخدم رصيد أول المدة بدل المتوسط.']]]; });
t('2A2', R => { const i = R(40, 80), r = R(25, 50), p = R(20, 40);
  return [`A company has days’ sales in inventory of ${i}, days’ sales in receivables of ${r}, and days’ purchases in payables of ${p}. What is its cash conversion cycle?`,
    (i + r - p) + ' days', `${i} + ${r} − ${p} = ${i + r - p}`,
    [[(i + r) + ' days', 'دي الدورة التشغيلية، من غير فترة السداد.'], [(i + r + p) + ' days', 'فترة السداد بتتطرح.'], [Math.abs(i - r + p) + ' days', 'عكس العملاء والموردين.']]]; });
t('2A2', R => { const o = R(10, 30, 2) * 1e4, k = R(3, 9) * 1e4, m = [3, 6, 9][R(0, 2)], mon = { 3: 'October 1', 6: 'July 1', 9: 'April 1' }[m], pd = R(2, 5) * 1e4, w = o + k * m / 12, ni = Math.round(w * R(3, 7)) + pd;
  return [`A company had ${n(o)} common shares outstanding on January 1 and issued ${n(k)} additional shares for cash on ${mon}. Net income was ${usd(ni)} and preferred dividends were ${usd(pd)}. What is basic earnings per share?`,
    '$' + ((ni - pd) / w).toFixed(2), `المتوسط المرجح = ${n(o)} + ${n(k)} × ${m}/12 = ${n(w)}. (${n(ni)} − ${n(pd)}) ÷ ${n(w)}`,
    [['$' + (ni / w).toFixed(2), 'نسي يطرح توزيعات الممتاز.'], ['$' + ((ni - pd) / (o + k)).toFixed(2), 'اعتبر الأسهم الجديدة موجودة طول السنة.'], ['$' + ((ni - pd) / o).toFixed(2), 'تجاهل الأسهم الجديدة.']]]; });
t('2A2', R => { const e = R(2, 6), p = e * R(12, 25), d = e * [.25, .4, .5][R(0, 2)];
  return [`A company’s common stock sells for $${p}. Earnings per share are $${e.toFixed(2)} and dividends per share are $${d.toFixed(2)}. What is the price-earnings ratio?`,
    (p / e).toFixed(1), `${p} ÷ ${e} = ${(p / e).toFixed(1)}`,
    [[(p / d).toFixed(1), 'قسم على التوزيعات بدل الربح.'], [(p / (e - d)).toFixed(1), 'استخدم الربح المحتجز.'], [(p / (e + d)).toFixed(1), 'جمع الربح والتوزيعات.']]]; });
t('2A2', R => { const r = R(10, 24, 2), d = [25, 30, 40, 60][R(0, 3)];
  return [`A company has a return on equity of ${r}% and pays out ${d}% of its earnings as dividends. What is its sustainable growth rate?`,
    pct(r * (100 - d) / 1e4), `${r}% × ${100 - d}% = ${pct(r * (100 - d) / 1e4)}`,
    [[pct(r * d / 1e4), 'استخدم نسبة التوزيع بدل الاحتجاز.'], [pct(r / 100), 'افترض احتجاز الأرباح كلها.'], [pct((100 - d) / 100), 'دي نسبة الاحتجاز نفسها.']]]; });
q('2A2', 'Two companies have the same return on assets. Company X has a much higher return on equity than Company Y. The most likely explanation is that Company X',
  'uses more debt financing', 'ROE = ROA × Equity multiplier.',
  'has a higher asset turnover', 'ده جزء من ROA، وهو متساوي.',
  'has a higher net profit margin', 'برضه جزء من ROA.',
  'pays higher dividends per share', 'مش من مكونات العلاقة دي.');
q('2A2', 'Which security, if outstanding all year, could reduce diluted EPS below basic EPS?',
  'Convertible bonds', 'تحويلها بيزود الأسهم.',
  'Nonconvertible preferred stock', 'مالوش أسهم محتملة.',
  'Treasury stock', 'أسهم مش متداولة أصلًا.',
  'Callable bonds', 'حق للمصدر في السداد، مش تحويل لأسهم.');

L('2A3', 'مواضيع خاصة: العملات وجودة الأرباح', 'Special issues in analysis', `
<h3>العملات الأجنبية</h3>
<ul><li><b>Transaction gain/loss</b>: معاملة بعملة أجنبية اتغير سعرها قبل السداد. بيدخل <b>صافي الربح</b>.</li><li><b>Translation adjustment</b>: ترجمة قوائم تابعة عملتها الوظيفية أجنبية (current rate method). بيدخل <b>OCI</b>.</li><li><b>Remeasurement</b>: لو العملة الوظيفية هي الدولار (temporal method). الفرق في <b>صافي الربح</b>.</li></ul>
<p>عليك تدفع يورو واليورو <b>ارتفع</b> = خسارة. ليك يورو وارتفع = مكسب.</p>
<h3>جودة الأرباح</h3>
<p>علامات الجودة العالية: CFO قريب من صافي الربح أو أعلى، سياسات متحفظة، دخل متكرر. علامات الخطر:</p>
<ul><li>العملاء بيزيدوا أسرع من المبيعات.</li><li>المخزون بيزيد أسرع من COGS.</li><li>تغيير تقديرات بيرفع الربح (عمر الأصل، مخصص الديون).</li><li>مكاسب غير متكررة بتوصل الشركة لتوقع المحللين بالظبط.</li></ul>
<h3>التضخم والقيمة</h3>
<p>مع التضخم، الإهلاك بالتكلفة التاريخية وFIFO بيدوا ربح أعلى من الحقيقي. و<b>Book value</b> أقل من <b>Market value</b> عادة، لأن أصول معنوية كتير مش متسجلة.</p>
<h3>التغييرات المحاسبية</h3>
<ul><li>تغيير <b>مبدأ</b>: بأثر رجعي.</li><li>تغيير <b>تقدير</b>: مستقبلي بس.</li><li>تصحيح <b>خطأ</b>: إعادة إصدار الفترات السابقة.</li></ul>`,
[['FX loss on payable', 'Foreign amount × (Settlement rate − Original rate)'], ['Earnings quality check', 'Operating cash flow ÷ Net income']],
'اشتريت بـ €100,000 لما اليورو $1.08 وسددت على $1.12. الخسارة = <b dir="ltr">100,000 × 0.04 = $4,000</b> في صافي الربح.',
'transaction في صافي الربح، وtranslation في OCI. الكلمتين شبه بعض والامتحان بيلعب عليهم.');

t('2A3', R => { const f = R(10, 50, 5) * 1e4, a = 1.05 + R(0, 8) / 100, d = R(2, 6) / 100, up = R(0, 1), b = a + (up ? d : -d);
  return [`A U.S. company bought goods for €${n(f)} on account when the exchange rate was $${a.toFixed(2)} per euro. It paid when the rate was $${b.toFixed(2)}. What is recognized in net income?`,
    `${up ? 'Loss' : 'Gain'} of ${usd(f * d)}`, `${n(f)} × ${d.toFixed(2)} = ${n(f * d)}. عليك تدفع يورو، واليورو ${up ? 'بقى أغلى' : 'بقى أرخص'}`,
    [[`${up ? 'Gain' : 'Loss'} of ${usd(f * d)}`, 'الاتجاه غلط: ده التزام مش مستحق.'], [`No gain or loss; ${usd(f * d)} goes to OCI`, 'OCI لترجمة القوائم، مش للمعاملات.'], [`${up ? 'Loss' : 'Gain'} of ${usd(f * b)}`, 'ده إجمالي المبلغ المدفوع مش الفرق.']]]; });
q('2A3', 'Which trend is the strongest warning sign about earnings quality?',
  'Receivables growing much faster than sales', 'ممكن اعتراف مبكر بالإيراد أو عملاء ضعاف.',
  'Operating cash flow exceeding net income', 'علامة جودة.',
  'Inventory growing in line with cost of goods sold', 'طبيعي.',
  'Depreciation using shorter asset lives than competitors', 'سياسة متحفظة.');
q('2A3', 'A company extends the estimated useful life of its equipment from 8 to 12 years. This change is accounted for',
  'prospectively, in current and future periods', 'تغيير تقدير.',
  'retrospectively, by restating prior periods', 'ده لتغيير المبدأ.',
  'as a prior-period adjustment to retained earnings', 'ده لتصحيح خطأ.',
  'as an item of other comprehensive income', 'مالوش علاقة بـ OCI.');
q('2A3', 'In a period of significant inflation, financial statements based on historical cost and FIFO tend to',
  'overstate income relative to current-cost income', 'تكاليف قديمة منخفضة ضد إيراد بأسعار جديدة.',
  'understate income relative to current-cost income', 'العكس.',
  'overstate the carrying amount of fixed assets', 'بتقللها، لأنها بأسعار قديمة.',
  'report the same income as current-cost accounting', 'التضخم بيعمل فرق واضح.');
q('2A3', 'A company’s market value of equity usually exceeds its book value because',
  'internally generated intangibles and growth prospects are not fully recorded', 'العلامة والعملاء والنمو بيشوفهم السوق مش الدفاتر.',
  'book value includes the present value of future earnings', 'الدفاتر ما بتخصمش أرباح مستقبلية.',
  'market value ignores the company’s liabilities', 'سعر السهم بعد الديون.',
  'GAAP requires assets to be carried at replacement cost', 'الأساس غالبًا تكلفة تاريخية.');

/* ───────── B. Corporate finance ───────── */
L('2B1', 'العائد والمخاطرة وCAPM', 'Risk and return', `
<h3>نوعين من المخاطر</h3>
<ul><li><b>Systematic (market)</b>: تضخم، فايدة، ركود. ما بتروحش بالتنويع، وبتتقاس بـ <b>beta</b>.</li><li><b>Unsystematic (company-specific)</b>: إضراب، قضية، منتج فاشل. بتروح بالتنويع، فالسوق ما بيكافئش عليها.</li></ul>
<h3>Beta</h3>
<p>1 = بيتحرك مع السوق. 1.5 = أكتر تقلبًا بنص. أقل من 1 = دفاعي. سالب = عكس السوق.</p>
<h3>CAPM</h3>
<p dir="ltr">Required return = Rf + β × (Rm − Rf)</p>
<p>ركز في الصياغة: "market return" هو Rm كله، و"market risk premium" هو (Rm − Rf) جاهز.</p>
<h3>المحفظة</h3>
<p>عائد وbeta المحفظة = متوسط مرجح بالقيمة. أما الانحراف المعياري للمحفظة فأقل من المتوسط المرجح لو الارتباط أقل من +1، وأقصى فايدة عند −1.</p>
<p><b>Coefficient of variation</b> = الانحراف ÷ العائد المتوقع. بتقارن بيه استثمارات بعوايد مختلفة، والأقل أحسن.</p>`,
[['CAPM', 'Rf + β (Rm − Rf)'], ['Portfolio beta', 'Σ (Weight × β)'], ['Coefficient of variation', 'Standard deviation ÷ Expected return']],
'Rf 4%، عائد السوق 10%، beta 1.3. المطلوب = <b dir="ltr">4% + 1.3 × 6% = 11.8%</b>',
'لو السؤال قال market risk premium = 6%، ماتطرحش Rf تاني.');

t('2B1', R => { const f = R(2, 5), m = f + R(4, 8), b = [.8, 1.2, 1.4, 1.5][R(0, 3)], x = f + b * (m - f);
  return [`The risk-free rate is ${f}%, the expected market return is ${m}%, and a stock’s beta is ${b}. According to the capital asset pricing model, what is the required return?`,
    pct(x / 100), `${f}% + ${b} × (${m}% − ${f}%) = ${pct(x / 100)}`,
    [[pct((f + b * m) / 100), 'ما طرحش Rf من عائد السوق.'], [pct(b * m / 100), 'ضرب beta في عائد السوق بس.'], [pct(b * (m - f) / 100), 'نسي يضيف Rf.']]]; });
t('2B1', R => { const w = R(3, 7), a = R(8, 16) / 10, b = R(3, 7) / 10, x = w / 10 * a + (1 - w / 10) * b;
  return [`An investor places ${w * 10}% of a portfolio in Stock A with a beta of ${a.toFixed(1)} and the rest in Stock B with a beta of ${b.toFixed(1)}. What is the portfolio beta?`,
    x.toFixed(2), `${w / 10} × ${a.toFixed(1)} + ${((10 - w) / 10)} × ${b.toFixed(1)} = ${x.toFixed(2)}`,
    [[(w === 5 ? a * b : (a + b) / 2).toFixed(2), 'لازم متوسط مرجح بالقيمة المستثمرة.'], [(a + b).toFixed(2), 'جمع من غير أوزان.'], [(w === 5 ? a - b : (1 - w / 10) * a + w / 10 * b).toFixed(2), 'الأوزان مش مطبقة على السهم الصح.']]]; });
q('2B1', 'Which risk can be eliminated through diversification?',
  'The risk of a labor strike at one company', 'خطر خاص بالشركة = unsystematic.',
  'The risk of rising interest rates', 'بيأثر على السوق كله.',
  'The risk of an economic recession', 'خطر سوق.',
  'The risk of unexpected inflation', 'خطر سوق.');
q('2B1', 'Combining two stocks in a portfolio provides the greatest reduction in risk when their returns are',
  'perfectly negatively correlated', '−1: كل واحد بيعوض التاني.',
  'perfectly positively correlated', '+1: مفيش أي تخفيض.',
  'uncorrelated', 'فيه تخفيض، بس مش الأقصى.',
  'both equal to the market return', 'المساواة مش ارتباط سالب.');
q('2B1', 'Investment A has an expected return of 10% and a standard deviation of 5%. Investment B has an expected return of 20% and a standard deviation of 8%. Based on the coefficient of variation,',
  'B has less risk per unit of return', 'A = 0.50 وB = 0.40.',
  'A has less risk per unit of return', 'الانحراف المطلق أقل، بس النسبي أعلى.',
  'both have the same relative risk', '0.50 مش 0.40.',
  'the two cannot be compared', 'CV معمول للمقارنة دي بالذات.');

L('2B2', 'مصادر التمويل وتكلفة رأس المال', 'Long-term financing and cost of capital', `
<h3>تكلفة كل مصدر</h3>
<ul><li><b>Debt</b>: العائد حتى الاستحقاق × (1 − الضريبة). الأرخص، لأن الفايدة بتخفض الضريبة.</li><li><b>Preferred</b>: التوزيع ÷ صافي المتحصل. مفيش وفر ضريبي.</li><li><b>Retained earnings</b>: CAPM أو <span dir="ltr">D₁/P₀ + g</span>. مش مجانية، ليها فرصة بديلة.</li><li><b>New common</b>: زي الأرباح المحتجزة بس على السعر <u>بعد</u> تكاليف الإصدار، فأغلى.</li></ul>
<h3>WACC</h3>
<p>أوزان <b>القيمة السوقية</b> المستهدفة، والتكاليف الحالية (الحدّية) مش التاريخية. بيستخدم للمشروعات اللي ليها نفس مخاطرة الشركة.</p>
<h3>تقييم السهم</h3>
<p>نموذج النمو الثابت (Gordon): <span dir="ltr">P₀ = D₁ ÷ (r − g)</span>، ولازم r أكبر من g.</p>
<h3>السندات</h3>
<ul><li>سعر الفايدة في السوق أعلى من الكوبون: السند بيتباع بـ <b>discount</b>، والعكس premium.</li><li><b>Debenture</b> بلا ضمان. <b>Callable</b> لصالح المصدر (كوبون أعلى). <b>Convertible</b> لصالح المستثمر (كوبون أقل).</li><li><b>Covenants</b>: شروط لحماية المقرض.</li><li>المدة الأطول = حساسية أكبر لسعر الفايدة.</li></ul>`,
[['After-tax cost of debt', 'Pretax yield × (1 − Tax rate)'], ['Cost of preferred', 'Annual dividend ÷ Net issue price'], ['Gordon model', 'P₀ = D₁ ÷ (r − g);   r = D₁ ÷ P₀ + g'], ['WACC', 'Σ (Market weight × After-tax component cost)']],
'آخر توزيع $2.00، نمو 5%، مطلوب 12%. D₁ = 2.10، والسعر = <b dir="ltr">2.10 ÷ 0.07 = $30</b>',
'"Just paid" معناها D₀، فلازم تضرب في (1+g). "Expected next year" معناها D₁ جاهز.');

t('2B2', R => { const d = R(3, 5) * 10, p = 10, e = 90 - d, kd = R(6, 10), kp = R(7, 11), ke = R(12, 16), x = d / 100 * kd * .75 + p / 100 * kp + e / 100 * ke;
  return [`A company’s target capital structure is ${d}% debt, ${p}% preferred stock, and ${e}% common equity. The pretax cost of debt is ${kd}%, the cost of preferred stock is ${kp}%, the cost of common equity is ${ke}%, and the tax rate is 25%. What is the weighted-average cost of capital?`,
    pct(x / 100, 2), `${d}%×${kd}%×0.75 + 10%×${kp}% + ${e}%×${ke}% = ${pct(x / 100, 2)}`,
    [[pct((x + d / 100 * kd * .25) / 100, 2), 'نسي الوفر الضريبي على الدين.'], [pct((x - p / 100 * kp * .25) / 100, 2), 'خصم ضريبة على الممتاز كمان، وتوزيعاته مش مخصومة ضريبيًا.'], [pct((kd * .75 + kp + ke) / 300, 2), 'متوسط بسيط من غير أوزان.']]]; });
t('2B2', R => { const d = R(10, 30, 2) / 10, g = R(3, 6), r = g + [5, 8, 10][R(0, 2)], x = d * (1 + g / 100) / ((r - g) / 100);
  return [`A company just paid a common dividend of $${d.toFixed(2)} per share. Dividends are expected to grow at ${g}% indefinitely, and investors require a ${r}% return. What is the value of the stock?`,
    '$' + x.toFixed(2), `D₁ = ${(d * (1 + g / 100)).toFixed(3)}، ÷ (${r}% − ${g}%) = ${x.toFixed(2)}`,
    [['$' + (d / ((r - g) / 100)).toFixed(2), 'استخدم D₀ بدل D₁.'], ['$' + (d * (1 + g / 100) / (r / 100)).toFixed(2), 'نسي يطرح النمو من العائد.'], ['$' + (d / (r / 100)).toFixed(2), 'افترض توزيع ثابت بلا نمو.']]]; });
t('2B2', R => { const p = R(20, 60, 5), d = R(10, 30, 2) / 10, g = R(3, 6), f = R(5, 10), np = p * (1 - f / 100), x = d / np * 100 + g;
  return [`New common stock can be sold for $${p} per share with flotation costs of ${f}%. The expected dividend next year is $${d.toFixed(2)} and the constant growth rate is ${g}%. What is the cost of new common equity?`,
    pct(x / 100, 2), `صافي المتحصل ${np.toFixed(2)}. ${d.toFixed(2)} ÷ ${np.toFixed(2)} + ${g}% = ${pct(x / 100, 2)}`,
    [[pct((d / p * 100 + g) / 100, 2), 'دي تكلفة الأرباح المحتجزة، من غير تكاليف إصدار.'], [pct(d / np, 2), 'نسي يضيف النمو.'], [pct((d / (p * (1 + f / 100)) * 100 + g) / 100, 2), 'زوّد السعر بتكاليف الإصدار بدل ما يخفضه.']]]; });
q('2B2', 'The market rate of interest rises above the coupon rate of an outstanding bond. The bond will sell',
  'at a discount', 'كوبونه أقل من البديل، فلازم سعره ينزل.',
  'at a premium', 'لما السوق ينزل تحت الكوبون.',
  'at par', 'بس لو المعدلين متساويين.',
  'at its call price', 'المصدر مش هيستدعي سند فايدته رخيصة.');
q('2B2', 'Which feature allows a company to issue bonds at a lower coupon rate?',
  'A conversion option held by bondholders', 'ميزة للمستثمر، فيقبل عائد أقل.',
  'A call option held by the issuer', 'ضد المستثمر، فيطلب عائد أعلى.',
  'Subordination to other debt', 'خطر أعلى = كوبون أعلى.',
  'Absence of protective covenants', 'خطر أعلى على المقرض.');
q('2B2', 'Why is debt normally a cheaper source of capital than common equity?',
  'Interest is tax deductible and lenders bear less risk than shareholders', 'وفر ضريبي + أولوية في السداد.',
  'Interest payments are optional when earnings are low', 'الفايدة إلزامية.',
  'Debt has no effect on the risk of common shareholders', 'بيزود مخاطرتهم.',
  'Equity financing requires repayment of principal', 'الدين هو اللي بيتسدد أصله.');

L('2B3', 'إدارة رأس المال العامل', 'Working capital management', `
<h3>السياسة</h3>
<ul><li><b>Conservative</b>: أصول متداولة كتير وتمويل طويل الأجل. أمان أعلى وعائد أقل.</li><li><b>Aggressive</b>: العكس.</li><li><b>Matching (hedging)</b>: مدة التمويل = مدة الأصل.</li></ul>
<h3>النقدية</h3>
<p>سرّع التحصيل (<b>lockbox</b>, electronic payments) وأخّر الدفع من غير ما تضر علاقتك. منفعة الـ lockbox = التحصيل اليومي × الأيام الموفرة × العائد، وقارنها بالرسوم.</p>
<h3>الائتمان التجاري</h3>
<p>شروط <span dir="ltr">2/10, net 30</span>: خصم 2% لو دفعت في 10 أيام. تجاهل الخصم معناه بتقترض 20 يوم بتكلفة سنوية حوالي 37%. فلو بتقترض من البنك بأقل، اقترض وخد الخصم.</p>
<h3>المخزون</h3>
<ul><li><b>EOQ</b>: الكمية اللي بتقلل مجموع تكلفة الطلب والاحتفاظ. عندها التكلفتين متساويتين.</li><li><b>Reorder point</b> = الاستهلاك اليومي × فترة التوريد + safety stock.</li></ul>
<p>زيادة تكلفة الطلب بتزود EOQ، وزيادة تكلفة الاحتفاظ بتقلله.</p>
<h3>القروض القصيرة</h3>
<p><b>Compensating balance</b> و<b>discount interest</b> بيقللوا المبلغ المتاح، فالتكلفة الفعلية أعلى من الاسمية.</p>`,
[['EOQ', '√(2 × Annual demand × Order cost ÷ Carrying cost per unit)'], ['Reorder point', 'Daily demand × Lead time + Safety stock'], ['Cost of forgoing discount', '[d ÷ (1 − d)] × [365 ÷ (Net days − Discount days)]'], ['Effective rate (compensating balance)', 'Stated rate ÷ (1 − Compensating balance %)']],
'2/10 net 30: <b dir="ltr">(2 ÷ 98) × (365 ÷ 20) = 37.2%</b>',
'في EOQ لازم الطلب <u>السنوي</u> مع تكلفة احتفاظ <u>سنوية</u>. لو معاك طلب شهري اضرب في 12.');

t('2B3', R => { const c = [2, 4, 5][R(0, 2)], e = R(2, 8) * 100, o = [20, 25, 40, 50][R(0, 3)], d = e * e * c / (2 * o);
  return [`Annual demand for a part is ${n(d)} units, the cost to place an order is $${o}, and the annual carrying cost is $${c} per unit. What is the economic order quantity?`,
    n(e) + ' units', `√(2 × ${n(d)} × ${o} ÷ ${c}) = ${n(e)}`,
    [[n(e / Math.SQRT2) + ' units', 'نسي يضرب في 2.'], [n(e * Math.sqrt(c)) + ' units', 'نسي يقسم على تكلفة الاحتفاظ.'], [n(e / 2) + ' units', 'ده متوسط المخزون.']]]; });
t('2B3', R => { const d = R(1, 3), b = [10, 15][R(0, 1)], k = [30, 45, 60][R(0, 2)], x = d / (100 - d) * 365 / (k - b);
  return [`A supplier offers terms of ${d}/${b}, net ${k}. Using a 365-day year, what is the approximate annual cost of not taking the discount and paying on day ${k}?`,
    pct(x), `${d}/${100 - d} × 365/${k - b} = ${pct(x)}`,
    [[pct(d / (100 - d) * 365 / k), 'استخدم المدة كلها بدل الأيام الإضافية.'], [pct(d / 100), 'ده الخصم نفسه من غير سنوية.'], [pct(d / (100 - d) * 365 / b), 'استخدم فترة الخصم بدل الأيام الإضافية.']]]; });
t('2B3', R => { const u = R(20, 80, 5), l = R(5, 15), s = R(1, 5) * 50;
  return [`A company uses ${u} units of a part per day. Lead time is ${l} days and safety stock is ${s} units. What is the reorder point?`,
    n(u * l + s) + ' units', `${u} × ${l} + ${s} = ${n(u * l + s)}`,
    [[n(u * l) + ' units', 'نسي مخزون الأمان.'], [n(Math.abs(u * l - s)) + ' units', 'طرح مخزون الأمان بدل ما يجمعه.'], [n(u * (l + 5) + s) + ' units', 'زوّد أيام على فترة التوريد.']]]; });
t('2B3', R => { const c = R(2, 6) * 1e5, d = R(2, 3), r = R(4, 8), f = R(1, 2) * 5e3, g = c * d * r / 100;
  return [`A lockbox system would reduce collection time by ${d} days. Average daily collections are ${usd(c)}, the company earns ${r}% on short-term funds, and the bank charges ${usd(f)} a year. What is the annual net benefit?`,
    usd(g - f), `نقدية محررة ${n(c * d)} × ${r}% = ${n(g)}، − ${n(f)}`,
    [[usd(g), 'نسي رسوم البنك.'], [usd(c * d - f), 'اعتبر النقدية المحررة نفسها ربح.'], [usd(c * r / 100 - f), 'حسب يوم واحد بس.']]]; });
t('2B3', R => { const r = R(6, 12), b = [10, 15, 20][R(0, 2)], x = r / (1 - b / 100);
  return [`A bank offers a one-year loan at a stated rate of ${r}% and requires a compensating balance of ${b}% of the loan. The company would not otherwise hold this balance, which earns no interest. What is the effective annual rate?`,
    pct(x / 100, 2), `${r}% ÷ (1 − ${b / 100}) = ${pct(x / 100, 2)}`,
    [[pct(r / 100, 2), 'المبلغ المتاح أقل من القرض.'], [pct(r * (1 - b / 100) / 100, 2), 'ضرب بدل ما يقسم.'], [pct(r * (1 + b / 100) / 100, 2), 'الزيادة مش خطية، لازم قسمة على المتاح.']]]; });
q('2B3', 'A company finances all permanent assets and part of its temporary current assets with long-term sources. This working capital policy is',
  'conservative', 'أمان أكبر من خطر إعادة التمويل، وتكلفة أعلى.',
  'aggressive', 'ده تمويل أصول دائمة بقروض قصيرة.',
  'a maturity-matching policy', 'كان هيمول المؤقت كله بقصير الأجل.',
  'a zero-balance policy', 'ده أسلوب لإدارة حسابات البنك.');

L('2B4', 'إعادة الهيكلة والتمويل الدولي', 'Corporate restructuring and international finance', `
<h3>الاندماج والتخارج</h3>
<ul><li><b>Horizontal</b> (منافس)، <b>Vertical</b> (مورد أو عميل)، <b>Conglomerate</b> (نشاط مختلف).</li><li>أقصى سعر = قيمة الهدف منفردًا + قيمة الـ <b>synergies</b>.</li><li><b>Spin-off</b>: أسهم الشركة الجديدة تتوزع على المساهمين الحاليين. <b>Split-off</b>: يبدلوا أسهمهم. <b>Equity carve-out</b>: بيع حصة للجمهور بنقدية. <b>Divestiture</b>: بيع وحدة لطرف تاني.</li><li><b>LBO</b>: استحواذ ممول غالبًا بالدين.</li></ul>
<p>دفاعات ضد الاستحواذ: poison pill، white knight، golden parachute، staggered board.</p>
<p>الإفلاس الأمريكي: <b>Chapter 7</b> تصفية، و<b>Chapter 11</b> إعادة تنظيم.</p>
<h3>العملات</h3>
<ul><li>Forward أعلى من spot = <b>premium</b>.</li><li>العملة صاحبة الفايدة الأعلى بتتداول بـ forward <b>discount</b> (interest rate parity).</li></ul>
<h3>التحوط</h3>
<ul><li>هتستلم عملة أجنبية: بيع forward أو اشتري <b>put</b>.</li><li>هتدفع عملة أجنبية: اشتري forward أو اشتري <b>call</b>.</li></ul>
<h3>تمويل التجارة</h3>
<p><b>Letter of credit</b>: بنك المستورد بيضمن الدفع مقابل مستندات مطابقة.</p>`,
[['Annualized forward premium', '(Forward − Spot) ÷ Spot × 360 ÷ Days'], ['Maximum acquisition price', 'Standalone value of target + Value of synergies']],
'Spot = $1.2500 وforward 90 يوم = $1.2625. العلاوة = <b dir="ltr">0.0125 ÷ 1.25 × 4 = 4%</b> سنويًا.',
'Spin-off ما بيجيبش نقدية. لو الشركة محتاجة كاش يبقى carve-out أو divestiture.');

t('2B4', R => { const s = [1.1, 1.2, 1.25, 1.3][R(0, 3)], k = [2, 3, 4, 6][R(0, 3)], d = [90, 180][R(0, 1)], f = s * (1 + k / 100 * d / 360);
  return [`The spot rate for the euro is $${s.toFixed(4)} and the ${d}-day forward rate is $${f.toFixed(4)}. Using a 360-day year, the euro is selling at an annualized forward`,
    `premium of ${k.toFixed(1)}%`, `(${f.toFixed(4)} − ${s.toFixed(4)}) ÷ ${s.toFixed(4)} × ${360 / d} = ${k}%`,
    [[`discount of ${k.toFixed(1)}%`, 'Forward أعلى من spot = premium.'], [`premium of ${(k * d / 360).toFixed(1)}%`, 'نسي يحول لمعدل سنوي.'], [`discount of ${(k * d / 360).toFixed(1)}%`, 'الاتجاه غلط ومن غير سنوية.']]]; });
q('2B4', 'A U.S. exporter will receive €2 million in 90 days. Which transaction best hedges the exposure?',
  'Sell euros in the forward market', 'بيثبّت سعر البيع النهارده.',
  'Buy euros in the forward market', 'ده لمن عليه التزام باليورو.',
  'Buy a call option on euros', 'بيحمي المشتري المستقبلي لليورو.',
  'Hold the euros after receipt until the dollar weakens', 'مضاربة مش تحوط.');
q('2B4', 'A parent distributes shares of a subsidiary to its existing shareholders on a pro rata basis and receives no cash. This is a',
  'spin-off', 'نفس المساهمين، كيان مستقل جديد، بلا نقدية.',
  'leveraged buyout', 'استحواذ ممول بالدين.',
  'equity carve-out', 'بيع أسهم للجمهور مقابل نقدية.',
  'liquidation', 'إنهاء النشاط وبيع الأصول.');

/* ───────── C. Business decision analysis ───────── */
L('2C1', 'تحليل التعادل CVP', 'Cost-volume-profit analysis', `
<h3>المعادلة الواحدة</h3>
<p class="key" dir="ltr">Units = (Fixed costs + Target pretax profit) ÷ CM per unit</p>
<p>كل أسئلة CVP تنويعات عليها:</p>
<ul><li>التعادل: الربح المستهدف صفر.</li><li>بالدولار: اقسم على <b>CM ratio</b>.</li><li>ربح <u>بعد الضريبة</u>: حوّله الأول: ÷ (1 − t).</li></ul>
<h3>مزيج المنتجات</h3>
<p>احسب <b>weighted CM</b> حسب المزيج. لو المزيج اتحول لمنتج هامشه أعلى، نقطة التعادل بتنزل.</p>
<h3>Margin of safety</h3>
<p>قد إيه المبيعات تنزل قبل ما تخسر. ونسبتها = <span dir="ltr">1 ÷ DOL</span>.</p>
<h3>الافتراضات</h3>
<p>سعر ثابت، متغير الوحدة ثابت، إجمالي الثابت ثابت جوه المدى الملائم، مزيج ثابت، والإنتاج = المبيعات.</p>
<h3>Indifference point</h3>
<p>بين هيكلين تكلفة: فرق الثابت ÷ فرق المتغير للوحدة. تحتها الأقل ثابت أحسن، وفوقها الأقل متغير أحسن.</p>`,
[['Breakeven units', 'Fixed costs ÷ CM per unit'], ['Breakeven dollars', 'Fixed costs ÷ CM ratio'], ['Units for after-tax profit', '[Fixed + Target ÷ (1 − t)] ÷ CM per unit'], ['Margin of safety', 'Actual or budgeted sales − Breakeven sales'], ['Indifference units', '(Fixed₁ − Fixed₂) ÷ (Variable₂ − Variable₁)']],
'سعر 50، متغير 30، ثابت 200,000، ومطلوب 90,000 بعد ضريبة 25%. قبل الضريبة 120,000. الوحدات = <b dir="ltr">320,000 ÷ 20 = 16,000</b>',
'المصاريف البيعية المتغيرة جزء من التكلفة المتغيرة. كتير بينسوها ويستخدموا gross margin.');

t('2C1', R => { const cm = R(8, 20), v = R(10, 30), s = R(1, 3), p = cm + v + s, u = R(5, 20) * 1e3, f = u * cm;
  return [`A product sells for $${p}. Variable manufacturing cost is $${v} per unit, variable selling cost is $${s} per unit, and total fixed costs are ${usd(f)}. What is the breakeven point in units?`,
    n(u), `CM = ${p} − ${v} − ${s} = ${cm}. ${n(f)} ÷ ${cm}`,
    [[n(f / (cm + s)), 'نسي المصاريف البيعية المتغيرة.'], [n(f / p), 'قسم على السعر بدل هامش المساهمة.'], [n(f / (v + s)), 'قسم على التكلفة المتغيرة.']]]; });
t('2C1', R => { const cm = R(8, 20), p = cm * 2.5, f = R(10, 30) * cm * 1e3, u = R(4, 10) * 1e3, at = u * cm * .75;
  return [`A company sells its product for $${p.toFixed(2)}, with variable costs of $${(p - cm).toFixed(2)} per unit and fixed costs of ${usd(f)}. The tax rate is 25%. How many units must be sold to earn ${usd(at)} after tax?`,
    n(f / cm + u), `قبل الضريبة = ${n(at)} ÷ 0.75 = ${n(u * cm)}. (${n(f)} + ${n(u * cm)}) ÷ ${cm}`,
    [[n(f / cm + at / cm), 'نسي يحول لقبل الضريبة.'], [n(f / cm + at * .25 / cm), 'ضرب في معدل الضريبة بدل القسمة على 0.75.'], [n(f / cm), 'دي نقطة التعادل بس.']]]; });
t('2C1', R => { const r = [.25, .4, .3, .45][R(0, 3)], b = R(4, 10) * 1e5, f = b * r;
  return [`Variable costs are ${pct(1 - r, 0)} of sales and total fixed costs are ${usd(f)}. What are breakeven sales in dollars?`,
    usd(b), `CM ratio = ${pct(r, 0)}. ${n(f)} ÷ ${r} = ${n(b)}`,
    [[usd(f / (1 - r)), 'قسم على نسبة التكلفة المتغيرة.'], [usd(f * (1 + r)), 'ضرب بدل ما يقسم.'], [usd(b + f), 'جمع الثابت مرة تانية.']]]; });
t('2C1', R => { const b = R(4, 10) * 1e5, m = [20, 25, 40][R(0, 2)], s = b / (1 - m / 100);
  return [`Budgeted sales are ${usd(s)} and breakeven sales are ${usd(b)}. What is the margin of safety as a percentage of budgeted sales?`,
    pct(m / 100), `(${n(s)} − ${n(b)}) ÷ ${n(s)} = ${m}%`,
    [[pct((s - b) / b), 'قسم على مبيعات التعادل.'], [pct(b / s), 'دي نسبة التعادل من المبيعات.'], [pct(m / 200), 'نص القيمة الصحيحة، مفيش أساس للقسمة على 2.']]]; });
t('2C1', R => { const a = R(8, 20, 2), b = a + R(4, 10, 2), x = (3 * a + b) / 4, u = R(3, 9) * 4e3, f = u * x;
  return [`A company sells three units of Product A for every unit of Product B. Contribution margin is $${a} per unit of A and $${b} per unit of B. Fixed costs are ${usd(f)}. How many total units must be sold to break even?`,
    n(u), `المتوسط المرجح = (3×${a} + ${b}) ÷ 4 = ${x}. ${n(f)} ÷ ${x}`,
    [[n(f / ((a + b) / 2)), 'متوسط بسيط تجاهل المزيج 3:1.'], [n(u / 4), 'ده عدد الحزم، والحزمة 4 وحدات.'], [n(u * .75), 'دي وحدات المنتج A بس.']]]; });
t('2C1', R => { const d = R(2, 6), v = R(8, 14), u = R(5, 15) * 1e3, f = R(4, 9) * 1e4;
  return [`Process X has fixed costs of ${usd(f)} and variable cost of $${v + d} per unit. Process Y has fixed costs of ${usd(f + d * u)} and variable cost of $${v} per unit. At what volume are total costs equal?`,
    n(u) + ' units', `${n(d * u)} ÷ ${d} = ${n(u)}`,
    [[n((f + d * u) / v) + ' units', 'قسم ثابت Y على متغيره.'], [n(f / d) + ' units', 'استخدم ثابت X بدل الفرق.'], [n(d * u / (v + d)) + ' units', 'قسم على متغير X بدل فرق المتغير.']]]; });
q('2C1', 'If fixed costs increase while selling price and variable cost per unit stay the same,',
  'the breakeven point rises and contribution margin per unit is unchanged', 'هامش الوحدة ما لوش علاقة بالثابت.',
  'the breakeven point rises and contribution margin per unit falls', 'هامش الوحدة = سعر − متغير، ما اتغيرش.',
  'the breakeven point falls and contribution margin per unit is unchanged', 'محتاج وحدات أكتر لتغطية ثابت أكبر.',
  'the breakeven point is unchanged and contribution margin per unit falls', 'الاتنين غلط.');
q('2C1', 'Which is an assumption of basic cost-volume-profit analysis?',
  'The sales mix remains constant', 'تغير المزيج بيغير متوسط الهامش.',
  'Variable cost per unit falls as volume rises', 'المفترض إنه ثابت للوحدة.',
  'Inventory levels increase each period', 'المفترض إنتاج = مبيعات.',
  'Selling price declines at higher volume', 'المفترض سعر ثابت.');
q('2C1', 'With total sales dollars unchanged, a shift in sales mix toward products with a higher contribution margin ratio will',
  'lower the breakeven point', 'متوسط CM ratio زاد، فالثابت يتغطى أسرع.',
  'raise the breakeven point', 'ده لو التحول لهامش أقل.',
  'leave operating income unchanged', 'الربح هيزيد.',
  'increase total fixed costs', 'المزيج ما بيغيرش الثابت.');

L('2C2', 'التكاليف الملائمة والقرارات الحدّية', 'Marginal analysis', `
<h3>اختبار الملاءمة</h3>
<p class="key">التكلفة ملائمة لو: هتحصل في المستقبل، <u>و</u> بتختلف بين البدائل.</p>
<ul><li><b>Sunk cost</b>: اتدفعت خلاص. <b>دايمًا</b> غير ملائمة (زي القيمة الدفترية لماكينة قديمة).</li><li><b>Opportunity cost</b>: المنفعة الضايعة. ملائمة حتى لو مش في الدفاتر.</li><li><b>Allocated fixed</b>: عادة غير ملائمة. <b>Avoidable fixed</b>: ملائمة.</li></ul>
<h3>القرارات</h3>
<ul><li><b>Special order</b>: اقبل لو السعر أكبر من التكلفة المتغيرة + أي ثابت إضافي + الفرصة البديلة لو الطاقة كاملة.</li><li><b>Make or buy</b>: قارن سعر الشراء بالتكاليف <b>اللي ممكن تتجنبها</b> + إيجار المساحة المحررة.</li><li><b>Drop a segment</b>: قارن هامش المساهمة الضايع بالثابت اللي هيختفي فعلًا.</li><li><b>Sell or process further</b>: كمّل لو الإيراد الإضافي أكبر من التكلفة الإضافية. التكلفة المشتركة <b>مالهاش دخل</b>.</li><li><b>Constraint</b>: رتب المنتجات بـ <b>CM لكل وحدة من المورد النادر</b>، مش CM للوحدة.</li></ul>
<p>وماتنساش العوامل النوعية: جودة المورد، رد فعل العملاء الحاليين، معنويات الموظفين.</p>`,
[['Special order floor', 'Variable cost + Incremental fixed cost + Opportunity cost'], ['Drop decision', 'Lost contribution margin vs Avoidable fixed costs'], ['Constraint ranking', 'CM per unit ÷ Scarce resource per unit']],
'منتج X هامشه $30 وبياخد 3 ساعات، وY هامشه $24 وبياخد ساعتين. والماكينة هي القيد: X = $10/ساعة وY = <b>$12/ساعة</b>، فابدأ بـ Y.',
'السؤال بيديك full cost عن قصد. ابحث الأول: فيه طاقة عاطلة؟ أنهي ثابت هيختفي؟');

t('2C2', R => { const v = R(12, 25), f = R(4, 9), p = v + R(2, 3), u = R(2, 8) * 1e3, s = R(1, 4) * 1e3;
  return [`A company with sufficient idle capacity receives a one-time order for ${n(u)} units at $${p} each. Variable cost is $${v} and allocated fixed cost is $${f} per unit. The order requires special tooling costing ${usd(s)}. What is the effect on operating income?`,
    usd(u * (p - v) - s), `${n(u)} × (${p} − ${v}) − ${n(s)} = ${n(u * (p - v) - s)}`,
    [[usd(u * (p - v - f) - s), 'حمّل الثابت الموزع، وهو مش هيتغير.'], [usd(u * (p - v)), 'نسي تكلفة الأدوات الخاصة، وهي إضافية.'], [usd(u * p - s), 'نسي التكلفة المتغيرة.']]]; });
t('2C2', R => { const v = R(15, 30), fa = R(2, 5), fu2 = R(3, 6), b = v + fa + R(-2, 2) + .5, u = R(5, 15) * 1e3, x = (v + fa - b) * u;
  return [`A company makes ${n(u)} units of a component at a variable cost of $${v}, avoidable fixed cost of $${fa}, and unavoidable fixed cost of $${fu2} per unit. A supplier offers the component for $${b.toFixed(2)}. If the company buys, operating income will`,
    `${x > 0 ? 'increase' : 'decrease'} by ${usd(Math.abs(x))}`, `المتجنب ${v} + ${fa} = ${v + fa} مقابل سعر ${b.toFixed(2)}. الفرق × ${n(u)}`,
    [[`${x > 0 ? 'decrease' : 'increase'} by ${usd(Math.abs(x))}`, 'الاتجاه غلط. قارن المتجنب بسعر الشراء.'], [`increase by ${usd((v + fa + fu2 - b) * u)}`, 'اعتبر الثابت غير القابل للتجنب هيتوفر.'], [`decrease by ${usd((b - v) * u)}`, 'نسي الثابت اللي هيتجنبه.']]]; });
t('2C2', R => { const s = R(30, 60, 5) * 1e4, cm = s * .3, a = R(5, 9) * 1e4, al = cm - a + R(1, 3) * 1e4;
  return [`A product line has sales of ${usd(s)}, contribution margin of ${usd(cm)}, avoidable fixed costs of ${usd(a)}, and allocated corporate costs of ${usd(al)}, for a reported loss of ${usd(a + al - cm)}. If the line is discontinued, total company operating income will`,
    `decrease by ${usd(cm - a)}`, `هامش ضايع ${n(cm)} − ثابت متوفر ${n(a)}. التكاليف الموزعة هتفضل`,
    [[`increase by ${usd(a + al - cm)}`, 'الخسارة الظاهرة فيها تكاليف مش هتختفي.'], [`decrease by ${usd(cm)}`, 'نسي الثابت اللي هيتوفر.'], [`increase by ${usd(a)}`, 'نسي هامش المساهمة الضايع.']]]; });
t('2C2', R => { const x = R(4, 9) * 1e4, y = x + R(2, 5) * 1e4, c = R(1, 6) * 1e4 + 5e3, j = R(3, 8) * 1e4, d = y - x - c;
  return [`A joint product can be sold at split-off for ${usd(x)} or processed further at an additional cost of ${usd(c)} and sold for ${usd(y)}. Joint costs allocated to the product are ${usd(j)}. Processing further will change operating income by`,
    usd(d), `إيراد إضافي ${n(y - x)} − تكلفة إضافية ${n(c)} = ${d < 0 ? '−' : ''}${n(Math.abs(d))}`,
    [[usd(y - c - j), 'دخّل التكلفة المشتركة، وهي sunk بالنسبة للقرار.'], [usd(y - x), 'نسي التكلفة الإضافية.'], [usd(y - c), 'نسي إيراد البيع عند الانفصال اللي هيضيع.']]]; });
q('2C2', 'Product X has a contribution margin of $40 and uses 4 machine hours. Product Y has a contribution margin of $30 and uses 2 machine hours. Machine hours are limited and demand for both is unlimited. The company should produce',
  'only Y, because it earns $15 per machine hour', 'X = $10 للساعة، وY = $15.',
  'only X, because it earns $40 per unit', 'هامش الوحدة مضلل لما فيه قيد.',
  'equal units of X and Y', 'بيضيع ساعات على الأقل ربحية.',
  'only X, because it uses more machine hours', 'استهلاك القيد عيب مش ميزة.');
q('2C2', 'A company is deciding whether to replace an old machine. Which amount is irrelevant?',
  'The book value of the old machine', 'Sunk: مش هتتغير مهما كان القرار (بتجاهل الضريبة).',
  'The disposal value of the old machine', 'نقدية مستقبلية بتحصل بس لو استبدلت.',
  'The operating cost savings of the new machine', 'بتختلف بين البديلين.',
  'The purchase price of the new machine', 'تكلفة مستقبلية بتختلف.');
q('2C2', 'A company uses a warehouse that it owns for a new product line. The warehouse could be rented out for $60,000 a year. In evaluating the new line, the $60,000 is',
  'an opportunity cost that should be included', 'إيجار ضايع بسبب القرار.',
  'a sunk cost that should be ignored', 'الإيجار مستقبلي ولسه ممكن يتحقق.',
  'an allocated cost that should be ignored', 'مش توزيع محاسبي.',
  'irrelevant because no cash is paid', 'الفرصة البديلة ملائمة حتى من غير دفع.');
t('2C2', R => { const p = R(40, 60), v = R(20, 30), u = R(1, 4) * 1e3, k = 500, o = v + k * (p - v) / u;
  return [`A company at near-full capacity receives a special order for ${n(u)} units. Accepting it would require giving up ${k} units of regular sales at $${p} each. Variable cost is $${v} per unit for all sales. What is the minimum acceptable price per unit for the special order?`,
    '$' + o.toFixed(2), `${v} + (${k} × ${p - v}) ÷ ${n(u)} = ${o.toFixed(2)}`,
    [['$' + v.toFixed(2), 'تجاهل هامش المبيعات الضايعة.'], ['$' + p.toFixed(2), 'كان صح لو كل وحدة خاصة بتضيع بيعة عادية.'], ['$' + (v + k * p / u).toFixed(2), 'استخدم السعر بدل هامش المساهمة الضايع.']]]; });
q('2C2', 'Which qualitative factor is most important when a company considers accepting a special order below its normal price?',
  'The possible reaction of regular customers', 'ممكن يطلبوا نفس السعر.',
  'The historical cost of the equipment used', 'Sunk ومش نوعي.',
  'The method used to allocate corporate overhead', 'مالوش أثر على القرار.',
  'The depreciation method used for tax purposes', 'مش بيتغير بسبب الأمر.');

L('2C3', 'التسعير', 'Pricing', `
<h3>من فين يبدأ السعر؟</h3>
<ul><li><b>Cost-based</b>: التكلفة + markup. سهل، بس بيتجاهل السوق.</li><li><b>Market-based / Target costing</b>: السعر من السوق، و<b>Target cost = Target price − Desired profit</b>. ولو التكلفة الحالية أعلى، قلل الفجوة بـ <b>value engineering</b> وقت التصميم.</li></ul>
<h3>المرونة</h3>
<ul><li>أكبر من 1 (<b>elastic</b>): خفض السعر <b>يزود</b> الإيراد.</li><li>أقل من 1 (<b>inelastic</b>): رفع السعر <b>يزود</b> الإيراد.</li><li>= 1: الإيراد ثابت وعند أقصاه.</li></ul>
<p>بتزيد المرونة مع: بدائل كتير، سلعة كمالية، نسبة كبيرة من الدخل، ووقت أطول.</p>
<h3>هياكل السوق</h3>
<p>Perfect competition (price taker)، Monopolistic competition، Oligopoly (رد فعل المنافسين مهم)، Monopoly. وأقصى ربح في الكل عند <b>MR = MC</b>.</p>
<h3>دورة حياة المنتج</h3>
<ul><li>Introduction: <b>skimming</b> (سعر عالي) أو <b>penetration</b> (سعر منخفض للحصة).</li><li>Growth: الربح يزيد. Maturity: منافسة سعرية وأعلى مبيعات. Decline: خفض التكلفة أو الخروج.</li></ul>
<h3>ممنوع قانونًا</h3>
<p>Price fixing وcollusion وpredatory pricing (بيع تحت التكلفة لإخراج المنافس) وdumping.</p>`,
[['Target cost', 'Target price − Target profit'], ['Markup on cost', '(Price − Cost) ÷ Cost'], ['Midpoint elasticity', '(ΔQ ÷ Average Q) ÷ (ΔP ÷ Average P)'], ['Profit maximization', 'Marginal revenue = Marginal cost']],
'السعر من 10 لـ 12، والكمية من 100 لـ 80. المرونة = <b dir="ltr">(20 ÷ 90) ÷ (2 ÷ 11) = 1.22</b>: elastic، فالإيراد نزل من 1,000 لـ 960.',
'Markup على التكلفة غير margin على السعر. 25% markup على 80 = سعر 100، بس الهامش 20%.');

t('2C3', R => { const p = R(60, 200, 10), m = [15, 20, 25][R(0, 2)], c = p * (1 - m / 100) + R(5, 15), g = c - p * (1 - m / 100);
  return [`A company believes the market price for a new product will be $${p}. It requires a profit margin of ${m}% of selling price. The current estimated cost is $${c.toFixed(2)}. By how much must unit cost be reduced to reach the target cost?`,
    '$' + g.toFixed(2), `Target cost = ${p} × ${1 - m / 100} = ${(p * (1 - m / 100)).toFixed(2)}. ${c.toFixed(2)} − ${(p * (1 - m / 100)).toFixed(2)}`,
    [['$' + (p * (1 - m / 100)).toFixed(2), 'دي التكلفة المستهدفة نفسها، مش الفجوة.'], ['$' + (p * m / 100).toFixed(2), 'ده الربح المستهدف.'], ['$' + Math.abs(c - p).toFixed(2), 'قارن التكلفة بالسعر من غير هامش الربح.']]]; });
t('2C3', R => { const c = R(40, 120, 4), m = [25, 30, 40, 50][R(0, 3)];
  return [`A product has a full cost of $${c}. The company uses a markup of ${m}% on full cost. What is the selling price?`,
    '$' + (c * (1 + m / 100)).toFixed(2), `${c} × ${(1 + m / 100).toFixed(2)}`,
    [['$' + (c / (1 - m / 100)).toFixed(2), 'اعتبر النسبة هامش على السعر مش على التكلفة.'], ['$' + (c * m / 100).toFixed(2), 'ده مبلغ الـ markup بس.'], ['$' + (c * (1 + m / 200)).toFixed(2), 'طبّق نص النسبة.']]]; });
t('2C3', R => { const p = R(10, 30, 2), d = R(2, 4), qn = R(5, 10) * 100, l = R(1, 3) * 100, e = l / (qn - l / 2) / (d / (p + d / 2));
  return [`When the price of a product rises from $${p} to $${p + d}, quantity demanded falls from ${n(qn)} to ${n(qn - l)} units. Using the midpoint method, the absolute price elasticity of demand is approximately`,
    e.toFixed(2), `(${l} ÷ ${qn - l / 2}) ÷ (${d} ÷ ${p + d / 2}) = ${e.toFixed(2)}`,
    [[(1 / e).toFixed(2), 'قلب النسبة: الكمية فوق والسعر تحت.'], [(l / qn / (d / p)).toFixed(2), 'استخدم نقطة البداية بدل المتوسط.'], [(l / (qn - l) / (d / (p + d))).toFixed(2), 'استخدم نقطة النهاية بدل المتوسط.']]]; });
q('2C3', 'The price elasticity of demand for a product is 0.6 in absolute value. If the company raises its price, total revenue will',
  'increase', 'Inelastic: الكمية بتقل بنسبة أقل من زيادة السعر.',
  'decrease', 'ده لو المرونة أكبر من 1.',
  'remain unchanged', 'ده عند مرونة = 1.',
  'fall to zero', 'مش منطقي مع طلب غير مرن.');
q('2C3', 'A company launches an innovative product at a high price and gradually lowers it. This strategy is called',
  'market skimming', 'بياخد أعلى شريحة الأول.',
  'penetration pricing', 'سعر منخفض للحصة من الأول.',
  'predatory pricing', 'تحت التكلفة لطرد المنافسين.',
  'cost-plus pricing', 'أسلوب حساب، مش مسار زمني.');
q('2C3', 'In the short run, a firm maximizes profit by producing the quantity at which',
  'marginal revenue equals marginal cost', 'أي وحدة بعدها بتكلف أكتر ما بتجيب.',
  'total revenue is at its maximum', 'أقصى إيراد مش أقصى ربح.',
  'average total cost is at its minimum', 'كفاءة إنتاج، مش أقصى ربح.',
  'price equals average variable cost', 'دي نقطة الإغلاق.');
q('2C3', 'Two competitors secretly agree to charge the same price for their products. This practice is',
  'illegal price fixing', 'انتهاك لقوانين المنافسة.',
  'acceptable competitive pricing', 'السعر المتساوي بالمنافسة الطبيعية جايز، بس بالاتفاق لأ.',
  'price skimming', 'مالوش علاقة باتفاق.',
  'dumping', 'بيع في الخارج بأقل من السعر العادل.');

/* ───────── D. Enterprise risk management ───────── */
L('2D1', 'إدارة المخاطر المؤسسية', 'Enterprise risk management', `
<h3>أنواع المخاطر</h3>
<p><b>Strategic</b> (منافس جديد)، <b>Operational</b> (عطل، خطأ بشري)، <b>Financial</b> (فايدة، عملة، ائتمان، سيولة)، <b>Hazard</b> (حريق)، <b>Compliance</b>.</p>
<h3>Inherent وResidual</h3>
<p>Inherent = قبل أي إجراء. Residual = اللي فاضل بعد الاستجابة. الهدف إن المتبقي يبقى جوه الـ <b>risk appetite</b>، مش صفر.</p>
<h3>الاستجابات</h3>
<ul><li><b>Avoid</b>: اخرج من النشاط.</li><li><b>Reduce / Mitigate</b>: رقابة، تدريب، تنويع.</li><li><b>Share / Transfer</b>: تأمين، تحوط، joint venture، outsourcing.</li><li><b>Accept (Retain)</b>: التكلفة أكبر من المنفعة، أو self-insurance.</li><li><b>Exploit / Pursue</b>: خد خطر أكبر عشان عائد.</li></ul>
<h3>القياس</h3>
<ul><li><b>Expected loss</b> = الاحتمال × الأثر.</li><li><b>Unexpected loss</b>: الأسوأ من المتوقع، ولازم رأس مال يغطيه.</li><li><b>Value at risk</b>: أقصى خسارة <u>عند مستوى ثقة</u> وفترة. VaR 95% ليوم = $1M معناها فيه 5% احتمال تخسر أكتر من مليون.</li><li><b>Heat map</b>: الاحتمال مقابل الأثر.</li></ul>
<h3>COSO ERM: خمس مكونات</h3>
<ol><li>Governance and culture</li><li>Strategy and objective-setting</li><li>Performance</li><li>Review and revision</li><li>Information, communication and reporting</li></ol>
<p>المجلس بيشرف، والإدارة بتنفذ، وكل موظف له دور.</p>`,
[['Expected loss', 'Probability × Impact'], ['Residual risk', 'Inherent risk − Effect of risk responses'], ['Net benefit of a response', 'Reduction in expected loss − Cost of response']],
'خطر احتماله 10% وأثره 800,000. رقابة بـ 30,000 تنزل الاحتمال لـ 4%. الخسارة المتوقعة من 80,000 لـ 32,000: وفر 48,000 − 30,000 = <b>منفعة 18,000</b>.',
'VaR مش أقصى خسارة ممكنة. هي الحد اللي احتمال تجاوزه صغير.');

t('2D1', R => { const i = R(5, 20) * 1e5, a = R(10, 20, 2), b = R(2, 5), s = i * (a - b) / 100, c = Math.round(s * .4 / 1e3) * 1e3;
  return [`A risk has a ${a}% annual probability and an impact of ${usd(i)}. A control costing ${usd(c)} per year would reduce the probability to ${b}%. What is the expected annual net benefit of the control?`,
    usd(s - c), `الوفر ${a - b}% × ${n(i)} = ${n(s)}، − ${n(c)}`,
    [[usd(s), 'نسي تكلفة الرقابة.'], [usd(i * a / 100 - c), 'افترض إن الخطر اختفى بالكامل.'], [usd(i * b / 100), 'دي الخسارة المتوقعة المتبقية.']]]; });
q('2D1', 'Purchasing property insurance is an example of which risk response?',
  'Sharing or transferring', 'الأثر المالي بيروح لشركة التأمين.',
  'Avoiding', 'النشاط والأصل لسه موجودين.',
  'Accepting', 'لو كانت سابت الخطر من غير إجراء.',
  'Exploiting', 'زيادة الخطر عن قصد للعائد.');
q('2D1', 'A company decides not to enter a country because of political instability. This is risk',
  'avoidance', 'امتنع عن النشاط المسبب للخطر.',
  'mitigation', 'التخفيف بيحصل وانت جوه النشاط.',
  'transfer', 'مفيش طرف تاني شال الخطر.',
  'retention', 'ما احتفظش بأي خطر.');
q('2D1', 'The risk remaining after management has implemented its risk responses is called',
  'residual risk', 'المتبقي بعد الاستجابة.',
  'inherent risk', 'قبل أي إجراء.',
  'detection risk', 'مصطلح مراجعة.',
  'systematic risk', 'خطر السوق.');
q('2D1', 'A one-day value at risk of $2 million at a 95% confidence level means that',
  'there is a 5% chance that the one-day loss will exceed $2 million', 'ده التعريف بالظبط.',
  'the maximum possible one-day loss is $2 million', 'ممكن الخسارة تعدي الرقم.',
  'there is a 95% chance that the one-day loss will equal $2 million', 'مش "تساوي"، المعنى مش أكتر من.',
  'the expected one-day loss is $2 million', 'VaR مش متوسط.');
q('2D1', 'The amount of risk, on a broad level, that an organization is willing to accept in pursuit of value is its',
  'risk appetite', 'تعريف COSO.',
  'residual risk', 'اللي فاضل بعد الاستجابة.',
  'risk capacity', 'أقصى خطر تقدر تتحمله، مش اللي راغبة فيه.',
  'expected loss', 'احتمال × أثر.');
q('2D1', 'A payment is lost because an employee entered the wrong bank details. This is an example of',
  'operational risk', 'ناس وعمليات وأنظمة داخلية.',
  'strategic risk', 'قرارات واتجاه المنشأة.',
  'credit risk', 'طرف تاني ما سددش.',
  'market risk', 'أسعار وفوايد وعملات.');
q('2D1', 'Who has primary responsibility for overseeing an organization’s enterprise risk management?',
  'The board of directors', 'الإشراف للمجلس، والتنفيذ للإدارة.',
  'The external auditor', 'مستقل عن إدارة المخاطر.',
  'The insurance broker', 'مورد خدمة.',
  'The accounts payable supervisor', 'دوره في نطاق شغله بس.');
q('2D1', 'A key benefit of enterprise risk management compared with managing risks separately in each department is that it',
  'considers interrelated risks across the whole entity', 'نظرة محفظة، بتشوف المخاطر اللي بتعوض أو بتضخم بعض.',
  'guarantees that objectives will be achieved', 'reasonable expectation مش ضمان.',
  'eliminates all residual risk', 'الهدف جوه الـ appetite.',
  'removes the need for internal controls', 'الرقابة جزء من الاستجابة.');
q('2D1', 'A company borrows at a variable rate and wants to protect itself from rising rates. The most appropriate action is to',
  'enter a swap to pay a fixed rate and receive a variable rate', 'المتغير المستلم بيعوض فايدة القرض.',
  'enter a swap to pay a variable rate and receive a fixed rate', 'بيضاعف التعرض.',
  'convert its fixed-rate assets into cash', 'مش بيغير فايدة القرض.',
  'increase the amount of variable-rate debt', 'بيزود الخطر.');

/* ───────── E. Capital investment decisions ───────── */
L('2E1', 'تدفقات المشروع الاستثماري', 'Capital budgeting process and cash flows', `
<h3>تلات مراحل</h3>
<ol><li><b>Initial</b>: التكلفة + الشحن والتركيب + زيادة رأس المال العامل − صافي بيع القديم بعد الضريبة.</li><li><b>Annual</b>: الوفر أو الربح النقدي بعد الضريبة + <b>depreciation tax shield</b>.</li><li><b>Terminal</b>: صافي بيع الأصل بعد الضريبة + <b>استرداد رأس المال العامل</b>.</li></ol>
<h3>اللي يدخل واللي لأ</h3>
<ul><li>يدخل: الفرصة البديلة، أثر المشروع على منتجات الشركة التانية (cannibalization).</li><li>ما يدخلش: التكاليف الغارقة (دراسة الجدوى)، التكاليف الموزعة، و<b>الفوايد</b>، لأنها جوه معدل الخصم.</li></ul>
<h3>الإهلاك</h3>
<p>مش تدفق نقدي، بس بيوفر ضريبة: <span dir="ltr">Depreciation × Tax rate</span>. و<b>accelerated</b> أحسن في NPV لأن الوفر بييجي بدري.</p>
<h3>بيع الأصل القديم</h3>
<ul><li>سعر البيع أكبر من الأساس الضريبي: ربح، ضريبة <b>تتطرح</b>.</li><li>أقل: خسارة، وفر ضريبي <b>يتضاف</b>.</li></ul>
<p>بعد الاعتماد: <b>post-audit</b> بيقارن الفعلي بالمتوقع ويحسن التقديرات الجاية.</p>`,
[['Annual after-tax cash flow', 'Cash savings × (1 − t) + Depreciation × t'], ['After-tax disposal', 'Selling price − (Selling price − Tax basis) × t'], ['Initial investment', 'Cost + Installation + Δ Working capital − After-tax sale of old asset']],
'وفر 100,000، إهلاك 40,000، ضريبة 25%. التدفق = <b dir="ltr">75,000 + 10,000 = 85,000</b>',
'لو معاك صافي ربح المشروع، ضيف له الإهلاك <u>كله</u>. ولو معاك الوفر النقدي، ضيف الوفر الضريبي بس.');

t('2E1', R => { const s = R(8, 20) * 1e4, d = R(2, 6) * 1e4, r = [.25, .3, .4][R(0, 2)], x = s * (1 - r) + d * r;
  return [`A new machine will save ${usd(s)} in annual pretax cash operating costs. Annual tax depreciation is ${usd(d)} and the tax rate is ${pct(r, 0)}. What is the annual after-tax cash flow?`,
    usd(x), `${n(s)} × ${(1 - r).toFixed(2)} + ${n(d)} × ${r} = ${n(x)}`,
    [[usd(s * (1 - r)), 'نسي الوفر الضريبي للإهلاك.'], [usd((s - d) * (1 - r)), 'ده صافي الربح، ولازم يرجّع الإهلاك.'], [usd(s * (1 - r) + d), 'ضاف الإهلاك كله على وفر بعد الضريبة.']]]; });
t('2E1', R => { const b = R(2, 6) * 1e4, g = R(1, 3) * 1e4, up = R(0, 1), p = up ? b + g : b - g / 2, r = .3, x = p - (p - b) * r;
  return [`Old equipment with a tax basis of ${usd(b)} is sold for ${usd(p)}. The tax rate is 30%. What is the after-tax cash flow from the sale?`,
    usd(x), `${up ? 'ربح' : 'خسارة'} ${n(Math.abs(p - b))} × 30% = ${n(Math.abs(p - b) * r)}، ${up ? 'ضريبة تتطرح' : 'وفر يتضاف'}`,
    [[usd(p), 'تجاهل الأثر الضريبي.'], [usd(p * (1 - r)), 'فرض ضريبة على سعر البيع كله.'], [usd(p + (p - b) * r), 'عكس إشارة الأثر الضريبي.']]]; });
t('2E1', R => { const c = R(20, 50, 5) * 1e4, i = R(1, 4) * 1e4, w = R(2, 6) * 1e4, st = R(1, 3) * 1e4 + 5e3;
  return [`A project requires equipment costing ${usd(c)}, installation of ${usd(i)}, and additional working capital of ${usd(w)}. A feasibility study costing ${usd(st)} was completed last year. What is the initial investment?`,
    usd(c + i + w), `${n(c)} + ${n(i)} + ${n(w)}. دراسة الجدوى sunk`,
    [[usd(c + i + w + st), 'دراسة الجدوى اتدفعت خلاص.'], [usd(c + i), 'نسي رأس المال العامل.'], [usd(c + w), 'نسي التركيب، وهو جزء من تكلفة الأصل.']]]; });
q('2E1', 'Why is interest expense on project financing excluded from project cash flows in a net present value analysis?',
  'Financing cost is already reflected in the discount rate', 'لو طرحتها كمان هتحسبها مرتين.',
  'Interest is a noncash expense', 'الفايدة بتتدفع نقدًا.',
  'Interest is a sunk cost', 'تكلفة مستقبلية.',
  'Interest has no effect on taxes', 'ليها أثر، ومحسوب في after-tax cost of debt.');
q('2E1', 'The primary purpose of a post-audit of a capital project is to',
  'compare actual results with the original projections', 'بيكشف تحيز التقديرات ويحسن القرارات الجاية.',
  'determine whether the project should have used debt or equity', 'قرار تمويل منفصل.',
  'calculate the tax basis of the assets', 'شغل ضريبي.',
  'obtain board approval for the project', 'الموافقة قبل التنفيذ.');

L('2E2', 'NPV وIRR والاسترداد وتحليل الخطر', 'Capital investment methods and risk', `
<h3>الطرق</h3>
<ul><li><b>NPV</b>: القيمة الحالية للتدفقات − الاستثمار. اقبل لو أكبر من أو يساوي صفر. الأفضل نظريًا لأنه بيقيس الثروة المضافة بالدولار.</li><li><b>IRR</b>: معدل الخصم اللي بيخلي NPV = صفر. اقبل لو أعلى من hurdle rate.</li><li><b>Payback</b>: سهل ومفيد للسيولة، بس بيتجاهل القيمة الزمنية واللي بعد الاسترداد. <b>Discounted payback</b> بيعالج الأولى بس.</li><li><b>Profitability index</b> = PV للتدفقات الداخلة ÷ الاستثمار. مناسب لما رأس المال محدود (capital rationing).</li></ul>
<h3>لما NPV وIRR يتعارضوا</h3>
<p>بيحصل في المشروعات <b>mutually exclusive</b> المختلفة في الحجم أو توقيت التدفقات. اختار <b>NPV</b>، لأن:</p>
<ul><li>بيفترض إعادة الاستثمار بتكلفة رأس المال (واقعي)، وIRR بيفترضها بالـ IRR نفسه.</li><li>التدفقات اللي بتغير إشارتها أكتر من مرة ممكن تدي أكتر من IRR.</li></ul>
<h3>الخطر</h3>
<ul><li><b>Risk-adjusted discount rate</b>: معدل أعلى للأخطر.</li><li><b>Certainty equivalent</b>: عدّل التدفق نفسه واخصم بمعدل خالي من الخطر.</li><li><b>Sensitivity, scenario, Monte Carlo</b>.</li><li><b>Real options</b>: خيار التوسع أو التأجيل أو التخلي، وبيزود قيمة المشروع.</li></ul>`,
[['NPV', 'Σ [Cash flow ÷ (1 + r)ᵗ] − Initial investment'], ['Payback (even flows)', 'Initial investment ÷ Annual cash flow'], ['Profitability index', 'PV of future cash flows ÷ Initial investment']],
'استثمار 100,000 وتدفق 30,000 لخمس سنين على 10% (عامل 3.791). NPV = <b dir="ltr">113,730 − 100,000 = 13,730</b>. Payback = 3.33 سنة. PI = 1.14.',
'لو NPV موجب يبقى IRR أعلى من معدل الخصم أكيد، وPI أكبر من 1. التلاتة بيتفقوا في مشروع مستقل عادي.');

t('2E2', R => { const c = R(3, 9) * 1e4, y = [4, 5, 6][R(0, 2)], r = [.08, .1, .12][R(0, 2)], f = ann(r, y), i = Math.round(c * f / 1e4) * 1e4 - R(1, 2) * 1e4, x = c * f - i;
  return [`A project requires an investment of ${usd(i)} and will generate after-tax cash flows of ${usd(c)} at the end of each year for ${y} years. The cost of capital is ${pct(r, 0)}. The present value of an ordinary annuity factor is ${f.toFixed(3)}. What is the net present value?`,
    usd(x), `${n(c)} × ${f.toFixed(3)} − ${n(i)} = ${n(x)}`,
    [[usd(c * y - i), 'ما خصمش التدفقات.'], [usd(c * f), 'نسي يطرح الاستثمار.'], [usd(c * y * pv1(r, y) - i), 'خصم المجموع كله كأنه هييجي في آخر سنة.']]]; });
t('2E2', R => { const a = R(3, 6) * 1e4, b = a + R(1, 2) * 1e4, c = b + 1e4, d = c * [.25, .5, .75][R(0, 2)], i = a + b + d;
  return [`A project costs ${usd(i)} and produces cash flows of ${usd(a)} in Year 1, ${usd(b)} in Year 2, and ${usd(c)} in each of Years 3 and 4. Cash flows occur evenly within each year. What is the payback period?`,
    (2 + d / c).toFixed(2) + ' years', `بعد سنتين فاضل ${n(d)}، ÷ ${n(c)} = ${(d / c).toFixed(2)}`,
    [[(i / ((a + b + 2 * c) / 4)).toFixed(2) + ' years', 'استخدم متوسط التدفقات، وهي غير متساوية.'], [(1 + d / c).toFixed(2) + ' years', 'عدّ سنة واحدة قبل سنة الاسترداد.'], [(3 + d / c).toFixed(2) + ' years', 'عدّ سنة زيادة.']]]; });
q('2E2', 'Two mutually exclusive projects have conflicting rankings: Project A has the higher NPV and Project B has the higher IRR. The company should choose',
  'Project A, because NPV measures the increase in shareholder wealth', 'القيمة بالدولار هي الهدف.',
  'Project B, because a higher rate of return is always preferable', 'نسبة عالية على مبلغ صغير ممكن تضيف قيمة أقل.',
  'neither project, because the methods must agree', 'التعارض وارد في المشروعات المتنافية.',
  'both projects, because each is acceptable on its own', 'متنافية: واحد بس.');
q('2E2', 'The internal rate of return is the discount rate at which',
  'net present value equals zero', 'التعريف.',
  'net present value is at its maximum', 'أقصى NPV عند أقل معدل خصم.',
  'the payback period equals the project’s life', 'مفيش علاقة.',
  'accounting income equals cash flow', 'مفيش علاقة.');
q('2E2', 'The right to expand a project later if early results are favorable is best evaluated as',
  'a real option that increases the project’s value', 'المرونة ليها قيمة NPV التقليدي بيتجاهلها.',
  'a sunk cost that should be ignored', 'حق مستقبلي مش تكلفة ماضية.',
  'an increase in the project’s discount rate', 'المرونة مش خطر إضافي.',
  'a reduction in the initial investment', 'ما بتغيرش المدفوع النهارده.');

/* ───────── F. Professional ethics ───────── */
L('2F1', 'ميثاق IMA الأخلاقي', 'IMA Statement of Ethical Professional Practice', `
<h3>المبادئ الأربعة</h3>
<p><b>Honesty, Fairness, Objectivity, Responsibility</b>.</p>
<h3>المعايير الأربعة</h3>
<ol><li><b>Competence</b>: حافظ على خبرتك، التزم بالقوانين والمعايير الفنية، قدم معلومات دقيقة وواضحة وفي وقتها، وبلّغ عن القيود المهنية.</li>
<li><b>Confidentiality</b>: ما تفصحش عن معلومات سرية إلا بتصريح أو إلزام قانوني، تأكد إن فريقك ملتزم، وما تستخدمهاش لمصلحة شخصية.</li>
<li><b>Integrity</b>: تجنب تضارب المصالح الفعلي ونبّه للظاهر، ابعد عن أي سلوك يضر قيامك بواجبك بأمانة، وما تعملش حاجة تسيء للمهنة.</li>
<li><b>Credibility</b>: وصّل المعلومات بعدالة وموضوعية، أفصح عن كل اللي ممكن يأثر على فهم المستخدم، وعن أي تأخير أو قصور.</li></ol>
<h3>تفرّق إزاي؟</h3>
<ul><li>نقص معرفة أو تدريب: <b>Competence</b>.</li><li>تسريب أو استغلال معلومة: <b>Confidentiality</b>.</li><li>مصلحة شخصية أو هدية: <b>Integrity</b>.</li><li>إخفاء معلومة عن مستخدم التقرير: <b>Credibility</b>.</li></ul>
<h3>لو واجهت مشكلة</h3>
<ol><li>اتبع سياسة الشركة المعتمدة لحل النزاع.</li><li>لو مفيش أو ما نفعتش: كلم مديرك المباشر. لو هو طرف، اطلع للمستوى اللي بعده، لحد لجنة المراجعة أو المجلس.</li><li>ممكن تستشير خط IMA المجهول، أو محاميك الخاص.</li><li>لو كل ده فشل، فكّر تنفصل عن المنظمة.</li></ol>
<p>ما تبلغش جهة خارجية إلا لو القانون بيلزمك.</p>`,
[['Principles', 'Honesty, Fairness, Objectivity, Responsibility'], ['Standards', 'Competence, Confidentiality, Integrity, Credibility']],
'محاسبة اكتشفت إن التقرير فيه تقدير خاطئ، ومديرها قال "ما تذكريش ده للمجلس". الإخفاء بيخالف <b>Credibility</b>، والخطوة الأولى سياسة الشركة، وبعدها المستوى الأعلى من المدير.',
'المبادئ غير المعايير. Honesty مبدأ، وIntegrity معيار. الامتحان بيحط الاتنين في نفس السؤال.');

q('2F1', 'Which is one of the four overarching ethical principles in the IMA Statement of Ethical Professional Practice?',
  'Fairness', 'المبادئ: Honesty, Fairness, Objectivity, Responsibility.',
  'Credibility', 'ده معيار مش مبدأ.',
  'Confidentiality', 'معيار.',
  'Competence', 'معيار.');
q('2F1', 'A management accountant prepares a complex tax analysis in an area in which she has no training and does not tell anyone. Which standard has she most directly violated?',
  'Competence', 'لازم تحافظ على خبرة كافية وتبلغ عن القيود.',
  'Confidentiality', 'مفيش تسريب معلومات.',
  'Integrity', 'مفيش مصلحة شخصية متضاربة.',
  'Fairness', 'مبدأ مش معيار.');
q('2F1', 'An accountant accepts an expensive gift from a vendor whose bid he is evaluating. This violates the standard of',
  'integrity', 'تضارب مصالح.',
  'competence', 'مش مشكلة خبرة.',
  'confidentiality', 'مفيش إفصاح عن أسرار.',
  'credibility', 'بيخص الإفصاح العادل في التقارير.');
q('2F1', 'A controller omits from a report a pending product recall that would affect the reader’s conclusions. Which standard is most directly violated?',
  'Credibility', 'لازم إفصاح عن كل معلومة ممكن تأثر على فهم المستخدم.',
  'Confidentiality', 'المشكلة إخفاء، مش تسريب.',
  'Competence', 'هو عارف المعلومة وأخفاها.',
  'Responsibility', 'مبدأ مش معيار.');
q('2F1', 'A management accountant discovers that her immediate supervisor is involved in fraud. The company has no ethics policy. What should she do first?',
  'Report the matter to the next higher level of management', 'المدير المباشر طرف، فاطلع للمستوى الأعلى.',
  'Discuss the matter with the immediate supervisor', 'ده الطبيعي، إلا لو هو المتورط.',
  'Inform the local newspaper', 'إفصاح خارجي غير جائز من غير إلزام قانوني.',
  'Resign without telling anyone', 'الاستقالة آخر حل، بعد فشل المحاولات.');
q('2F1', 'An accountant buys shares in a company after learning, through his job, that his employer will acquire it. Which standard is most directly violated?',
  'Confidentiality', 'استخدم معلومة سرية لمنفعة شخصية.',
  'Competence', 'مش نقص خبرة.',
  'Credibility', 'مش قصور في تقرير.',
  'Objectivity', 'مبدأ مش معيار.');
q('2F1', 'Under the IMA Statement, when may a management accountant disclose confidential information?',
  'When disclosure is authorized or legally required', 'الاستثناءين الوحيدين.',
  'When the information is more than one year old', 'مرور الوقت ما بيلغيش السرية.',
  'When a former colleague requests it', 'مش تصريح.',
  'When the accountant believes investors would benefit', 'رأيه الشخصي مش كافي.');
q('2F1', 'The first step in resolving an ethical issue under the IMA Statement is generally to',
  'follow the organization’s established policies for reporting and resolving such issues', 'سياسة الشركة أولًا.',
  'contact the Securities and Exchange Commission', 'إفصاح خارجي.',
  'consult a personal attorney', 'ممكن بعدين، مش أول خطوة.',
  'write to the chair of the board of directors', 'مستوى أعلى بيجي بعد استنفاد المستويات الأقل.');

L('2F2', 'الاحتيال وأخلاقيات المنظمة والاستدامة', 'Fraud, organizational ethics and sustainability', `
<h3>Fraud triangle</h3>
<ul><li><b>Pressure</b>: ديون شخصية، أهداف مستحيلة.</li><li><b>Opportunity</b>: رقابة ضعيفة. <u>ده اللي الشركة تقدر تتحكم فيه أكتر</u>.</li><li><b>Rationalization</b>: "أنا بستلف وهرجعهم".</li></ul>
<p>نوعين أساسيين: <b>misappropriation of assets</b> (موظفين غالبًا) و<b>fraudulent financial reporting</b> (إدارة غالبًا).</p>
<h3>ثقافة أخلاقية</h3>
<p>بتبدأ من <b>tone at the top</b>، مع code of conduct مفهوم، تدريب، خط بلاغات مجهول، وتطبيق متساوي على الكل. وفيه فرق بين <b>قانوني</b> و<b>أخلاقي</b>: القانون حد أدنى.</p>
<h3>القوانين</h3>
<ul><li><b>FCPA</b> (أمريكا): يمنع رشوة المسؤولين الأجانب للحصول على أعمال. فيه استثناء ضيق لـ <b>facilitating payments</b> (تسريع إجراء روتيني).</li><li><b>UK Bribery Act</b>: أوسع، بيشمل رشوة القطاع الخاص وما بيستثنيش facilitating payments.</li><li><b>SOX 406</b>: الإفصاح عن وجود ميثاق أخلاق لكبار المسؤولين الماليين. و<b>SOX 806</b>: حماية المبلغين.</li></ul>
<h3>الاستدامة وESG</h3>
<p>Environmental وSocial وGovernance. و<b>Triple bottom line</b>: people, planet, profit. و<b>Greenwashing</b>: ادعاء بيئي مضلل.</p>`,
[['Fraud triangle', 'Pressure + Opportunity + Rationalization'], ['Triple bottom line', 'People + Planet + Profit']],
'مندوب مبيعات بياخد بونص على ربع السنة، ومفيش مراجعة على الفواتير، وبيقول "العميل كده كده هيشتري الشهر الجاي". الضغط = البونص، الفرصة = غياب المراجعة، التبرير = الجملة الأخيرة.',
'لو السؤال "إيه اللي الإدارة تقدر تقلله مباشرة؟" الإجابة opportunity عن طريق الرقابة.');

q('2F2', 'Which element of the fraud triangle can management influence most directly through internal controls?',
  'Opportunity', 'الرقابة وفصل المهام بيقفلوا الفرصة.',
  'Pressure', 'غالبًا ظروف شخصية.',
  'Rationalization', 'جوه عقل الشخص.',
  'Collusion', 'مش عنصر من المثلث.');
q('2F2', 'An employee who steals inventory tells himself, “The company underpays me, so I deserve this.” This is an example of',
  'rationalization', 'تبرير أخلاقي للفعل.',
  'pressure', 'الدافع زي الديون، مش التبرير.',
  'opportunity', 'ضعف الرقابة.',
  'capability', 'مهارة أو منصب يمكّنه.');
q('2F2', 'Which payment is prohibited by the Foreign Corrupt Practices Act?',
  'A payment to a foreign official to win a government contract', 'رشوة للحصول على أعمال.',
  'A payment of the published fee for an import license', 'رسم رسمي معلن.',
  'A sales commission to an independent foreign distributor for private sales', 'عمولة تجارية عادية.',
  'A payment required by a foreign tax law', 'التزام قانوني.');
q('2F2', 'Compared with the U.S. Foreign Corrupt Practices Act, the UK Bribery Act',
  'also covers bribery between private parties', 'مش مقصور على المسؤولين الحكوميين.',
  'applies only to payments made within the United Kingdom', 'له تطبيق خارج الحدود.',
  'specifically permits facilitating payments', 'بالعكس، ما بيستثنيهاش.',
  'covers only publicly traded companies', 'أوسع من كده.');
q('2F2', 'The most important factor in creating an ethical organizational culture is',
  'the behavior and example of top management', 'Tone at the top.',
  'a detailed code of conduct posted on the website', 'مفيد، بس بلا قيمة لو الإدارة ما بتلتزمش.',
  'frequent surprise cash counts', 'رقابة تشغيلية محدودة.',
  'high employee bonuses for meeting targets', 'ممكن تزود الضغط.');
q('2F2', 'A company claims in advertising that its product is “carbon neutral” without any supporting evidence. This practice is known as',
  'greenwashing', 'ادعاء بيئي مضلل.',
  'triple bottom line reporting', 'إطار قياس مشروع.',
  'channel stuffing', 'شحن زيادة للموزعين لتضخيم المبيعات.',
  'integrated thinking', 'مفهوم من التقارير المتكاملة.');
q('2F2', 'Management records fictitious sales at year-end to meet analysts’ forecasts. This is best classified as',
  'fraudulent financial reporting', 'تحريف مقصود للقوائم.',
  'misappropriation of assets', 'مفيش سرقة أصول.',
  'a change in accounting estimate', 'التقدير بيكون بحسن نية.',
  'an unintentional accounting error', 'فيه قصد واضح.');

/* ───────── Case-based questions, Part 2 ───────── */
CASES.push({ id: 'p2-capex', p: 2, title: 'Northwind Packaging: new filling line', html: `
<p>Northwind Packaging is considering a new filling line. The equipment costs $540,000, plus $60,000 for delivery and installation. It would be depreciated for tax purposes on a straight-line basis to zero over five years. The project also requires $40,000 of additional working capital, which would be recovered at the end of Year 5. The line would have no salvage value.</p>
<p>The line would reduce annual cash operating costs by $220,000. Last year the company paid a consultant $25,000 for a feasibility study. The tax rate is 25% and the company’s weighted-average cost of capital is 10%.</p>
<table><tr><th>10% factors</th><th>Year 5</th></tr><tr><td>Present value of $1</td><td>0.621</td></tr><tr><td>Present value of an ordinary annuity of $1</td><td>3.791</td></tr></table>
<p>The operations manager wants to include the consultant’s fee in the analysis. The treasurer wants to subtract annual interest of $30,000 on the loan that would finance the line.</p>`, qs: [
  { k: 'num', s: 'What is the initial investment, in dollars?', a: 640000, w: '540,000 + 60,000 + 40,000 = 640,000. أتعاب الاستشاري sunk.' },
  { k: 'num', s: 'What is the annual depreciation tax shield, in dollars?', a: 600000 / 5 * .25, w: '600,000 ÷ 5 = 120,000 × 25% = 30,000' },
  { k: 'num', s: 'What is the annual after-tax operating cash flow, in dollars?', a: 220000 * .75 + 30000, w: '165,000 + 30,000 = 195,000' },
  { k: 'num', s: 'What is the net present value, to the nearest dollar?', a: 195000 * 3.791 + 40000 * .621 - 640000, w: '195,000 × 3.791 = 739,245، + 24,840 − 640,000 = 124,085' },
  { k: 'match', s: 'Decide how each item should be treated in the NPV analysis.', o: ['Include', 'Exclude'], rows: [['Consultant’s fee', 1], ['Loan interest', 1], ['Recovery of working capital', 0], ['Depreciation tax shield', 0]], w: 'الاستشاري غارق، والفايدة جوه معدل الخصم.' },
  { k: 'one', s: 'Based on this NPV, the project’s internal rate of return is', o: ['Greater than 10%', 'Equal to 10%', 'Less than 10%', 'Negative'], a: 0, w: 'NPV موجب عند 10%، يبقى IRR أعلى.' }] });
CASES.push({ id: 'p2-decision', p: 2, title: 'Lumen Audio: order, sourcing and pricing', html: `
<p>Lumen Audio makes one model of headphones and sells it to retailers for $80. The plant can make 50,000 units a year and currently makes and sells 42,000. Unit costs at the current volume are:</p>
<table><tr><th>Cost</th><th>Per unit</th></tr><tr><td>Direct materials</td><td>$22</td></tr><tr><td>Direct labor (variable)</td><td>$10</td></tr><tr><td>Variable overhead</td><td>$6</td></tr><tr><td>Fixed manufacturing overhead</td><td>$15</td></tr><tr><td>Variable selling</td><td>$4</td></tr></table>
<p>Fixed selling and administrative expenses are $420,000 a year. A hotel chain has offered to buy 6,000 units at $48 each. The order needs no variable selling cost, but requires a logo stamp that costs $9,000 and has no other use.</p>
<p>The sales director objects that $48 is below the $53 full manufacturing cost. The controller also learned that a sales representative promised a buyer at the hotel chain a personal “thank-you” payment if the order is signed. Separately, a market study shows that demand from retailers has a price elasticity of 1.8.</p>`, qs: [
  { k: 'num', s: 'What is the contribution margin per unit on regular sales, in dollars?', a: 80 - 42, w: '80 − (22 + 10 + 6 + 4) = 38' },
  { k: 'num', s: 'How many units must be sold to retailers to break even without the special order? Round up to a whole unit.', a: Math.ceil((42000 * 15 + 420000) / 38), tol: 1, w: 'الثابت = 630,000 + 420,000 = 1,050,000 ÷ 38 = 27,631.6 ← 27,632' },
  { k: 'num', s: 'By how much would the special order increase operating income, in dollars?', a: 6000 * 10 - 9000, w: '6,000 × (48 − 38) − 9,000 = 51,000. الطاقة العاطلة 8,000 تكفي.' },
  { k: 'one', s: 'The sales director’s objection is incorrect because it includes', o: ['Fixed overhead that will not change', 'A sunk materials cost', 'An opportunity cost of lost sales', 'The cost of the logo stamp'], a: 0, w: 'الـ $15 ثابت موزع ومش هيزيد مع الأمر.' },
  { k: 'one', s: 'Which IMA standard is most directly violated by the promised personal payment?', o: ['Integrity', 'Competence', 'Confidentiality', 'Credibility'], a: 0, w: 'تضارب مصالح ورشوة تجارية.' },
  { k: 'one', s: 'If Lumen raises its retail price slightly, total revenue from retailers will', o: ['Decrease', 'Increase', 'Stay the same', 'Double'], a: 0, w: 'مرونة 1.8 أكبر من 1: الإيراد بيتحرك عكس السعر.' }] });
CASES.push({ id: 'p2-finance', p: 2, title: 'Cedar Foods: ratios and financing', html: `
<p>Cedar Foods wants to borrow to expand. The CFO has prepared the following summary for the most recent year. Use year-end balances for all ratios.</p>
<table><tr><th>Item</th><th>Amount</th></tr><tr><td>Net sales</td><td>$6,000,000</td></tr><tr><td>Earnings before interest and taxes</td><td>$720,000</td></tr><tr><td>Interest expense</td><td>$120,000</td></tr><tr><td>Net income (tax rate 25%)</td><td>$450,000</td></tr><tr><td>Total assets</td><td>$5,000,000</td></tr><tr><td>Total equity</td><td>$3,000,000</td></tr><tr><td>Current assets, including inventory of $500,000</td><td>$1,400,000</td></tr><tr><td>Current liabilities</td><td>$750,000</td></tr></table>
<p>The company’s target capital structure is 40% debt and 60% common equity. New debt would carry a pretax rate of 8%. The risk-free rate is 4%, the market risk premium is 6%, and the company’s beta is 1.25. The lender requires times interest earned of at least 5.0 and a quick ratio of at least 1.0.</p>`, qs: [
  { k: 'num', s: 'What is return on equity, as a percentage?', a: 15, tol: .1, w: '450,000 ÷ 3,000,000 = 15%. وبـ DuPont: 7.5% × 1.2 × 1.667' },
  { k: 'num', s: 'What is times interest earned?', a: 6, tol: .05, w: '720,000 ÷ 120,000 = 6.0' },
  { k: 'multi', s: 'Which lender requirements does Cedar currently meet? Select all that apply.', o: ['Times interest earned of at least 5.0', 'Quick ratio of at least 1.0'], a: [0, 1], w: 'TIE = 6.0، وQuick = 900,000 ÷ 750,000 = 1.2 (مفيش مصروفات مقدمة مذكورة).' },
  { k: 'num', s: 'What is the cost of common equity using CAPM, as a percentage?', a: 11.5, tol: .05, w: '4% + 1.25 × 6% = 11.5%. الـ 6% علاوة جاهزة.' },
  { k: 'num', s: 'What is the weighted-average cost of capital, as a percentage?', a: 9.3, tol: .05, w: '40% × 8% × 0.75 + 60% × 11.5% = 2.4% + 6.9% = 9.3%' },
  { k: 'one', s: 'If Cedar replaces equity with debt and its assets and EBIT do not change, the most likely effect is', o: ['Higher financial leverage and greater risk to shareholders', 'Higher operating leverage and lower fixed costs', 'Lower financial leverage and a lower equity multiplier', 'No change in earnings per share volatility'], a: 0, w: 'الدين بيزود DFL والمضاعف وتقلب EPS.' }] });
