<?php

namespace Database\Seeders;

use App\Models\Clinic;
use App\Models\Faq;
use App\Models\GalleryItem;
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
            'short_name' => $t('Dr. Sobeih', 'د. صبيح'),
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
        foreach ($services as $i => [$slug, $icon, $title, $excerpt, $highlights]) {
            Service::updateOrCreate(['slug' => $slug], [
                'icon' => $icon,
                'title' => $title,
                'excerpt' => $excerpt,
                'body' => [
                    'en' => "## Overview\n\n{$excerpt['en']}\n\n## Your journey\n\nEvery case starts with a detailed consultation and review of your tests. Dr. Sobeih explains the procedure, the alternatives and what to expect, then plans the operation and your recovery around you.\n\n## Recovery\n\nWe follow ERAS (Enhanced Recovery After Surgery) principles and stay in close contact after the operation until you are fully back to normal.",
                    'ar' => "## نظرة عامة\n\n{$excerpt['ar']}\n\n## رحلتك معنا\n\nتبدأ كل حالة باستشارة مفصلة ومراجعة التحاليل. يشرح د. صبيح الإجراء والبدائل وما يمكن توقعه، ثم يخطط للعملية وللتعافي بما يناسبك.\n\n## التعافي\n\nنتبع مبادئ التعافي المعزز بعد الجراحة (ERAS) ونبقى على تواصل دائم بعد العملية حتى تعود لحياتك الطبيعية بالكامل.",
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
        }
    }
}
