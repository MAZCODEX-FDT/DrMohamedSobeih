<?php

namespace Database\Seeders;

use App\Models\Clinic;
use App\Models\Faq;
use App\Models\GalleryItem;
use App\Models\Page;
use App\Models\Post;
use App\Models\Service;
use App\Models\Setting;
use App\Models\Testimonial;
use Illuminate\Database\Seeder;

/**
 * Starting content taken from the doctor's previous website (dr-mohamedhassan.com).
 * Everything here is editable from the CMS dashboard.
 */
class ContentSeeder extends Seeder
{
    private function t(string $en, string $ar): array
    {
        return ['en' => $en, 'ar' => $ar];
    }

    public function run(): void
    {
        $t = fn ($en, $ar) => $this->t($en, $ar);

        Setting::put('doctor', [
            'name' => $t('Dr. Mohamed Hassan Sobeih', 'د. محمد حسن صبيح'),
            'short_name' => $t('Dr. Mohamed Hassan Sobeih', 'د. محمد حسن صبيح'),
            'title' => $t('Consultant of General & Laparoscopic Surgery', 'استشاري الجراحة العامة وجراحات المناظير'),
            'subtitle' => $t('Lecturer of Surgery & Head of the Operating Theatre, Theodor Bilharz Research Institute (TBRI)', 'مدرس الجراحة ورئيس قسم العمليات بمعهد تيودور بلهارس للأبحاث'),
            'bio' => $t(
                "Dr. Mohamed Hassan Sobeih is a consultant of general and laparoscopic surgery and a lecturer of surgery at the Theodor Bilharz Research Institute, where he heads the operating theatre.\n\nHe holds an MD in General Surgery and is a Member of the Royal College of Surgeons of England. As a certified ATLS and CCRISP instructor, he trains surgeons in trauma and perioperative care, and brings the same academic discipline to every patient he treats.\n\nHis approach is simple: understand the problem fully, explain every option clearly, and build an individual plan that is safe, minimally invasive and focused on a fast, comfortable recovery.",
                "د. محمد حسن صبيح استشاري الجراحة العامة وجراحات المناظير، ومدرس الجراحة بمعهد تيودور بلهارس للأبحاث حيث يرأس قسم العمليات.\n\nحاصل على دكتوراه الجراحة العامة، وعضو الكلية الملكية للجراحين بإنجلترا. وبصفته مدربًا معتمدًا في برنامجي ATLS وCCRISP، يدرّب الجراحين على رعاية الإصابات وما حول العمليات، وينقل الانضباط الأكاديمي نفسه إلى كل مريض يعالجه.\n\nفلسفته واضحة: فهم المشكلة فهمًا كاملًا، وشرح كل الخيارات بوضوح، ووضع خطة فردية آمنة وطفيفة التوغل تركّز على تعافٍ سريع ومريح."
            ),
            'quote' => $t('Surgery is a decision built on trust. My role is to earn it before the first incision.', 'الجراحة قرار يُبنى على الثقة، ودوري أن أستحقها قبل أول شق جراحي.'),
            'credentials' => [
                $t('MD in General Surgery', 'دكتوراه الجراحة العامة'),
                $t('Member of the Royal College of Surgeons of England (MRCS)', 'عضو الكلية الملكية للجراحين بإنجلترا'),
                $t('Member of the Egyptian Society of Surgeons (ESS)', 'عضو الجمعية المصرية للجراحين'),
                $t('Certified ATLS Instructor', 'مدرب معتمد في برنامج ATLS'),
                $t('Certified CCRISP Instructor', 'مدرب معتمد في برنامج CCRISP'),
                $t('Lecturer of Surgery, Theodor Bilharz Research Institute', 'مدرس الجراحة بمعهد تيودور بلهارس للأبحاث'),
            ],
            'logo' => '/images/logo.png',
            'photo' => '/images/doctor-hero.webp',
            'portrait' => '/images/doctor-portrait.webp',
        ]);

        Setting::put('hero', [
            'eyebrow' => $t('General & Laparoscopic Surgery · Giza, Egypt', 'الجراحة العامة وجراحات المناظير · الجيزة، مصر'),
            'headline' => $t('Surgical care that begins with trust.', 'رعاية جراحية تبدأ بالثقة.'),
            'subheadline' => $t('Precise, minimally invasive surgery planned around you: a clear diagnosis, an honest plan, and a recovery we follow closely from the first visit to full health.', 'جراحة دقيقة طفيفة التوغل مصممة حولك: تشخيص واضح، وخطة صادقة، وتعافٍ نتابعه عن قرب من أول زيارة حتى تمام الصحة.'),
            'cta_primary' => $t('Book a consultation', 'احجز استشارتك'),
            'cta_secondary' => $t('Explore specialties', 'تعرّف على التخصصات'),
        ]);

        Setting::put('about', [
            'statement' => $t('Every patient deserves a surgeon who listens first, explains clearly, and operates with precision. Academic depth meets everyday clinical care.', 'كل مريض يستحق جراحًا يستمع أولًا، ويشرح بوضوح، ويُجري الجراحة بدقة. عمق أكاديمي يلتقي برعاية سريرية يومية.'),
        ]);

        Setting::put('stats', [
            ['value' => 4, 'suffix' => 'K', 'label' => $t('Ultra-HD laparoscopic precision', 'دقة مناظير فائقة الوضوح')],
            ['value' => 3, 'suffix' => '', 'label' => $t('Clinics across Giza', 'عيادات في الجيزة')],
            ['value' => 5, 'suffix' => '', 'label' => $t('Surgical specialties', 'تخصصات جراحية')],
            ['value' => 24, 'suffix' => '/7', 'label' => $t('Structured follow-up', 'متابعة منظمة')],
        ]);

        Setting::put('pillars', [
            ['title' => $t('4K laparoscopy', 'مناظير 4K'), 'text' => $t('Ultra-high-definition imaging for smaller incisions, finer precision and less tissue trauma.', 'تصوير فائق الدقة يعني جروحًا أصغر ودقة أعلى وأقل ضرر للأنسجة.')],
            ['title' => $t('ERAS recovery', 'بروتوكول التعافي السريع ERAS'), 'text' => $t('Enhanced Recovery After Surgery protocols to shorten hospital stay and get you home sooner.', 'بروتوكولات التعافي المعزز بعد الجراحة لتقصير الإقامة والعودة للمنزل أسرع.')],
            ['title' => $t('Strict sterilization', 'تعقيم صارم'), 'text' => $t('International sterilization and safety standards in every operating room we work in.', 'معايير تعقيم وسلامة دولية في كل غرفة عمليات نعمل بها.')],
            ['title' => $t('Personal plan', 'خطة شخصية'), 'text' => $t('One patient, one plan: every decision is explained and tailored to your case.', 'مريض واحد، خطة واحدة: كل قرار يُشرح ويُصمم لحالتك.')],
        ]);

        Setting::put('journey', [
            ['title' => $t('Consultation', 'الاستشارة'), 'text' => $t('A thorough examination and review of your scans, tests and history.', 'فحص شامل ومراجعة الأشعة والتحاليل والتاريخ المرضي.')],
            ['title' => $t('Clear plan', 'خطة واضحة'), 'text' => $t('Your options, risks and expected recovery, explained in plain language.', 'خياراتك والمخاطر والتعافي المتوقع، بلغة بسيطة وواضحة.')],
            ['title' => $t('Precise surgery', 'جراحة دقيقة'), 'text' => $t('Minimally invasive technique in a fully equipped, accredited hospital.', 'تقنيات طفيفة التوغل في مستشفى معتمد ومجهز بالكامل.')],
            ['title' => $t('Close follow-up', 'متابعة دقيقة'), 'text' => $t('Structured check-ins before and after surgery until you are fully recovered.', 'متابعة منظمة قبل الجراحة وبعدها حتى تمام التعافي.')],
        ]);

        Setting::put('guide', [
            'before' => [
                ['title' => $t('Bring your file', 'أحضر ملفك'), 'text' => $t('Previous scans, lab results and a list of every medicine you take, including supplements.', 'الأشعة والتحاليل السابقة وقائمة بكل الأدوية التي تتناولها، بما فيها المكملات.')],
                ['title' => $t('Pre-operative tests', 'تحاليل ما قبل الجراحة'), 'text' => $t('Complete the blood tests and ECG requested at your consultation at least 3 days before surgery.', 'أجرِ التحاليل ورسم القلب المطلوبة في الاستشارة قبل الجراحة بثلاثة أيام على الأقل.')],
                ['title' => $t('Blood thinners', 'مسيلات الدم'), 'text' => $t('Ask before stopping aspirin or any blood thinner. Never stop them on your own.', 'استشرنا قبل إيقاف الأسبرين أو أي مسيل للدم، ولا توقفها من تلقاء نفسك.')],
                ['title' => $t('Stop smoking', 'توقف عن التدخين'), 'text' => $t('Even a few days without smoking lowers the risk of chest and wound complications.', 'حتى بضعة أيام بدون تدخين تقلل خطر مضاعفات الصدر والجروح.')],
                ['title' => $t('Arrange a companion', 'رتّب مرافقًا'), 'text' => $t('Someone should take you home and stay with you for the first night.', 'يجب أن يرافقك شخص للعودة إلى المنزل ويبقى معك في الليلة الأولى.')],
            ],
            'day' => [
                ['title' => $t('Fasting', 'الصيام'), 'text' => $t('No food for 8 hours and no clear fluids for 2 hours before your admission time.', 'لا طعام قبل موعد الدخول بثماني ساعات، ولا سوائل صافية قبلها بساعتين.')],
                ['title' => $t('Shower, no make-up', 'استحم بدون مستحضرات'), 'text' => $t('Shower in the morning. Remove nail polish, jewellery and contact lenses.', 'استحم صباحًا، وأزل طلاء الأظافر والمجوهرات والعدسات اللاصقة.')],
                ['title' => $t('Morning medicines', 'أدوية الصباح'), 'text' => $t('Take only the medicines we told you to take, with a small sip of water.', 'تناول فقط الأدوية التي أخبرناك بها مع رشفة ماء صغيرة.')],
                ['title' => $t('Arrive on time', 'احضر في موعدك'), 'text' => $t('Arrive at the hospital at the time given, with your ID and your file.', 'احضر للمستشفى في الموعد المحدد ومعك بطاقة الهوية والملف.')],
            ],
            'after' => [
                ['title' => $t('Walk early', 'امشِ مبكرًا'), 'text' => $t('Short walks every few hours from the day of surgery reduce clots and speed recovery.', 'المشي لفترات قصيرة كل بضع ساعات من يوم الجراحة يقلل الجلطات ويسرّع التعافي.')],
                ['title' => $t('Wound care', 'العناية بالجروح'), 'text' => $t('Keep dressings clean and dry. You can usually shower after 48 hours.', 'حافظ على الضمادات نظيفة وجافة. يمكنك غالبًا الاستحمام بعد 48 ساعة.')],
                ['title' => $t('Pain relief', 'مسكنات الألم'), 'text' => $t('Take pain relief regularly for the first days rather than waiting for pain to build.', 'تناول المسكنات بانتظام في الأيام الأولى ولا تنتظر اشتداد الألم.')],
                ['title' => $t('Diet plan', 'خطة التغذية'), 'text' => $t('Follow the diet stages you were given, especially after bariatric surgery.', 'التزم بمراحل التغذية المحددة لك، خصوصًا بعد جراحات السمنة.')],
                ['title' => $t('Follow-up visit', 'زيارة المتابعة'), 'text' => $t('Book your follow-up for 7 to 10 days after surgery.', 'احجز زيارة المتابعة بعد 7 إلى 10 أيام من الجراحة.')],
            ],
            'warnings' => [
                ['title' => $t('Fever', 'ارتفاع الحرارة'), 'text' => $t('A temperature above 38°C.', 'حرارة أعلى من 38 درجة.')],
                ['title' => $t('Worsening pain', 'ألم متزايد'), 'text' => $t('Pain that gets worse instead of better, or is not eased by your medicine.', 'ألم يزداد بدل أن يتحسن، أو لا يهدأ بالمسكنات.')],
                ['title' => $t('Wound changes', 'تغيرات في الجرح'), 'text' => $t('Redness, swelling or discharge from a wound.', 'احمرار أو تورم أو إفرازات من الجرح.')],
                ['title' => $t('Vomiting or breathlessness', 'قيء أو ضيق تنفس'), 'text' => $t('Repeated vomiting, chest pain or shortness of breath. Go to the nearest emergency department.', 'قيء متكرر أو ألم في الصدر أو ضيق في التنفس. توجه لأقرب طوارئ.')],
            ],
        ]);

        Setting::put('contact', [
            'phone' => '01276869639',
            'whatsapp' => '201276869639',
            'email' => 'Mmbadreldeen@gmail.com',
            'emergency_note' => $t('For emergencies, go to the nearest emergency department or call 123.', 'في الحالات الطارئة توجّه لأقرب قسم طوارئ أو اتصل بـ 123.'),
        ]);

        Setting::put('social', ['facebook' => '', 'instagram' => '', 'youtube' => '', 'tiktok' => '', 'linkedin' => '']);

        Setting::put('seo', [
            'title' => $t('Dr. Mohamed Hassan Sobeih | General & Laparoscopic Surgeon in Giza', 'د. محمد حسن صبيح | استشاري الجراحة العامة والمناظير بالجيزة'),
            'description' => $t('Consultant of general and laparoscopic surgery in Giza: bariatric surgery, laser anal surgery, hernia, gallbladder and colorectal surgery. Book at Al-Qalaj, Faisal or Mohandessin.', 'استشاري الجراحة العامة والمناظير بالجيزة: جراحات السمنة، جراحات الشرج بالليزر، الفتق، المرارة والقولون. احجز في القلج أو فيصل أو المهندسين.'),
            'keywords' => 'laparoscopic surgeon Giza, bariatric surgery Egypt, gastric sleeve, hernia repair, gallbladder surgery, laser hemorrhoids, جراح مناظير, تكميم المعدة, جراحة الفتق, استئصال المرارة',
            'og_image' => null,
            'google_analytics' => '',
        ]);

        $services = [
            ['laser-anal-surgery', 'laser', $t('Laser Anal Surgery', 'جراحات الشرج بالليزر'),
                $t('Laser treatment for hemorrhoids, fissures and fistulas: less pain, less bleeding and a faster return to daily life.', 'علاج البواسير والشرخ والناسور بالليزر: ألم أقل ونزيف أقل وعودة أسرع للحياة اليومية.'),
                [$t('Minimal pain and bleeding', 'ألم ونزيف أقل'), $t('Often same-day discharge', 'خروج غالبًا في نفس اليوم'), $t('Faster return to work', 'عودة أسرع للعمل')]],
            ['bariatric-surgery', 'scale', $t('Bariatric Surgery', 'جراحات السمنة المفرطة'),
                $t('Laparoscopic gastric sleeve and gastric bypass, with a complete pre- and post-operative programme for lasting results.', 'تكميم المعدة وتحويل المسار بالمنظار، مع برنامج متكامل قبل الجراحة وبعدها لنتائج تدوم.'),
                [$t('Gastric sleeve & bypass', 'تكميم وتحويل مسار'), $t('Nutrition & follow-up plan', 'خطة تغذية ومتابعة'), $t('Small keyhole incisions', 'فتحات صغيرة بالمنظار')]],
            ['colorectal-surgery', 'intestine', $t('Colorectal Surgery', 'جراحات القولون والمستقيم'),
                $t('Expert management of colon and rectal conditions, including tumour resection and complex cases.', 'تعامل متخصص مع أمراض القولون والمستقيم، بما في ذلك استئصال الأورام والحالات المعقدة.'),
                [$t('Tumour resection', 'استئصال الأورام'), $t('Laparoscopic when suitable', 'بالمنظار متى أمكن'), $t('Complex case expertise', 'خبرة في الحالات المعقدة')]],
            ['hernia-surgery', 'shield', $t('Hernia Repair', 'جراحات الفتق'),
                $t('Laparoscopic repair of inguinal, umbilical, incisional and hiatal hernias with modern mesh techniques.', 'إصلاح الفتق الإربي والسُري والجراحي وفتق الحجاب الحاجز بالمنظار وبأحدث تقنيات الشبكات.'),
                [$t('Inguinal & hiatal hernia', 'الفتق الإربي وفتق الحجاب'), $t('Low recurrence techniques', 'تقنيات تقلل الارتجاع'), $t('Quick mobilisation', 'حركة مبكرة')]],
            ['gallbladder-surgery', 'droplet', $t('Gallbladder & Biliary Surgery', 'جراحات المرارة والقنوات المرارية'),
                $t('Laparoscopic cholecystectomy through tiny incisions, often with same-day discharge.', 'استئصال المرارة بالمنظار عبر فتحات صغيرة، وغالبًا مع الخروج في نفس اليوم.'),
                [$t('Keyhole technique', 'تقنية المنظار'), $t('Same-day discharge in many cases', 'خروج في نفس اليوم في حالات كثيرة'), $t('Minimal scarring', 'أثر جراحي بسيط')]],
        ];
        $details = require database_path('seeders/data/service-details.php');
        foreach ($services as $i => [$slug, $icon, $title, $excerpt, $highlights]) {
            $extra = array_map(fn ($list) => array_map(fn ($p) => ['en' => $p[0], 'ar' => $p[1]], $list), $details[$slug] ?? []);
            Service::updateOrCreate(['slug' => $slug], [
                ...$extra,
                'icon' => $icon,
                'image' => file_exists(public_path("images/services/$slug.webp")) ? "/images/services/$slug.webp" : null,
                'title' => $title,
                'excerpt' => $excerpt,
                'body' => [
                    'en' => "## Overview\n\n{$excerpt['en']}\n\n## Why patients choose us\n\nEvery case starts with a detailed consultation and a review of your tests. Dr. Mohamed Hassan Sobeih explains your condition, the options and the alternatives in plain language, then performs the operation himself and follows you personally until you are fully recovered.\n\nWe use minimally invasive techniques whenever they are safe for you, and follow enhanced recovery (ERAS) principles so you can get back on your feet sooner.",
                    'ar' => "## نظرة عامة\n\n{$excerpt['ar']}\n\n## لماذا يختارنا المرضى\n\nتبدأ كل حالة باستشارة مفصلة ومراجعة التحاليل. يشرح د. محمد حسن صبيح حالتك والخيارات والبدائل بلغة بسيطة، ثم يجري العملية بنفسه ويتابعك شخصيًا حتى تمام التعافي.\n\nنستخدم التقنيات طفيفة التوغل كلما كانت آمنة لحالتك، ونتبع مبادئ التعافي المعزز (ERAS) لتعود إلى حياتك أسرع.",
                ],
                'highlights' => $highlights,
                'is_featured' => true,
                'is_published' => true,
                'sort' => $i + 1,
            ]);
        }

        $clinics = [
            [$t('Al-Qalaj Clinic', 'عيادة القلج'), $t('Bus stop (Halal Market), above Al-Aqsa Pharmacy, Al-Qalaj', 'موقف الأتوبيس (سوق الحلال)، أعلى صيدلية الأقصى، القلج'), '01028365371', 'https://maps.app.goo.gl/3xftAcpXTPAGCbFJ6'],
            [$t('Faisal Clinic', 'عيادة فيصل'), $t('414 King Faisal St. (Vodafone Tower), 4th floor, opposite the Faculty of Physical Education', '414 شارع الملك فيصل (برج فودافون)، الدور الرابع، أمام كلية التربية الرياضية'), '0237801276', 'https://maps.app.goo.gl/5ermKwRUzdi1go5a9'],
            [$t('Mohandessin Clinic', 'عيادة المهندسين'), $t('Health Square Hospital, Ahmed Orabi St., behind B.TECH', 'مستشفى هيلث سكوير، شارع أحمد عرابي، خلف بي تك'), '01115888976', 'https://maps.app.goo.gl/yuE8WHTP7rL59kki8'],
        ];
        foreach ($clinics as $i => [$name, $address, $phone, $map]) {
            Clinic::updateOrCreate(['phone' => $phone], [
                'name' => $name, 'address' => $address, 'phone' => $phone, 'map_url' => $map,
                'hours' => $t('By appointment, call to confirm', 'بموعد مسبق، يرجى الاتصال للتأكيد'),
                'sort' => $i + 1, 'is_published' => true,
            ]);
        }

        if (Testimonial::count() === 0) {
            foreach ([
                ['Ahmed M.', $t('Gastric sleeve', 'تكميم المعدة'), $t('From the first visit everything was explained clearly. The sleeve surgery went smoothly and the daily follow-up made me feel safe the whole way.', 'من أول زيارة كل شيء كان واضحًا. عملية التكميم مرت بسلاسة والمتابعة اليومية جعلتني أشعر بالأمان طوال الطريق.')],
                ['Sara A.', $t('Gallbladder removal', 'استئصال المرارة'), $t('Precise, honest and kind. I had my gallbladder removed laparoscopically and went home the same day.', 'دقة وأمانة ولطف. استأصلت المرارة بالمنظار وعدت إلى المنزل في نفس اليوم.')],
                ['Yassin F.', $t('Inguinal hernia repair', 'إصلاح الفتق الإربي'), $t('The pain I lived with for months is completely gone after the laparoscopic repair. Highly recommended.', 'الألم الذي عشت معه لشهور اختفى تمامًا بعد الإصلاح بالمنظار. أنصح به بشدة.')],
            ] as $i => [$name, $procedure, $quote]) {
                Testimonial::create(['name' => $name, 'procedure' => $procedure, 'quote' => $quote, 'rating' => 5, 'sort' => $i + 1]);
            }
        }

        if (Faq::count() === 0) {
            foreach ([
                [$t('How do I book an appointment?', 'كيف أحجز موعدًا؟'), $t('Send a request through the booking form or message us on WhatsApp. Our team will call you to confirm the time; a request is not final until we confirm it.', 'أرسل طلبك من خلال نموذج الحجز أو راسلنا على واتساب. سيتصل بك فريق العيادة لتأكيد الموعد، والطلب لا يُعد نهائيًا قبل التأكيد.')],
                [$t('What should I bring to my first visit?', 'ماذا أحضر في الزيارة الأولى؟'), $t('Please bring any previous tests, scans and medical reports, together with a list of the medications you currently take.', 'يرجى إحضار التحاليل والأشعة والتقارير الطبية السابقة، مع قائمة بالأدوية التي تتناولها حاليًا.')],
                [$t('Is there follow-up after surgery?', 'هل توجد متابعة بعد الجراحة؟'), $t('Yes. Follow-up is structured around your procedure and your recovery, before and after surgery.', 'نعم، المتابعة منظمة حسب نوع الجراحة ومرحلة التعافي، قبل العملية وبعدها.')],
                [$t('Which clinic should I visit?', 'أي عيادة أزور؟'), $t('Choose whichever is most convenient: Al-Qalaj, Faisal or Mohandessin. Surgery is performed in fully equipped partner hospitals.', 'اختر الأقرب لك: القلج أو فيصل أو المهندسين. تُجرى العمليات في مستشفيات شريكة مجهزة بالكامل.')],
                [$t('What if I have an emergency?', 'ماذا أفعل في حالة الطوارئ؟'), $t('Go to the nearest emergency department or call emergency services immediately.', 'توجّه فورًا إلى أقرب قسم طوارئ أو اتصل بخدمات الطوارئ.')],
            ] as $i => [$q, $a]) {
                Faq::create(['question' => $q, 'answer' => $a, 'sort' => $i + 1]);
            }
        }

        if (GalleryItem::count() === 0) {
            foreach ([1, 2, 3] as $i) {
                GalleryItem::create([
                    'image' => "/images/doctor-$i.webp",
                    'title' => $t('Dr. Mohamed Hassan Sobeih', 'د. محمد حسن صبيح'),
                    'category' => 'team',
                    'sort' => $i,
                ]);
            }
        }

        if (Post::count() === 0) {
            Post::create([
                'slug' => 'what-to-expect-after-laparoscopic-surgery',
                'title' => $t('What to expect after laparoscopic surgery', 'ماذا تتوقع بعد جراحة المنظار؟'),
                'excerpt' => $t('Smaller incisions mean a faster recovery. Here is a simple guide to the first days and weeks after keyhole surgery.', 'الفتحات الصغيرة تعني تعافيًا أسرع. إليك دليلًا بسيطًا للأيام والأسابيع الأولى بعد جراحة المنظار.'),
                'body' => $t("## The first 24 hours\n\nMost patients walk within hours of surgery. Mild shoulder or abdominal discomfort is normal and settles quickly.\n\n## The first week\n\n- Walk regularly\n- Keep wounds clean and dry\n- Follow your diet plan\n\n## When to call us\n\nCall the clinic if you have fever, increasing pain or redness around a wound.", "## أول 24 ساعة\n\nيستطيع معظم المرضى المشي خلال ساعات من الجراحة. الشعور ببعض الألم الخفيف في الكتف أو البطن طبيعي ويزول سريعًا.\n\n## الأسبوع الأول\n\n- المشي بانتظام\n- الحفاظ على الجروح نظيفة وجافة\n- الالتزام بخطة التغذية\n\n## متى تتصل بنا\n\nاتصل بالعيادة عند ارتفاع الحرارة أو زيادة الألم أو احمرار حول الجرح."),
                'category' => 'Recovery',
                'is_published' => true,
                'published_at' => now(),
            ]);

            Post::create([
                'slug' => 'is-bariatric-surgery-right-for-me',
                'title' => $t('Is bariatric surgery right for me?', 'هل جراحات السمنة مناسبة لي؟'),
                'excerpt' => $t('BMI, health conditions and commitment: the three things we look at before recommending weight-loss surgery.', 'مؤشر كتلة الجسم والحالة الصحية والالتزام: ثلاثة أمور ننظر إليها قبل التوصية بجراحة السمنة.'),
                'body' => $t("## Your BMI\n\nSurgery is usually considered from a BMI of 40, or from 35 with conditions such as diabetes or high blood pressure.\n\n## Your health\n\nWe review your heart, lungs, hormones and stomach before choosing a procedure.\n\n## Your commitment\n\nSurgery is a tool. Lasting results come from following the diet plan and the follow-up visits.", "## مؤشر كتلة الجسم\n\nتُطرح الجراحة عادةً من مؤشر 40، أو من 35 مع أمراض مثل السكر أو الضغط.\n\n## حالتك الصحية\n\nنراجع القلب والرئتين والهرمونات والمعدة قبل اختيار الإجراء.\n\n## التزامك\n\nالجراحة أداة، والنتائج الدائمة تأتي من الالتزام بخطة التغذية وزيارات المتابعة."),
                'category' => 'Bariatric',
                'is_published' => true,
                'published_at' => now()->subDays(6),
            ]);
            Post::create([
                'slug' => 'hernia-when-to-operate',
                'title' => $t('Hernia: when should it be repaired?', 'الفتق: متى يجب إصلاحه؟'),
                'excerpt' => $t('Most hernias do not go away on their own. Here is how we decide on timing, and the warning signs that need urgent care.', 'معظم حالات الفتق لا تختفي من تلقاء نفسها. إليك كيف نحدد التوقيت وعلامات الخطر التي تستدعي تدخلًا عاجلًا.'),
                'body' => $t("## Why repair\n\nA hernia tends to grow with time, and a larger hernia is harder to repair.\n\n## Keyhole repair\n\nLaparoscopic mesh repair means small wounds, less pain and a faster return to work.\n\n## Urgent signs\n\nA hernia that becomes hard, painful and cannot be pushed back needs emergency care.", "## لماذا الإصلاح\n\nيميل الفتق للزيادة مع الوقت، والفتق الأكبر أصعب في الإصلاح.\n\n## الإصلاح بالمنظار\n\nإصلاح الفتق بالمنظار والشبكة يعني جروحًا صغيرة وألمًا أقل وعودة أسرع للعمل.\n\n## علامات عاجلة\n\nالفتق الذي يصبح صلبًا ومؤلمًا ولا يمكن إرجاعه يحتاج لتدخل طارئ."),
                'category' => 'Hernia',
                'is_published' => true,
                'published_at' => now()->subDays(12),
            ]);
        }
        if (Page::count() === 0) {
            Page::create([
                'slug' => 'privacy-policy',
                'title' => $t('Privacy policy', 'سياسة الخصوصية'),
                'intro' => $t('How the clinic handles the information you share through this website.', 'كيف تتعامل العيادة مع المعلومات التي تشاركها عبر هذا الموقع.'),
                'body' => $t("## What we collect\n\nWhen you request an appointment we collect your name, mobile number and, if you choose, your email and a short note about your case.\n\n## How we use it\n\nWe use it only to contact you about your appointment. We never sell or share it for marketing.\n\n## How long we keep it\n\nRequests are kept for as long as needed to manage your care, then deleted.\n\n## Your rights\n\nYou can ask us to correct or delete your information at any time by calling the clinic.", "## ما نجمعه\n\nعند طلب موعد نجمع اسمك ورقم موبايلك، وبريدك الإلكتروني ونبذة عن حالتك إذا اخترت ذلك.\n\n## كيف نستخدمه\n\nنستخدمه فقط للتواصل معك بخصوص موعدك، ولا نبيعه أو نشاركه لأغراض تسويقية.\n\n## مدة الاحتفاظ\n\nنحتفظ بالطلبات طوال المدة اللازمة لمتابعة رعايتك ثم نحذفها.\n\n## حقوقك\n\nيمكنك طلب تصحيح بياناتك أو حذفها في أي وقت بالاتصال بالعيادة."),
                'show_in_footer' => true,
                'is_published' => true,
                'sort' => 1,
            ]);
            Page::create([
                'slug' => 'medical-disclaimer',
                'title' => $t('Medical disclaimer', 'إخلاء المسؤولية الطبية'),
                'intro' => $t('Please read this before acting on anything you read on this site.', 'يرجى قراءة هذا قبل اتخاذ أي إجراء بناءً على ما تقرأه في الموقع.'),
                'body' => $t("## Information, not advice\n\nThe content on this website is general information. It does not replace an examination and a consultation with a qualified doctor.\n\n## Results vary\n\nPatient stories describe individual experiences. Results differ from one patient to another.\n\n## Emergencies\n\nIf you have a medical emergency, go to the nearest emergency department or call 123.", "## معلومات وليست نصيحة\n\nالمحتوى في هذا الموقع معلومات عامة ولا يغني عن الفحص والاستشارة مع طبيب مختص.\n\n## النتائج تختلف\n\nتجارب المرضى تعبر عن حالات فردية، والنتائج تختلف من مريض لآخر.\n\n## الطوارئ\n\nفي الحالات الطارئة توجه لأقرب قسم طوارئ أو اتصل بـ 123."),
                'show_in_footer' => true,
                'is_published' => true,
                'sort' => 2,
            ]);
        }
    }
}
