/* ============================================================
   COLOR OF US — OFFICIAL THEATRE WEBSITE
   Main JavaScript: Navigation, Gallery, Lightbox, i18n
   ============================================================ */

(function () {
    'use strict';

    /* ============================================================
       DATA STRUCTURES — Easy Content Updates
       ============================================================ */

    const PRODUCTIONS_DATA = [
        {
            id: 1,
            title: { my: 'ပထမဆုံး ခရီးစဉ်', en: 'First Journey' },
            description: {
                my: 'ပထမဆုံး ပြဇာတ်အဖွဲ့၏ ထင်ရှားသော သရုပ်ဖော်မှု။ ဇာတ်ကောင်များ၏ စိတ်ခံစားချက်များနှင့် လူမှုရေးအကြောင်းအရာများကို ပေါင်းစပ်တင်ဆက်ထားသည်။',
                en: 'A sample placeholder entry showcasing the emotional depth and social themes of our theatre work.'
            },
            category: { my: 'ပြဇာတ်', en: 'Drama' },
            year: '2024',
            image: 'assets/images/production-1.jpg'
        },
        {
            id: 2,
            title: { my: 'အရိပ်နှင့် အလင်း', en: 'Shadow & Light' },
            description: {
                my: 'အလင်းရောင်နှင့် အရိပ်များကို အသုံးပြု၍ ဇာတ်ကောင်များ၏ အတွင်းစိတ်ကို သရုပ်ဖော်ထားသော ပြဇာတ်။',
                en: 'A visually driven production exploring the duality of human nature through light and shadow.'
            },
            category: { my: 'စမ်းသပ်ပြဇာတ်', en: 'Experimental' },
            year: '2024',
            image: 'assets/images/production-2.jpg'
        },
        {
            id: 3,
            title: { my: 'တိတ်ဆိတ်သော ည', en: 'Silent Night' },
            description: {
                my: 'နှုတ်မဆိုဘဲ ခန္ဓာကိုယ်ဘာသာစကားဖြင့် သရုပ်ဖော်ထားသည့် ထူးခြားသော ပြဇာတ်။',
                en: 'A wordless physical theatre piece communicating purely through movement and expression.'
            },
            category: { my: 'ရုပ်ပိုင်းပြဇာတ်', en: 'Physical Theatre' },
            year: '2023',
            image: 'assets/images/production-3.jpg'
        },
        {
            id: 4,
            title: { my: 'မြို့ပြ ပုံပြင်များ', en: 'Urban Stories' },
            description: {
                my: 'မြို့ပြလူနေမှုဘဝ၏ ထင်ဟပ်မှုများကို ဇာတ်ကောင်များစွာဖြင့် သရုပ်ဖော်ထားသော ပြဇာတ်။',
                en: 'Interconnected stories of city life performed by an ensemble cast.'
            },
            category: { my: 'ပြဇာတ်', en: 'Drama' },
            year: '2023',
            image: 'assets/images/production-4.jpg'
        },
        {
            id: 5,
            title: { my: 'အချစ်၏ အရောင်', en: 'The Colors of Love' },
            description: {
                my: 'အချစ်၏ မတူညီသော အရောင်များကို သရုပ်ဖော်ထားသော ကဗျာဆန်သည့် ပြဇာတ်။',
                en: 'A poetic production exploring the many shades of love through movement and text.'
            },
            category: { my: 'ကဗျာပြဇာတ်', en: 'Poetic Theatre' },
            year: '2023',
            image: 'assets/images/production-5.jpg'
        },
        {
            id: 6,
            title: { my: 'အနာဂတ်၏ မှတ်တမ်း', en: 'Records of Tomorrow' },
            description: {
                my: 'အနာဂတ်လူ့အဖွဲ့အစည်းအကြောင်း စိတ်ကူးယဉ်သရုပ်ဖော်ထားသော သိပ္ပံပြဇာတ်။',
                en: 'A speculative sci-fi theatre piece imagining future societies.'
            },
            category: { my: 'သိပ္ပံပြဇာတ်', en: 'Sci-Fi' },
            year: '2022',
            image: 'assets/images/production-6.jpg'
        }
    ];

    const GALLERY_DATA = [
        { id: 1, src: 'assets/images/gallery-1.jpg', caption: { my: 'ပြင်ဆင်မှု မှတ်တမ်း', en: 'Rehearsal moments' } },
        { id: 2, src: 'assets/images/gallery-2.jpg', caption: { my: 'စင်မြင့်ပေါ်မှ မှတ်တမ်း', en: 'On stage' } },
        { id: 3, src: 'assets/images/gallery-3.jpg', caption: { my: 'နောက်တန်းမှ မှတ်တမ်း', en: 'Behind the scenes' } },
        { id: 4, src: 'assets/images/gallery-4.jpg', caption: { my: 'အဖွဲ့ဝင်များ', en: 'Team members' } },
        { id: 5, src: 'assets/images/gallery-5.jpg', caption: { my: 'ပွဲတော် မှတ်တမ်း', en: 'Event moments' } },
        { id: 6, src: 'assets/images/gallery-6.jpg', caption: { my: 'ပြင်ဆင်မှု', en: 'Preparation' } },
        { id: 7, src: 'assets/images/gallery-7.jpg', caption: { my: 'သရုပ်ဖော်မှု', en: 'Performance' } },
        { id: 8, src: 'assets/images/gallery-8.jpg', caption: { my: 'အသိုင်းအဝိုင်း', en: 'Community' } }
    ];

    const VIDEOS_DATA = [
        {
            id: 1,
            title: { my: 'ပြဇာတ် အထူးသရုပ်ဖော်မှု', en: 'Production Highlight Reel' },
            description: { my: 'ကျွန်ုပ်တို့၏ ပြဇာတ်များမှ အကောင်းဆုံးအခိုက်အတန့်များ။', en: 'The best moments from our productions.' },
            videoId: 'dQw4w9WgXcQ', // Placeholder YouTube ID — replace
            thumb: 'assets/images/video-1.jpg'
        },
        {
            id: 2,
            title: { my: 'နောက်တန်းမှ မှတ်တမ်း', en: 'Behind the Scenes' },
            description: { my: 'ပြင်ဆင်မှုနှင့် သရုပ်ဖော်မှုနောက်ကွယ်မှ မှတ်တမ်း။', en: 'A look behind the curtain during rehearsals.' },
            videoId: 'dQw4w9WgXcQ',
            thumb: 'assets/images/video-2.jpg'
        },
        {
            id: 3,
            title: { my: 'အသိုင်းအဝိုင်း ပွဲတော်', en: 'Community Event' },
            description: { my: 'အသိုင်းအဝိုင်းနှင့်အတူ ကျင်းပသော ပွဲတော်မှ မှတ်တမ်း။', en: 'Highlights from our community outreach event.' },
            videoId: 'dQw4w9WgXcQ',
            thumb: 'assets/images/video-3.jpg'
        }
    ];

    const NEWS_DATA = [
        {
            id: 1,
            title: { my: 'လာမည့် ပြဇာတ်အသစ်', en: 'Upcoming New Production' },
            date: '2025-03-15',
            dateDisplay: { my: '၂၀၂၅ မတ်လ ၁၅', en: 'March 15, 2025' },
            description: {
                my: 'ကျွန်ုပ်တို့၏ လာမည့်ပြဇာတ်အသစ်အတွက် ပြင်ဆင်မှုများ စတင်နေပါပြီ။ အသေးစိတ်အချက်အလက်များကို မကြာမီ ထုတ်ပြန်ပေးပါမည်။',
                en: 'Preparations are underway for our next production. Details will be announced soon.'
            },
            image: 'assets/images/news-1.jpg'
        },
        {
            id: 2,
            title: { my: 'အဖွဲ့ဝင်အသစ်များ ကြိုဆိုခြင်း', en: 'Welcoming New Members' },
            date: '2025-02-20',
            dateDisplay: { my: '၂၀၂၅ ဖေဖော်ဝါရီ ၂၀', en: 'February 20, 2025' },
            description: {
                my: 'Color of Us အဖွဲ့သို့ အဖွဲ့ဝင်အသစ်များ ကြိုဆိုပါသည်။ သူတို့၏ ပါဝင်မှုသည် ကျွန်ုပ်တို့၏ ဖန်တီးမှုများကို ပိုမိုကြွယ်ဝစေမည်ဖြစ်သည်။',
                en: 'We welcome new members to the Color of Us family. Their contributions will enrich our creative work.'
            },
            image: 'assets/images/news-2.jpg'
        },
        {
            id: 3,
            title: { my: 'နှစ်ပတ်လည် အခမ်းအနား', en: 'Anniversary Celebration' },
            date: '2025-01-10',
            dateDisplay: { my: '၂၀၂၅ ဇန်နဝါရီ ၁၀', en: 'January 10, 2025' },
            description: {
                my: 'Color of Us ၏ နှစ်ပတ်လည်အခမ်းအနားကို ကျင်းပခဲ့ပါသည်။ ပါဝင်အားပေးကြသော အားလုံးကို ကျေးဇူးတင်ရှိပါသည်။',
                en: 'We celebrated the Color of Us anniversary. Thank you to everyone who joined us.'
            },
            image: 'assets/images/news-3.jpg'
        }
    ];

    /* ============================================================
       TRANSLATIONS
       ============================================================ */

    const I18N = {
        my: {
            // Navigation
            nav_home: 'ပင်မစာမျက်နှာ',
            nav_about: 'ကျွန်ုပ်တို့အကြောင်း',
            nav_productions: 'ပြဇာတ်များ',
            nav_gallery: 'ဓာတ်ပုံပြခန်း',
            nav_videos: 'ဗီဒီယိုများ',
            nav_news: 'သတင်းနှင့် အပ်ဒိတ်များ',
            nav_contact: 'ဆက်သွယ်ရန်',

            // Sponsor Strip
            sponsor_strip_text: 'ဤ Website ကို Profile Craft မှ တရားဝင် နည်းပညာဆိုင်ရာ Sponsor အဖြစ် ဂုဏ်ယူစွာ ပံ့ပိုးပေးထားပါသည်။',
            sponsor_strip_cta: 'Profile Craft အကြောင်း လေ့လာရန် →',

            // Hero
            hero_eyebrow: 'ပြဇာတ်နှင့် ဖျော်ဖြေရေးအနုပညာ',
            hero_title: 'Color of Us',
            hero_subtitle: 'ပြဇာတ်နှင့် ဖျော်ဖြေရေးအနုပညာ၏ အသွင်ပြောင်းနိုင်စွမ်းအားဖြင့် အရေးပါသော ပုံပြင်များကို ပြောပြပါသည်။',
            hero_cta_primary: 'ပြဇာတ်များကို ကြည့်ရှုရန်',
            hero_cta_secondary: 'Color of Us အကြောင်း လေ့လာရန်',

            // About
            about_eyebrow: 'ကျွန်ုပ်တို့အကြောင်း',
            about_title: 'ကျွန်ုပ်တို့သည် မည်သူနည်း',
            about_lead: 'Color of Us သည် ပုံပြင်ပြောခြင်း၊ အနုပညာဖော်ပြခြင်းနှင့် အသိုင်းအဝိုင်းပါဝင်မှုအတွက် ရည်ရွယ်ထားသော ပြဇာတ်နှင့် ဖျော်ဖြေရေးအနုပညာအဖွဲ့ဖြစ်ပါသည်။',
            about_text_1: 'မူရင်းပြဇာတ်များ၊ ပူးပေါင်းဖျော်ဖြေမှုများနှင့် ဖန်တီးမှုအလုပ်ရုံများမှတစ်ဆင့် ကျွန်ုပ်တို့၏ မျှဝေလူ့အတွေ့အကြုံကို ဖွဲ့စည်းထားသော အရောင်များစွာကို စူးစမ်းလေ့လာပါသည်။ ပြဇာတ်သည် ဉာဏ်အလင်းပေးနိုင်စွမ်း၊ ချိတ်ဆက်နိုင်စွမ်းနှင့် စေ့ဆော်နိုင်စွမ်းရှိသည်ဟု ကျွန်ုပ်တို့ယုံကြည်ပါသည်။',
            about_text_2: 'ကျွန်ုပ်တို့၏လုပ်ငန်းသည် စင်မြင့်ဖျော်ဖြေမှု၊ အသိုင်းအဝိုင်းပါဝင်မှုနှင့် အနုပညာဖွံ့ဖြိုးတိုးတက်မှုတို့ကို လွှမ်းခြုံထားပါသည်။ ကျွန်ုပ်တို့သည် ဒေသခံအနုပညာရှင်များကို ပြုစုပျိုးထောင်ရန်နှင့် ပုံပြင်များကို စစ်မှန်စွာပြောပြနိုင်သော နေရာများဖန်တီးရန် ကတိပြုထားပါသည်။',
            about_vision_title: 'ရည်မှန်းချက်',
            about_vision_text: 'အသိုင်းအဝိုင်းများနှင့် မျိုးဆက်များကို ချိတ်ဆက်ပေးနိုင်သော ပြဇာတ်နှင့် ဖျော်ဖြေရေးအနုပညာတွင် ထိပ်တန်းအသံတစ်ခုဖြစ်ရန်။',
            about_mission_title: 'တာဝန်',
            about_mission_text: 'အရေးပါသော ပုံပြင်များကို ပြောပြရန်၊ အနုပညာစွမ်းရည်များကို ဖွံ့ဖြိုးတိုးတက်စေရန်နှင့် ဖျော်ဖြေမှု၏ အသွင်ပြောင်းနိုင်စွမ်းအားဖြင့် အသိုင်းအဝိုင်းကို တည်ဆောက်ရန်။',
            about_placeholder_note: '* အဖွဲ့အစည်းသမိုင်း၊ အဖွဲ့ဝင်အချက်အလက်များနှင့် အောင်မြင်မှုများကို ပေးအပ်သည့်အခါ ထည့်သွင်းပါမည်။',

            // Productions
            productions_eyebrow: 'ကျွန်ုပ်တို့၏လက်ရာများ',
            productions_title: 'ပြဇာတ်များ',
            productions_desc: 'ကျွန်ုပ်တို့၏ ပြဇာတ်များနှင့် ဖန်တီးမှုပရောဂျက်များမှ ရွေးချယ်ထားသော လက်ရာများ။',
            productions_placeholder_note: '* နမူနာနေရာယူထားသော အချက်အလက်များ။ Color of Us ၏ အမှန်တကယ်ပြဇာတ်များဖြင့် အစားထိုးပါ။',
            production_view_details: 'အသေးစိတ်ကြည့်ရန် →',

            // Sponsor Section
            sponsor_badge: 'တရားဝင် နည်းပညာဆိုင်ရာ Sponsor',
            sponsor_headline: 'နည်းပညာဖြင့် ပညာရေးနှင့် စီးပွားရေးအနာဂတ်ကို အတူတကွ တည်ဆောက်ကြမယ်။',
            sponsor_company_role: 'နည်းပညာကုမ္ပဏီနှင့် ဒစ်ဂျစ်တယ်ဖြေရှင်းချက်ပေးသူ',
            sponsor_description: 'Profile Craft သည် Color of Us ကဲ့သို့သော အဖွဲ့အစည်းများကို နည်းပညာဆိုင်ရာ ပံ့ပိုးကူညီပေးနေသည့်အပြင် Personal Profile Website၊ Business Website နှင့် POS & Business Management System များကိုလည်း ဖန်တီးဝန်ဆောင်မှုပေးနေသော နည်းပညာကုမ္ပဏီတစ်ခုဖြစ်ပါသည်။',
            sponsor_service_1_title: 'ကိုယ်ရေးအချက်အလက်ဝက်ဘ်ဆိုက်',
            sponsor_service_1_desc: 'ပရော်ဖက်ရှင်နယ် အွန်လိုင်းကိုယ်ရေးအချက်အလက်',
            sponsor_service_2_title: 'စီးပွားရေးဝက်ဘ်ဆိုက်',
            sponsor_service_2_desc: 'စီးပွားရေးလုပ်ငန်းများအတွက် ခေတ်မီဝက်ဘ်ဆိုက်များ',
            sponsor_service_3_title: 'POS နှင့် စီးပွားရေးစီမံခန့်ခွဲမှု',
            sponsor_service_3_desc: 'အရောင်း၊ အော်ဒါများ၊ စာရင်းနှင့် အစီရင်ခံစာများ',
            sponsor_cta_primary: 'Profile Craft အကြောင်း လေ့လာရန်',
            sponsor_cta_secondary: 'ဆက်သွယ်မေးမြန်းရန်',

            // Gallery
            gallery_eyebrow: 'အခိုက်အတန့်များ',
            gallery_title: 'ဓာတ်ပုံပြခန်း',
            gallery_desc: 'နောက်တန်းမှ အခိုက်အတန့်များ၊ ပြင်ဆင်မှုများ၊ သရုပ်ဖော်မှုများနှင့် အသိုင်းအဝိုင်းပွဲများ။',

            // Videos
            videos_eyebrow: 'ကြည့်ရှုရန်',
            videos_title: 'ဗီဒီယို သရုပ်ဖော်မှုများ',
            videos_desc: 'သရုပ်ဖော်မှုများ၊ နောက်တန်းမှ မှတ်တမ်းများနှင့် ပြဇာတ်အခိုက်အတန့်များ။',
            videos_placeholder_note: '* ဗီဒီယိုနေရာယူထားမှုများ ပြသထားသည်။ YouTube ဗီဒီယို ID များဖြင့် အစားထိုးပါ။',

            // News
            news_eyebrow: 'အပ်ဒိတ်များ',
            news_title: 'သတင်းနှင့် အပ်ဒိတ်များ',
            news_desc: 'လာမည့်ဖျော်ဖြေပွဲများ၊ ကြေညာချက်များနှင့် အဖွဲ့အစည်းဆိုင်ရာ အပ်ဒိတ်များ။',
            news_placeholder_note: '* နမူနာနေရာယူထားသော အချက်အလက်များ။ အမှန်တကယ်ကြေညာချက်များဖြင့် အစားထိုးပါ။',
            news_read_more: 'ဆက်ဖတ်ရန် →',

            // Contact
            contact_eyebrow: 'ဆက်သွယ်ရန်',
            contact_title: 'ကျွန်ုပ်တို့ကို ဆက်သွယ်ပါ',
            contact_text: 'ကျွန်ုပ်တို့ထံမှ ကြားလိုပါသည်။ ပူးပေါင်းဆောင်ရွက်မှုများ၊ မေးခွန်းများအတွက် သို့မဟုတ် Color of Us အကြောင်း ပိုမိုလေ့လာရန် ဆက်သွယ်ပါ။',
            contact_email_label: 'အီးမေးလ်',
            contact_location_label: 'တည်နေရာ',
            contact_location_value: 'ရန်ကုန်၊ မြန်မာ',
            contact_social_label: 'ကျွန်ုပ်တို့ကို လိုက်နာပါ',
            contact_placeholder_note: '* နေရာယူထားမှု — အမှန်တကယ်အချက်အလက်များဖြင့် အစားထိုးပါ',
            form_name_label: 'အမည်',
            form_name_placeholder: 'သင့်အမည်',
            form_email_label: 'အီးမေးလ်',
            form_email_placeholder: 'your@email.com',
            form_message_label: 'မက်ဆေ့ချ်',
            form_message_placeholder: 'သင့်မက်ဆေ့ချ်...',
            form_submit: 'မက်ဆေ့ချ်ပို့ရန်',
            form_note: '* ဤဖောင်သည် UI နေရာယူထားမှုသာဖြစ်သည်။ ပို့ဆောင်နိုင်ရန် အမှန်တကယ် submission service တစ်ခုနှင့် ချိတ်ဆက်ပါ။',

            // Footer
            footer_desc: 'ပုံပြင်ပြောခြင်း၊ အနုပညာဖော်ပြခြင်းနှင့် အသိုင်းအဝိုင်းပါဝင်မှုအတွက် ရည်ရွယ်ထားသော ပြဇာတ်နှင့် ဖျော်ဖြေရေးအနုပညာအဖွဲ့။',
            footer_quick_links: 'အမြန်လင့်များ',
            footer_contact_heading: 'ဆက်သွယ်ရန်',
            footer_sponsor_label: 'Website ကို ဂုဏ်ယူစွာ ပံ့ပိုးပေးသူ',
            footer_sponsor_role: 'နည်းပညာကုမ္ပဏီနှင့် ဒစ်ဂျစ်တယ်ဖြေရှင်းချက်ပေးသူ',
            footer_sponsor_contact_heading: 'Profile Craft ဆက်သွယ်ရန်',
            footer_phone_label: 'ဖုန်း',
            footer_email_label: 'Gmail',
            footer_telegram_label: 'Telegram',
            footer_website_label: 'ဝက်ဘ်ဆိုက်',
            footer_copyright: '© ၂၀၂၅ Color of Us။ မူပိုင်ခွင့်အားလုံး ရယူထားသည်။',
            footer_sponsor_attribution: 'နည်းပညာဆိုင်ရာ Sponsor:',

            // Mobile Sponsor
            mobile_sponsor_label: 'နည်းပညာဆိုင်ရာ Sponsor',
            mobile_sponsor_text: 'Profile Craft မှ နည်းပညာဆိုင်ရာ ပံ့ပိုးကူညီထားပါသည်။'
        },

        en: {
            // Navigation
            nav_home: 'Home',
            nav_about: 'About Us',
            nav_productions: 'Productions',
            nav_gallery: 'Gallery',
            nav_videos: 'Videos',
            nav_news: 'News & Updates',
            nav_contact: 'Contact',

            // Sponsor Strip
            sponsor_strip_text: 'This Website is Proudly Supported by Profile Craft as its Official Technology Sponsor.',
            sponsor_strip_cta: 'Discover Profile Craft →',

            // Hero
            hero_eyebrow: 'Theatre & Performing Arts',
            hero_title: 'Color of Us',
            hero_subtitle: 'Telling stories that matter through the transformative power of theatre and performing arts.',
            hero_cta_primary: 'Explore Our Productions',
            hero_cta_secondary: 'Discover Color of Us',

            // About
            about_eyebrow: 'About Us',
            about_title: 'Who We Are',
            about_lead: 'Color of Us is a theatre and performing arts group dedicated to storytelling, artistic expression, and community engagement.',
            about_text_1: 'Through original productions, collaborative performances, and creative workshops, we explore the many colors that make up our shared human experience. We believe theatre has the power to illuminate, connect, and inspire.',
            about_text_2: 'Our work spans stage performance, community engagement, and artistic development. We are committed to nurturing local talent and creating spaces where stories can be told authentically.',
            about_vision_title: 'Vision',
            about_vision_text: 'To be a leading voice in theatre and performing arts, creating work that resonates across communities and generations.',
            about_mission_title: 'Mission',
            about_mission_text: 'To tell stories that matter, develop artistic talent, and build community through the transformative power of performance.',
            about_placeholder_note: '* Organization history, team details, and achievements will be updated when supplied.',

            // Productions
            productions_eyebrow: 'Our Works',
            productions_title: 'Productions',
            productions_desc: 'A selection of our theatre productions and creative projects.',
            productions_placeholder_note: '* Sample placeholder entries. Replace with actual Color of Us productions.',
            production_view_details: 'View Details →',

            // Sponsor Section
            sponsor_badge: 'OFFICIAL TECHNOLOGY SPONSOR',
            sponsor_headline: 'Building Better Futures Through Technology and Innovation.',
            sponsor_company_role: 'Technology Company & Digital Solutions Provider',
            sponsor_description: 'Profile Craft is an independent technology company supporting organizations through technology sponsorship while providing professional Personal Profile Websites, Business Websites, and POS & Business Management Systems.',
            sponsor_service_1_title: 'PERSONAL PROFILE',
            sponsor_service_1_desc: 'Professional Online Identity',
            sponsor_service_2_title: 'BUSINESS WEBSITE',
            sponsor_service_2_desc: 'Modern Websites for Businesses',
            sponsor_service_3_title: 'POS & BUSINESS MANAGEMENT',
            sponsor_service_3_desc: 'Sales, Orders, Inventory & Reports',
            sponsor_cta_primary: 'Explore Profile Craft',
            sponsor_cta_secondary: 'Contact Us',

            // Gallery
            gallery_eyebrow: 'Moments',
            gallery_title: 'Photo Gallery',
            gallery_desc: 'Behind-the-scenes moments, rehearsals, performances, and community events.',

            // Videos
            videos_eyebrow: 'Watch',
            videos_title: 'Video Highlights',
            videos_desc: 'Performance highlights, behind-the-scenes, and theatre moments.',
            videos_placeholder_note: '* Video placeholders shown. Replace with actual YouTube video IDs.',

            // News
            news_eyebrow: 'Stay Updated',
            news_title: 'News & Updates',
            news_desc: 'Upcoming performances, announcements, and organizational updates.',
            news_placeholder_note: '* Sample placeholder entries. Replace with actual announcements.',
            news_read_more: 'Read More →',

            // Contact
            contact_eyebrow: 'Get In Touch',
            contact_title: 'Contact Us',
            contact_text: 'We would love to hear from you. Reach out for collaborations, inquiries, or to learn more about Color of Us.',
            contact_email_label: 'Email',
            contact_location_label: 'Location',
            contact_location_value: 'Yangon, Myanmar',
            contact_social_label: 'Follow Us',
            contact_placeholder_note: '* Placeholder — replace with actual details',
            form_name_label: 'Name',
            form_name_placeholder: 'Your name',
            form_email_label: 'Email',
            form_email_placeholder: 'your@email.com',
            form_message_label: 'Message',
            form_message_placeholder: 'Your message...',
            form_submit: 'Send Message',
            form_note: '* This form is a UI placeholder. Connect to a real submission service to enable sending.',

            // Footer
            footer_desc: 'Theatre and performing arts group dedicated to storytelling, artistic expression, and community engagement.',
            footer_quick_links: 'Quick Links',
            footer_contact_heading: 'Contact',
            footer_sponsor_label: 'Website Proudly Sponsored by',
            footer_sponsor_role: 'Technology Company & Digital Solutions Provider',
            footer_sponsor_contact_heading: 'Profile Craft Contact',
            footer_phone_label: 'Phone',
            footer_email_label: 'Gmail',
            footer_telegram_label: 'Telegram',
            footer_website_label: 'Website',
            footer_copyright: '© 2025 Color of Us. All Rights Reserved.',
            footer_sponsor_attribution: 'Technology Sponsor:',

            // Mobile Sponsor
            mobile_sponsor_label: 'Technology Sponsor',
            mobile_sponsor_text: 'Technology support proudly provided by Profile Craft.'
        }
    };

    /* ============================================================
       STATE
       ============================================================ */

    let currentLang = localStorage.getItem('cou-lang') || 'my';
    let lightboxIndex = 0;
    let lastFocusedElement = null;

    /* ============================================================
       LANGUAGE SYSTEM
       ============================================================ */

    function applyLanguage(lang) {
        currentLang = lang;
        localStorage.setItem('cou-lang', lang);
        document.documentElement.lang = lang;

        // Update lang button label
        const langLabel = document.getElementById('langLabel');
        if (langLabel) {
            langLabel.textContent = lang === 'my' ? 'English' : 'မြန်မာ';
        }

        // Apply data-i18n attributes
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (I18N[lang] && I18N[lang][key] !== undefined) {
                el.textContent = I18N[lang][key];
            }
        });

        // Apply data-i18n-placeholder attributes
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (I18N[lang] && I18N[lang][key] !== undefined) {
                el.placeholder = I18N[lang][key];
            }
        });

        // Re-render dynamic content
        renderProductions();
        renderGallery();
        renderVideos();
        renderNews();
    }

    /* ============================================================
       RENDER FUNCTIONS
       ============================================================ */

    function getFallbackSvg(label, w, h) {
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
            <rect fill="#1a1524" width="${w}" height="${h}"/>
            <text x="${w/2}" y="${h/2}" font-family="Georgia, serif" font-size="${Math.min(w,h)/12}" fill="#e8c87a" text-anchor="middle" opacity="0.35">${label}</text>
        </svg>`;
        return 'data:image/svg+xml,' + encodeURIComponent(svg);
    }

    function renderProductions() {
        const grid = document.getElementById('productionsGrid');
        if (!grid) return;

        grid.innerHTML = PRODUCTIONS_DATA.map(p => `
            <article class="production-card reveal">
                <div class="production-card__image-wrap">
                    <img src="${p.image}" 
                         alt="${p.title[currentLang]}" 
                         class="production-card__image"
                         loading="lazy"
                         onerror="this.onerror=null; this.src='${getFallbackSvg('PRODUCTION', 600, 800)}';">
                    <span class="production-card__category">${p.category[currentLang]}</span>
                </div>
                <div class="production-card__body">
                    <p class="production-card__year">${p.year}</p>
                    <h3 class="production-card__title">${p.title[currentLang]}</h3>
                    <p class="production-card__desc">${p.description[currentLang]}</p>
                    <a href="#" class="production-card__link" data-i18n="production_view_details">${I18N[currentLang].production_view_details}</a>
                </div>
            </article>
        `).join('');

        observeReveals();
    }

    function renderGallery() {
        const grid = document.getElementById('galleryGrid');
        if (!grid) return;

        grid.innerHTML = GALLERY_DATA.map((item, idx) => `
            <div class="gallery-item reveal" data-gallery-index="${idx}" role="button" tabindex="0" aria-label="${item.caption[currentLang]}">
                <img src="${item.src}" 
                     alt="${item.caption[currentLang]}" 
                     class="gallery-item__img"
                     loading="lazy"
                     onerror="this.onerror=null; this.src='${getFallbackSvg('GALLERY', 600, 600)}';">
                <div class="gallery-item__overlay">
                    <span class="gallery-item__caption">${item.caption[currentLang]}</span>
                </div>
            </div>
        `).join('');

        // Attach click handlers
        grid.querySelectorAll('.gallery-item').forEach(el => {
            el.addEventListener('click', () => openLightbox(parseInt(el.dataset.galleryIndex)));
            el.addEventListener('keydown', e => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openLightbox(parseInt(el.dataset.galleryIndex));
                }
            });
        });

        observeReveals();
    }

    function renderVideos() {
        const grid = document.getElementById('videosGrid');
        if (!grid) return;

        grid.innerHTML = VIDEOS_DATA.map(v => `
            <article class="video-card reveal">
                <div class="video-card__thumb-wrap" data-video-id="${v.videoId}">
                    <img src="${v.thumb}" 
                         alt="${v.title[currentLang]}" 
                         class="video-card__thumb"
                         loading="lazy"
                         onerror="this.onerror=null; this.src='${getFallbackSvg('VIDEO', 640, 360)}';">
                    <div class="video-card__play">
                        <span class="video-card__play-icon">▶</span>
                    </div>
                </div>
                <div class="video-card__body">
                    <h3 class="video-card__title">${v.title[currentLang]}</h3>
                    <p class="video-card__desc">${v.description[currentLang]}</p>
                </div>
            </article>
        `).join('');

        // Attach click handlers to load YouTube iframe
        grid.querySelectorAll('.video-card__thumb-wrap').forEach(el => {
            el.addEventListener('click', function () {
                const videoId = this.dataset.videoId;
                if (!videoId) return;
                const iframe = document.createElement('iframe');
                iframe.className = 'video-card__iframe';
                iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
                iframe.title = 'YouTube Video';
                iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
                iframe.allowFullscreen = true;
                this.innerHTML = '';
                this.appendChild(iframe);
            });
        });

        observeReveals();
    }

    function renderNews() {
        const grid = document.getElementById('newsGrid');
        if (!grid) return;

        grid.innerHTML = NEWS_DATA.map(n => `
            <article class="news-card reveal">
                <div class="news-card__image-wrap">
                    <img src="${n.image}" 
                         alt="${n.title[currentLang]}" 
                         class="news-card__image"
                         loading="lazy"
                         onerror="this.onerror=null; this.src='${getFallbackSvg('NEWS', 640, 360)}';">
                </div>
                <div class="news-card__body">
                    <p class="news-card__date">${n.dateDisplay[currentLang]}</p>
                    <h3 class="news-card__title">${n.title[currentLang]}</h3>
                    <p class="news-card__desc">${n.description[currentLang]}</p>
                    <a href="#" class="news-card__link" data-i18n="news_read_more">${I18N[currentLang].news_read_more}</a>
                </div>
            </article>
        `).join('');

        observeReveals();
    }

    /* ============================================================
       LIGHTBOX
       ============================================================ */

    function openLightbox(index) {
        lightboxIndex = index;
        lastFocusedElement = document.activeElement;
        updateLightbox();

        const lightbox = document.getElementById('lightbox');
        lightbox.classList.add('is-open');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';

        document.getElementById('lightboxClose').focus();
    }

    function closeLightbox() {
        const lightbox = document.getElementById('lightbox');
        lightbox.classList.remove('is-open');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';

        if (lastFocusedElement) {
            lastFocusedElement.focus();
            lastFocusedElement = null;
        }
    }

    function updateLightbox() {
        const item = GALLERY_DATA[lightboxIndex];
        if (!item) return;

        const img = document.getElementById('lightboxImage');
        img.src = item.src;
        img.alt = item.caption[currentLang];
        img.onerror = function () {
            this.onerror = null;
            this.src = getFallbackSvg('IMAGE', 800, 600);
        };

        document.getElementById('lightboxCaption').textContent = item.caption[currentLang];
    }

    function navigateLightbox(direction) {
        lightboxIndex = (lightboxIndex + direction + GALLERY_DATA.length) % GALLERY_DATA.length;
        updateLightbox();
    }

    /* ============================================================
       NAVIGATION & HEADER
       ============================================================ */

    function initNavigation() {
        const header = document.getElementById('siteHeader');
        const hamburger = document.getElementById('hamburger');
        const drawer = document.getElementById('mobileDrawer');
        const navLinks = document.querySelectorAll('.nav__link');
        const mobileLinks = document.querySelectorAll('.mobile-nav__link');

        // Sticky header shadow on scroll
        let ticking = false;
        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    if (header) {
                        header.classList.toggle('scrolled', window.scrollY > 40);
                    }
                    // Back to top
                    const btt = document.getElementById('backToTop');
                    if (btt) {
                        btt.classList.toggle('is-visible', window.scrollY > 600);
                    }
                    ticking = false;
                });
                ticking = true;
            }
        });

        // Mobile drawer toggle
        function closeDrawer() {
            if (!hamburger || !drawer) return;
            hamburger.classList.remove('is-active');
            hamburger.setAttribute('aria-expanded', 'false');
            drawer.classList.remove('is-open');
            drawer.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        }

        if (hamburger && drawer) {
            hamburger.addEventListener('click', () => {
                const isOpen = drawer.classList.contains('is-open');
                if (isOpen) {
                    closeDrawer();
                } else {
                    hamburger.classList.add('is-active');
                    hamburger.setAttribute('aria-expanded', 'true');
                    drawer.classList.add('is-open');
                    drawer.setAttribute('aria-hidden', 'false');
                    document.body.style.overflow = 'hidden';
                }
            });

            // Close drawer when clicking a mobile link
            mobileLinks.forEach(link => {
                link.addEventListener('click', () => {
                    closeDrawer();
                });
            });

            // Close on backdrop click (clicking outside drawer content)
            drawer.addEventListener('click', (e) => {
                if (e.target === drawer) {
                    closeDrawer();
                }
            });

            // Close on Escape
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
                    closeDrawer();
                }
            });
        }

        // Active nav link highlighting via IntersectionObserver
        const sections = document.querySelectorAll('section[id]');
        if ('IntersectionObserver' in window && sections.length) {
            const navObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const id = entry.target.getAttribute('id');
                        navLinks.forEach(link => {
                            link.classList.toggle('is-active', link.getAttribute('href') === '#' + id);
                        });
                    }
                });
            }, { rootMargin: '-30% 0px -60% 0px', threshold: 0 });

            sections.forEach(sec => navObserver.observe(sec));
        }

        // Back to top
        const btt = document.getElementById('backToTop');
        if (btt) {
            btt.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }
    }

    /* ============================================================
       SCROLL REVEAL
       ============================================================ */

    let revealObserver = null;

    function observeReveals() {
        if (!('IntersectionObserver' in window)) {
            document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
            return;
        }

        if (!revealObserver) {
            revealObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        revealObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
        }

        document.querySelectorAll('.reveal:not(.is-visible)').forEach(el => {
            revealObserver.observe(el);
        });
    }

    /* ============================================================
       LANGUAGE SWITCH
       ============================================================ */

    function initLanguageSwitch() {
        const btn = document.getElementById('langSwitch');
        if (!btn) return;

        btn.addEventListener('click', () => {
            const next = currentLang === 'my' ? 'en' : 'my';
            applyLanguage(next);
        });
    }

    /* ============================================================
       CONTACT FORM
       ============================================================ */

    function initContactForm() {
        const form = document.getElementById('contactForm');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Validate
            const name = form.querySelector('#contactName').value.trim();
            const email = form.querySelector('#contactEmail').value.trim();
            const message = form.querySelector('#contactMessage').value.trim();

            if (!name || !email || !message) {
                alert(currentLang === 'my'
                    ? 'ကျေးဇူးပြု၍ အချက်အလက်အားလုံး ဖြည့်စွက်ပါ။'
                    : 'Please fill in all fields.');
                return;
            }

            // Placeholder: no backend configured
            alert(currentLang === 'my'
                ? 'ကျေးဇူးတင်ပါသည်။ ဤဖောင်သည် နေရာယူထားမှုသာဖြစ်ပြီး မက်ဆေ့ချ်မပို့ရသေးပါ။ အမှန်တကယ် submission service ချိတ်ဆက်ရန် လိုအပ်ပါသည်။'
                : 'Thank you. This form is a UI placeholder and does not send messages yet. A real submission service must be connected.');
        });
    }

    /* ============================================================
       LIGHTBOX EVENT LISTENERS
       ============================================================ */

    function initLightbox() {
        const closeBtn = document.getElementById('lightboxClose');
        const backdrop = document.getElementById('lightboxBackdrop');
        const prevBtn = document.getElementById('lightboxPrev');
        const nextBtn = document.getElementById('lightboxNext');

        if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
        if (backdrop) backdrop.addEventListener('click', closeLightbox);
        if (prevBtn) prevBtn.addEventListener('click', () => navigateLightbox(-1));
        if (nextBtn) nextBtn.addEventListener('click', () => navigateLightbox(1));

        document.addEventListener('keydown', (e) => {
            const lightbox = document.getElementById('lightbox');
            if (!lightbox || !lightbox.classList.contains('is-open')) return;

            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') navigateLightbox(-1);
            if (e.key === 'ArrowRight') navigateLightbox(1);
        });
    }

    /* ============================================================
       INIT
       ============================================================ */

    function init() {
        initNavigation();
        initLanguageSwitch();
        initContactForm();
        initLightbox();

        // Apply saved language (default: Myanmar)
        applyLanguage(currentLang);

        // Observe static reveals
        observeReveals();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();