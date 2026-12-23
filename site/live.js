// Makes the study sheets move, talk and respond: scene player, self-drawing pictures, sliders and sorting games. Loaded before sheet.js; uses its helpers at call time.
const EXPL = {
'1A1': 'نبدأ بالربح. نرجّع الإهلاك لأنه ما خرجش من الدرج. ننقص اللي العملاء لسه ما دفعوهوش، ونزود اللي إحنا لسه ما دفعناهوش. نوصل للنقدية.',
'1A2': 'في FIFO القديم الرخيص بيخرج الأول، فالتكلفة أقل. في LIFO الجديد الغالي بيخرج الأول، فالتكلفة أعلى.',
'1A3': 'الأزرق ثابت كل سنة. البرتقالي عالي في الأول وبينزل، ويقف عند الخردة.',
'1A4': 'العقد بيتقسم بنسبة السعر المنفصل. الماكينة إيرادها النهارده، والصيانة إيرادها شهر بشهر.',
'1B1': 'الخط بيبدأ من 200، دي الطلبات من غير بوستات. وبيطلع 3 مع كل بوست.',
'1B2': 'أول خطوة أثر الكمية لوحده. بعدها أثر السعر والتكلفة. كده كل واحد يتحاسب على اللي في إيده.',
'1B3': 'المبيعات بتحدد الإنتاج. الإنتاج بيحدد الخامات والعمالة والأعباء. وكله بيصب في التكلفة وبعدها النقدية.',
'1C1': 'الشريط الأزرق وفر السعر على كل اللي اشتريناه. والمستطيل الأحمر الكيلوهات الزيادة بسعر المعيار.',
'1C2': 'فوق، فيه مساحة بين أقل سعر وأعلى سعر، فالاتنين يكسبوا. تحت، الأقل بقى أكبر من الأعلى، فمفيش اتفاق.',
'1C3': 'النسبة نزلت، فالمدير يرفض. بس الربح بعد تكلفة رأس المال زاد، فالشركة تقبل.',
'1D1': 'في الإجمالي، المتغير بيطلع والثابت واقف. في الوحدة بيتعكسوا: المتغير واقف والثابت بينزل.',
'1D2': 'عد الدواير. الهدايا أخدت 8 تجهيزات من 10، يبقى تشيل 80% من التكلفة.',
'1D3': 'مهما سرّعت قبل المحمصة أو بعدها، اللي بيخرج هو سرعة المحمصة. فالدقيقة عندها هي الغالية.',
'1E1': 'اللي معاه الفلوس ما يسجلش، واللي بيسجل ما يراجعش. كل خط أحمر معناه ممنوع الاتنين عند واحد.',
'1E2': 'الطبقة البره بتحمي النظام كله. والطبقة الجوه بتحمي كل معاملة. لو البره وقعت، الجوه ما تنفعش.',
'1F1': 'بدل تلات نسخ كل واحدة بتقول حاجة، نسخة واحدة وليها صاحب مسؤول عنها.',
'1F2': 'كل درجة بتجاوب سؤال أصعب وقيمتها أعلى. وما ينفعش تنط على آخر درجة.',
'2A1': 'النسبة اللي فوق الواحد بتزيد لما تسدد، واللي تحت الواحد بتقل. نفس الدفعة، واتجاهين.',
'2A2': 'قارن كل صندوق باللي فوقه. الهامش قل، الدوران زي ما هو، والديون هي اللي كبرت.',
'2A3': 'الدين باليورو ما اتغيرش. اليورو نفسه طلع، فدفعنا 500 دولار زيادة.',
'2B1': 'الخط هو العائد العادل لكل خطر. اللي تحته بيديك أقل من حقك، واللي فوقه بيديك أكتر.',
'2B2': 'كل مصدر بنضربه في وزنه. القرض بعد الضريبة بيساهم بـ 3، والشركاء بـ 9. المجموع 12%.',
'2B3': 'تكلفة الطلبات بتنزل، والتخزين بيطلع. أوطى نقطة في الأخضر هي اللي الاتنين بيتقابلوا عندها.',
'2B4': 'الأحمر بيتحرك مع اليورو. الأخضر ثابت مهما حصل. إنت بتشتري راحة البال.',
'2C1': 'قبل النقطة خسارة، وبعدها ربح. عند 500 كيس الإيراد غطى التكلفة بالظبط.',
'2C2': 'السؤال الأول دايمًا الطاقة. لو فاضية، غطي المتغير وبس. لو مليانة، ضيف الهامش اللي هيضيع.',
'2C3': 'الإيراد كبر، بس الهامش صغر. اللي بيدفع الإيجار هو الهامش مش الإيراد.',
'2D1': 'عقد الصيانة حرّك النقطة لتحت: الاحتمال قل، والأثر زي ما هو.',
'2E1': '40,000 بتخرج مرة واحدة. وكل سنة بيدخل 11,000: وفر بعد الضريبة، ومعاه توفير ضريبة الإهلاك.',
'2E2': 'العمود المنقط هو الرقم اللي هتاخده. الأخضر قيمته النهارده. كل ما تبعد السنة، الأخضر يصغر.',
'2F1': 'اطلع درجة درجة. ابدأ بسياسة الشركة، وما تروحش لبره قبل ما تستشير.',
'2F2': 'لازم التلات أضلاع مع بعض. شيل ضلع واحد والمثلث يقع. وأسهل ضلع في إيدك هو الفرصة.' };

/* sliders: in = [key, label, min, max, step, start, unit or list of names]; f(v) = {b: [[label, value, colour, unit]], s: comment, ok} */
const n0 = v => (Math.round(v * 100) / 100).toLocaleString('en-US').replace('-', '−'), CAP = ['طاقة فاضية', 'طاقة كاملة'];
const LAB = {
'1A1': { in: [['c', 'اتحصّل من العملاء', 0, 10000, 500, 7000], ['p', 'اتدفع للموردين', 0, 6000, 500, 5000]], f: v => { const k = v.c - v.p; return { b: [['الربح', 3500, 'b'], ['النقدية', k, 'p']], s: `الربح واقف عند 3,500 مهما حرّكت. النقدية هي اللي بتتغير: ${n0(k)}.`, ok: k >= 0 } } },
'1A2': { in: [['q', 'كيلو اتباع', 10, 200, 10, 100]], f: v => { const a = Math.min(v.q, 100), r = v.q - a, F = v.q * 15 - a * 8 - r * 10, L = v.q * 15 - a * 10 - r * 8; return { b: [['ربح FIFO', F, 'g'], ['ربح LIFO', L, 'r'], ['الفرق', F - L, 'k']], s: F === L ? 'بعت كل المخزون، فالطريقتين اتساووا. الفرق كان توقيت.' : `FIFO أعلى بـ ${n0(F - L)} لأن الأسعار بتزيد.`, ok: 1 } } },
'1A3': { in: [['y', 'السنة', 1, 4, 1, 1]], f: v => { const D = [5000, 2500, 500, 0], d = D.slice(0, v.y).reduce((a, b) => a + b); return { b: [['دفتري Straight-line', 10000 - 2000 * v.y, 'b'], ['دفتري DDB', 10000 - d, 'o'], ['إهلاك السنة DDB', D[v.y - 1], 'y']], s: v.y < 4 ? 'قيمة DDB الدفترية أقل، لأنه حمّل أكتر بدري.' : 'في الآخر الاتنين وصلوا لنفس الخردة 2,000.', ok: 1 } } },
'1A4': { in: [['m', 'عدى كام شهر؟', 0, 12, 1, 3]], f: v => { const s = 250 * v.m / 12; return { b: [['إيراد معترف بيه', 750 + s, 'g'], ['التزام باقي', 250 - s, 'r']], s: v.m === 12 ? 'السنة خلصت، والعقد كله بقى إيراد.' : `لسه علينا ${n0(12 - v.m)} شهر صيانة بـ ${n0(250 - s)}.`, ok: 1 } } },
'1B1': { in: [['x', 'عدد البوستات', 0, 120, 5, 50]], f: v => ({ b: [['من غير بوستات', 200, 'b'], ['بسبب البوستات', 3 * v.x, 'o'], ['الطلبات', 200 + 3 * v.x, 'g']], s: v.x > 60 ? 'خرجت بعيد عن بياناتك. المعادلة بتطلع رقم، بس ما تثقش فيه.' : 'الرقم ده قريب من بياناتك، فالتوقع معقول.', ok: v.x <= 60 }) },
'1B2': { in: [['q', 'المبيعات الفعلية بالكيس', 600, 1600, 100, 1200]], f: v => { const f = 8 * v.q - 4000; return { b: [['ربح Static', 4000, 'k'], ['ربح Flexible', f, 'b'], ['أثر الكمية', f - 4000, f < 4000 ? 'r' : 'g']], s: f === 4000 ? 'نفس كمية الخطة، فمفيش أثر كمية.' : `أثر الكمية ${n0(Math.abs(f - 4000))} ${f > 4000 ? 'لصالحك F' : 'ضدك U'}. وده قبل ما نحاسب حد على التكلفة.`, ok: f >= 4000 } } },
'1B3': { in: [['s', 'مبيعات يناير', 500, 2000, 100, 1000], ['p', 'آخر المدة من مبيعات فبراير', 0, 50, 5, 20, '%']], f: v => { const q = v.s + v.p / 100 * 1200 - 200, k = q + 50; return { b: [['أكياس تتحمص', q, 'b'], ['كيلو بن نشتريه', k, 'o'], ['المشتريات بالدولار', k * 8, 'g']], s: `غيّر رقم واحد فوق، وكل اللي بعده بيتحرك: إنتاج ${n0(q)} وشراء ${n0(k)} كيلو.`, ok: 1 } } },
'1C1': { in: [['k', 'كيلو مستخدم', 900, 1200, 10, 1050], ['p', 'سعر الكيلو الفعلي', 7, 9, .1, 7.8, '$']], f: v => { const a = (8 - v.p) * v.k, b = (1000 - v.k) * 8, t = a + b, u = x => Math.abs(x) < .005 ? '' : x > 0 ? 'F' : 'U'; return { b: [['انحراف السعر ' + u(a), a, a < 0 ? 'r' : 'g'], ['انحراف الكمية ' + u(b), b, b < 0 ? 'r' : 'g'], ['الصافي ' + u(t), t, t < 0 ? 'r' : 'g']], s: a > 0 && b < 0 ? 'وفرت في السعر وحرقت كمية. ممكن الخامة الأرخص هي السبب.' : a < 0 && b > 0 ? 'دفعت أغلى بس حرقت أقل. ممكن خامة أحسن.' : 'قارن دايمًا بالمعيار: 1,000 كيلو بـ 8.', ok: t >= 0 } } },
'1C2': { in: [['c', 'حالة التحميص', 0, 1, 1, 0, CAP], ['x', 'سعر المورد بره', 10, 24, 1, 18, '$']], f: v => { const m = v.c ? 20 : 12, d = v.x - m; return { b: [['أقل سعر', m, 'b'], ['أعلى سعر', v.x, 'o'], ['توفير الشركة', Math.max(d, 0), 'g']], s: d > 0 ? `فيه اتفاق بين ${m} و${v.x}، والشركة بتوفر ${d} في الكيس.` : d ? 'مفيش اتفاق. الأحسن للشركة إن الكافيه يشتري من بره.' : 'الاتنين متساويين، الشركة مش فارق معاها.', ok: d >= 0 } } },
'1C3': { in: [['a', 'تكلفة الفرن', 10000, 100000, 5000, 50000, '$'], ['p', 'الربح اللي هيزوده', 0, 20000, 500, 7500, '$']], f: v => { const r = (30000 + v.p) / (150000 + v.a) * 100, i = 30000 + v.p - .1 * (150000 + v.a), A = r >= 20 - 1e-9, B = i >= 15000 - 1e-6; return { b: [['ROI، كان 20%', r, A ? 'g' : 'r', '%'], ['RI بالألف، كان 15', i / 1000, B ? 'g' : 'r']], s: A && B ? 'المقياسين متفقين: اقبل.' : !A && !B ? 'المقياسين متفقين: ارفض.' : 'تعارض! الـ ROI بيقول لأ والـ RI بيقول أيوه. عائد الفرن بين 10% و20%.', ok: A === B } } },
'1D1': { in: [['q', 'عدد الأكياس', 500, 4000, 250, 1000]], f: v => ({ b: [['متغير للكيس', 12, 'o'], ['ثابت للكيس', 4000 / v.q, 'b'], ['الكيس كله', 12 + 4000 / v.q, 'k']], s: `المتغير ثابت عند 12. الثابت للكيس بقى ${n0(4000 / v.q)}، مع إن إجماليه لسه 4,000.`, ok: 1 }) },
'1D2': { in: [['g', 'تجهيزات الهدايا من 10', 1, 9, 1, 8]], f: v => ({ b: [['العادي للكيس', (10 - v.g) * 200 / 900, 'b'], ['الهدايا للكيس', v.g * 2, 'o'], ['الطريقة القديمة', 2, 'k']], s: v.g === 1 ? 'لو الهدايا أخدت تجهيزة واحدة، الطريقتين يتساووا: 2 للكيس.' : `الهدايا أخدت ${v.g * 10}% من التجهيزات، فشالت ${v.g * 10}% من التكلفة.`, ok: 1 }) },
'1D3': { in: [['t', 'دقايق المحمصة', 100, 1200, 50, 600], ['d', 'أقصى طلب على الفلتر', 50, 600, 50, 300]], f: v => { const f = Math.min(v.d, Math.floor(v.t / 2)), e = Math.floor((v.t - 2 * f) / 5), o = Math.floor(v.t / 5) * 10; return { b: [['من الفلتر', 8 * f, 'g'], ['من الإسبريسو', 10 * e, 'o'], ['أحسن خليط', 8 * f + 10 * e, 'k'], ['إسبريسو بس', o, 'r']], s: `${n0(f)} كيس فلتر الأول، وبعدها ${n0(e)} إسبريسو بالوقت الباقي.`, ok: 1 } } },
'2A1': { in: [['p', 'المدفوع للموردين', 0, 6000, 500, 4000, '$']], f: v => { const c = (12000 - v.p) / (8000 - v.p), q = (6000 - v.p) / (8000 - v.p); return { b: [['Current، كانت 1.5', c, 'g'], ['Quick، كانت 0.75', q, 'r']], s: v.p ? 'كل ما تدفع أكتر، اللي فوق الواحد يطلع واللي تحته ينزل.' : 'لسه ما دفعتش حاجة. حرّك وشوف.', ok: 1 } } },
'2A2': { in: [['m', 'Margin', 2, 15, 1, 8, '%'], ['t', 'Turnover', .5, 3, .1, 1.5], ['l', 'Multiplier', 1, 4, .1, 2]], f: v => { const r = v.m * v.t * v.l; return { b: [['ROA', v.m * v.t, 'b', '%'], ['ROE', r, 'g', '%']], s: v.l > 2.5 ? 'العائد عالي بس الديون كبيرة. لو الشغل وقع، الخسارة هتكبر بنفس الطريقة.' : 'التشغيل هو الـ ROA. والفرق بينه وبين الـ ROE كله ديون.', ok: v.l <= 2.5 } } },
'2A3': { in: [['r', 'اليورو وقت الدفع', 1, 1.25, .01, 1.15, '$']], f: v => { const d = Math.round(10000 * v.r), x = 11000 - d; return { b: [['المخزون', 11000, 'b'], ['المدفوع', d, 'o'], [x < 0 ? 'خسارة عملة' : 'مكسب عملة', x, x < 0 ? 'r' : 'g']], s: x < 0 ? 'اليورو طلع، والدين علينا باليورو، فخسرنا.' : x ? 'اليورو نزل، فالدين بقى أرخص وكسبنا.' : 'نفس السعر، مفيش فرق عملة.', ok: x >= 0 } } },
'2B1': { in: [['b', 'Beta', 0, 2, .1, 1.5], ['e', 'العائد المتوقع', 0, 20, 1, 12, '%']], f: v => { const r = Math.round((4 + v.b * 6) * 100) / 100; return { b: [['المتوقع', v.e, 'o', '%'], ['المطلوب', r, 'b', '%']], s: v.e > r ? 'المتوقع أكبر من المطلوب: السهم رخيص، اشتري.' : v.e < r ? 'المتوقع أقل من المطلوب: السهم غالي، سيبه.' : 'على الخط بالظبط: سعره عادل.', ok: v.e >= r } } },
'2B2': { in: [['w', 'نسبة القرض', 0, 80, 5, 40, '%'], ['t', 'الضريبة', 0, 40, 5, 25, '%']], f: v => { const d = v.w / 100 * 10 * (1 - v.t / 100), e = (100 - v.w) / 100 * 15; return { b: [['من القرض', d, 'b', '%'], ['من الشركاء', e, 'o', '%'], ['WACC', d + e, 'g', '%']], s: v.w > 50 ? 'هنا ثبّتنا الـ 10% والـ 15%. في الحقيقة، الديون الكتير هتغلّي الاتنين.' : 'القرض أرخص، والضريبة بترخصه أكتر.', ok: v.w <= 50 } } },
'2B3': { in: [['q', 'كمية الطلب', 80, 1000, 20, 180]], f: v => { const o = 64800 / v.q, h = v.q / 2; return { b: [['الطلبات', o, 'o'], ['التخزين', h, 'b'], ['الإجمالي', o + h, 'g']], s: v.q === 360 ? 'هي دي! التكلفتين اتساووا والإجمالي أقل حاجة: 360.' : v.q < 360 ? 'بتطلب قليل، فتكلفة الطلبات كبيرة. زوّد.' : 'بتطلب كتير، فالتخزين غالي. قلل.', ok: v.q === 360 } } },
'2B4': { in: [['r', 'اليورو بعد شهرين', 1.04, 1.2, .01, 1.16, '$']], f: v => { const u = Math.round(50000 * v.r), d = u - 56000; return { b: [['من غير تثبيت', u, 'r'], ['مع Forward', 56000, 'g']], s: d > 0 ? `التثبيت وفر ${n0(d)}.` : d ? `كنت هتدفع أقل بـ ${n0(-d)}، بس ده بعد ما عرفت السعر.` : 'نفس الرقم في الحالتين.', ok: d >= 0 } } },
'2C1': { in: [['p', 'السعر', 14, 30, 1, 20, '$'], ['q', 'الأكياس', 0, 2000, 50, 1000], ['f', 'الثابت', 1000, 8000, 500, 4000, '$']], f: v => { const c = (v.p - 12) * v.q, r = c - v.f, b = Math.ceil(v.f / (v.p - 12) - 1e-9); return { b: [['الهامش الكلي', c, 'b'], ['الثابت', v.f, 'o'], [r < 0 ? 'خسارة' : 'ربح', r, r < 0 ? 'r' : 'g']], s: `التعادل عند ${n0(b)} كيس. ${r < 0 ? 'محتاج ' + n0(b - v.q) + ' كيس كمان.' : 'معاك ' + n0(v.q - b) + ' كيس أمان.'}`, ok: r >= 0 } } },
'2C2': { in: [['c', 'حالة المصنع', 0, 1, 1, 0, CAP], ['p', 'السعر المعروض', 8, 24, 1, 14, '$']], f: v => { const m = v.c ? 20 : 12, d = (v.p - m) * 300; return { b: [['السعر', v.p, 'o'], ['أقل سعر مقبول', m, 'b'], ['الفرق للكيس', v.p - m, d < 0 ? 'r' : 'g']], s: d > 0 ? `اقبل. الربح يزيد ${n0(d)}.` : d ? `ارفض. الربح يقل ${n0(-d)}.` : 'سيّان ماليًا. بص على العميل والسمعة.', ok: d >= 0 } } },
'2C3': { in: [['p', 'السعر', 14, 26, 1, 18, '$'], ['q', 'الأكياس', 500, 2500, 50, 1250]], f: v => { const r = v.p * v.q, c = (v.p - 12) * v.q; return { b: [['الإيراد، كان 20,000', r, 'k'], ['الهامش، كان 8,000', c, c < 8000 ? 'r' : 'g']], s: c < 8000 ? `الهامش أقل من الأول. عند السعر ده محتاج ${n0(Math.ceil(8000 / (v.p - 12)))} كيس عشان ترجع.` : 'الهامش مش أقل من الأول، فالتغيير يستاهل.', ok: c >= 8000 } } },
'2D1': { in: [['p', 'الاحتمال بعد العقد', 0, 10, 1, 3, '%'], ['c', 'سعر العقد', 0, 4000, 100, 1200, '$']], f: v => { const e = 300 * v.p, t = e + v.c; return { b: [['من غير عقد', 3000, 'k'], ['خسارة متوقعة بعده', e, 'o'], ['بعده ومعاه السعر', t, t <= 3000 ? 'g' : 'r']], s: t < 3000 ? `العقد بيوفر ${n0(3000 - t)} في المتوسط.` : t > 3000 ? `العقد أغلى من الخطر بـ ${n0(t - 3000)}.` : 'سيّان في المتوسط.', ok: t <= 3000 } } },
'2E1': { in: [['s', 'الوفر النقدي في السنة', 8000, 20000, 1000, 12000, '$'], ['t', 'الضريبة', 0, 40, 5, 25, '%']], f: v => { const p = (v.s - 8000) * (1 - v.t / 100); return { b: [['الربح', p, 'b'], ['إهلاك نرجّعه', 8000, 'o'], ['النقدية', p + 8000, 'g']], s: `الإهلاك وفر ضريبة ${n0(80 * v.t)}. وكل ما الضريبة تعلى، التوفير ده يكبر.`, ok: 1 } } },
'2E2': { in: [['r', 'معدل الخصم', 0, 20, 1, 10, '%'], ['c', 'النقدية كل سنة', 8000, 15000, 500, 11000, '$']], f: v => { const i = v.r / 100, a = i ? Math.round((1 - (1 + i) ** -5) / i * 1000) / 1000 : 5, pv = a * v.c, n = pv - 40000; return { b: [['مجموع الفلوس', 5 * v.c, 'k'], ['قيمتها النهارده', pv, 'b'], ['NPV', n, n < 0 ? 'r' : 'g']], s: n >= 0 ? `اقبل. المكسب الحقيقي ${n0(n)}.` : `ارفض. حتى لو المجموع ${n0(5 * v.c)}، قيمته النهارده أقل من 40,000.`, ok: n >= 0 } } } };

/* sorting games: c = categories, i = [situation, category index, reason] */
const GAME = {
'1E1': { c: ['Authorization', 'Custody', 'Recording', 'Reconciliation'], i: [['سامي بيستلم الكاش من العملاء', 1, 'الفلوس في إيده، يبقى Custody.'], ['منى بتكتب القيد في الدفاتر', 2, 'كتابة القيد تسجيل.'], ['نور بتوافق على خصم كبير لعميل', 0, 'الموافقة هي Authorization.'], ['نور بتقارن الدفتر بكشف البنك', 3, 'مقارنة رقمين من مصدرين.'], ['حد معاه مفتاح المخزن', 1, 'اللي يوصل للأصل عنده Custody حتى لو مش فلوس.']] },
'1E2': { c: ['General', 'Application'], i: [['إلغاء حساب موظف ساب الشغل', 0, 'صلاحيات الدخول بتحمي النظام كله.'], ['النظام يرفض طلب 1,000 كيس', 1, 'Limit check على معاملة واحدة.'], ['نسخة احتياطية كل ليلة', 0, 'بتخص كل البرامج.'], ['خانة العنوان إجبارية', 1, 'Completeness check على الإدخال.'], ['محدش يعدل البرنامج من غير موافقة واختبار', 0, 'رقابة على تغيير البرامج.']] },
'1F1': { c: ['Data governance', 'ERP', 'RPA'], i: [['مين مسؤول عن عنوان العميل؟', 0, 'سؤال ملكية ومسؤولية.'], ['قاعدة واحدة للبيع والشحن والحسابات', 1, 'نظام متكامل ببيانات مشتركة.'], ['برنامج ينقل نفس الخانات كل يوم بدل موظف', 2, 'خطوات متكررة بقواعد ثابتة.'], ['بنحتفظ بالبيانات كام سنة؟', 0, 'سياسة احتفاظ، يعني حوكمة.']] },
'1F2': { c: ['Descriptive', 'Diagnostic', 'Predictive', 'Prescriptive'], i: [['المبيعات قلت 20%', 0, 'بيوصف اللي حصل.'], ['النقص كله من فرع شارعه مقفول', 1, 'بيشرح السبب.'], ['النقص هيكمل شهرين', 2, 'بيتوقع الجاي.'], ['نوصّل مجانًا في المنطقة دي', 3, 'بيقول نعمل إيه.'], ['لوحة بتعرض مبيعات كل فرع', 0, 'عرض أرقام فاتت.']] },
'2F1': { c: ['Competence', 'Confidentiality', 'Integrity', 'Credibility'], i: [['قال أسعار مورد لصاحبه', 1, 'معلومة شغل خرجت لحد مالوش حق فيها.'], ['جهّز تقرير بقاعدة قديمة ما راجعهاش', 0, 'لازم يحافظ على معرفته محدثة.'], ['قبل هدية كبيرة من مورد بيقيّمه', 2, 'تضارب مصالح بيضر الأمانة.'], ['ساب خسارة مهمة من غير ما يذكرها في التقرير', 3, 'لازم يفصح عن اللي يأثر على فهم القارئ.']] },
'2F2': { c: ['Pressure', 'Opportunity', 'Rationalization'], i: [['عليه ديون ومش عارف يسدد', 0, 'حاجة ضاغطة عليه.'], ['محدش بيجرد المخزن', 1, 'رقابة ناقصة فتحت الباب.'], ['"هرجّعهم أول الشهر"', 2, 'بيبرر لنفسه.'], ['هدف مبيعات مستحيل والمكافأة عليه', 0, 'ضغط من الشغل.'], ['نفس الموظف بيستلم ويسجل', 1, 'مفيش فصل مهام.']] } };

const isoN = s => String(s).replace(/−?[\d,.]*\d%?/g, '<bdi dir="ltr">$&</bdi>');
const unitV = (v, u) => `<bdi dir="ltr">${u === '$' ? '$' : ''}${n0(v)}${u === '%' ? '%' : ''}</bdi>`;
function playBox(id) {
  const g = GAME[id], l = LAB[id];
  if (g) return `<h2 class="sh-h" style="--c:${PAL.p[0]}">وصّلها بنفسك</h2><div class="lab" data-game="${id}"><p class="gm-q" aria-live="polite"></p><div class="gm-c">${g.c.map((c, i) => `<button type="button" data-gc="${i}"><bdi dir="ltr">${c}</bdi></button>`).join('')}</div><div class="lab-s"><span class="fc">${toon('m', 'happy', '', 1)}</span><p></p></div></div>`;
  return `<h2 class="sh-h" style="--c:${PAL.p[0]}">العب بالأرقام</h2><div class="lab" data-lab="${id}">${l.in.map(([k, t, a, b, s, d]) => `<label><span>${t}</span><output></output><input type="range" data-k="${k}" min="${a}" max="${b}" step="${s}" value="${d}"></label>`).join('')}<div class="lab-b"></div><div class="lab-s" aria-live="polite"><span class="fc">${toon('m', 'happy', '', 1)}</span><p></p></div></div>`;
}
const labMax = {};
function labDraw(el) {
  const id = el.dataset.lab, L = LAB[id], v = {};
  L.in.forEach(([k, , , , , , u], i) => { const r = el.querySelectorAll('input')[i]; v[k] = +r.value; const t = Array.isArray(u) ? u[v[k]] : unitV(v[k], u); el.querySelectorAll('output')[i].innerHTML = t; if (Array.isArray(u)) r.setAttribute('aria-valuetext', u[v[k]]) });
  if (!labMax[id]) { let m = 0; for (let c = 0; c < 1 << L.in.length; c++) { const w = {}; L.in.forEach(([k, , a, b], i) => w[k] = c >> i & 1 ? b : a); L.f(w).b.forEach(x => m = Math.max(m, Math.abs(x[1]))) } labMax[id] = m }
  const o = L.f(v), box = el.querySelector('.lab-b');
  if (!box.children.length) box.innerHTML = o.b.map(() => '<div><span></span><i><b></b></i><strong></strong></div>').join('');
  o.b.forEach(([t, x, c, u], i) => { const r = box.children[i]; r.children[0].innerHTML = isoN(t); r.querySelector('b').style.cssText = `width:${Math.min(100, Math.abs(x) / labMax[id] * 100).toFixed(1)}%;background:${PAL[c][0]}`; r.children[2].innerHTML = unitV(x, u); r.children[2].style.color = PAL[c][0] });
  el.querySelector('.lab-s p').innerHTML = isoN(o.s); el.querySelector('.fc').className = 'fc ' + (o.ok ? 'happy' : 'sad');
}
function gameDraw(el, msg, mood) {
  const G = GAME[el.dataset.game], k = +(el.dataset.n || 0), done = k >= G.i.length;
  el.querySelector('.gm-q').innerHTML = done ? `خلصت! ${isoN(el.dataset.ok || 0)} من ${isoN(G.i.length)} من أول مرة.` : `<small>${isoN(k + 1)} من ${isoN(G.i.length)}</small>${isoN(G.i[k][0])}`;
  el.querySelector('.gm-c').innerHTML = done ? '<button type="button" data-gc="again">العب تاني</button>' : G.c.map((c, i) => `<button type="button" data-gc="${i}"><bdi dir="ltr">${c}</bdi></button>`).join('');
  el.querySelector('.lab-s p').innerHTML = isoN(msg || 'اختار النوع الصح لكل موقف.'); el.querySelector('.fc').className = 'fc ' + (mood || 'happy');
}

/* ── the picture draws itself ── */
const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
function drawIn(box) {
  const s = box.querySelector('svg'); if (!s || calm()) return; const k = [...s.children], st = Math.min(150, 3800 / k.length);
  k.forEach(e => { e.style.animation = 'none' }); void s.getBoundingClientRect();
  k.forEach((e, i) => { const t = e.tagName, dl = Math.round(i * st); let a = 'dIn .45s';
    if (t === 'rect' && !e.getAttribute('stroke')) a = 'dGrow .6s'; else if (t === 'rect' || t === 'circle' || t === 'ellipse') a = 'dPop .45s';
    else if ((t === 'polyline' || t === 'line') && !e.getAttribute('stroke-dasharray')) { e.setAttribute('pathLength', 1); a = 'dLine .9s' }
    e.style.animation = `${a} ${dl}ms ease-out backwards` });
}

/* ── voices ──
   1. Claude's own voice, handed the whole scene as one reading, so nothing is cut between lines.
   2. The device's Arabic voice, in short queued sentences. 3. Text alone. */
const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v) } catch (e) { return null } };
const SND = { on: true, note: '', src: store('cma-voice') || '' }, synth = window.speechSynthesis;
let TTS = null, cBad = false, cAr = null;
(async () => { try { TTS = window.claude && claude.use ? await claude.use('tts') : null; if (!TTS) return;
  try { const l = TTS.languages ? await TTS.languages() : null; cAr = l ? l.some(x => /^ar/i.test(x)) : null } catch (e) { }
  TTS.onLine(({ id }) => { const p = P; if (p && p.c && id != null && +id >= p.i) { view(p, +id); mouth(p.a[+id].el.classList.contains('sh-d') ? p.a[+id].el.nextElementSibling : p.a[+id].el, 1) } });
  document.querySelectorAll('.pl').forEach(b => { const x = b.querySelector('[data-pl=src]'); if (x) x.hidden = !bothV() }); srcText() } catch (e) { TTS = null } })();
const rankV = v => (/EG/i.test(v.lang) ? 20 : 0) + (/natural|online|neural/i.test(v.name) ? 6 : 0) + (/google|premium|enhanced|siri/i.test(v.name) ? 3 : 0);
const arV = () => synth ? synth.getVoices().filter(v => /^ar/i.test(v.lang)).sort((a, b) => rankV(b) - rankV(a)) : [];
if (synth) try { synth.getVoices(); synth.addEventListener && synth.addEventListener('voiceschanged', () => 0) } catch (e) { }
const useC = () => SND.on && TTS && !cBad && (SND.src === 'c' || (SND.src !== 'd' && (cAr !== false || !arV().length)));
const bothV = () => !!(TTS && !cBad && arV().length);
const CV = { n: 'airy', m: 'buttery', s: 'rounded', x: 'glassy' };
// English terms are written the way an Egyptian says them, so an Arabic voice does not stumble
const TERM = { 'straight-line': 'ستريت لاين', 'Job order': 'جوب أوردر', 'limit check': 'ليميت تشيك', 'residual risk': 'ريزيديوال ريسك', FIFO: 'فايفو', LIFO: 'لايفو', COGS: 'تكلفة البضاعة المباعة', DDB: 'دي دي بي', Flexible: 'فليكسيبل', Static: 'ستاتيك', ROI: 'آر أو آي', RI: 'آر آي', ABC: 'إيه بي سي', EOQ: 'إي أو كيو', IRR: 'آي آر آر', NPV: 'إن بي في', DTL: 'دي تي إل', SWOT: 'سوات', Process: 'بروسِس', General: 'جنرال', ERP: 'إي آر بي', Descriptive: 'ديسكريبتِف', Diagnostic: 'دياجنوستيك', Predictive: 'بريديكتِف', Prescriptive: 'بريسكريبتِف', current: 'كارنت', quick: 'كويك', OCI: 'أو سي آي', sunk: 'سَنك', Payback: 'باي باك', CMA: 'سي إم إيه', IMA: 'آي إم إيه', Opportunity: 'أوبورتيونيتي', Underapplied: 'أندر أبلايد', Prevention: 'بريفنشن', Appraisal: 'أبريزال', Internal: 'إنترنال', External: 'إكسترنال', A: 'إيه', B: 'بي', EPS: 'إي بي إس', WACC: 'واك', CAPM: 'كاب إم', DOL: 'دي أو إل', CVP: 'سي في بي', COSO: 'كوسو' };
const TRX = new RegExp('(?<![A-Za-z])(' + Object.keys(TERM).sort((a, b) => b.length - a.length).join('|') + ')(?![A-Za-z])', 'g');
const spoken = t => t.replace(/<[^>]+>/g, '').replace(/(\d),(?=\d{3})/g, '$1').replace(/\$\s?(\d+(?:\.\d+)?)/g, '$1 دولار').replace(/(\d+(?:\.\d+)?)\s?%/g, '$1 في المية').replace(/×/g, ' في ').replace(/÷/g, ' على ').replace(/=/g, ' يساوي ').replace(/\s[−–-]\s|−/g, ' ناقص ').replace(/\s\+\s/g, ' زائد ').replace(/بـ\s?/g, 'ب ').replace(/لـ\s?/g, 'ل ').replace(/الـ\s?/g, 'ال').replace(/["«»()]/g, ' ').replace(TRX, m => TERM[m]).replace(/\s+/g, ' ').trim();
const cut = t => { const o = []; for (const x of t.match(/[^.!؟?:]+[.!؟?:]*(?=\s|$)|\S+/g) || [t]) { const l = o[o.length - 1]; if (l && (l + x).length < 60) o[o.length - 1] = l + ' ' + x.trim(); else if (x.length < 130) o.push(x.trim()); else x.split('،').forEach((y, i, a) => o.push(y.trim() + (i < a.length - 1 ? '،' : ''))) } return o.filter(x => /[\u0600-\u06FF\d]/.test(x)) };
let P = null, KEEP = []; // running scene; utterances are kept, or the browser may drop one half way
function say(who, text, done) {
  let over = false, tm; const fin = () => { if (!over) { over = true; clearTimeout(tm); done() } }, txt = spoken(text), read = 900 + txt.length * 62, vs = SND.on ? arV() : [];
  const quiet = () => { clearTimeout(tm); tm = setTimeout(fin, read) };
  if (!vs.length) { quiet(); return () => { over = true; clearTimeout(tm) } }
  const male = who === 's' || who === 'x', best = rankV(vs[0]) >= 20 ? vs.filter(v => /EG/i.test(v.lang)) : vs, pick = best.find(v => male ? /shakir|maged|majed|tarik|hamed|naayf/i.test(v.name) : /salma|laila|zariyah|hoda|mariam|female/i.test(v.name));
  const parts = cut(txt), go = () => { if (over) return; KEEP = parts.map((c, i) => { const u = new SpeechSynthesisUtterance(c); u.voice = pick || best[0]; u.lang = u.voice.lang; u.rate = 1; u.pitch = pick ? (who === 'n' ? 1.12 : 1) : { n: 1.15, m: 1.05, s: .88, x: .92 }[who] || 1;
      u.onstart = () => { clearTimeout(tm); tm = setTimeout(() => { if (i === parts.length - 1) fin(); else synth.resume() }, c.length * 190 + 5000) }; if (i === parts.length - 1) u.onend = fin; u.onerror = e => { if (!over && !/interrupted|canceled/.test(e.error || '') && i === parts.length - 1) quiet() }; return u });
    KEEP.forEach(u => synth.speak(u)); tm = setTimeout(() => { if (!over && !synth.speaking) quiet() }, 4000) };
  if (synth.speaking || synth.pending) { synth.cancel(); tm = setTimeout(go, 160) } else go();
  return () => { if (over) return; over = true; clearTimeout(tm); synth.cancel() };
}
function sayC(who, text, done) { let over = false; const fin = () => { if (!over) { over = true; done() } }; TTS.speak(spoken(text), { voice: CV[who] || 'buttery', language: 'ar-EG' }).then(fin, e => { if (over) return; if (cErr(e)) { const s = say(who, text, fin); stopC = s } else fin() }); let stopC = null; return () => { if (over) return; over = true; stopC ? stopC() : TTS.stop().catch(() => 0) } }
// 0. The site's own recordings (audio/list.js: line -> text it was made from). A line whose text has changed falls back to the voices below.
const FA = typeof AUD === 'object' ? AUD : null, FEL = FA ? new Audio() : null, fSum = t => { let h = 5381; for (const c of t) h = (h * 33 + c.codePointAt(0)) % 4294967296; return h };
const fKey = (p, i) => { const s = p.a[i], k = `${p.sh.dataset.id}-${i}`; return FA && SND.on && s && s.text && FA[k] === fSum(s.text) ? k : '' };
function playF(k, s, done) { let over = false, alt = null; const fin = () => { if (over) return; over = true; FEL.onended = FEL.onerror = null; setTimeout(done, 220) }, bad = () => { if (over || alt) return; FEL.onended = FEL.onerror = null; alt = say(s.who, s.text, () => { if (!over) { over = true; done() } }) };
  FEL.onended = fin; FEL.onerror = bad; FEL.src = `audio/${k}.mp3`; FEL.play().catch(e => { if (e && e.name !== 'AbortError') bad() });
  return () => { if (over) return; over = true; FEL.onended = FEL.onerror = null; FEL.pause(); alt && alt() } }
// true: carry on with another voice
function cErr(e) { const c = e && e.code; if (c === 'stopped' || c === 'busy' || c === 'no_gesture') return false; if (c === 'not_granted') { cBad = true; SND.on = false; return false } cBad = true; return true }
function playC(p, i) {
  p.stop && p.stop(); p.c = 1; p.pause = false; const run = p.run = (p.run || 0) + 1, L = []; if (i >= p.a.length) { p.i = i; return endScene() } view(p, i);
  p.a.forEach((s, k) => { if (k >= i && s.text) L.push({ text: spoken(s.text), voice: CV[s.who] || 'buttery', language: 'ar-EG', id: String(k), gapBeforeMs: 250 }) });
  p.stop = () => { p.run++; p.stop = null; TTS.stop().catch(() => 0) };
  if (!L.length) return endScene(); const live = () => P === p && p.run === run;
  TTS.speak(L).then(() => { if (live()) { p.stop = null; view(p, p.a.length - 1); p.i = p.a.length; endScene() } }, e => { if (!live()) return; p.stop = null; mouth(0, 0); if (cErr(e)) { p.c = 0; voiceNote(); show(p.i) } else if (!SND.on) { p.c = 0; voiceNote(); show(p.i) } else { p.pause = true; p.again = true; ui() } });
}
const mouth = (el, on) => { document.querySelectorAll('.fc.talk').forEach(f => f.classList.remove('talk')); const f = on && el && el.querySelector('.fc'); if (f) f.classList.add('talk') };
function scene(sh) {
  const id = sh.dataset.id, y = SAY[id], x = ST[id], a = [], add = (el, who, text, fx) => el && a.push({ el, who, text, fx });
  add(sh.querySelector('.sh-f'), 'm', y[0]); sh.querySelectorAll('.sh-say>div').forEach((d, i) => add(d, y[i + 1][0], y[i + 1][1]));
  sh.querySelectorAll('.sh-t li').forEach((l, i) => add(l, 'm', x.m[i])); const d = sh.querySelector('.sh-d'); add(d, 'm', EXPL[id], () => drawIn(d));
  sh.querySelectorAll('.sh-tb tr').forEach(r => add(r, 'm', '')); add(sh.querySelector('.sh-r'), 'm', x.d); return a;
}
function view(p, i) {
  p.i = i; p.a.forEach((s, k) => { s.el.classList.toggle('hid', k > i); s.el.classList.toggle('now', k === i) }); const s = p.a[i]; ui(); if (p.pause) return;
  const r = s.el.getBoundingClientRect(); if (r.top < 130 || r.bottom > innerHeight - 90) s.el.scrollIntoView({ block: 'center', behavior: calm() ? 'auto' : 'smooth' });
  if (s.fx && p.fx !== i) { p.fx = i; s.fx() }
}
function show(i) {
  const p = P; if (!p) return; if (useC()) return p.pause ? (p.again = true, view(p, Math.min(i, p.a.length - 1))) : playC(p, i);
  p.c = 0; p.stop && p.stop(); mouth(0, 0); p.i = i; if (i >= p.a.length) return endScene();
  view(p, i); const s = p.a[i]; if (p.pause) return; const next = () => { mouth(0, 0); if (P === p && !p.pause) { p.sh.isConnected ? show(i + 1) : endScene() } };
  if (!s.text) { const t = setTimeout(next, 900); p.stop = () => clearTimeout(t); return }
  mouth(s.el.classList.contains('sh-d') ? s.el.nextElementSibling : s.el, 1); const k = fKey(p, i); if (k && fKey(p, i + 1)) fetch(`audio/${fKey(p, i + 1)}.mp3`).catch(() => 0); p.stop = k ? playF(k, s, next) : say(s.who, s.text, next);
}
function endScene() { const p = P; if (!p) return; P = null; p.stop && p.stop(); mouth(0, 0); p.a.forEach(s => s.el.classList.remove('hid', 'now')); ui(p.sh, p.i >= p.a.length) }
function ui(sh, done) {
  sh = sh || P && P.sh; if (!sh) return; const on = P && P.sh === sh, b = sh.querySelector('[data-pl=play]'), i = on ? P.i : 0;
  b.innerHTML = on && !P.pause ? '⏸ وقفة' : on ? '▶ كمّل' : done ? '↻ شغّل تاني' : '▶ شغّل المشهد'; sh.classList.toggle('on', !!on);
  sh.querySelector('.pl-p i').style.width = on ? (i + 1) / P.a.length * 100 + '%' : done ? '100%' : '0'; sh.querySelector('.pl-n').textContent = SND.note;
}
function control(sh, w) {
  const on = P && P.sh === sh;
  if (w === 'snd') { SND.on = !SND.on; document.querySelectorAll('[data-pl=snd]').forEach(b => { b.setAttribute('aria-pressed', SND.on); b.textContent = SND.on ? '🔊 الصوت' : '🔇 صامت' }); voiceNote(); if (on) { const p = P; p.stop && p.stop(); p.stop = null; if (!p.pause) show(p.i); else p.again = true } return }
  if (w === 'src') { SND.src = useC() ? 'd' : 'c'; store('cma-voice', SND.src); srcText(); voiceNote(); if (on) { const p = P; p.stop && p.stop(); p.stop = null; p.pause = false; show(p.i) } else ui(sh); return }
  if (w === 'play') {
    if (on) { const p = P; p.pause = !p.pause; if (p.pause) { if (p.c && p.stop) TTS.pause().catch(() => 0); else { p.stop && p.stop(); p.stop = null } mouth(0, 0); ui() } else if (p.c && p.stop && !p.again) { TTS.resume().catch(() => 0); ui() } else { p.again = false; show(p.i) } return }
    endScene(); P = { sh, a: scene(sh), i: 0, pause: false }; const p = P;
    if (SND.on && !FA && !useC() && synth && !arV().length) { p.a.forEach((s, k) => s.el.classList.toggle('hid', k > 0)); const t = setTimeout(() => { if (P === p) { voiceNote(); show(0) } }, 700); p.stop = () => clearTimeout(t); ui() } else { voiceNote(); show(0) } return
  }
  if (on) { P.pause = false; P.again = false; show(w === 'next' ? P.i + 1 : Math.max(0, P.i - 1)) }
}
const voiceNote = () => { const v = arV(); SND.note = !SND.on || FA || useC() ? '' : !v.length ? 'مفيش صوت عربي على جهازك، فالمشهد هيمشي بالكتابة. جرّب متصفح Edge.' : !/EG/i.test(v[0].lang) ? 'صوت جهازك عربي بس مش مصري. متصفح Edge فيه صوت مصري.' : '' };
const srcText = () => document.querySelectorAll('[data-pl=src]').forEach(b => { b.textContent = useC() ? 'صوت الجهاز' : 'صوت Claude'; b.hidden = !bothV() });
const playBar = () => `<div class="pl"><button type="button" class="go" data-pl="play">▶ شغّل المشهد</button><button type="button" data-pl="prev">السابق</button><button type="button" data-pl="next">التالي</button><button type="button" data-pl="snd" aria-pressed="${SND.on}">${SND.on ? '🔊 الصوت' : '🔇 صامت'}</button><button type="button" data-pl="src" ${bothV() ? '' : 'hidden'}>${useC() ? 'صوت الجهاز' : 'صوت Claude'}</button><span class="pl-p"><i></i></span><span class="pl-n" role="status"></span></div>`;

/* ── wiring ── */
let one = null;
function talkTo(el, who, text) { if (P) { P.pause = true; P.again = true; P.stop && P.stop(); P.stop = null; ui() } one && one(); mouth(el, 1); one = (useC() ? sayC : say)(who, text, () => { mouth(0, 0); one = null }) }
document.addEventListener('click', e => {
  const c = e.target.closest('[data-pl]'); if (c) { one && one(); one = null; return control(c.closest('.sh'), c.dataset.pl) }
  const g = e.target.closest('[data-gc]');
  if (g) { const el = g.closest('[data-game]'), G = GAME[el.dataset.game], D = el.dataset, k = +(D.n || 0); if (g.dataset.gc === 'again') { D.n = 0; D.ok = 0; D.miss = ''; return gameDraw(el) }
    const it = G.i[k], ok = +g.dataset.gc === it[1]; if (ok) { if (D.miss !== '1') D.ok = +(D.ok || 0) + 1; D.miss = ''; D.n = k + 1; gameDraw(el, 'صح. ' + it[2], 'happy'); const b = el.querySelector('[data-gc]'); b && b.focus({ preventScroll: true }) } else { D.miss = '1'; g.disabled = true; g.classList.add('no'); el.querySelector('.lab-s p').textContent = 'مش دي. فكّر تاني.'; el.querySelector('.fc').className = 'fc sad' } return }
  const f = e.target.closest('.sh-say>div'); if (f) { const sh = f.closest('.sh'), i = [...f.parentNode.children].indexOf(f) + 1, y = SAY[sh.dataset.id][i]; return talkTo(f, y[0], y[1]) }
  const h = e.target.closest('.sh-x'); if (h) return talkTo(h, 'm', EXPL[h.closest('.sh').dataset.id]);
  const d = e.target.closest('.sh-d'); if (d) drawIn(d);
});
document.addEventListener('input', e => { const l = e.target.closest('[data-lab]'); if (l) labDraw(l) });
addEventListener('hashchange', () => { endScene(); one && one(); one = null; mouth(0, 0) });
document.addEventListener('visibilitychange', () => { if (document.hidden && P && !P.pause) control(P.sh, 'play') });
const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { seen.unobserve(e.target); if (!P) drawIn(e.target) } }), { threshold: .35 });
const wire = () => { document.querySelectorAll('.sh:not([data-w])').forEach(s => { s.dataset.w = 1; s.querySelectorAll('[data-lab]').forEach(labDraw); s.querySelectorAll('[data-game]').forEach(g => gameDraw(g)); seen.observe(s.querySelector('.sh-d')) }) };
new MutationObserver(wire).observe(document.documentElement, { childList: true, subtree: true });
