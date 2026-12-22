import type {
  DocumentaryEpisode,
  Video,
  ResearchPaper,
  ArchiveTopic,
  ArchiveFeatured,
  CbiEntry,
} from "./types";

// RESOURCES PAGES
export const resourcesPage = {
  main: {
    title: "Our Resources",
    subtitle: "Educational materials and research on health equity",
    sections: {
      videos: {
        eyebrow: "Educational Content",
        heading: "Learn Through Stories",
        description:
          "Explore our curated collection of videos highlighting key issues and solutions in health equity",
      },
      research: {
        eyebrow: "Academic Research",
        heading: "Evidence-Based Insights",
        description:
          "Discover peer-reviewed research and analysis on health equity challenges and solutions",
      },
      guides: {
        eyebrow: "Practical Tools",
        heading: "Implementation Guides",
        description:
          "Step-by-step resources to help you make a difference in your community",
      },
    },
    quote: {
      text: "Knowledge is the first step toward change. These resources are your gateway to understanding and action.",
      author: "Voices of Equity",
    },
    content: {
      documentary: {
        title: "VoE Documentary | B.A.D.",
        eyebrow: "Educational Content",
        description:
          "Watch our new docuseries exploring addiction and health care through an equity-based lens, created by Alexander Park and Sid Martis.",
        episodes: [
          {
            episode: 1,
            title: "Episode 1: B.A.D.",
            description:
              "The opening episode of our documentary series on addiction, health care, and equity.",
            videoId: "oxmdVaTzDe4",
            status: "released",
          },
          {
            episode: 2,
            title: "Episode 2",
            description:
              "Episode 2 of our documentary series on addiction, health care, and equity.",
            videoId: "WwyNHzyvOWA",
            status: "released",
          },
          {
            episode: 3,
            title: "Episode 3",
            description:
              "Episode 3 of our documentary series on addiction, health care, and equity.",
            videoId: "maEXt-YyVjc",
            status: "released",
          },
          {
            episode: 4,
            title: "Episode 4",
            description:
              "Episode 4 of our documentary series on addiction, health care, and equity.",
            videoId: "LHHbOmcG3XQ",
            status: "released",
          },
          {
            episode: 5,
            title: "Episode 5",
            description:
              "Episode 5 of our documentary series on addiction, health care, and equity.",
            videoId: "bDY_xyfGcMk",
            status: "released",
          },
          {
            episode: 6,
            title: "Episode 6",
            description:
              "Episode 6 of our documentary series on addiction, health care, and equity.",
            videoId: "nY8CwouyLOg",
            status: "released",
          },
          {
            episode: 7,
            title: "Episode 7",
            description:
              "Episode 7 of our documentary series on addiction, health care, and equity.",
            videoId: "7HRxTrqYkUE",
            status: "released",
          },
        ] satisfies DocumentaryEpisode[],
      },
      videos: [
        {
          videoId: "PJEX8nYyXBU",
          title: "Understanding Health Equity",
          description:
            "An introduction to health equity and why it matters in today's healthcare landscape.",
        },
        {
          videoId: "Mfc-dMTQHbQ",
          title: "Social Determinants of Health Explained",
          description:
            "The social determinants of health—economic stability, education, neighborhood environment, and more—shape our well-being.",
        },
        {
          videoId: "Ohyu3BhhqqA",
          title: "The Science and Stigma Behind Addiction",
          description:
            "Explore the biological mechanisms of addiction and the social stigmas that prevent effective treatment and recovery.",
        },
        {
          videoId: "_OO9w5bXJIU",
          title: "Addiction & Health Equity",
          description:
            "Why understanding the root causes of addiction is essential for achieving health equity.",
        },
      ] satisfies Video[],
      researchPapers: [
        {
          title: "Social Determinant of Health and Health Equity",
          authors:
            "National Academies of Sciences, Engineering, and Medicine; National Academy of Medicine; Committee on the Future of Nursing 2020–2030; Flaubert JL, Le Menestrel S, Williams DR, et al., editors. ",
          year: "2023",
          description:
            "As a nurse, we have the opportunity to heal the heart, mind, soul and body of our patients, their families and ourselves.",
          link: "https://www.ncbi.nlm.nih.gov/books/NBK573923/",
        },
        {
          title: "Defining Health Equity: A Modern US Perspective",
          authors:
            "Kristen R Prentice, Marie Beitelshees, Andrew Hill, Charles H Jones,∗",
          year: "2024",
          description:
            "Health equity is a concept that has gained increasing attention and relevance in the context of the COVID-19 pandemic, which has exposed and exacerbated the health disparities and inequities among different population groups in the United States. ",
          link: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11617406/",
        },
        {
          title:
            "Barriers to Health Equity in the United States of America: Can They Be Overcome?",
          authors: "Allen M. Chen",
          year: "2025",
          description:
            ' In 1948, the inaugural Constitution of the newly founded World Health Organization clearly stated that "the enjoyment of the highest attainable standard of health is one of the fundamental rights of every human being without distinction of race, religion, political belief, economic or social condition." Yet nearly a century later, it is arguable how much progress society has made in achieving health equity',
          link: "https://equityhealthj.biomedcentral.com/articles/10.1186/s12939-025-02401-w",
        },
        {
          title:
            "Addressing Health Equity and Social Determinants of Health Through Healthy People 2030",
          authors:
            "Gómez, Cynthia A. PhD; Kleinman, Dushanka V. DDS, MScD; Pronk, Nico PhD, MA, FASCM, FAWHP; Wrenn Gordon, Glenda L. MD, MSHP, FAPA; Ochiai, Emmeline MPH; Blakey, Carter BS; Johnson, Ayanna MSPH; Brewer, Karen H. MPH Academies of Sciences, Engineering, and Medicine; National Academy of Medicine; Committee on the Future of Nursing 2020–2030; Flaubert JL, Le Menestrel S, Williams DR, et al., editors. ",
          year: "2021",
          description:
            "The evolution of Healthy People reflects growing awareness of health inequities over the life course. Each decade, the initiative has gained understanding of how the nation can achieve health and well-being. ",
          link: "https://journals.lww.com/jphmp/fulltext/2021/11001/addressing_health_equity_and_social_determinants.9.aspx",
        },
        {
          title: "Defining Health Equity",
          authors: "Paula Braveman",
          year: "2022",
          description:
            "The term 'health equity' has become widely used in health and health care arenas over the past few years.",
          link: "https://www.sciencedirect.com/science/article/pii/S0027968422001432",
        },
      ] satisfies ResearchPaper[],
      // Guides commented out until real content
      // guides: [
      //   {
      //     title: "Chapter Leadership Guide",
      //     description: "Complete guide for running a successful VoE chapter.",
      //     icon: "📚",
      //     link: "/guides/chapter-leadership.pdf"
      //   },
      //   {
      //     title: "Health Equity Advocacy Toolkit",
      //     description: "Resources and strategies for effective advocacy.",
      //     icon: "🔧",
      //     link: "/guides/advocacy-toolkit.pdf"
      //   }
      // ] satisfies Guide[]
    },
  },
  archive: {
    title: "Equity Archive",
    subtitle:
      "A living library of powerful storytelling, student-led initiatives, case studies, and informational videos that educate and inspire advancements in health equity. Learn about health disparities in your community and discover how to take action here.",
    featured: [
      {
        id: "nhew-2026-keynote",
        event: "NHEW 2026 · Keynote",
        title: "Fixing American Healthcare: What Must Future Professionals Do?",
        featuring: "Dr. Martin Shapiro, Weill Cornell Medicine",
        description:
          "Learn about the current state of healthcare in America and what future health professionals can do to improve the system.",
        videoId: "DVE6__7NGM8",
      },
      {
        id: "nhew-2026-panel",
        event: "NHEW 2026 · Speaker Panel",
        title: "Cardiovascular Health and Health Equity",
        featuring: "National Health Equity Week 2026 expert panel",
        description:
          "Experts from medicine and patient advocacy discuss how health inequities shape cardiovascular risk, care, and recovery.",
        videoId: "fo7Do--5EqE",
      },
    ] satisfies ArchiveFeatured[],
    topics: [
      {
        slug: "what-is-health-equity",
        title: "What is Health Equity?",
        description:
          "Introduction to health equity and what it encompasses.",
        resources: [
          {
            id: "health-equity-video",
            title: "What is Health Equity?",
            kind: "video",
            videoId: "PJEX8nYyXBU",
          },
          {
            id: "understanding-health-equity",
            title: "Understanding Health Equity",
            kind: "presentation",
            versions: [
              {
                label: "Slides",
                file: "/resources/GBody 1 - Understanding Health Equity.pdf",
              },
            ],
          },
        ],
      },
      {
        slug: "location-and-environment",
        title: "Location and Environment",
        description:
          "Learn about how location can determine accessibility of healthcare and how pollution in the environment can impact health.",
        resources: [
          {
            id: "location",
            title: "Location",
            kind: "presentation",
            versions: [
              { label: "Lecture 1", file: "/resources/archive/location-lecture-1.pdf" },
              { label: "Lecture 2", file: "/resources/archive/location-lecture-2.pdf" },
              { label: "Interactive", file: "/resources/archive/location-interactive.pdf" },
            ],
          },
          {
            id: "food-deserts",
            title: "Food Deserts: The Silent Crisis Driving Health Inequity",
            kind: "video",
            videoId: "sHLq3ECOB4Q",
          },
          {
            id: "redlining",
            title: "Redlining and Heart Disease",
            kind: "article",
            description:
              "How a 1930s housing policy still shapes cardiovascular risk in formerly redlined neighborhoods.",
            href: "/resources/archive/redlining-heart-disease",
          },
          {
            id: "environment",
            title: "Environment",
            kind: "presentation",
            versions: [
              { label: "Slides", file: "/resources/archive/environment.pdf" },
            ],
          },
          { id: "environment-video", title: "Environment", kind: "video" },
          {
            id: "environment-jeopardy",
            title: "Environment Jeopardy Game",
            kind: "activity",
            versions: [
              {
                label: "Game",
                file: "/resources/archive/environment-jeopardy.pdf",
              },
            ],
          },
        ],
      },
      {
        slug: "prejudice-and-stigma",
        title: "Prejudice and Stigma",
        description:
          "Learn about the effects of stigma and prejudice in medicine and clinical research.",
        resources: [
          {
            id: "stigmas",
            title: "Stigmas",
            kind: "presentation",
            versions: [
              { label: "Lecture 1", file: "/resources/archive/stigmas-lecture-1.pdf" },
              { label: "Lecture 2", file: "/resources/archive/stigmas-lecture-2.pdf" },
              { label: "Interactive", file: "/resources/archive/stigmas-interactive.pdf" },
            ],
          },
          {
            id: "social-determinants",
            title: "Social Determinants of Health Explained",
            kind: "video",
            videoId: "Mfc-dMTQHbQ",
          },
          {
            id: "age",
            title: "Age",
            kind: "presentation",
            versions: [
              { label: "Slides", file: "/resources/archive/age.pdf" },
            ],
          },
          {
            id: "tuskegee",
            title: "The Tuskegee Syphilis Study and Medical Mistrust",
            kind: "article",
            description:
              "How a 40-year experiment reshaped trust in American medicine.",
            href: "/resources/archive/tuskegee-syphilis-study",
          },
        ],
      },
      {
        slug: "race-and-ethnicity",
        title: "Race and Ethnicity",
        description:
          "Learn about how race and ethnicity have influenced healthcare.",
        resources: [
          {
            id: "race-and-ethnicity",
            title: "Race and Ethnicity",
            kind: "presentation",
          },
          {
            id: "race-ethnicity-puzzle",
            title: "Race and Ethnicity Health Equity Puzzle",
            kind: "activity",
            versions: [
              {
                label: "Puzzle",
                file: "/resources/archive/race-and-ethnicity-puzzle.pdf",
              },
            ],
          },
          {
            id: "indian-health-service",
            title: "The Forced Sterilization of Native American Women",
            kind: "article",
            description:
              "How the Indian Health Service sterilized thousands of Native women and reshaped reproductive trust in Indian Country.",
            href: "/resources/archive/forced-sterilization-native-american-women",
          },
        ],
      },
      {
        slug: "socioeconomic-status",
        title: "Socioeconomic Status",
        description:
          "Learn about how socioeconomic status impacts access to healthcare.",
        resources: [
          {
            id: "socioeconomic-status",
            title: "Socioeconomic Status",
            kind: "presentation",
            versions: [
              { label: "Lecture 1", file: "/resources/archive/socioeconomic-status-lecture-1.pdf" },
              { label: "Lecture 2", file: "/resources/archive/socioeconomic-status-lecture-2.pdf" },
              { label: "Interactive", file: "/resources/archive/socioeconomic-status-interactive.pdf" },
            ],
          },
          {
            id: "medicare",
            title: "Medicare",
            kind: "presentation",
            versions: [
              {
                label: "Slides",
                file: "/resources/archive/medicare-lecture.pdf",
              },
            ],
          },
        ],
      },
      {
        slug: "addiction",
        title: "Addiction",
        description:
          "Learn about addiction and how it is treated in the healthcare field.",
        resources: [
          {
            id: "science-and-stigma",
            title: "The Science and Stigma Behind Addiction",
            kind: "video",
            videoId: "Ohyu3BhhqqA",
          },
          {
            id: "addiction-and-health-equity",
            title:
              "Addiction & Health Equity – Why Recovery Starts with Understanding",
            kind: "video",
            videoId: "_OO9w5bXJIU",
          },
          {
            id: "ryan-leaf",
            title: "Ryan Leaf Event Recording",
            kind: "video",
            description:
              "National Health Equity Week 2025 keynote on addiction, mental health, and the journey to recovery.",
            embedUrl:
              "https://drive.google.com/file/d/1VJRe2yQHI8pql4rekjaf3SbSsfKeTyVm/preview",
          },
        ],
      },
    ] satisfies ArchiveTopic[],
    cbiPriorities: ["Mental health and substance use", "Food insecurity and nutrition", "Access to care and navigation", "Maternal, infant, and reproductive health", "Disease and environmental risk", "Housing and homelessness"],
    cbi: [
      {
        id: "university-of-central-florida",
        chapter: "University of Central Florida",
        region: "South",
        priority: "Disease and environmental risk",
        spotlight: true,
        partner: "Tobacco Free Orange County",
        summary:
          "Members ran a Photovoice project documenting tobacco advertising near places where young people spend time in Orange County. Tobacco Free Orange County accepted their findings, and the work earned the chapter a meeting with the District 1 County Commissioner.",
      },
      {
        id: "the-ohio-state-university",
        chapter: "The Ohio State University",
        region: "Midwest",
        priority: "Maternal, infant, and reproductive health",
        spotlight: true,
        partner: "Moms2B",
        summary:
          "Working on maternal and infant health in Franklin County, the chapter partnered with Moms2B, a program that supports new mothers. Members taught a workshop on transportation barriers to care, made 10 baby blankets, and raised money for baby supplies.",
      },
      {
        id: "binghamton-university",
        chapter: "Binghamton University",
        region: "Northeast",
        priority: "Disease and environmental risk",
        spotlight: true,
        partner: "American Lung Cancer Screening Initiative",
        summary:
          "Focused on lung cancer screening in Broome County, the chapter met four times with the American Lung Cancer Screening Initiative and has applied for a permit to host a 5K that raises awareness of screening.",
      },
      {
        id: "university-of-arkansas",
        chapter: "University of Arkansas",
        region: "South",
        priority: "Housing and homelessness",
        spotlight: true,
        partner: "New Beginnings",
        summary:
          "Members cooked meals for the 26 residents of New Beginnings, a tiny-home community in Northwest Arkansas for people experiencing homelessness, and contributed 80 volunteer hours.",
      },
      {
        id: "university-of-texas-at-austin",
        chapter: "University of Texas at Austin",
        region: "South",
        priority: "Food insecurity and nutrition",
        spotlight: true,
        partner: "UT Outpost",
        summary:
          "Working on food security, members made tote bags for UT Outpost, the campus food pantry, and ran a booth on food deserts during Public Health Week.",
      },
      {
        id: "university-of-california-los-angeles",
        chapter: "University of California, Los Angeles",
        region: "West Coast",
        priority: "Disease and environmental risk",
        spotlight: true,
        summary:
          "Investigating lead contamination in Westwood, the chapter wrote step-by-step instructions for using lead test kits and shared them with chapters across the national network.",
      },
      {
        id: "purdue-university",
        chapter: "Purdue University",
        region: "Midwest",
        priority: "Mental health and substance use",
        summary:
          "Purdue University is developing a community-based initiative on mental health and substance use in Tippecanoe County, Indiana, working with local community-based organizations on a priority identified in official community health assessments.",
      },
      {
        id: "university-of-connecticut",
        chapter: "University of Connecticut",
        region: "Northeast",
        priority: "Mental health and substance use",
        summary:
          "University of Connecticut is developing a community-based initiative on mental health and substance use in eastern Connecticut, working with local community-based organizations on a priority identified in official community health assessments.",
      },
      {
        id: "university-of-south-carolina",
        chapter: "University of South Carolina",
        region: "South",
        priority: "Mental health and substance use",
        summary:
          "University of South Carolina is developing a community-based initiative on mental health in Columbia, South Carolina, working with local community-based organizations on a priority identified in official community health assessments, in partnership with campus partner organizations.",
      },
      {
        id: "ohio-university",
        chapter: "Ohio University",
        region: "Midwest",
        priority: "Mental health and substance use",
        summary:
          "Ohio University is developing a community-based initiative on alcohol and drug addiction in Athens County, Ohio, working with local community-based organizations on a priority identified in official community health assessments.",
      },
      {
        id: "princeton-university",
        chapter: "Princeton University",
        region: "Northeast",
        priority: "Mental health and substance use",
        summary:
          "Princeton University is developing a community-based initiative on mental health in Princeton and Mercer County, New Jersey, working with local community-based organizations on a priority identified in official community health assessments.",
      },
      {
        id: "university-of-california-berkeley",
        chapter: "University of California, Berkeley",
        region: "West Coast",
        priority: "Mental health and substance use",
        summary:
          "University of California, Berkeley is developing a community-based initiative on behavioral health in the City of Berkeley, working with local community-based organizations on a priority identified in official community health assessments.",
      },
      {
        id: "university-of-california-riverside",
        chapter: "University of California, Riverside",
        region: "West Coast",
        priority: "Mental health and substance use",
        summary:
          "University of California, Riverside is developing a community-based initiative on mental and behavioral health in Riverside County, California, working with local community-based organizations on a priority identified in official community health assessments.",
      },
      {
        id: "pomona-college",
        chapter: "Pomona College",
        region: "West Coast",
        priority: "Mental health and substance use",
        summary:
          "Pomona College is developing a community-based initiative on overdose prevention in Los Angeles County, working with local community-based organizations on a priority identified in official community health assessments.",
      },
      {
        id: "university-of-southern-california",
        chapter: "University of Southern California",
        region: "West Coast",
        priority: "Mental health and substance use",
        summary:
          "University of Southern California is developing a community-based initiative on healthcare access for people affected by drug use in Los Angeles County, working with local community-based organizations on a priority identified in official community health assessments.",
      },
      {
        id: "university-of-toronto",
        chapter: "University of Toronto",
        region: "International",
        priority: "Mental health and substance use",
        summary:
          "University of Toronto is developing a community-based initiative on the health of Indigenous, unhoused, and elderly residents in Toronto, working with local community-based organizations on a priority identified in official community health assessments.",
      },
      {
        id: "carnegie-mellon-university",
        chapter: "Carnegie Mellon University",
        region: "Northeast",
        priority: "Food insecurity and nutrition",
        partner: "412 Food Rescue",
        summary:
          "Carnegie Mellon University is developing a community-based initiative on food insecurity in Allegheny County, Pennsylvania, working with local community-based organizations on a priority identified in official community health assessments, in partnership with 412 Food Rescue.",
      },
      {
        id: "university-of-florida",
        chapter: "University of Florida",
        region: "South",
        priority: "Food insecurity and nutrition",
        partner: "Bread of the Mighty Food Bank",
        summary:
          "University of Florida is developing a community-based initiative on food access and wellness in Alachua County, Florida, working with local community-based organizations on a priority identified in official community health assessments, in partnership with Bread of the Mighty Food Bank.",
      },
      {
        id: "university-of-michigan",
        chapter: "University of Michigan",
        region: "Midwest",
        priority: "Food insecurity and nutrition",
        summary:
          "University of Michigan is developing a community-based initiative on access to healthy food in Ann Arbor, Michigan, working with local community-based organizations on a priority identified in official community health assessments.",
      },
      {
        id: "harvard-university",
        chapter: "Harvard University",
        region: "Northeast",
        priority: "Food insecurity and nutrition",
        summary:
          "Harvard University is developing a community-based initiative on food insecurity in Boston, working with local community-based organizations on a priority identified in official community health assessments.",
      },
      {
        id: "cuny-hunter-college",
        chapter: "CUNY Hunter College",
        region: "Northeast",
        priority: "Food insecurity and nutrition",
        summary:
          "CUNY Hunter College is developing a community-based initiative on access to nutritious food in New York City, working with local community-based organizations on a priority identified in official community health assessments.",
      },
      {
        id: "university-of-maryland",
        chapter: "University of Maryland",
        region: "South",
        priority: "Food insecurity and nutrition",
        summary:
          "University of Maryland is developing a community-based initiative on diabetes and heart disease prevention in the Washington, D.C. area, working with local community-based organizations on a priority identified in official community health assessments.",
      },
      {
        id: "university-of-georgia",
        chapter: "University of Georgia",
        region: "South",
        priority: "Food insecurity and nutrition",
        summary:
          "University of Georgia is developing a community-based initiative on community wellness in Athens, Georgia, working with local community-based organizations on a priority identified in official community health assessments.",
      },
      {
        id: "georgia-institute-of-technology",
        chapter: "Georgia Institute of Technology",
        region: "South",
        priority: "Access to care and navigation",
        summary:
          "Georgia Institute of Technology is developing a community-based initiative on access to routine wellness screening in metro Atlanta, working with local community-based organizations on a priority identified in official community health assessments.",
      },
      {
        id: "mcgill-university",
        chapter: "McGill University",
        region: "International",
        priority: "Access to care and navigation",
        summary:
          "McGill University is developing a community-based initiative on access to primary care and navigating the health system in Montreal, working with local community-based organizations on a priority identified in official community health assessments.",
      },
      {
        id: "ursinus-college",
        chapter: "Ursinus College",
        region: "Northeast",
        priority: "Access to care and navigation",
        partner: "the Phoenixville Free Clinic",
        summary:
          "Ursinus College is developing a community-based initiative on access to healthcare and insurance coverage in Montgomery and Chester Counties, Pennsylvania, working with local community-based organizations on a priority identified in official community health assessments, in partnership with the Phoenixville Free Clinic.",
      },
      {
        id: "duke-university",
        chapter: "Duke University",
        region: "South",
        priority: "Access to care and navigation",
        summary:
          "Duke University is developing a community-based initiative on health insurance and healthcare access in Durham County, North Carolina, working with local community-based organizations on a priority identified in official community health assessments.",
      },
      {
        id: "florida-international-university",
        chapter: "Florida International University",
        region: "South",
        priority: "Access to care and navigation",
        summary:
          "Florida International University is developing a community-based initiative on healthcare access in Miami-Dade County, working with local community-based organizations on a priority identified in official community health assessments.",
      },
      {
        id: "university-of-massachusetts-amherst",
        chapter: "University of Massachusetts Amherst",
        region: "Northeast",
        priority: "Access to care and navigation",
        summary:
          "University of Massachusetts Amherst is developing a community-based initiative on health literacy and transportation to medical appointments in the Amherst area, working with local community-based organizations on a priority identified in official community health assessments.",
      },
      {
        id: "cornell-university",
        chapter: "Cornell University",
        region: "Northeast",
        priority: "Access to care and navigation",
        summary:
          "Cornell University is developing a community-based initiative on transportation barriers to care in Tompkins County, New York, working with local community-based organizations on a priority identified in official community health assessments.",
      },
      {
        id: "howard-university",
        chapter: "Howard University",
        region: "South",
        priority: "Access to care and navigation",
        partner: "Whitman-Walker Health",
        summary:
          "Howard University is developing a community-based initiative on healthcare access in Washington, D.C., working with local community-based organizations on a priority identified in official community health assessments, in partnership with Whitman-Walker Health.",
      },
      {
        id: "washington-university-in-st-louis",
        chapter: "Washington University in St. Louis",
        region: "Midwest",
        priority: "Maternal, infant, and reproductive health",
        summary:
          "Washington University in St. Louis is developing a community-based initiative on reproductive health and justice in St. Louis, working with local community-based organizations on a priority identified in official community health assessments.",
      },
      {
        id: "ithaca-college",
        chapter: "Ithaca College",
        region: "Northeast",
        priority: "Maternal, infant, and reproductive health",
        partner: "Moms Plus+",
        summary:
          "Ithaca College is developing a community-based initiative on maternal and infant health in Tompkins County, New York, working with local community-based organizations on a priority identified in official community health assessments, in partnership with Moms Plus+.",
      },
      {
        id: "university-of-pittsburgh",
        chapter: "University of Pittsburgh",
        region: "Northeast",
        priority: "Maternal, infant, and reproductive health",
        summary:
          "University of Pittsburgh is developing a community-based initiative on housing and maternal health in Allegheny County, Pennsylvania, working with local community-based organizations on a priority identified in official community health assessments.",
      },
      {
        id: "university-of-pennsylvania",
        chapter: "University of Pennsylvania",
        region: "Northeast",
        priority: "Disease and environmental risk",
        summary:
          "University of Pennsylvania is developing a community-based initiative on community health risks in Philadelphia, working with local community-based organizations on a priority identified in official community health assessments.",
      },
    ] satisfies CbiEntry[],
  },
};
