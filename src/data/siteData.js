/**
 * Media Mashariki Africa — Canonical Site Content & Brand Data
 * Edit this file and run npm run build, or keep npm run dev running while you edit.
 * Entries are visible by default. Add visible: false to temporarily hide an item.
 */

const podcastName = 'I TESTIFY!';

// Shared photos can be changed here for every section that uses them.
const photos = {
  cameraTraining: 'assets/images/work/hero-camera-training.jpg',
  communityOutreach: 'assets/images/work/service-media-consultancy.jpg',
  hopeAliveOutreach: 'assets/images/work/hero-hope-alive-outreach.jpg',
  testifyTent: 'assets/images/work/hero-i-testify-tent.jpg',
  studentInterview: 'assets/images/work/service-documentary.jpg',
  mentorship: 'assets/images/work/service-mentorship.jpg',
  cinemaRig: 'assets/images/hero-cinema-rig.jpg'
};

module.exports = {
  company: {
    name: 'Media Mashariki Africa',
    logo: 'assets/images/logo-mashariki.png',
    pageTitle: 'Cinema, Broadcast, Podcast & Corporate Communications',
    shareImage: photos.cinemaRig,
    shareDescription: 'Event 4K Video & Photography, Documentary Production, Live & Online Content (' + podcastName + ' Podcast), Dolby Audio Mastering, and Media Consultancy.',
    footerSummary: 'We produce videos and podcasts, cover events and mentor young storytellers across East Africa.',
    supportLabel: 'Support Our Mission',
    brandPrefix: 'Zemirah Harrup',
    brandWordmark: 'MEDIA MASHARIKI',
    brandSuffix: 'Africa',
    tagline: 'Next-Generation Corporate Communications, Cinema & Broadcast Production',
    foundedYear: 2006,
    registeredDate: '4 June 2009',
    ceo: 'Zemirah Harrup',
    ceoTitle: 'Chief Executive Officer',
    city: 'Eldoret, Kenya',
    postalAddress: 'P.O. Box 7150-30100, Kenya',
    coordinates: '0.5143° N, 35.2698° E · North Rift Hub',
    phoneDisplay: '+254 723 340 413',
    email: 'hzemirah@gmail.com',
    vision: 'To be a household name in media services.',
    mission: 'To provide unmatched services to all our clients.',
    aboutSummary:
      'Media Mashariki Africa Foundation (MMAF) is a Kenya based not-for-profit foundation established in 2017 as the social arm of Media Mashariki Africa. It seeks to transform the lives and livelihoods of the people of Africa by advancing information literacy through journalism (ICT) to promote an alert and responsive society.',
    aboutDetail:
      'Our edge lies in blending bold creativity, precision cinematography, editorial storytelling, and broadcast-grade packaging—engineered inside digital editing and mastering suites delivering crisp picture quality and immersive digital & Dolby audio.',
    socials: [
      {
        platform: 'YouTube',
        handle: '@mediamashariki',
        url: 'https://www.youtube.com/@testifypodcastmediamashariki',
        icon: 'youtube'
      },
      {
        platform: 'Facebook',
        handle: 'mediamasharikiafricazem',
        url: 'https://www.facebook.com/mediamasharikiafricazem/',
        icon: 'facebook'
      },
      {
        platform: 'LinkedIn',
        handle: 'Zemirah Harrup',
        url: 'https://www.linkedin.com/in/zemirah-harrup-b8b261145?utm_source=share_via&utm_content=profile&utm_medium=member_android',
        icon: 'linkedin'
      }
    ]
  },

  // The order here is also the order of the sections on the page.
  navigation: {
    top: { label: 'Home' },
    pillars: { label: 'Core Pillars', footer: true },
    impact: { label: 'Our Impact', footer: true },
    values: { label: 'Our approach', footerLabel: 'Our Approach' },
    services: { label: 'Services' },
    podcast: { label: podcastName + ' Podcast', footer: true },
    clients: { label: 'Clients', footerLabel: 'Partnerships' },
    contact: { label: 'Contact Us' }
  },

  hero: {
    servicesLabel: 'Explore Services',
    mentorshipLabel: 'Get Mentorship',
    opening: 'We believe in',
    emphasis: 'MEDIA',
    closing: 'for',
    emphasis2: 'DEVELOPMENT',
    // Reorder entries to change the sequence. Add visible: false to hide a story.
    stories: [
      {
        id: 'cam-a',
        image: 'assets/images/work/hero-camera-mentorship-right.png',
        category: 'MEDIA MENTORSHIP',
        title: 'Passing the Camera Skills Forward',
        description: 'A young storyteller learns behind the camera',
        tooltip: 'Media mentorship',
        blur: false
      },
      {
        id: 'tukuza-award',
        image: 'assets/images/work/hero-tukuza-2026-award.webp',
        category: 'TUKUZA AWARDS',
        title: 'Podcast Station of the Year',
        description: 'TESTIFY Podcast takes home the trophy',
        tooltip: 'TESTIFY Podcast at the Tukuza Awards'
      },
      {
        id: 'tukuza-audience',
        image: 'assets/images/work/hero-tukuza-2026-audience.webp',
        category: 'TUKUZA AWARDS',
        title: 'Celebrating Excellence',
        description: 'TESTIFY Podcast feted among gospel artists and broadcasters at the Tsavo Ballroom at Kenyatta International Convention Centre',
        tooltip: 'The audience at the Tukuza Awards'
      },
      {
        id: 'cam-b',
        image: 'assets/images/work/hero-school-event.jpg',
        category: 'JOURNALISM CLUBS',
        title: 'Stories from the School Grounds',
        description: 'The Digital Young Journalist (DYJ) program is linking talent to skills in schools',
        tooltip: 'Community event filming'
      },
      {
        id: 'cam-c',
        image: 'assets/images/work/hero-field-crew.jpg',
        category: 'FIELD CREW',
        title: 'Faces, Microphones and Lenses',
        description: 'People and cameras come together to tell the story',
        tooltip: 'Online content production'
      },
      {
        id: 'cam-d',
        image: photos.cinemaRig,
        category: 'FILM PRODUCTION',
        title: 'Beyond the Equipment',
        description: 'Success of production is the impact the story has on our audience',
        tooltip: 'Documentary production'
      },
      {
        id: 'hope-alive',
        image: photos.hopeAliveOutreach,
        category: 'ON THE GROUND',
        title: 'Being a Household name in Media',
        description: 'Distinguished by our story telling style',
        tooltip: 'Media Mashariki filming Hope Alive Outreach',
        field: true
      },
      {
        id: 'testify-tent',
        image: photos.testifyTent,
        category: 'ON THE GROUND',
        title: 'I TESTIFY! Beyond the Studio',
        description: 'Link up with our reporters at the events. Be part of our feature stories and news bulletins.',
        tooltip: 'TESTIFY Podcast flags at the event tent',
        field: true
      },
      {
        id: 'cam-e',
        image: photos.communityOutreach,
        category: 'COMMUNITY OUTREACH',
        title: 'Tuned into our Community',
        description: 'Field conversations bring local perspectives forward',
        tooltip: 'Community outreach'
      },
      {
        id: 'cam-f',
        image: photos.cameraTraining,
        category: 'FIELD TRAINING',
        title: 'Level up your Camera Skills with us',
        description: 'Hands-on guidance for emerging storytellers',
        tooltip: 'Field camera training',
        blur: false
      },
      {
        id: 'cam-j',
        image: photos.mentorship,
        category: 'MEDIA MENTORSHIP',
        title: 'Skills Passed to the Next Generation',
        description: 'A mentor guides a young learner on a camera',
        tooltip: 'One-to-one camera mentorship'
      },
      {
        id: 'cam-n',
        image: 'assets/images/podcast/i-testify-couch-set.jpg',
        category: 'I TESTIFY! PODCAST',
        title: 'A Seat for Honest Conversations',
        description: 'The podcast set is ready to welcome its next guest',
        tooltip: 'I TESTIFY! podcast set'
      },
      {
        id: 'cam-o',
        image: 'assets/images/work/hero-community-stories-collage.png',
        category: 'COMMUNITY MEDIA TRAINING',
        title: 'Media Skills in the Classroom and Field',
        description: 'Young people learn, ask questions, and share local stories on camera',
        tooltip: 'Community media training',
      }
    ]
  },

  corePillars: [
    {
      kicker: 'INSIGHT & MESSAGING',
      title: 'Research',
      icon: 'research',
      description:
        'Identify information needs, attitudes, and perceptions on issues affecting society, followed by a systematic production of promotional messages.'
    },
    {
      kicker: 'SMS & PUBLIC OPINION',
      title: 'Mobile Phones for Development',
      icon: 'mobile',
      description:
        'Utilize SMS campaigns to inform citizens on emerging issues and gauge public opinion on specific topics.'
    },
    {
      kicker: 'MOBILE CINEMA & FGDS',
      title: 'Community Outreach',
      icon: 'outreach',
      description:
        'Conduct mobile film screenings followed by focus group discussions through audio-visual equipment among urban poor and rural locations.'
    },
    {
      kicker: 'CAPACITY BUILDING',
      title: 'Training',
      icon: 'training',
      description:
        'Building the capacity of key actors in order to improve professionalism and effectiveness.'
    }
  ],

  impact: {
    label: 'Foundation in action',
    intro: 'Media Mashariki Africa Foundation helps Kenyans tell their own stories and brings communities together to discuss local issues through film.',
    supporter: {
      program: 'DYJ program',
      name: 'The Pollination Project',
      logo: 'assets/brand/logos/the-pollination-project.jpg',
      url: 'https://thepollinationproject.org/'
    },
    // These figures are placeholders. Replace them with verified totals before enabling them.
    showFigures: false,
    stories: [
      {
        figure: '250+',
        title: 'Mentees',
        description: 'Working alongside a mentor, Kenyans learn to frame a shot, record clear sound and edit their footage into a story they can share.',
        image: photos.cameraTraining,
        alt: 'A mentor shows two young people how to use a camera outdoors',
        caption: 'Camera training'
      },
      {
        figure: '12',
        title: 'Journalism Clubs in Schools',
        description: 'The Digital Young Journalist (DYJ) program works with school journalism clubs to help students tell their own stories.',
        image: photos.studentInterview,
        alt: 'A student operates a camera while a classmate speaks in front of it',
        caption: 'Student interviews'
      },
      {
        figure: '40+',
        title: 'Community Screenings',
        description: 'Our mobile cinema brings films to rural and urban neighbourhoods.',
        image: photos.communityOutreach,
        alt: 'A camera operator records a roadside conversation with local residents',
        caption: 'Community outreach'
      },
      {
        poster: true,
        image: 'assets/images/work/zemira_tukuza.jpeg',
        alt: 'I TESTIFY! wins Podcast Station of the Year at the 2026 Tukuza Awards.',
        caption: 'Tukuza Awards'
      }
    ]
  },

  approach: {
    missionLabel: 'Our Mission',
    visionLabel: 'Our Vision',
    valuesLabel: 'Our values'
  },

  values: [
    {
      title: 'Listen',
      icon: 'headphones',
      description: 'We ask who you want to reach and what you want them to remember.'
    },
    {
      title: 'Plan',
      icon: 'calendar',
      description: 'Together we agree on the script, schedule and delivery date.'
    },
    {
      title: 'Prepare',
      icon: 'mixer',
      description: 'Booking early gives us time to scout locations, brief the crew and test our gear.'
    },
    {
      title: 'Get It Done',
      icon: 'check',
      description: 'We deliver your film, audio or print materials on time, ready to share.'
    }
  ],

  servicesIntro: {
    label: 'Services offered',
    title: 'specialist',
    emphasis: 'production divisions.',
    singular: 'production division.',
    description: 'Our producers, camera operators, editors and sound engineers work together from the first location shoot to the final cut.'
  },

  services: [
    {
      id: 'event-coverage',
      title: 'Event Video Coverage & Photography',
      shortTitle: 'Events Photography',
      badge: 'MULTI-CAM 4K',
      featured: true,
      icon: 'camera',
      image: photos.testifyTent,
      imageAlt: 'Red I TESTIFY! Podcast banners beside a large white event tent',
      imageFocusY: 22,
      summary: 'We film and photograph your event, from the speeches to the moments between sessions. You get photos and a highlight video to share with guests and the press.',
      details:
        'End-to-end multi-camera cinema video coverage and high-resolution editorial still photography for corporate summits, parliamentary sittings, county forums, and milestone institutional events.',
      capabilities: [
        'Multi-camera switched cinema coverage',
        'Executive portraits & press photography',
        'Same-day highlight reels & media kits',
        'Crisp digital & Dolby audio capture'
      ]
    },
    {
      id: 'online-content-graphics',
      visible: false,
      title: 'Online Content Production, Graphics & Print',
      shortTitle: 'Digital, Live & Print',
      badge: 'LIVE & DIGITAL',
      featured: true,
      icon: 'live',
      image: 'assets/images/work/service-content-production.jpg',
      imageAlt: 'A presenter speaks on camera during a media production',
      summary: 'We stream your events live, record podcasts and create videos for social media. We also design brochures, reports and graphics for print or online use.',
      details:
        'Broadcast livestreaming, flagship video podcasting (home of I TESTIFY! podcast), social-first digital campaigns, corporate brand design, and precision print packaging.',
      capabilities: [
        'Multi-platform HD/4K livestream production',
        'Turnkey video & audio podcast production',
        'Corporate reports, brochures & brand identity',
        'Motion graphics, lower-thirds & broadcast packaging'
      ]
    },
    {
      id: 'documentary-production',
      title: 'Documentary Production',
      shortTitle: 'Impact Documentaries',
      badge: 'CINEMA STORYTELLING',
      featured: false,
      icon: 'film',
      image: 'assets/images/work/service-documentary-interview.jpeg',
      imageAlt: 'A film crew records a seated interview with two cameras and a studio light',
      imageFocusY: 43,
      summary: 'We turn real stories into documentary films. We research the subject, film interviews on location and edit the footage into a story your audience can follow.',
      details:
        'Research-driven institutional, humanitarian, and corporate documentaries crafted from field story development through color grading and theatrical/broadcast sound mastering.',
      capabilities: [
        'Field research, scripting & storyboarding',
        'Cinema camera & aerial field cinematography',
        'Multilingual subtitling & voiceover mastering',
        'Donor impact & legacy archive films'
      ]
    },
    {
      id: 'media-liaison-consultancy',
      title: 'Media Liaison & Consultancy Services',
      shortTitle: 'Media Liaison & PR',
      badge: 'STRATEGIC COMMS',
      featured: false,
      icon: 'briefcase',
      image: 'assets/images/work/service-media-liaison.jpeg',
      imageAlt: 'A speaker addresses community members and a media crew at an outdoor gathering',
      imageFocusY: 50,
      summary: 'We help your team explain its work to the public. We plan what to say, connect you with journalists and help you prepare for interviews and press briefings.',
      details:
        'Trusted corporate communications consulting since 2006—guiding leadership teams on press relations, media mobilization, public messaging, and stakeholder visibility.',
      capabilities: [
        'National & regional press liaison',
        'Corporate communications strategy',
        'Press conferences & media briefings',
        'Institutional visibility & crisis advisory'
      ]
    },
    {
      id: 'mentorship',
      title: 'Media Mentorship',
      shortTitle: 'Talent Mentorship',
      badge: 'CAPACITY BUILDING',
      featured: false,
      icon: 'mentorship',
      image: photos.mentorship,
      imageAlt: 'A mentor guides a young trainee operating a video camera',
      imageFocusY: 28,
      summary: 'We teach new filmmakers and communications teams how to use cameras, set up lighting, record sound and edit footage. You practise each skill with guidance from a mentor.',
      details:
        'Hands-on industry mentorship and technical capacity building equipping emerging filmmakers, editors, camera operators, and institutional comms teams across Africa.',
      capabilities: [
        'Practical camera & lighting intensives',
        'Non-linear editing & audio post-production labs',
        'In-house corporate media team training',
        'Career coaching for emerging creatives'
      ]
    }
  ],

  podcast: {
    name: podcastName,
    title: podcastName + ' podcast',
    presenter: 'Media Mashariki presents',
    guestLabel: 'Be our guest',
    featuredLabel: 'Featured story',
    episodesLabel: 'More episodes',
    logo: 'assets/brand/logos/i-testify-podcast.png',
    tagline: 'Real Voices. Transformative Stories. Broadcast from East Africa.',
    description:
      'Guests from across East Africa share the moments that changed their lives and what happened next.',
    highlights: [
      'Multi-camera cinema studio & field episodes',
      'Mastered in Media Mashariki Dolby/digital suites',
      'Streaming on YouTube (@testifypodcastmediamashariki) & social channels'
    ],
    youtubeUrl: 'https://www.youtube.com/@testifypodcastmediamashariki',
    featuredStory: {
      title: 'Testify Podcast wins award',
      image: 'assets/images/podcast/tukuza-awards-2026.jpg',
      youtubeUrl: 'https://youtu.be/aPedzr3gSNA'
    },
    episodes: [
      { number: 1, guest: 'Ian Sigei', image: 'assets/images/podcast/episode-01-ian-sigei.jpeg', youtubeUrl: 'https://youtu.be/Fdi2Ezt3cFQ' },
      { number: 3, guest: 'Ibra and Christabel', image: 'assets/images/podcast/episode-03-ibra-and-christabel.jpeg', youtubeUrl: 'https://youtu.be/NvhNNu_BGU0' },
      { number: 4, guest: 'Cleophas Myelele', image: 'assets/images/podcast/episode-04-cleophas-myelele.jpeg', youtubeUrl: 'https://youtu.be/SweS7oLo2lk' },
      { number: 6, guest: 'Owino Oloo', image: 'assets/images/podcast/episode-06-owino-oloo.jpeg', youtubeUrl: 'https://youtu.be/IDEcoXMVUqE' },
      { number: 7, guest: 'Ethel Tanecia Harrup', image: 'assets/images/podcast/episode-07-ethel-tanecia-harrup.jpeg', youtubeUrl: 'https://youtu.be/lvEL05R06Y0' },
      { number: 8, guest: 'Mycall Amani', image: 'assets/images/podcast/episode-08-mycall-amani.jpeg', youtubeUrl: 'https://youtu.be/slHRE-lkxAs' },
      { number: 9, guest: 'Ochi Praize', image: 'assets/images/podcast/episode-09-ochi-praize.jpeg', youtubeUrl: 'https://youtu.be/qTs7kjebgbA' },
      { number: 10, guest: 'Pancras Ngira', image: 'assets/images/podcast/episode-10-pancras-ngira.jpeg', youtubeUrl: 'https://youtu.be/-7cGc6xYOT4' },
      { number: 11, guest: 'Olero Jebet', image: 'assets/images/podcast/episode-11-olero-jebet.jpeg', youtubeUrl: 'https://youtu.be/zo_EIkNMPIs' },
      { number: 12, guest: 'Irene Sambuli', image: 'assets/images/podcast/episode-12-irene-sambuli.jpeg', youtubeUrl: 'https://youtu.be/ldHeodYDr28' },
      { number: 14, guest: 'Heart Mukele', image: 'assets/images/podcast/episode-14-heart-mukele.jpeg', youtubeUrl: 'https://youtu.be/auI9zzwU6PM' },
      { number: 15, guest: 'Sera Muindi', image: 'assets/images/podcast/episode-15-sera-muindi.jpeg', youtubeUrl: 'https://youtu.be/VYxH92_yDeU' },
      { number: 16, guest: 'Jane Wafula', image: 'assets/images/podcast/episode-16-jane-wafula.jpeg', youtubeUrl: 'https://youtu.be/6MJr_MKbsxM' },
      { number: 17, guest: 'Jane Wafula', image: 'assets/images/podcast/episode-17-jane-wafula.jpeg', youtubeUrl: 'https://youtu.be/9jAr80o2RtY' },
      { number: 18, guest: 'Tom Okusi', image: 'assets/images/podcast/episode-18-tom-okusi.jpeg', youtubeUrl: 'https://youtu.be/_UUpl8JYcoE' },
      { number: 19, guest: 'Calvin Obura', image: 'assets/images/podcast/episode-19-calvin-obura.jpeg', youtubeUrl: 'https://youtu.be/L36x7OIITdw' },
      { number: 20, guest: 'Christabel Aduma', image: 'assets/images/podcast/episode-20-christabel-aduma.jpeg', youtubeUrl: 'https://youtu.be/GY9dvHsZD6w' },
      { number: 21, guest: 'Jesse Oliver', image: 'assets/images/podcast/episode-21-jesse-oliver.jpeg', youtubeUrl: 'https://youtu.be/HGl1WQBkqC0' },
      { number: 22, guest: 'Christabel Aduma', image: 'assets/images/podcast/episode-22-christabel-aduma.jpeg', youtubeUrl: 'https://youtu.be/sGQvfLrTvOQ' },
      { number: 23, guest: 'Enock Kirui', image: 'assets/images/podcast/episode-23-enock-kirui.jpeg', youtubeUrl: 'https://youtu.be/SPo13PpzCBU' },
      { number: 24, guest: 'Dorcas NN', image: 'assets/images/podcast/episode-24-dorcas-nn.jpg', youtubeUrl: 'https://youtu.be/cDpCgGQKB1g' },
      { number: 25, guest: 'Alex Fernandes', image: 'assets/images/podcast/episode-25-alex-fernandes.jpeg', youtubeUrl: 'https://youtu.be/JktZJXFlmIU' },
      { number: 27, guest: 'Jorim Okello', image: 'assets/images/podcast/episode-27-jorim-okello.jpeg', youtubeUrl: 'https://youtu.be/UytYgvOipDo' },
      { number: 28, guest: 'Bozvel', image: 'assets/images/podcast/episode-28-bozvel.jpeg', youtubeUrl: 'https://youtu.be/HZw5nJfsX9s' },
      { number: 29, guest: 'Jecinta Omondi', image: 'assets/images/podcast/episode-29-jecinta-omondi.jpeg', youtubeUrl: 'https://youtu.be/UEtzEQsfzCM' },
      { number: 30, guest: 'Alex Precious', image: 'assets/images/podcast/episode-30-alex-precious.jpeg', youtubeUrl: 'https://youtu.be/7VrQKqG2Aww' },
      { number: 31, guest: 'Elphas Imosi', image: 'assets/images/podcast/episode-31-elphas-imosi.jpeg', youtubeUrl: 'https://youtu.be/m8iR2iEpr1w' },
      { number: 32, guest: 'Nancy Karanja', image: 'assets/images/podcast/episode-32-nancy-karanja.jpeg', youtubeUrl: 'https://youtu.be/6SRhi-QwKCc' },
      { number: 33, guest: 'Gramford Mutuka', image: 'assets/images/podcast/episode-33-gramford-mutuka.jpg', youtubeUrl: 'https://youtu.be/8EWQEsFF_YY' },
      { number: 34, guest: 'Zak Kariuki', image: 'assets/images/podcast/episode-34-zak-kariuki.jpeg', youtubeUrl: 'https://youtu.be/-jyCG-1804s' },
      { number: 35, guest: 'Mercy Omondi', image: 'assets/images/podcast/episode-35-mercy-omondi.jpeg', youtubeUrl: 'https://youtu.be/6q-V9tuyLMg' },
      { number: 36, guest: 'Sube Yuri', image: 'assets/images/podcast/episode-36-sube-yuri.jpeg', youtubeUrl: 'https://youtu.be/4Hj4aTJBDek' },
      { number: 37, guest: 'Sharon Mwaniki', image: 'assets/images/podcast/episode-37-sharon-mwaniki.jpeg', youtubeUrl: 'https://youtu.be/l8dRK0N-Vqw' },
      { number: 38, guest: 'Gloria Anai', image: 'assets/images/podcast/episode-38-gloria-anai.jpeg', youtubeUrl: 'https://youtu.be/skRnGq6F3PQ' },
      { number: 39, guest: 'Dad Enosh', title: 'Christians Who Do Not Know Christ', image: 'assets/images/podcast/episode-39-dad-enosh.jpeg', youtubeUrl: 'https://youtu.be/OFKTwLbGmNo' },
      { number: 40, guest: 'Dad Enosh', title: 'Redigging the Wells', image: 'assets/images/podcast/episode-40-dad-enosh.jpeg', youtubeUrl: 'https://youtu.be/PeM0YIRxc6c' },
      { number: 41, guest: 'Simon Rose', image: 'assets/images/podcast/episode-41-simon-rose.jpeg', youtubeUrl: 'https://youtu.be/hLlR2dKuPTE' },
      { number: 42, guest: 'Linder Aluoch', image: 'assets/images/podcast/episode-42-linder-aluoch.jpeg', youtubeUrl: 'https://youtu.be/I-QCEZtz8Ck' },
      { number: 43, guest: 'Scott G', image: 'assets/images/podcast/episode-43-scott-g.jpeg', youtubeUrl: 'https://youtu.be/pDpP1-9ksuQ' },
      { number: 44, guest: 'Judith Odhiambo', title: 'Two Surgeries, Both Knees Replaced', image: 'assets/images/podcast/episode-44-both-knees-replaced.jpeg', youtubeUrl: 'https://youtu.be/D6ESeCRWI4M' }
    ]
  },

  experienceSectors: [
    {
      code: '01',
      title: 'Limited Companies',
      filterKey: 'corporate',
      description: 'Commercial enterprises, energy leaders, aviation institutes, and private sector brands seeking high-impact corporate visibility.'
    },
    {
      code: '02',
      title: 'Parliamentary Select Committees & County Governments',
      filterKey: 'government',
      description: 'Official legislative proceedings, regional economic blocs, and devolved county administrations requiring authoritative documentation.'
    },
    {
      code: '03',
      title: 'NGOs & Private Entities',
      filterKey: 'ngo',
      description: 'International development agencies, peacebuilding networks, healthcare consortia, universities, and faith-based institutions.'
    }
  ],

  contact: {
    label: 'Get in touch',
    topicLabel: 'Enquiry topic',
    generalTopic: 'General enquiry',
    supportTopic: 'Support & partnerships',
    guestTopic: 'Be a podcast guest',
    description: 'Ask a question, discuss a project or find out how to support our mission.',
    prompt: 'How can we help?',
    placeholder: 'Tell us a little about your plans…',
    hint: 'Review and send in your chosen app.'
  },

  clientsIntro: {
    label: 'Experience & Partnerships',
    title: 'Trusted across',
    emphasis: 'East Africa.',
    description: 'our team has produced documentaries, covered public events and advised organisations on working with the media.'
  },

  clients: [
    {
      name: 'USAID',
      logo: 'assets/images/client-logos/usaid.jpeg',
      fullName: 'United States Agency for International Development',
      motto: 'From the American People',
      category: 'ngo',
      sectorLabel: 'International Development'
    },
    {
      name: 'AMPATH',
      logo: 'assets/images/client-logos/ampath.jpeg',
      fullName: 'Academic Model Providing Access to Healthcare',
      motto: 'Leading with Care',
      category: 'institutions',
      sectorLabel: 'Healthcare & Research'
    },
    {
      name: 'Tullow Oil plc',
      logo: 'assets/images/client-logos/tullow-oil.jpeg',
      motto: 'Energy & Natural Resources',
      category: 'corporate',
      sectorLabel: 'Limited Company'
    },
    {
      name: 'Law Society of Kenya',
      logo: 'assets/images/client-logos/law-society-of-kenya.jpeg',
      fullName: 'Law Society of Kenya (LSK)',
      motto: 'Justice & Rule of Law',
      category: 'institutions',
      sectorLabel: 'Professional Statutory Body'
    },
    {
      name: 'NOREB',
      logo: 'assets/images/client-logos/noreb.jpeg',
      fullName: 'North Rift Economic Bloc',
      motto: 'Growing Together',
      category: 'government',
      sectorLabel: 'Regional Economic Bloc'
    },

    {
      visible: false,
      name: 'County Govt. of Nandi',
      fullName: 'County Government of Nandi',
      motto: 'The Source of Champions',
      category: 'government',
      sectorLabel: 'County Government'
    },
    {
      name: 'Mercy Corps',
      logo: 'assets/images/client-logos/mercy-corps.jpeg',
      motto: 'Global Humanitarian Agency',
      category: 'ngo',
      sectorLabel: 'International NGO'
    },
    {
      name: 'Moi University',
      logo: 'assets/images/client-logos/moi-university.jpeg',
      motto: 'Foundation of Knowledge',
      category: 'institutions',
      sectorLabel: 'Higher Education'
    },
    {
      name: 'EADD · ILRI & ABS',
      logo: 'assets/images/client-logos/east-africa-dairy-development.jpeg',
      fullName: 'East Africa Dairy Development (with ILRI & ABS)',
      motto: 'Regional Agribusiness Consortium',
      category: 'ngo',
      sectorLabel: 'Development & Research'
    },
    {
      name: 'NPI-Africa',
      logo: 'assets/images/client-logos/npi-africa.jpeg',
      fullName: 'Nairobi Peace Initiative – Africa',
      motto: 'A Peace Resource Organisation',
      category: 'ngo',
      sectorLabel: 'Peacebuilding NGO'
    },
    {
      name: 'RWPL',
      logo: 'assets/images/client-logos/rural-women-peace-link-full.jpeg',
      fullName: 'Rural Women Peace Link',
      motto: 'Grassroots Peace & Advocacy',
      category: 'ngo',
      sectorLabel: 'Civil Society Organization'
    },
    {
      name: 'EATI Kenya',
      logo: 'assets/images/client-logos/eati-kenya.jpeg',
      fullName: 'Eldoret Aviation Training Institute',
      shortNameOnly: true,
      motto: 'The Sky is No Limit...',
      category: 'corporate',
      sectorLabel: 'Aviation & Technical Training'
    },
    {
      name: 'CITAM',
      logo: 'assets/images/client-logos/citam.jpeg',
      fullName: 'Christ Is The Answer Ministries',
      motto: 'National Faith Institution',
      category: 'institutions',
      sectorLabel: 'Faith & Community'
    },
    {
      name: 'International Vision Centre',
      logo: 'assets/images/client-logos/international-vision-centre.jpeg',
      motto: 'Community & Ministry Impact',
      category: 'institutions',
      sectorLabel: 'Faith & Community'
    }
  ]
};
