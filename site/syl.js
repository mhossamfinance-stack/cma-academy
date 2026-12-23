// Official syllabus areas (IMA learning outcomes, effective September 2024), with every question placed in one area.
sec('1D.1', 7, () => q('1D1', 'A cost that contains both a fixed part and a part that changes with activity is', 'a mixed cost', 'زي فاتورة الموبايل.', 'a sunk cost', 'ماضية.', 'a joint cost', 'مشتركة.', 'a step cost', 'بتطلع سلالم.'));
sec('1B.6', 14, () => q('1B3', 'A lender asks for projected statements for the next three years. Which budget output answers this best?', 'Pro forma financial statements', 'قوائم متوقعة.', 'Direct labor budget', 'تشغيلي.', 'Sales commission report', 'فعلي.', 'Bank reconciliation', 'رقابة.'));
sec('2B.4', 0, () => q('2B3', 'A company earns a gross margin of 40% and turns inventory over twice a year. A rival earns 20% and turns it over six times. This shows that', 'margin and turnover must be judged together', 'هامش قليل ودوران عالي ممكن يكسب أكتر.', 'the first company is always better', 'مش بالضرورة.', 'turnover has no effect on profit', 'ليه أثر.', 'the rival must be losing money', 'لأ.'));
const SYL = { 1: [
  ['1A.1', 'القوائم المالية والتجميع والتقرير المتكامل', 'Financial statements'], ['1A.2', 'الاعتراف والقياس والتقييم', 'Recognition, measurement, valuation'],
  ['1B.1', 'التخطيط الاستراتيجي', 'Strategic planning'], ['1B.2', 'مفاهيم الموازنة', 'Budgeting concepts'], ['1B.3', 'أساليب التنبؤ', 'Forecasting techniques'], ['1B.4', 'طرق إعداد الموازنة', 'Budget methodologies'], ['1B.5', 'خطة الربح السنوية والجداول', 'Annual profit plan'], ['1B.6', 'القوائم التقديرية', 'Top-level planning'],
  ['1C.1', 'التكلفة والانحرافات', 'Cost and variance measures'], ['1C.2', 'مراكز المسؤولية والقطاعات', 'Responsibility centers'], ['1C.3', 'مقاييس الأداء', 'Performance measures'],
  ['1D.1', 'مفاهيم القياس', 'Measurement concepts'], ['1D.2', 'أنظمة التكاليف', 'Costing systems'], ['1D.3', 'الأعباء', 'Overhead costs'], ['1D.4', 'سلسلة الإمداد', 'Supply chain management'], ['1D.5', 'تحسين العمليات', 'Business process improvement'],
  ['1E.1', 'الحوكمة والمخاطر والالتزام', 'Governance, risk, compliance'], ['1E.2', 'رقابة الأنظمة والأمن', 'System controls and security'],
  ['1F.1', 'أنظمة المعلومات', 'Information systems'], ['1F.2', 'حوكمة البيانات', 'Data governance'], ['1F.3', 'التحول التقني للمالية', 'Technology-enabled transformation'], ['1F.4', 'تحليل البيانات', 'Data analytics']],
 2: [
  ['2A.1', 'التحليل الأساسي للقوائم', 'Basic statement analysis'], ['2A.2', 'النسب المالية', 'Financial ratios'], ['2A.3', 'تحليل الربحية', 'Profitability analysis'], ['2A.4', 'مواضيع خاصة', 'Special issues'],
  ['2B.1', 'العائد والمخاطرة', 'Risk and return'], ['2B.2', 'التمويل طويل الأجل', 'Long-term financial management'], ['2B.3', 'تدبير رأس المال', 'Raising capital'], ['2B.4', 'رأس المال العامل', 'Working capital'], ['2B.5', 'إعادة هيكلة الشركات', 'Corporate restructuring'], ['2B.6', 'التمويل الدولي', 'International finance'],
  ['2C.1', 'التكلفة والحجم والربح', 'Cost-volume-profit analysis'], ['2C.2', 'التحليل الحدي', 'Marginal analysis'], ['2C.3', 'التسعير', 'Pricing'],
  ['2D.1', 'مخاطر المؤسسة', 'Enterprise risk'], ['2E.1', 'خطوات الاستثمار الرأسمالي', 'Capital budgeting process'], ['2E.2', 'طرق تقييم الاستثمار', 'Investment analysis methods'],
  ['2F.1', 'أخلاقيات الأعمال', 'Business ethics'], ['2F.2', 'أخلاقيات المحاسب الإداري', 'Ethics for professionals'], ['2F.3', 'أخلاقيات المؤسسة', 'Ethics for the organization']] };
{ const T = { '1A2': '1A.2', '1A3': '1A.2', '1C1': '1C.1', '1C2': '1C.2', '1C3': '1C.3', '1D1': '1D.1', '1D2': '1D.2', '1E1': '1E.1', '1E2': '1E.2', '2B1': '2B.1', '2B3': '2B.4', '2C1': '2C.1', '2C2': '2C.2', '2C3': '2C.3', '2D1': '2D.1', '2E1': '2E.1', '2E2': '2E.2' };
  const rule = (b, s) => { const k = KU[b.id], h = r => r.test(s); switch (b.u) {
    case '1A1': return h(/stock dividend|treasury|reacquir|comprehensive income\?|discontinued/i) ? '1A.2' : '1A.1';
    case '1A4': return k === 5 ? '1A.2' : '1A.1';
    case '1B1': return h(/regress|learning curve|expected value|smoothing|forecast|trend|seasonal|probab|perfect (information|forecast)|multicollin|correlat|time series|sensitivity/i) ? '1B.3' : '1B.1';
    case '1B2': return h(/zero-based|rolling|continuous|flexible|activity-based|incremental|project budget|kaizen|batch|static budget/i) ? '1B.4' : '1B.2';
    case '1B3': return h(/pro forma|external financing|percentage-of-sales|projected net income|payout/i) ? '1B.6' : '1B.5';
    case '1D3': return k === 9 ? '1D.3' : k === 10 ? '1D.4' : '1D.5';
    case '1F1': return h(/robotic|RPA|automat|blockchain|cloud|as a service|smart contract|artificial|machine learning|training data|systems development|service organization|self-executing/i) ? '1F.3' : h(/governance|steward|owner|retention|retain|purg|cleans|COBIT|COSO|life cycle|quality of customer|destruction|litigation|capital letters|formats/i) ? '1F.2' : '1F.1';
    case '1F2': return h(/conversion|old system|new system|cutover|agile|user acceptance|test(ing)? in which|employees who will use/i) ? '1F.3' : '1F.4';
    case '2A1': return h(/common-size|horizontal|base year|percentage of/i) ? '2A.1' : '2A.2';
    case '2A2': return h(/return on|margin|sustainable growth|equity multiplier/i) ? '2A.3' : '2A.2';
    case '2A3': return '2A.4';
    case '2B2': return h(/underwrit|public offering|dividend policy|repurchas/i) ? '2B.3' : '2B.2';
    case '2B4': return h(/euro|£|pound|currency|export|import|foreign|interest rate parity|nonpayment/i) ? '2B.6' : '2B.5';
    case '2F1': return '2F.2';
    case '2F2': return h(/triangle|deserve|debts|skimming|recorded\. This scheme|another customer|lapping|vacation|fictitious|distributors|Asset misapp|reserves|kick|detected by|sworn|attention/i) ? '2F.1' : '2F.3';
    default: return T[b.u] } };
  BANK.forEach(b => { if (!LO[b.id]) LO[b.id] = rule(b, b.make(a => a).s) }) }
