export type NewsArticleBlock =
  | { type: "heading"; text: string }
  | { type: "subheading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[]; columns?: 2 | 3 }
  | { type: "image"; src: string; alt: string }
  | {
      type: "video";
      src: string;
      title: string;
      poster?: string;
      caption?: string;
      aspect?: "portrait" | "landscape";
    }
  | { type: "cta"; title: string; text: string };

export type NewsArticle = {
  hero: {
    eyebrow: string;
    title: string;
  };
  blocks: NewsArticleBlock[];
};

export type NewsItem = {
  slug?: string;
  title: string;
  date: string;
  image: string;
  excerpt: string;
  category: string;
  article?: NewsArticle;
};

export const newsItems: NewsItem[] = [
  {
    title: "Kisumu Breakfast with the Principal at Acacia Premier Hotel",
    date: "28 December 2026",
    image: "/images/gallery-campus-view.jpg",
    excerpt:
      "Merishaw School's Principal hosts a breakfast for Kisumu families at Acacia Premier Hotel on Monday 28 December from 8.00am - a chance to interact, inquire and reserve places ahead of the 2027 intake.",
    category: "Admissions",
    slug: "kisumu-breakfast-principal-2026",
    article: {
      hero: {
        eyebrow: "Admissions | Kisumu",
        title: "Kisumu Breakfast with the Principal at Acacia Premier Hotel.",
      },
      blocks: [
        {
          type: "paragraph",
          text: "The Principal of Merishaw School hosts a breakfast for Kisumu families at Acacia Premier Hotel on the morning of Monday 28 December 2026, from 8.00am. The invitation, shared on the school's Facebook page, asks guests to come interact, inquire and reserve places for their sons.",
        },
        {
          type: "paragraph",
          text: "The breakfast is part of Merishaw's outreach beyond Nairobi and Kajiado - meeting families where they are and answering questions about boarding life, learning and the 2027 intake. Merishaw's 2027 admissions are ongoing; families can call 0721 303 303 or 0731 303 350 for details.",
        },
        {
          type: "cta",
          title: "Admissions are open & ongoing",
          text: "2027 admissions are ongoing for Grade 9-11 and Form 4. Call 0721 303 303 or 0731 303 350.",
        },
      ],
    },
  },
  {
    title: "Self-Reliance in Practice: How Merishaw Handles Laundry and Personal Care",
    date: "15 December 2026",
    image: "/images/news/laundry-self-reliance-2026.jpg",
    excerpt:
      "In a video explainer, Merishaw School shares how laundry and personal care build self-reliance in its boys - from cleaning their own sports kit to the laundry room that cleans, irons and folds before returning items.",
    category: "School Life",
    slug: "laundry-personal-care-self-reliance-2026",
    article: {
      hero: {
        eyebrow: "School Life | Character",
        title: "Self-Reliance in Practice: How Merishaw Handles Laundry and Personal Care.",
      },
      blocks: [
        {
          type: "paragraph",
          text: "In a video shared on its Facebook page on 15 December 2026, Merishaw School explained how laundry and personal care work at the school. Boys are allowed to do their own laundry if they want, and they are responsible for cleaning their own sports kit and personal effects, while the laundry room cleans, irons and folds items before delivering them back.",
        },
        {
          type: "paragraph",
          text: "The school describes the approach as an appropriate balance: students learn a practical, everyday skill and how to be self-reliant, while still receiving support where they need it. Keeping clothes clean and ready also removes the motivation behind theft, and helps the boys stay clean and well groomed at all times.",
        },
        {
          type: "paragraph",
          text: "By 17 December the video had drawn about 27,400 views and 403 reactions. Merishaw's 2027 admissions are ongoing; families can call 0721 303 303 for details.",
        },
        {
          type: "image",
          src: "/images/news/laundry-self-reliance-2026.jpg",
          alt: "Cover image of Merishaw School's video on how laundry and personal care are handled",
        },
        {
          type: "cta",
          title: "Admissions are open & ongoing",
          text: "2027 admissions are ongoing for Grade 9-11 and Form 4. Call 0721 303 303 or 0731 303 350.",
        },
      ],
    },
  },
  {
    title: "The Merishaw Experience: Open Week, 14–19 December",
    date: "11 December 2026",
    image: "/images/news/merishaw-open-week-2026-12-11.jpg",
    excerpt:
      "Merishaw School opens its doors for The Merishaw Experience – Open Week, 14–19 December. Come see, interact and reserve your child's space; 2027 admissions are ongoing for Grade 9-11 and Form 4.",
    category: "Admissions",
    slug: "merishaw-experience-open-week-december-2026",
    article: {
      hero: {
        eyebrow: "Admissions 2027 | Open Week",
        title: "The Merishaw Experience: Open Week, 14–19 December.",
      },
      blocks: [
        {
          type: "paragraph",
          text: "Families planning for 2027 are invited to The Merishaw Experience – Open Week at Merishaw School, running from 14th to 19th December 2026. The week is a chance to explore, interact and experience what makes Merishaw the right place for a boy to learn, grow and thrive.",
        },
        {
          type: "paragraph",
          text: "Visitors can come see the school, interact with the Merishaw team and reserve their child's space. 2027 admissions are ongoing for Grade 9-11 and Form 4.",
        },
        {
          type: "paragraph",
          text: "To plan a visit or ask about available places, call 0721 303 303 or 0731 303 350.",
        },
        {
          type: "image",
          src: "/images/news/merishaw-open-week-2026-12-11.jpg",
          alt: "Aerial view of the Merishaw School learning block and campus grounds",
        },
        {
          type: "cta",
          title: "Admissions are open & ongoing",
          text: "2027 admissions are ongoing for Grade 9-11 and Form 4. Call 0721 303 303 or 0731 303 350.",
        },
      ],
    },
  },
  {
    title: "Merishaw Morans Return from Two-Week Europe Educational Tour",
    date: "7 December 2026",
    image: "/images/news/facebook-morans-return-2026-12-07.jpg",
    excerpt:
      "After a two-week educational tour across the Netherlands, Austria, Germany and France, our International Diplomats are back home, accompanied by Principal Mr. Caryl Aringo.",
    category: "Global Exposure",
    slug: "morans-return-europe-tour-2026",
    article: {
      hero: {
        eyebrow: "Global Exposure | Europe Tour",
        title: "Home from Europe: the International Diplomats return.",
      },
      blocks: [
        {
          type: "paragraph",
          text: "Our Morans are back in the country. After an incredible two-week educational tour across the Netherlands, Austria, Germany and France, the International Diplomats returned home to Merishaw School.",
        },
        {
          type: "paragraph",
          text: "The boys travelled accompanied by Mr. Caryl Aringo, Merishaw School Principal and Lead Principal of the Model United Nations Club. They return with invaluable experiences in global leadership, diplomacy and international affairs, drawn from visits to international institutions and from exploring European culture.",
        },
        {
          type: "paragraph",
          text: "From international institutions to experiencing snowfall, the tour was truly learning beyond borders. At Merishaw, we don't just prepare boys for the world; we give them the opportunity to experience it.",
        },
        {
          type: "cta",
          title: "Admissions are open & ongoing",
          text: "2027 admissions are ongoing for Grade 7, 8, 9, 10, 11 and Form Four. Call or WhatsApp 0721 303 303.",
        },
      ],
    },
  },
  {
    title: "Apex Academy at KICC: Motorsport on the National Stage",
    date: "30 November 2026",
    image: "/images/news/facebook-apex-academy-kicc-2026-11-30.jpg",
    excerpt:
      "Our Apex Academy was out in full force at KICC, Nairobi, showcasing the thrill of motorsport and flying the Merishaw flag high.",
    category: "Aviation",
    slug: "apex-academy-kicc-motorsport-2026",
    article: {
      hero: {
        eyebrow: "Apex Academy | KICC, Nairobi",
        title: "Motorsport, skill and the Merishaw flag at KICC.",
      },
      blocks: [
        {
          type: "paragraph",
          text: "Our Apex Academy was out in full force at KICC, Nairobi, showcasing the thrill of motorsport and flying the Merishaw flag high.",
        },
        {
          type: "paragraph",
          text: "At Merishaw School, learning extends beyond the classroom. Through practical exposure our Morans build skill, confidence and composure in real settings.",
        },
        {
          type: "cta",
          title: "Admissions are open & ongoing",
          text: "2027 admissions are ongoing for Grade 7, 8, 9, 10, 11 and Form Four. Call or WhatsApp 0721 303 303.",
        },
      ],
    },
  },
  {
    title: "Merishaw School at the Affecto Half Marathon: Watoto Wasome",
    date: "29 November 2026",
    image: "/images/news/facebook-affecto-half-marathon-2026-11-29.jpg",
    excerpt:
      "We were delighted to be part of the Affecto Half Marathon, proudly flagging off the race live from KALRO Grounds, Muguga Forest, Kiambu.",
    category: "Community",
    slug: "merishaw-affecto-half-marathon-2026",
    article: {
      hero: {
        eyebrow: "Affecto Half Marathon | Kiambu",
        title: "Flagging off the race for a noble cause.",
      },
      blocks: [
        {
          type: "paragraph",
          text: "Merishaw School was delighted to be part of the Affecto Half Marathon, proudly flagging off the race live from KALRO Grounds, Muguga Forest, Kiambu.",
        },
        {
          type: "paragraph",
          text: "At Merishaw School, we believe in nurturing well-rounded Morans through education, discipline, leadership and community engagement. We proudly supported this noble cause while flying the Merishaw flag high.",
        },
        {
          type: "cta",
          title: "Admissions are open & ongoing",
          text: "Secure a place for your son at Merishaw School. Call or WhatsApp 0721 303 303.",
        },
      ],
    },
  },
  {
    title: "Mokaya Junior Visits the Home of the Boy Child",
    date: "29 November 2026",
    image: "/images/news/facebook-mokaya-junior-visit-2026-11-29.jpg",
    excerpt:
      "Mokaya Junior paid a visit to Merishaw School, the Home of the Boy Child, experiencing our learning environment.",
    category: "Campus Visit",
    slug: "mokaya-junior-visits-merishaw-2026",
    article: {
      hero: {
        eyebrow: "Campus Visit | Merishaw School",
        title: "Mokaya Junior visits the Home of the Boy Child.",
      },
      blocks: [
        {
          type: "paragraph",
          text: "Mokaya Junior paid a visit to the Home of the Boy Child. At Merishaw School, we provide a world-class learning environment that equips our Morans with global exposure, strong character, leadership skills and the values needed to become men of valour.",
        },
        {
          type: "list",
          items: [
            "2027 admissions are ongoing.",
            "We are admitting students in Grade 7, 8, 9, 10, 11 and Form Four.",
            "Bring your son. Experience Merishaw. Raise a Moran of Valour.",
          ],
        },
        {
          type: "cta",
          title: "Admissions are open & ongoing",
          text: "Book a school tour and secure your son's place. Call or WhatsApp 0721 303 303.",
        },
      ],
    },
  },
  {
    title: "Mandarin Club: Learning a Global Language at Merishaw",
    date: "28 November 2026",
    image: "/images/news/facebook-mandarin-club-2026-11-28.jpg",
    excerpt:
      "Experience the vibrant world of Mandarin at Merishaw School, where our Mandarin Club opens doors to global opportunity.",
    category: "Clubs",
    slug: "mandarin-club-merishaw-2026",
    article: {
      hero: {
        eyebrow: "Clubs | Mandarin Club",
        title: "Ni hao from our Mandarin Club.",
      },
      blocks: [
        {
          type: "paragraph",
          text: "Experience the vibrant world of Mandarin at Merishaw School. Our Mandarin Club gives Morans the opportunity to learn a global language and discover a new culture.",
        },
        {
          type: "cta",
          title: "Admissions are open & ongoing",
          text: "2027 admissions are ongoing for Grade 7, 8, 9, 10, 11 and Form 4. Bring your son and experience the Merishaw difference. Call or WhatsApp 0721 303 303.",
        },
      ],
    },
  },
  {
    title: "Merishaw Morans on a Two-Week Educational Tour of Europe",
    date: "28 November 2026",
    image: "/images/news/facebook-morans-europe-tour-2026-11-28.jpg",
    excerpt:
      "Our Merishaw Morans, the International Diplomats, are exploring Europe on a two-week educational tour across the Netherlands, Austria, Germany and France.",
    category: "Global Exposure",
    slug: "morans-europe-educational-tour-2026",
    article: {
      hero: {
        eyebrow: "Global Exposure | Europe Tour",
        title: "Learning beyond borders: the International Diplomats in Europe.",
      },
      blocks: [
        {
          type: "paragraph",
          text: "Our Merishaw Morans, the International Diplomats, are exploring Europe on a two-week educational tour across the Netherlands, Austria, Germany and France.",
        },
        {
          type: "paragraph",
          text: "From the International Criminal Court (ICC), United Nations Office Vienna and the Kenyan Embassy to Vrije Universiteit Amsterdam and MUNISA, our boys are gaining firsthand exposure to global leadership, diplomacy and international affairs.",
        },
        {
          type: "paragraph",
          text: "Beyond the classroom, they have embraced European culture, historic landmarks and even experienced snowfall in temperatures dropping to -6C.",
        },
        {
          type: "cta",
          title: "Admissions are open & ongoing",
          text: "At Merishaw, we do not just prepare boys for the world; we give them the opportunity to experience it. Call or WhatsApp 0721 303 303.",
        },
      ],
    },
  },
  {
    title: "Andy Onsarigo Takes Office as School President",
    date: "28 September 2026",
    image: "/images/student-council-andy-onsarigo.jpg",
    excerpt:
      "Merishaw School welcomed Andy Onsarigo as School President in a swearing-in ceremony captured in the school's official video.",
    category: "Student Leadership",
    slug: "andy-onsarigo-school-president-sworn-in",
    article: {
      hero: {
        eyebrow: "Student Leadership | 28 September 2026",
        title: "Andy Onsarigo takes office as School President.",
      },
      blocks: [
        {
          type: "paragraph",
          text: "Merishaw School welcomed Andy Onsarigo as School President in a swearing-in ceremony captured in the school's official video.",
        },
        {
          type: "image",
          src: "/images/student-council-andy-onsarigo.jpg",
          alt: "Andy Onsarigo, Merishaw School President",
        },
        {
          type: "paragraph",
          text: "The occasion marks a student leadership transition at Merishaw and places service, responsibility, and example at the centre of the role.",
        },
        {
          type: "paragraph",
          text: "We congratulate Andy Onsarigo as he takes up the office of School President and wish him wisdom and strength in the responsibility ahead.",
        },
      ],
    },
  },
  {
    title: "Merishaw School Shines in STEM",
    date: "School news archive",
    image: "/images/news-stem.jpg",
    excerpt:
      "Merishaw continued to excel during the Kenya National Research Festivals organized by Young Scientists Kenya, with one project securing 2nd position in the Technology category.",
    category: "STEM",
  },
  {
    title: "Merishaw School Recognised Twice at the Great Places to School Awards 2026",
    date: "26 September 2026",
    image: "/images/news-great-places-awards.jpg",
    excerpt:
      "Merishaw School received two recognitions at the 6th Edition of the Great Places to School Awards 2026: Emerging Position 1 in Technology & Digital Skills (STEM) and Emerging Position 2 in Global Competence.",
    category: "Awards & Achievements",
    slug: "merishaw-great-places-to-school-awards-2026",
    article: {
      hero: {
        eyebrow: "Awards & Achievements | 26 September 2026",
        title: "Two recognitions, one vision.",
      },
      blocks: [
        {
          type: "paragraph",
          text: "Merishaw School has been honoured in two categories at the 6th Edition of the Great Places to School Awards 2026.",
        },
        {
          type: "list",
          items: [
            "Emerging Position 1: Technology & Digital Skills (STEM)",
            "Emerging Position 2: Global Competence",
          ],
        },
        {
          type: "image",
          src: "/images/news-great-places-awards.jpg",
          alt: "Merishaw School trophy from the 6th Great Places to School Awards 2026",
        },
        {
          type: "paragraph",
          text: "Behind both recognitions lies the same stated purpose: to prepare boys for a future increasingly shaped by technology, and for a world that demands confidence across cultures.",
        },
        {
          type: "paragraph",
          text: "Digital skills and global competence are treated not as separate subjects, but as two sides of a single ambition — equipping students to operate comfortably in a rapidly changing world.",
        },
        { type: "heading", text: "A milestone, and a midpoint" },
        {
          type: "paragraph",
          text: "Receiving recognition is a milestone, but the school frames it as a midpoint rather than a finish line: keep pushing for excellence, keep shaping the leaders of tomorrow, and keep widening the horizon for the boys in its care.",
        },
        {
          type: "paragraph",
          text: "Global competence is demonstrated through exposure to the wider world — international exchanges, language learning, robotics and design, sport, and the aviation programmes that have become a distinctive part of the Merishaw offering.",
        },
        {
          type: "paragraph",
          text: "Admissions at Merishaw School are open and ongoing.",
        },
        {
          type: "cta",
          title: "Admissions are open & ongoing",
          text: "📞 0721 303 303\n📱 Call or WhatsApp us for admissions, directions and enquiries.",
        },
      ],
    },
  },
  {
    title: "Merishaw Established as a Lacrosse Centre",
    date: "School news archive",
    image: "/images/news-lacrosse.jpg",
    excerpt:
      "Merishaw hosted a delegation from Liberty University in the USA, giving students valuable exposure to Lacrosse coaching, play, and international sporting exchange.",
    category: "Sports",
  },
  {
    title: "International Football Experience | Madrid, Spain",
    date: "School news archive",
    image: "/images/news-football-madrid.jpg",
    excerpt:
      "Our Morans had the privilege of experiencing an elite international football training session in Madrid, Spain—immersing themselves in a football culture renowned for producing some of the world's greatest players and teams. This was more than football: they trained, learned, competed, observed and grew in an international environment where excellence is a standard.",
    category: "Sports",
    slug: "international-football-experience-madrid",
    article: {
      hero: {
        eyebrow: "International Football Experience | Madrid, Spain",
        title: "The world is their classroom. The future is their destination. 🌍⚽",
      },
      blocks: [
        {
          type: "paragraph",
          text: "At Merishaw School, we believe that exceptional education goes beyond the classroom.",
        },
        {
          type: "paragraph",
          text: "It is about giving boys the opportunity to explore the world, encounter excellence and discover possibilities far beyond what they may have imagined.",
        },
        {
          type: "paragraph",
          text: "Our Morans had the privilege of experiencing an elite international football training session in Madrid, Spain—immersing themselves in a football culture renowned for producing some of the world's greatest players and teams.",
        },
        {
          type: "image",
          src: "/images/news-football-madrid.jpg",
          alt: "The Merishaw Morans gathered on an elite training pitch in Madrid, Spain",
        },
        {
          type: "paragraph",
          text: "This was more than football.",
        },
        {
          type: "paragraph",
          text: "It was an opportunity to train, learn, compete, observe and grow in an international environment where excellence is not an aspiration—it is a standard.",
        },
        { type: "heading", text: "Beyond the pitch" },
        {
          type: "paragraph",
          text: "International exposure challenges a boy to think differently.",
        },
        {
          type: "paragraph",
          text: "In Madrid, our Morans experienced a new sporting culture, encountered different approaches to football development and gained perspectives that cannot be taught from a textbook.",
        },
        {
          type: "paragraph",
          text: "They developed:",
        },
        {
          type: "image",
          src: "/images/news-madrid-training.jpg",
          alt: "The Morans training under an elite coach during their Madrid football experience",
        },
        {
          type: "list",
          columns: 2,
          items: [
            "⚽ Greater technical ability",
            "🌍 Global perspective and exposure",
            "💪 Confidence and resilience",
            "🏆 Competitive ambition",
            "🤝 Teamwork and leadership",
            "🎯 Discipline and determination",
          ],
        },
        {
          type: "paragraph",
          text: "But perhaps most importantly, they returned with something even more valuable—a bigger vision of what is possible.",
        },
        { type: "heading", text: "Preparing boys for a global world" },
        {
          type: "paragraph",
          text: "We deliberately create experiences that stretch our boys beyond the familiar.",
        },
        {
          type: "paragraph",
          text: "From academics and leadership to sport, innovation and international exposure, every opportunity at Merishaw is designed to develop young men who can confidently navigate the world around them.",
        },
        {
          type: "paragraph",
          text: "Because we don't believe a boy's potential should be defined by his surroundings.",
        },
        {
          type: "paragraph",
          text: "We take our boys to where possibility becomes reality.",
        },
        {
          type: "paragraph",
          text: "Today, it is Madrid. Tomorrow, it may be another global city, another international arena, another challenge that demands courage, discipline and ambition.",
        },
        {
          type: "paragraph",
          text: "The destination may change. The standard does not.",
        },
        {
          type: "image",
          src: "/images/news-madrid-squad.jpg",
          alt: "The Merishaw Morans squad line up on the Madrid training pitch",
        },
        { type: "heading", text: "The Merishaw standard" },
        {
          type: "paragraph",
          text: "At Merishaw School, we bring together:",
        },
        {
          type: "list",
          columns: 2,
          items: [
            "Academic Excellence.",
            "Character Formation.",
            "Discipline.",
            "Leadership.",
            "Talent Development.",
            "Global Exposure.",
          ],
        },
        {
          type: "paragraph",
          text: "We are not simply preparing boys for examinations.",
        },
        {
          type: "paragraph",
          text: "We are preparing them for life.",
        },
        {
          type: "paragraph",
          text: "We want every Moran to leave Merishaw with the confidence to walk into any room, compete on any stage and pursue excellence anywhere in the world.",
        },
        {
          type: "paragraph",
          text: "Because the world is changing. And our boys must be ready for it.",
        },
        { type: "heading", text: "Merishaw School" },
        { type: "subheading", text: "Home of the Boy Child" },
        {
          type: "list",
          columns: 2,
          items: [
            "Where potential is discovered.",
            "Where character is forged.",
            "Where talent is developed.",
            "Where leaders are prepared for a global world.",
          ],
        },
        { type: "heading", text: "Give your son more than a school." },
        {
          type: "paragraph",
          text: "Give him an environment that expands his horizons, challenges his potential and inspires him to believe that the world is within his reach.",
        },
        {
          type: "image",
          src: "/images/news-madrid-team.jpg",
          alt: "The Merishaw Morans and their coaches on the pitch at the Madrid football experience",
        },
        {
          type: "cta",
          title: "Admissions are open & ongoing",
          text: "📞 0721 303 303\n📱 Call or WhatsApp us for admissions, directions and enquiries.",
        },
        {
          type: "paragraph",
          text: "Merishaw School — Raising Men of Valour for a Global World. 🌍",
        },
      ],
    },
  },
];
