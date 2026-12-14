// Content of purplehopenigeria.org, extracted verbatim from the live build (14 Dec 2026).
// Edit text here; components only lay it out.

export const org = {
  "intro": "A non profit and non governmental association working with women, children, and youth affected by Hansen’s disease in Southern Nigeria.",
  "email": "office@purplehopenigeria.org",
  "phone": "070-8790-5965",
  "phoneIntl": "+234 708 790 5965",
  "address": "2/6 Godwin Omonua Street, Ire Akarie Estate, Isolo, Lagos State, Nigeria",
  "founded": "10 October 2018",
  "chaptersList": "Lagos, Imo, Enugu, Abia, and Ebonyi States",
  "hours": [
    {
      "days": "Monday – Friday",
      "time": "09:00 am – 05:00 pm"
    },
    {
      "days": "Saturday – Sunday",
      "time": "Closed"
    }
  ]
} as const;

export const nav = {
  "primary": [
    {
      "label": "Who We Are",
      "href": "/who-we-are",
      "children": [
        {
          "label": "Our Story",
          "href": "/who-we-are/our-story"
        },
        {
          "label": "Mission",
          "href": "/who-we-are/mission"
        },
        {
          "label": "Vision",
          "href": "/who-we-are/vision"
        },
        {
          "label": "Core Values",
          "href": "/who-we-are/core-values"
        },
        {
          "label": "Leadership",
          "href": "/who-we-are/leadership"
        },
        {
          "label": "Governance",
          "href": "/who-we-are/governance"
        },
        {
          "label": "Transparency",
          "href": "/who-we-are/transparency"
        }
      ]
    },
    {
      "label": "Programs",
      "href": "/what-we-do/programs"
    },
    {
      "label": "Projects",
      "href": "/what-we-do/projects"
    },
    {
      "label": "Impact",
      "href": "/what-we-do/impact"
    },
    {
      "label": "Gallery",
      "href": "/what-we-do/gallery"
    },
    {
      "label": "Latest",
      "href": "/latest"
    }
  ],
  "utility": {
    "label": "Contact",
    "href": "/contact"
  },
  "cta": {
    "label": "Donate",
    "href": "/donate"
  }
} as const;

export const hero = {
  "kicker": "Women & children affected by Hansen’s disease",
  "titleA": "Restoring",
  "titleB": "dignity.",
  "sub": "of women and children affected by Hansen’s disease.",
  "body": "A non profit and non governmental association working with women, children, and youth affected by Hansen’s disease in Southern Nigeria.",
  "primaryCta": {
    "label": "Support the mission",
    "href": "/donate"
  },
  "secondaryCta": {
    "label": "Explore our work"
  },
  "scrollHint": "Scroll to begin",
  "chips": [
    "Education support",
    "Health advocacy",
    "Vocational training",
    "Social inclusion"
  ]
} as const;

export const ribbon = [
  "Education support",
  "Health advocacy",
  "Skills training",
  "Community reintegration",
  "Vocational training",
  "Social inclusion",
  "Mentorship"
] as const;

export const missionQuote = {
  "kicker": "Our mission",
  "statement": "Our mission is to restore hope and improve quality of life for women and children affected by Hansen’s disease through socio economic empowerment, advocacy, capacity building, and access to essential support services that promote dignity, resilience and independence.",
  "attribution": "“Purple Hope is all about restoring hope.”",
  "attributionRole": "National Coordinator"
} as const;

export const overview = {
  "kicker": "Who we are",
  "title": "A grassroots community, led by the women it serves.",
  "body": [
    "Purple Hope is a non-profit, grassroots association of women and children affected by Hansen’s disease in the southern part of Nigeria.",
    "Each state chapter runs women’s self-help and self-care groups that meet weekly, guided by the organisation’s national leadership."
  ],
  "facts": [
    {
      "value": 550,
      "suffix": "",
      "label": "Adult women members"
    },
    {
      "value": 72,
      "suffix": "",
      "label": "Youth members, ages 5 to 20"
    },
    {
      "value": 5,
      "suffix": "",
      "label": "State chapters"
    }
  ]
} as const;

export const whyItMatters = {
  "kicker": "Why our work matters",
  "title": "Hansen’s disease is curable. Stigma is the harder fight.",
  "lede": "The disease can be treated, but discrimination, wrong information and exclusion continue long after cure.",
  "points": [
    {
      "title": "Stigma outlives the disease",
      "body": "People affected by Hansen’s disease face discrimination and stigmatisation rooted in wrong information about the disease."
    },
    {
      "title": "Treatment exists",
      "body": "Hansen’s disease is curable with multidrug therapy. Early treatment prevents disability, and awareness brings people to care sooner."
    },
    {
      "title": "Dignity needs rebuilding",
      "body": "After cure, families still face social and economic exclusion. Education, skills and community support restore independence."
    }
  ]
} as const;

export const programsSummary = {
  "kicker": "What we do",
  "title": "Programs built with, not just for, the community.",
  "lede": "Education support, health advocacy, vocational training and social inclusion programs that build confidence and practical independence.",
  "items": [
    {
      "id": "education",
      "index": "01",
      "title": "Education Support",
      "body": "Child education support that helps children affected by Hansen’s disease return to school and stay in school.",
      "tags": [
        "Child education",
        "School support"
      ]
    },
    {
      "id": "advocacy",
      "index": "02",
      "title": "Health Advocacy",
      "body": "Advocacy and awareness creation on Hansen’s disease, on the radio, in settlements and with decision-makers.",
      "tags": [
        "Awareness",
        "Human rights"
      ]
    },
    {
      "id": "vocational",
      "index": "03",
      "title": "Vocational Training",
      "body": "Skills training and a revolving loan scheme that power the social and economic empowerment of women and youth.",
      "tags": [
        "Skills",
        "Revolving loans"
      ]
    },
    {
      "id": "inclusion",
      "index": "04",
      "title": "Social Inclusion",
      "body": "Community reintegration, mental health counseling, human rights protection and capacity building training.",
      "tags": [
        "Counseling",
        "Reintegration"
      ]
    }
  ]
} as const;

export const reach = {
  "kicker": "Our reach",
  "title": "Small organisation. Deep roots.",
  "lede": "A membership movement of women and children, organised across five states of southern Nigeria.",
  "stats": [
    {
      "value": 550,
      "suffix": "",
      "label": "Adult women members",
      "note": "across all chapters"
    },
    {
      "value": 72,
      "suffix": "",
      "label": "Youth members",
      "note": "ages 5 to 20"
    },
    {
      "value": 5,
      "suffix": "",
      "label": "State chapters",
      "note": "Lagos · Imo · Enugu · Abia · Ebonyi"
    },
    {
      "value": 3,
      "suffix": "",
      "label": "Partner organisations",
      "note": "RedAid Nigeria · Damien Foundation · Sasakawa"
    }
  ]
} as const;

export const chapters = {
  "kicker": "Where we work",
  "title": "Five states. Weekly circles. One community.",
  "lede": "Each state chapter is headed by its executive members, with women’s self-help and self-care groups running weekly, monitored by national leadership every quarter.",
  "chapters": [
    {
      "id": "lagos",
      "state": "Lagos",
      "name": "Lagos Chapter",
      "detail": "National headquarters, Isolo. Weekly self-help and self-care groups.",
      "hq": true
    },
    {
      "id": "imo",
      "state": "Imo",
      "name": "Imo Chapter",
      "detail": "Weekly women’s self-help and self-care groups, monitored quarterly.",
      "states": [
        "Imo"
      ]
    },
    {
      "id": "enugu",
      "state": "Enugu",
      "name": "Enugu Chapter",
      "detail": "Capacity building and leadership training for women in the settlement.",
      "states": [
        "Enugu"
      ]
    },
    {
      "id": "abia",
      "state": "Abia",
      "name": "Abia Chapter",
      "detail": "Weekly groups and community advocacy across the state.",
      "states": [
        "Abia"
      ]
    },
    {
      "id": "ebonyi",
      "state": "Ebonyi",
      "name": "Ebonyi Chapter",
      "detail": "Self-help and self-care groups monitored quarterly by national leadership.",
      "states": [
        "Ebonyi"
      ]
    }
  ]
} as const;

export const approach = {
  "kicker": "How we work",
  "title": "Listen first. Deliver together. Stay for the long term.",
  "steps": [
    {
      "index": "01",
      "title": "Engage",
      "body": "We engage directly with women, children, and families affected by Hansen’s disease to understand their needs, challenges, and goals within their communities."
    },
    {
      "index": "02",
      "title": "Deliver",
      "body": "We deliver education support, health advocacy, vocational training, and social inclusion programs that build confidence and practical independence."
    },
    {
      "index": "03",
      "title": "Follow up",
      "body": "We follow up with mentorship, partnerships, and community development initiatives to ensure long term stability and restored dignity."
    }
  ]
} as const;

export const voices = {
  "kicker": "Community stories",
  "title": "Voices of Purple Hope.",
  "lede": "Hear from women, children, and community partners whose lives have been strengthened through education, advocacy, and empowerment programs led by Purple Hope Women Empowerment Initiative.",
  "items": [
    {
      "quote": "The small start up loan from Purple Hope Women Empowerment Initiative Nigeria helped me start my food business. I now support my family through my own effort.",
      "name": "Revolving loan beneficiary",
      "role": "Women’s self-help group member"
    },
    {
      "quote": "I gained confidence and leadership skills during the capacity building training in Enugu. This strengthened my role as a leader and advocate for the rights of women in our settlement.",
      "name": "Capacity building participant",
      "role": "Enugu Chapter"
    },
    {
      "quote": "Before Purple Hope came into our community, many of us felt forgotten. They helped my children return to school and supported me with vocational training. Today I can provide for my family with dignity.",
      "name": "Program participant",
      "role": "Community member"
    }
  ]
} as const;

export const fieldSection = {
  "kicker": "From the field",
  "title": "The work, up close."
} as const;

export const videoFeature = {
  "kicker": "Watch",
  "title": "Stories that stay with you.",
  "lede": "Field films and community voices, video placeholder awaiting production footage.",
  "duration": "02:41"
} as const;

export const partners = {
  "title": "In collaboration with",
  "note": "Purple Hope collaborates with national and international partners in the fight against Hansen’s disease.",
  "items": [
    "RedAid Nigeria",
    "Damien Foundation Belgium",
    "Sasakawa Health Foundation"
  ]
} as const;

export const volunteerCta = {
  "kicker": "Volunteer",
  "title": "Give time, not just money.",
  "body": "Join the weekly circles, mentor youth members, or lend professional skills to the chapters.",
  "cta": {
    "label": "Become a volunteer",
    "href": "/volunteer"
  }
} as const;

export const donateCta = {
  "kicker": "Donate",
  "title": "Restore dignity with a single act.",
  "body": "Your gift funds education support, health advocacy, skills training and community reintegration for women and children affected by Hansen’s disease.",
  "cta": {
    "label": "Donate now",
    "href": "/donate"
  },
  "secondary": {
    "label": "Bank transfer details",
    "href": "/donate#bank-transfer"
  }
} as const;

export const contactCta = {
  "kicker": "Contact",
  "title": "Start a conversation.",
  "lede": "Reach out to us for support, inquiries, or collaboration."
} as const;

export const footer = {
  "mission": "Restoring dignity, of women and children affected by Hansen’s disease.",
  "columns": [
    {
      "title": "Who We Are",
      "links": [
        {
          "label": "Our Story",
          "href": "/who-we-are/our-story"
        },
        {
          "label": "Mission",
          "href": "/who-we-are/mission"
        },
        {
          "label": "Vision",
          "href": "/who-we-are/vision"
        },
        {
          "label": "Core Values",
          "href": "/who-we-are/core-values"
        },
        {
          "label": "Leadership",
          "href": "/who-we-are/leadership"
        },
        {
          "label": "Governance",
          "href": "/who-we-are/governance"
        },
        {
          "label": "Transparency",
          "href": "/who-we-are/transparency"
        }
      ]
    },
    {
      "title": "What We Do",
      "links": [
        {
          "label": "Programs",
          "href": "/what-we-do/programs"
        },
        {
          "label": "Projects",
          "href": "/what-we-do/projects"
        },
        {
          "label": "Impact",
          "href": "/what-we-do/impact"
        },
        {
          "label": "Gallery",
          "href": "/what-we-do/gallery"
        },
        {
          "label": "Videos",
          "href": "/what-we-do/videos"
        },
        {
          "label": "Downloads",
          "href": "/what-we-do/downloads"
        }
      ]
    },
    {
      "title": "Engage",
      "links": [
        {
          "label": "Donate",
          "href": "/donate"
        },
        {
          "label": "Volunteer",
          "href": "/volunteer"
        },
        {
          "label": "Latest",
          "href": "/latest"
        },
        {
          "label": "Contact",
          "href": "/contact"
        },
        {
          "label": "Search",
          "href": "/search"
        }
      ]
    }
  ],
  "legal": [
    {
      "label": "Privacy Policy",
      "href": "/privacy"
    },
    {
      "label": "Terms",
      "href": "/terms"
    }
  ],
  "copyright": `© ${new Date().getFullYear()} Purple Hope Women Empowerment Initiative Nigeria`
} as const;

export const brandMark = {
  "markName": "The Dove of Hope",
  "markMeaning": "A white dove carrying an olive branch, the symbol of hope restored. The dove stands for peace and dignity returning to women and children affected by Hansen’s disease; the branch is the new beginning each member works toward.",
  "acronym": "PHWEIN",
  "acronymFull": "Purple Hope Women Empowerment Initiative Nigeria"
} as const;

export const whoWeAre = {
  "kicker": "Who we are",
  "title": "A community that leads itself.",
  "lede": "Purple Hope Women Empowerment Initiative Nigeria is a non profit and non governmental association working with women, children, and youth affected by Hansen’s disease in Southern Nigeria. Established on 10 October 2018, the organisation exists to protect dignity, promote rights, and support social inclusion among persons affected by Hansen’s disease to reduce stigma and discrimination.",
  "body": [
    "We operate as a grassroots association led by affected persons, with active state chapters in Lagos, Imo, Enugu, Abia, and Ebonyi States. Our work focuses on advocacy and awareness campaigns; educational support for children and adults; mental health counselling; social enterprise initiatives; human rights protection; socio-economic empowerment; and the formation and strengthening of self-help groups.",
    "Since inception, Purple Hope has supported members to take leadership roles, engage communities, and participate fully in social and economic life."
  ],
  "pages": [
    {
      "href": "/who-we-are/our-story",
      "title": "Our Story",
      "desc": "How a grassroots association of women became a movement across five states."
    },
    {
      "href": "/who-we-are/mission",
      "title": "Mission",
      "desc": "Education assistance, health advocacy, skills training, community reintegration."
    },
    {
      "href": "/who-we-are/vision",
      "title": "Vision",
      "desc": "Long-term stability and restored dignity for every member."
    },
    {
      "href": "/who-we-are/core-values",
      "title": "Core Values",
      "desc": "The principles that shape every weekly circle and every program."
    },
    {
      "href": "/who-we-are/leadership",
      "title": "Leadership",
      "desc": "National leadership and the chapter executives who guide the work."
    },
    {
      "href": "/who-we-are/governance",
      "title": "Governance",
      "desc": "How chapters, executives and quarterly monitoring keep us accountable."
    },
    {
      "href": "/who-we-are/transparency",
      "title": "Transparency",
      "desc": "Our partners, our structure, and the documents we publish."
    }
  ]
} as const;

export const ourStory = {
  "kicker": "Our story",
  "title": "Born from lived experience.",
  "lede": "Purple Hope began where its work still lives, inside the community of women and children affected by Hansen’s disease.",
  "milestones": [
    {
      "index": "01",
      "title": "A grassroots beginning",
      "body": "Purple Hope grew as a non-profit, grassroots association of women and children affected by Hansen’s disease in the southern part of Nigeria, an organisation of the community, not just for it."
    },
    {
      "index": "02",
      "title": "Five state chapters",
      "body": "Founded on 10 October 2018, the association organised into five state chapters: Lagos, Imo, Enugu, Abia, and Ebonyi States. Each is headed by its own executive members, with the national headquarters in Isolo, Lagos."
    },
    {
      "index": "03",
      "title": "Weekly circles",
      "body": "Women’s self-help and self-care groups began meeting weekly in every chapter, a rhythm of mutual support that national leadership monitors every quarter."
    },
    {
      "index": "04",
      "title": "Economic empowerment",
      "body": "A revolving loan scheme and skills training opened paths to income: members started small businesses and began providing for their families through their own effort."
    },
    {
      "index": "05",
      "title": "A public voice",
      "body": "The organisation took advocacy and awareness creation on Hansen’s disease to the radio and into decision-makers’ offices, while capacity building training raised new women leaders inside the settlements."
    }
  ],
  "quote": {
    "text": "Purple Hope is all about restoring hope.",
    "role": "National Coordinator"
  }
} as const;

export const mission = {
  "kicker": "Mission",
  "title": "What we are here to do.",
  "statement": "Our mission is to restore hope and improve quality of life for women and children affected by Hansen’s disease through socio economic empowerment, advocacy, capacity building, and access to essential support services that promote dignity, resilience and independence.",
  "pillars": [
    {
      "title": "Education assistance",
      "body": "Child education support that helps children affected by Hansen’s disease return to school and stay in school."
    },
    {
      "title": "Health advocacy",
      "body": "Advocacy and awareness creation on Hansen’s disease, human rights protection and mental health counseling."
    },
    {
      "title": "Skills training",
      "body": "Vocational training and a revolving loan scheme for the social and economic empowerment of women and youth."
    },
    {
      "title": "Community reintegration",
      "body": "Community reintegration programs and capacity building training that restore belonging and leadership."
    }
  ],
  "howTitle": "How the mission becomes work"
} as const;

export const vision = {
  "kicker": "Vision",
  "title": "The future we are working toward.",
  "statement": "Our vision is to build a society where the human rights, dignity and voices of all people affected by Hansen’s disease are fully respected and protected, especially the women and children to enable them thrive and participate meaningfully in community life.",
  "body": "We work so that no member of our community is defined by the disease: children learn, women earn, and families belong fully to the communities around them.",
  "outcomes": [
    {
      "title": "Children in school",
      "body": "Children who had left the classroom return, supported to stay and complete their education."
    },
    {
      "title": "Women providing with dignity",
      "body": "Mothers run their own small businesses through skills training and the revolving loan scheme."
    },
    {
      "title": "Leaders in the settlement",
      "body": "Trained women advocate for the rights of their communities, in the settlement and beyond."
    }
  ]
} as const;

export const coreValues = {
  "kicker": "Core values",
  "title": "Our Core Values.",
  "lede": "The six commitments every program and every weekly circle is measured against.",
  "items": [
    {
      "title": "Compassion",
      "body": "We listen first and act with empathy, walking beside women and children on their path to healing."
    },
    {
      "title": "Integrity",
      "body": "We are honest, transparent and accountable in every promise we make to our members and partners."
    },
    {
      "title": "Inclusiveness",
      "body": "Everyone belongs, especially those pushed to the margins by stigma and discrimination."
    },
    {
      "title": "Empowerment",
      "body": "Lasting change comes when people gain the skills, confidence, and support to shape their own lives."
    },
    {
      "title": "Excellence",
      "body": "We hold every program and every promise to the highest standard, because our community deserves our best."
    },
    {
      "title": "Community Engagement",
      "body": "Real change is built with the community, led by affected persons themselves, chapter by chapter."
    }
  ]
} as const;

export const leadership = {
  "kicker": "Leadership",
  "title": "Led by the women it serves.",
  "lede": "National leadership guides the association from the Isolo headquarters; chapter executives carry the work into every state.",
  "roles": [
    {
      "role": "National Coordinator",
      "scope": "National leadership · Isolo, Lagos",
      "note": "Guides the association and represents the community publicly."
    },
    {
      "role": "Lagos Chapter Executive",
      "scope": "Lagos state",
      "note": "Leads the headquarters chapter and its weekly groups."
    },
    {
      "role": "Imo Chapter Executive",
      "scope": "Imo state",
      "note": "Leads the chapter and its weekly groups."
    },
    {
      "role": "Enugu Chapter Executive",
      "scope": "Enugu state",
      "note": "Leads the chapter’s groups and capacity building training."
    },
    {
      "role": "Abia Chapter Executive",
      "scope": "Abia state",
      "note": "Leads the chapter and its weekly groups."
    },
    {
      "role": "Ebonyi Chapter Executive",
      "scope": "Ebonyi state",
      "note": "Leads the chapter’s self-help and self-care groups."
    }
  ],
  "note": "Portraits and names are placeholders until the official leadership directory is published."
} as const;

export const governance = {
  "kicker": "Governance",
  "title": "Structured to stay accountable.",
  "lede": "A clear line from national leadership to every weekly circle, with quarterly monitoring built in.",
  "tiers": [
    {
      "title": "National leadership",
      "body": "Based at the Isolo, Lagos headquarters. Guides the association, monitors every chapter’s activities each quarter, and represents the organisation to partners."
    },
    {
      "title": "State chapters",
      "body": "Five chapters, Lagos, Imo, Enugu, Abia, and Ebonyi States, each headed by its executive members and responsible for programs in its state."
    },
    {
      "title": "Weekly groups",
      "body": "Women’s self-help and self-care groups meet weekly in every chapter, the smallest, most important unit of the association."
    }
  ],
  "practices": [
    {
      "title": "Quarterly monitoring",
      "body": "National leadership reviews chapter activities every quarter."
    },
    {
      "title": "Chapter executives",
      "body": "Each chapter is headed by its own elected executive members."
    },
    {
      "title": "Partner oversight",
      "body": "Programs run in collaboration with RedAid Nigeria, Damien Foundation Belgium and Sasakawa Health Foundation."
    }
  ]
} as const;

export const transparency = {
  "kicker": "Transparency",
  "title": "Open about who we work with and how.",
  "lede": "Collaborations, structure and publications, in plain view.",
  "partnersTitle": "Our collaborators",
  "partnersNote": "Purple Hope collaborates with national and international partners in the fight against Hansen’s disease.",
  "downloads": [
    {
      "title": "Organisation profile",
      "format": "PDF",
      "status": "Coming soon"
    },
    {
      "title": "Programs overview",
      "format": "PDF",
      "status": "Coming soon"
    },
    {
      "title": "Chapter directory",
      "format": "PDF",
      "status": "Coming soon"
    }
  ]
} as const;

export const whatWeDo = {
  "kicker": "What we do",
  "title": "Programs that restore independence.",
  "lede": "Education support, health advocacy, vocational training and social inclusion programs that build confidence and practical independence.",
  "pages": [
    {
      "href": "/what-we-do/programs",
      "title": "Programs",
      "desc": "The four standing programs every chapter delivers."
    },
    {
      "href": "/what-we-do/projects",
      "title": "Projects",
      "desc": "Focused initiatives, loans, back-to-school, radio advocacy, leadership training."
    },
    {
      "href": "/what-we-do/impact",
      "title": "Impact",
      "desc": "The reach of the work, in numbers and in voices."
    },
    {
      "href": "/what-we-do/gallery",
      "title": "Gallery",
      "desc": "Field photography from the chapters."
    },
    {
      "href": "/what-we-do/videos",
      "title": "Videos",
      "desc": "Films and community voices from the field."
    },
    {
      "href": "/what-we-do/downloads",
      "title": "Downloads",
      "desc": "Documents, profiles and program publications."
    }
  ]
} as const;

export const programs = {
  "kicker": "Programs",
  "title": "Four programs. One goal: dignity.",
  "lede": "Purple Hope Women Empowerment Initiative provides education assistance, health advocacy, skills training, and community reintegration programs.",
  "items": [
    {
      "id": "education",
      "index": "01",
      "title": "Education Support",
      "summary": "Purple Hope supports children from affected families to enroll, remain, and thrive in school by providing educational materials and psychosocial support. This effort is made possible through partnership with the Damian Foundation.",
      "includes": [
        "Child education support for affected families",
        "Educational materials and psychosocial support",
        "Support to help children return to school"
      ],
      "voice": {
        "quote": "They helped my children return to school.",
        "source": "Program participant"
      }
    },
    {
      "id": "advocacy",
      "index": "02",
      "title": "Health Advocacy",
      "summary": "Advocacy and awareness creation on Hansen’s disease, on the radio, in settlements and with decision-makers.",
      "includes": [
        "Awareness creation on Hansen’s disease",
        "Radio advocacy reaching wider audiences",
        "Human rights protection",
        "Mental health counseling"
      ],
      "voice": {
        "quote": "This strengthened my role as a leader and advocate for the rights of women in our settlement.",
        "source": "Capacity building participant, Enugu"
      }
    },
    {
      "id": "vocational",
      "index": "03",
      "title": "Vocational Training",
      "summary": "Through our Skill Acquisition Program, women and youth are trained in bead making, tailoring, driving, and other income-generating skills. Graduates are supported through a revolving loan scheme, and the organisation has established a collective farm to strengthen food security.",
      "includes": [
        "Bead making, tailoring, driving and other income-generating skills",
        "Revolving loan scheme for graduates",
        "Collective farm for food security and cooperative learning",
        "Over 30% of members now run small businesses; youth unemployment down by over 45%"
      ],
      "voice": {
        "quote": "The small start up loan from Purple Hope helped me start my food business. I now support my family through my own effort.",
        "source": "Revolving loan beneficiary"
      }
    },
    {
      "id": "inclusion",
      "index": "04",
      "title": "Social Inclusion",
      "summary": "Community reintegration, mental health counseling, human rights protection and capacity building training.",
      "includes": [
        "Community reintegration programs",
        "Weekly self-help and self-care groups",
        "Capacity building training for women leaders",
        "Mentorship and partnerships for long-term stability"
      ],
      "voice": {
        "quote": "Before Purple Hope came into our community, many of us felt forgotten. Today I can provide for my family with dignity.",
        "source": "Community member"
      }
    }
  ]
} as const;

export const scholars = {
  "kicker": "Headline project",
  "title": "Sasakawa Young Scholars Program",
  "href": "/what-we-do/projects/sasakawa-young-scholars-program",
  "announcement": "Purple Hope Women Empowerment Initiative Nigeria Selected for the Sasakawa Young Scholars Program",
  "lede": "Nurturing a new generation of leaders who will shape solutions, challenge stigma, and advance dignity for communities affected by leprosy across Nigeria.",
  "recognition": "Purple Hope Women Empowerment Initiative Nigeria has been selected to join the prestigious Sasakawa Leprosy Initiative Young Scholars Program, to support people affected by leprosy in developing their leadership skills, gaining financial autonomy, and becoming pivotal players in shaping solutions within their communities.",
  "story": "For years, PHWEIN Nigeria has stood beside women, children, and families affected by Hansen’s disease, listening, advocating, and creating pathways toward dignity and inclusion. This selection recognises that work. It places our community at the centre of a global movement that believes the people closest to the challenge should lead the solutions. Between the ages of 18 and 35, emerging leaders from affected communities were encouraged to apply. Through a rigorous selection process, our scholars were chosen to represent hope, courage, and the future of leprosy advocacy in Nigeria.",
  "about": "The Sasakawa Leprosy Initiative Young Scholars Programme is expected to play a critical role in nurturing the next generation of community leaders by placing meaningful participation, ownership, and leadership at its core.",
  "pillars": [
    {
      "title": "Active partners",
      "body": "Rather than positioning scholars as passive recipients of training, the programme treats them as active partners and future decision-makers who are central to shaping solutions within their own communities."
    },
    {
      "title": "Safe spaces",
      "body": "The programme creates safe and supportive spaces for co-creation, where scholars reflect on their lived experiences and translate them into practical actions that address stigma, exclusion, and barriers to healthcare and social support."
    },
    {
      "title": "Lasting agency",
      "body": "By engaging scholars in both learning and decision-making processes, the programme strengthens their sense of agency and responsibility for collective outcomes, building confidence, skills, and financial empowerment."
    }
  ],
  "stats": [
    {
      "value": 5,
      "suffix": "",
      "label": "Young Scholars selected to represent PHWEIN"
    },
    {
      "value": 18,
      "suffix": "+",
      "label": "Ages 18 to 35, emerging leaders from affected communities"
    }
  ],
  "scholarsList": [
    {
      "name": "Joshua Sunday",
      "age": 27,
      "state": "Cross River State",
      "quote": "I want to advocate for the rights of people affected by leprosy, promote inclusion, and help create a society free from stigma and discrimination."
    },
    {
      "name": "John Ugochukwu",
      "age": 20,
      "state": "Abia State",
      "quote": "I am committed to raising awareness about leprosy, promoting dignity and respect for people affected by the disease, and helping them access the healthcare they need."
    },
    {
      "name": "Onuzuruike Ugochi Precious",
      "age": 32,
      "state": "Abia State",
      "quote": "I want to work for people affected by leprosy and marginalised communities who are often neglected and deprived of their rights."
    },
    {
      "name": "Chinemerem Ozi",
      "age": 23,
      "state": "Ebonyi State",
      "quote": "Inspired by my own experience, I want to reduce stigma, promote inclusion, and support marginalised communities through strong leadership."
    }
  ],
  "closingQuote": "True change begins when the voices once silenced become the architects of the future. Through the Sasakawa Young Scholars Program, PHWEIN is honoured to walk beside the next generation of leaders who will turn dignity into action, and hope into lasting impact.",
  "closingQuoteRole": "Purple Hope Women Empowerment Initiative Nigeria"
} as const;

export const projects = {
  "kicker": "Projects",
  "title": "Focused initiatives, running now.",
  "lede": "Alongside the standing programs, the chapters run targeted projects, each one traceable to a need named by the community.",
  "items": [
    {
      "id": "revolving-loans",
      "title": "Revolving Loan Scheme",
      "status": "Ongoing",
      "coverage": "All chapters",
      "theme": "Economic empowerment",
      "body": "Small start-up loans help women launch and grow businesses: food trading, provisions and artisan work. As loans are repaid, the funds revolve to the next member.",
      "result": "“I now support my family through my own effort.”"
    },
    {
      "id": "back-to-school",
      "title": "Back to School",
      "status": "Ongoing",
      "coverage": "All chapters",
      "theme": "Child education",
      "body": "Education support that returns children affected by Hansen’s disease to the classroom, with educational materials and psychosocial support so they stay.",
      "result": "“They helped my children return to school.”"
    },
    {
      "id": "radio-advocacy",
      "title": "Radio Advocacy",
      "status": "Ongoing",
      "coverage": "Imo, Abia and partner stations",
      "theme": "Awareness",
      "body": "Awareness creation on Hansen’s disease through radio, countering wrong information and reducing stigma far beyond the settlements.",
      "result": "Reaching audiences no single settlement visit could."
    },
    {
      "id": "capacity-building",
      "title": "Capacity Building & Leadership Training",
      "status": "Ongoing",
      "coverage": "Enugu and rotating chapters",
      "theme": "Leadership",
      "body": "Training that builds confidence and leadership skills for women in the settlements, raising advocates for the rights of their communities.",
      "result": "“I gained confidence and leadership skills during the capacity building training in Enugu.”"
    },
    {
      "id": "skill-acquisition",
      "title": "Skill Acquisition Program",
      "status": "Ongoing",
      "coverage": "All chapters",
      "theme": "Vocational training",
      "body": "Women and youth train in bead making, tailoring, driving and other income-generating skills. Graduates are supported through the revolving loan scheme, and a collective farm strengthens food security and cooperative learning.",
      "result": "Over 30% of members now run small businesses; youth unemployment among members has dropped by over 45%."
    },
    {
      "id": "weekly-circles",
      "title": "Weekly Self-Help & Self-Care Circles",
      "status": "Ongoing",
      "coverage": "Lagos · Imo · Enugu · Abia · Ebonyi",
      "theme": "Community",
      "body": "The beating heart of the association: women’s groups meeting weekly in every chapter, monitored quarterly by national leadership.",
      "result": "A rhythm of mutual support that never pauses."
    }
  ]
} as const;

export const impact = {
  "kicker": "Impact",
  "title": "Measured in people, not just numbers.",
  "lede": "The reach of a grassroots association, organised, weekly, and growing.",
  "stats": [
    {
      "value": 550,
      "suffix": "",
      "label": "Adult women members",
      "note": "across all chapters"
    },
    {
      "value": 72,
      "suffix": "",
      "label": "Youth members",
      "note": "ages 5 to 20"
    },
    {
      "value": 5,
      "suffix": "",
      "label": "State chapters",
      "note": "Lagos · Imo · Enugu · Abia · Ebonyi"
    },
    {
      "value": 3,
      "suffix": "",
      "label": "Partner organisations",
      "note": "RedAid Nigeria · Damien Foundation · Sasakawa"
    }
  ],
  "voicesTitle": "Impact in their words",
  "partnersTitle": "With the support of our collaborators"
} as const;

export const gallery = {
  "kicker": "Gallery",
  "title": "The work, in frames.",
  "filters": [
    "All",
    "Community",
    "Education",
    "Advocacy",
    "Training"
  ]
} as const;

export const videos = {
  "kicker": "Videos",
  "title": "Stories in motion.",
  "lede": "Field films and community voices. The players are production-ready; footage slots await the organisation’s video library.",
  "items": [
    {
      "title": "Voices from the chapters",
      "duration": "02:41",
      "category": "Community"
    },
    {
      "title": "A week inside the self-help circle",
      "duration": "04:18",
      "category": "Community"
    },
    {
      "title": "Back to school: one family’s journey",
      "duration": "03:05",
      "category": "Education"
    },
    {
      "title": "On air: Hansen’s disease awareness",
      "duration": "01:52",
      "category": "Advocacy"
    },
    {
      "title": "The revolving loan, explained",
      "duration": "02:26",
      "category": "Training"
    },
    {
      "title": "Capacity building in Enugu",
      "duration": "03:44",
      "category": "Training"
    }
  ]
} as const;

export const downloads = {
  "kicker": "Downloads",
  "title": "Publications and resources.",
  "lede": "Profiles, program overviews and directories, published here as they are released.",
  "groups": [
    {
      "title": "Organisation",
      "items": [
        {
          "title": "Organisation profile",
          "format": "PDF",
          "status": "Coming soon"
        },
        {
          "title": "Chapter directory",
          "format": "PDF",
          "status": "Coming soon"
        }
      ]
    },
    {
      "title": "Programs",
      "items": [
        {
          "title": "Programs overview",
          "format": "PDF",
          "status": "Coming soon"
        },
        {
          "title": "Revolving loan scheme brief",
          "format": "PDF",
          "status": "Coming soon"
        }
      ]
    },
    {
      "title": "Media",
      "items": [
        {
          "title": "Brand and logo pack",
          "format": "ZIP",
          "status": "Coming soon"
        },
        {
          "title": "Field photography set",
          "format": "ZIP",
          "status": "Coming soon"
        }
      ]
    }
  ]
} as const;

export const latestLegacy = {
  "kicker": "Latest",
  "title": "News from the chapters.",
  "lede": "Updates from the field, program milestones and community announcements, published here as they happen.",
  "empty": {
    "title": "More stories are on the way.",
    "body": "Field updates from the five chapters are being prepared, new announcements will appear here as they are published."
  },
  "topics": [
    "Chapter news",
    "Program milestones",
    "Community announcements"
  ]
} as const;

export const donate = {
  "kicker": "Donate",
  "title": "Give. Watch dignity return.",
  "lede": "Your gift funds education support, health advocacy, skills training and community reintegration for women and children affected by Hansen’s disease.",
  "amounts": [
    5000,
    10000,
    25000,
    50000,
    100000
  ],
  "uses": [
    {
      "amount": 5000,
      "label": "School materials for a child returning to class"
    },
    {
      "amount": 10000,
      "label": "A month of a weekly self-help circle’s materials"
    },
    {
      "amount": 25000,
      "label": "Vocational training tools for one woman"
    },
    {
      "amount": 50000,
      "label": "Seed of a revolving loan for a small business"
    },
    {
      "amount": 100000,
      "label": "Capacity building session for a chapter"
    }
  ],
  "bankTransfer": {
    "title": "Bank transfer",
    "body": "Prefer to give directly? The organisation’s bank transfer details are published here as soon as they are confirmed. Until then, the office will share them with you personally.",
    "note": "Account details coming soon, contact the office to give today."
  },
  "assurance": [
    {
      "title": "Grassroots delivery",
      "body": "Programs run inside the community, by the community."
    },
    {
      "title": "Quarterly monitoring",
      "body": "Every chapter is reviewed by national leadership, every quarter."
    },
    {
      "title": "Partner-backed",
      "body": "Work delivered alongside RedAid Nigeria, Damien Foundation Belgium and Sasakawa Health Foundation."
    }
  ]
} as const;

export const contact = {
  "kicker": "Contact",
  "title": "Start a conversation.",
  "lede": "Reach out to us for support, inquiries, or collaboration.",
  "form": {
    "title": "Send a message",
    "name": "Your name",
    "email": "Email address",
    "topic": "I’m reaching out about",
    "topics": [
      "Support",
      "Inquiry",
      "Collaboration",
      "Donation",
      "Volunteering",
      "Media"
    ],
    "message": "Message",
    "submit": "Send message",
    "note": "This form opens your email app with the message addressed to the office, no data is stored on this website."
  },
  "channels": [
    {
      "label": "Email",
      "value": "office@purplehopenigeria.org",
      "href": "mailto:office@purplehopenigeria.org"
    },
    {
      "label": "Phone",
      "value": "070-8790-5965",
      "href": "tel:+2347087905965"
    },
    {
      "label": "Office",
      "value": "2/6 Godwin Omonua Street, Ire Akarie Estate, Isolo, Lagos State, Nigeria"
    }
  ]
} as const;

export const volunteer = {
  "kicker": "Volunteer",
  "title": "Stand inside the circle.",
  "lede": "Join the weekly circles, mentor youth members, or lend professional skills to the chapters.",
  "ways": [
    {
      "title": "Weekly circle support",
      "body": "Stand alongside a chapter’s self-help and self-care group as it meets weekly."
    },
    {
      "title": "Youth mentorship",
      "body": "Mentor members ages 5 to 20, study habits, confidence, and staying in school."
    },
    {
      "title": "Professional skills",
      "body": "Health advocacy, counseling, training design, media, lend the skills the chapters ask for."
    },
    {
      "title": "Awareness & advocacy",
      "body": "Support radio advocacy and awareness creation on Hansen’s disease."
    }
  ],
  "form": {
    "title": "Volunteer application",
    "name": "Full name",
    "email": "Email address",
    "phone": "Phone number",
    "interest": "Area of interest",
    "message": "Tell us about yourself",
    "submit": "Submit application",
    "note": "Your application opens in your email app, addressed to the office. The team responds during working hours."
  }
} as const;

export const privacy = {
  "kicker": "Legal",
  "title": "Privacy Policy",
  "updated": "Prepared for publication",
  "sections": [
    {
      "title": "What this site collects",
      "body": "This website does not store personal data on its servers. Contact and volunteer forms open your own email application, the message is sent by you, directly to the office."
    },
    {
      "title": "Contact details you share",
      "body": "When you email or call the office, your details are used only to respond to your inquiry and are never shared with third parties outside the organisation’s work."
    },
    {
      "title": "Photography and stories",
      "body": "Community stories and any future photography are published with the consent of the members involved."
    },
    {
      "title": "Questions",
      "body": "For any privacy question, write to office@purplehopenigeria.org or call 070-8790-5965 during working hours."
    }
  ]
} as const;

export const terms = {
  "kicker": "Legal",
  "title": "Terms of Use",
  "updated": "Prepared for publication",
  "sections": [
    {
      "title": "About this website",
      "body": "This website presents the work of Purple Hope Women Empowerment Initiative Nigeria, a non-profit, grassroots association of women and children affected by Hansen’s disease."
    },
    {
      "title": "Content",
      "body": "Program descriptions, stories and figures describe the organisation’s real work and are maintained with care. Imagery slots marked as placeholders will be replaced with the organisation’s own photography."
    },
    {
      "title": "Donations",
      "body": "Donation options and bank transfer details are published once confirmed by the organisation. Until then, the office assists donors directly."
    },
    {
      "title": "Contact",
      "body": "Questions about these terms: office@purplehopenigeria.org · 070-8790-5965."
    }
  ]
} as const;

export const notFound = {
  "title": "This page flew the nest.",
  "body": "The link may be old, or the page may have moved. The dove can guide you back."
} as const;


export const searchIndex = [
  {
    "title": "Home",
    "href": "/",
    "section": "Main",
    "keywords": "home restoring dignity hansen disease"
  },
  {
    "title": "Who We Are",
    "href": "/who-we-are",
    "section": "Who We Are",
    "keywords": "grassroots community women children chapters members"
  },
  {
    "title": "Our Story",
    "href": "/who-we-are/our-story",
    "section": "Who We Are",
    "keywords": "story history milestones dove hope symbol"
  },
  {
    "title": "Mission",
    "href": "/who-we-are/mission",
    "section": "Who We Are",
    "keywords": "mission education assistance health advocacy skills training community reintegration"
  },
  {
    "title": "Vision",
    "href": "/who-we-are/vision",
    "section": "Who We Are",
    "keywords": "vision stability restored dignity school business leaders"
  },
  {
    "title": "Core Values",
    "href": "/who-we-are/core-values",
    "section": "Who We Are",
    "keywords": "values dignity community-led inclusion empowerment accountability compassion"
  },
  {
    "title": "Leadership",
    "href": "/who-we-are/leadership",
    "section": "Who We Are",
    "keywords": "leadership national coordinator chapter executives lagos abia imo enugu ebonyi anambra"
  },
  {
    "title": "Governance",
    "href": "/who-we-are/governance",
    "section": "Who We Are",
    "keywords": "governance structure quarterly monitoring accountability chapters"
  },
  {
    "title": "Transparency",
    "href": "/who-we-are/transparency",
    "section": "Who We Are",
    "keywords": "transparency partners redaid damien sasakawa publications"
  },
  {
    "title": "What We Do",
    "href": "/what-we-do",
    "section": "What We Do",
    "keywords": "programs independence work"
  },
  {
    "title": "Programs",
    "href": "/what-we-do/programs",
    "section": "What We Do",
    "keywords": "education support health advocacy vocational training social inclusion counseling human rights"
  },
  {
    "title": "Projects",
    "href": "/what-we-do/projects",
    "section": "What We Do",
    "keywords": "revolving loan scheme back to school radio advocacy capacity building weekly circles self-help"
  },
  {
    "title": "Sasakawa Young Scholars Program",
    "href": "/what-we-do/projects/sasakawa-young-scholars-program",
    "section": "Headline Project",
    "keywords": "sasakawa young scholars program leprosy leadership selection joshua john ugochi chinemerem headline"
  },
  {
    "title": "Impact",
    "href": "/what-we-do/impact",
    "section": "What We Do",
    "keywords": "impact statistics 550 women 72 youth five chapters voices"
  },
  {
    "title": "Gallery",
    "href": "/what-we-do/gallery",
    "section": "What We Do",
    "keywords": "gallery photos field photography community education advocacy training"
  },
  {
    "title": "Videos",
    "href": "/what-we-do/videos",
    "section": "What We Do",
    "keywords": "videos films stories chapters"
  },
  {
    "title": "Downloads",
    "href": "/what-we-do/downloads",
    "section": "What We Do",
    "keywords": "downloads documents pdf profile directory"
  },
  {
    "title": "Latest",
    "href": "/latest",
    "section": "Main",
    "keywords": "latest news updates chapters"
  },
  {
    "title": "Donate",
    "href": "/donate",
    "section": "Engage",
    "keywords": "donate give bank transfer naira gift support"
  },
  {
    "title": "Volunteer",
    "href": "/volunteer",
    "section": "Engage",
    "keywords": "volunteer mentor application weekly circles skills"
  },
  {
    "title": "Contact",
    "href": "/contact",
    "section": "Engage",
    "keywords": "contact email phone office isolo lagos hours"
  },
  {
    "title": "Privacy Policy",
    "href": "/privacy",
    "section": "Legal",
    "keywords": "privacy data policy"
  },
  {
    "title": "Terms",
    "href": "/terms",
    "section": "Legal",
    "keywords": "terms use legal"
  }
];

export const popularSearches = ["Programs","Donate","Revolving loan","Leadership","Volunteer","Chapters"] as const;

/** Gallery photographs with their published labels and categories. */
export const galleryItems = [
  { label: "Weekly self-help group", category: "Community", src: "training-circle" },
  { label: "Back-to-school support", category: "Education", src: "group-photo" },
  { label: "Radio advocacy visit", category: "Advocacy", src: "microphone-advocacy" },
  { label: "Vocational training session", category: "Training", src: "member-writing" },
  { label: "Community gathering", category: "Community", src: "assembly-purple" },
  { label: "Capacity building, Enugu", category: "Training", src: "podium-speaker" },
  { label: "Chapter leaders meeting", category: "Community", src: "meeting-table" },
  { label: "Awareness campaign day", category: "Advocacy", src: "banner-event" },
  { label: "Women of Purple Hope", category: "Community", src: "women-purple" },
  { label: "Skills demonstration", category: "Training", src: "meeting-discussion" },
  { label: "School materials handover", category: "Education", src: "team-group" },
  { label: "Settlement visit", category: "Community", src: "member-smiling" },
] as const;

export const partnerLogos = [
  { name: "RedAid Nigeria", src: "/brand/partner-redaid.webp", w: 509, h: 196 },
  { name: "Sasakawa Health Foundation", src: "/brand/partner-sasakawa.webp", w: 332, h: 152 },
  { name: "Damien Foundation Belgium", src: null, w: 0, h: 0 },
] as const;

/** Programs page additions from the live rewrite (purplehopenigeria.org, December 2026). */
export const programMeta = {
  education: { img: "member-writing", tag: "Damian Foundation Partner", metric: "100% School Reintegration Support", alt: "Education support and writing workshop" },
  advocacy: { img: "microphone-advocacy", tag: "Radio & Community Outreach", metric: "5 State Radio Advocacy Campaigns", alt: "Radio advocacy interview" },
  vocational: { img: "training-circle", tag: "Economic Autonomy", metric: "+30% Businesses · −45% Unemployment", alt: "Vocational skills training circle" },
  inclusion: { img: "women-purple", tag: "Community Reintegration", metric: "550+ Women in Active Self-Help Circles", alt: "Women leaders in Purple Hope assembly" },
} as const;

export const programsStrip = [
  { value: "550+", label: "Women Empowered" },
  { value: "72", label: "Scholars Supported" },
  { value: "5 States", label: "Active Chapters" },
  { value: "100%", label: "Community-Led Focus" },
] as const;
