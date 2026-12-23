/* ============================================================
   ORTHOMEDCA — Interactive Catalog, Clinical Explorer,
   Quote Inquiry Builder & Bilingual EN/AR RTL Engine
   ============================================================ */

const PRODUCTS = [
  {
    id: 'answer-ii-475',
    category: 'threaded',
    code: 'P/N 147501 · 155001',
    img: 'assets/answer-anchor.jpg',
    en: {
      cat: 'Threaded Suture Anchor',
      name: 'ICONN Answer II (4.75mm & 5.5mm)',
      short: 'Sterile PEEK threaded suture anchor cleared for soft tissue reattachment in shoulder, foot, and ankle procedures.',
      desc: 'The ICONN Answer II Suture Anchor System is engineered from medical-grade PEEK polymer and supplied gamma-sterilized for reliable tendon-to-bone fixation. Cleared under FDA 510(k) K181680 as a Class II nondegradable soft tissue fixation fastener.',
      material: 'Medical-Grade PEEK',
      sizes: '4.75×16mm / 5.5×16mm',
      sterility: 'Gamma-Irradiated (Single-Use)',
      fda: '510(k) K181680 · Code MBI',
      indications: 'Shoulder: Rotator Cuff Repair, Biceps Tenodesis. Foot & Ankle: Lateral Stabilization, Medial Stabilization, Achilles Tendon Repair, Hallux Valgus Reconstruction, Midfoot Reconstruction, Metatarsal Ligament Repair.'
    },
    ar: {
      cat: 'مرساة خياطة ملولبة',
      name: 'ICONN Answer II (مقاس 4.75 و 5.5 مم)',
      short: 'مرساة خياطة طبية ملولبة من مادة PEEK معتمدة لإعادة تثبيت الأنسجة الرخوة في جراحات الكتف والقدم والكاحل.',
      desc: 'تم تصميم نظام ICONN Answer II من بوليمر PEEK الطبي ويُورَّد معقمًا بأشعة جاما لتوفير تثبيت موثوق للأوتار بالعظام. معتمد من هيئة الغذاء والدواء الأمريكية (FDA) برقم 510(k) K181680.',
      material: 'PEEK طبي عالي الجودة',
      sizes: '4.75×16 مم / 5.5×16 مم',
      sterility: 'معقم بأشعة جاما (استخدام واحد)',
      fda: '510(k) K181680 · كود MBI',
      indications: 'الكتف: إصلاح الكفة المدورة، تثبيت وتر العضلة ذات الرأسين. القدم والكاحل: التثبيت الجانبي والإنسي، إصلاح وتر العرقوب (أخيل)، إعادة بناء إبهام القدم، وإصلاح أربطة مشط القدم.'
    }
  },
  {
    id: 'answer-ii-65',
    category: 'threaded',
    code: 'P/N 165001',
    img: 'assets/hero-implants.jpg',
    en: {
      cat: 'Threaded Suture Anchor',
      name: 'ICONN Answer II (6.5mm)',
      short: 'Large-diameter 6.5mm anchor option in the Answer II platform for robust soft-tissue fixation in cancellous bone.',
      desc: 'Designed to extend the Answer II platform for osteopenic bone or demanding tendon repairs requiring increased pullout purchase. Listed in the FDA GUDID database (UDI 00860419000271) with full lot-level traceability.',
      material: 'Non-Bioabsorbable Implant',
      sizes: '6.5mm Diameter',
      sterility: 'Sterile · Single-Use (Rx)',
      fda: 'GUDID 00860419000271',
      indications: 'Arthroscopic or open soft tissue-to-bone reattachment procedures where higher-diameter cancellous purchase is indicated by the surgeon.'
    },
    ar: {
      cat: 'مرساة خياطة ملولبة',
      name: 'ICONN Answer II (مقاس 6.5 مم)',
      short: 'خيار بقطر كبير 6.5 مم ضمن منصة Answer II لتثبيت أقوى للأنسجة الرخوة في العظم الإسفنجي.',
      desc: 'مصمم لتعزيز ثبات التثبيت في الحالات التي تتطلب مقاومة شد أعلى أو في حالات ضعف كثافة العظام. مسجل في قاعدة بيانات FDA GUDID برقم UDI 00860419000271 مع تتبع كامل لكل تشغيلة.',
      material: 'زرعة غير قابلة للامتصاص',
      sizes: 'قطر 6.5 مم',
      sterility: 'معقم · استخدام واحد (Rx)',
      fda: 'GUDID 00860419000271',
      indications: 'إجراءات إعادة تثبيت الأنسجة الرخوة بالعظام بالمنظار أو الجراحة المفتوحة عندما يوصي الجراح بقطر تثبيت أكبر.'
    }
  },
  {
    id: 'revolution-65',
    category: 'knotless',
    code: 'MODEL 365000',
    img: 'assets/knotless-anchor.jpg',
    en: {
      cat: 'Knotless Anchor System',
      name: 'ICONN Revolution 6.5mm Knotless',
      short: 'Modern knotless soft-tissue suture anchor engineered for streamlined arthroscopic and open ligament/tendon fixation.',
      desc: 'The ICONN Revolution 6.5mm Knotless Suture Anchor streamlines operating room workflow by eliminating arthroscopic knot-tying steps. Registered with full UDI tracking (DI 00860016070004, published July 2026) and supplied in commercial packs of 6.',
      material: 'Non-Bioabsorbable (GMDN 45062)',
      sizes: '6.5mm Knotless Design',
      sterility: 'Sterile · Box of 6 Units',
      fda: 'GUDID 00860016070004',
      indications: 'Indicated for arthroscopic or open surgical attachment of tendons, ligaments, and soft tissue to bone in demanding repair constructs.'
    },
    ar: {
      cat: 'مرساة بدون عقد',
      name: 'ICONN Revolution 6.5 مم بدون عقد',
      short: 'مرساة متطورة بدون عقد لتسريع وتبسيط إجراءات تثبيت الأوتار والأربطة بالمنظار أو الجراحة المفتوحة.',
      desc: 'يعمل نظام ICONN Revolution بدون عقد مقاس 6.5 مم على توفير وقت غرفة العمليات عبر الاستغناء عن خطوات عقد الخيوط بالمنظار. مسجل في FDA GUDID برقم DI 00860016070004 ويتوفر في عبوات تجارية من 6 وحدات.',
      material: 'غير قابل للامتصاص (GMDN 45062)',
      sizes: '6.5 مم بتصميم بدون عقد',
      sterility: 'معقم · عبوة 6 وحدات',
      fda: 'GUDID 00860016070004',
      indications: 'تثبيت الأوتار والأربطة والأنسجة الرخوة بالعظام في جراحات المناظير أو الجراحات المفتوحة.'
    }
  },
  {
    id: 'square-25',
    category: 'small-joint',
    code: 'P/N 125000',
    img: 'assets/small-joint-anchor.jpg',
    en: {
      cat: 'Small Joint & Labral Anchor',
      name: 'ICONN Square 2.5mm Suture Anchor',
      short: 'Compact PEEK anchor (Solvay Zeniva® ZA-500) supporting knotted or knotless fixation across hip, shoulder, and small joints.',
      desc: 'Measuring 2.5mm × 7.95mm, the ICONN Square Suture Anchor delivers low-profile cortical and subcortical fixation with minimal bone removal. Suitable for labral, capsular, and extremity ligament repairs using either knotted or knotless technique.',
      material: 'Solvay Zeniva® ZA-500 PEEK',
      sizes: '2.5mm × 7.95mm',
      sterility: 'Gamma-Irradiated (Single-Use)',
      fda: 'GUDID 00860419000226',
      indications: 'Hip: Capsule Repair, Acetabular Labrum. Shoulder: Bankart, SLAP, Capsular Stabilization, AC Separation, Deltoid, Rotator Cuff. Also indicated for Foot/Ankle, Elbow, Wrist, Hand, and Knee.'
    },
    ar: {
      cat: 'مرساة مفاصل صغيرة والشفة المفصلية',
      name: 'ICONN Square مقاس 2.5 مم',
      short: 'مرساة مدمجة من بوليمر Solvay Zeniva® ZA-500 PEEK تدعم التثبيت بعقد أو بدون عقد لمفاصل الورك والكتف والمفاصل الصغيرة.',
      desc: 'بأبعاد 2.5 × 7.95 مم، توفر مرساة ICONN Square تثبيتًا دقيقًا بأقل إزالة ممكنة للعظم، ومناسبة لإصلاح الشفة المفصلية والمحفظة وأربطة الأطراف.',
      material: 'PEEK (Solvay Zeniva® ZA-500)',
      sizes: '2.5 مم × 7.95 مم',
      sterility: 'معقم بأشعة جاما (استخدام واحد)',
      fda: 'GUDID 00860419000226',
      indications: 'الورك: إصلاح المحفظة وشفة الحق. الكتف: إصلاح بانكارت و SLAP وعدم استقرار الكتف. كما تستخدم في القدم والكاحل والمرفق والرسغ واليد والركبة.'
    }
  },
  {
    id: 'square-obturators',
    category: 'instruments',
    code: 'P/N 225005 · 225006',
    img: 'assets/instrument-tray.jpg',
    en: {
      cat: 'Surgical Instrumentation',
      name: 'ICONN Square Obturators (Sharp & Blunt)',
      short: 'Precision manual orthopedic surgical obturators engineered for dedicated cannula placement with the Square Anchor System.',
      desc: 'Includes both ICONN Square Sharp Obturator (P/N 225005) and ICONN Square Blunt Obturator (P/N 225006), manufactured to tight surgical tolerances and supplied non-sterile for validated hospital steam autoclave reprocessing.',
      material: 'Surgical Stainless Steel',
      sizes: 'Sharp (225005) / Blunt (225006)',
      sterility: 'Non-Sterile · Autoclavable',
      fda: 'FDA Device Listed · Birmingham, AL',
      indications: 'Manual orthopedic portal preparation and guide positioning during arthroscopic suture anchor deployment.'
    },
    ar: {
      cat: 'أدوات جراحية',
      name: 'موسعات ICONN Square (حاد وغير حاد)',
      short: 'أدوات جراحية يدوية دقيقة لتجهيز القنوات واستخدامها مع نظام مراسي ICONN Square.',
      desc: 'يشمل كلًا من الموسع الحاد (225005) وغير الحاد (225006)، مصنوعة وفق معايير جراحية دقيقة وتُورَّد غير معقمة لإعادة التعقيم بالبخار (الأوتوكلاف) داخل المستشفى.',
      material: 'ستانلس ستيل جراحي',
      sizes: 'حاد (225005) / غير حاد (225006)',
      sterility: 'غير معقم · قابل للتعقيم بالأوتوكلاف',
      fda: 'مدرج في هيئة الغذاء والدواء FDA',
      indications: 'تجهيز المنافذ الجراحية وتوجيه الأدلة أثناء زراعة مراسي الخياطة بالمنظار.'
    }
  },
  {
    id: 'answer-tray',
    category: 'instruments',
    code: 'P/N 200001 · 200002',
    img: 'assets/instrument-tray.jpg',
    en: {
      cat: 'Sterilization System',
      name: 'ICONN Answer Instrument Tray & Lid',
      short: 'Organized surgical sterilization tray with protective lid designed to house and protect Answer II manual instruments.',
      desc: 'Built for efficient hospital CSSD workflow and validated steam sterilization cycles when wrapped in FDA-cleared sterilization wrap. Clearly organized layout supports rapid pre-operative inspection for wear and readiness.',
      material: 'Anodized Aluminum & Steel',
      sizes: 'Tray (200001) & Lid (200002)',
      sterility: 'Reusable · Validated Autoclave',
      fda: 'IFU Validated System',
      indications: 'Organization, protection, cleaning, and steam sterilization of ICONN Answer II instrumentation in hospital sterile processing departments.'
    },
    ar: {
      cat: 'نظام حفظ وتعقيم',
      name: 'صينية أدوات ICONN Answer مع الغطاء',
      short: 'صينية تعقيم جراحية منظمة مع غطاء واقٍ لحفظ وحماية أدوات نظام Answer II.',
      desc: 'مصممة لتسهيل العمل في أقسام التعقيم المركزي بالمستشفيات وفق دورات تعقيم بالبخار معتمدة، مع سهولة فحص الأدوات قبل الجراحة.',
      material: 'ألومنيوم مؤكسد وستانلس ستيل',
      sizes: 'الصينية (200001) والغطاء (200002)',
      sterility: 'قابل لإعادة الاستخدام والتعقيم',
      fda: 'معتمد وفق دليل الاستخدام IFU',
      indications: 'تنظيم وحماية وتنظيف وتعقيم أدوات ICONN Answer II داخل أقسام التعقيم بالمستشفيات.'
    }
  }
];

// Additional ICONN products: [id, category, name, Arabic name, description, Arabic description, material, sizes]
[
['tt-28','all-suture','ICONN TetherTight 2.8mm All-Suture Anchor','مرساة ICONN TetherTight 2.8 مم كاملة الخيوط','All-suture anchor for rotator cuff repair.','مرساة كاملة الخيوط لإصلاح الكفة المدورة.','','2.8mm'],
['tt-18','all-suture','ICONN TetherTight 1.8mm All-Suture Anchor','مرساة ICONN TetherTight 1.8 مم كاملة الخيوط','All-suture anchor for labral repair, pre-loaded with 1.5mm TetherTape. Straight or curved instruments.','مرساة كاملة الخيوط لإصلاح الشفة المفصلية، محملة مسبقًا بشريط TetherTape مقاس 1.5 مم.','100% UHMWPE','1.8mm'],
['sq-kl','knotless','ICONN Square Knotless Suture Anchor','مرساة ICONN Square بدون عقد','Knotless anchor for labral repair with a leading eyelet for fine-tuned tensioning.','مرساة بدون عقد لإصلاح الشفة المفصلية مع فتحة أمامية لضبط الشد بدقة.','Zeniva® PEEK','2.5 × 12mm'],
['orthobutton','acl','ICONN OrthoButton','زر ICONN OrthoButton','Cortical fixation button for ACL reconstruction, with closed or adjustable loop.','زر تثبيت قشري لإعادة بناء الرباط الصليبي الأمامي بحلقة مغلقة أو قابلة للتعديل.','Titanium · UHMWPE','Closed loop 15/20/25/30mm · Adjustable'],
['fiberfix','acl','ICONN FiberFix Biocomposite Interference Screw','برغي ICONN FiberFix التداخلي','Biocomposite interference screw for ACL reconstruction.','برغي تداخلي مركب حيوي لإعادة بناء الرباط الصليبي الأمامي.','Biocomposite',''],
['switchblade','acl','ICONN SwitchBlade Inverted Drill','مثقاب ICONN SwitchBlade العكسي','Inverted drill for ACL reconstruction.','مثقاب عكسي لإعادة بناء الرباط الصليبي الأمامي.','',''],
['mongoose','accessories','ICONN Mongoose Suture Passer','ممرر الخيوط ICONN Mongoose','Arthroscopic suture passer.','أداة تمرير الخيوط بالمنظار.','',''],
['lasso','accessories','ICONN Suture Lasso','ICONN Suture Lasso','Suture shuttling instrument.','أداة لنقل الخيوط.','',''],
['cannula','accessories','ICONN Disposable Cannula','قنية ICONN أحادية الاستخدام','Disposable arthroscopic cannula.','قنية منظار أحادية الاستخدام.','',''],
['soft-cannula','accessories','ICONN Access Soft Cannula','القنية المرنة ICONN Access','Soft access cannula for soft tissue repair.','قنية مرنة للوصول أثناء إصلاح الأنسجة الرخوة.','',''],
['shavers','accessories','ICONN Shavers and Burrs','شفرات ورؤوس حفر ICONN','Arthroscopic shavers and burrs.','شفرات كشط ورؤوس حفر للمنظار.','',''],
['hs-fiber','sutures','ICONN HS Fiber Sutures & TetherTape','خيوط ICONN HS Fiber وشريط TetherTape','High-strength sutures and tape.','خيوط وأشرطة عالية القوة.','','']
].forEach(([id, category, name, arName, desc, arDesc, material, sizes]) => {
  const make = (cat, n, d, ask) => ({ cat, name: n, short: d, desc: d, indications: d,
    material: material || ask, sizes: sizes || ask, sterility: ask, fda: ask });
  const labels = { 'all-suture': ['All-Suture Anchor', 'مرساة كاملة الخيوط'], knotless: ['Knotless Anchor', 'مرساة بدون عقد'],
    acl: ['ACL Reconstruction', 'الرباط الصليبي الأمامي'], meniscal: ['Meniscal Repair', 'إصلاح الغضروف الهلالي'],
    accessories: ['Accessories', 'ملحقات'], sutures: ['Sutures & Tape', 'خيوط وأشرطة'] }[category];
  PRODUCTS.push({ id, category, code: 'ICONN', img: 'assets/orthomedca-emblem.png',
    en: make(labels[0], name, desc, 'On request'), ar: make(labels[1], arName, arDesc, 'عند الطلب') });
});

// Photos and part numbers from ICONN literature
Object.entries({'answer-ii-475':['answer'],'answer-ii-65':['answer'],'revolution-65':['revolution','P/N 350000 · 355000'],'square-25':['square','P/N 125000'],
'answer-tray':['tray'],'tt-28':['tt28'],'sq-kl':['knotless','P/N 125000K'],'fiberfix':['fiberfix','P/N 90723-1 – 91030-1'],
'mongoose':['mongoose','STS-ART-400 – 403'],'hs-fiber':['sutures','HSe · HS · TTBL'],'lasso':[,'S36-3005-T · 3006-T'],
'orthobutton':[,'OBCL-TI · OBAL-80-TI']}).forEach(([id,[img,code]])=>{
  const p=PRODUCTS.find(x=>x.id===id); if(img)p.img=`assets/p-${img}.jpg`; if(code)p.code=code; });
PRODUCTS.find(x=>x.code&&x.img.includes('instrument-tray')&&x.id!=='answer-tray').img='assets/p-obturator.jpg';
{ const r=PRODUCTS.find(x=>x.id==='revolution-65');
  const set=(o,name,desc,ind)=>Object.assign(o,{name,short:desc,desc,indications:ind,material:'PEEK',sizes:'4.75 × 24mm / 5.5 × 24mm'});
  set(r.en,'ICONN Revolution Knotless (4.75mm & 5.5mm)','Screw-in, self-punching knotless PEEK anchor with a vented body; takes up to 8 suture/tape tails.','Primarily lateral row rotator cuff repair.');
  set(r.ar,'ICONN Revolution بدون عقد (4.75 و 5.5 مم)','مرساة PEEK بدون عقد تُثبت باللف وذاتية الثقب بجسم مهوّى، وتتسع حتى 8 أطراف خيوط أو أشرطة.','إصلاح الكفة المدورة، خاصة الصف الجانبي.');
  r.en.fda=r.ar.fda='510(k) K182264'; }

// ICONN official photos
Object.entries({'answer-ii-475': 'answer', 'answer-ii-65': 'answer', 'revolution-65': 'revolution', 'tt-28': 'tt28', 'square-25': 'square', 'sq-kl': 'knotless', 'tt-18': 'tt18', 'mongoose': 'mongoose', 'lasso': 'lasso', 'cannula': 'cannula', 'soft-cannula': 'soft', 'shavers': 'shavers', 'orthobutton': 'button', 'fiberfix': 'fiberfix', 'switchblade': 'switchblade', 'hs-fiber': 'sutures'}).forEach(([id,f])=>{ const p=PRODUCTS.find(x=>x.id===id); if(p) p.img=`assets/q-${f}.jpg`; else console.warn(id); });

// 2026 ICONN catalog: photos, part numbers, sizes
Object.entries({orthobutton:'button','hs-fiber':'sutures',mongoose:'mongoose',cannula:'cannula','soft-cannula':'soft'}).forEach(([id,f])=>{ PRODUCTS.find(x=>x.id===id).img=`assets/r-${f}.jpg`; });
[['revolution-65','P/N 350000 · 355000 · 365000','4.75 / 5.5 / 6.5mm'],['tt-18','P/N 418000'],['tt-28','P/N 428000'],
['mongoose','STS-ART-403 · 435'],['cannula','P/N 86572 · 88572','6.5 / 8.5mm × 72mm'],['soft-cannula','MS-430620S – 431050S','6mm × 20mm · 8mm × 20/40/60mm · 10mm × 20/50mm'],
['shavers','MS-4140 – 4147'],['switchblade','MS-3119-01 – 04','6 / 7 / 8 / 9mm'],['fiberfix','P/N 90723-1 – 91030-1','7–10mm × 23/30mm']
].forEach(([id,code,sizes])=>{ const p=PRODUCTS.find(x=>x.id===id); p.code=code; if(sizes) p.en.sizes=p.ar.sizes=sizes; });
{ const r=PRODUCTS.find(x=>x.id==='revolution-65');
  r.en.name='ICONN Revolution Knotless (4.75, 5.5 & 6.5mm)'; r.ar.name='ICONN Revolution بدون عقد (4.75 و 5.5 و 6.5 مم)'; }
['tt-18','tt-28'].forEach(id=>{ const p=PRODUCTS.find(x=>x.id===id); p.en.name+=' (Coming soon)'; p.ar.name+=' (قريباً)'; });

const CLINICAL_AREAS = [
  {
    id: 'shoulder',
    img: 'assets/answer-anchor.jpg',
    systems: ['answer-ii-475', 'answer-ii-65', 'revolution-65', 'square-25'],
    en: {
      tabTitle: 'Shoulder Arthroscopy',
      tabSub: 'Rotator cuff, Bankart & SLAP',
      title: 'Comprehensive Shoulder Reconstruction',
      desc: 'From high-load rotator cuff constructs to low-profile glenoid labral repair, ORTHOMEDCA supplies matched ICONN anchors across single-row, double-row, and knotless techniques.',
      indications: [
        'Rotator Cuff Repairs',
        'Biceps Tenodesis',
        'Bankart Labral Repair',
        'SLAP Lesion Repair',
        'Anterior Shoulder Instability',
        'AC Separation Repair'
      ]
    },
    ar: {
      tabTitle: 'مناظير الكتف',
      tabSub: 'الكفة المدورة وبانكارت و SLAP',
      title: 'حلول متكاملة لإعادة بناء مفصل الكتف',
      desc: 'من إصلاحات الكفة المدورة ذات الشد العالي إلى تثبيت شفة الحق المنخفض البروز، توفر ORTHOMEDCA مراسي ICONN المناسبة لتقنيات الصف الواحد أو المزدوج وبدون عقد.',
      indications: [
        'إصلاح الكفة المدورة',
        'تثبيت وتر العضلة ذات الرأسين',
        'إصلاح تمزق بانكارت',
        'إصلاح آفة SLAP',
        'عدم استقرار الكتف الأمامي',
        'إصلاح انفصال المفصل الأخرمي الترقوي'
      ]
    }
  },
  {
    id: 'foot-ankle',
    img: 'assets/hero-implants.jpg',
    systems: ['answer-ii-475', 'square-25'],
    en: {
      tabTitle: 'Foot & Ankle',
      tabSub: 'Achilles & ligament repair',
      title: 'Stable Soft-Tissue Fixation for Foot & Ankle',
      desc: 'FDA-cleared ICONN PEEK anchors provide consistent fixation strength for tendon reattachment and stabilization across trauma and reconstructive foot and ankle procedures.',
      indications: [
        'Achilles Tendon Repair',
        'Lateral Stabilization',
        'Medial Stabilization',
        'Hallux Valgus Reconstruction',
        'Midfoot Reconstruction',
        'Metatarsal Ligament Repair'
      ]
    },
    ar: {
      tabTitle: 'القدم والكاحل',
      tabSub: 'وتر العرقوب وتثبيت الأربطة',
      title: 'تثبيت مستقر للأنسجة الرخوة في القدم والكاحل',
      desc: 'توفر مراسي ICONN PEEK المعتمدة من FDA قوة تثبيت متسقة لإعادة توصيل الأوتار وتثبيت الأربطة في جراحات الإصابات وإعادة البناء.',
      indications: [
        'إصلاح وتر العرقوب (أخيل)',
        'التثبيت الجانبي للكاحل',
        'التثبيت الإنسي للكاحل',
        'إعادة بناء إبهام القدم الأروح',
        'إعادة بناء منتصف القدم',
        'إصلاح أربطة مشط القدم'
      ]
    }
  },
  {
    id: 'hip',
    img: 'assets/small-joint-anchor.jpg',
    systems: ['square-25', 'square-obturators'],
    en: {
      tabTitle: 'Hip Preservation',
      tabSub: 'Acetabular labrum & capsule',
      title: 'Precision Low-Profile Hip Fixation',
      desc: 'The compact 2.5mm Square Anchor System combined with dedicated sharp and blunt obturators supports controlled portal access and secure labral fixation with minimal bone removal.',
      indications: [
        'Acetabular Labrum Reattachment',
        'Hip Capsule Repair',
        'Minimal Bone Removal',
        'Knotted or Knotless Option'
      ]
    },
    ar: {
      tabTitle: 'الحفاظ على مفصل الورك',
      tabSub: 'شفة الحق والمحفظة المفصلية',
      title: 'تثبيت دقيق منخفض البروز لمفصل الورك',
      desc: 'يوفر نظام Square المدمج مقاس 2.5 مم مع الموسعات الحادة وغير الحادة وصولًا متحكمًا وتثبيتًا آمنًا للشفة المفصلية مع أقل إزالة للعظم.',
      indications: [
        'إعادة تثبيت شفة الحق',
        'إصلاح محفظة مفصل الورك',
        'أقل إزالة ممكنة للعظم',
        'خيار بعقد أو بدون عقد'
      ]
    }
  },
  {
    id: 'upper-knee',
    img: 'assets/knotless-anchor.jpg',
    systems: ['square-25', 'revolution-65', 'answer-tray'],
    en: {
      tabTitle: 'Elbow, Wrist, Hand & Knee',
      tabSub: 'Multi-joint soft tissue fixation',
      title: 'Versatile Multi-Joint Orthopedic Reach',
      desc: 'Standardize operating room inventories across specialties with ICONN soft tissue fixation anchors cleared for use across the elbow, wrist, hand, and knee.',
      indications: [
        'Elbow Ligament Repair',
        'Wrist Capsular Fixation',
        'Hand Tendon Reattachment',
        'Knee Soft-Tissue Attachment'
      ]
    },
    ar: {
      tabTitle: 'المرفق والرسغ واليد والركبة',
      tabSub: 'تثبيت الأنسجة لعدة مفاصل',
      title: 'مرونة شاملة لمختلف التخصصات العظمية',
      desc: 'يساعد توحيد المخزون داخل غرفة العمليات باستخدام مراسي ICONN المعتمدة لمفاصل المرفق والرسغ واليد والركبة على خفض التكلفة ورفع الكفاءة.',
      indications: [
        'إصلاح أربطة المرفق',
        'تثبيت محفظة الرسغ',
        'إعادة تثبيت أوتار اليد',
        'تثبيت الأنسجة الرخوة بالركبة'
      ]
    }
  }
];

const I18N = {
  en: {
    brandSub: 'Beyond Borders',
    navProducts: 'Products',
    navClinical: 'Clinical Areas',
    navPartner: 'ICONN USA',
    navQuality: 'Regulatory',
    navContact: 'Contact',
    navQuote: 'Quote List',
    heroKicker: 'ORTHOMEDCA · BEYOND BORDERS · EGYPT',
    heroTitle: 'Precision American Orthopedic Implants for Egyptian Surgical Care',
    heroLead: 'ORTHOMEDCA imports and distributes FDA-cleared soft-tissue fixation systems and arthroscopic instrumentation from ICONN Orthopedics (Birmingham, Alabama, USA) — delivering trusted clinical performance to hospitals and orthopedic surgeons across Egypt.',
    heroCtaExplore: 'Explore Implants',
    heroCtaQuote: 'Request Hospital Quote',
    meta1Title: 'Made in USA',
    meta1Sub: 'Birmingham, Alabama',
    meta2Title: 'FDA 510(k) Cleared',
    meta3Title: 'Nationwide Supply',
    meta3Sub: 'Cairo, Alex & Upper Egypt',
    captionTitle: 'FDA Inspection: NAI',
    captionSub: 'Clean Record · Sep 2025',
    trust1Title: 'Award-Winning U.S. Maker',
    trust1Sub: "2023 Alabama Governor's Trade Excellence Award",
    trust2Title: 'Sterile Lot Traceability',
    trust2Sub: 'Gamma-irradiated implants with full UDI tracking',
    trust3Title: 'Accessible Value',
    trust3Sub: "American implant quality aligned for Egypt's hospitals",
    trust4Title: 'OR & Case Coverage',
    trust4Sub: 'Dedicated rep support & instrumentation sets',
    prodEyebrow: 'Product Portfolio',
    prodTitle: 'ICONN Orthopedics Implant Systems',
    prodLead: 'Verified, FDA-registered soft tissue fixation anchors and reusable surgical instrument sets distributed by ORTHOMEDCA across Egypt.',
    filterAll: 'All Systems',
    filterThreaded: 'Threaded Anchors',
    filterKnotless: 'Knotless Anchors',
    filterSmallJoint: 'Small Joint',
    filterInstruments: 'Instrumentation',
    filterAllSuture: 'All-Suture',
    filterAcl: 'ACL',
    filterMeniscal: 'Meniscal',
    filterAccessories: 'Accessories',
    filterSutures: 'Sutures',
    searchPlaceholder: 'Search P/N, size, or indication…',
    specMaterial: 'Material',
    specSize: 'Size / Model',
    btnSpecs: 'Specifications',
    btnAddQuote: '+ Quote',
    btnAdded: '✓ Added',
    noResults: 'No matching systems found. Try another keyword or reset filters.',
    clinEyebrow: 'Clinical Applications',
    clinTitle: 'Solutions Matched by Anatomical Region',
    clinLead: 'Select an anatomical area to review cleared surgical indications and compatible ICONN fixation systems available through ORTHOMEDCA.',
    clinMatchedLabel: 'Recommended ICONN Systems',
    clinCta: 'Inquire for This Specialty',
    partEyebrow: 'Egypt × USA Partnership',
    partTitle: 'Built for Surgeons Who Refuse to Compromise on Quality or Cost',
    partLead: 'Based in Birmingham, Alabama, ICONN Orthopedics designs and manufactures modern orthopedic fixation devices in the United States specifically to give high-growth international healthcare systems tier-one American performance at sustainable pricing. ORTHOMEDCA brings this portfolio directly to Egypt with dependable local logistics and clinical support.',
    fp1Title: 'Direct Import & Cold/Sterile Integrity',
    fp1Desc: 'End-to-end customs clearance, controlled warehouse storage in Egypt, and complete lot traceability from Birmingham to the operating room.',
    fp2Title: 'Hospital Procurement & Tender Readiness',
    fp2Desc: 'Structured supply programs for private hospitals, university medical centers, military/public tenders, and specialized sports-medicine clinics.',
    fp3Title: 'Instrumentation Trays & Technical Support',
    fp3Desc: 'Dedicated ICONN Answer & Square surgical trays, IFU/reprocessing guides, and on-call product specialists for orthopedic surgical teams.',
    qualEyebrow: 'Regulatory & Quality Assurance',
    qualTitle: 'Transparent Documentation You Can Audit',
    qualLead: 'Every implant supplied by ORTHOMEDCA is backed by published U.S. FDA device records, sterilization validation standards, and production-level UDI tracking.',
    reg1Title: 'FDA 510(k) Cleared',
    reg1Desc: 'Class II Orthopedic Devices — Product Code MBI (Fastener, Fixation, Nondegradable, Soft Tissue), including Answer II clearance K181680.',
    reg2Title: 'Validated Sterility',
    reg2Desc: 'Gamma-irradiated single-use implants verified non-pyrogenic with strict endotoxin (<0.05 EU/device) and bioburden controls.',
    reg3Title: 'Full Traceability',
    reg3Desc: 'Every package carries a Unique Device Identifier tracking lot/batch, serial, manufacturing date, and expiration date for hospital audits.',
    reg4Title: 'Technical Dossier Ready',
    reg4Desc: 'Request complete IFUs, sterilization certificates, material datasheets, and current Egyptian regulatory documentation for hospital onboarding.',
    inspTitle: 'ICONN Orthopedics, LLC — FDA Establishment Inspection Record (FEI 3010887276)',
    inspSub: 'Three consecutive published inspections classified No Action Indicated (NAI) with zero posted citations.',
    contEyebrow: 'Contact ORTHOMEDCA',
    contTitle: 'Request Pricing, Catalogs, or OR Support in Egypt',
    contLead: 'Reach our medical distribution team for hospital quotations, tender documentation, surgical tray bookings, or distributor inquiries across Egypt.',
    infoAddrLabel: 'Head Office — Egypt',
    infoAddrValue: 'Cairo, Egypt',
    infoEmailLabel: 'Sales & Tenders Email',
    infoPhoneLabel: 'Phone & WhatsApp Business',
    infoHoursLabel: 'Business Hours',
    infoHoursValue: 'Sun – Thu: 9:00 AM – 5:00 PM EET (24/7 urgent OR support)',
    coverageTitle: 'Distribution Coverage Across Egypt',
    cityCairo: 'Greater Cairo',
    cityGiza: 'Giza & 6th October',
    cityAlex: 'Alexandria',
    cityMansoura: 'Mansoura & Delta',
    cityTanta: 'Tanta',
    cityAssiut: 'Assiut & Upper Egypt',
    formTitle: 'Hospital & Surgeon Inquiry Form',
    formSub: 'Select any implants above to attach them automatically to your quotation request.',
    formSelectedLabel: 'Selected Systems',
    formClear: 'Clear all',
    formNoSelection: 'No specific items selected yet — general inquiry.',
    fieldName: 'Full Name / Dr.',
    fieldOrg: 'Hospital / Clinic',
    fieldEmail: 'Work Email',
    fieldPhone: 'Phone / WhatsApp',
    fieldCity: 'Governorate / City',
    fieldType: 'Inquiry Type',
    fieldNotes: 'Procedure Volume / Notes',
    formSubmit: 'Prepare Inquiry Request',
    formEmailBtn: 'Open in Email Client',
    footerDesc: 'Dedicated Egyptian importer and distributor of U.S.-manufactured ICONN Orthopedics soft-tissue fixation systems and arthroscopic instruments.',
    footerNavTitle: 'Navigation',
    footerSysTitle: 'Featured Systems',
    footerContactTitle: 'Connect',
    footerQuoteLink: 'Request a Quotation',
    footerEgypt: 'Cairo, Arab Republic of Egypt',
    footerRights: 'All rights reserved.',
    rxNotice: 'Rx Only · For Licensed Healthcare Professionals',
    modalIndTitle: 'Cleared Indications',
    modalAdd: 'Add to Quote List',
    modalRemove: 'Remove from Quote List',
    modalGoQuote: 'Go to Quote Form',
    toastAdded: 'Added to quote list:',
    toastRemoved: 'Removed from quote list:',
    toastCleared: 'Quote list cleared.',
    formSuccessMsg: 'Inquiry prepared for {org}. Click "Open in Email Client" to send directly to m.selim@orthomedca.com.'
  },
  ar: {
    brandSub: 'بلا حدود · Beyond Borders',
    navProducts: 'المنتجات',
    navClinical: 'المجالات السريرية',
    navPartner: 'ICONN أمريكا',
    navQuality: 'الجودة والاعتماد',
    navContact: 'تواصل معنا',
    navQuote: 'قائمة الطلب',
    heroKicker: 'أورثوميدكا · بلا حدود · مصر',
    heroTitle: 'زرعات جراحة العظام الأمريكية الدقيقة للرعاية الجراحية في مصر',
    heroLead: 'تقوم شركة ORTHOMEDCA باستيراد وتوزيع أنظمة تثبيت الأنسجة الرخوة وأدوات المناظير المعتمدة من FDA من شركة ICONN Orthopedics (برمنغهام، ألاباما، الولايات المتحدة) لتقديم أداء سريري موثوق للمستشفيات وجراحي العظام في مصر.',
    heroCtaExplore: 'استعرض الزرعات',
    heroCtaQuote: 'اطلب عرض سعر للمستشفى',
    meta1Title: 'صنع في أمريكا',
    meta1Sub: 'برمنغهام، ألاباما',
    meta2Title: 'معتمد FDA 510(k)',
    meta3Title: 'توريد لجميع المحافظات',
    meta3Sub: 'القاهرة والإسكندرية والصعيد',
    captionTitle: 'تفتيش FDA: NAI',
    captionSub: 'سجل نظيف · سبتمبر 2025',
    trust1Title: 'مُصنِّع أمريكي حائز على جوائز',
    trust1Sub: 'جائزة حاكم ألاباما للتميز التجاري 2023',
    trust2Title: 'تتبع كامل للتشغيلات المعقمة',
    trust2Sub: 'تعقيم بأشعة جاما مع نظام التتبع UDI',
    trust3Title: 'قيمة سعرية مدروسة',
    trust3Sub: 'جودة أمريكية تناسب ميزانيات المستشفيات في مصر',
    trust4Title: 'تغطية غرف العمليات',
    trust4Sub: 'دعم فني متخصص وأطقم أدوات جاهزة',
    prodEyebrow: 'باقة المنتجات',
    prodTitle: 'أنظمة زرعات ICONN Orthopedics',
    prodLead: 'مراسي تثبيت الأنسجة الرخوة المسجلة والمعتمدة من FDA وأطقم الأدوات الجراحية القابلة للتعقيم، الموزعة عبر ORTHOMEDCA في مصر.',
    filterAll: 'جميع الأنظمة',
    filterThreaded: 'مراسي ملولبة',
    filterKnotless: 'مراسي بدون عقد',
    filterSmallJoint: 'مفاصل صغيرة',
    filterInstruments: 'الأدوات الجراحية',
    filterAllSuture: 'كاملة الخيوط',
    filterAcl: 'الرباط الصليبي',
    filterMeniscal: 'الغضروف الهلالي',
    filterAccessories: 'ملحقات',
    filterSutures: 'الخيوط',
    searchPlaceholder: 'ابحث برقم القطعة أو المقاس أو الاستخدام…',
    specMaterial: 'المادة',
    specSize: 'المقاس / الموديل',
    btnSpecs: 'المواصفات',
    btnAddQuote: '+ أضف للطلب',
    btnAdded: '✓ تم الإضافة',
    noResults: 'لا توجد نتائج مطابقة. جرّب كلمة أخرى أو أعد ضبط التصفية.',
    clinEyebrow: 'التطبيقات السريرية',
    clinTitle: 'حلول مصنفة حسب المنطقة التشريحية',
    clinLead: 'اختر المنطقة التشريحية لاستعراض الاستخدامات الجراحية المعتمدة وأنظمة ICONN المتوافقة المتاحة عبر ORTHOMEDCA.',
    clinMatchedLabel: 'أنظمة ICONN الموصى بها',
    clinCta: 'استفسر عن هذا التخصص',
    partEyebrow: 'شراكة مصر × الولايات المتحدة',
    partTitle: 'مصممة للجراحين الذين لا يتنازلون عن الجودة أو التكلفة العادلة',
    partLead: 'تعمل شركة ICONN Orthopedics في برمنغهام بولاية ألاباما على تصميم وتصنيع أجهزة تثبيت العظام الحديثة داخل الولايات المتحدة لتوفير جودة أمريكية متقدمة بأسعار مستدامة للأسواق الدولية. وتنقل ORTHOMEDCA هذه المنظومة مباشرة إلى مصر بدعم لوجستي وفني موثوق.',
    fp1Title: 'استيراد مباشر وسلامة سلسلة التعقيم',
    fp1Desc: 'تخليص جمركي متكامل، تخزين مراقب داخل مصر، وتتبع دقيق لكل تشغيلة من المصنع الأمريكي حتى غرفة العمليات.',
    fp2Title: 'جاهزية لتعاقدات ومناقصات المستشفيات',
    fp2Desc: 'برامج توريد مرنة للمستشفيات الخاصة، والمستشفيات الجامعية، والمناقصات الحكومية، ومراكز الطب الرياضي.',
    fp3Title: 'صواني الأدوات والدعم الفني بالعمليات',
    fp3Desc: 'صواني أدوات ICONN Answer و Square، وأدلة الاستخدام والتعقيم، وأخصائيو دعم فني لفرق الجراحة.',
    qualEyebrow: 'الجودة والشؤون التنظيمية',
    qualTitle: 'وثائق شفافة قابلة للمراجعة والتدقيق',
    qualLead: 'كل زرعة تورّدها ORTHOMEDCA مدعومة بسجلات FDA الأمريكية المنشورة، ومعايير التحقق من التعقيم، ونظام التتبع UDI.',
    reg1Title: 'معتمد من FDA 510(k)',
    reg1Desc: 'أجهزة عظام من الفئة الثانية — كود المنتج MBI، بما في ذلك اعتماد Answer II برقم K181680.',
    reg2Title: 'تعقيم موثق ومعتمد',
    reg2Desc: 'زرعات للاستخدام الواحد معقمة بأشعة جاما، خالية من البيروجينات وبحدود ميكروبية صارمة (<0.05 EU/device).',
    reg3Title: 'تتبع رقمي كامل UDI',
    reg3Desc: 'تحمل كل عبوة معرفًا فريدًا لتتبع التشغيلة والرقم التسلسلي وتاريخ الإنتاج والانتهاء.',
    reg4Title: 'ملف فني متكامل جاهز',
    reg4Desc: 'اطلب أدلة الاستخدام IFU، وشهادات التعقيم، وبيانات المواد، ووثائق التسجيل اللازمة لاعتماد المستشفيات في مصر.',
    inspTitle: 'ICONN Orthopedics, LLC — سجل تفتيش FDA للمنشأة (FEI 3010887276)',
    inspSub: 'ثلاث عمليات تفتيش متتالية بنتيجة NAI (لا توجد ملاحظات أو إجراءات مطلوبة).',
    contEyebrow: 'تواصل مع ORTHOMEDCA',
    contTitle: 'اطلب الأسعار أو الكتالوج أو دعم العمليات في مصر',
    contLead: 'تواصل مع فريق التوزيع الطبي لدينا لعروض أسعار المستشفيات وملفات المناقصات وحجز أطقم الأدوات أو شراكات التوزيع في مصر.',
    infoAddrLabel: 'المقر الرئيسي — مصر',
    infoAddrValue: 'القاهرة، مصر',
    infoEmailLabel: 'بريد المبيعات والمناقصات',
    infoPhoneLabel: 'الهاتف وواتساب للأعمال',
    infoHoursLabel: 'مواعيد العمل',
    infoHoursValue: 'الأحد – الخميس: 9:00 صباحًا – 5:00 مساءً (دعم طارئ للعمليات)',
    coverageTitle: 'نطاق التوزيع داخل مصر',
    cityCairo: 'القاهرة الكبرى',
    cityGiza: 'الجيزة و6 أكتوبر',
    cityAlex: 'الإسكندرية',
    cityMansoura: 'المنصورة والدلتا',
    cityTanta: 'طنطا',
    cityAssiut: 'أسيوط والصعيد',
    formTitle: 'نموذج طلب عرض سعر للمستشفيات والجراحين',
    formSub: 'اختر أي نظام من الكتالوج لإضافته تلقائيًا إلى طلب عرض السعر.',
    formSelectedLabel: 'الأنظمة المختارة',
    formClear: 'مسح الكل',
    formNoSelection: 'لم يتم اختيار أصناف محددة بعد — استفسار عام.',
    fieldName: 'الاسم الكامل / د.',
    fieldOrg: 'المستشفى / المركز الطبي',
    fieldEmail: 'البريد الإلكتروني الرسمي',
    fieldPhone: 'الهاتف / واتساب',
    fieldCity: 'المحافظة / المدينة',
    fieldType: 'نوع الطلب',
    fieldNotes: 'الكمية المتوقعة / ملاحظات',
    formSubmit: 'تجهيز طلب الاستفسار',
    formEmailBtn: 'فتح عبر البريد الإلكتروني',
    footerDesc: 'شركة مصرية متخصصة في استيراد وتوزيع أنظمة تثبيت الأنسجة الرخوة وأدوات المناظير من شركة ICONN Orthopedics الأمريكية.',
    footerNavTitle: 'التنقل',
    footerSysTitle: 'أبرز الأنظمة',
    footerContactTitle: 'التواصل',
    footerQuoteLink: 'طلب عرض سعر',
    footerEgypt: 'القاهرة، جمهورية مصر العربية',
    footerRights: 'جميع الحقوق محفوظة.',
    rxNotice: 'يُصرف بوصفة طبية فقط · لمقدمي الرعاية الصحية المرخصين',
    modalIndTitle: 'دواعي الاستخدام المعتمدة',
    modalAdd: 'أضف إلى قائمة الطلب',
    modalRemove: 'إزالة من قائمة الطلب',
    modalGoQuote: 'الانتقال إلى نموذج الطلب',
    toastAdded: 'تمت الإضافة لقائمة الطلب:',
    toastRemoved: 'تمت الإزالة من قائمة الطلب:',
    toastCleared: 'تم مسح قائمة الطلب.',
    formSuccessMsg: 'تم تجهيز الطلب لصالح {org}. اضغط على "فتح عبر البريد الإلكتروني" لإرساله مباشرة إلى m.selim@orthomedca.com.'
  }
};

// State
let currentLang = 'en';
let currentFilter = 'all';
let searchQuery = '';
let activeClinicalId = 'shoulder';
let quoteList = [];
let activeModalId = null;

// DOM Refs
const productsGrid = document.getElementById('productsGrid');
const clinicalTabs = document.getElementById('clinicalTabs');
const clinicalPanel = document.getElementById('clinicalPanel');
const quoteCount = document.getElementById('quoteCount');
const selectedItemsChips = document.getElementById('selectedItemsChips');
const clearQuoteBtn = document.getElementById('clearQuoteBtn');
const productModal = document.getElementById('productModal');
const toastEl = document.getElementById('toast');
const siteHeader = document.getElementById('siteHeader');
const productSearch = document.getElementById('productSearch');
const langToggle = document.getElementById('langToggle');
const langLabel = document.getElementById('langLabel');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');
const quoteForm = document.getElementById('quoteForm');
const mailtoFallback = document.getElementById('mailtoFallback');
const formSuccess = document.getElementById('formSuccess');

let toastTimer = null;
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

function t(key) {
  return I18N[currentLang][key] || I18N.en[key] || key;
}

// Language switcher (LTR <-> RTL)
function applyLanguage(lang) {
  currentLang = lang;
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === 'ar' ? 'rtl' : 'ltr';
  langLabel.textContent = lang === 'en' ? 'العربية' : 'English';

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (I18N[lang][key]) {
      el.textContent = I18N[lang][key];
    }
  });

  productSearch.placeholder = t('searchPlaceholder');

  renderProducts();
  renderClinical();
  renderQuoteSelection();
  if (activeModalId) openModal(activeModalId);
}

// Render product cards
function renderProducts() {
  const q = searchQuery.trim().toLowerCase();
  const filtered = PRODUCTS.filter((p) => {
    const matchesCat = currentFilter === 'all' || p.category === currentFilter;
    const text = [
      p.code,
      p.en.name, p.en.short, p.en.indications, p.en.material, p.en.sizes,
      p.ar.name, p.ar.short, p.ar.indications
    ].join(' ').toLowerCase();
    return matchesCat && (!q || text.includes(q));
  });

  if (!filtered.length) {
    productsGrid.innerHTML = `<div class="empty-state">${t('noResults')}</div>`;
    return;
  }

  productsGrid.innerHTML = filtered.map((p) => {
    const copy = p[currentLang];
    const inQuote = quoteList.includes(p.id);
    return `
      <article class="product-card" data-product-id="${p.id}">
        <div class="product-card-img">
          <img src="${p.img}" alt="${copy.name}" />
          <span class="product-code-tag">${p.code}</span>
        </div>
        <div class="product-card-body">
          <span class="product-cat">${copy.cat}</span>
          <h3>${copy.name}</h3>
          <p>${copy.short}</p>
          <div class="product-specs-row">
            <div class="spec-mini">
              <span>${t('specMaterial')}</span>
              <strong>${copy.material}</strong>
            </div>
            <div class="spec-mini">
              <span>${t('specSize')}</span>
              <strong>${copy.sizes}</strong>
            </div>
          </div>
          <div class="product-card-actions">
            <button type="button" class="btn btn-secondary btn-sm" data-open-modal="${p.id}">${t('btnSpecs')}</button>
            <button type="button" class="btn ${inQuote ? 'btn-accent' : 'btn-primary'} btn-sm" data-toggle-quote="${p.id}">
              ${inQuote ? t('btnAdded') : t('btnAddQuote')}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// Render clinical explorer
function renderClinical() {
  clinicalTabs.innerHTML = CLINICAL_AREAS.map((area) => {
    const c = area[currentLang];
    const isActive = area.id === activeClinicalId;
    return `
      <button type="button" class="clinical-tab ${isActive ? 'active' : ''}" data-clinical="${area.id}" role="tab" aria-selected="${isActive}">
        <strong>${c.tabTitle}</strong>
        <span>${c.tabSub}</span>
      </button>
    `;
  }).join('');

  const active = CLINICAL_AREAS.find((a) => a.id === activeClinicalId) || CLINICAL_AREAS[0];
  const copy = active[currentLang];
  const checkSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;

  const chipsHtml = active.systems.map((sysId) => {
    const prod = PRODUCTS.find((p) => p.id === sysId);
    if (!prod) return '';
    return `<button type="button" class="matched-chip" data-open-modal="${prod.id}">${prod[currentLang].name}</button>`;
  }).join('');

  clinicalPanel.innerHTML = `
    <div class="clinical-panel-content">
      <h3>${copy.title}</h3>
      <p>${copy.desc}</p>
      <ul class="indications-list">
        ${copy.indications.map((item) => `<li>${checkSvg}<span>${item}</span></li>`).join('')}
      </ul>
      <span class="clinical-match-label">${t('clinMatchedLabel')}</span>
      <div class="matched-systems">${chipsHtml}</div>
      <a href="#contact" class="btn btn-primary btn-sm" data-inquire-area="${active.id}">${t('clinCta')}</a>
    </div>
    <div class="clinical-panel-media">
      <img src="${active.img}" alt="${copy.title}" />
    </div>
  `;
}

// Quote list state
function toggleQuoteItem(id) {
  const prod = PRODUCTS.find((p) => p.id === id);
  if (!prod) return;
  const idx = quoteList.indexOf(id);
  if (idx > -1) {
    quoteList.splice(idx, 1);
    showToast(`${t('toastRemoved')} ${prod[currentLang].name}`);
  } else {
    quoteList.push(id);
    showToast(`${t('toastAdded')} ${prod[currentLang].name}`);
  }
  renderProducts();
  renderQuoteSelection();
  updateMailtoLink();
  if (activeModalId === id) {
    const modalAddBtn = document.getElementById('modalAddBtn');
    const inQuote = quoteList.includes(id);
    modalAddBtn.textContent = inQuote ? t('modalRemove') : t('modalAdd');
    modalAddBtn.className = `btn ${inQuote ? 'btn-accent' : 'btn-primary'}`;
  }
}

function renderQuoteSelection() {
  quoteCount.textContent = String(quoteList.length);
  if (!quoteList.length) {
    clearQuoteBtn.style.display = 'none';
    selectedItemsChips.innerHTML = `<span style="font-size:13px;color:var(--text-tertiary);">${t('formNoSelection')}</span>`;
    return;
  }
  clearQuoteBtn.style.display = 'inline';
  selectedItemsChips.innerHTML = quoteList.map((id) => {
    const p = PRODUCTS.find((item) => item.id === id);
    if (!p) return '';
    return `
      <span class="selected-chip">
        <span>${p[currentLang].name}</span>
        <button type="button" data-remove-quote="${id}" aria-label="Remove ${p[currentLang].name}">×</button>
      </span>
    `;
  }).join('');
}

// Product Specification Modal
function openModal(id) {
  const prod = PRODUCTS.find((p) => p.id === id);
  if (!prod) return;
  activeModalId = id;
  const copy = prod[currentLang];

  document.getElementById('modalImg').src = prod.img;
  document.getElementById('modalImg').alt = copy.name;
  document.getElementById('modalCat').textContent = `${copy.cat} · ${prod.code}`;
  document.getElementById('modalTitle').textContent = copy.name;
  document.getElementById('modalDesc').textContent = copy.desc;

  const isAr = currentLang === 'ar';
  document.getElementById('modalSpecTable').innerHTML = `
    <tr><th>${isAr ? 'الشركة المصنعة' : 'Manufacturer'}</th><td>ICONN Orthopedics, LLC (USA)</td></tr>
    <tr><th>${isAr ? 'المادة' : 'Material'}</th><td>${copy.material}</td></tr>
    <tr><th>${isAr ? 'المقاسات / الأرقام' : 'Sizes / Models'}</th><td>${copy.sizes}</td></tr>
    <tr><th>${isAr ? 'التعقيم' : 'Sterility'}</th><td>${copy.sterility}</td></tr>
    <tr><th>${isAr ? 'الاعتماد' : 'FDA Reference'}</th><td class="mono">${copy.fda}</td></tr>
  `;

  document.getElementById('modalIndTitle').textContent = t('modalIndTitle');
  document.getElementById('modalIndText').textContent = copy.indications;

  const inQuote = quoteList.includes(id);
  const modalAddBtn = document.getElementById('modalAddBtn');
  modalAddBtn.textContent = inQuote ? t('modalRemove') : t('modalAdd');
  modalAddBtn.className = `btn ${inQuote ? 'btn-accent' : 'btn-primary'}`;
  modalAddBtn.onclick = () => toggleQuoteItem(id);

  const modalQuoteJump = document.getElementById('modalQuoteJump');
  modalQuoteJump.textContent = t('modalGoQuote');
  modalQuoteJump.onclick = () => closeModal();

  productModal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  productModal.classList.remove('open');
  document.body.style.overflow = '';
  activeModalId = null;
}

// Build mailto: link from current form values & selected products
function updateMailtoLink() {
  const name = document.getElementById('fullName').value.trim();
  const org = document.getElementById('organization').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const city = document.getElementById('city').value;
  const type = document.getElementById('inquiryType').value;
  const notes = document.getElementById('notes').value.trim();

  const itemsText = quoteList.length
    ? quoteList.map((id) => {
        const p = PRODUCTS.find((item) => item.id === id);
        return p ? `- ${p.en.name} (${p.code})` : '';
      }).join('\n')
    : '- General inquiry';

  const subject = `[OrthoMedca.com] ${type}${org ? ' — ' + org : ''}`;
  const body = [
    `Name: ${name || '(not provided)'}`,
    `Organization: ${org || '(not provided)'}`,
    `Email: ${email || '(not provided)'}`,
    `Phone/WhatsApp: ${phone || '(not provided)'}`,
    `City: ${city}`,
    `Inquiry Type: ${type}`,
    '',
    'Selected ICONN Systems:',
    itemsText,
    '',
    `Notes:\n${notes || '(none)'}`
  ].join('\n');

  mailtoFallback.href = `mailto:m.selim@orthomedca.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

// Event Listeners
document.addEventListener('click', (e) => {
  const filterBtn = e.target.closest('.filter-pill');
  if (filterBtn) {
    currentFilter = filterBtn.dataset.filter;
    document.querySelectorAll('.filter-pill').forEach((b) => b.classList.toggle('active', b === filterBtn));
    renderProducts();
    return;
  }

  const openBtn = e.target.closest('[data-open-modal]');
  if (openBtn) {
    openModal(openBtn.dataset.openModal);
    return;
  }

  const toggleBtn = e.target.closest('[data-toggle-quote]');
  if (toggleBtn) {
    toggleQuoteItem(toggleBtn.dataset.toggleQuote);
    return;
  }

  const removeBtn = e.target.closest('[data-remove-quote]');
  if (removeBtn) {
    toggleQuoteItem(removeBtn.dataset.removeQuote);
    return;
  }

  const clinBtn = e.target.closest('[data-clinical]');
  if (clinBtn) {
    activeClinicalId = clinBtn.dataset.clinical;
    renderClinical();
    return;
  }

  const inquireAreaBtn = e.target.closest('[data-inquire-area]');
  if (inquireAreaBtn) {
    const area = CLINICAL_AREAS.find((a) => a.id === inquireAreaBtn.dataset.inquireArea);
    if (area) {
      area.systems.forEach((sysId) => {
        if (!quoteList.includes(sysId)) quoteList.push(sysId);
      });
      renderProducts();
      renderQuoteSelection();
      updateMailtoLink();
    }
    return;
  }
});

productSearch.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

clearQuoteBtn.addEventListener('click', () => {
  quoteList = [];
  renderProducts();
  renderQuoteSelection();
  updateMailtoLink();
  showToast(t('toastCleared'));
});

langToggle.addEventListener('click', () => {
  applyLanguage(currentLang === 'en' ? 'ar' : 'en');
});

document.getElementById('modalClose').addEventListener('click', closeModal);
productModal.addEventListener('click', (e) => {
  if (e.target === productModal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && productModal.classList.contains('open')) closeModal();
});

// Mobile menu
mobileMenuBtn.addEventListener('click', () => {
  const isOpen = mobileNav.classList.toggle('open');
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
});
mobileNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileNav.classList.remove('open');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  });
});

// Header scroll shadow
window.addEventListener('scroll', () => {
  siteHeader.classList.toggle('scrolled', window.scrollY > 12);
}, { passive: true });

// Form handling
quoteForm.addEventListener('input', updateMailtoLink);
quoteForm.addEventListener('change', updateMailtoLink);
quoteForm.addEventListener('submit', (e) => {
  e.preventDefault();
  updateMailtoLink();
  const org = document.getElementById('organization').value.trim() || 'your hospital';
  formSuccess.textContent = t('formSuccessMsg').replace('{org}', org);
  formSuccess.classList.add('visible');
  formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

// Init
document.getElementById('year').textContent = String(new Date().getFullYear());
applyLanguage('en');
updateMailtoLink();
