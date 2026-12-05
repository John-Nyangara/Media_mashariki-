/**
 * Media Mashariki Africa — Canonical Site Content & Brand Data
 * Digitized from the official printed Company Profile & I TESTIFY! Podcast rebrand.
 */

module.exports = {
  company: {
    name: 'Media Mashariki Africa',
    brandPrefix: 'Zemirah Harrup',
    brandWordmark: 'MEDIA MASHARIKI',
    brandSuffix: 'Africa',
    tagline: 'Next-Generation Corporate Communications, Cinema & Broadcast Production',
    foundedYear: 2006,
    registeredDate: '4 June 2009',
    ceo: 'Zemirah Harrup',
    ceoTitle: 'Chief Executive Officer',
    city: 'Eldoret, Kenya',
    postalAddress: 'P.O. Box 7150-30100, Eldoret, Kenya',
    coordinates: '0.5143° N, 35.2698° E · North Rift Hub',
    phoneDisplay: '+254 723 340 413',
    phoneRaw: '254723340413',
    email: 'hzemirah@gmail.com',
    vision: 'To be the preferred corporate communications expert of choice.',
    mission: 'To provide unmatched services to all our clients.',
    aboutSummary:
      'Started in 2006 as a communications consulting firm and officially registered on 4 June 2009, Media Mashariki Africa unites Directors of Photography, Producers, Film Editors, Camera Operators, and Graphics Designers under one roof.',
    aboutDetail:
      'Our edge lies in blending bold creativity, precision cinematography, editorial storytelling, and broadcast-grade packaging—engineered inside digital editing and mastering suites delivering crisp picture quality and immersive digital & Dolby audio.',
    socials: [
      {
        platform: 'YouTube',
        handle: '@mediamashariki',
        url: 'https://www.youtube.com/@mediamashariki',
        icon: 'youtube'
      },
      {
        platform: 'Facebook',
        handle: 'mediamasharikiafricazem',
        url: 'https://www.facebook.com/mediamasharikiafricazem',
        icon: 'facebook'
      },
      {
        platform: 'LinkedIn',
        handle: 'Zemirah Harrup',
        url: 'https://www.linkedin.com/in/zemirah-harrup-b8b261145',
        icon: 'linkedin'
      }
    ]
  },

  corePillars: [
    {
      number: '01',
      kicker: 'INSIGHT & MESSAGING',
      title: 'Research',
      icon: 'research',
      description:
        'Identify information needs, attitudes, and perceptions on issues affecting society, followed by a systematic production of promotional messages.'
    },
    {
      number: '02',
      kicker: 'SMS & PUBLIC OPINION',
      title: 'Mobile Phones for Development',
      icon: 'mobile',
      description:
        'Utilize SMS campaigns to inform citizens on emerging issues and gauge public opinion on specific topics.'
    },
    {
      number: '03',
      kicker: 'MOBILE CINEMA & FGDS',
      title: 'Community Outreach',
      icon: 'outreach',
      description:
        'Conduct mobile film screenings followed by focus group discussions through audio-visual equipment among urban poor and rural locations.'
    },
    {
      number: '04',
      kicker: 'CAPACITY BUILDING',
      title: 'Training',
      icon: 'training',
      description:
        'Building the capacity of key actors in order to improve professionalism and effectiveness.'
    }
  ],

  metrics: [
    { value: '2006', label: 'Year Established', detail: 'Registered 4 June 2009' },
    { value: 'Dolby', label: 'Digital Audio Suites', detail: 'Cinema picture & sound mastering' },
    { value: '5', label: 'Specialist Divisions', detail: 'Film, Live, Docs, PR & Mentorship' },
    { value: '15+', label: 'Institutional Clients', detail: 'Global NGOs, Counties & Corporates' }
  ],

  crewRoles: [
    'Directors of Photography (DoPs)',
    'Executive & Field Producers',
    'Non-Linear Film Editors',
    'Multi-Cam Operators',
    'Motion & Print Graphics Designers',
    'Dolby & Digital Audio Engineers'
  ],

  values: [
    {
      step: '01',
      title: 'Listen',
      subtitle: 'Discovery & Advisory',
      icon: 'ear',
      description:
        'We believe in the uniqueness of our clients and how to work with such diversity. We also offer strategic, professional communications advice right where needed.',
      deliverable: 'Client Brief & Strategic Alignment'
    },
    {
      step: '02',
      title: 'Plan',
      subtitle: 'Objective Architecture',
      icon: 'shield',
      description:
        'Having taken time to understand our client’s needs, we ensure every element is in place to realize the set objectives through regular meetings and constant communication.',
      deliverable: 'Production Script, Run-of-Show & Milestones'
    },
    {
      step: '03',
      title: 'Prepare',
      subtitle: 'Zero-Chance Pre-Production',
      icon: 'table',
      description:
        'The longer the lead time you give us by early booking, the stronger the documentation process becomes—enabling our technical crew to leave nothing to chance.',
      deliverable: 'Crew Call Sheets, Gear Rigging & Site Recce'
    },
    {
      step: '04',
      title: 'Get It Done',
      subtitle: 'Precision Execution & Mastering',
      icon: 'puzzle',
      description:
        'Our ever-growing list of esteemed clientele knows this too well. We are committed to efficiency, timely production of assignments, and unrelenting passion for our craft.',
      deliverable: 'Mastered Broadcast, Dolby Audio & Print Delivery'
    }
  ],

  services: [
    {
      id: 'event-coverage',
      number: '01',
      title: 'Event Video Coverage & Photography',
      shortTitle: 'Events & Photography',
      badge: 'MULTI-CAM 4K',
      featured: true,
      icon: 'camera',
      summary:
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
      number: '02',
      title: 'Online Content Production, Graphics & Print',
      shortTitle: 'Digital, Live & Print',
      badge: 'LIVE & DIGITAL',
      featured: true,
      icon: 'live',
      summary:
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
      number: '03',
      title: 'Documentary Production',
      shortTitle: 'Impact Documentaries',
      badge: 'CINEMA STORYTELLING',
      featured: false,
      icon: 'film',
      summary:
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
      number: '04',
      title: 'Media Liaison & Consultancy Services',
      shortTitle: 'Media Liaison & PR',
      badge: 'STRATEGIC COMMS',
      featured: false,
      icon: 'briefcase',
      summary:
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
      number: '05',
      title: 'Media Mentorship',
      shortTitle: 'Talent Mentorship',
      badge: 'CAPACITY BUILDING',
      featured: false,
      icon: 'mentorship',
      summary:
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
    prefix: 'I',
    title: 'TESTIFY',
    punctuation: '!',
    suffix: 'podcast',
    tagline: 'Real Voices. Transformative Stories. Broadcast from East Africa.',
    description:
      'Produced in-house by Media Mashariki Africa, the I TESTIFY! podcast brings together leaders, changemakers, professionals, and everyday voices sharing powerful lived experiences with studio-grade multi-cam visuals and crystal-clear mastered audio.',
    highlights: [
      'Multi-camera cinema studio & field episodes',
      'Mastered in Media Mashariki Dolby/digital suites',
      'Streaming on YouTube (@mediamashariki) & social channels'
    ],
    youtubeUrl: 'https://www.youtube.com/@mediamashariki'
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

  clients: [
    {
      name: 'USAID',
      fullName: 'United States Agency for International Development',
      motto: 'From the American People',
      category: 'ngo',
      sectorLabel: 'International Development'
    },
    {
      name: 'AMPATH',
      fullName: 'Academic Model Providing Access to Healthcare',
      motto: 'Leading with Care',
      category: 'institutions',
      sectorLabel: 'Healthcare & Research'
    },
    {
      name: 'Tullow Oil plc',
      fullName: 'Tullow Oil plc',
      motto: 'Energy & Natural Resources',
      category: 'corporate',
      sectorLabel: 'Limited Company'
    },
    {
      name: 'Law Society of Kenya',
      fullName: 'Law Society of Kenya (LSK)',
      motto: 'Justice & Rule of Law',
      category: 'institutions',
      sectorLabel: 'Professional Statutory Body'
    },
    {
      name: 'NOREB',
      fullName: 'North Rift Economic Bloc',
      motto: 'Growing Together',
      category: 'government',
      sectorLabel: 'Regional Economic Bloc'
    },
    {
      name: 'County Govt. of Nandi',
      fullName: 'County Government of Nandi',
      motto: 'The Source of Champions',
      category: 'government',
      sectorLabel: 'County Government'
    },
    {
      name: 'Mercy Corps',
      fullName: 'Mercy Corps',
      motto: 'Global Humanitarian Agency',
      category: 'ngo',
      sectorLabel: 'International NGO'
    },
    {
      name: 'Moi University',
      fullName: 'Moi University',
      motto: 'Foundation of Knowledge',
      category: 'institutions',
      sectorLabel: 'Higher Education'
    },
    {
      name: 'EADD · ILRI & ABS',
      fullName: 'East Africa Dairy Development (with ILRI & ABS)',
      motto: 'Regional Agribusiness Consortium',
      category: 'ngo',
      sectorLabel: 'Development & Research'
    },
    {
      name: 'NPI-Africa',
      fullName: 'Nairobi Peace Initiative – Africa',
      motto: 'A Peace Resource Organisation',
      category: 'ngo',
      sectorLabel: 'Peacebuilding NGO'
    },
    {
      name: 'RWPL',
      fullName: 'Rural Women Peace Link',
      motto: 'Grassroots Peace & Advocacy',
      category: 'ngo',
      sectorLabel: 'Civil Society Organization'
    },
    {
      name: 'EATI Kenya',
      fullName: 'Eldoret Aviation Training Institute',
      motto: 'The Sky is No Limit...',
      category: 'corporate',
      sectorLabel: 'Aviation & Technical Training'
    },
    {
      name: 'CITAM',
      fullName: 'Christ Is The Answer Ministries',
      motto: 'National Faith Institution',
      category: 'institutions',
      sectorLabel: 'Faith & Community'
    },
    {
      name: 'International Vision Centre',
      fullName: 'International Vision Centre',
      motto: 'Community & Ministry Impact',
      category: 'institutions',
      sectorLabel: 'Faith & Community'
    }
  ]
};
