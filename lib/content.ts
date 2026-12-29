import type { Language } from '@/lib/i18n'

export type ServiceId =
  | 'litigation'
  | 'advisory'
  | 'contracts'
  | 'business'
  | 'due-diligence'
  | 'dispute-resolution'

export type ServiceCopy = {
  id: ServiceId
  title: string
  description: string
}

export const featuredServiceIds: readonly ServiceId[] = [
  'litigation',
  'advisory',
  'contracts',
  'business',
]

export type ChannelId =
  | 'phone'
  | 'whatsapp'
  | 'email'
  | 'youtube'
  | 'tiktok'
  | 'facebook'
  | 'telegram'

export type InsightArticle = {
  id: string
  heading: string
  body: string
}

export type FaqItem = {
  id: string
  question: string
  answer: string
}

export type Dictionary = {
  brand: {
    name: string
    sub: string
    legalName: string
    tagline: string
  }
  skipToContent: string
  nav: {
    home: string
    about: string
    services: string
    insights: string
    contact: string
  }
  menu: {
    open: string
    close: string
    primaryLabel: string
    mobileLabel: string
  }
  language: {
    label: string
    options: Record<Language, { short: string; switch: string }>
  }
  hero: {
    eyebrow: string
    contents: string
    title: string
    intro: string
    primary: string
    secondary: string
    plate: {
      wordmark: string
      caption: string
      alt: string
    }
  }
  profile: {
    eyebrow: string
    heading: string
    text: string
    action: string
  }
  services: {
    eyebrow: string
    heading: string
    all: string
    learnMore: string
    items: ServiceCopy[]
  }
  insights: {
    eyebrow: string
    heading: string
    text: string
    action: string
  }
  contact: {
    eyebrow: string
    heading: string
    text: string
    action: string
  }
  channels: {
    methodsHeading: string
    socialHeading: string
    newTab: string
    labels: Record<ChannelId, string>
  }
  footer: {
    explore: string
    services: string
    follow: string
  }
  about: {
    hero: {
      eyebrow: string
      title: string
      altTitle: string
      lead: string
    }
    education: {
      eyebrow: string
      heading: string
      items: { id: string; degree: string; institution: string }[]
    }
    experience: {
      eyebrow: string
      heading: string
      items: { id: string; title: string }[]
    }
    secondaryAction: string
  }
  pages: {
    services: {
      eyebrow: string
      title: string
      lead: string
      action: string
    }
    insights: {
      eyebrow: string
      title: string
      lead: string
      articles: InsightArticle[]
      faq: {
        eyebrow: string
        heading: string
        items: FaqItem[]
      }
    }
    contact: {
      eyebrow: string
      title: string
      lead: string
      form: {
        title: string
        fields: {
          name: string
          contact: string
          service: string
          message: string
        }
        servicePlaceholder: string
        serviceOptions: { id: string; label: string }[]
        messageHint: string
        notice: string
        submit: string
        handoffHint: string
        handoff: {
          status: string
          error: string
        }
        errors: {
          name: string
          contact: string
          message: string
        }
      }
    }
  }
}

const en: Dictionary = {
  brand: {
    name: 'NEGARIT',
    sub: 'Legal Service',
    legalName: 'NEGARIT Legal Service',
    tagline: 'A starting point for professional legal support.',
  },
  skipToContent: 'Skip to content',
  nav: {
    home: 'Home',
    about: 'About',
    services: 'Legal Services',
    insights: 'Legal Insights & FAQ',
    contact: 'Contact',
  },
  menu: {
    open: 'Open menu',
    close: 'Close menu',
    primaryLabel: 'Primary',
    mobileLabel: 'Mobile',
  },
  language: {
    label: 'Language',
    options: {
      en: { short: 'EN', switch: 'Switch to English' },
      am: { short: 'አማርኛ', switch: 'Switch to Amharic' },
    },
  },
  hero: {
    eyebrow: 'NEGARIT Legal Service',
      contents: 'On this page',
    title: 'Legal support with clarity and purpose',
    intro:
      'NEGARIT Legal Service provides a starting point for individuals and businesses seeking professional legal support. Explore the service areas, learn about the professional behind NEGARIT, or get in touch to discuss an initial inquiry.',
    primary: 'Contact NEGARIT',
    secondary: 'Explore legal services',
    plate: {
      wordmark: 'ነጋሪት',
      caption: 'NEGARIT Legal Service',
      alt: 'The NEGARIT Legal Service emblem: a balance scale inside a black circle outlined in orange.',
    },
  },
  profile: {
    eyebrow: 'The professional',
    heading: 'Meet Mohammed Mebrat Endris',
    text: 'Mohammed is the professional behind NEGARIT Legal Service. Learn more about his professional background and the work that informs his practice.',
    action: 'About Mohammed',
  },
  // Service descriptions summarize services reported by the client: confirm scope and authorization before publication.
  services: {
    eyebrow: 'Service areas',
    heading: 'Legal services',
    all: 'View all legal services',
    learnMore: 'Learn more',
    items: [
      {
        id: 'litigation',
        title: 'Litigation and representation',
        description:
          'Support with court filings, hearing preparation and representation in legal proceedings, subject to the professional’s authorization.',
      },
      {
        id: 'advisory',
        title: 'Legal advisory and consultancy',
        description:
          'Legal opinions and consultations on questions involving civil, family, succession, labor, commercial, tax and other matters within the professional’s authorized scope.',
      },
      {
        id: 'contracts',
        title: 'Contracts and legal documentation',
        description:
          'Drafting and review of agreements and documents, including commercial contracts, leases, wills, powers of attorney and settlement deeds.',
      },
      {
        id: 'business',
        title: 'Business and corporate legal support',
        description:
          'Assistance with documents for business formation, restructuring and dissolution, including memoranda and articles of association.',
      },
      {
        id: 'due-diligence',
        title: 'Legal due diligence',
        description:
          'Review of relevant records concerning property titles, business registrations, encumbrances and pending litigation before a proposed transaction.',
      },
      {
        id: 'dispute-resolution',
        title: 'Alternative dispute resolution',
        description:
          'Support relating to arbitration, mediation and conciliation, subject to the nature of the matter and applicable authorization.',
      },
    ],
  },
  insights: {
    eyebrow: 'Insights & FAQ',
    heading: 'Legal insights and frequently asked questions',
    text: 'Find concise explanations of common questions and practical ways to prepare for an initial legal inquiry.',
    action: 'Explore insights and FAQ',
  },
  contact: {
    eyebrow: 'Next step',
    heading: 'Have a general inquiry?',
    text: 'Contact NEGARIT to discuss the next step.',
    action: 'Contact NEGARIT',
  },
  channels: {
    methodsHeading: 'Direct contact methods',
    socialHeading: 'Social links',
    newTab: 'Opens in a new tab',
    labels: {
      phone: 'Phone',
      whatsapp: 'WhatsApp',
      email: 'Email',
      youtube: 'YouTube',
      tiktok: 'TikTok',
      facebook: 'Facebook',
      telegram: 'Telegram',
    },
  },
  footer: {
    explore: 'Explore',
    services: 'Services',
    follow: 'Follow',
  },
  // Drafted from client-reported details: confirm degree names, role titles and institution names before publication.
  about: {
    hero: {
      eyebrow: 'About NEGARIT',
      title: 'Mohammed Mebrat Endris',
      altTitle: 'መሃመድ መብራት እንድሪስ',
      lead: 'NEGARIT Legal Service is the professional brand of Mohammed Mebrat Endris. His background includes legal practice, prosecution and legal research.',
    },
    education: {
      eyebrow: 'Academic background',
      heading: 'Education',
      items: [
        {
          id: 'llb',
          degree: 'LLB',
          institution: 'Haramaya University',
        },
        {
          id: 'ma-federal-studies',
          degree: 'MA in Federal Studies',
          institution: 'Addis Ababa University',
        },
      ],
    },
    experience: {
      eyebrow: 'Career & practice',
      heading: 'Professional experience',
      items: [
        { id: 'justice-office', title: 'Head of a justice office in Argoba woreda' },
        { id: 'public-prosecutor', title: 'Public prosecutor' },
        {
          id: 'legal-researcher',
          title: 'Higher legal researcher in the Council of Constitutional Inquiries',
        },
        { id: 'private-practice', title: 'Ten years in private legal practice' },
      ],
    },
    secondaryAction: 'Explore legal services',
  },
  pages: {
    services: {
      eyebrow: 'Service areas',
      title: 'Legal services',
      lead: 'Explore the areas of legal support below. Contact NEGARIT with a general inquiry to discuss the scope of assistance available for your matter.',
      action: 'Discuss a general inquiry',
    },
    // Educational drafts: obtain client approval of the copy before publication.
    insights: {
      eyebrow: 'Insights & FAQ',
      title: 'Legal insights & FAQ',
      lead: 'General information to help you prepare for a legal inquiry. These materials are educational and do not provide advice about your individual circumstances.',
      articles: [
        {
          id: 'preparing-for-an-initial-inquiry',
          heading: 'Preparing for an initial inquiry',
          body: 'Consider what you want to understand, the broad type of matter involved and any important dates you already know. Keep your first message general. Ask how to share further information through an appropriate channel if the inquiry progresses.',
        },
        {
          id: 'reviewing-a-contract',
          heading: 'Reviewing a contract',
          body: 'Before discussing a contract, identify the parties, the purpose of the agreement and the questions you want clarified. Note any sections that are difficult to understand. Avoid sending the document through the website’s basic inquiry form.',
        },
      ],
      faq: {
        eyebrow: 'FAQ',
        heading: 'Frequently asked questions',
        items: [
          {
            id: 'initial-inquiry',
            question: 'How do I make an initial inquiry?',
            answer:
              'Use an available contact method or the general inquiry form. Briefly describe the type of support you are seeking without including confidential details.',
          },
          {
            id: 'first-message',
            question: 'What should I include in my first message?',
            answer:
              'Provide a way to reach you, the general service area and a short description of your question. Do not include identity documents or sensitive case information.',
          },
          {
            id: 'professional-relationship',
            question: 'Does submitting the form create a professional relationship?',
            answer:
              'No. Sending an inquiry does not establish an attorney-client relationship. Any engagement must be discussed and agreed separately.',
          },
          {
            id: 'upload-documents',
            question: 'Can I upload documents?',
            answer:
              'The basic form does not accept documents. Ask about an appropriate way to share information if further review is needed.',
          },
        ],
      },
    },
    // Contact copy and the inquiry handoff messages are drafts pending Mohammed’s confirmation.
    contact: {
      eyebrow: 'Contact',
      title: 'Contact NEGARIT',
      lead: 'For a general inquiry, use one of the available contact methods or prepare a message below.',
      form: {
        title: 'General inquiry',
        fields: {
          name: 'Name',
          contact: 'Email or phone',
          service: 'Service area (optional)',
          message: 'General message',
        },
        servicePlaceholder: 'Select a service area',
        serviceOptions: [
          { id: 'advisory', label: 'Legal advisory' },
          { id: 'litigation', label: 'Litigation and representation' },
          { id: 'contracts', label: 'Contracts and documentation' },
          { id: 'business', label: 'Business legal support' },
          { id: 'due-diligence', label: 'Legal due diligence' },
          { id: 'dispute-resolution', label: 'Alternative dispute resolution' },
          { id: 'other', label: 'Other' },
        ],
        messageHint:
          'Briefly describe the type of support you are seeking. Do not include confidential details, identity documents or sensitive case information.',
        notice: 'Submitting an inquiry does not establish an attorney-client relationship.',
        submit: 'Open email app',
        handoffHint:
          'This opens your email app with your message prepared. You send it from your email app.',
        handoff: {
          status:
            'Your email app should now open with your message prepared. Send it from your email app to complete your inquiry.',
          error:
            'Your email app could not be opened automatically. Use the email link below or write to mohammedmebrat@gmail.com.',
        },
        errors: {
          name: 'Please enter your name.',
          contact: 'Please enter an email address or phone number.',
          message: 'Please enter a short message.',
        },
      },
    },
  },
}

const am: Dictionary = {
  brand: {
    name: 'ነጋሪት',
    sub: 'የህግ አገልግሎት',
    legalName: 'ነጋሪት የህግ አገልግሎት',
    tagline: 'ለሙያዊ የህግ ድጋፍ መነሻ።',
  },
  skipToContent: 'ወደ ዋና ይዘት ይሂዱ',
  nav: {
    home: 'መነሻ',
    about: 'ስለ ነጋሪት',
    services: 'የህግ አገልግሎቶች',
    insights: 'የህግ ግንዛቤና ጥያቄዎች',
    contact: 'አግኙን',
  },
  menu: {
    open: 'ምናሌ ክፈት',
    close: 'ምናሌ ዝጋ',
    primaryLabel: 'ዋና ምናሌ',
    mobileLabel: 'ሞባይል ምናሌ',
  },
  language: {
    label: 'ቋንቋ',
    options: {
      en: { short: 'EN', switch: 'ወደ እንግሊዝኛ ይቀይሩ' },
      am: { short: 'አማርኛ', switch: 'ወደ አማርኛ ይቀይሩ' },
    },
  },
  hero: {
    eyebrow: 'ነጋሪት የህግ አገልግሎት',
      contents: 'በዚህ ገጽ',
    title: 'በግልጽነትና በታሰበ ግብ የህግ ድጋፍ',
    intro:
      'ነጋሪት የህግ አገልግሎት ሙያዊ የህግ ድጋፍ ለሚፈልጉ ግለሰቦችና ንግዶች መነሻ ነጥብ ይሰጣል። የአገልግሎት መስኮቹን ይመልከቱ፣ ከነጋሪት ጀርባ ስላለው ባለሙያ ይወቁ፣ ወይም ስለ መጀመሪያ ጥያቄዎ ለመወያየት ያግኙን።',
    primary: 'ነጋሪትን ያግኙ',
    secondary: 'የህግ አገልግሎቶችን ይመልከቱ',
    plate: {
      wordmark: 'ነጋሪት',
      caption: 'የህግ አገልግሎት',
      alt: 'የነጋሪት የህግ አገልግሎት አርማ፡ በብርቱካናማ ማዕቀፍ በተከበበ ጥቁር ክብ ውስጥ የሚገኝ የሚዛን ሚዛን።',
    },
  },
  profile: {
    eyebrow: 'ባለሙያው',
    heading: 'ከመሃመድ መብራት እንድሪስ ጋር ይተዋወቁ',
    text: 'መሃመድ ከነጋሪት የህግ አገልግሎት ጀርባ ያለው ባለሙያ ነው። ስለ ሙያዊ ታሪኩና ስራውን ስለሚመራው ልምድ የበለጠ ይወቁ።',
    action: 'ስለ መሃመድ',
  },
  services: {
    eyebrow: 'የአገልግሎት መስኮች',
    heading: 'የህግ አገልግሎቶች',
    all: 'ሁሉንም የህግ አገልግሎቶች ይመልከቱ',
    learnMore: 'ተጨማሪ ይወቁ',
    items: [
      {
        id: 'litigation',
        title: 'ክስና ውክልና',
        description: 'በሙያዊ ፈቃድ ወሰን ውስጥ በፍርድ ቤት ሰነዶች፣ በችሎት ዝግጅትና በውክልና ላይ ድጋፍ።',
      },
      {
        id: 'advisory',
        title: 'የህግ ምክር',
        description:
          'በፍትሐ ብሔር፣ በቤተሰብ፣ በውርስ፣ በሥራ፣ በንግድና በግብር ጉዳዮች ላይ በፈቃድ ወሰን ውስጥ ምክር።',
      },
      {
        id: 'contracts',
        title: 'ውሎችና የህግ ሰነዶች',
        description:
          'የንግድ ውሎችን፣ የኪራይ ውሎችን፣ ኑዛዜዎችን፣ የውክልናና የስምምነት ሰነዶችን ማዘጋጀትና መገምገም።',
      },
      {
        id: 'business',
        title: 'የንግድና የድርጅት ህግ ድጋፍ',
        description: 'ለንግድ ምስረታ፣ ለመልሶ ማደራጀትና ለመፍረስ የሚያገለግሉ ሰነዶችን ማዘጋጀት።',
      },
      {
        id: 'due-diligence',
        title: 'የህግ ማጣራት',
        description:
          'ከግብይት በፊት የንብረት ይዞታ፣ የንግድ ምዝገባ፣ የመብት ገደቦችና በመታየት ላይ ያሉ ክርክሮችን የሚመለከቱ ሰነዶችን መገምገም።',
      },
      {
        id: 'dispute-resolution',
        title: 'አማራጭ የክርክር መፍትሔ',
        description:
          'እንደ ጉዳዩና እንደ ሙያዊ ፈቃዱ ከግልግል፣ ከሽምግልናና ከእርቅ ሂደቶች ጋር የተያያዘ ድጋፍ።',
      },
    ],
  },
  insights: {
    eyebrow: 'ግንዛቤና ጥያቄ',
    heading: 'የህግ ግንዛቤዎችና ተደጋጋሚ ጥያቄዎች',
    text: 'የተለመዱ ጥያቄዎችን አጭር ማብራሪያዎችንና ለመጀመሪያ የህግ ጥያቄ እንዴት መዘጋጀት እንደሚቻል ተግባራዊ መንገዶችን ያግኙ።',
    action: 'ግንዛቤዎችንና ጥያቄዎችን ይመልከቱ',
  },
  contact: {
    eyebrow: 'ቀጣዩ እርምጃ',
    heading: 'አጠቃላይ ጥያቄ አለዎት?',
    text: 'ቀጣዩን እርምጃ ለመወያየት ነጋሪትን ያግኙ።',
    action: 'ነጋሪትን ያግኙ',
  },
  channels: {
    methodsHeading: 'የቀጥታ መገናኛ መንገዶች',
    socialHeading: 'የማህበራዊ ሚዲያ አገናኞች',
    newTab: 'በአዲስ ትር ይከፈታል',
    labels: {
      phone: 'ስልክ',
      whatsapp: 'ዋትስአፕ',
      email: 'ኢሜይል',
      youtube: 'ዩቲዩብ',
      tiktok: 'ቲክቶክ',
      facebook: 'ፌስቡክ',
      telegram: 'ቴሌግራም',
    },
  },
  footer: {
    explore: 'ያስሱ',
    services: 'አገልግሎቶች',
    follow: 'ይከተሉን',
  },
  // Amharic draft translation awaiting client review. Name spelling follows the client-supplied form (መሃመድ) pending confirmation of official spelling.
  about: {
    hero: {
      eyebrow: 'ስለ ነጋሪት',
      title: 'መሃመድ መብራት እንድሪስ',
      altTitle: 'Mohammed Mebrat Endris',
      lead: 'ነጋሪት የህግ አገልግሎት የመሃመድ መብራት እንድሪስ ሙያዊ መጠሪያ ነው። ሙያዊ ልምዳቸው የህግ ስራን፣ የዓቃቤ ህግ ስራንና የህግ ምርምርን ያካትታል።',
    },
    education: {
      eyebrow: 'የትምህርት መሰረት',
      heading: 'ትምህርት',
      items: [
        {
          id: 'llb',
          degree: 'የህግ የመጀመሪያ ዲግሪ (LLB)',
          institution: 'ሐረማያ ዩኒቨርሲቲ',
        },
        {
          id: 'ma-federal-studies',
          degree: 'በፌዴራል ጥናት የማስተርስ ዲግሪ (MA)',
          institution: 'አዲስ አበባ ዩኒቨርሲቲ',
        },
      ],
    },
    experience: {
      eyebrow: 'ስራና ሙያ',
      heading: 'የሙያ ልምድ',
      items: [
        { id: 'justice-office', title: 'በአርጎባ ወረዳ የፍትህ ጽህፈት ቤት ኃላፊ' },
        { id: 'public-prosecutor', title: 'ዓቃቤ ህግ' },
        {
          id: 'legal-researcher',
          title: 'በህገ መንግስት ጉዳዮች ምክር ቤት ከፍተኛ የህግ ተመራማሪ',
        },
        { id: 'private-practice', title: 'በግል የህግ ልምምድ አስር ዓመት' },
      ],
    },
    secondaryAction: 'የህግ አገልግሎቶችን ይመልከቱ',
  },
  pages: {
    services: {
      eyebrow: 'የአገልግሎት መስኮች',
      title: 'የህግ አገልግሎቶች',
      lead: 'ከዚህ በታች ያሉትን የህግ ድጋፍ ዘርፎች ይመልከቱ። በጉዳይዎ ሊሰጥ ስለሚችለው ድጋፍ ለመወያየት ነጋሪትን ያግኙ።',
      action: 'አጠቃላይ ጥያቄ ያቅርቡ',
    },
    // የአማርኛ ረቂቅ ትርጉም፡ ከመታተሙ በፊት የደንበኛው ማረጋገጫ ያስፈልጋል።
    insights: {
      eyebrow: 'ግንዛቤና ጥያቄ',
      title: 'የህግ ግንዛቤና ተደጋጋሚ ጥያቄዎች',
      lead: 'ለህግ ጥያቄ እንዲዘጋጁ የሚረዳ አጠቃላይ መረጃ። ይህ ይዘት ለትምህርት የቀረበ ሲሆን ለግል ጉዳይዎ የህግ ምክር አይሰጥም።',
      articles: [
        {
          id: 'preparing-for-an-initial-inquiry',
          heading: 'ለመጀመሪያ ጥያቄ መዘጋጀት',
          body: 'ማወቅ የሚፈልጉትን፣ የጉዳዩን አጠቃላይ ዓይነትና የሚያውቋቸውን አስፈላጊ ቀናት ያስቡ። የመጀመሪያ መልዕክትዎን አጠቃላይ ያድርጉ። ጉዳዩ ከቀጠለ ተጨማሪ መረጃ በምን መንገድ ማጋራት እንደሚቻል ይጠይቁ።',
        },
        {
          id: 'reviewing-a-contract',
          heading: 'ውል ለመወያየት መዘጋጀት',
          body: 'ውል ለመወያየት ከመቅረብዎ በፊት ተዋዋዮቹን፣ የውሉን ዓላማና ግልጽ እንዲሆኑልዎ የሚፈልጉትን ጥያቄዎች ይለዩ። ለመረዳት የሚከብዱ ክፍሎችን ይመዝግቡ። ሰነዱን በድረ ገጹ የጥያቄ ቅጽ አይላኩ።',
        },
      ],
      faq: {
        eyebrow: 'FAQ',
        heading: 'ተደጋጋሚ ጥያቄዎች',
        items: [
          {
            id: 'initial-inquiry',
            question: 'የመጀመሪያ ጥያቄዬን እንዴት ማቅረብ እችላለሁ?',
            answer:
              'ያለውን የመገናኛ መንገድ ወይም አጠቃላይ የጥያቄ ቅጹን ይጠቀሙ። ሚስጥራዊ ዝርዝሮችን ሳያካትቱ የሚፈልጉትን ድጋፍ በአጭሩ ይግለጹ።',
          },
          {
            id: 'first-message',
            question: 'በመጀመሪያ መልዕክቴ ምን ላካትት?',
            answer:
              'የመገናኛ መንገድ፣ አጠቃላይ የአገልግሎት ዘርፍና አጭር ጥያቄ ያቅርቡ። የመታወቂያ ሰነዶችን ወይም ስሱ የጉዳይ መረጃዎችን አያካትቱ።',
          },
          {
            id: 'professional-relationship',
            question: 'ቅጹን መላክ የጠበቃና ደንበኛ ግንኙነት ይፈጥራል?',
            answer:
              'አይ። ጥያቄ መላክ የጠበቃና ደንበኛ ግንኙነት አይፈጥርም። የሙያ አገልግሎት ስምምነት ለብቻው መወያየትና መስማማት ያስፈልጋል።',
          },
          {
            id: 'upload-documents',
            question: 'ሰነዶችን መላክ እችላለሁ?',
            answer:
              'መሰረታዊው ቅጽ ሰነዶችን አይቀበልም። ተጨማሪ ግምገማ ካስፈለገ መረጃ ለማጋራት ተገቢውን መንገድ ይጠይቁ።',
          },
        ],
      },
    },
    // የአማርኛ ረቂቅ ትርጉም፡ ከመታተሙ በፊት የደንበኛው ማረጋገጫ ያስፈልጋል።
    contact: {
      eyebrow: 'አግኙን',
      title: 'ነጋሪትን ያግኙ',
      lead: 'ለአጠቃላይ ጥያቄ ካሉት የመገናኛ መንገዶች አንዱን ይጠቀሙ ወይም ከታች መልዕክት ያዘጋጁ።',
      form: {
        title: 'አጠቃላይ ጥያቄ',
        fields: {
          name: 'ስም',
          contact: 'ኢሜይል ወይም ስልክ',
          service: 'የአገልግሎት ዘርፍ (አማራጭ)',
          message: 'አጠቃላይ መልዕክት',
        },
        servicePlaceholder: 'የአገልግሎት ዘርፍ ይምረጡ',
        serviceOptions: [
          { id: 'advisory', label: 'የህግ ምክር' },
          { id: 'litigation', label: 'ክስና ውክልና' },
          { id: 'contracts', label: 'ውሎችና የህግ ሰነዶች' },
          { id: 'business', label: 'የንግድና የድርጅት ህግ ድጋፍ' },
          { id: 'due-diligence', label: 'የህግ ማጣራት' },
          { id: 'dispute-resolution', label: 'አማራጭ የክርክር መፍትሔ' },
          { id: 'other', label: 'ሌላ' },
        ],
        messageHint:
          'የሚፈልጉትን ድጋፍ በአጭሩ ይግለጹ። ሚስጥራዊ ዝርዝሮችን፣ የመታወቂያ ሰነዶችን ወይም ስሱ የጉዳይ መረጃዎችን አያካትቱ።',
        notice: 'ጥያቄ መላክ የጠበቃና ደንበኛ ግንኙነት አይፈጥርም።',
        submit: 'የኢሜይል መተግበሪያ ክፈት',
        handoffHint:
          'ይህ የኢሜይል መተግበሪያዎን ከተዘጋጀ መልዕክት ጋር ይከፍታል። መልዕክቱን ከኢሜይል መተግበሪያዎ ይላኩት።',
        handoff: {
          status:
            'የኢሜይል መተግበሪያዎ ከተዘጋጀ መልዕክት ጋር መከፈት አለበት። ጥያቄዎን ለማጠናቀቅ መልዕክቱን ከኢሜይል መተግበሪያዎ ይላኩት።',
          error:
            'የኢሜይል መተግበሪያው በራስ-ሰር ሊከፈት አልቻለም። ከታች ያለውን የኢሜይል አገናኝ ይጠቀሙ ወይም ወደ mohammedmebrat@gmail.com ይጻፉ።',
        },
        errors: {
          name: 'እባክዎ ስምዎን ያስገቡ።',
          contact: 'እባክዎ ኢሜይል ወይም ስልክ ቁጥር ያስገቡ።',
          message: 'እባክዎ አጭር መልዕክት ያስገቡ።',
        },
      },
    },
  },
}

export const dictionaries: Record<Language, Dictionary> = { en, am }
