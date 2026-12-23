// Dr. Mohamed Ismail's public YouTube lectures, linked per lesson (links only; videos stay on his channel). Checked 2026-12-23.
const VID = {
  '1A1': [['yr0594xAvpA', 'قائمة الدخل', '1:24:45'], ['zbJ_E0d2mqg', 'الأرباح المحتجزة', '25:38'], ['cyWjUgd_Y64', 'OCI', '48:26'], ['GSu-bE-yh8s', 'أسئلة على الدخل وOCI', '1:21:36'], ['PaeGf_Rk0P0', 'حقوق الملكية', '1:11:51'], ['3ye-wISGYY8', 'الميزانية', '1:22:20'], ['0nAPM7x0i28', 'أسئلة على الملكية والميزانية', '1:33:04'], ['gUXSFXYyFyQ', 'التدفقات النقدية', '1:11:22'], ['W2lfnuwMON8', 'أسئلة على التدفقات', '2:00:15']],
  '1A2': [['N9o26nJLtNE', 'النقدية والعملاء', '1:16:23']],
  '1A3': [['wzAcqZYcQV8', 'الضريبة المؤجلة', '46:09']],
  '1B1': [['q6bceoVv3LM', 'Correlation وRegression', '46:45'], ['5ZIaiyxItS8', 'Learning curve', '49:05'], ['jsWSOTYCPMo', 'Expected value', '40:14'], ['cTH9nsx84L4', 'Sensitivity analysis', '16:35']],
  '1C1': [['YJEJ7VAXp-8', 'Static وFlexible', '1:16:13'], ['ckydEpQW9sM', 'انحراف المواد', '34:04'], ['9OV0bzDzhKc', 'انحراف العمالة', '15:55'], ['5YZWAh2Uaqs', 'انحراف الأعباء', '37:26'], ['NNTUIadPS-0', 'انحراف المبيعات', '11:18'], ['gY3VfL_x5gw', 'أكتر من منتج', '52:45'], ['kxUEhB3IT_I', 'أكتر من مادة', '29:44']],
  '1C2': [['TTcgjJwJQSE', 'مراكز المسؤولية', '43:13']],
  '1D1': [['mgN88fkvkrc', 'مقدمة تصنيف التكاليف', '42:54'], ['WwLxbkJZ00c', 'التصنيف الوظيفي والتتبع', '44:04'], ['G2Jp_Cg20pU', 'سلوك التكلفة', '59:41'], ['Z0BUI0D4QCY', 'قياس التكلفة', '30:35'], ['jo3NYZcebso', 'باقي التصنيفات', '53:33'], ['9pmq1j18mT8', 'مستويات الطاقة', '23:48']],
  '1D2': [['8HM2uWyQfbQ', 'ABC', '1:33:11']],
  '1D3': [['VhVSDCvWqhU', 'تكلفة الجودة', '31:27'], ['HVEPd4oK-QU', 'Value chain', '1:36:51']],
  '1E2': [['hEOt0Lv2ftw', 'مقدمة رقابة الأنظمة', '36:54'], ['ZGbv-Cf6Hn8', 'التهديدات', '56:52'], ['GAENqHwYZrs', 'General controls', '1:07:19'], ['TyuZD43h99I', 'Application controls', '1:02:26'], ['wLpQ3Jt6EM8', 'رقابة الشبكات', '57:40'], ['zJSAm2mPXhw', 'النسخ والاستمرارية', '19:41']],
  '2A1': [['W_LoVIY3Ff8', 'التحليل الرأسي والأفقي', '44:26'], ['MLw6qdjHygE', 'نسب السيولة', '1:02:22']],
  '2A2': [['Zi6MAi2kNCw', 'تحليل الربحية', '22:48']],
  '2B2': [['r4t8sPIzEtA', 'WACC', '1:04:10'], ['6iR4tVOdhk8', 'حل أسئلة WACC', '2:24:23']],
  '2D1': [['Wy8Xy7fP_6k', 'إدارة المخاطر', '2:02:56'], ['wXNVWsVyNbs', 'COSO ERM 2017', '1:18:08']] };
// one revision video per exam domain
const REV = { '1A': ['RopH8SBBkbo', '3:58:16'], '1B': ['s49VwibegOw', '57:06'], '1C': ['-TxeR_Zy-eo', '54:22'], '1D': ['iOdSycRNrUA', '1:40:01'], '1E': ['s53gTYFqO24', '1:29:22'], '1F': ['iowLdOKEB1g', '32:36'], '2A': ['yuqGKaQVsmk', '1:06:47'], '2B': ['094Gch7Qms8', '2:17:00'], '2C': ['IEbyd0lJ2qM', '49:29'], '2D': ['RlwCTnNOOl4', '41:15'], '2E': ['gh90oyJLxlI', '30:05'], '2F': ['bA4z2Q6jMf4', '56:20'] };
const VPRE = { 1: [['y1kScQ19J5s', 'مقدمة CMA', '54:09'], ['gyZzCRo38cw', 'مقدمة Section A', '1:25:30'], ['RE9h1tHcwrk', 'أساسيات المحاسبة', '53:21'], ['WL4VEiTXSLI', 'مراجعة دورة سبتمبر وأكتوبر 2026', '54:58']], 2: [['tr0g34HmoDQ', 'مراجعة دورة يناير وفبراير 2025', '59:11']] };
const VMAT = [['https://www.youtube.com/@accountingbydr.mohamedisma6604', 'القناة على يوتيوب', 'كل المحاضرات المجانية'], ['https://www.youtube.com/playlist?list=PL7neydDO_pELMH85iv3eQXmQzMnPrPEeK', 'Process costing: شرح وحل أسئلة', 'فيديوهين، لدرس أنظمة التكاليف'], ['https://www.youtube.com/playlist?list=PL7neydDO_pEK9YD0adfz_e1NtE2K4ebVp', 'كورس المحاسبة الإدارية', '10 محاضرات، تأسيس قبل التكاليف والقرارات'], ['https://drive.google.com/file/d/1AGlsGt9YHFFpLZOAQHvc_uBqflftyqGX/view?usp=sharing', 'ملف PDF لكورس المحاسبة الإدارية', 'ناشره مع قائمة التشغيل على Google Drive'], ['https://nilewisect.com', 'منصة Nile Wise', 'موقعه الرسمي للكورسات الكاملة']];
// chapters of his public managerial accounting PDF that match a lesson: [title, printed page]
const VPDF = 'https://drive.google.com/file/d/1AGlsGt9YHFFpLZOAQHvc_uBqflftyqGX/view?usp=sharing', VCH = { '1D1': [['Cost concepts', 4], ['Income statement forms', 22]], '1B3': [['Budgeting', 86]], '2C1': [['Cost-Volume-Profit analysis', 33]], '2C2': [['Decision making', 60]] };
// YouTube cannot be framed inside claude.ai, so there the link opens YouTube; on any other web address the player opens in the site.
const CANPLAY = /^https?:$/.test(location.protocol) && !/claude|anthropic/i.test(location.hostname);
const VNEW = { l: [
  { id: 'ndnBKzFDwnc', t: 'احتفالية نتايج CMA سبتمبر/أكتوبر 2026: الناجحين بيحكوا', d: '47:28' },
  { id: 'QKLy3TfA8T0', t: 'طريقة حجز ودفع امتحان CMA من موقع IMA (2026)', d: '3:31' },
  { id: 'dJ0-9npIgUo', t: 'تغييرات امتحان CMA ونظام الـ CBQ الجديد', d: '15:07' }], at: '2026-12-23' };
const vEsc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'), vOk = x => x && /^[\w-]{11}$/.test(x.id) && x.t;
const VUI = (S, doms, DOM, dOf) => {
const vRow = ([id, t, d]) => `<li class="${S.read['v' + id] ? 'done' : ''}"><button class="vk" data-a="read" data-u="v${id}" aria-pressed="${!!S.read['v' + id]}" aria-label="شفت: ${t}">${S.read['v' + id] ? '✓' : ''}</button><a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener" data-v="${id}">${t}</a><span class="soft" dir="ltr">${d}</span></li>`;
const vPdf = u => (VCH[u] || []).map(([t, p]) => `<li><span class="vk pdf">PDF</span><a href="${VPDF}" target="_blank" rel="noopener">${t}</a><span class="soft">صفحة ${p}</span></li>`).join('');
const vBox = u => { const l = VID[u] || [], r = REV[u.slice(0, 2)], n = l.length; return `<details class="vids"><summary>فيديوهات د. محمد إسماعيل${n ? ` (${n})` : ''}</summary><ul>${l.map(vRow).join('')}${u === '1D2' ? '<li><span class="vk pdf">+</span><a href="' + VMAT[1][0] + '" target="_blank" rel="noopener">Process costing: شرح وحل أسئلة</a><span class="soft">فيديوهين</span></li>' : ''}${vPdf(u)}${vRow([r[0], 'مراجعة المجال كله', r[1]])}</ul>${n ? '' : '<p class="soft">مفيش محاضرة مجانية مخصوصة للدرس ده، فالمراجعة هي الأقرب.</p>'}</details>` };
const vPage = p => { const us = U.filter(u => u.id[0] == p), all = [...new Set([...VPRE[p], ...us.flatMap(u => VID[u.id] || []), ...Object.keys(REV).filter(d => d[0] == p).map(d => REV[d])].map(x => x[0]))], ok = all.filter(i => S.read['v' + i]).length;
  return `<div class="w pad"><h1>فيديوهات Part\u00a0${p}</h1><p style="margin-top:8px;max-width:46em">محاضرات د. محمد إسماعيل المجانية على يوتيوب، مترتبة على دروس الموقع. اضغط على الدايرة لما تخلص فيديو. شفت ${ok} من ${all.length}.</p>
  <section class="dm c5" style="margin-top:20px"><h2>${ic('play')}<span>جديد القناة<small>آخر متابعة: <bdi dir="ltr">${vEsc(VNEW.at)}</bdi></small></span></h2><ul class="vl">${VNEW.l.filter(x => vOk(x) && (!x.p || x.p == p)).slice(0, 12).map(x => vRow([x.id, vEsc(x.t), vEsc(x.d)])).join('')}</ul></section>
  <h2 style="margin:28px 0 4px">${p == 1 ? 'ابدأ هنا' : 'مراجعة عامة'}</h2><ul class="vl">${VPRE[p].map(vRow).join('')}</ul>
  ${doms(p).map(d => `<h2 style="margin:32px 0 4px">${DOM[d][0]}</h2><ul class="vl">${vRow([REV[d][0], '<b>مراجعة المجال كله</b>', REV[d][1]])}</ul>${us.filter(u => dOf(u.id) === d && (VID[u.id] || VCH[u.id])).map(u => `<h3 style="margin:16px 0 0"><a href="#u-${u.id.toLowerCase()}">${u.ar}</a></h3><ul class="vl">${(VID[u.id] || []).map(vRow).join('')}${vPdf(u.id)}</ul>`).join('')}`).join('')}
  <h2 style="margin:36px 0 4px">القناة والماتريال</h2>${VMAT.map(([u, t, d]) => `<div class="ex" style="padding:14px 0"><div><a href="${u}" target="_blank" rel="noopener"><b>${t}</b></a><p class="soft">${d}</p></div></div>`).join('')}
  <p class="soft" style="margin-top:20px;max-width:46em">الفيديوهات ملك صاحبها وبتفتح على يوتيوب. أغلب فيديوهات المراجعة عمرها حوالي سنتين، فلو فيها كلام عن شكل الامتحان القديم أو أسئلة المقال، اعتمد على الشكل الحالي في صفحة الامتحانات.</p></div>` };
return { vBox, vPage, vRow, vPdf } };

// Every click gets a way out: a player where YouTube may be framed, otherwise the link opens YouTube and this box offers it again plus a copy button.
document.addEventListener('click', e => { const a = e.target.closest('a[data-v]'); if (!a || e.ctrlKey || e.metaKey || a.closest('dialog')) return;
  const id = a.dataset.v, url = 'https://www.youtube.com/watch?v=' + id, d = document.createElement('dialog'); d.className = 'vp'; d.setAttribute('aria-label', 'مشغل الفيديو');
  d.innerHTML = `<h2></h2><section></section><p class="en" style="user-select:all;-webkit-user-select:all;overflow-wrap:anywhere;margin:0 0 14px">${url}</p><p class="row"><a class="btn pri" href="${url}" target="_blank" rel="noopener">افتح على يوتيوب</a><button type="button" data-c>انسخ الرابط</button><button type="button" data-x>إغلاق</button></p>`;
  const $d = q => d.querySelector(q), box = $d('section'); $d('h2').textContent = a.textContent;
  const outside = t => { box.innerHTML = '<p></p>'; box.firstChild.textContent = t };
  if (CANPLAY) { e.preventDefault(); box.innerHTML = `<div><iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" title="فيديو"></iframe></div><p class="soft">لو المشغل ماشتغلش، افتح الفيديو على يوتيوب من الزرار.</p>` }
  else outside('الفيديو بيفتح على يوتيوب في صفحة لوحده. لو مافتحش، دوس الزرار، أو انسخ الرابط والصقه في المتصفح.');
  const csp = v => { if (/youtube/.test(v.blockedURI)) outside('المشغل ممنوع جوه الصفحة دي. افتح الفيديو على يوتيوب من الزرار، أو انسخ الرابط والصقه في المتصفح.') };
  document.addEventListener('securitypolicyviolation', csp);
  $d('[data-c]').onclick = async ev => { const b = ev.currentTarget; try { await navigator.clipboard.writeText(url); b.textContent = 'اتنسخ ✓' } catch { getSelection().selectAllChildren($d('.en')); b.textContent = 'الرابط متحدد، انسخه' } };
  $d('[data-x]').onclick = () => d.close(); d.onclose = () => { document.removeEventListener('securitypolicyviolation', csp); d.remove() };
  addEventListener('hashchange', () => d.close(), { once: true }); document.body.append(d); d.showModal() });
