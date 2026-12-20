import { BOOK_SEED as ORIGINAL, type BookSeed } from './seed';

// Catalogue taken from the owner's list (aqasa.zip). Five earlier placeholders are
// replaced by four newly written titles so the shelf contains exactly the 14 uploaded novels.
const EXCLUDED = new Set([
  'secret-adversary',
  'murder-on-the-links',
  'man-in-the-brown-suit',
  'secret-of-chimneys',
  'blue-train'
]);

const NEW_BOOKS: BookSeed[] = [
  {
    slug: 'evil-under-the-sun',
    sort_order: 9,
    title_en: 'Evil Under the Sun',
    title_ar: 'الشر تحت الشمس',
    year: 1941,
    series_en: 'Hercule Poirot',
    series_ar: 'هيركول بوارو',
    genre_en: 'Detective fiction',
    genre_ar: 'رواية بوليسية',
    pages: 256,
    publisher: 'Collins Crime Club',
    price: 24,
    stock: 12,
    rating: 4.7,
    cover_style: 'cove-turquoise',
    synopsis_en:
      'Hercule Poirot is taking a holiday at the Jolly Roger Hotel on Smuggler’s Island when the peace of the sunbathers is broken by the murder of Arlena Marshall — a beautiful actress with a talent for making enemies. Found strangled on a lonely beach, she leaves behind a jealous husband, a stepdaughter, a devoted admirer and a hotel full of alibis.',
    synopsis_ar:
      'يقضي هيركول بوارو عطلته في فندق «جولي روجر» بجزيرة «سماغلرز»، حين يقطع سلام المصطافين مقتل أرلينا مارشال، الممثلة الجميلة التي تجيد صناعة الأعداء. تُعثر مخنوقة على شاطئ منعزل، وتترك خلفها زوجًا غيورًا وربيبة وواحدًا من المعجبين المخلصين وفندقًا مليئًا بالأكاذيب.',
    trivia_en:
      'Christie set the novel on the fictional Smuggler’s Island, and it became one of her sunniest-looking murders. It was filmed in 1982 with Peter Ustinov as Poirot, and again for television in 2001 with David Suchet.',
    trivia_ar:
      'وضعت كريستي أحداث الرواية في جزيرة «سماغلرز» الخيالية، فجاءت واحدة من أكثر جرائمها إشراقًا. حُوّلت إلى فيلم عام 1982 بطولة بيتر أوستينوف في دور بوارو، ثم إلى فيلم تلفزيوني عام 2001 مع ديفيد سوشيه.'
  },
  {
    slug: 'crooked-house',
    sort_order: 11,
    title_en: 'Crooked House',
    title_ar: 'البيت الأعوج',
    year: 1949,
    series_en: 'Standalone',
    series_ar: 'رواية مستقلة',
    genre_en: 'Detective fiction',
    genre_ar: 'رواية بوليسية',
    pages: 256,
    publisher: 'Collins Crime Club',
    price: 23,
    stock: 10,
    rating: 4.7,
    cover_style: 'crooked-umber',
    synopsis_en:
      'Aristide Leonides, wealthy patriarch and self-made millionaire, is poisoned in his own eccentric household. His granddaughter Sophia and her fiancé Charles Hayward — son of a Scotland Yard detective — begin to study the family around them: a young second wife, a resentful daughter, two sons and a tutor. Everyone in the crooked house has a reason to lie.',
    synopsis_ar:
      'يُقتل أريستيد ليونايدز، ربّ الأسرة الثري والمليونير العصامي، بالسم داخل منزله الغريب الأطوار. تبدأ حفيدته صوفيا وخطيبها تشارلز هايوارد، نجل أحد محققي سكوتلاند يارد، في دراسة أفراد الأسرة من حولهما: زوجة شابة، وابنة حانقة، وولدان، ومعلّم. لكل فرد في البيت الأعوج سبب للكذب.',
    trivia_en:
      'Christie counted Crooked House among her own favourite novels, and wrote it after years of collecting ideas. The title comes from the nursery rhyme about the crooked man and his crooked house; a film adaptation followed in 2017.',
    trivia_ar:
      'كانت «البيت الأعوج» من روايات كريستي المفضلة إليها، وكتبتها بعد سنوات من تجميع الأفكار. العنوان مأخوذ من أنشودة الطفل الأعوج وبيته الأعوج، وقد اقتبست للسينما عام 2017.'
  },
  {
    slug: 'paddington-450',
    sort_order: 13,
    title_en: '4.50 from Paddington',
    title_ar: 'قطار 4.50 من بادينغتون',
    year: 1957,
    series_en: 'Miss Marple',
    series_ar: 'الآنسة ماربل',
    genre_en: 'Detective fiction',
    genre_ar: 'رواية بوليسية',
    pages: 256,
    publisher: 'Collins Crime Club',
    price: 23,
    stock: 13,
    rating: 4.6,
    cover_style: 'paddington-crimson',
    synopsis_en:
      'Mrs Elspeth McGillicuddy is travelling to visit her old friend Miss Marple when the train running alongside hers slows down — and she sees a man strangling a woman in a passing carriage. Nobody believes her, and no body is found. Miss Marple sends her brilliant young housekeeper Lucy Eyelesbarrow to Rutherford Hall, where the railway line runs through the grounds, to look for the corpse.',
    synopsis_ar:
      'تستقل السيدة إلسبيث ماكغليكادي القطار لزيارة صديقتها القديمة الآنسة ماربل، حين يبطئ قطار مجاور فتلمح رجلًا يخنق امرأة في عربة تمر أمامها. لا أحد يصدقها، ولا تُوجد أي جثة. فترسل الآنسة ماربل مدبرة منزلها الشابة الذكية لوسي آيلزبارو إلى قصر «رذرفورد هول»، الذي تعبر السكك أرضه، للبحث عن الجثة.',
    trivia_en:
      'The novel appeared in the United States as What Mrs McGillicuddy Saw! and introduced Lucy Eyelesbarrow, one of Christie’s most capable young women. It was filmed in 1961 as Murder, She Said, with Margaret Rutherford as Miss Marple.',
    trivia_ar:
      'صدرت الرواية في الولايات المتحدة بعنوان «ما رأته السيدة ماكغليكادي!»، وقدّمت شخصية لوسي آيلزبارو، إحدى أكثر الشابات كفاءة في أعمال كريستي. اقتبست للسينما عام 1961 بعنوان «ميردر، شي سيد» بطولة مارغريت رذرفورد في دور الآنسة ماربل.'
  },
  {
    slug: 'endless-night',
    sort_order: 14,
    title_en: 'Endless Night',
    title_ar: 'ليلٌ بلا نهاية',
    year: 1967,
    series_en: 'Standalone',
    series_ar: 'رواية مستقلة',
    genre_en: 'Psychological mystery',
    genre_ar: 'غموض نفسي',
    pages: 224,
    publisher: 'Collins Crime Club',
    price: 23,
    stock: 9,
    rating: 4.5,
    cover_style: 'gipsy-amber',
    synopsis_en:
      'Michael Rogers, a young chauffeur with big dreams, falls in love with Ellie, a wealthy American heiress, and with a plot of land called Gipsy’s Acre. They build their dream house there — but an old gypsy’s curse, a spate of accidents and a web of people who want what they have turn the dream into a trap. Michael narrates one of Christie’s darkest and most surprising late novels.',
    synopsis_ar:
      'يقع مايكل روجرز، سائق شاب واسع الأحلام، في حب إيلي، وريثة أمريكية ثرية، وفي قطعة أرض تُدعى «غيبسيز آيكر». يبنيان عليها منزل أحلامهما، لكن لعنة عجوز غجرية وسلسلة حوادث وشبكة من الطامعين تحوّل الحلم إلى فخ. يروي مايكل واحدة من أحلك روايات كريستي المتأخرة وأكثرها مفاجأة.',
    trivia_en:
      'The title is taken from William Blake’s poem Auguries of Innocence: “Some are born to sweet delight, some are born to endless night.” It was adapted into a film in 1972 with Hayley Mills, and remains one of Christie’s darkest late novels.',
    trivia_ar:
      'العنوان مأخوذ من قصيدة ويليام بليك «نبوءات البراءة»: «بعضهم يولد للنعيم الحلو، وبعضهم يولد لليل لا ينتهي». حُوّلت إلى فيلم عام 1972 بطولة هايلي ميلز، وتبقى من أحلك روايات كريستي المتأخرة.'
  }
];

const SERIES_AR: Record<string, string> = {
  'Hercule Poirot': 'هيركول بوارو',
  'Miss Marple': 'الآنسة ماربل',
  Standalone: 'رواية مستقلة',
  'Standalone adventure': 'رواية مستقلة',
  'Tommy & Tuppence': 'تومي وتوبنس',
  'Superintendent Battle': 'المشرف باتل'
};

export const BOOK_SEED: BookSeed[] = [...ORIGINAL.filter(b => !EXCLUDED.has(b.slug)), ...NEW_BOOKS]
  .sort((a, b) => a.year - b.year || a.slug.localeCompare(b.slug))
  .map((b, i) => {
    const en = b.series_en.split('·')[0].trim();
    const ar = SERIES_AR[en] ?? b.series_ar.split('·')[0].trim();
    return { ...b, sort_order: i + 1, series_en: en, series_ar: ar };
  });
