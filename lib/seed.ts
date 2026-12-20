export type BookSeed = {
  slug: string;
  sort_order: number;
  title_en: string;
  title_ar: string;
  year: number;
  series_en: string;
  series_ar: string;
  genre_en: string;
  genre_ar: string;
  pages: number;
  publisher: string;
  price: number;
  stock: number;
  rating: number;
  cover_style: string;
  synopsis_en: string;
  synopsis_ar: string;
  trivia_en: string;
  trivia_ar: string;
};

export const BOOK_SEED: BookSeed[] = [
  {
    slug: 'styles',
    sort_order: 1,
    title_en: 'The Mysterious Affair at Styles',
    title_ar: 'جريمة في منزل ستايلز',
    year: 1920,
    series_en: 'Hercule Poirot · 1',
    series_ar: 'هيركول بوارو · 1',
    genre_en: 'Detective fiction',
    genre_ar: 'رواية بوليسية',
    pages: 296,
    publisher: 'John Lane / The Bodley Head',
    price: 20,
    stock: 14,
    rating: 4.6,
    cover_style: 'manor-emerald',
    synopsis_en:
      'At Styles Court in Essex, the wealthy Emily Inglethorp dies in agony after a dose of strychnine. Her stepson John asks a Belgian refugee living nearby — the retired detective Hercule Poirot — to find the killer. Captain Arthur Hastings narrates a country-house case full of feuds, forged wills and one very suspicious cup of coffee.',
    synopsis_ar:
      'في منزل «ستايلز كورت» بمقاطعة إسكس، تموت الثرية إميلي إنغليثورب في عذاب بعد جرعة من الإستركنين. يطلب ربيبها جون من لاجئ بلجيكي يسكن قريبًا — المحقق المتقاعد هيركول بوارو — أن يكشف القاتل. يروي الكابتن آرثر هاستينغز قضية منزل ريفي مليئة بالخصومات والوصايا المزوّرة وفنجان قهوة مريب للغاية.',
    trivia_en:
      'Christie wrote her first novel during the First World War after her sister Madge bet her she could not write a detective story. Several publishers rejected it before John Lane issued it in the United States in October 1920; Britain followed in January 1921.',
    trivia_ar:
      'كتبت كريستي روايتها الأولى خلال الحرب العالمية الأولى بعد رهان من شقيقتها مادج بأنها لن تستطيع كتابة قصة بوليسية. رفضتها عدة دور نشر قبل أن تصدرها دار جون لين في الولايات المتحدة في أكتوبر 1920، ثم بريطانيا في يناير 1921.'
  },
  {
    slug: 'secret-adversary',
    sort_order: 2,
    title_en: 'The Secret Adversary',
    title_ar: 'الخصم السري',
    year: 1922,
    series_en: 'Tommy & Tuppence · 1',
    series_ar: 'تومي وتوبنس · 1',
    genre_en: 'Espionage thriller',
    genre_ar: 'إثارة وجاسوسية',
    pages: 320,
    publisher: 'The Bodley Head',
    price: 21,
    stock: 11,
    rating: 4.3,
    cover_style: 'city-navy',
    synopsis_en:
      'London, 1919. Childhood friends Tommy and Tuppence Beresford are young, broke and bored, so they advertise themselves as “Young Adventurers Ltd” — willing to do anything, anywhere. Their first job plunges them into a missing woman, a secret treaty and a shadowy enemy known only as Mr Brown.',
    synopsis_ar:
      'لندن 1919. تومي وتوبنس بيرسفورد صديقان من الطفولة، شابان مفلسان يشعران بالملل، فيعلنان عن شركة «المغامرون الشباب» المستعدة لفعل أي شيء وفي أي مكان. ترميهما أول مهمة في قلب قضية امرأة مفقودة ومعاهدة سرية وعدو خفي لا يُعرف إلا بالسيد براون.',
    trivia_en:
      'This was Christie’s second published novel and the first to star Tommy and Tuppence, her only detective couple. It was also the first Christie book issued by The Bodley Head, which had published the British edition of Styles a year earlier.',
    trivia_ar:
      'هذه ثاني رواية منشورة لكريستي، وأول رواية يظهر فيها تومي وتوبنس، الثنائي الوحيد من المحققين المتزوجين في أعمالها. وهي أيضًا أول كتاب لكريستي تصدره دار «ذي بودلي هيد» التي كانت قد نشرت الطبعة البريطانية من «ستايلز» قبل عام.'
  },
  {
    slug: 'murder-on-the-links',
    sort_order: 3,
    title_en: 'Murder on the Links',
    title_ar: 'القتل في الملعب',
    year: 1923,
    series_en: 'Hercule Poirot · 2',
    series_ar: 'هيركول بوارو · 2',
    genre_en: 'Detective fiction',
    genre_ar: 'رواية بوليسية',
    pages: 298,
    publisher: 'The Bodley Head',
    price: 22,
    stock: 10,
    rating: 4.4,
    cover_style: 'links-ochre',
    synopsis_en:
      'An urgent letter from millionaire Paul Renauld brings Poirot and Hastings rushing to a French seaside town. By the time they arrive, Renauld has been stabbed and buried in a freshly dug grave on the golf links, and Poirot must match wits with the brilliant young detective Giraud of the Sûreté.',
    synopsis_ar:
      'رسالة عاجلة من المليونير بول رينو تدفع بوارو وهاستينغز إلى السفر مسرعين إلى بلدة فرنسية على الساحل. لكن حين يصلا يكون رينو قد طُعن ودُفن في قبر محفور حديثًا في ملعب الغولف، لتبدأ مواجهة فكرية بين بوارو والمحقق الشاب المغرور جيرو من الشرطة الفرنسية.',
    trivia_en:
      'Christie wrote the book partly in France while holidaying with her husband Archie. Hastings meets the woman he later marries, Dulcie Duveen, and the story remains one of the earliest examples of Christie deliberately outwitting a rival detective.',
    trivia_ar:
      'كتبت كريستي الرواية جزئيًا في فرنسا خلال عطلة مع زوجها آرتشي. يتعرف هاستينغز في هذه الرواية على دالسيا دوفين التي يتزوجها لاحقًا، وفيها مثال مبكر على تعمّد كريستي التفوق على محقق منافس داخل الحكاية.'
  },
  {
    slug: 'man-in-the-brown-suit',
    sort_order: 4,
    title_en: 'The Man in the Brown Suit',
    title_ar: 'الرجل ذو البدلة البنية',
    year: 1924,
    series_en: 'Standalone adventure',
    series_ar: 'رواية مستقلة',
    genre_en: 'Adventure mystery',
    genre_ar: 'مغامرة وغموض',
    pages: 312,
    publisher: 'The Bodley Head',
    price: 21,
    stock: 9,
    rating: 4.2,
    cover_style: 'liner-amber',
    synopsis_en:
      'Orphaned Anne Beddingfeld witnesses a man fall to his death at a London tube station and picks up a scrap of paper that reads “17.1.22”. The clue leads her aboard the ocean liner Kilmorden Castle, bound for South Africa, into a conspiracy of diamonds, murder and a man in a brown suit.',
    synopsis_ar:
      'تشهد آن بيدينغفيلد اليتيمة سقوط رجل إلى حتفه في محطة مترو بلندن، وتلتقط ورقة صغيرة كُتب فيها «17.1.22». يقودها الخيط إلى ظهر الباخرة «كيلموردن كاسل» المتجهة إلى جنوب أفريقيا، وإلى مؤامرة من الألماس والقتل ورجل يرتدي بدلة بنية.',
    trivia_en:
      'Christie travelled to South Africa in 1922 with Archie and turned the voyage into this novel, one of her few pure adventure stories. The book’s heroine, Anne, is among her most independent early women — she buys a ticket around the world on the strength of a single clue.',
    trivia_ar:
      'سافرت كريستي إلى جنوب أفريقيا عام 1922 مع آرتشي، وحوّلت الرحلة إلى هذه الرواية التي تُعد من أعمالها القليلة القريبة من المغامرة الخالصة. بطلتها آن من أكثر شخصياتها النسائية المبكرة استقلالًا، فهي تشتري تذكرة حول العالم اعتمادًا على دليل واحد.'
  },
  {
    slug: 'secret-of-chimneys',
    sort_order: 5,
    title_en: 'The Secret of Chimneys',
    title_ar: 'سرّ المداخن',
    year: 1925,
    series_en: 'Superintendent Battle · 1',
    series_ar: 'المشرف باتل · 1',
    genre_en: 'Country-house thriller',
    genre_ar: 'إثارة وغموض',
    pages: 320,
    publisher: 'The Bodley Head',
    price: 22,
    stock: 10,
    rating: 4.2,
    cover_style: 'manor-burgundy',
    synopsis_en:
      'Anthony Cade is paid to carry a dead man’s memoirs from Africa to London — and suddenly everyone wants them. The manuscript holds letters that could topple a Balkan throne, and the trail runs straight to Chimneys, the stately home where a royal guest, an oil concession and a murder are about to collide.',
    synopsis_ar:
      'يُكلَّف أنتوني كيد بنقل مذكرات رجل متوفى من أفريقيا إلى لندن، وفجأة يريد الجميع الحصول عليها. تحتوي المذكرات رسائل قادرة على إسقاط عرش في البلقان، ويقود الأثر مباشرة إلى «تشيمنيز»، القصر الريفي الذي سيلتقي فيه ضيف ملكي وامتياز نفطي وجريمة قتل.',
    trivia_en:
      'The Secret of Chimneys introduced Superintendent Battle of Scotland Yard and was Christie’s first full-blooded “international” thriller, mixing Ruritanian politics with an English country-house murder.',
    trivia_ar:
      'قدّمت هذه الرواية المشرف باتل من سكوتلاند يارد، وكانت أول إثارة «دولية» كاملة لكريستي تمزج سياسات مملكة خيالية في البلقان بجريمة قتل في قصر إنجليزي ريفي.'
  },
  {
    slug: 'roger-ackroyd',
    sort_order: 6,
    title_en: 'The Murder of Roger Ackroyd',
    title_ar: 'مقتل روجر أكرويد',
    year: 1926,
    series_en: 'Hercule Poirot · 4',
    series_ar: 'هيركول بوارو · 4',
    genre_en: 'Detective fiction',
    genre_ar: 'رواية بوليسية',
    pages: 312,
    publisher: 'William Collins & Sons',
    price: 23,
    stock: 16,
    rating: 4.8,
    cover_style: 'study-teal',
    synopsis_en:
      'In the village of King’s Abbot, Mrs Ferrars dies a year after poisoning her husband, and then wealthy Roger Ackroyd is found stabbed in his locked study. Everyone has a secret, and the retired Poirot — supposedly growing vegetable marrows next door — is drawn into a case narrated by the local doctor, James Sheppard.',
    synopsis_ar:
      'في قرية «كينغز آبت»، تموت السيدة فيرّارز بعد عام من تسميمها زوجها، ثم يُعثر على الثري روجر أكرويد مطعونًا في مكتبه المغلق. لكل شخص سرّه، وينجذب بوارو المتقاعد — الذي كان يزرع الكوسا المجاور — إلى قضية يرويها الطبيب المحلي جيمس شيبورد.',
    trivia_en:
      'The novel’s final twist is one of the most famous in detective fiction and changed what readers believed a mystery narrator could do. In 2013 the Crime Writers’ Association voted it the best crime novel ever written.',
    trivia_ar:
      'المفاجأة الأخيرة في الرواية من أشهر مفاجآت الأدب البوليسي، وقد غيّرت ما يعتقده القراء عن راوي القصة البوليسية. وفي عام 2013 اختارتها رابطة كتّاب الجريمة البريطانية أفضل رواية جريمة كُتبت على الإطلاق.'
  },
  {
    slug: 'blue-train',
    sort_order: 7,
    title_en: 'The Mystery of the Blue Train',
    title_ar: 'لغز القطار الأزرق',
    year: 1928,
    series_en: 'Hercule Poirot · 6',
    series_ar: 'هيركول بوارو · 6',
    genre_en: 'Detective fiction',
    genre_ar: 'رواية بوليسية',
    pages: 296,
    publisher: 'William Collins & Sons',
    price: 22,
    stock: 8,
    rating: 4.1,
    cover_style: 'train-cobalt',
    synopsis_en:
      'Ruth Kettering, daughter of an American millionaire, boards the luxury Blue Train for the Riviera carrying a fortune in rubies. Before the train reaches Nice she is strangled in her compartment and the jewels are gone. Poirot, also aboard, meets a young heiress travelling with a book and a dream.',
    synopsis_ar:
      'تستقل روث كترينغ، ابنة مليونير أمريكي، القطار الأزرق الفاخر إلى الريفييرا وهي تحمل ثروة من الياقوت. وقبل أن يصل القطار إلى نيس تُخنق في مقصورتها وتختفي المجوهرات. وعلى متنه أيضًا بوارو، الذي يتعرف على وريثة شابة تسافر بكتاب وحلم.',
    trivia_en:
      'Christie adapted the plot from an earlier short story, “The Plymouth Express”, and wrote the novel during a difficult period after her mother’s death and her divorce. It was later filmed as a Miss Marple mystery in 2005, with Poirot replaced by Marple.',
    trivia_ar:
      'اقتبست كريستي الحبكة من قصتها القصيرة السابقة «قطار بليموث إكسبريس»، وكتبت الرواية في فترة صعبة بعد وفاة والدتها وانفصالها. لاحقًا حُوّلت إلى فيلم تلفزيوني عام 2005 ضمن سلسلة الآنسة ماربل، مع استبدال بوارو بماربل.'
  },
  {
    slug: 'vicarage',
    sort_order: 8,
    title_en: 'The Murder at the Vicarage',
    title_ar: 'جريمة في بيت القسيس',
    year: 1930,
    series_en: 'Miss Marple · 1',
    series_ar: 'الآنسة ماربل · 1',
    genre_en: 'Detective fiction',
    genre_ar: 'رواية بوليسية',
    pages: 304,
    publisher: 'William Collins & Sons',
    price: 22,
    stock: 13,
    rating: 4.6,
    cover_style: 'village-sage',
    synopsis_en:
      'Nobody in St Mary Mead likes Colonel Protheroe, so when he is found shot dead in the vicar’s study, half the village has a motive. The vicar, Leonard Clement, records the investigation — and an elderly neighbour with a sharp memory for human weakness quietly solves it.',
    synopsis_ar:
      'لا أحد في قرية «سانت ميري ميد» يحب الكولونيل بروثيرو، لذا حين يُعثر عليه مقتولًا بالرصاص في مكتب القسيس، يصبح لنصف القرية دافع. يسجّل القس ليونارد كليمنت التحقيق، بينما تحلّه بهدوء جارة مسنّة تملك ذاكرة حادة لضعف البشر.',
    trivia_en:
      'This was the first full-length Miss Marple novel, following her debut in short stories, and it established St Mary Mead as the most murderous English village in fiction. Christie dedicated the book to her daughter Rosalind.',
    trivia_ar:
      'هذه أول رواية كاملة للآنسة ماربل بعد ظهورها الأول في القصص القصيرة، وقد رسّخت «سانت ميري ميد» كأكثر قرية إنجليزية إثارة للقتل في الأدب. أهدت كريستي الكتاب إلى ابنتها روزاليند.'
  },
  {
    slug: 'peril-at-end-house',
    sort_order: 9,
    title_en: 'Peril at End House',
    title_ar: 'خطر في منزل إند هاوس',
    year: 1932,
    series_en: 'Hercule Poirot · 8',
    series_ar: 'هيركول بوارو · 8',
    genre_en: 'Detective fiction',
    genre_ar: 'رواية بوليسية',
    pages: 270,
    publisher: 'Collins Crime Club',
    price: 22,
    stock: 9,
    rating: 4.3,
    cover_style: 'cliff-coral',
    synopsis_en:
      'On a Cornish holiday, Poirot meets the charming, hard-up Nick Buckley just after three narrow escapes from death. She laughs off her perilous luck, but Poirot suspects someone is trying to kill her before she inherits End House — and sets an elaborate trap of his own.',
    synopsis_ar:
      'في عطلة بكورنوول يلتقي بوارو بالآنسة نيك باكلي اللطيفة محدودة الدخل، بعد ثلاث نجاة متتالية من الموت بأعجوبة. تضحك نيك من حظها، لكن بوارو يشك في أن أحدًا يحاول قتلها قبل أن ترث «إند هاوس»، فينصب فخًا متقنًا من بنات أفكاره.',
    trivia_en:
      'Captain Hastings returns as first-person narrator in one of Christie’s sunniest and most deceptive Poirot puzzles. The seaside setting was drawn from a holiday the family took in Cornwall.',
    trivia_ar:
      'يعود الكابتن هاستينغز راويًا بضمير المتكلم في واحدة من أكثر ألغاز بوارو إشراقًا وخداعًا. استوحت كريستي موقع المنزل الساحلي من عطلة قضتها العائلة في كورنوول.'
  },
  {
    slug: 'orient-express',
    sort_order: 10,
    title_en: 'Murder on the Orient Express',
    title_ar: 'جريمة في قطار الشرق السريع',
    year: 1934,
    series_en: 'Hercule Poirot · 10',
    series_ar: 'هيركول بوارو · 10',
    genre_en: 'Detective fiction',
    genre_ar: 'رواية بوليسية',
    pages: 256,
    publisher: 'Collins Crime Club',
    price: 24,
    stock: 18,
    rating: 4.9,
    cover_style: 'train-midnight',
    synopsis_en:
      'Poirot boards the Orient Express in Istanbul for a few days’ rest. A snowdrift stops the train in the middle of the night, and by morning an American passenger, Mr Ratchett, is found stabbed twelve times in a locked compartment. Twelve passengers, one corpse, no footprints in the snow — and Poirot must solve it before the train moves again.',
    synopsis_ar:
      'يستقل بوارو قطار الشرق السريع من إسطنبول آملاً بأيام من الراحة. في منتصف الليل توقف عاصفة ثلجية القطار، وفي الصباح يُعثر على المسافر الأمريكي السيد راتشيت مطعونًا اثنتي عشرة طعنة داخل مقصورة مغلقة. اثنا عشر مسافرًا وجثة واحدة ولا أثر أقدام في الثلج، وعلى بوارو أن يحل اللغز قبل أن يتحرك القطار من جديد.',
    trivia_en:
      'The novel was inspired in part by the 1929 journey on which Christie’s Orient Express was delayed for days by snow near Çerkezköy in Turkey. Published on 1 January 1934, it appeared in the United States as Murder in the Calais Coach.',
    trivia_ar:
      'استُلهمت الرواية جزئيًا من رحلة كريستي على قطار الشرق السريع عام 1929، حين تأخر القطار أيامًا بسبب الثلوج قرب تشيركيزكوي في تركيا. صدرت في 1 يناير 1934، وعُرفت في الولايات المتحدة بعنوان «جريمة في عربة كاليه».'
  },
  {
    slug: 'abc-murders',
    sort_order: 11,
    title_en: 'The A.B.C. Murders',
    title_ar: 'جرائم الأبجدية',
    year: 1936,
    series_en: 'Hercule Poirot · 12',
    series_ar: 'هيركول بوارو · 12',
    genre_en: 'Detective fiction',
    genre_ar: 'رواية بوليسية',
    pages: 256,
    publisher: 'Collins Crime Club',
    price: 23,
    stock: 12,
    rating: 4.7,
    cover_style: 'typewriter-mustard',
    synopsis_en:
      'Poirot receives a letter from a man calling himself A.B.C., warning of a murder in Andover. He is too late — and so the pattern begins: a victim, a town and an A.B.C. railway guide left at every scene. With Hastings and Chief Inspector Japp, Poirot races through the alphabet before the killer reaches Z.',
    synopsis_ar:
      'يتلقى بوارو رسالة من رجل يسمي نفسه «A.B.C.» ينذر فيها بجريمة في بلدة أندوفر. يصل متأخرًا، وهكذا تبدأ السلسلة: ضحية وبلدة ودليل قطارات «A.B.C.» يُترك في كل مسرح. ومع هاستينغز والمفتش جاب يتسابق بوارو عبر الحروف الأبجدية قبل أن يصل القاتل إلى حرف Z.',
    trivia_en:
      'Written at the height of the 1930s “golden age” of detective fiction, the book used real A.B.C. railway timetables to make its clues convincing. It is often called one of the earliest modern serial-killer novels.',
    trivia_ar:
      'كُتبت الرواية في ذروة «العصر الذهبي» للرواية البوليسية في الثلاثينيات، واستعملت جداول قطارات «A.B.C.» الحقيقية لتبدو تفاصيلها مقنعة. وتُوصف غالبًا بأنها من أوائل روايات القاتل المتسلسل في العصر الحديث.'
  },
  {
    slug: 'death-on-the-nile',
    sort_order: 12,
    title_en: 'Death on the Nile',
    title_ar: 'جريمة على النيل',
    year: 1937,
    series_en: 'Hercule Poirot · 14',
    series_ar: 'هيركول بوارو · 14',
    genre_en: 'Detective fiction',
    genre_ar: 'رواية بوليسية',
    pages: 288,
    publisher: 'Collins Crime Club',
    price: 24,
    stock: 15,
    rating: 4.8,
    cover_style: 'nile-turquoise',
    synopsis_en:
      'On a Nile cruise aboard the steamer S.S. Karnak, Poirot watches a honeymoon turn poisonous. The lovely, rich Linnet Ridgeway has taken her best friend’s fiancé — and when Linnet is found shot through the head in her cabin, every passenger has a reason to be glad.',
    synopsis_ar:
      'على متن الباخرة «إس. إس. كارناك» في رحلة على النيل، يراقب بوارو شهر عسل يتحول إلى سمّ. لقد انتزعت لينيت ريدجواي الجميلة الثرية خطيب أفضل صديقاتها، وحين تُعثر لينيت مقتولة برصاصة في رأسها داخل مقصورتها، يصبح لكل راكب سبب للارتياح.',
    trivia_en:
      'Christie drew on her own travels in Egypt and on the archaeology of the region she knew through Max Mallowan. The 1978 film adaptation won the Academy Award for Best Costume Design.',
    trivia_ar:
      'استلهمت كريستي الرواية من رحلاتها في مصر ومن علم الآثار الذي عرفته عبر ماكس مالوان. وحصل فيلمها المقتبس عام 1978 على جائزة الأوسكار لأفضل تصميم أزياء.'
  },
  {
    slug: 'and-then-there-were-none',
    sort_order: 13,
    title_en: 'And Then There Were None',
    title_ar: 'ثم لم يبقَ أحد',
    year: 1939,
    series_en: 'Standalone',
    series_ar: 'رواية مستقلة',
    genre_en: 'Detective fiction',
    genre_ar: 'رواية بوليسية',
    pages: 272,
    publisher: 'Collins Crime Club',
    price: 23,
    stock: 17,
    rating: 4.9,
    cover_style: 'island-storm',
    synopsis_en:
      'Eight strangers are invited to an island off the Devon coast by a mysterious host who never arrives. Ten little soldier figurines stand on the dining-room table, and one by one they disappear as the guests die in the order of an old nursery rhyme. There is no detective to save them.',
    synopsis_ar:
      'يدعو مضيف غامض لا يظهر أبدًا ثمانية غرباء إلى جزيرة قبالة ساحل ديفون. تقف على طاولة الطعام عشر تماثيل صغيرة لجنود، وتختفي واحدًا تلو الآخر بينما يموت الضيوف بالترتيب الذي تنبأت به أنشودة أطفال قديمة. ولا يوجد محقق لينقذهم.',
    trivia_en:
      'It is the best-selling mystery novel ever written, with more than 100 million copies sold. The British first edition appeared under a racial title that has since been withdrawn; the American edition was titled Ten Little Indians, and the book is now universally known as And Then There Were None.',
    trivia_ar:
      'تُعد أكثر الروايات البوليسية مبيعًا في التاريخ، إذ تجاوزت مبيعاتها مئة مليون نسخة. صدرت الطبعة البريطانية الأولى بعنوان عنصري لم يعد يُستعمل، وصدرت الطبعة الأمريكية بعنوان «عشرة هنود صغار»، قبل أن يستقر العنوان الحالي في كل أنحاء العالم.'
  },
  {
    slug: 'five-little-pigs',
    sort_order: 14,
    title_en: 'Five Little Pigs',
    title_ar: 'خمسة خنازير صغيرة',
    year: 1942,
    series_en: 'Hercule Poirot · 22',
    series_ar: 'هيركول بوارو · 22',
    genre_en: 'Detective fiction',
    genre_ar: 'رواية بوليسية',
    pages: 256,
    publisher: 'Collins Crime Club',
    price: 23,
    stock: 10,
    rating: 4.7,
    cover_style: 'garden-olive',
    synopsis_en:
      'Sixteen years ago Caroline Crale was hanged for poisoning her philandering husband, the painter Amyas Crale. Their daughter Carla was a child then; now she receives a letter from her mother declaring her innocence and asks Poirot to find out which of five people around Amyas really killed him.',
    synopsis_ar:
      'قبل ستة عشر عامًا شُنق كارولين كريل بعد إدانتها بتسميم زوجها الخائن، الرسام أمياس كريل. كانت ابنتهما كارلا طفلة حينها، أما الآن فقد تلقت رسالة من والدتها تؤكد براءتها، وتطلب من بوارو أن يعرف أيّ من الأشخاص الخمسة المحيطين بأمياس قتله حقًا.',
    trivia_en:
      'Published in the United States as Murder in Retrospect, the novel is told through five overlapping statements from the five prime suspects. Many critics rank it among Christie’s finest studies of character and memory.',
    trivia_ar:
      'صدرت في الولايات المتحدة بعنوان «جريمة على سبيل الاسترجاع»، وتُروى الرواية عبر خمس روايات متداخلة للمشتبه بهم الخمسة الرئيسيين. ويصنّفها كثير من النقاد بين أجمل ما كتبته كريستي في دراسة الشخصية والذاكرة.'
  },
  {
    slug: 'murder-is-announced',
    sort_order: 15,
    title_en: 'A Murder Is Announced',
    title_ar: 'يُعلن عن جريمة',
    year: 1950,
    series_en: 'Miss Marple · 5',
    series_ar: 'الآنسة ماربل · 5',
    genre_en: 'Detective fiction',
    genre_ar: 'رواية بوليسية',
    pages: 256,
    publisher: 'Collins Crime Club',
    price: 23,
    stock: 11,
    rating: 4.6,
    cover_style: 'notice-plum',
    synopsis_en:
      '“A murder is announced and will take place on Friday, October 29th, at Little Paddocks at 6.30 p.m.” The advertisement in the Chipping Cleghorn Gazette sounds like a party game, so neighbours gather at Letitia Blacklock’s home out of curiosity. Then the lights go out, shots ring out, and Miss Marple comes to stay in the village.',
    synopsis_ar:
      '«يُعلن عن جريمة ستقع يوم الجمعة 29 أكتوبر في منزل ليتل بادوكس في السادسة والنصف مساءً». يبدو الإعلان في صحيفة «تشيبينغ كليغورن غازيت» أشبه بلعبة حفلة، فيتجمع الجيران في بيت ليتيشيا بلاك لوك بدافع الفضول. ثم تنطفئ الأنوار، وتنطلق الرصاصات، وتأتي الآنسة ماربل للإقامة في القرية.',
    trivia_en:
      'Christie’s fiftieth detective novel opens with one of the most celebrated first paragraphs in crime fiction. The idea of a murder advertised in a local newspaper grew from a conversation with a friend, and the novel was an instant bestseller on both sides of the Atlantic.',
    trivia_ar:
      'الرواية البوليسية الخمسون لكريستي تفتتح بواحدة من أشهر الفقرات الأولى في أدب الجريمة. فكرة جريمة يُعلن عنها في صحيفة محلية نمت من حديث مع صديقة، وتحوّل الكتاب إلى أفضل المبيعات فور صدوره على ضفتي الأطلسي.'
  }
];

export const SETTINGS_SEED: Record<string, string> = {
  shop_name: 'Christie Archive Bookshop',
  currency: 'USD',
  free_shipping_threshold: '75',
  shipping_flat: '6'
};
