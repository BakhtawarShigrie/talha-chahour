// data/talhaData.ts

export interface EpisodeItem {
  number: string;
  title: string;
  duration: string;
  index: number;
  videoId?: string;
}

export interface Drama {
  slug: string;
  title: string;
  year: string;
  role: string;
  network: string;
  playlistId: string;
  playlistUrl: string;
  rating: string;
  episodesCount: string;
  synopsis: string;
  poster: string; // Mobile & Card Portrait
  desktopBackdrop: string; // Desktop 100vh Hero Background
  sampleEpisodes: EpisodeItem[];
}

export const SITE_IMAGES = {
  heroDesktop:
    "https://res.cloudinary.com/lyz1fw05/image/upload/f_auto,q_auto/v1796984511/Hero-desktop.jpg",
  heroMobile:
    "https://res.cloudinary.com/lyz1fw05/image/upload/f_auto,q_auto/v1796984512/Hero-mobile.jpg",
  aboutDesktop:
    "https://res.cloudinary.com/lyz1fw05/image/upload/f_auto,q_auto/v1797053837/649234625_18066187013649266_8986876294823793882.jpg",
  aboutMobile:
    "https://res.cloudinary.com/lyz1fw05/image/upload/f_auto,q_auto/v1797051646/649234625_18066187013649266_8986876294823793882_n.jpg",
  dramasDesktop:
    "https://res.cloudinary.com/lyz1fw05/image/upload/f_auto,q_auto/v1797053837/649847530_17963523507020880_511850722633526813.jpg",
  dramasMobile:
    "https://res.cloudinary.com/lyz1fw05/image/upload/f_auto,q_auto/v1797051646/649847530_17963523507020880_511850722633526813_n.jpg",
  footerDesktop:
    "https://res.cloudinary.com/lyz1fw05/image/upload/f_auto,q_auto/v1797060304/footer_bg.jpg",
  footerMobile:
    "https://res.cloudinary.com/lyz1fw05/image/upload/f_auto,q_auto/v1797051646/654684603_18092493430888518_2982989310354598701_n.jpg",
};

export const BIOGRAPHY_POLAROIDS = [
  "https://res.cloudinary.com/lyz1fw05/image/upload/f_auto,q_auto/v1796985505/SnapInsta-Ai_DfkWR-mDY43.jpg",
  "https://res.cloudinary.com/lyz1fw05/image/upload/f_auto,q_auto/v1796985505/SnapInsta-Ai_DemixcUDvrM.jpg",
  "https://res.cloudinary.com/lyz1fw05/image/upload/f_auto,q_auto/v1796998023/2.jpg",
];

export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/talha_chahour/",
  facebook: "https://www.facebook.com/talha.chahour/",
  x: "https://x.com/TalhaChahour",
  youtube: "https://www.youtube.com/@talhachahour4953",
  contact: "https://www.instagram.com/samramuslim/",
  developer: "https://www.instagram.com/shigrie/",
};

export const ACTOR_PROFILE = {
  name: "Talha Chahour",
  tagline: "A Journey of Passion, A Story of Dedication.",
  born: "10 December 1997 (age 29)",
  birthPlace: "Rahim Yar Khan, Punjab, Pakistan",
  education: "Government College University, Lahore (Political Science, 2018)",
  occupation: "Actor (Theatre & Television)",
  yearsActive: "2017 – Present",
  shortIntro:
    "Talha Chahour is a Pakistani actor known for his work in theatre and television. He rose to prominence for his portrayal of Capt. Z. I. Farrukh in the political thriller Jo Bichar Gaye (2021–22), and received praise for the romantic drama Mannat Murad (2023–24).",
  tabs: {
    biography: {
      eyebrow: "About Talha Chahour",
      titleWhite: "A Star with",
      titleRed: "Infinite Talent",
      description:
        "Talha Chahour is a Pakistani actor known for his work in theatre and television. He rose to prominence for his portrayal of Capt. Z. I. Farrukh in the political thriller Jo Bichar Gaye (2021–22), and received praise for the romantic drama Mannat Murad (2023–24).",
      highlights: [
        "Born: 10 December 1997 in Rahim Yar Khan, Punjab",
        "Moved to Lahore at age 15 for higher education",
        "Graduated in Political Science from GCU Lahore (2018)",
        "General Secretary of Government College Dramatics Club (2017–18)",
      ],
    },
    career: {
      eyebrow: "Theatre & Television",
      titleWhite: "400+ Plays &",
      titleRed: "Iconic Roles",
      description:
        "Starting with Ajoka Theater across Pakistan, India, and the US, Chahour made his TV debut in Farz (2017) before achieving nationwide acclaim in Jo Bichar Gaye, Wabaal, Jannat Se Aagay, Mannat Murad, Jama Taqseem, Neeli Kothi, and Rutba.",
      highlights: [
        "400+ theatrical performances with Ajoka Theater group",
        "Breakthrough as Capt. Z. I. Farrukh in Jo Bichar Gaye (2021–22)",
        "Acclaimed leads in Wabaal, Jannat Se Aagay & Mannat Murad",
        "2025–26 hits: Jama Taqseem, Neeli Kothi & Rutba",
      ],
    },
    awards: {
      eyebrow: "Honors & Accolades",
      titleWhite: "Recognized",
      titleRed: "Excellence",
      description:
        "Honored both on national television and international theatre stages for his intense, method-driven craft and leadership in dramatic arts.",
      highlights: [
        "Nominated — Best Emerging Talent in TV (21st Lux Style Awards, 2022)",
        "Winner — Indian Academy Award in Theatre (Ministry of Chandigarh)",
        "Winner — Naatshala Award (Government of Amritsar, India)",
        "Recipient — Roll of Honour at GCDC, Lahore",
      ],
    },
    personalLife: {
      eyebrow: "Roots & Family",
      titleWhite: "Grounded in",
      titleRed: "Humble Values",
      description:
        "Raised in a close-knit Punjabi family in Rahim Yar Khan as the youngest of six siblings, Talha keeps his personal life private. His relationship status is single, and in January 2025 he faced the profound loss of his mother.",
      highlights: [
        "Relationship Status: Single",
        "Father: Akhtar Chahour (Advocate & Chairman Human Rights Committee)",
        "Youngest among six siblings from Rahim Yar Khan",
        "Lost his beloved mother in January 2025",
      ],
    },
    trivia: {
      eyebrow: "Behind The Curtain",
      titleWhite: "Notable",
      titleRed: "Milestones",
      description:
        "Beyond mainstream television serials, Talha has mentored young actors in amphitheater workshops, starred in independent cinema, and appeared in soulful music videos.",
      highlights: [
        "Portrayed real-life war hero Capt. Z. I. Farrukh from his memoirs",
        "Played Edward in 'The Last Follower and the Resurrection of Voldemort' (2019)",
        "Featured lead in Hadiqa Kiani's 2025 music video 'Inna Akhiyan'",
        "Conducted acting workshops at GCU Lahore Amphitheater",
      ],
    },
  },
  fullWikipedia: {
    lead: [
      "Talha Chahour is a Pakistani actor known for his work in theatre and television. He rose to prominence for his portrayal of Capt. Z. I. Farrukh in the political thriller Jo Bichar Gaye (2021–22), and received praise for the romantic drama Mannat Murad (2023–24). The former earned him a Lux Style Award for Best Emerging Talent in Television nomination.",
    ],
    earlyLife: [
      "Talha Chahour was born and raised in Rahim Yar Khan, Punjab, Pakistan. He belongs to a Punjabi family and is the youngest of six siblings. His father, Akhtar Chahour, is a lawyer and a member of the Punjab Bar Council, currently serving as Chairman of the Human Rights Committee. Talha moved to Lahore when he was fifteen years of age to study at the Government College University, Lahore. He graduated in political science in 2018.",
    ],
    theatre: [
      "After actively participating in the Dramatics Club of his college, Chahour began his career in theatre. He appeared in over 400 theatrical performances with the Ajoka Theater group. Some of his plays include Dara, Bullah, Lo Phir Basant Aayi, Tiger of Mysore, Anhi Mai Da Sufna, Macbeth and Bhagat Singh. Chahour also traveled with this theatre group to the United States and India, performing in several cities.",
      "Chahour became the General Secretary of GCDC (Government College Dramatics Club) in his last year of college, i.e. 2017–18. He conducted several acting workshops in GCU's amphitheater. He was awarded the Roll of Honour for serving in the GCDC. Chahour has won an Indian Academy Award in Theatre from the Ministry of Chandigarh. He also won a Naatshala Award from the Government of Amritsar, India.",
    ],
    television: [
      "Chahour made his television debut in 2017 with Kashif Nisar's drama Farz where he played a supporting role.",
      "His big breakthrough performance on television came with Har Pal Geo's political thriller drama Jo Bichar Gaye (2021-22), directed by Haissam Hussain, co-starring Maya Ali and Wahaj Ali, which was about the fall of Dhaka. Chahour played the protagonist, Capt. Z. I. Farrukh, on whose memoirs the series was based. Chahour earned critical appreciation along with a nomination for Best Emerging Talent in Television at the 21st Lux Style Awards for his performance in this drama.",
      "Chahour starred in Hum TV's Wabaal (2022), playing Faraz opposite Sarah Khan. He then appeared on Geo's Jannat Se Aagay as Farooq Ahmed alongside Kubra Khan, Ramsha Khan and Gohar Rasheed. Chahour next starred in Geo's Mannat Murad (2023-24) opposite Iqra Aziz where the two played the titular roles respectively.",
      "In 2025, Chahour starred in ARY Digital's Eid special comedy telefilm Aik Shakki Love Story as Kabir Sikander opposite Sabeena Farooq. He also appeared as Qais Rafiq in Hum TV's drama Jama Taqseem alongside Mawra Hocane. He starred in Hum TV's Neeli Kothi opposite Anmol Baloch, and ARY Digital's Rutba (2026) as ASP Hadi.",
    ],
    personalLife: [
      "Chahour's relationship status is single. In January 2025, he lost his mother.",
    ],
    tvDramas: [
      { year: "2026", title: "Rutba", role: "ASP Hadi", network: "ARY Digital" },
      { year: "2025", title: "Neeli Kothi", role: "Zaid Ali", network: "Hum TV" },
      { year: "2025", title: "Jama Taqseem", role: "Qais Rafiq", network: "Hum TV" },
      { year: "2023", title: "Mannat Murad", role: "Chaudhary Murad Hashmat Ali", network: "Geo Entertainment" },
      { year: "2023", title: "Jannat Se Aagay", role: "Farooq Ahmed", network: "Geo Entertainment" },
      { year: "2022", title: "Wabaal", role: "Faraz", network: "Hum TV" },
      { year: "2021", title: "Jo Bichar Gaye", role: "Capt. Z. I. Farrukh", network: "Geo Entertainment" },
      { year: "2017", title: "Farz", role: "Imran", network: "PTV Home" },
    ],
    telefilmsAndOthers: [
      { year: "2025", type: "Telefilm", title: "Aik Shakki Love Story", role: "Kabir Sikander (Dir. Badar Mehmood — ARY Digital)" },
      { year: "2025", type: "Music Video", title: "Inna Akhiyan", role: "Featured Lead (Artist: Hadiqa Kiani)" },
      { year: "2019", type: "Short Film", title: "The Last Follower and the Resurrection of Voldemort", role: "Edward" },
    ],
    awardsTable: [
      { year: "2022", award: "Lux Style Awards", category: "Best Emerging Talent in Television", work: "Jo Bichar Gaye", result: "Nominated" },
    ],
  },
};

const RUTBA_VIDEO_IDS = [
  "DZ-ZJgR2l7k", // Ep 1
  "8ZnQ0AFBqv4", // Ep 2
  "WSGuoc2xwZ4", // Ep 3
  "VuQuo5nYJBM", // Ep 4
  "yo7PmzZhJ48", // Ep 5
  "WAy18CqooL8", // Ep 6
  "_TcUB97x5sw", // Ep 7
  "mvaWSRvHeTc", // Ep 8
  "ooisELREO2o", // Ep 9
  "MEdS45GpjuU", // Ep 10
  "8Tmr8GRSbHo", // Ep 11
  "RGGyCB--3gA", // Ep 12
  "taR8diwe4MM", // Ep 13
  "1XwkF-CQjhs", // Ep 14
  "krvcXI6Nqxo", // Ep 15
  "WlZ-U1fD3y4", // Ep 16
  "mHduD5e6vk4", // Ep 17
  "n0vt8AoSRsA", // Ep 18
  "d67_m2Vw0mE", // Ep 19
];

const NEELI_KOTHI_VIDEO_IDS = [
  "eQ4mTLs0xuM", // Ep 1
  "TWBUFuEyv00", // Ep 2
  "rbuW_4HNu_s", // Ep 3
  "9cQdNNcnm2Q", // Ep 4
  "WEzKB0Lppz4", // Ep 5
  "Mxs7o411g-g", // Ep 6
  "McWWuDYM3vQ", // Ep 7
  "KeUOni2eI2s", // Ep 8
  "7N3bjdQxwI8", // Ep 9
  "YvheljHZems", // Ep 10
  "0be3GzB4omY", // Ep 11
  "4fXVfuqHxeY", // Ep 12
  "tZejs5vwBTo", // Ep 13
  "QfRRQPRpKQo", // Ep 14
  "bAS_3rxACXY", // Ep 15
  "9znQfbNhV_s", // Ep 16
  "7nPOfghbhWA", // Ep 17
  "1LstMst3XwY", // Ep 18
  "z3C3bWaijVk", // Ep 19
  "_PCOB0kMUww", // Ep 20
  "Ti_DhGyTVsU", // Ep 21
  "HTybGtSCOhE", // Ep 22
  "HjBNZtbwc9s", // Ep 23
  "XcH0e48Dq4k", // Ep 24
  "zVY18GIVN7w", // Ep 25
  "HRVWczuuqnI", // Ep 26
];

const JAMA_TAQSEEM_VIDEO_IDS = [
  "KedVHRm3xxo", // Ep 01
  "KoW1lsobXEI", // Ep 02
  "JAKnmDzy3dE", // Ep 03
  "-jO-Az4RTZs", // Ep 04
  "4H6IGVGlOG4", // Ep 05
  "H8MEe_SvWXI", // Ep 06
  "Mg7uWbNZPyg", // Ep 07
  "VYqOTXWRXeA", // Ep 08
  "KLTvVbBfYPw", // Ep 09
  "bP0UGIpVs-8", // Ep 10
  "E-AR75388CQ", // Ep 11
  "ohd2Mv4m9W4", // Ep 12
  "GRxUSlyvaBQ", // Ep 13
  "WJ-Y1Zn6wSE", // Ep 14
  "he9xTgXjvhk", // Ep 15
  "I1aEWK-tkgI", // Ep 16
  "kE-L0dMaBVI", // Ep 17
  "wZpUEqBYq2U", // Ep 18
  "yT58PlbY-l0", // Ep 19
  "BtyaXDSIeGw", // Ep 20
  "PF2bsKs981E", // Ep 21
  "eKqqOZZIle4", // Ep 22
  "YTVTQzTQ3r0", // Ep 23
  "J_Lrzm0Nh70", // Ep 24
  "0bznCDYf9a4", // Ep 25
  "bjNfvQRVeTo", // Ep 26
  "--1FNdwL3Pk", // Ep 27
  "HZEmCbRVEvE", // Ep 28
  "iOv5n1rCSqM", // Ep 29
  "kMW5ryLkzxY", // Ep 30
];

export const DRAMAS_LIST: Drama[] = [
  {
    slug: "rutba",
    title: "Rutba",
    year: "2026",
    role: "ASP Hadi",
    network: "ARY Digital",
    playlistId: "PLCDbS1y6I26Q",
    playlistUrl: "https://youtube.com/playlist?list=PLCDbS1y6I26Q&si=ligXMTcV-aJWJQB1",
    rating: "2026 New",
    episodesCount: `${RUTBA_VIDEO_IDS.length} Episodes`,
    synopsis:
      "Talha Chahour steps into uniform as ASP Hadi in ARY Digital's high-stakes 2026 action-drama Rutba.",
    poster:
      "https://res.cloudinary.com/lyz1fw05/image/upload/f_auto,q_auto/v1797013153/Rutba_mobile.jpg",
    desktopBackdrop:
      "https://res.cloudinary.com/lyz1fw05/image/upload/f_auto,q_auto/v1797013153/Rutba_desktop.jpg",
    sampleEpisodes: RUTBA_VIDEO_IDS.map((vid, i) => ({
      number: String(i + 1).padStart(2, "0"),
      title: `Rutba — Episode ${i + 1}`,
      duration: "40 min",
      index: i,
      videoId: vid,
    })),
  },
  {
    slug: "neeli-kothi",
    title: "Neeli Kothi",
    year: "2025",
    role: "Zaid Ali",
    network: "Hum TV",
    playlistId: "PLbVdwtmx18ssd1jY533IJwf-1NT0Kh3bU",
    playlistUrl: "https://youtube.com/playlist?list=PLbVdwtmx18ssd1jY533IJwf-1NT0Kh3bU&si=PKQOtv8u8nS_xIu_",
    rating: "9.2 Hit",
    episodesCount: `${NEELI_KOTHI_VIDEO_IDS.length} Episodes`,
    synopsis:
      "Starring Talha Chahour as Zaid Ali opposite Anmol Baloch, Neeli Kothi weaves mystery, heritage, and intense emotion on Hum TV.",
    poster:
      "https://res.cloudinary.com/lyz1fw05/image/upload/f_auto,q_auto/v1797013152/Neeli_kothi_mobile.jpg",
    desktopBackdrop:
      "https://res.cloudinary.com/lyz1fw05/image/upload/f_auto,q_auto/v1797013152/Neeli_kothi_desktop.jpg",
    sampleEpisodes: NEELI_KOTHI_VIDEO_IDS.map((vid, i) => ({
      number: String(i + 1).padStart(2, "0"),
      title: `Neeli Kothi — Episode ${i + 1}`,
      duration: "41 min",
      index: i,
      videoId: vid,
    })),
  },
  {
    slug: "jama-taqseem",
    title: "Jama Taqseem",
    year: "2025",
    role: "Qais Rafiq",
    network: "Hum TV",
    playlistId: "PLbVdwtmx18ssB2aGnd6BuoR-knThQpIhO",
    playlistUrl: "https://youtube.com/playlist?list=PLbVdwtmx18ssB2aGnd6BuoR-knThQpIhO&si=YR7Th3Efv4VMJZy6",
    rating: "9.0 Hit",
    episodesCount: `${JAMA_TAQSEEM_VIDEO_IDS.length} Episodes`,
    synopsis:
      "Talha Chahour pairs up with Mawra Hocane in this compelling 2025 Hum TV drama as Qais Rafiq, navigating modern relationships and family expectations.",
    poster:
      "https://res.cloudinary.com/lyz1fw05/image/upload/f_auto,q_auto/v1797013155/jama_taqseem_mobile.jpg",
    desktopBackdrop:
      "https://res.cloudinary.com/lyz1fw05/image/upload/f_auto,q_auto/v1797013150/jama_takseem_desktop.jpg",
    sampleEpisodes: JAMA_TAQSEEM_VIDEO_IDS.map((vid, i) => ({
      number: String(i + 1).padStart(2, "0"),
      title: `Jama Taqseem — Episode ${i + 1}`,
      duration: "40 min",
      index: i,
      videoId: vid,
    })),
  },
  {
    slug: "mannat-murad",
    title: "Mannat Murad",
    year: "2023",
    role: "Chaudhary Murad Hashmat Ali",
    network: "Geo Entertainment",
    playlistId: "PLdZNFVCDo_1dbyxMmfXp8XffD8TbMmlmR",
    playlistUrl: "https://youtube.com/playlist?list=PLdZNFVCDo_1dbyxMmfXp8XffD8TbMmlmR&si=snBRvJmu7cnKZqrL",
    rating: "8.9 Blockbuster",
    episodesCount: "28 Episodes",
    synopsis:
      "A vibrant romantic family drama starring Talha Chahour as Murad opposite Iqra Aziz, exploring love, joint-family dynamics, and emotional resilience.",
    poster:
      "https://res.cloudinary.com/lyz1fw05/image/upload/f_auto,q_auto/v1797013151/mannat_muraad_mobile.jpg",
    desktopBackdrop:
      "https://res.cloudinary.com/lyz1fw05/image/upload/f_auto,q_auto/v1797013152/mannat_muraad_desktop.jpg",
    sampleEpisodes: Array.from({ length: 28 }, (_, i) => ({
      number: String(i + 1).padStart(2, "0"),
      title: `Mannat Murad — Episode ${i + 1}`,
      duration: "40 min",
      index: i,
    })),
  },
  {
    slug: "jannat-se-aagay",
    title: "Jannat Se Aagay",
    year: "2023",
    role: "Farooq Ahmed",
    network: "Geo Entertainment",
    playlistId: "PLdZNFVCDo_1dkJW0AWM2A7mwbESsbzUmo",
    playlistUrl: "https://youtube.com/playlist?list=PLdZNFVCDo_1dkJW0AWM2A7mwbESsbzUmo&si=AwNZQL64LGQcYNnk",
    rating: "9.1 Hit",
    episodesCount: "25 Episodes",
    synopsis:
      "A gripping social thriller exposing the illusions behind morning show glamour, featuring Talha Chahour as Farooq Ahmed alongside Kubra Khan and Gohar Rasheed.",
    poster:
      "https://res.cloudinary.com/lyz1fw05/image/upload/f_auto,q_auto/v1797013157/jannat_se_aage_mobile.jpg",
    desktopBackdrop:
      "https://res.cloudinary.com/lyz1fw05/image/upload/f_auto,q_auto/v1797013156/jannat_se_aage_desktop.jpg",
    sampleEpisodes: Array.from({ length: 25 }, (_, i) => ({
      number: String(i + 1).padStart(2, "0"),
      title: `Jannat Se Aagay — Episode ${i + 1}`,
      duration: "39 min",
      index: i,
    })),
  },
  {
    slug: "wabaal",
    title: "Wabaal",
    year: "2022",
    role: "Faraz",
    network: "Hum TV",
    playlistId: "PLbVdwtmx18sv2BHjAvsRGBDFyvojaaCaP",
    playlistUrl: "https://youtube.com/playlist?list=PLbVdwtmx18sv2BHjAvsRGBDFyvojaaCaP&si=0TR9iGRkb_Py2JFi",
    rating: "8.7 Hit",
    episodesCount: "24 Episodes",
    synopsis:
      "A cautionary tale of materialism and greed where Talha Chahour plays the principled Faraz opposite Sarah Khan.",
    poster:
      "https://res.cloudinary.com/lyz1fw05/image/upload/f_auto,q_auto/v1797013154/wabaal_mobile.jpg",
    desktopBackdrop:
      "https://res.cloudinary.com/lyz1fw05/image/upload/f_auto,q_auto/v1797013154/wabaal_desktop.jpg",
    sampleEpisodes: Array.from({ length: 24 }, (_, i) => ({
      number: String(i + 1).padStart(2, "0"),
      title: `Wabaal — Episode ${i + 1}`,
      duration: "38 min",
      index: i,
    })),
  },
  {
    slug: "jo-bichar-gaye",
    title: "Jo Bichar Gaye",
    year: "2021",
    role: "Capt. Z. I. Farrukh",
    network: "Geo Entertainment",
    playlistId: "PLdZNFVCDo_1ejuAyqbcyhWqDhS0UByFmu",
    playlistUrl: "https://youtube.com/playlist?list=PLdZNFVCDo_1ejuAyqbcyhWqDhS0UByFmu&si=ge9KLFIr74t8Z6R4",
    rating: "9.4 Classic",
    episodesCount: "14 Episodes",
    synopsis:
      "Set during the turbulent events of 1971 in Dhaka, Talha Chahour delivers a career-defining portrayal of Capt. Z. I. Farrukh alongside Maya Ali and Wahaj Ali.",
    poster:
      "https://res.cloudinary.com/lyz1fw05/image/upload/f_auto,q_auto/v1797013157/jo_bichar_gaye_mobile.jpg",
    desktopBackdrop:
      "https://res.cloudinary.com/lyz1fw05/image/upload/f_auto,q_auto/v1797013151/jo_bichar_gaye_desktop.jpg",
    sampleEpisodes: Array.from({ length: 14 }, (_, i) => ({
      number: String(i + 1).padStart(2, "0"),
      title: `Jo Bichar Gaye — Episode ${i + 1}`,
      duration: "42 min",
      index: i,
    })),
  },
];