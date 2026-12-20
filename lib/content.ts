import type { Lang, JournalEntry, JournalSeed } from './types';

export type AboutPhoto = {
  src: string;
  alt: string;
  caption: string;
  credit: string;
};

export type AboutFact = { label: string; value: string };

export type AboutSection = {
  id: string;
  no: string;
  title: string;
  paragraphs: string[];
  quote?: { text: string; source: string };
};

export type AboutContent = {
  kicker: string;
  title: string;
  lede: string;
  intro: string[];
  factsTitle: string;
  facts: AboutFact[];
  heroPhoto: AboutPhoto;
  secondaryPhoto: AboutPhoto;
  sections: AboutSection[];
  galleryTitle: string;
  galleryNote: string;
  gallery: AboutPhoto[];
  closingQuote: { text: string; source: string };
  ctaTitle: string;
  ctaText: string;
  creditsTitle: string;
  credits: string[];
  sourcesLabel: string;
  sources: { label: string; url: string }[];
};

const ABOUT_EN: AboutContent = {
  kicker: 'THE WOMAN BEHIND THE MYSTERIES',
  title: 'Agatha Christie',
  lede:
    'For more than fifty years she turned quiet drawing rooms, holiday trains and English villages into the scenes of the most ingenious crimes in fiction. This is the life behind the books.',
  intro: [
    `Agatha Mary Clarissa Miller was born in Torquay on 15 September 1890 and died at Wallingford on 12 January 1976. Between those two dates she wrote sixty-six detective novels, more than a dozen collections of short stories and some of the most durable plays in the English theatre.`,
    `Her name is inseparable from Hercule Poirot and Miss Marple, yet her own story is just as unexpected: a home-schooled girl from Devon who became a hospital pharmacist, a music student in Paris, a headline-making disappearance, an archaeologist's wife and, finally, the best-selling novelist of all time.`
  ],
  factsTitle: 'A life at a glance',
  facts: [
    { label: 'Born', value: '15 September 1890 · Torquay, Devon, England' },
    { label: 'Died', value: '12 January 1976 · Wallingford, Oxfordshire' },
    { label: 'Parents', value: 'Frederick Alvah Miller and Clarissa “Clara” Boehmer' },
    { label: 'Marriages', value: 'Archibald Christie (1914–1928) · Sir Max Mallowan (1930–1976)' },
    { label: 'Daughter', value: 'Rosalind Hicks, born 5 August 1919' },
    { label: 'First novel', value: 'The Mysterious Affair at Styles (1920)' },
    { label: 'Great detectives', value: 'Hercule Poirot · Miss Jane Marple' },
    { label: 'Honours', value: 'CBE (1956) · DBE (1971)' },
    { label: 'Reach', value: 'More than 2 billion copies sold · over 100 languages' }
  ],
  heroPhoto: {
    src: '/images/about/later-portrait.jpg',
    alt: 'Agatha Christie arriving at Schiphol Airport in the Netherlands, wearing a hat and dark coat.',
    caption: 'Agatha Christie arriving at Schiphol Airport, Amsterdam.',
    credit: 'Joop van Bilsen for Anefo / Nationaal Archief · CC0'
  },
  secondaryPhoto: {
    src: '/images/about/young-portrait.jpg',
    alt: 'Portrait of a young Agatha Christie with dark hair, looking towards the camera.',
    caption: 'Agatha Christie as a young woman, before her first novel appeared.',
    credit: 'Unknown photographer · Public domain'
  },
  sections: [
    {
      id: 'childhood',
      no: '01',
      title: 'A Torquay childhood',
      paragraphs: [
        `Agatha was the youngest of three children in a comfortable, affectionate household. Her father, Frederick, was an American businessman of independent means; her mother, Clara, was English. The family lived at Ashfield, a rambling house in Torquay with a garden full of hiding places, where Agatha invented companions and made up stories before she could write them down.`,
        `She was taught largely at home. Her mother believed children should not learn to read too early, so Agatha did not begin until she was about five — and then read everything she could find. Her sister Madge wrote stories and dared her to try; her brother Monty was sent away to school. After Frederick died in 1901, the family's finances became precarious, and Clara took her daughters abroad for long winters in France and Egypt. Those journeys gave the future novelist a lifelong appetite for ships, hotels and foreign landscapes.`
      ]
    },
    {
      id: 'paris-war',
      no: '02',
      title: 'Paris, a war and a first novel',
      paragraphs: [
        `In about 1906 Agatha went to Paris to study piano and singing. She worked hard, but the prospect of performing on stage terrified her, and she came home without a musical career. In 1910 her mother took her to Cairo for a debutante season; three years later she was engaged to a young army officer, only to break it off.`,
        `On Christmas Eve 1914 she married Archibald “Archie” Christie, a Royal Flying Corps officer. While he served in France she volunteered at a hospital dispensary in Torquay. The work gave her a precise knowledge of poisons and their effects — a gift to any mystery writer. She also began writing a detective story in which a wounded Belgian refugee, Hercule Poirot, investigates a poisoning at an English country house. The Mysterious Affair at Styles was rejected by several publishers before John Lane issued it in the United States in October 1920; The Bodley Head published it in Britain in January 1921.`
      ]
    },
    {
      id: 'vanished-week',
      no: '03',
      title: 'The vanished week',
      paragraphs: [
        `The 1920s brought both success and grief. Clara died in April 1926. Later that year Archie told Agatha that he loved another woman, Nancy Neele, and asked for a divorce. On the evening of 3 December 1926 Agatha left their home in Sunningdale. Her abandoned Morris motor car was found the next morning at Newlands Corner, near Guildford.`,
        `The search became a national sensation. Eleven days later she was recognised at the Swan Hydropathic Hotel in Harrogate, where she had registered under the name “Theresa Neele”. She said afterwards that she remembered nothing of the intervening days. The couple divorced in 1928. The mystery of those eleven days has never stopped intriguing her readers, and it sits oddly beside the orderly worlds she created on the page.`
      ]
    },
    {
      id: 'max-middle-east',
      no: '04',
      title: 'Max, Mesopotamia and the Middle East',
      paragraphs: [
        `In 1930 Agatha travelled to Iraq and visited the archaeological dig at Ur, where she met Max Mallowan, an archaeologist fourteen years her junior. They married in Edinburgh on 11 September 1930 and spent part of almost every year over the next three decades in the Middle East, with Agatha joining his excavations in Syria and Iraq.`,
        `She wrote in tents and hotel rooms between seasons, and the landscapes she knew intimately flowed into her fiction: Murder in Mesopotamia (1936), Death on the Nile (1937), Appointment with Death (1938) and They Came to Baghdad (1951). “An archaeologist is the best husband any woman can have,” she once joked. “The older she gets, the more interested he is in her.”`,
        `In 1949 Max was made a Commander of the Order of the British Empire for his services to archaeology, and in 1968 he was knighted. Agatha herself became CBE in 1956 and DBE in 1971.`
      ],
      quote: {
        text: 'An archaeologist is the best husband any woman can have: the older she gets, the more interested he is in her.',
        source: 'Agatha Christie (attributed)'
      }
    },
    {
      id: 'queen-of-crime',
      no: '05',
      title: 'The Queen of Crime',
      paragraphs: [
        `Christie wrote sixty-six detective novels, fourteen short-story collections, a handful of romantic novels under the name Mary Westmacott, and a series of plays. Hercule Poirot appeared in thirty-three novels and Miss Marple in twelve; Tommy and Tuppence Beresford, Superintendent Battle, Colonel Race and Ariadne Oliver filled out a cast of characters who between them solved hundreds of murders.`,
        `The Mousetrap opened in London's West End on 25 November 1952 and has never stopped running. Witness for the Prosecution became a celebrated courtroom drama on stage and screen, and Billy Wilder's 1957 film adaptation earned six Academy Award nominations. In 1955 the Mystery Writers of America named Christie the first Grand Master of the genre. By the time she died at Winterbrook House in Wallingford on 12 January 1976, her novels had been translated into more than one hundred languages and sold hundreds of millions of copies.`
      ]
    },
    {
      id: 'legacy',
      no: '06',
      title: 'Why she still matters',
      paragraphs: [
        `Christie's greatest trick was to make the puzzle feel human. Her murders are committed not by monsters but by neighbours, hosts, lovers and heirs, usually in rooms we can picture and among people we half recognise. She played fair with clues, and at the same time experimented with form: an unreliable narrator in The Murder of Roger Ackroyd, a nursery rhyme in And Then There Were None, five conflicting memories in Five Little Pigs, a notice in the local paper in A Murder Is Announced.`,
        `Today her books remain a meeting place for readers of every age. That is the spirit of this shelf: fourteen novels from 1920 to 1967, chosen to trace a writer learning her craft, testing her limits and quietly reinventing the detective story as we know it.`
      ]
    }
  ],
  galleryTitle: 'A life in photographs',
  galleryNote:
    'Archive photographs from Agatha Christie’s lifetime. Each image is in the public domain or released under a free licence; credits are listed below.',
  gallery: [
    { src: '/images/about/childhood.jpg', alt: 'A young Agatha Christie as a child, seated outdoors.', caption: 'Agatha as a child, before the stories began.', credit: 'Press material · Public domain' },
    { src: '/images/about/with-father.jpg', alt: 'Agatha as a girl standing beside her father, Frederick Alvah Miller.', caption: 'With her father, Frederick Alvah Miller.', credit: 'Unknown photographer · Public domain' },
    { src: '/images/about/with-rosalind.jpg', alt: 'Agatha Christie holding her baby daughter Rosalind.', caption: 'With her daughter Rosalind, born in 1919.', credit: 'Unknown photographer · Public domain' },
    { src: '/images/about/with-max.jpg', alt: 'Agatha Christie and her husband Max Mallowan seated together in 1950.', caption: 'With her second husband, Max Mallowan, 1950.', credit: 'Unknown photographer · Public domain' },
    { src: '/images/about/acropolis-1958.jpg', alt: 'Agatha Christie standing among the columns of the Acropolis in Athens, 1958.', caption: 'Visiting the Acropolis in Athens, 1958.', credit: 'National Media Museum / Science Museum Group · No known restrictions' }
  ],
  closingQuote: {
    text: 'The impossible could not have happened, therefore the impossible must be possible in spite of appearances.',
    source: 'Hercule Poirot, Murder on the Orient Express (1934)'
  },
  ctaTitle: 'Step back to the shelf',
  ctaText: 'Fourteen first editions of the imagination, from Poirot’s first case in 1920 to a dream house in 1967. Open a cover, read the story behind the story, and order a copy for your own library.',
  creditsTitle: 'Photograph credits & sources',
  credits: [
    'Schiphol portrait: Joop van Bilsen for Anefo / Nationaal Archief, CC0.',
    'Young portrait, childhood, father, Rosalind and Max Mallowan photographs: public domain, via Wikimedia Commons.',
    'Acropolis, 1958: National Media Museum / Science Museum Group, no known restrictions, via Wikimedia Commons.'
  ],
  sourcesLabel: 'Further reading',
  sources: [
    { label: 'Agatha Christie Ltd — official biography', url: 'https://www.agathachristie.com/about' },
    { label: 'The National Archives — police report on the 1926 disappearance', url: 'https://www.nationalarchives.gov.uk/explore-the-collection/stories/police-report-disappearance-agatha-christie/' },
    { label: 'The Mousetrap — official history', url: 'https://themousetrap.com/about' },
    { label: 'Mystery Writers of America — Grand Masters', url: 'https://mysterywriters.org/about-mwa/mwa-history/mwa-grand-masters' }
  ]
};

const ABOUT_AR: AboutContent = {
  kicker: 'المرأة خلف الألغاز',
  title: 'أغاثا كريستي',
  lede:
    'على مدى أكثر من خمسين عامًا حوّلت غرف الجلوس الهادئة، وقطارات العطلات، والقرى الإنجليزية إلى مسارح لأذكى الجرائم في الأدب. هذه هي الحياة التي تقف خلف الكتب.',
  intro: [
    `وُلدت أغاثا ماري كلاريسا ميلر في توركواي في 15 سبتمبر 1890، وتوفيت في والينغفورد في 12 يناير 1976. بين هذين التاريخين كتبت ستًا وستين رواية بوليسية، وأكثر من اثنتي عشرة مجموعة قصص قصيرة، وعددًا من أنجح المسرحيات في المسرح الإنجليزي.`,
    `اسمها لا ينفصل عن هيركول بوارو والآنسة ماربل، لكن قصتها الشخصية لا تقل مفاجأة: فتاة من ديفون تعلّمت في البيت، وصارت صيدلانية في مستشفى، وطالبة موسيقى في باريس، ثم بطلة لقضية اختفاء شغلت الصحافة، وزوجة لعالم آثار، وأخيرًا الكاتبة البوليسية الأكثر مبيعًا في التاريخ.`
  ],
  factsTitle: 'حياتها في سطور',
  facts: [
    { label: 'الميلاد', value: '15 سبتمبر 1890 · توركواي، ديفون، إنجلترا' },
    { label: 'الوفاة', value: '12 يناير 1976 · والينغفورد، أوكسفوردشاير' },
    { label: 'الوالدان', value: 'فريدريك ألفا ميلر وكلاريسا «كلارا» بومر' },
    { label: 'الزواج', value: 'أرشيبالد كريستي (1914–1928) · السير ماكس مالوان (1930–1976)' },
    { label: 'الابنة', value: 'روزاليند هيكس، من مواليد 5 أغسطس 1919' },
    { label: 'أول رواية', value: 'جريمة في منزل ستايلز (1920)' },
    { label: 'أشهر المحققين', value: 'هيركول بوارو · الآنسة جين ماربل' },
    { label: 'الأوسمة', value: 'CBE عام 1956 · DBE عام 1971' },
    { label: 'الانتشار', value: 'أكثر من ملياري نسخة مباعة · أكثر من 100 لغة' }
  ],
  heroPhoto: {
    src: '/images/about/later-portrait.jpg',
    alt: 'أغاثا كريستي تصل إلى مطار سخيبول في هولندا بقبعة ومعطف داكن.',
    caption: 'أغاثا كريستي عند وصولها إلى مطار سخيبول في أمستردام.',
    credit: 'يوب فان بيلسن لصالح Anefo / الأرشيف الوطني الهولندي · CC0'
  },
  secondaryPhoto: {
    src: '/images/about/young-portrait.jpg',
    alt: 'صورة شخصية لأغاثا كريستي شابة تنظر إلى الكاميرا.',
    caption: 'أغاثا كريستي شابة، قبل صدور روايتها الأولى.',
    credit: 'مصور مجهول · ملكية عامة'
  },
  sections: [
    {
      id: 'childhood',
      no: '01',
      title: 'طفولة في توركواي',
      paragraphs: [
        `كانت أغاثا أصغر أبناء أسرة ميسورة ودافئة. كان والدها فريدريك رجل أعمال أمريكيًا مستقل الدخل، ووالدتها كلارا إنجليزية. عاشت الأسرة في «آشفيلد»، منزل واسع في توركواي تحيط به حديقة مليئة بأماكن الاختباء، وهناك اخترعت أغاثا رفقة خياليين وحكت القصص قبل أن تتعلم الكتابة.`,
        `تعلّمت في البيت في معظم طفولتها. كانت والدتها ترى أن الأطفال لا ينبغي أن يتعلموا القراءة مبكرًا، فلم تبدأ أغاثا إلا في الخامسة تقريبًا، ثم قرأت كل ما وقعت عليه يدها. كانت شقيقتها مادج تكتب القصص وتتحداها أن تحاول، بينما أُرسل شقيقها مونتي إلى المدرسة. وبعد وفاة فريدريك عام 1901 تدهورت أحوال الأسرة المالية، فاصطحبت كلارا ابنتيها لقضاء فصول الشتاء الطويلة في فرنسا ومصر. تلك الرحلات منحتها شغفًا دائمًا بالسفن والفنادق والأماكن الغريبة.`
      ]
    },
    {
      id: 'paris-war',
      no: '02',
      title: 'باريس والحرب والرواية الأولى',
      paragraphs: [
        `حوالي عام 1906 سافرت أغاثا إلى باريس لدراسة البيانو والغناء. اجتهدت كثيرًا، لكن فكرة الوقوف على المسرح كانت ترهبها، فعادت دون أن تحترف الموسيقى. وفي عام 1910 اصطحبتها والدتها إلى القاهرة لموسم صبايا، وبعد ثلاث سنوات ارتبطت بضابط شاب ثم فسخت الخطوبة.`,
        `وفي ليلة عيد الميلاد عام 1914 تزوجت أرشيبالد «آرتشي» كريستي، ضابط سلاح الجو الملكي. وأثناء خدمته في فرنسا تطوّعت في صيدلية مستشفى في توركواي، فمنحها العمل معرفة دقيقة بالسموم وآثارها، وهو ما كان هدية ثمينة لأي كاتبة بوليسية. وهناك أيضًا بدأت تكتب رواية يحقق فيها لاجئ بلجيكي جريح يُدعى هيركول بوارو في جريمة تسميم داخل منزل ريفي إنجليزي. رفضت دور نشر عدة «جريمة في منزل ستايلز» قبل أن تنشرها دار جون لين في الولايات المتحدة في أكتوبر 1920، ثم دار «ذي بودلي هيد» في بريطانيا في يناير 1921.`
      ]
    },
    {
      id: 'vanished-week',
      no: '03',
      title: 'أيام الاختفاء الأحد عشر',
      paragraphs: [
        `حملت العشرينيات نجاحًا وحزنًا معًا. توفيت والدتها كلارا في أبريل 1926، ثم أخبرها آرتشي في وقت لاحق من العام نفسه أنه يحب امرأة أخرى، نانسي نيل، وطلب الطلاق. وفي مساء 3 ديسمبر 1926 غادرت أغاثا منزلهما في سنينغديل. وفي صباح اليوم التالي عُثر على سيارتها المهجورة عند نيولاندز كورنر قرب غيلدفورد.`,
        `تحوّل البحث عنها إلى قضية وطنية. وبعد أحد عشر يومًا تعرّف عليها موظفو فندق «سوان هيدروباثيك» في هارغيت، حيث كانت مسجلة باسم «تيريزا نيل». قالت لاحقًا إنها لا تتذكر شيئًا من تلك الأيام. انفصل الزوجان عام 1928، وظل لغز تلك الأيام الأحد عشر يثير فضول قرائها إلى اليوم، في تناقض غريب مع العوالم المنظمة التي كانت تخلقها على الورق.`
      ]
    },
    {
      id: 'max-middle-east',
      no: '04',
      title: 'ماكس وبلاد الرافدين والشرق الأوسط',
      paragraphs: [
        `في عام 1930 سافرت أغاثا إلى العراق وزارت موقع التنقيب في «أور»، حيث تعرّفت على عالم الآثار ماكس مالوان، وكان أصغر منها بأربعة عشر عامًا. تزوجا في إدنبرة في 11 سبتمبر 1930، وأمضيا جزءًا من كل عام على مدى ثلاثة عقود في الشرق الأوسط، وكانت أغاثا تنضم إلى حفرياته في سوريا والعراق.`,
        `كانت تكتب في الخيام وغرف الفنادق بين مواسم التنقيب، فانسابت الأماكن التي عرفتها عن قرب إلى رواياتها: «جريمة في بلاد الرافدين» (1936)، و«جريمة على النيل» (1937)، و«موعد مع الموت» (1938)، و«لقاء في بغداد» (1951). قالت مازحةً يومًا: «عالم الآثار هو أفضل زوج يمكن لأي امرأة أن تجده: فكلما تقدمت في العمر، ازداد اهتمامه بها».`,
        `حصل ماكس على رتبة قائد في وسام الإمبراطورية البريطانية عام 1949 لخدماته في علم الآثار، ثم مُنح لقب فارس عام 1968. أما أغاثا فحصلت على CBE عام 1956 وعلى لقب DBE عام 1971.`
      ],
      quote: {
        text: 'عالم الآثار هو أفضل زوج يمكن لأي امرأة أن تجده: فكلما تقدمت في العمر، ازداد اهتمامه بها.',
        source: 'أغاثا كريستي (منسوبة إليها)'
      }
    },
    {
      id: 'queen-of-crime',
      no: '05',
      title: 'ملكة أدب الجريمة',
      paragraphs: [
        `كتبت كريستي ستًا وستين رواية بوليسية، وأربع عشرة مجموعة قصص قصيرة، وعددًا من الروايات الرومانسية باسم «ماري ويستماكوت»، وسلسلة من المسرحيات. ظهر هيركول بوارو في ثلاث وثلاثين رواية، والآنسة ماربل في اثنتي عشرة، بينما أكمل تومي وتوبنس بيرسفورد والمشرف باتل والعقيد ريس وأريادني أوليفر طاقمًا من الشخصيات حلّ مئات الجرائم.`,
        `افتُتحت مسرحية «المصيدة» في مسارح لندن في 25 نوفمبر 1952 ولم تتوقف عن العرض منذ ذلك الحين. وتحوّلت «شاهد الادعاء» إلى دراما قضائية شهيرة على المسرح والشاشة، وحصل فيلم بيلي وايلدر عام 1957 على ستة ترشيحات لجوائز الأوسكار. وفي عام 1955 اختارت رابطة كتّاب الجريمة الأمريكية كريستي كأول «أستاذ كبير» في تاريخ النوع. وحين توفيت في منزلها «وينتربروك هاوس» في والينغفورد في 12 يناير 1976 كانت رواياتها قد تُرجمت إلى أكثر من مئة لغة وبِيع منها مئات الملايين من النسخ.`
      ]
    },
    {
      id: 'legacy',
      no: '06',
      title: 'لماذا ما زالت مهمة؟',
      paragraphs: [
        `كان أعظم ما أتقنته كريستي هو جعل اللغز إنسانيًا. جرائمها لا يرتكبها وحوش، بل جيران ومضيفون وعشاق وورثة، وفي الغالب داخل غرف نستطيع تخيلها وبين أشخاص نعرف بعضهم. كانت تلعب مع القارئ بنزاهة، وفي الوقت نفسه تجرّب في الشكل: راوٍ غير موثوق في «مقتل روجر أكرويد»، وأنشودة أطفال في «ثم لم يبقَ أحد»، وخمس ذكريات متضاربة في «خمسة خنازير صغيرة»، وإعلان في صحيفة القرية في «يُعلن عن جريمة».`,
        `ما زالت كتبها اليوم ملتقى للقراء من كل الأعمار. وهذه هي روح هذا الرفّ: أربع عشرة رواية من 1920 إلى 1967، اخترناها لتتبع كاتبة تتعلم حرفتها، وتختبر حدودها، وتعيد بهدوء اختراع الرواية البوليسية كما نعرفها.`
      ]
    }
  ],
  galleryTitle: 'حياتها في صور',
  galleryNote:
    'صور أرشيفية من زمن حياة أغاثا كريستي. كل صورة في الملكية العامة أو منشورة برخصة حرة، والحقوق مذكورة أدناه.',
  gallery: [
    { src: '/images/about/childhood.jpg', alt: 'أغاثا كريستي طفلة جالسة في الهواء الطلق.', caption: 'أغاثا طفلة، قبل أن تبدأ الحكايات.', credit: 'مواد صحفية · ملكية عامة' },
    { src: '/images/about/with-father.jpg', alt: 'أغاثا الصغيرة واقفة بجانب والدها فريدريك ألفا ميلر.', caption: 'مع والدها فريدريك ألفا ميلر.', credit: 'مصور مجهول · ملكية عامة' },
    { src: '/images/about/with-rosalind.jpg', alt: 'أغاثا كريستي تحمل ابنتها الصغيرة روزاليند.', caption: 'مع ابنتها روزاليند، المولودة عام 1919.', credit: 'مصور مجهول · ملكية عامة' },
    { src: '/images/about/with-max.jpg', alt: 'أغاثا كريستي وزوجها ماكس مالوان يجلسان معًا عام 1950.', caption: 'مع زوجها الثاني ماكس مالوان، 1950.', credit: 'مصور مجهول · ملكية عامة' },
    { src: '/images/about/acropolis-1958.jpg', alt: 'أغاثا كريستي بين أعمدة الأكروبوليس في أثينا عام 1958.', caption: 'زيارة الأكروبوليس في أثينا، 1958.', credit: 'المتحف الوطني للوسائط / مجموعة متحف العلوم · لا توجد قيود معروفة' }
  ],
  closingQuote: {
    text: 'المستحيل لم يكن ليحدث، لذلك لا بد أن المستحيل ممكن رغم كل المظاهر.',
    source: 'هيركول بوارو، «جريمة في قطار الشرق السريع» (1934)'
  },
  ctaTitle: 'عُد إلى الرفّ',
  ctaText: 'أربع عشرة رواية من خيال لا ينضب، من أول قضية لبوارو عام 1920 إلى منزل الحلم في «ليل بلا نهاية» عام 1967. افتح الغلاف، واقرأ الحكاية خلف الحكاية، واطلب نسختك لمكتبتك.',
  creditsTitle: 'حقوق الصور والمصادر',
  credits: [
    'صورة سخيبول: يوب فان بيلسن لصالح Anefo / الأرشيف الوطني الهولندي، CC0.',
    'الصور الشخصية وصور الطفولة والوالد وروزاليند وماكس مالوان: ملكية عامة، عبر ويكيميديا كومنز.',
    'الأكروبوليس 1958: المتحف الوطني للوسائط / مجموعة متحف العلوم، لا توجد قيود معروفة، عبر ويكيميديا كومنز.'
  ],
  sourcesLabel: 'لمزيد من القراءة',
  sources: [
    { label: 'أغاثا كريستي المحدودة — السيرة الرسمية', url: 'https://www.agathachristie.com/about' },
    { label: 'الأرشيف الوطني البريطاني — تقرير الشرطة عن اختفاء 1926', url: 'https://www.nationalarchives.gov.uk/explore-the-collection/stories/police-report-disappearance-agatha-christie/' },
    { label: 'مسرحية المصيدة — التاريخ الرسمي', url: 'https://themousetrap.com/about' },
    { label: 'رابطة كتّاب الجريمة الأمريكية — الأساتذة الكبار', url: 'https://mysterywriters.org/about-mwa/mwa-history/mwa-grand-masters' }
  ]
};

export const ABOUT: Record<Lang, AboutContent> = { en: ABOUT_EN, ar: ABOUT_AR };

const J: JournalSeed[] = [
  {
    slug: 'styles-1920',
    sort_order: 1,
    date_label_en: 'October 1920',
    date_label_ar: 'أكتوبر 1920',
    dateline_en: 'NEW YORK / LONDON',
    dateline_ar: 'نيويورك / لندن',
    category_en: 'Books',
    category_ar: 'كتب',
    headline_en: 'A new detective arrives: The Mysterious Affair at Styles',
    headline_ar: 'محقق جديد يظهر: «جريمة في منزل ستايلز»',
    standfirst_en: 'A former hospital dispenser from Torquay publishes her first detective novel — and introduces a retired Belgian policeman called Hercule Poirot.',
    standfirst_ar: 'موظفة صيدلية سابقة من توركواي تنشر أول رواية بوليسية لها، وتقدّم شرطيًا بلجيكيًا متقاعدًا يُدعى هيركول بوارو.',
    body_en: 'The Mysterious Affair at Styles was published in the United States by John Lane in October 1920; The Bodley Head followed in Britain on 21 January 1921. Its author, Agatha Christie, had written the book during the First World War while working in a Torquay hospital dispensary. The plot turns on a poisoning in a country house, and its detective, Hercule Poirot, was inspired partly by Belgian refugees living near her in Devon.',
    body_ar: 'صدرت «جريمة في منزل ستايلز» في الولايات المتحدة عن دار جون لين في أكتوبر 1920، ثم في بريطانيا عن «ذي بودلي هيد» في 21 يناير 1921. كتبت مؤلفتها أغاثا كريستي الرواية خلال الحرب العالمية الأولى أثناء عملها في صيدلية مستشفى توركواي. تدور الحبكة حول جريمة تسميم في منزل ريفي، وقد استلهمت شخصية محققها هيركول بوارو جزئيًا من اللاجئين البلجيكيين الذين عاشوا قربها في ديفون.',
    source: 'Agatha Christie Ltd · The Bodley Head / John Lane',
    image: '/journal/styles-1920.jpg',
    image_alt_en: 'American first-edition cover of The Mysterious Affair at Styles, John Lane, 1920.',
    image_credit: 'First-edition cover, John Lane, 1920 · Public domain / Wikimedia Commons'
  },
  {
    slug: 'disappearance-1926',
    sort_order: 2,
    date_label_en: '14 December 1926',
    date_label_ar: '14 ديسمبر 1926',
    dateline_en: 'HARROGATE, YORKSHIRE',
    dateline_ar: 'هارغيت، يوركشاير',
    category_en: 'The Nation',
    category_ar: 'قضية وطنية',
    headline_en: 'Mrs Christie found safe at Harrogate hotel',
    headline_ar: 'العثور على السيدة كريستي سالمة في فندق بهارغيت',
    standfirst_en: 'Eleven days after she vanished from her Surrey home, the novelist is recognised at a Yorkshire spa town.',
    standfirst_ar: 'بعد أحد عشر يومًا من اختفائها من منزلها في ساري، يُتعرّف على الروائية في منتجع صحي في يوركشاير.',
    body_en: 'Agatha Christie left her home in Sunningdale on the evening of 3 December 1926. Her Morris car was found abandoned the next morning at Newlands Corner, near Guildford, and a nationwide search followed. On 14 December she was recognised at the Swan Hydropathic Hotel in Harrogate, where she had registered under the name “Theresa Neele”. She later said she had suffered memory loss. The police file on the case survives at The National Archives (HO 45/25904); Agatha and Archie Christie divorced in 1928.',
    body_ar: 'غادرت أغاثا كريستي منزلها في سنينغديل مساء 3 ديسمبر 1926. وعُثر على سيارتها من طراز موريس مهجورة في صباح اليوم التالي عند نيولاندز كورنر قرب غيلدفورد، وبدأ بحث وطني واسع. وفي 14 ديسمبر جرى التعرّف عليها في فندق «سوان هيدروباثيك» في هارغيت حيث سجّلت باسم «تيريزا نيل». قالت لاحقًا إنها كانت تعاني فقدان الذاكرة. ولا يزال ملف الشرطة الخاص بالقضية محفوظًا في الأرشيف الوطني البريطاني (HO 45/25904)، وقد انفصلت أغاثا وآرتشي كريستي عام 1928.',
    source: 'The National Archives, HO 45/25904',
    image: '/journal/disappearance-1926.jpg',
    image_alt_en: 'Front page of the Daily Herald, 15 December 1926, with the headline Mrs. Christie found at Harrogate.',
    image_credit: 'Daily Herald, 15 December 1926 · Public domain / Wikimedia Commons'
  },
  {
    slug: 'mallowan-wedding-1930',
    sort_order: 3,
    date_label_en: '11 September 1930',
    date_label_ar: '11 سبتمبر 1930',
    dateline_en: 'EDINBURGH',
    dateline_ar: 'إدنبرة',
    category_en: 'Society',
    category_ar: 'مجتمع',
    headline_en: 'Agatha Christie weds archaeologist Max Mallowan',
    headline_ar: 'أغاثا كريستي تتزوج عالم الآثار ماكس مالوان',
    standfirst_en: 'The novelist marries the archaeologist she met at the excavations of Ur, fourteen years her junior.',
    standfirst_ar: 'الروائية تتزوج عالم الآثار الذي التقته في حفريات «أور»، وهو أصغر منها بأربعة عشر عامًا.',
    body_en: 'Agatha Christie married Max Mallowan at St Cuthbert’s Church in Edinburgh on 11 September 1930. They had met earlier that year at the archaeological site of Ur in Iraq. Mallowan was fourteen years younger than Christie, and the marriage lasted until her death in 1976. She accompanied him on excavations in Iraq and Syria for much of the next three decades, and the landscapes of the Middle East entered her novels, including Murder in Mesopotamia (1936), Death on the Nile (1937) and Appointment with Death (1938).',
    body_ar: 'تزوجت أغاثا كريستي ماكس مالوان في كنيسة القديس كوثبرت في إدنبرة في 11 سبتمبر 1930. كانا قد التقيا في وقت سابق من العام نفسه في موقع «أور» الأثري في العراق. كان مالوان أصغر من كريستي بأربعة عشر عامًا، واستمر الزواج حتى وفاتها عام 1976. رافقته في حفريات العراق وسوريا في معظم العقود الثلاثة التالية، فدخلت مشاهد الشرق الأوسط إلى رواياتها مثل «جريمة في بلاد الرافدين» (1936) و«جريمة على النيل» (1937) و«موعد مع الموت» (1938).',
    source: 'Agatha Christie Ltd · official biography',
    image: '/journal/mallowan-wedding-1930.jpg',
    image_alt_en: 'The gold-mosaic side chapel of St Cuthbert’s Church, Edinburgh, where Agatha Christie married Max Mallowan in 1930.',
    image_credit: 'Photo: Stephencdickson, 2014 · CC BY-SA 4.0 / Wikimedia Commons'
  },
  {
    slug: 'orient-express-1934',
    sort_order: 4,
    date_label_en: '1 January 1934',
    date_label_ar: '1 يناير 1934',
    dateline_en: 'LONDON',
    dateline_ar: 'لندن',
    category_en: 'Books',
    category_ar: 'كتب',
    headline_en: 'Murder on the Orient Express leaves the station',
    headline_ar: '«جريمة في قطار الشرق السريع» تنطلق من المحطة',
    standfirst_en: 'Collins Crime Club publishes Christie’s snowbound train mystery, with Hercule Poirot among twelve suspects and no way out.',
    standfirst_ar: 'دار كولينز كرايم كلوب تنشر لغز القطار المحاصر بالثلوج، وبوارو بين اثني عشر مشتبهًا ولا مخرج.',
    body_en: 'Murder on the Orient Express was published in Britain by Collins Crime Club on 1 January 1934; the American edition, titled Murder in the Calais Coach, followed on 28 February 1934. A snowdrift halts the train, an American passenger is found stabbed twelve times in a locked compartment, and Poirot must work out which of the passengers is responsible. The novel remains one of Christie’s most celebrated puzzles and has been adapted for stage, film and television around the world.',
    body_ar: 'نُشرت «جريمة في قطار الشرق السريع» في بريطانيا عن دار كولينز كرايم كلوب في 1 يناير 1934، ثم صدرت الطبعة الأمريكية بعنوان «جريمة في عربة كاليه» في 28 فبراير 1934. توقف عاصفة ثلجية القطار، ويُعثر على مسافر أمريكي مطعونًا اثنتي عشرة طعنة في مقصورة مغلقة، وعلى بوارو أن يكتشف أي الركاب مسؤول. لا تزال الرواية من أشهر ألغاز كريستي، وقد اقتبست للمسرح والسينما والتلفزيون حول العالم.',
    source: 'Collins Crime Club · Agatha Christie Ltd',
    image: '/journal/orient-express-1934.jpg',
    image_alt_en: 'Route map of the Simplon-Orient-Taurus Express from a 1930 brochure, showing the rail lines across Europe and the Middle East.',
    image_credit: 'Brochure by J. Barreau & Cie., c. 1930 · Public domain / Wikimedia Commons'
  },
  {
    slug: 'and-then-there-were-none-1939',
    sort_order: 5,
    date_label_en: '6 November 1939',
    date_label_ar: '6 نوفمبر 1939',
    dateline_en: 'LONDON',
    dateline_ar: 'لندن',
    category_en: 'Books',
    category_ar: 'كتب',
    headline_en: 'Ten strangers arrive on an island',
    headline_ar: 'عشرة غرباء يصلون إلى الجزيرة',
    standfirst_en: 'And Then There Were None is published as Europe stands on the edge of war: a nursery rhyme, ten guests, and a killer among them.',
    standfirst_ar: 'صدور «ثم لم يبقَ أحد» وأوروبا على حافة الحرب: أنشودة أطفال، وعشرة ضيوف، وقاتل بينهم.',
    body_en: 'And Then There Were None was published in the United Kingdom by Collins Crime Club on 6 November 1939. Ten strangers are invited to an island off the Devon coast by letters, jobs and holiday offers; their host never appears, and one by one they die in ways foretold by a nursery rhyme. The novel is among the best-selling mystery books ever written and has been adapted many times for stage and screen.',
    body_ar: 'صدرت «ثم لم يبقَ أحد» في المملكة المتحدة عن دار كولينز كرايم كلوب في 6 نوفمبر 1939. يُدعى عشرة غرباء إلى جزيرة قبالة ساحل ديفون عبر رسائل ووظائف وعروض عطلة، ولا يظهر مضيفهم أبدًا، ثم يموتون واحدًا تلو الآخر بالطريقة التي تنبأت بها أنشودة أطفال. تُعدّ الرواية من أكثر الكتب البوليسية مبيعًا في التاريخ، واقتبست مرارًا للمسرح والشاشة.',
    source: 'Collins Crime Club · Agatha Christie Ltd',
    image: '/journal/and-then-there-were-none-1939.jpg',
    image_alt_en: 'Burgh Island and its hotel seen across the water from the Devon mainland.',
    image_credit: 'Photo: Mick Knapton, 2006 · CC BY-SA 3.0 / Wikimedia Commons'
  },
  {
    slug: 'mousetrap-1952',
    sort_order: 6,
    date_label_en: '25 November 1952',
    date_label_ar: '25 نوفمبر 1952',
    dateline_en: 'LONDON',
    dateline_ar: 'لندن',
    category_en: 'Theatre',
    category_ar: 'مسرح',
    headline_en: 'The Mousetrap opens in the West End',
    headline_ar: '«المصيدة» تُفتتح في ويست إند',
    standfirst_en: 'After a Nottingham premiere in October, Christie’s country-house thriller takes the stage at the Ambassadors Theatre.',
    standfirst_ar: 'بعد عرض أول في نوتنغهام في أكتوبر، تصل مسرحية كريستي إلى مسرح السفارات في لندن.',
    body_en: 'Agatha Christie’s The Mousetrap opened at the Ambassadors Theatre in London’s West End on 25 November 1952, following its world premiere at the Theatre Royal, Nottingham, on 6 October 1952. Set in a snowed-in guest house, the play has become the longest continuously running production in the history of London theatre. Audiences are famously asked not to reveal the identity of the murderer after the final curtain.',
    body_ar: 'افتُتحت مسرحية «المصيدة» لأغاثا كريستي في مسرح السفارات بمنطقة ويست إند في لندن في 25 نوفمبر 1952، بعد عرضها العالمي الأول في مسرح رويال بنوتنغهام في 6 أكتوبر 1952. تدور أحداثها في بيت ضيافة معزول بالثلوج، وأصبحت أطول عرض مسرحي متواصل في تاريخ مسرح لندن. ويُطلب من الجمهور بعد انتهاء العرض عدم كشف هوية القاتل.',
    source: 'The Mousetrap · official history',
    image: '/journal/mousetrap-1952.jpg',
    image_alt_en: 'The facade of St Martin’s Theatre in London, with the theatre sign and the Mousetrap marquee.',
    image_credit: 'Photo: MrsEllacott, 2014 · CC BY-SA 3.0 / Wikimedia Commons'
  },
  {
    slug: 'grand-master-1955',
    sort_order: 7,
    date_label_en: '1955',
    date_label_ar: '1955',
    dateline_en: 'NEW YORK',
    dateline_ar: 'نيويورك',
    category_en: 'Honours',
    category_ar: 'تكريم',
    headline_en: 'Mystery Writers of America honour Christie as first Grand Master',
    headline_ar: 'رابطة كتّاب الجريمة الأمريكية تختار كريستي أول «أستاذ كبير»',
    standfirst_en: 'The author of Poirot and Miss Marple becomes the first recipient of the Mystery Writers of America’s highest honour.',
    standfirst_ar: 'مبتكرة بوارو والآنسة ماربل تصبح أول حاصلة على أعلى وسام من رابطة كتّاب الجريمة الأمريكية.',
    body_en: 'The Mystery Writers of America named Agatha Christie its first Grand Master in 1955. The award had been established in 1954 to honour writers who have made a lasting contribution to mystery fiction. Christie’s fellow Grand Masters would come to include Raymond Chandler, Graham Greene, John le Carré and Ruth Rendell.',
    body_ar: 'اختارت رابطة كتّاب الجريمة الأمريكية أغاثا كريستي كأول «أستاذ كبير» عام 1955. كان الوسام قد أُنشئ عام 1954 لتكريم الكتّاب الذين أسهموا إسهامًا دائمًا في أدب الجريمة. ومن بين الحاصلين عليه لاحقًا رايموند تشاندلر وغراهام غرين وجون لو كاريه وروث رندل.',
    source: 'Mystery Writers of America · Grand Masters list',
    image: '/journal/grand-master-1955.jpg',
    image_alt_en: 'Agatha Christie arriving at Schiphol Airport, Amsterdam, with her husband Max Mallowan, 1964.',
    image_credit: 'Photo: Joop van Bilsen / Anefo, 1964 · CC0 / Wikimedia Commons'
  },
  {
    slug: 'cbe-1956',
    sort_order: 8,
    date_label_en: '2 January 1956',
    date_label_ar: '2 يناير 1956',
    dateline_en: 'LONDON',
    dateline_ar: 'لندن',
    category_en: 'Honours',
    category_ar: 'تكريم',
    headline_en: 'New Year Honours: Agatha Christie appointed CBE',
    headline_ar: 'أوسمة العام الجديد: أغاثا كريستي تحصل على رتبة CBE',
    standfirst_en: 'The novelist is made a Commander of the Order of the British Empire in the 1956 New Year Honours.',
    standfirst_ar: 'الروائية تُمنح رتبة قائد في وسام الإمبراطورية البريطانية ضمن أوسمة العام الجديد 1956.',
    body_en: 'The London Gazette of 2 January 1956 announced that Agatha Christie had been appointed a Commander of the Order of the British Empire (CBE) in the New Year Honours. By then she was already one of Britain’s best-known writers, with The Mousetrap running in the West End and Poirot and Miss Marple familiar names in homes around the world.',
    body_ar: 'أعلنت صحيفة «لندن غازيت» في 2 يناير 1956 منح أغاثا كريستي رتبة قائد في وسام الإمبراطورية البريطانية (CBE) ضمن أوسمة العام الجديد. كانت حينها من أشهر الكتّاب في بريطانيا، فمسرحيتها «المصيدة» تُعرض في ويست إند، وبوارو والآنسة ماربل اسمان مألوفان في بيوت حول العالم.',
    source: 'The London Gazette, issue 40669',
    image: '/journal/cbe-1956.jpg',
    image_alt_en: 'Close-up of the star of a Commander of the Order of the British Empire (CBE).',
    image_credit: 'Photo: Daderot, 2010 · Public domain / Wikimedia Commons'
  },
  {
    slug: 'witness-film-1957',
    sort_order: 9,
    date_label_en: '17 December 1957',
    date_label_ar: '17 ديسمبر 1957',
    dateline_en: 'LOS ANGELES',
    dateline_ar: 'لوس أنجلوس',
    category_en: 'Cinema',
    category_ar: 'سينما',
    headline_en: 'Witness for the Prosecution reaches the screen',
    headline_ar: '«شاهد الادعاء» يصل إلى الشاشة الكبيرة',
    standfirst_en: 'Billy Wilder’s adaptation of Christie’s courtroom play premieres in Los Angeles, with Marlene Dietrich and Charles Laughton in the leads.',
    standfirst_ar: 'فيلم بيلي وايلدر المقتبس من مسرحية كريستي القضائية يُعرض أولًا في لوس أنجلوس، وبطولة مارلين ديتريش وتشارلز لوتون.',
    body_en: 'Billy Wilder’s film of Witness for the Prosecution had its premiere in Los Angeles on 17 December 1957, with a general American release in February 1958 and a British release later that year. Christie’s play had first opened in 1953. The film starred Charles Laughton, Tyrone Power and Marlene Dietrich and received six Academy Award nominations, including Best Picture and Best Director.',
    body_ar: 'عُرض فيلم بيلي وايلدر المقتبس من «شاهد الادعاء» لأول مرة في لوس أنجلوس في 17 ديسمبر 1957، ثم طرح عمومًا في الولايات المتحدة في فبراير 1958 وفي بريطانيا في وقت لاحق من العام نفسه. كانت مسرحية كريستي قد عُرضت أول مرة عام 1953. قام ببطولة الفيلم تشارلز لوتون وتايرون باور ومارلين ديتريش، وحصل على ستة ترشيحات لجوائز الأوسكار منها أفضل فيلم وأفضل مخرج.',
    source: 'AFI Catalog of Feature Films',
    image: '/journal/witness-film-1957.jpg',
    image_alt_en: 'Agatha Christie and Patricia Jessel reading a script during rehearsals for Witness for the Prosecution, 1953.',
    image_credit: 'United Press, 1953 · Public domain / Wikimedia Commons'
  },
  {
    slug: 'dbe-1971',
    sort_order: 10,
    date_label_en: '1 January 1971',
    date_label_ar: '1 يناير 1971',
    dateline_en: 'LONDON',
    dateline_ar: 'لندن',
    category_en: 'Honours',
    category_ar: 'تكريم',
    headline_en: 'Dame Agatha: writer made DBE in New Year Honours',
    headline_ar: 'السيدة أغاثا: الكاتبة تحصل على لقب DBE في أوسمة العام الجديد',
    standfirst_en: 'Christie is appointed Dame Commander of the Order of the British Empire in the 1971 New Year Honours.',
    standfirst_ar: 'كريستي تُمنح لقب قائدة فرسان وسام الإمبراطورية البريطانية (DBE) ضمن أوسمة العام الجديد 1971.',
    body_en: 'The London Gazette of 1 January 1971 announced that Agatha Christie had been appointed a Dame Commander of the Order of the British Empire (DBE) in the New Year Honours. She was then eighty years old and still writing; her final Poirot novel, Curtain, and her last Miss Marple novel, Sleeping Murder, would be published after her death in 1976.',
    body_ar: 'أعلنت صحيفة «لندن غازيت» في 1 يناير 1971 منح أغاثا كريستي لقب قائدة فرسان وسام الإمبراطورية البريطانية (DBE) ضمن أوسمة العام الجديد. كانت حينها في الثمانين من عمرها ولا تزال تكتب؛ وقد نُشرت روايتها الأخيرة لبوارو «الستارة» وآخر روايات الآنسة ماربل «جريمة نائمة» بعد وفاتها عام 1976.',
    source: 'The London Gazette, issue 45262',
    image: '/journal/dbe-1971.jpg',
    image_alt_en: 'Portrait of Agatha Christie at Schiphol Airport, Amsterdam, in 1964, wearing a floral hat and glasses.',
    image_credit: 'Photo: Joop van Bilsen / Anefo, 1964 · CC0 / Wikimedia Commons'
  },
  {
    slug: 'obituary-1976',
    sort_order: 11,
    date_label_en: '12 January 1976',
    date_label_ar: '12 يناير 1976',
    dateline_en: 'WALLINGFORD, OXFORDSHIRE',
    dateline_ar: 'والينغفورد، أوكسفوردشاير',
    category_en: 'The Nation',
    category_ar: 'قضية وطنية',
    headline_en: 'Dame Agatha Christie dies at 85',
    headline_ar: 'رحيل السيدة أغاثا كريستي عن 85 عامًا',
    standfirst_en: 'The world’s most widely read mystery writer dies at her home in Oxfordshire, leaving Poirot and Miss Marple behind on the page.',
    standfirst_ar: 'الكاتبة البوليسية الأوسع انتشارًا في العالم ترحل في منزلها بأوكسفوردشاير، وتترك بوارو والآنسة ماربل خالدين على الورق.',
    body_en: 'Agatha Christie died at Winterbrook House in Wallingford, Oxfordshire, on 12 January 1976, aged 85. She was buried at St Mary’s churchyard in Cholsey. Her final Poirot novel, Curtain, and her last Miss Marple novel, Sleeping Murder, were published later that year. Her books have sold more than two billion copies and have been translated into more than one hundred languages.',
    body_ar: 'توفيت أغاثا كريستي في منزلها «وينتربروك هاوس» في والينغفورد بأوكسفوردشاير في 12 يناير 1976 عن عمر يناهز 85 عامًا، ودُفنت في مقبرة كنيسة القديسة مريم في تشولسي. نُشرت روايتها الأخيرة لبوارو «الستارة» وآخر روايات الآنسة ماربل «جريمة نائمة» في وقت لاحق من العام نفسه. بيع من كتبها أكثر من ملياري نسخة، وتُرجمت إلى أكثر من مائة لغة.',
    source: 'BBC News · Agatha Christie Ltd',
    image: '/journal/obituary-1976.jpg',
    image_alt_en: 'Agatha Christie’s gravestone in the churchyard of St Mary’s, Cholsey, Oxfordshire.',
    image_credit: 'Photo: Steve Daniels / Geograph, 2013 · CC BY-SA 2.0'
  }
];

export const JOURNAL_SEED: JournalSeed[] = J;

export const JOURNAL: Record<Lang, JournalEntry[]> = {
  en: J.map(j => ({
    id: j.slug,
    date_label: j.date_label_en,
    dateline: j.dateline_en,
    category: j.category_en,
    headline: j.headline_en,
    standfirst: j.standfirst_en,
    body: j.body_en.split('\n\n'),
    source: j.source,
    image: j.image,
    image_alt: j.image_alt_en,
    image_credit: j.image_credit
  })),
  ar: J.map(j => ({
    id: j.slug,
    date_label: j.date_label_ar,
    dateline: j.dateline_ar,
    category: j.category_ar,
    headline: j.headline_ar,
    standfirst: j.standfirst_ar,
    body: j.body_ar.split('\n\n'),
    source: j.source,
    image: j.image,
    image_alt: j.image_alt_en,
    image_credit: j.image_credit
  }))
};

export const JOURNAL_INTRO: Record<Lang, { kicker: string; title: string; lede: string; note: string }> = {
  en: {
    kicker: 'THE CHRISTIE GAZETTE · 1920–1976',
    title: 'The Journal',
    lede: 'News from a lifetime: first editions, a vanished week, a West End opening and the honours that followed — printed here as they might have appeared between 1920 and 1976.',
    note: 'A chronological archive of verified milestones, written in the voice of a period newspaper. Dates and facts follow the sources listed with each clipping.'
  },
  ar: {
    kicker: 'جريدة كريستي · 1920–1976',
    title: 'الجورنال',
    lede: 'أخبار من زمن حياتها: طبعات أولى، وأسبوع اختفاء، وافتتاح في ويست إند، وأوسمة تلتها — نعرضها هنا كما كانت لتظهر بين عامي 1920 و1976.',
    note: 'أرشيف زمني لمحطات موثّقة، مكتوب بأسلوب صحيفة تلك الحقبة. التواريخ والوقائع تتبع المصادر المذكورة مع كل قصاصة.'
  }
};
