/*-----------------------------------*
 * YOYO SHOP - Main JavaScript 
 * * ********** هام **********
 * تم تحويل كل بيانات المنتجات إلى قوائم جاهزة لإضافة بياناتك مباشرة.
 * يجب استبدال النصوص بين علامات الاقتباس (مثل 'product_images/...') بمسارات صورك الحقيقية.
 * تأكد من أن صورك موجودة في مجلد "product_images".
 ***************************
 *-----------------------------------*/

// 1. البيانات العامة والروابط الحقيقية
const socialLinks = {
    facebook: 'https://www.facebook.com/groups/1063780558193777/?ref=share&mibextid=NSMWBT',
    instagram: 'https://www.instagram.com/aya11_6ahmed?igsh=d3R1MWZuemVvdWtx',
    tiktok: 'https://www.tiktok.com/@ayaahmed667_14?_r=1&_t=ZS-911R9nsEgS8',
    whatsapp: '01005513790' 
};

const productsData = {
    // الأقسام الفرعية للبوكيهات (تم حذف قسم الحب)
    bouquet_sections: [
        { key: 'bride', name: 'بوكيهات العروس' }, 
        { key: 'graduation', name: 'بوكيهات تخرج' } 
    ],

    // 2. بيانات المنتجات الفعلية (القوالب الجاهزة للإدخال)
    bouquet_products: {
        
        // تم حذف: أ. بوكيهات الحب (تم حذف جميع المنتجات الـ 15 من هنا)
        
        // ب. بوكيهات العروس (15 منتج - 2 مثال سابق + 13 جديد)
        bride: [
            { // المنتج رقم 1: بوكيه العروس الأبيض الملكي (مثال سابق)
                id: `bb-1`, 
                name: `بوكيه العروس الأبيض الملكي`, 
                price: `2500 ج.م`, 
                category: 'bouquet',
                images: [
                    'product_images/bride_1_main.jpg', 
                    'product_images/bride_1_side.jpg', 
                    'product_images/bride_1_detail.jpg' 
                ], 
                description: 'بوكيه ملكي بتصميم شلال من الزهور البيضاء النادرة. مثالي لإطلالة الزفاف.', 
                features: ['20 زهرة بيوني وتوليب', 'شريطة دانتيل فرنسي', 'تصميم حصري للعروس']
            },
            { // المنتج رقم 2: بوكيه الزفاف اللؤلؤي (مثال سابق)
                id: `bb-2`, 
                name: `بوكيه الزفاف اللؤلؤي`, 
                price: `2200 ج.م`, 
                category: 'bouquet',
                images: [
                    'product_images/bride_2_main.jpg', 
                    'product_images/bride_2_side.jpg', 
                    'product_images/bride_2_detail.jpg' 
                ], 
                description: 'بوكيه مزين بحبات اللؤلؤ والكريستال، يضفي لمسة ساحرة على إطلالتك.', 
                features: ['زهور بيضاء وإكريليك', 'مقابض مزينة باللؤلؤ', 'علبة حفظ فاخرة']
            },
             { id: `bb-3`, name: `بوكيه الجوري الأبيض الكلاسيكي رقم 3`, price: `2000 ج.م`, category: 'bouquet',
                images: [ 'product_images/bride_3_main.jpg', 'product_images/bride_3_side.jpg', 'product_images/bride_3_detail.jpg' ], 
                description: 'بوكيه كرة من الجوري الأبيض، رمز النقاء والبراءة.', features: ['جوري أبيض كثيف', 'مقبض حريري', 'مناسب لفساتين الدانتيل']
            },
            { id: `bb-4`, name: `بوكيه العروس بالتوليب رقم 4`, price: `2400 ج.م`, category: 'bouquet',
                images: [ 'product_images/bride_4_main.jpg', 'product_images/bride_4_side.jpg', 'product_images/bride_4_detail.jpg' ], 
                description: 'تصميم أنيق بالكامل من زهور التوليب البيضاء.', features: ['زهور توليب طويلة', 'تصميم عصري عمودي', 'لمسة خضراء بسيطة']
            },
            { id: `bb-5`, name: `بوكيه الـ Baby Breath رقم 5`, price: `1800 ج.م`, category: 'bouquet',
                images: [ 'product_images/bride_5_main.jpg', 'product_images/bride_5_side.jpg', 'product_images/bride_5_detail.jpg' ], 
                description: 'بوكيه بسيط وناعم من زهور أنفاس الطفل.', features: ['زهور ناعمة بيضاء', 'شريطة من الخيش', 'لإطلالة الريفية']
            },
            { id: `bb-6`, name: `بوكيه العروس البنفسجي رقم 6`, price: `2600 ج.م`, category: 'bouquet',
                images: [ 'product_images/bride_6_main.jpg', 'product_images/bride_6_side.jpg', 'product_images/bride_6_detail.jpg' ], 
                description: 'إضافة لمسة من اللون البنفسجي الفاتح لإطلالة مختلفة.', features: ['أوركيد ولافندر', 'مزيج ألوان ناعم', 'مقابض مزينة بالساتان']
            },
            { id: `bb-7`, name: `بوكيه الشلال الفخم رقم 7`, price: `3000 ج.م`, category: 'bouquet',
                images: [ 'product_images/bride_7_main.jpg', 'product_images/bride_7_side.jpg', 'product_images/bride_7_detail.jpg' ], 
                description: 'تصميم شلال كبير ومندفع، يتناسب مع فساتين الزفاف الطويلة.', features: ['ورود وشلالات خضراء', 'الأثقل وزناً والأفخم', 'بتلات حريرية إضافية']
            },
            { id: `bb-8`, name: `بوكيه الكالا ليلي رقم 8`, price: `2800 ج.م`, category: 'bouquet',
                images: [ 'product_images/bride_8_main.jpg', 'product_images/bride_8_side.jpg', 'product_images/bride_8_detail.jpg' ], 
                description: 'بوكيه بسيط من زهور الكالا ليلي الطويلة.', features: ['زهور الكالا ليلي بيضاء', 'تصميم بسيط وجذاب', 'مناسب للصور الرسمية']
            },
            { id: `bb-9`, name: `بوكيه الـ Peony الوردي رقم 9`, price: `2100 ج.م`, category: 'bouquet',
                images: [ 'product_images/bride_9_main.jpg', 'product_images/bride_9_side.jpg', 'product_images/bride_9_detail.jpg' ], 
                description: 'بيوني وردي فاتح للعروس الرومانسية.', features: ['زهور بيوني مفتوحة', 'مقبض وردي فاتح', 'رائحة عطرة طبيعية']
            },
            { id: `bb-10`, name: `بوكيه الشاطئ رقم 10`, price: `1900 ج.م`, category: 'bouquet',
                images: [ 'product_images/bride_10_main.jpg', 'product_images/bride_10_side.jpg', 'product_images/bride_10_detail.jpg' ], 
                description: 'تصميم مفتوح مع بعض القواقع ونجوم البحر الصغيرة.', features: ['زهور استوائية', 'إضافات من البحر', 'لتصوير الزفاف على الشاطئ']
            },
            { id: `bb-11`, name: `بوكيه الزمرد رقم 11`, price: `2700 ج.م`, category: 'bouquet',
                images: [ 'product_images/bride_11_main.jpg', 'product_images/bride_11_side.jpg', 'product_images/bride_11_detail.jpg' ], 
                description: 'خضرة كثيفة مع لمسة من الورد الأبيض، يركز على اللون الأخضر.', features: ['أوراق شجر كثيفة', 'شكل طبيعي وعضوي', 'خيار مميز لعشاق الطبيعة']
            },
            { id: `bb-12`, name: `بوكيه العروس الكريستالي رقم 12`, price: `3200 ج.م`, category: 'bouquet',
                images: [ 'product_images/bride_12_main.jpg', 'product_images/bride_12_side.jpg', 'product_images/bride_12_detail.jpg' ], 
                description: 'بوكيه مزين بالكامل بكريستال الشواروفسكي الصغير.', features: ['تطريز كريستالي', 'تصميم لامع جداً', 'أفخم بوكيه في المجموعة']
            },
            { id: `bb-13`, name: `بوكيه الفل الدمشقي رقم 13`, price: `2300 ج.م`, category: 'bouquet',
                images: [ 'product_images/bride_13_main.jpg', 'product_images/bride_13_side.jpg', 'product_images/bride_13_detail.jpg' ], 
                description: 'بوكيه من زهور الفل ذات الرائحة القوية والرقيقة.', features: ['زهور فل طبيعية', 'رائحة عطرية منعشة', 'تصميم متماسك']
            },
            { id: `bb-14`, name: `بوكيه العروس البارد رقم 14`, price: `2050 ج.م`, category: 'bouquet',
                images: [ 'product_images/bride_14_main.jpg', 'product_images/bride_14_side.jpg', 'product_images/bride_14_detail.jpg' ], 
                description: 'زهور بيضاء مع لمسة من الأزرق الثلجي الخفيف.', features: ['مزيج أزرق وأبيض', 'تغليف فضي أنيق', 'مناسب لأجواء الشتاء']
            },
            { id: `bb-15`, name: `بوكيه النجوم رقم 15`, price: `2900 ج.م`, category: 'bouquet',
                images: [ 'product_images/bride_15_main.jpg', 'product_images/bride_15_side.jpg', 'product_images/bride_15_detail.jpg' ], 
                description: 'تصميم يحاكي السماء المرصعة بالنجوم باستخدام زهور صغيرة ومضيئة.', features: ['أضواء ليد مدمجة', 'تغليف شفاف مميز', 'يصلح لصور الليل']
            },
        ],
        
        // ج. بوكيهات التخرج (15 منتج - 2 مثال سابق + 13 جديد)
        graduation: [
             { // المنتج رقم 1: بوكيه التخرج المبهج (مثال سابق)
                id: `bg-1`, 
                name: `بوكيه التخرج المبهج`, 
                price: `800 ج.م`, 
                category: 'bouquet',
                images: [
                    'product_images/grad_1_main.jpg', 
                    'product_images/grad_1_side.jpg', 
                    'product_images/grad_1_detail.jpg' 
                ], 
                description: 'بوكيه ملون ومبهج للتعبير عن الفخر بالنجاح وإتمام الدراسة الجامعية.', 
                features: ['زهور ملونة وزاهية', 'تغليف لامع جذاب', 'مجسم قبعة تخرج']
            },
            { // المنتج رقم 2: بوكيه الفخر الذهبي (مثال سابق)
                id: `bg-2`, 
                name: `بوكيه الفخر الذهبي`, 
                price: `950 ج.م`, 
                category: 'bouquet',
                images: [
                    'product_images/grad_2_main.jpg', 
                    'product_images/grad_2_side.jpg', 
                    'product_images/grad_2_detail.jpg' 
                ], 
                description: 'زهور صفراء وذهبية للاحتفال بيوم التخرج اللامع.', 
                features: ['زهور صفراء وشريطة ذهبية', 'تغليف أسود وأبيض أنيق', 'بطاقة تهنئة مخصصة']
            },
            { id: `bg-3`, name: `بوكيه تخرج رقم 3 (جامعة القاهرة)`, price: `750 ج.م`, category: 'bouquet',
                images: [ 'product_images/grad_3_main.jpg', 'product_images/grad_3_side.jpg', 'product_images/grad_3_detail.jpg' ], 
                description: 'بوكيه بالألوان الرسمية لجامعة القاهرة (أحمر وأبيض).', features: ['ألوان حسب الجامعة', 'شريطة ساتان عريضة', 'شكل دائري متماسك']
            },
            { id: `bg-4`, name: `بوكيه البهجة الزرقاء رقم 4`, price: `850 ج.م`, category: 'bouquet',
                images: [ 'product_images/grad_4_main.jpg', 'product_images/grad_4_side.jpg', 'product_images/grad_4_detail.jpg' ], 
                description: 'زهور زرقاء وسماوية مع دمية دب تخرج صغيرة.', features: ['دمية دب تخرج', 'تغليف بلون البحر', 'زهور بيضاء وزرقاء']
            },
            { id: `bg-5`, name: `بوكيه تخرج بسيط رقم 5`, price: `600 ج.م`, category: 'bouquet',
                images: [ 'product_images/grad_5_main.jpg', 'product_images/grad_5_side.jpg', 'product_images/grad_5_detail.jpg' ], 
                description: 'تصميم صغير وأنيق لتهنئة سريعة.', features: ['5 زهور فقط', 'تغليف شفاف أنيق', 'سعر اقتصادي']
            },
            { id: `bg-6`, name: `بوكيه التخرج الفاخر رقم 6`, price: `1100 ج.م`, category: 'bouquet',
                images: [ 'product_images/grad_6_main.jpg', 'product_images/grad_6_side.jpg', 'product_images/grad_6_detail.jpg' ], 
                description: 'مزيج من الورد والتوليب مع إضافة الشوكولاتة الفاخرة.', features: ['ورد وتوليب وشوكولاتة', 'تغليف هدايا فاخر', 'كارت تهنئة بالتخرج']
            },
            { id: `bg-7`, name: `بوكيه قبعة التخرج رقم 7`, price: `900 ج.م`, category: 'bouquet',
                images: [ 'product_images/grad_7_main.jpg', 'product_images/grad_7_side.jpg', 'product_images/grad_7_detail.jpg' ], 
                description: 'تنسيق على شكل قبعة تخرج مع الزهور.', features: ['تنسيق على شكل قبعة', 'زهور صفراء وحمراء', 'تصميم مبتكر']
            },
            { id: `bg-8`, name: `بوكيه البكالوريوس رقم 8`, price: `1000 ج.م`, category: 'bouquet',
                images: [ 'product_images/grad_8_main.jpg', 'product_images/grad_8_side.jpg', 'product_images/grad_8_detail.jpg' ], 
                description: 'زهور بألوان زاهية (أحمر، أصفر، أزرق)، تعبر عن مستقبل مشرق.', features: ['ألوان زاهية وساطعة', 'تغليف فوشيا وبنفسجي', 'للتعبير عن الفرح']
            },
            { id: `bg-9`, name: `بوكيه تخرج طب رقم 9`, price: `950 ج.م`, category: 'bouquet',
                images: [ 'product_images/grad_9_main.jpg', 'product_images/grad_9_side.jpg', 'product_images/grad_9_detail.jpg' ], 
                description: 'بوكيه مع أيقونات طبية صغيرة (سماعة، كبسولات).', features: ['إضافات طبية صغيرة', 'ورد أحمر وأبيض', 'لمسة خاصة لخريجي الطب']
            },
            { id: `bg-10`, name: `بوكيه تخرج هندسة رقم 10`, price: `950 ج.م`, category: 'bouquet',
                images: [ 'product_images/grad_10_main.jpg', 'product_images/grad_10_side.jpg', 'product_images/grad_10_detail.jpg' ], 
                description: 'بوكيه بألوان زرقاء داكنة مع أدوات هندسية مصغرة.', features: ['إضافات هندسية مصغرة', 'ألوان كحلية ورمادية', 'تغليف سادة']
            },
            { id: `bg-11`, name: `بوكيه الماجستير رقم 11`, price: `1200 ج.م`, category: 'bouquet',
                images: [ 'product_images/grad_11_main.jpg', 'product_images/grad_11_side.jpg', 'product_images/grad_11_detail.jpg' ], 
                description: 'بوكيه كبير الحجم ومناسب للإنجازات الكبيرة.', features: ['ورد جوري فاخر', 'تغليف رسمي وأنيق', 'بطاقة تهنئة طويلة']
            },
            { id: `bg-12`, name: `بوكيه اللامع رقم 12`, price: `700 ج.م`, category: 'bouquet',
                images: [ 'product_images/grad_12_main.jpg', 'product_images/grad_12_side.jpg', 'product_images/grad_12_detail.jpg' ], 
                description: 'زهور متنوعة مع تغليف لامع باللون الفضي والذهبي.', features: ['تغليف شديد اللمعان', 'زهور ملونة متناغمة', 'مثالي للحفلات المسائية']
            },
            { id: `bg-13`, name: `بوكيه الكلية العسكرية رقم 13`, price: `1150 ج.م`, category: 'bouquet',
                images: [ 'product_images/grad_13_main.jpg', 'product_images/grad_13_side.jpg', 'product_images/grad_13_detail.jpg' ], 
                description: 'بوكيه بألوان العلم المصري (أحمر، أبيض، أسود).', features: ['ألوان علم مصر', 'تغليف رسمي', 'خيار محترم للتهنئة']
            },
            { id: `bg-14`, name: `بوكيه نجاح الابتدائي رقم 14`, price: `550 ج.م`, category: 'bouquet',
                images: [ 'product_images/grad_14_main.jpg', 'product_images/grad_14_side.jpg', 'product_images/grad_14_detail.jpg' ], 
                description: 'بوكيه صغير ومبهج يناسب الأطفال.', features: ['زهور صغيرة وملونة', 'حلوى مضافة', 'مجسمات كرتونية']
            },
            { id: `bg-15`, name: `بوكيه الدكتوراه رقم 15`, price: `1500 ج.م`, category: 'bouquet',
                images: [ 'product_images/grad_15_main.jpg', 'product_images/grad_15_side.jpg', 'product_images/grad_15_detail.jpg' ], 
                description: 'أفخم بوكيه للتخرج، يتناسب مع درجة الدكتوراه.', features: ['ورد جوري وأوركيد', 'تغليف مخملي ثقيل', 'زجاجة عطر فاخرة']
            },
        ]
    },
    
    // د. مناديل كتب الكتاب (30 منتج - 3 مثال سابق + 27 جديد)
    napkin: [
        { // المنتج رقم 1 (مثال سابق)
            id: `n-1`, name: `منديل كتب كتاب فاخر بتطريز ذهبي`, price: `500 ج.م`, category: 'napkin',
            images: [ 'product_images/napkin_1_main.jpg', 'product_images/napkin_1_design.jpg', 'product_images/napkin_1_box.jpg' ], 
            description: 'منديل فاخر بتطريز يدوي دقيق وخيوط ذهبية لامعة. خيار الأناقة لحفل التوقيع.', features: ['تطريز يدوي دقيق', 'قماش قطني نقي', 'صندوق حفظ مميز']
        },
        { // المنتج رقم 2 (مثال سابق)
            id: `n-2`, name: `منديل كتابة العهد باللون الأبيض`, price: `450 ج.م`, category: 'napkin',
            images: [ 'product_images/napkin_2_main.jpg', 'product_images/napkin_2_fold.jpg', 'product_images/napkin_2_detail.jpg' ], 
            description: 'تصميم بسيط وراقي بخط عربي أنيق، يناسب كل الأذواق.', features: ['خط عربي مميز', 'قابل للغسل والكي', 'تغليف هدايا']
        },
        { // المنتج رقم 3 (مثال سابق)
            id: `n-3`, name: `منديل مطرز بخيوط فضية`, price: `550 ج.م`, category: 'napkin',
            images: [ 'product_images/napkin_3_main.jpg', 'product_images/napkin_3_front.jpg', 'product_images/napkin_3_back.jpg' ], 
            description: 'منديل مطرز بخيوط فضية لامعة وتفاصيل دقيقة من الدانتيل.', features: ['تطريز بخيوط فضية', 'دانتيل فاخر', 'صنع يدوي 100%']
        },
        { id: `n-4`, name: `منديل زفاف بالدانتيل الفرنسي رقم 4`, price: `600 ج.م`, category: 'napkin',
            images: [ 'product_images/napkin_4_main.jpg', 'product_images/napkin_4_front.jpg', 'product_images/napkin_4_back.jpg' ], 
            description: 'منديل محاط بإطار من الدانتيل الفرنسي الناعم.', features: ['دانتيل فرنسي أصلي', 'تطريز حريري', 'علبة كرتونية']
        },
        { id: `n-5`, name: `منديل عقد القرآن بخط الثلث رقم 5`, price: `700 ج.م`, category: 'napkin',
            images: [ 'product_images/napkin_5_main.jpg', 'product_images/napkin_5_front.jpg', 'product_images/napkin_5_back.jpg' ], 
            description: 'تصميم يركز على فن الخط العربي الأصيل.', features: ['خط الثلث يدوي', 'قماش قطن مصري', 'شحن سريع']
        },
        { id: `n-6`, name: `منديل كتب كتاب بالكريستال رقم 6`, price: `850 ج.م`, category: 'napkin',
            images: [ 'product_images/napkin_6_main.jpg', 'product_images/napkin_6_front.jpg', 'product_images/napkin_6_back.jpg' ], 
            description: 'تطريز مرصع بقطع كريستال صغيرة لامعة.', features: ['مرصع بالكريستال', 'تطريز ثلاثي الأبعاد', 'صندوق خشبي فاخر']
        },
        { id: `n-7`, name: `منديل بيج وذهبي رقم 7`, price: `520 ج.م`, category: 'napkin',
            images: [ 'product_images/napkin_7_main.jpg', 'product_images/napkin_7_front.jpg', 'product_images/napkin_7_back.jpg' ], 
            description: 'منديل بلون البيج الهادئ مع تطريز ذهبي خفيف.', features: ['لون بيج فاتح', 'تطريز خفيف وناعم', 'مناسب للحفلات البسيطة']
        },
        { id: `n-8`, name: `منديل ملكي بالورود رقم 8`, price: `750 ج.م`, category: 'napkin',
            images: [ 'product_images/napkin_8_main.jpg', 'product_images/napkin_8_front.jpg', 'product_images/napkin_8_back.jpg' ], 
            description: 'تطريز للأسماء مع باقة ورد صغيرة على الزوايا.', features: ['تطريز ورد صغير', 'قماش حريري', 'تخصيص كامل']
        },
        { id: `n-9`, name: `منديل بسيط سادة رقم 9`, price: `400 ج.م`, category: 'napkin',
            images: [ 'product_images/napkin_9_main.jpg', 'product_images/napkin_9_front.jpg', 'product_images/napkin_9_back.jpg' ], 
            description: 'منديل أبيض سادة مع تطريز للأسماء والتاريخ فقط.', features: ['أكثر بساطة ونعومة', 'خيوط قطنية', 'خيار اقتصادي']
        },
        { id: `n-10`, name: `منديل باللمسة الزرقاء رقم 10`, price: `620 ج.م`, category: 'napkin',
            images: [ 'product_images/napkin_10_main.jpg', 'product_images/napkin_10_front.jpg', 'product_images/napkin_10_back.jpg' ], 
            description: 'تطريز بخيوط زرقاء فاتحة مع عبارة "نصيبي".', features: ['تطريز أزرق فاتح', 'عبارة خاصة', 'تغليف بلاستيكي']
        },
        { id: `n-11`, name: `منديل باللون الأسود والفضي رقم 11`, price: `650 ج.م`, category: 'napkin',
            images: [ 'product_images/napkin_11_main.jpg', 'product_images/napkin_11_front.jpg', 'product_images/napkin_11_back.jpg' ], 
            description: 'منديل بتصميم جريء باللون الأسود وتطريز فضي.', features: ['قماش أسود فاخر', 'تطريز فضي لامع', 'مناسب للمناسبات الرسمية']
        },
        { id: `n-12`, name: `منديل بعبارة حب رقم 12`, price: `580 ج.م`, category: 'napkin',
            images: [ 'product_images/napkin_12_main.jpg', 'product_images/napkin_12_front.jpg', 'product_images/napkin_12_back.jpg' ], 
            description: 'تصميم يحمل عبارة حب رومانسية بخط اليد.', features: ['عبارة رومانسية مخصصة', 'إطار تطريز دائري', 'قماش خفيف الوزن']
        },
        { id: `n-13`, name: `منديل تطريز إنجليزي رقم 13`, price: `720 ج.م`, category: 'napkin',
            images: [ 'product_images/napkin_13_main.jpg', 'product_images/napkin_13_front.jpg', 'product_images/napkin_13_back.jpg' ], 
            description: 'تطريز باللغة الإنجليزية مع شكل تاجي فاخر.', features: ['تطريز بالإنجليزية', 'شكل تاجي مطرز', 'تفاصيل دقيقة']
        },
        { id: `n-14`, name: `منديل الريش رقم 14`, price: `800 ج.م`, category: 'napkin',
            images: [ 'product_images/napkin_14_main.jpg', 'product_images/napkin_14_front.jpg', 'product_images/napkin_14_back.jpg' ], 
            description: 'منديل مزين بحبات لؤلؤ وريش ناعم على الأطراف.', features: ['إضافة ريش ولؤلؤ', 'تطريز باللون البيج', 'صنع يدوي متقن']
        },
        { id: `n-15`, name: `منديل البهجة رقم 15`, price: `680 ج.م`, category: 'napkin',
            images: [ 'product_images/napkin_15_main.jpg', 'product_images/napkin_15_front.jpg', 'product_images/napkin_15_back.jpg' ], 
            description: 'منديل بتطريز ملون ومبهج يناسب حفلات الخطوبة المليئة بالألوان.', features: ['تطريز بألوان متعددة', 'تصميم عصري', 'كيس حفظ من القماش']
        },
        { id: `n-16`, name: `منديل كتابة العهد الفضي رقم 16`, price: `470 ج.م`, category: 'napkin',
            images: [ 'product_images/napkin_16_main.jpg', 'product_images/napkin_16_front.jpg', 'product_images/napkin_16_back.jpg' ], 
            description: 'تصميم بسيط بتطريز فضي على قماش قطني أبيض نقي.', features: ['تطريز فضي نقي', 'قماش قطني مريح', 'هدية زفاف ممتازة']
        },
        { id: `n-17`, name: `منديل اللؤلؤ الأبيض رقم 17`, price: `780 ج.م`, category: 'napkin',
            images: [ 'product_images/napkin_17_main.jpg', 'product_images/napkin_17_front.jpg', 'product_images/napkin_17_back.jpg' ], 
            description: 'منديل فاخر مزين بحبات اللؤلؤ الأبيض الصغير على الحواف.', features: ['حبات لؤلؤ مخيطة', 'تطريز اسم العروسين', 'صندوق عرض زجاجي']
        },
        { id: `n-18`, name: `منديل بنقوش إسلامية رقم 18`, price: `820 ج.م`, category: 'napkin',
            images: [ 'product_images/napkin_18_main.jpg', 'product_images/napkin_18_front.jpg', 'product_images/napkin_18_back.jpg' ], 
            description: 'تطريز دقيق بنقوش إسلامية هندسية حول النص.', features: ['نقوش هندسية إسلامية', 'خيوط حريرية', 'تصميم فريد']
        },
        { id: `n-19`, name: `منديل الخط الديواني رقم 19`, price: `750 ج.م`, category: 'napkin',
            images: [ 'product_images/napkin_19_main.jpg', 'product_images/napkin_19_front.jpg', 'product_images/napkin_19_back.jpg' ], 
            description: 'كتابة الأسماء والتاريخ بالخط الديواني الأنيق.', features: ['خط ديواني فخم', 'إطار تطريز بسيط', 'قماش شمواه']
        },
        { id: `n-20`, name: `منديل الـ Rose Gold رقم 20`, price: `670 ج.م`, category: 'napkin',
            images: [ 'product_images/napkin_20_main.jpg', 'product_images/napkin_20_front.jpg', 'product_images/napkin_20_back.jpg' ], 
            description: 'تطريز باللون النحاسي الفاتح (Rose Gold)، لون عصري وجذاب.', features: ['خيوط Rose Gold', 'لون قماش أوف وايت', 'مناسب لفساتين الـ Rose Gold']
        },
        { id: `n-21`, name: `منديل الزاوية المربعة رقم 21`, price: `530 ج.م`, category: 'napkin',
            images: [ 'product_images/napkin_21_main.jpg', 'product_images/napkin_21_front.jpg', 'product_images/napkin_21_back.jpg' ], 
            description: 'تصميم مربع كلاسيكي مع تطريز كثيف على الزوايا الأربع.', features: ['تطريز كثيف على الزوايا', 'قماش قطن ناعم', 'سهولة في التخزين']
        },
        { id: `n-22`, name: `منديل التاريخ الروماني رقم 22`, price: `790 ج.م`, category: 'napkin',
            images: [ 'product_images/napkin_22_main.jpg', 'product_images/napkin_22_front.jpg', 'product_images/napkin_22_back.jpg' ], 
            description: 'تطريز للتاريخ بالأرقام الرومانية، لمسة مختلفة.', features: ['التاريخ بالأرقام الرومانية', 'تطريز أسود وذهبي', 'تصميم غريب ومميز']
        },
        { id: `n-23`, name: `منديل الفراشة رقم 23`, price: `650 ج.م`, category: 'napkin',
            images: [ 'product_images/napkin_23_main.jpg', 'product_images/napkin_23_front.jpg', 'product_images/napkin_23_back.jpg' ], 
            description: 'تطريز شكل فراشة على الأطراف، رمز للحرية والجمال.', features: ['شكل فراشة مطرز', 'خيوط ملونة ناعمة', 'قماش أبيض ناصع']
        },
        { id: `n-24`, name: `منديل الشياكة التركية رقم 24`, price: `740 ج.م`, category: 'napkin',
            images: [ 'product_images/napkin_24_main.jpg', 'product_images/napkin_24_front.jpg', 'product_images/napkin_24_back.jpg' ], 
            description: 'تصميم مستوحى من التطريز التركي الفخم.', features: ['نقوش تركية مميزة', 'تطريز أحمر وذهبي', 'صندوق قماش سميك']
        },
        { id: `n-25`, name: `منديل باسم العائلة رقم 25`, price: `900 ج.م`, category: 'napkin',
            images: [ 'product_images/napkin_25_main.jpg', 'product_images/napkin_25_front.jpg', 'product_images/napkin_25_back.jpg' ], 
            description: 'تطريز الأسماء الثلاثية أو اللقب العائلي.', features: ['تطريز باسم العائلة', 'خط يدوي مميز', 'يصلح كذكرى للعائلتين']
        },
        { id: `n-26`, name: `منديل قلب متصل رقم 26`, price: `590 ج.م`, category: 'napkin',
            images: [ 'product_images/napkin_26_main.jpg', 'product_images/napkin_26_front.jpg', 'product_images/napkin_26_back.jpg' ], 
            description: 'تطريز لقلبين متصلين بخط رفيع أسفل الأسماء.', features: ['شكل قلب متصل', 'تطريز وردي وأحمر', 'قماش قطني ناعم']
        },
        { id: `n-27`, name: `منديل العهد بالفضة رقم 27`, price: `710 ج.م`, category: 'napkin',
            images: [ 'product_images/napkin_27_main.jpg', 'product_images/napkin_27_front.jpg', 'product_images/napkin_27_back.jpg' ], 
            description: 'تطريز بأسلاك فضية رفيعة بدلاً من الخيوط التقليدية.', features: ['أسلاك فضية رفيعة', 'تطريز دائم ولا يبهت', 'علبة معدنية للحفظ']
        },
        { id: `n-28`, name: `منديل كلاسيك بالورد رقم 28`, price: `630 ج.م`, category: 'napkin',
            images: [ 'product_images/napkin_28_main.jpg', 'product_images/napkin_28_front.jpg', 'product_images/napkin_28_back.jpg' ], 
            description: 'تصميم مستوحى من مناديل الزفاف القديمة.', features: ['شكل تقليدي كلاسيكي', 'تطريز سميك', 'قماش حريري مطبوع']
        },
        { id: `n-29`, name: `منديل الفخامة الهندية رقم 29`, price: `950 ج.م`, category: 'napkin',
            images: [ 'product_images/napkin_29_main.jpg', 'product_images/napkin_29_front.jpg', 'product_images/napkin_29_back.jpg' ], 
            description: 'تطريز كثيف باللون الأحمر والذهبي يشبه نقوش الساري الهندي.', features: ['نقوش هندية فخمة', 'تطريز كامل المنديل', 'أفخم خامة']
        },
        { id: `n-30`, name: `منديل التوقيع البارز رقم 30`, price: `880 ج.م`, category: 'napkin',
            images: [ 'product_images/napkin_30_main.jpg', 'product_images/napkin_30_front.jpg', 'product_images/napkin_30_back.jpg' ], 
            description: 'تطريز بخط سميك وبارز يبرز الأسماء والتاريخ.', features: ['تطريز بارز وسميك', 'صندوق مخملي أسود', 'تنسيق يدوي']
        }
    ],

    // هـ. شنط الهند لولي (30 منتج - 3 مثال سابق + 27 جديد)
    bag: [
        { // المنتج رقم 1 (مثال سابق)
            id: `bag-1`, name: `شنطة الهند لولي المطرزة بالخرز`, price: `450 ج.م`, category: 'bag',
            images: [ 'product_images/bag_1_main.jpg', 'product_images/bag_1_open.jpg', 'product_images/bag_1_worn.jpg' ], 
            description: 'شنطة يدوية الصنع بتطريز هندي تقليدي مزينة بالخرز واللؤلؤ. لمسة أنيقة ومختلفة.', features: ['100% تطريز يدوي', 'مبطنة من الداخل بالحرير', 'حزام كتف معدني فاخر']
        },
        { // المنتج رقم 2 (مثال سابق)
            id: `bag-2`, name: `شنطة بوهو بتفاصيل شرقية`, price: `400 ج.م`, category: 'bag',
            images: [ 'product_images/bag_2_main.jpg', 'product_images/bag_2_detail.jpg', 'product_images/bag_2_back.jpg' ], 
            description: 'تصميم بوهيمي بألوان ترابية مطرزة بخيوط صوفية.', features: ['تصميم بوهو فريد', 'خامات طبيعية', 'جيوب داخلية واسعة']
        },
        { // المنتج رقم 3 (مثال سابق)
            id: `bag-3`, name: `شنطة هندية كلاسيكية حمراء`, price: `500 ج.م`, category: 'bag',
            images: [ 'product_images/bag_3_main.jpg', 'product_images/bag_3_closed.jpg', 'product_images/bag_3_top.jpg' ], 
            description: 'شنطة حمراء بلمسة كلاسيكية ذهبية، مثالية للسهرات والمناسبات.', features: ['لون أحمر ملكي', 'تطريز كثيف', 'إغلاق مغناطيسي آمن']
        },
        { id: `bag-4`, name: `شنطة لولي بالخرز الذهبي رقم 4`, price: `550 ج.م`, category: 'bag',
            images: [ 'product_images/bag_4_main.jpg', 'product_images/bag_4_open.jpg', 'product_images/bag_4_worn.jpg' ], 
            description: 'شنطة باللون الأسود والتطريز بالخرز الذهبي اللامع.', features: ['خرز ذهبي نقي', 'قماش مخملي أسود', 'حزام كتف طويل']
        },
        { id: `bag-5`, name: `شنطة كتف مطرزة رقم 5`, price: `380 ج.م`, category: 'bag',
            images: [ 'product_images/bag_5_main.jpg', 'product_images/bag_5_open.jpg', 'product_images/bag_5_worn.jpg' ], 
            description: 'شنطة كتف عملية بتطريز وردي فاتح على قماش أزرق.', features: ['تطريز وردي وأزرق', 'حجم متوسط مناسب', 'قفل سحاب']
        },
        { id: `bag-6`, name: `شنطة الهلال رقم 6`, price: `470 ج.م`, category: 'bag',
            images: [ 'product_images/bag_6_main.jpg', 'product_images/bag_6_open.jpg', 'product_images/bag_6_worn.jpg' ], 
            description: 'شنطة على شكل هلال مزينة باللؤلؤ والترتر.', features: ['شكل هلال مميز', 'لؤلؤ وترتر لامع', 'مناسبة للأعراس']
        },
        { id: `bag-7`, name: `شنطة بوم بوم رقم 7`, price: `350 ج.م`, category: 'bag',
            images: [ 'product_images/bag_7_main.jpg', 'product_images/bag_7_open.jpg', 'product_images/bag_7_worn.jpg' ], 
            description: 'شنطة بوهيمية بتفاصيل من كرات البوم بوم الملونة.', features: ['كرات بوم بوم متعددة', 'تصميم مرح وجذاب', 'قماش كتان']
        },
        { id: `bag-8`, name: `شنطة يد هندية رقم 8`, price: `600 ج.م`, category: 'bag',
            images: [ 'product_images/bag_8_main.jpg', 'product_images/bag_8_open.jpg', 'product_images/bag_8_worn.jpg' ], 
            description: 'شنطة كبيرة الحجم مطرزة بالكامل بنقوش تقليدية.', features: ['حجم كبير وواسع', 'تطريز كثيف', 'مبطنة بشكل ممتاز']
        },
        { id: `bag-9`, name: `شنطة الزمرد رقم 9`, price: `580 ج.م`, category: 'bag',
            images: [ 'product_images/bag_9_main.jpg', 'product_images/bag_9_open.jpg', 'product_images/bag_9_worn.jpg' ], 
            description: 'قماش باللون الزمردي (الأخضر الداكن) مع تطريز نحاسي.', features: ['لون أخضر زمردي', 'تطريز نحاسي يدوي', 'شكل مستطيل كلاسيكي']
        },
        { id: `bag-10`, name: `شنطة الفضة رقم 10`, price: `650 ج.م`, category: 'bag',
            images: [ 'product_images/bag_10_main.jpg', 'product_images/bag_10_open.jpg', 'product_images/bag_10_worn.jpg' ], 
            description: 'شنطة فضية لامعة مرصعة بأحجار صغيرة، مناسبة للسهرات.', features: ['لون فضي لامع', 'أحجار كريمة صغيرة', 'قفل مغناطيسي قوي']
        },
        { id: `bag-11`, name: `شنطة الورد المكسيكي رقم 11`, price: `420 ج.م`, category: 'bag',
            images: [ 'product_images/bag_11_main.jpg', 'product_images/bag_11_open.jpg', 'product_images/bag_11_worn.jpg' ], 
            description: 'تطريز لورود كبيرة وملونة على قماش داكن.', features: ['تطريز ورد كبير', 'ألوان زاهية وساطعة', 'قماش دنيم']
        },
        { id: `bag-12`, name: `شنطة الكلاتش المطرزة رقم 12`, price: `520 ج.م`, category: 'bag',
            images: [ 'product_images/bag_12_main.jpg', 'product_images/bag_12_open.jpg', 'product_images/bag_12_worn.jpg' ], 
            description: 'شنطة كلاتش صغيرة بتطريز هندسي دقيق.', features: ['شكل كلاتش رفيع', 'تطريز هندسي متماثل', 'حجم مثالي للموبايل والمفاتيح']
        },
        { id: `bag-13`, name: `شنطة الهند لولي التراثية رقم 13`, price: `480 ج.م`, category: 'bag',
            images: [ 'product_images/bag_13_main.jpg', 'product_images/bag_13_open.jpg', 'product_images/bag_13_worn.jpg' ], 
            description: 'تصميم يمزج بين الألوان الترابية والتطريز التقليدي القديم.', features: ['تصميم تراثي قديم', 'ألوان ترابية هادئة', 'بطانة داخلية قطنية']
        },
        { id: `bag-14`, name: `شنطة الشراشيب الطويلة رقم 14`, price: `440 ج.م`, category: 'bag',
            images: [ 'product_images/bag_14_main.jpg', 'product_images/bag_14_open.jpg', 'product_images/bag_14_worn.jpg' ], 
            description: 'شنطة مزينة بشراشيب طويلة من الخيوط الملونة.', features: ['شراشيب طويلة وكثيفة', 'جلد صناعي عالي الجودة', 'تصميم عصري']
        },
        { id: `bag-15`, name: `شنطة الصندوق رقم 15`, price: `700 ج.م`, category: 'bag',
            images: [ 'product_images/bag_15_main.jpg', 'product_images/bag_15_open.jpg', 'product_images/bag_15_worn.jpg' ], 
            description: 'شنطة صلبة على شكل صندوق مزينة بتطريز كريستالي.', features: ['شكل صندوق صلب', 'تطريز كريستالي لامع', 'حزام سلسلة ذهبي']
        },
        { id: `bag-16`, name: `شنطة الهنود الحمر رقم 16`, price: `490 ج.م`, category: 'bag',
            images: [ 'product_images/bag_16_main.jpg', 'product_images/bag_16_open.jpg', 'product_images/bag_16_worn.jpg' ], 
            description: 'تطريز مستوحى من قبائل الهنود الحمر مع ريش إضافي.', features: ['ريش طبيعي وزينة', 'نقوش هندسية دقيقة', 'إغلاق بزر مغناطيسي']
        },
        { id: `bag-17`, name: `شنطة النيون رقم 17`, price: `460 ج.م`, category: 'bag',
            images: [ 'product_images/bag_17_main.jpg', 'product_images/bag_17_open.jpg', 'product_images/bag_17_worn.jpg' ], 
            description: 'تطريز بخيوط النيون الفلورية (تضيء في الظلام).', features: ['خيوط نيون فلورية', 'تصميم غريب ومميز', 'مناسبة للحفلات']
        },
        { id: `bag-18`, name: `شنطة الجلد المطرز رقم 18`, price: `530 ج.م`, category: 'bag',
            images: [ 'product_images/bag_18_main.jpg', 'product_images/bag_18_open.jpg', 'product_images/bag_18_worn.jpg' ], 
            description: 'قماش من الجلد الصناعي الفاخر مع تطريز بسيط في المنتصف.', features: ['جلد فاخر', 'تطريز مركزي أنيق', 'بطانة قطنية']
        },
        { id: `bag-19`, name: `شنطة البومة رقم 19`, price: `410 ج.م`, category: 'bag',
            images: [ 'product_images/bag_19_main.jpg', 'product_images/bag_19_open.jpg', 'product_images/bag_19_worn.jpg' ], 
            description: 'تصميم على شكل بومة مطرزة بالخرز الملون.', features: ['شكل بومة مطرز', 'تفاصيل دقيقة للوجه', 'تصميم مرح ومبتكر']
        },
        { id: `bag-20`, name: `شنطة الشبك الذهبي رقم 20`, price: `620 ج.م`, category: 'bag',
            images: [ 'product_images/bag_20_main.jpg', 'product_images/bag_20_open.jpg', 'product_images/bag_20_worn.jpg' ], 
            description: 'شنطة شبكية ذهبية مطرزة باللؤلؤ الأبيض.', features: ['شبك ذهبي لامع', 'لؤلؤ أبيض نقي', 'حجم صغير وأنيق']
        },
        { id: `bag-21`, name: `شنطة الـ Cross-Body رقم 21`, price: `390 ج.م`, category: 'bag',
            images: [ 'product_images/bag_21_main.jpg', 'product_images/bag_21_open.jpg', 'product_images/bag_21_worn.jpg' ], 
            description: 'شنطة كروس بودي عملية ومطرزة بخطوط ملونة.', features: ['حزام كروس بودي', 'تطريز خطوط هندسية', 'قفل كبسولة']
        },
        { id: `bag-22`, name: `شنطة الشيفون الهندي رقم 22`, price: `570 ج.م`, category: 'bag',
            images: [ 'product_images/bag_22_main.jpg', 'product_images/bag_22_open.jpg', 'product_images/bag_22_worn.jpg' ], 
            description: 'شنطة من قماش الشيفون المطرز بالورود الناعمة.', features: ['قماش شيفون ناعم', 'تطريز ورود صغيرة', 'شكل دائري بسيط']
        },
        { id: `bag-23`, name: `شنطة الخيش رقم 23`, price: `360 ج.م`, category: 'bag',
            images: [ 'product_images/bag_23_main.jpg', 'product_images/bag_23_open.jpg', 'product_images/bag_23_worn.jpg' ], 
            description: 'شنطة من الخيش الطبيعي مطرزة بخيوط حمراء.', features: ['خيش طبيعي 100%', 'تطريز يدوي أحمر', 'مناسبة للإطلالات الصيفية']
        },
        { id: `bag-24`, name: `شنطة القطيفة رقم 24`, price: `510 ج.م`, category: 'bag',
            images: [ 'product_images/bag_24_main.jpg', 'product_images/bag_24_open.jpg', 'product_images/bag_24_worn.jpg' ], 
            description: 'شنطة من قماش القطيفة (المخمل) الأسود بتطريز ذهبي.', features: ['قماش قطيفة فاخر', 'تطريز ذهبي كثيف', 'تصميم شتوي أنيق']
        },
        { id: `bag-25`, name: `شنطة الساري رقم 25`, price: `630 ج.م`, category: 'bag',
            images: [ 'product_images/bag_25_main.jpg', 'product_images/bag_25_open.jpg', 'product_images/bag_25_worn.jpg' ], 
            description: 'مصنوعة من قماش ساري هندي أصلي مطرز بالترتر.', features: ['قماش ساري أصلي', 'ألوان زاهية وساطعة', 'زينة ترتر كثيفة']
        },
        { id: `bag-26`, name: `شنطة الفسيفساء رقم 26`, price: `590 ج.م`, category: 'bag',
            images: [ 'product_images/bag_26_main.jpg', 'product_images/bag_26_open.jpg', 'product_images/bag_26_worn.jpg' ], 
            description: 'تطريز يجمع بين ألوان وقطع صغيرة تشبه الفسيفساء.', features: ['تطريز فسيفسائي دقيق', 'شكل دائري فريد', 'إغلاق رباط']
        },
        { id: `bag-27`, name: `شنطة الـ Clutch الطويلة رقم 27`, price: `540 ج.م`, category: 'bag',
            images: [ 'product_images/bag_27_main.jpg', 'product_images/bag_27_open.jpg', 'product_images/bag_27_worn.jpg' ], 
            description: 'كلاتش طويل ونحيف بتطريز خطي هندسي.', features: ['تصميم نحيف وطويل', 'بطانة حريرية ناعمة', 'حزام كتف قابل للإزالة']
        },
        { id: `bag-28`, name: `شنطة الطاووس رقم 28`, price: `680 ج.م`, category: 'bag',
            images: [ 'product_images/bag_28_main.jpg', 'product_images/bag_28_open.jpg', 'product_images/bag_28_worn.jpg' ], 
            description: 'مطرزة على شكل ريش الطاووس بألوانه الزاهية (أزرق وأخضر).', features: ['تطريز ريش الطاووس', 'ألوان زاهية وقوية', 'شكل مميز وجذاب']
        },
        { id: `bag-29`, name: `شنطة البساطة رقم 29`, price: `370 ج.م`, category: 'bag',
            images: [ 'product_images/bag_29_main.jpg', 'product_images/bag_29_open.jpg', 'product_images/bag_29_worn.jpg' ], 
            description: 'شنطة سادة بلون واحد وتطريز خفيف جداً على الأطراف.', features: ['لون سادة وهادئ', 'تطريز طرفي ناعم', 'قماش شمواه بسيط']
        },
        { id: `bag-30`, name: `شنطة الذهب المجدول رقم 30`, price: `750 ج.م`, category: 'bag',
            images: [ 'product_images/bag_30_main.jpg', 'product_images/bag_30_open.jpg', 'product_images/bag_30_worn.jpg' ], 
            description: 'تطريز بالكامل بخيوط ذهبية سميكة ومجدولة.', features: ['تطريز ذهبي مجدول', 'أفخم شنطة في المجموعة', 'مناسبة جداً للسهرات الكبرى']
        }
    ],
    
    // وظيفة مساعدة لاسترداد جميع منتجات البوكيهات بـ ID (تم تحديث الفلتر ليعمل مع القائمة الجديدة)
    getAllBouquetProducts() {
        return [
            // تم حذف: ...this.bouquet_products.love,
            ...this.bouquet_products.bride,
            ...this.bouquet_products.graduation
        ].filter(p => p.id); 
    },

    // وظيفة مساعدة لاسترداد كل المنتجات (تم تحديث الفلتر ليعمل مع القائمة الجديدة)
    getAllProducts() {
        return [
            ...this.getAllBouquetProducts(),
            ...this.napkin,
            ...this.bag
        ].filter(p => p.id);
    }
};

// 3. البيانات العامة للمتجر
let favoriteProducts = JSON.parse(localStorage.getItem('yoyoFavorites')) || [];


// 4. العناصر الرئيسية في الصفحة (DOM Elements)
const welcomeSection = document.getElementById('welcome-hero-section');
const productsView = document.getElementById('products-view');
const productsHeading = document.getElementById('products-heading');
const productGrid = document.getElementById('product-grid');
const dynamicContentArea = document.getElementById('dynamic-content-area'); 
const modalOverlay = document.getElementById('product-modal-overlay');
const closeModalBtn = document.getElementById('close-modal-btn');
const modalDetailContent = document.getElementById('modal-detail-content');
const searchIcon = document.getElementById('search-icon');
const favoritesIcon = document.getElementById('favorites-icon');
const globalSearchBar = document.getElementById('global-search-bar');
const searchInput = document.getElementById('search-input');
const executeSearchBtn = document.getElementById('execute-search-btn');

// 5. وظيفة تحديث حالة أيقونة المفضلة في الـ Header
function updateFavoritesIconState() {
    if (favoriteProducts.length > 0) {
        favoritesIcon.classList.add('active');
    } else {
        favoritesIcon.classList.remove('active');
    }
}

// 6. وظيفة تبديل المنتج في المفضلة
function toggleFavorite(productId, productCategory) {
    const productList = productsData.getAllProducts();
    const product = productList.find(p => p.id === productId && p.category === productCategory);
    
    if (!product) return;

    const existingIndex = favoriteProducts.findIndex(p => p.id === productId);

    if (existingIndex > -1) {
        // المنتج موجود، يتم إزالته
        favoriteProducts.splice(existingIndex, 1);
        alert(`تم إزالة "${product.name}" من المفضلة.`);
    } else {
        // المنتج غير موجود، يتم إضافته
        favoriteProducts.push(product);
        alert(`تم إضافة "${product.name}" إلى المفضلة!`);
    }

    // حفظ التغييرات وتحديث الواجهة
    localStorage.setItem('yoyoFavorites', JSON.stringify(favoriteProducts));
    updateFavoritesIconState(); 

    // تحديث أيقونة القلب على الكارت إذا كانت الشاشة تعرض المنتجات
    const cardIcon = document.querySelector(`.product-card[data-id="${productId}"] .favorite-icon-btn`);
    if (cardIcon) {
        cardIcon.classList.toggle('active', existingIndex === -1);
    }
}


// 7. وظيفة بناء كارت المنتج
function createProductCard(product, category) {
    const card = document.createElement('div');
    card.classList.add('product-card');
    card.setAttribute('data-id', product.id);
    card.setAttribute('data-category', category); 
    
    // فحص ما إذا كان المنتج مفضلاً
    const isFavorite = favoriteProducts.some(p => p.id === product.id);

    // ملاحظة: images[0] هو مسار الصورة الرئيسية للواجهة
    card.innerHTML = `
        <i class="fas fa-heart favorite-icon-btn ${isFavorite ? 'active' : ''}" 
            data-id="${product.id}" data-category="${category}"></i>
        <img src="${product.images[0]}" alt="${product.name}" class="product-image">
        <div class="product-info">
            <p class="product-name">${product.name}</p>
            <p class="product-price">${product.price}</p>
        </div>
    `;
    
    // إضافة مستمع لزر المفضلة
    card.querySelector('.favorite-icon-btn').addEventListener('click', (e) => {
        e.stopPropagation(); // منع فتح نافذة التفاصيل
        toggleFavorite(e.target.getAttribute('data-id'), e.target.getAttribute('data-category'));
    });

    return card;
}

// 8. وظيفة تصفية المنتجات (تستخدم للبحث والمفضلة)
function filterAndRenderProducts(products, heading) {
    productsHeading.textContent = heading;
    productGrid.innerHTML = '';
    dynamicContentArea.innerHTML = ''; 
    
    if (products.length === 0) {
        productGrid.innerHTML = '<p style="text-align: center; font-size: 1.5rem; color: #E84D8A; padding: 50px;">لا توجد منتجات مطابقة حالياً.</p>';
        return;
    }

    products.forEach(product => {
        const card = createProductCard(product, product.category);
        productGrid.appendChild(card);
    });

    welcomeSection.classList.add('hidden');
    productsView.classList.remove('hidden');
}

// 9. وظيفة تنفيذ البحث
function executeSearch() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    
    if (searchTerm.length < 2) {
        alert('الرجاء إدخال كلمتين أو أكثر للبحث.');
        return;
    }

    const allProducts = productsData.getAllProducts();
    const searchResults = allProducts.filter(product => 
        product.name.toLowerCase().includes(searchTerm) || 
        product.description.toLowerCase().includes(searchTerm) ||
        product.id.toLowerCase().includes(searchTerm)
    );

    filterAndRenderProducts(searchResults, `نتائج البحث عن: "${searchInput.value}" (${searchResults.length} منتج)`);
    
    welcomeSection.classList.add('hidden');
    productsView.classList.remove('hidden');
    
    document.querySelectorAll('.main-nav a').forEach(a => a.classList.remove('active-link'));
}

// 10. وظيفة عرض المنتجات المفضلة
function renderFavorites() {
    filterAndRenderProducts(favoriteProducts, `💖 المنتجات المفضلة (${favoriteProducts.length} منتج)`);
    
    globalSearchBar.classList.add('hidden');
}

// 11. وظيفة عرض قسم السوشيل ميديا الجديد
function renderSocialMediaSection() {
    productsHeading.textContent = '📱 تابعونا وتواصلوا معنا';
    productGrid.innerHTML = '';
    globalSearchBar.classList.add('hidden');

    const socialContent = document.createElement('div');

    socialContent.innerHTML = `
        <div class="social-links-grid">
            <a href="${socialLinks.facebook}" target="_blank" class="social-link-card" data-platform="facebook">
                <i class="fab fa-facebook-f"></i>
                <span>فيس بوك</span>
                <p>صفحتنا الرسمية</p>
            </a>
            <a href="${socialLinks.instagram}" target="_blank" class="social-link-card" data-platform="instagram">
                <i class="fab fa-instagram"></i>
                <span>انستجرام</span>
                <p>آخر التصاميم والصور</p>
            </a>
            <a href="${socialLinks.tiktok}" target="_blank" class="social-link-card" data-platform="tiktok">
                <i class="fab fa-tiktok"></i>
                <span>تيك توك</span>
                <p>فيديوهات المنتجات الجديدة</p>
            </a>
             <a href="https://wa.me/${socialLinks.whatsapp}" target="_blank" class="social-link-card" data-platform="whatsapp">
                <i class="fab fa-whatsapp"></i>
                <span>واتساب</span>
                <p>تواصل معنا مباشرة</p>
            </a>
        </div>
    `;

    dynamicContentArea.innerHTML = '';
    dynamicContentArea.appendChild(socialContent);

    productGrid.classList.add('hidden');

    welcomeSection.classList.add('hidden');
    productsView.classList.remove('hidden');
}

// 12. وظيفة عرض أقسام البوكيهات الفرعية 
function renderBouquetSections() {
    productsHeading.textContent = '🌸 أقسام البوكيهات الرئيسية';
    productGrid.innerHTML = '';
    dynamicContentArea.innerHTML = '';
    productGrid.classList.remove('hidden'); 

    const sectionGrid = document.createElement('div');
    sectionGrid.classList.add('category-selection-grid');
    
    productsData.bouquet_sections.forEach(section => {
        const card = document.createElement('div');
        card.classList.add('category-card');
        card.setAttribute('data-section-key', section.key);
        card.textContent = section.name;
        card.addEventListener('click', () => {
            renderSectionProducts('bouquet', section.key, section.name);
        });
        sectionGrid.appendChild(card);
    });
    dynamicContentArea.appendChild(sectionGrid);

    welcomeSection.classList.add('hidden');
    productsView.classList.remove('hidden');
}


// 13. وظيفة عرض المنتجات حسب القسم المحدد (بوكيهات ومناديل وشنط)
function renderSectionProducts(mainCategory, subKey, headingText) {
    productsHeading.textContent = headingText;
    productGrid.innerHTML = '';
    dynamicContentArea.innerHTML = ''; 
    productGrid.classList.remove('hidden');

    let products = [];

    if (mainCategory === 'bouquet') {
        products = productsData.bouquet_products[subKey] || [];
        // فحص عدد الأقسام المتبقية لإظهار زر العودة
        if (productsData.bouquet_sections.length > 1) {
            const backBtn = document.createElement('button');
            backBtn.textContent = '← العودة لأقسام البوكيهات';
            backBtn.classList.add('hero-button');
            backBtn.style.marginBottom = '30px';
            backBtn.style.padding = '10px 20px';
            backBtn.addEventListener('click', renderBouquetSections);
            dynamicContentArea.appendChild(backBtn);
            productsHeading.style.marginTop = '0';
        }
    } else if (mainCategory === 'napkin') {
        products = productsData.napkin;
        renderNapkinNavigation(); 
    } else if (mainCategory === 'bag') {
        products = productsData.bag;
    }
    
    products.forEach(product => {
        const card = createProductCard(product, mainCategory);
        productGrid.appendChild(card);
    });

    welcomeSection.classList.add('hidden');
    productsView.classList.remove('hidden');
}


// 14. وظيفة التنقل لـ "مناديل كتب الكتاب"
function renderNapkinNavigation() {
    const navBar = document.createElement('div');
    navBar.classList.add('napkin-nav-bar');

    const button = document.createElement('button');
    const count = productsData.napkin.length;
    button.textContent = `جميع التصاميم (${count} منتج)`;
    button.classList.add('napkin-nav-btn', 'active');
    button.setAttribute('data-section', 'all');
    
    navBar.appendChild(button);
    dynamicContentArea.appendChild(navBar);
}

// 15. وظيفة التعامل مع زر شراء الآن (الواتساب)
function handleBuyNow(product) {
    alert('تم! سيتم الآن توجيهك إلى محادثة واتساب لإتمام عملية الشراء.');

    const whatsappNumber = socialLinks.whatsapp; 
    const messageText = `مرحباً، أرغب في شراء المنتج التالي:
الاسم: ${product.name}
الرقم/ID: ${product.id}
السعر: ${product.price}
الوصف: ${product.description.substring(0, 50)}...`;

    const encodedMessage = encodeURIComponent(messageText);
    
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    window.open(whatsappURL, '_blank');

    modalOverlay.classList.remove('active');
}

// 16. وظيفة عرض تفاصيل المنتج (Modal)
function renderProductDetail(product) {
    const { name, price, images, description, features, id, category } = product;
    
    // images[0] هو الصورة الرئيسية، images[1] و images[2] هما المصغرتان الثانية والثالثة
    const thumbnailsHTML = images.map((imgSrc, index) => `
        <img src="${imgSrc}" alt="${name} - صورة ${index + 1}" class="detail-thumbnail" data-index="${index}">
    `).join('');

    modalDetailContent.innerHTML = `
        <div class="detail-image-box">
            <img src="${images[0]}" alt="${name} - صورة رئيسية" class="detail-main-image" id="main-detail-image">
            <div class="detail-thumbnails" id="product-thumbnails">
                ${thumbnailsHTML}
            </div>
        </div>
        <div class="detail-info">
            <h3>${name}</h3>
            <p class="detail-price">${price}</p>
            
            <div class="detail-description">
                <h4>وصف المنتج</h4>
                <p>${description}</p>
            </div>
            
            <div class="detail-features">
                <h4>الميزات الأساسية</h4>
                <ul>
                    ${features.map(f => `<li><i class="fas fa-check-circle"></i> ${f}</li>`).join('')}
                </ul>
            </div>
            
            <button class="buy-now-btn" id="buy-now-btn"><i class="fas fa-money-bill-wave"></i> شراء الآن</button>
        </div>
    `;

    const mainImage = document.getElementById('main-detail-image');
    const thumbnailsContainer = document.getElementById('product-thumbnails');
    const thumbnailImages = thumbnailsContainer.querySelectorAll('.detail-thumbnail');

    if (thumbnailImages.length > 0) {
        thumbnailImages[0].classList.add('active');
    }

    thumbnailImages.forEach(thumb => {
        thumb.addEventListener('click', (e) => {
            thumbnailImages.forEach(t => t.classList.remove('active'));
            mainImage.src = e.target.src;
            e.target.classList.add('active');
        });
    });

    document.getElementById('buy-now-btn').addEventListener('click', () => {
        handleBuyNow(product);
    });

    modalOverlay.classList.add('active');
}


// 17. المُستمعات للأحداث (Event Listeners)

// تفعيل/إخفاء شريط البحث
searchIcon.addEventListener('click', () => {
    globalSearchBar.classList.toggle('hidden');
    if (!globalSearchBar.classList.contains('hidden')) {
        searchInput.focus();
        productsView.classList.remove('hidden');
        welcomeSection.classList.add('hidden');
        productsHeading.textContent = '🔎 ابحث عن منتجك الآن';
        productGrid.innerHTML = '';
        dynamicContentArea.innerHTML = '';
        productGrid.classList.remove('hidden');
    }
});

// تنفيذ البحث عند الضغط على الزر
executeSearchBtn.addEventListener('click', executeSearch);

// تنفيذ البحث عند الضغط على Enter في حقل البحث
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        executeSearch();
    }
});

// عرض المفضلة عند الضغط على أيقونة القلب
favoritesIcon.addEventListener('click', renderFavorites);

// التنقل في القائمة الرئيسية
document.querySelectorAll('.main-nav a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        globalSearchBar.classList.add('hidden');
        
        document.querySelectorAll('.main-nav a').forEach(a => a.classList.remove('active-link'));
        e.target.classList.add('active-link');

        const category = e.target.getAttribute('data-category');
        if (category === 'bouquet') {
            renderBouquetSections(); 
        } else if (category === 'napkin') {
            renderSectionProducts('napkin', 'all', '📜 مناديل كتب الكتاب الحصرية');
        } else if (category === 'bag') {
            renderSectionProducts('bag', 'all', '👝 شنط الهند لولي المطرزة');
        } else if (category === 'social') { 
            renderSocialMediaSection();
        } else {
            productsView.classList.add('hidden');
            welcomeSection.classList.remove('hidden');
        }
    });
});

// مُستمع أحداث لـ (Product Grid) للتعامل مع الضغط على المنتجات (يعمل للجميع)
productGrid.addEventListener('click', (e) => {
    if (e.target.classList.contains('favorite-icon-btn')) {
        return; 
    }
    
    const card = e.target.closest('.product-card');
    if (!card) return; 

    const productId = card.getAttribute('data-id');
    const category = card.getAttribute('data-category');

    let product = null;

    if (category === 'napkin' || category === 'bag') {
        product = productsData[category].find(p => p.id === productId);
    } else { 
        product = productsData.getAllBouquetProducts().find(p => p.id === productId);
    }

    if (product) {
        renderProductDetail(product);
    }
});

// إغلاق النافذة المنبثقة (Modal)
closeModalBtn.addEventListener('click', () => {
    modalOverlay.classList.remove('active');
});

modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
    }
});

// تحميل القسم الافتراضي وتحديث حالة المفضلة عند تحميل الصفحة
window.addEventListener('load', () => {
    updateFavoritesIconState(); 
    const hash = window.location.hash.replace('#', '');
    const link = document.getElementById(`${hash}-link`);
    if (link) {
        link.click();
    }
});


// ===== رفع الصور إلى Cloudinary =====
const cloudName = "dqdtcxbnk"; // اسم حسابك في Cloudinary
const uploadPreset = "unsigned_preset"; // اسم الـ preset اللي أنشأته

const uploadInput = document.getElementById("uploadBtn");
if (uploadInput) {
  uploadInput.addEventListener("change", async function (event) {
    const files = event.target.files;
    const gallery = document.getElementById("gallery");

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", uploadPreset);

      const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      const img = document.createElement("img");
      img.src = data.secure_url;
      img.alt = file.name;
      gallery.appendChild(img);
    }
  });
}
