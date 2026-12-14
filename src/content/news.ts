// Field reports from purplehopenigeria.org/latest, extracted verbatim from the live build (14 Dec 2026).
// Image paths point at /Images/... (originals, same URLs as the live site); components swap in /media/ WebP copies.

export const newsCategories = [
  {
    "id": "all",
    "label": "All News",
    "count": 5
  },
  {
    "id": "scholars",
    "label": "Young Scholars",
    "count": 2
  },
  {
    "id": "chapters",
    "label": "State Chapters & Tours",
    "count": 1
  },
  {
    "id": "advocacy",
    "label": "Advocacy Visits",
    "count": 1
  },
  {
    "id": "training",
    "label": "Capacity Building",
    "count": 1
  },
  {
    "id": "governance",
    "label": "Board Governance",
    "count": 1
  },
  {
    "id": "media",
    "label": "Videos & Media",
    "count": 3
  }
] as const;

export type Story = (typeof stories)[number];

export const stories = [
  {
    "id": "scholars-training",
    "category": "scholars",
    "categoryLabel": "Young Scholars",
    "categories": [
      "scholars",
      "media"
    ],
    "date": "October 2026",
    "readingTime": "3 min read",
    "title": "Basic Training on Leadership, Advocacy and Communication Skills for Sasakawa Young Scholar Program",
    "shortTitle": "Leadership & Communication Training (Young Scholars)",
    "standfirst": "Equipping four Sasakawa Young Scholars with the qualities and responsibilities of good leaders, boosting their confidence at public speaking during community awareness campaigns.",
    "leadImage": "/Images/blog/scholars-training/scholars-training-1.jpg",
    "heroImage": "/Images/blog/scholars-training/scholars-training-1.jpg",
    "video": "/Images/blog/scholars-training/scholars-training-speech.mp4",
    "videoTitle": "Young Scholars Speechcraft & Presentation Session",
    "sections": [
      {
        "heading": "Core Leadership & Advocacy Development",
        "text": "Purple Hope Women Empowerment Initiative Nigeria (PHWEIN) conducted the Basic Training on Leadership, Advocacy, and Communication Skills under the Sasakawa Young Scholar Program. The intensive sessions brought together four participating scholars to develop essential qualities and responsibilities of ethical, effective community leaders."
      },
      {
        "heading": "Confidence in Public Speaking & Awareness Campaigns",
        "text": "A central focus of the training was boosting the scholars' confidence at public speaking. Through structured speech exercises and guided discussions, the four scholars learned how to articulate their perspectives clearly, communicate with impact, and champion public awareness campaigns to eliminate stigma surrounding Hansen's disease."
      },
      {
        "heading": "Empowering the Next Generation of Champions",
        "text": "By equipping these four young scholars with hands-on communication and advocacy tools, PHWEIN reinforces grassroots representation and ensures young people have the skills to advocate effectively for dignity, education, and equality in their communities."
      }
    ],
    "highlights": [
      "Basic training on leadership, advocacy, and communication skills for Sasakawa Young Scholar Program.",
      "Equipped four participating scholars with the essential qualities and responsibilities of good leaders.",
      "Boosted scholars' confidence in public speaking during community awareness campaigns."
    ],
    "gallery": [
      "/Images/blog/scholars-training/scholars-training-1.jpg",
      "/Images/blog/scholars-training/scholars-training-2.jpg",
      "/Images/blog/scholars-training/scholars-training-5.jpg",
      "/Images/blog/scholars-training/scholars-training-8.jpg",
      "/Images/blog/scholars-training/scholars-training-11.jpg"
    ]
  },
  {
    "id": "shf-delegation-tour",
    "category": "chapters",
    "categoryLabel": "State Chapters & Tours",
    "categories": [
      "chapters",
      "scholars",
      "media"
    ],
    "date": "October 2026",
    "readingTime": "5 min read",
    "title": "Sasakawa Health Foundation High-Level Visit to PHWEIN & Nationwide Chapter Tour",
    "shortTitle": "SHF Visit & Nationwide Tour",
    "standfirst": "Chronological documentation of the Sasakawa Health Foundation (SHF) official mission to PHWEIN: Enugu State Chapter reception, Young Scholars decoration ceremony, Lagos State Chapter consultation, RedAid Nigeria partnership visit, and community outreach.",
    "leadImage": "/Images/blog/shf-tour/5-enugu-community-welcome.jpg",
    "heroImage": "/Images/blog/shf-tour/5-enugu-community-welcome.jpg",
    "video": "/Images/blog/shf-tour/shf-delegation-tour.mp4",
    "videoTitle": "Official SHF Nationwide Tour & Scholars Decoration (Field Video)",
    "sections": [
      {
        "heading": "1. SHF Official Visit to PHWEIN Enugu State Chapter",
        "text": "The official mission commenced in Enugu State, where the Sasakawa Health Foundation (SHF) delegation was warmly received by the leadership and members of the Purple Hope Enugu State Chapter. The visit provided an open platform to review state-level operations, grassroots advocacy initiatives, and ongoing welfare programs for persons affected by leprosy and their families.",
        "images": [
          "/Images/blog/shf-tour/1-enugu-chapter-1.jpg",
          "/Images/blog/shf-tour/1-enugu-chapter-2.jpg",
          "/Images/blog/shf-tour/1-enugu-chapter-3.jpg",
          "/Images/blog/shf-tour/1-enugu-chapter-4.jpg"
        ]
      },
      {
        "heading": "2. Presentation of Certificates & Decoration of Young Scholars",
        "text": "In a landmark ceremony celebrating academic dedication and personal resilience, the SHF delegation and PHWEIN national leadership conducted the official presentation of certificates and ceremonial decoration of the Sasakawa Young Scholars. Each scholar was recognized for their educational achievements and empowered as emerging youth advocates within their communities.",
        "images": [
          "/Images/blog/shf-tour/2-scholars-award-1.jpg",
          "/Images/blog/shf-tour/2-scholars-award-2.jpg",
          "/Images/blog/shf-tour/2-scholars-award-3.jpg",
          "/Images/blog/shf-tour/2-scholars-award-4.jpg",
          "/Images/blog/shf-tour/2-scholars-award-5.jpg",
          "/Images/blog/shf-tour/2-scholars-award-6.jpg",
          "/Images/blog/shf-tour/2-scholars-award-7.jpg",
          "/Images/blog/shf-tour/2-scholars-award-8.jpg",
          "/Images/blog/shf-tour/2-scholars-award-9.jpg"
        ]
      },
      {
        "heading": "3. SHF Delegation Visit to PHWEIN Lagos State Chapter",
        "text": "The nationwide tour proceeded to Lagos State, where delegates met with the Lagos Chapter executives and grassroots stakeholders. Discussions focused on urban inclusion strategies, expanding educational support pathways, and strengthening state chapter organizational resilience.",
        "images": [
          "/Images/blog/shf-tour/3-lagos-chapter-1.jpg",
          "/Images/blog/shf-tour/3-lagos-chapter-2.jpg",
          "/Images/blog/shf-tour/3-lagos-chapter-3.jpg",
          "/Images/blog/shf-tour/3-lagos-chapter-4.jpg",
          "/Images/blog/shf-tour/3-lagos-chapter-5.jpg",
          "/Images/blog/shf-tour/3-lagos-chapter-6.jpg",
          "/Images/blog/shf-tour/3-lagos-chapter-7.jpg",
          "/Images/blog/shf-tour/3-lagos-chapter-8.jpg"
        ]
      },
      {
        "heading": "4. Courtesy Visit to RedAid Nigeria Country Office & Partnership Dinner",
        "text": "The delegation paid an official courtesy visit to the country headquarters of RedAid Nigeria, engaging in strategic deliberations on community health interventions, early detection of neglected tropical diseases (NTDs), and holistic rehabilitation. Following the consultations, delegates and leadership gathered for an evening fellowship dinner to celebrate institutional collaboration.",
        "images": [
          "/Images/blog/shf-tour/4-redaid-courtesy-visit.jpg",
          "/Images/blog/shf-tour/4-partnership-dinner.jpg"
        ]
      },
      {
        "heading": "5. SHF & PHWEIN Enugu Community Outreach & Stakeholder Engagement",
        "text": "The mission culminated in a heartfelt grassroots community outreach in rural Enugu. Village elders, community members, and persons affected by Hansen's disease gathered with a ceremonial welcome banner for SHF Executive Director Prof. Takahiro Nanri and Ms. Chieko Takahashi, reaffirming solidarity, love, and continuous grassroots partnership.",
        "images": [
          "/Images/blog/shf-tour/5-enugu-community-welcome.jpg",
          "/Images/blog/shf-tour/5-enugu-community-1.jpg",
          "/Images/blog/shf-tour/5-enugu-community-2.jpg",
          "/Images/blog/shf-tour/5-enugu-community-3.jpg",
          "/Images/blog/shf-tour/5-enugu-community-4.jpg",
          "/Images/blog/shf-tour/5-enugu-community-5.jpg"
        ]
      }
    ],
    "highlights": [
      "1. SHF Official Visit to PHWEIN Enugu State Chapter leadership and welfare programs.",
      "2. Presentation of certificates and ceremonial decoration of the Sasakawa Young Scholars.",
      "3. SHF delegation visit to PHWEIN Lagos State Chapter to review urban community initiatives.",
      "4. Courtesy visit to RedAid Nigeria country office and joint partnership fellowship dinner.",
      "5. Grassroots community welcome and outreach in Enugu for Prof. Takahiro Nanri & Ms. Chieko Takahashi."
    ],
    "gallery": []
  },
  {
    "id": "obasanjo-advocacy",
    "category": "advocacy",
    "categoryLabel": "Advocacy Visits",
    "categories": [
      "advocacy"
    ],
    "date": "October 2026",
    "readingTime": "3 min read",
    "title": "SHF & PHWEIN Advocacy Visit to His Excellency Chief Olusegun Obasanjo GCFR",
    "shortTitle": "Advocacy Visit to Chief Olusegun Obasanjo GCFR",
    "standfirst": "Sasakawa Health Foundation (SHF) and PHWEIN advocacy visit to His Excellency Chief Olusegun Obasanjo GCFR, former President of Nigeria, advancing efforts to examine and address the situation of persons affected by Hansen's disease.",
    "leadImage": "/Images/blog/obasanjo/obasanjo-advocacy-1.jpg",
    "heroImage": "/Images/blog/obasanjo/obasanjo-advocacy-1.jpg",
    "video": null,
    "sections": [
      {
        "heading": "Advancing National Attention on Hansen's Disease",
        "text": "Sasakawa Health Foundation (SHF) joined Purple Hope Women Empowerment Initiative Nigeria (PHWEIN) on a high-level advocacy visit to His Excellency, Chief Olusegun Obasanjo GCFR, former President of Nigeria. The visit was undertaken for the advancement towards looking deeper into the situation and welfare of persons affected by Hansen's disease across Nigeria."
      },
      {
        "heading": "Strategic Dialogue with Former President Obasanjo",
        "text": "Chief Obasanjo welcomed the joint delegation, engaging in thoughtful discussion regarding the elimination of social stigma, the necessity of multi-sectoral support, and pathways for ensuring inclusive socio-economic protection for affected individuals and their families."
      },
      {
        "heading": "A Shared Commitment to Human Dignity",
        "text": "The high-level audience underscored the vital role of national leadership in championing public awareness, fostering inclusive policies, and advocating for equal human dignity for all persons affected by Hansen's disease in Nigeria."
      }
    ],
    "highlights": [
      "Advocacy visit to His Excellency Chief Olusegun Obasanjo GCFR, former President of Nigeria.",
      "Joint advocacy delegation of Sasakawa Health Foundation (SHF) and PHWEIN.",
      "Advancing strategic efforts towards looking deeper into the situation of persons affected by Hansen's disease in Nigeria."
    ],
    "gallery": [
      "/Images/blog/obasanjo/obasanjo-advocacy-1.jpg",
      "/Images/blog/obasanjo/obasanjo-advocacy-2.jpg"
    ]
  },
  {
    "id": "resource-mobilization",
    "category": "training",
    "categoryLabel": "Capacity Building",
    "categories": [
      "training",
      "media"
    ],
    "date": "October 21–22, 2026",
    "readingTime": "4 min read",
    "title": "SHF Support for Building Capacity: State Chapter Leaders Training on Local Resource Mobilization & Fundraising Techniques",
    "shortTitle": "State Leaders Resource Mobilization & Fundraising",
    "standfirst": "Under the SHF Support for Building the Capacity of African Organizations of Persons Affected by Hansen's Disease initiative, PHWEIN built the capacity of state chapter leaders on local resource mobilization and fundraising techniques on October 21st and 22nd, 2026.",
    "leadImage": "/Images/blog/resource-mobilization/resource-mobilization-1.jpg",
    "heroImage": "/Images/blog/resource-mobilization/resource-mobilization-1.jpg",
    "video": "/Images/blog/resource-mobilization/resource-mobilization-session.mp4",
    "videoTitle": "State Chapter Leaders Training on Local Resource Mobilization (Session Video)",
    "sections": [
      {
        "heading": "Grassroots Institutional Capacity Building",
        "text": "Under the auspices of the SHF Support for Building the Capacity of African Organizations of Persons Affected by Hansen's Disease initiative, Purple Hope Women Empowerment Initiative Nigeria (PHWEIN) convened a specialized capacity-building program for state chapter leaders on the 21st and 22nd of October 2026."
      },
      {
        "heading": "Local Resource Mobilization & Sustainable Fundraising",
        "text": "The training was dedicated to equipping state chapter leadership with practical competencies in local resource mobilization and modern fundraising techniques. Coordinators examined strategies for unlocking domestic philanthropy, proposal development, and transparent financial stewardship to ensure community programs remain sustainable."
      },
      {
        "heading": "Actionable Roadmaps for State Chapters",
        "text": "Through interactive exercises and practical case studies, participants developed actionable fundraising frameworks tailored to their regional realities, empowering state chapters to independently mobilize resources and champion the dignity of persons affected by Hansen's disease."
      }
    ],
    "highlights": [
      "SHF Support for Building the Capacity of African Organizations of Persons Affected by Hansen's Disease.",
      "PHWEIN built the capacity of state chapter leaders on local resource mobilization and fundraising techniques.",
      "Conducted on the 21st and 22nd of October 2026."
    ],
    "gallery": [
      "/Images/blog/resource-mobilization/resource-mobilization-1.jpg",
      "/Images/blog/resource-mobilization/resource-mobilization-2.jpg",
      "/Images/blog/resource-mobilization/resource-mobilization-3.jpg",
      "/Images/blog/resource-mobilization/resource-mobilization-4.jpg",
      "/Images/blog/resource-mobilization/resource-mobilization-6.jpg"
    ]
  },
  {
    "id": "board-governance",
    "category": "governance",
    "categoryLabel": "Board Governance",
    "categories": [
      "governance"
    ],
    "date": "August 19–20, 2026",
    "readingTime": "3 min read",
    "title": "Board of Trustees Capacity Building & Strategic Governance Training (Days 1 & 2)",
    "shortTitle": "Board of Trustees Strategic Governance Training",
    "standfirst": "Two-day capacity building training for the Board of Trustees in Enugu, focusing on institutional governance, fiduciary responsibilities, and strategic roadmap planning.",
    "leadImage": "/Images/Day1/board-training-session-2.jpg",
    "heroImage": "/Images/Day1/board-training-session-2.jpg",
    "video": null,
    "sections": [
      {
        "heading": "Fiduciary Oversight & Institutional Ethics",
        "text": "On August 19 and 20, 2026, the Board of Trustees and leadership of Purple Hope convened in Enugu for a two-day strategic retreat. The program addressed fiduciary oversight, regulatory compliance under the Companies and Allied Matters Act (CAMA), and non-profit governance standards."
      },
      {
        "heading": "Strategic Visioning & Long-Term Roadmap",
        "text": "Trustees deliberated on the organization's strategic priorities, risk management policies, and beneficiary safeguarding protocols, establishing clear operational milestones for advancing community interventions across Nigeria."
      }
    ],
    "highlights": [
      "Two-day capacity building retreat for the Board of Trustees.",
      "Training on fiduciary governance, compliance, and institutional ethics.",
      "Deliberation on organizational roadmap and community support expansion."
    ],
    "gallery": [
      "/Images/Day1/board-training-session-2.jpg",
      "/Images/Day1/board-training-session-1.jpg",
      "/Images/Day1/20260819_135455.jpg",
      "/Images/Day1/20260819_150411.jpg",
      "/Images/day2/20260820_132130.jpg",
      "/Images/day2/20260820_133108.jpg"
    ]
  }
];

/** Every field photograph in the reports, labelled by the report section it illustrates. */
export const fieldPhotos = (() => {
  const seen = new Set<string>();
  const out: { src: string; label: string; story: string; storyTitle: string }[] = [];
  const add = (src: string, label: string, s: (typeof stories)[number]) => {
    if (seen.has(src)) return;
    seen.add(src);
    out.push({ src, label, story: s.id, storyTitle: s.shortTitle });
  };
  for (const s of stories) {
    add(s.heroImage, s.shortTitle, s);
    for (const sec of s.sections as readonly { heading: string; images?: readonly string[] }[]) {
      for (const img of sec.images ?? []) add(img, sec.heading.replace(/^\d+\.\s*/, ""), s);
    }
    for (const img of s.gallery as readonly string[]) add(img, s.shortTitle, s);
  }
  return out;
})();
