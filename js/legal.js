// Privacy policy and terms of use, English and Arabic. These are starting templates written to match what this
// site actually does today (no cookies, no analytics, the contact form only opens WhatsApp). They are not legal
// advice: the owner should have them reviewed and fill in every [bracketed] detail before relying on them.
// Shape: LEGAL[page][lang] = { title, updated, intro, sections: [{ h, p: [] }] }
const WA = '+201559287757';

export const LEGAL = {
  privacy: {
    en: {
      title: 'Privacy policy',
      updated: 'Last updated: [date]',
      intro: 'This policy explains what information this website collects, why, and the choices you have. It covers this website only. Data inside our products, once you use them, is handled under your agreement with us.',
      sections: [
        { h: 'Who we are', p: [`Trova org, operated by [legal company name], commercial registration [number], [address]. You can reach us on WhatsApp at ${WA} or by email at [email].`] },
        { h: 'What we collect', p: [
          'Contact form: your name, and if you choose, your mobile number, the product you are interested in and a message. The website does not store these. When you press Send, your WhatsApp opens with a prepared message, and nothing reaches us until you send it there.',
          'Sign-up page: your email and password, sent directly to the Trova program to create your account. The website itself does not store them. If you continue with Google instead, Google gives the program your email address, and no password.',
          'Language choice: your browser remembers whether you picked English or Arabic, stored only on your device (local storage).',
          'Technical logs: our hosting provider keeps standard server logs (such as IP address, browser type and the page requested) for security and to keep the site running.',
          'We use no cookies, no analytics, no advertising trackers and no embedded third-party content on this website.',
        ] },
        { h: 'Why we use it', p: ['To answer you, arrange a demo and follow up on your request. We rely on your consent, which you give by ticking the box on the form and sending the message, and on taking steps you asked for before a possible contract.', 'When you sign up, we use your email and password to create your account, send you the confirmation email and run the program for you.'] },
        { h: 'Who receives it', p: [
          'WhatsApp (Meta) carries the messages you send us, under its own terms and privacy policy, and may process them outside your country.',
          'Our hosting provider (Vercel) serves the website and keeps its logs, and may also do so outside your country.',
          'Sign-up details go to the Trova program, which runs on Vercel (web), Render (server) and Neon (database), and sends its emails through Resend. They may process them outside your country. Your password is stored only as a one-way hash, not as text.',
          'We do not sell your information or share it for advertising.',
        ] },
        { h: 'How long we keep it', p: ['We keep your messages for as long as we need them to answer and follow up on your request, and no longer than [24 months] unless you become a customer or the law requires longer.', 'We keep your account details while the account exists, or until you ask us to delete it, unless the law requires longer.'] },
        { h: 'Your rights', p: [
          'You can ask to see the information we hold about you, correct it, delete it, or withdraw your consent at any time, by messaging us on WhatsApp or email. We will answer within [30] days.',
          'If you are in Saudi Arabia, the Personal Data Protection Law applies and you can complain to the Saudi Data and AI Authority (SDAIA). If you are in Egypt, Law No. 151 of 2020 applies and you can complain to the Personal Data Protection Centre.',
        ] },
        { h: 'Cookies', p: ['This website sets no cookies. The only thing stored on your device is your language choice, which you can clear from your browser settings at any time. If we ever add analytics or other cookies, we will ask for your permission first and update this policy.'] },
        { h: 'Children', p: ['This website is meant for organizations and adults. We do not knowingly collect information from anyone under 18.'] },
        { h: 'Changes', p: ['We may update this policy. The date at the top shows the latest version.'] },
      ],
    },
    ar: {
      title: 'سياسة الخصوصية',
      updated: 'آخر تحديث: [التاريخ]',
      intro: 'توضح هذه السياسة المعلومات التي يجمعها هذا الموقع، وسبب جمعها، والخيارات المتاحة لك. وهي تخص هذا الموقع فقط، أما البيانات داخل منتجاتنا عند استخدامها فتخضع للاتفاق المبرم بيننا وبينك.',
      sections: [
        { h: 'من نحن', p: [`Trova org، ويديرها [الاسم القانوني للشركة]، سجل تجاري رقم [الرقم]، العنوان [العنوان]. يمكنك التواصل معنا عبر واتساب على ${WA} أو عبر البريد الإلكتروني [البريد].`] },
        { h: 'ما الذي نجمعه', p: [
          'نموذج التواصل: اسمك، وإن أردت رقم جوالك والمنتج الذي يهمك ورسالتك. لا يحفظ الموقع هذه البيانات، فعند الضغط على "إرسال" يُفتح واتساب برسالة جاهزة، ولا يصلنا شيء إلا بعد أن ترسلها بنفسك.',
          'صفحة إنشاء الحساب: بريدك الإلكتروني وكلمة المرور، ويُرسلان مباشرة إلى برنامج Trova لإنشاء حسابك. ولا يحفظهما الموقع نفسه. وإذا اخترت المتابعة بحساب Google فإن Google ترسل للبرنامج بريدك الإلكتروني فقط، دون كلمة مرور.',
          'اختيار اللغة: يتذكر متصفحك اختيارك للعربية أو الإنجليزية، ويُحفظ ذلك على جهازك فقط (التخزين المحلي).',
          'السجلات الفنية: يحتفظ مزوّد الاستضافة بسجلات خادم معتادة (مثل عنوان IP ونوع المتصفح والصفحة المطلوبة) لأغراض الأمان وتشغيل الموقع.',
          'لا يستخدم هذا الموقع ملفات تعريف الارتباط (الكوكيز)، ولا أدوات تحليل، ولا أدوات تتبع إعلانية، ولا محتوى مضمّناً من جهات خارجية.',
        ] },
        { h: 'لماذا نستخدمها', p: ['للرد عليك وترتيب عرض توضيحي ومتابعة طلبك. ونعتمد في ذلك على موافقتك التي تعطيها بالتأشير على مربع الموافقة في النموذج وإرسال الرسالة، وعلى اتخاذ خطوات طلبتها قبل أي تعاقد محتمل.', 'عند إنشاء حساب نستخدم بريدك وكلمة المرور لإنشاء حسابك وإرسال رسالة التأكيد وتشغيل البرنامج لك.'] },
        { h: 'من يستلمها', p: [
          'ينقل واتساب (Meta) الرسائل التي ترسلها إلينا وفق شروطه وسياسة الخصوصية الخاصة به، وقد يعالجها خارج بلدك.',
          'يستضيف مزوّد الاستضافة (Vercel) الموقع ويحتفظ بسجلاته، وقد يتم ذلك أيضاً خارج بلدك.',
          'تصل بيانات إنشاء الحساب إلى برنامج Trova الذي يعمل على Vercel (الواجهة) وRender (الخادم) وNeon (قاعدة البيانات)، ويرسل بريده عبر Resend. وقد يعالجونها خارج بلدك. ولا تُحفظ كلمة المرور كنص، بل كبصمة مشفّرة باتجاه واحد.',
          'لا نبيع معلوماتك ولا نشاركها لأغراض إعلانية.',
        ] },
        { h: 'مدة الاحتفاظ', p: ['نحتفظ برسائلك طوال المدة اللازمة للرد على طلبك ومتابعته، وبحد أقصى [24 شهراً] ما لم تصبح عميلاً لدينا أو يتطلب النظام مدة أطول.', 'ونحتفظ ببيانات حسابك طوال وجود الحساب أو إلى أن تطلب حذفه، ما لم يتطلب النظام مدة أطول.'] },
        { h: 'حقوقك', p: [
          'يحق لك طلب الاطلاع على المعلومات التي نحتفظ بها عنك أو تصحيحها أو حذفها، أو سحب موافقتك في أي وقت، بمراسلتنا عبر واتساب أو البريد الإلكتروني، وسنرد خلال [30] يوماً.',
          'إذا كنت في المملكة العربية السعودية فيسري عليك نظام حماية البيانات الشخصية، ويحق لك تقديم شكوى إلى الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا). وإذا كنت في مصر فيسري القانون رقم 151 لسنة 2020، ويحق لك تقديم شكوى إلى مركز حماية البيانات الشخصية.',
        ] },
        { h: 'ملفات تعريف الارتباط', p: ['لا يضع هذا الموقع أي ملفات تعريف ارتباط. الشيء الوحيد المحفوظ على جهازك هو اختيار اللغة، ويمكنك مسحه من إعدادات المتصفح في أي وقت. وإذا أضفنا مستقبلاً أدوات تحليل أو ملفات تعريف ارتباط، فسنطلب إذنك أولاً ونحدّث هذه السياسة.'] },
        { h: 'الأطفال', p: ['هذا الموقع موجّه للمؤسسات والبالغين، ولا نجمع عن قصد معلومات عن أي شخص دون 18 عاماً.'] },
        { h: 'التعديلات', p: ['قد نحدّث هذه السياسة، ويوضح التاريخ في أعلى الصفحة آخر إصدار.'] },
      ],
    },
  },
  terms: {
    en: {
      title: 'Terms of use',
      updated: 'Last updated: [date]',
      intro: 'These terms apply to your use of this website. By using it you accept them. Paid services are governed by the written agreement or quote you sign with us.',
      sections: [
        { h: 'About this website', p: ['This website describes our products for information only. Screens and photos are illustrations, and features may change. Prices and commitments are only those in a written quote or agreement.'] },
        { h: 'Using the website', p: ['Use the website lawfully. Do not try to break, overload or copy it in bulk, or use it to send unlawful content.'] },
        { h: 'Free downloads and trials', p: [
          'Trova IPTV is a player only. It includes no channels, films or other content. You are responsible for having the rights to any playlist or subscription you use with it. It is provided as is, without warranty.',
          'The Trova ERP free trial lasts 14 days. Starting it needs only an email and a password, with no payment. These terms apply to it.',
        ] },
        { h: 'Paid services, cancellations and refunds', p: [
          'Paid licences, setup and support are set out in your signed quote or agreement, including price, duration and payment terms.',
          'Subscriptions can be cancelled at any time and stop at the end of the period already paid. Setup fees for work already started are not refunded. A refund request can be sent within [14] days of payment, and approved refunds are paid within [14] days to the original payment method. Nothing here limits rights that consumer protection law gives you, including the Egyptian Consumer Protection Law No. 181 of 2018.',
        ] },
        { h: 'Intellectual property', p: ['The Trova name, logos, software and the content of this website belong to [legal company name]. Stock photos are used under the Pexels licence. Other names and marks belong to their owners.'] },
        { h: 'Liability', p: ['To the extent Egyptian law allows, we are not liable for indirect losses arising from use of this website. Nothing here limits liability that cannot be limited by law.'] },
        { h: 'Links to other sites', p: ['Links to WhatsApp, GitHub or other sites take you to services we do not control, under their own terms.'] },
        { h: 'Governing law', p: ['These terms are governed by the laws of the Arab Republic of Egypt, and disputes go to the competent courts of [city], Egypt.'] },
        { h: 'Contact', p: [`[legal company name], commercial registration [number], [address]. WhatsApp ${WA}, email [email].`] },
      ],
    },
    ar: {
      title: 'شروط الاستخدام',
      updated: 'آخر تحديث: [التاريخ]',
      intro: 'تسري هذه الشروط على استخدامك لهذا الموقع، وباستخدامه فإنك توافق عليها. أما الخدمات المدفوعة فيحكمها عرض السعر أو الاتفاق المكتوب الذي توقّعه معنا.',
      sections: [
        { h: 'عن هذا الموقع', p: ['يعرض هذا الموقع منتجاتنا لأغراض التعريف فقط. الشاشات والصور توضيحية، وقد تتغير المزايا. ولا تُلزمنا أي أسعار أو تعهدات إلا ما ورد في عرض سعر أو اتفاق مكتوب.'] },
        { h: 'استخدام الموقع', p: ['استخدم الموقع بشكل نظامي، ولا تحاول تعطيله أو إثقاله أو نسخه بشكل جماعي، أو استخدامه لإرسال محتوى مخالف.'] },
        { h: 'التنزيلات والتجارب المجانية', p: [
          'Trova IPTV مشغّل فقط، ولا يتضمن أي قنوات أو أفلام أو محتوى. وتتحمل أنت مسؤولية امتلاك الحق في أي قائمة تشغيل أو اشتراك تستخدمه معه. ويُقدَّم كما هو دون أي ضمان.',
          'مدة التجربة المجانية لـ Trova ERP ١٤ يوماً، ويكفي لبدئها البريد الإلكتروني وكلمة المرور دون أي دفع، وتسري عليها هذه الشروط.',
        ] },
        { h: 'الخدمات المدفوعة والإلغاء والاسترداد', p: [
          'تُحدَّد التراخيص المدفوعة والتجهيز والدعم في عرض السعر أو الاتفاق الموقّع، بما في ذلك السعر والمدة وشروط الدفع.',
          'يمكن إلغاء الاشتراك في أي وقت، وينتهي بنهاية الفترة المدفوعة. ولا تُسترد رسوم التجهيز عن عمل بدأ تنفيذه. ويمكن تقديم طلب الاسترداد خلال [14] يوماً من الدفع، وتُصرف المبالغ المعتمدة خلال [14] يوماً بوسيلة الدفع الأصلية. ولا يحدّ شيء هنا من الحقوق التي يمنحها لك قانون حماية المستهلك، بما في ذلك قانون حماية المستهلك المصري رقم 181 لسنة 2018.',
        ] },
        { h: 'الملكية الفكرية', p: ['اسم Trova وشعاراتها وبرمجياتها ومحتوى هذا الموقع مملوكة لـ [الاسم القانوني للشركة]. وتُستخدم الصور من Pexels وفق ترخيصها. وتعود الأسماء والعلامات الأخرى لأصحابها.'] },
        { h: 'المسؤولية', p: ['في الحدود التي يسمح بها القانون المصري، لا نتحمل المسؤولية عن الخسائر غير المباشرة الناتجة عن استخدام هذا الموقع، ولا يحدّ شيء هنا من مسؤولية لا يجوز تحديدها قانوناً.'] },
        { h: 'الروابط إلى مواقع أخرى', p: ['الروابط إلى واتساب أو GitHub أو غيرها تنقلك إلى خدمات لا نتحكم فيها، وتخضع لشروطها الخاصة.'] },
        { h: 'النظام الحاكم', p: ['تخضع هذه الشروط لقوانين جمهورية مصر العربية، وتختص بنظر النزاعات المحاكم المختصة في [المدينة]، مصر.'] },
        { h: 'التواصل', p: [`[الاسم القانوني للشركة]، سجل تجاري [الرقم]، [العنوان]. واتساب ${WA}، البريد الإلكتروني [البريد].`] },
      ],
    },
  },
};

// Entry point for privacy.html and terms.html: the page body is written from LEGAL in the chosen language.
export function renderLegal(doc, page, lang) {
  const L = LEGAL[page][lang];
  const box = doc.getElementById('legal');
  box.textContent = '';
  const el = (tag, text, cls) => { const e = doc.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };
  box.append(el('h1', L.title), el('p', L.updated, 'legal-date'), el('p', L.intro, 'legal-intro'));
  L.sections.forEach((s) => { box.append(el('h2', s.h)); s.p.forEach((t) => box.append(el('p', t))); });
}
