export interface CaseDecision {
  title: string
  body: string
}

export interface ProcessStep {
  index: string
  title: string
  body: string
}

export interface Challenge {
  challenge: string
  response: string
}

export interface Project {
  slug: string
  index: string
  title: string
  category: string
  type: string
  year: string
  url: string
  description: string
  stack: string[]
  tags: string[]
  image: string
  imageAlt: string
  featured: boolean
  status: string
  role: string
  caseStudy: {
    context: string[]
    features: string[]
    process: ProcessStep[]
    challenges: Challenge[]
    outcomes: string[]
    decisions: CaseDecision[]
    technical: string[]
    note?: string
  }
}

export const projects: Project[] = [
  {
    slug: 'prime',
    index: '01',
    title: 'Prime',
    category: 'Studio site',
    type: 'Business website',
    year: '2026',
    url: 'https://prime-azure-eight.vercel.app',
    description:
      'An independent digital development studio site — services, selected work and contact — with per-page Open Graph images so every route unfurls correctly.',
    stack: ['Nuxt', 'Vue', 'TypeScript', 'SEO'],
    tags: ['Studio site', 'SEO', 'Open Graph'],
    image: '/images/work/prime.png',
    imageAlt: 'Prime studio homepage with a large “Digital Experiences Built to Move Business Forward” headline and a studio dashboard panel.',
    featured: true,
    status: 'Live',
    role: 'Design, frontend development, metadata engineering',
    caseStudy: {
      context: [
        'Prime is my studio site: services, a defined process, engagement models, an FAQ and a selected-work archive. It is built to answer the questions a serious enquiry arrives with — scope, cost, review points and what happens after launch — before that enquiry is sent.',
        'Most studio sites stop at “we build websites”. Prime documents how work is scoped, reviewed and handed over, then shows annotated concept projects with their reasoning attached.'
      ],
      features: [
        'A complete studio narrative: services, process, engagement models and pricing philosophy.',
        'A selected-work archive where every concept is labelled as a concept, with no invented clients or outcomes.',
        'Per-route Open Graph images so shared links unfurl with the correct title and visual.',
        'A project inquiry path that collects scope, budget range and timeline in one conversation.'
      ],
      process: [
        {
          index: '01',
          title: 'Scope the questions',
          body: 'I listed what a serious studio enquiry actually asks — services, cost, review points, handover — and turned each one into a route rather than a paragraph.'
        },
        {
          index: '02',
          title: 'Model the content',
          body: 'Services, process stages and engagement models became typed data, so every page shares the same vocabulary and a new service is a data change, not a layout rebuild.'
        },
        {
          index: '03',
          title: 'Build the interface',
          body: 'Shared layout primitives, one type scale and a restrained motion layer. The visual system had to survive nine page types without a custom one-off for each.'
        },
        {
          index: '04',
          title: 'Metadata and QA',
          body: 'Per-route titles, descriptions, canonicals and social images were verified route by route, followed by keyboard, contrast and responsive checks.'
        }
      ],
      challenges: [
        {
          challenge: 'A studio site has to prove capability without inventing proof.',
          response:
            'The work archive is explicitly concept work and the process is documented in detail. Credibility comes from the method, not from borrowed client logos or invented metrics.'
        },
        {
          challenge: 'Shared links kept unfurling with the homepage card.',
          response:
            'Each route generates its own Open Graph image and metadata, so a service page shared in a message previews as that service.'
        },
        {
          challenge: 'A deep studio site can become a wall of navigation links.',
          response:
            'Navigation is grouped by intent, sections use a consistent label rail, and long pages expose their structure before the reader has to scroll.'
        }
      ],
      outcomes: [
        'A complete studio narrative shipped across services, process, engagement models and FAQ routes.',
        'Every page emits its own title, description, canonical URL and Open Graph image.',
        'A selected-work archive that states plainly which projects are concepts.'
      ],
      decisions: [
        {
          title: 'Structure before decoration',
          body: 'The site leads with what a client needs to decide: services, process, review points and honest boundaries. Visual treatment supports that hierarchy rather than competing with it.'
        },
        {
          title: 'Metadata is part of the build',
          body: 'Every route owns its title, description and social image. Sharing a service page should not produce the homepage card, so Open Graph output is generated per route.'
        },
        {
          title: 'Say what is real',
          body: 'The work archive is explicitly concept work. No traffic, revenue or performance outcomes are claimed, which keeps the portfolio defensible in a real conversation.'
        }
      ],
      technical: [
        'Nuxt routing with shared layout primitives and page-level `useSeoMeta` configuration.',
        'Per-page Open Graph image endpoints that render route titles into share cards.',
        'Self-hosted type scale and controlled image dimensions to avoid layout shift.',
        'Semantic landmarks, visible focus states and keyboard-operable navigation throughout.'
      ],
      note: 'All projects displayed on Prime are self-initiated concept demonstrations, labelled as such on the site itself.'
    }
  },
  {
    slug: 'codeingot',
    index: '02',
    title: 'codeIngot',
    category: 'Education',
    type: 'Learning platform',
    year: '2026',
    url: 'https://codeingot.vercel.app',
    description:
      'A learn-by-building platform with guided lessons, challenge tests and five complete capstone projects for HTML, CSS and JavaScript.',
    stack: ['Nuxt', 'Vue', 'TypeScript', 'Firebase'],
    tags: ['Nuxt', 'Firebase', 'TypeScript'],
    image: '/images/work/codeingot.png',
    imageAlt: 'codeIngot learning platform with a code editor, live preview and test results beside a course catalogue.',
    featured: true,
    status: 'Live',
    role: 'Design, frontend architecture, content system',
    caseStudy: {
      context: [
        'codeIngot teaches HTML, CSS and JavaScript by putting an editor in front of the learner from the first lesson. Every concept ends in a running preview and a challenge checked by real test cases rather than answer matching.',
        'The platform carries hundreds of lessons, a challenge library, structured learning paths and five capstone builds. The interface has to stay legible while holding a lesson, an editor, a preview and test output on one screen.'
      ],
      features: [
        'A real code editor with a sandboxed live preview and captured console output.',
        'Test-case challenges that assert against the rendered result, not a memorised string.',
        'Ordered learning paths that hand a learner from one course to the next.',
        'Progress and streaks stored in the browser, with no account required to start.'
      ],
      process: [
        {
          index: '01',
          title: 'Define the lesson unit',
          body: 'Every lesson has the same shape: one idea, a starter file, a live preview, and a challenge with tests. That consistency is what makes hundreds of lessons maintainable.'
        },
        {
          index: '02',
          title: 'Build the sandbox',
          body: 'Learner code runs in an isolated frame with the console captured and errors surfaced as readable output rather than silent failure.'
        },
        {
          index: '03',
          title: 'Assert on behaviour',
          body: 'Challenges check the rendered result with assertions. A learner can solve an exercise their own way as long as the output behaves correctly.'
        },
        {
          index: '04',
          title: 'Assemble the catalogue',
          body: 'Courses, ordered paths and capstone projects were wired together, with progress derived from completed work instead of a second stored number.'
        }
      ],
      challenges: [
        {
          challenge: 'Executing learner JavaScript safely.',
          response:
            'Code runs inside a sandboxed iframe with no access to the parent page. Console calls are intercepted and errors are shown in context.'
        },
        {
          challenge: 'Fitting an editor, preview, console and tests into one screen.',
          response:
            'The workspace uses a deliberate split layout on desktop and a stacked, tab-like flow on mobile, rather than shrinking four panes into an unreadable grid.'
        },
        {
          challenge: 'Progress that drifts out of sync.',
          response:
            'Course and path progress are computed from completed lessons, so the number cannot disagree with the work behind it.'
        }
      ],
      outcomes: [
        'A working learning environment with editor, preview, console and test feedback on the same page.',
        'A catalogue of courses, ordered paths and five complete capstone builds.',
        'Progress, streaks and unfinished exercises that survive a closed tab without an account.'
      ],
      decisions: [
        {
          title: 'Tests instead of answer checks',
          body: 'A challenge passes only when the output actually behaves correctly. That makes feedback honest and lets a learner solve the same exercise in more than one way.'
        },
        {
          title: 'Progress is derived',
          body: 'Course progress is computed from completed lessons rather than stored as a separate number, so it can never drift out of sync with reality.'
        },
        {
          title: 'Low-friction start',
          body: 'No sign-up wall before the first lesson. The product earns the account request later, once a learner has something worth keeping.'
        }
      ],
      technical: [
        'Nuxt and Vue with TypeScript across the application surface.',
        'Firebase-backed content and progress for authenticated features.',
        'Sandboxed iframe execution with console interception for learner code.',
        'Route-level code splitting so a lesson page does not ship the whole catalogue.'
      ]
    }
  },
  {
    slug: 'sungrid',
    index: '03',
    title: 'SunGrid Energy',
    category: 'Energy',
    type: 'Business website',
    year: '2026',
    url: 'https://sungrid-gamma.vercel.app',
    description:
      'An engineering-led solar company site for Nigerian homes and business — system design, product pages and a load-first preliminary quote.',
    stack: ['Vue', 'SEO', 'Design system'],
    tags: ['Vue', 'Solar energy', 'SEO'],
    image: '/images/work/sungrid.png',
    imageAlt: 'SunGrid Energy homepage with a solar hero, a system configuration panel and load-first sizing figures.',
    featured: true,
    status: 'Live',
    role: 'Design, frontend development, content structure',
    caseStudy: {
      context: [
        'Solar is easy to sell with big numbers and hard to sell with honest ones. SunGrid takes the harder route: a load-first sizing model, a catalogue that labels its pricing as illustrative, and project records that state the limits of what can be claimed without measurement.',
        'The site has to work for a homeowner comparing their first system and for a business operator who already knows what a hybrid inverter does. That means a layered information architecture rather than one long pitch.'
      ],
      features: [
        'A preliminary sizing calculator that exposes its formula, losses and depth-of-discharge assumptions.',
        'Solution categories for residential, commercial, industrial and water pumping systems.',
        'A product catalogue with specifications, demo pricing, and an explicit verification notice.',
        'Demonstration project records showing challenge, proposed system and honest scope.'
      ],
      process: [
        {
          index: '01',
          title: 'Start from the load',
          body: 'The content model begins with appliances, daily hours and the backup window. Equipment is chosen after those numbers, not before.'
        },
        {
          index: '02',
          title: 'Build the component set',
          body: 'Specification rows, product cards, comparison blocks and solution categories share one system, so dense technical content stays consistent across the site.'
        },
        {
          index: '03',
          title: 'Make the calculator transparent',
          body: 'The sizing tool separates essential and optional loads, applies stated losses and depth of discharge, and shows exactly what it assumed.'
        },
        {
          index: '04',
          title: 'Disclose and QA',
          body: 'Demo pricing, illustrative figures and unverified company numbers were labelled, then the build went through contrast, keyboard and small-screen checks.'
        }
      ],
      challenges: [
        {
          challenge: 'Solar numbers invite overclaiming.',
          response:
            'Every estimate shows its assumptions and every demo price is labelled. A number the customer cannot interrogate is a number they should not trust.'
        },
        {
          challenge: 'Specification tables are hostile on a phone.',
          response:
            'Tables collapse into stacked definition rows with the label attached to each value, so nothing depends on remembering a column header.'
        },
        {
          challenge: 'Three audiences with different vocabulary.',
          response:
            'The site layers solutions by segment — homes, business, industry, agriculture — before presenting equipment, so each visitor starts at their own level.'
        }
      ],
      outcomes: [
        'A full solar site covering solutions, equipment, a sizing calculator and documented project records.',
        'A calculator that exposes its formula, losses and limits instead of returning a black-box number.',
        'Every demonstration figure labelled, so the build can be defended line by line.'
      ],
      decisions: [
        {
          title: 'Show the maths',
          body: 'The calculator displays the assumptions behind its output. A number a customer cannot interrogate is a number they should not trust.'
        },
        {
          title: 'Label the demonstration',
          body: 'Prices, company figures and project records are marked as illustrative. The credibility comes from the method, not from invented proof.'
        },
        {
          title: 'Design for the site visit',
          body: 'Most enquiries arrive on a phone, sometimes at the property. The layouts prioritise readable specifications and a short path to WhatsApp over desktop-only density.'
        }
      ],
      technical: [
        'Vue components with a shared equipment and specification model.',
        'Structured metadata and internal linking for solar, inverter and battery searches.',
        'Responsive tables and specification lists that remain readable at 360px.',
        'Performance budget kept tight for low-bandwidth mobile connections.'
      ],
      note: 'This build is a frontend demonstration. Product pricing, company figures and project records are labelled on the site as illustrative.'
    }
  },
  {
    slug: 'vantage-motors',
    index: '04',
    title: 'Vantage Motors',
    category: 'Automotive',
    type: 'Business website',
    year: '2026',
    url: 'https://dealership-omega.vercel.app',
    description:
      'A Nigerian car dealership with transparent naira pricing, detailed specifications, new arrivals and direct WhatsApp enquiries.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    tags: ['JavaScript', 'Inventory', 'WhatsApp'],
    image: '/images/work/vantage.png',
    imageAlt: 'Vantage Motors dealership homepage with a hero vehicle image, search filters and featured car listings.',
    featured: false,
    status: 'Live demo',
    role: 'Design, frontend development, interaction design',
    caseStudy: {
      context: [
        'Car listings usually fail on the same two things: the price is hidden behind a form, and the specification is spread across a gallery caption and three paragraphs. Vantage puts the listed naira price, condition, mileage and transmission on every card.',
        'The inventory is deliberately curated rather than endless. A smaller collection with complete records is more useful than a large one with gaps.'
      ],
      features: [
        'A searchable inventory with make, model, condition and price filters.',
        'Featured, new-arrival and body-style collections built from the same records.',
        'Direct WhatsApp enquiry links carrying the specific vehicle reference.',
        'A specification block that keeps price, mileage, fuel and transmission together.'
      ],
      process: [
        {
          index: '01',
          title: 'Schema the inventory',
          body: 'One vehicle record holds make, model, year, condition, mileage, transmission, fuel, price and reference. Every view is generated from that record.'
        },
        {
          index: '02',
          title: 'Design the listing card',
          body: 'The card answers the buying questions in order: price, age, mileage, gearbox, fuel, availability. Nothing important hides behind a hover state.'
        },
        {
          index: '03',
          title: 'Wire discovery',
          body: 'Make, model, condition and price filters update a single result set, with featured and new-arrival rails reading from the same data.'
        },
        {
          index: '04',
          title: 'Enquiry and responsive pass',
          body: 'WhatsApp deep links carry the vehicle reference, and the inventory was tested down to small phones where most enquiries start.'
        }
      ],
      challenges: [
        {
          challenge: 'Dealerships often hide price to capture a lead.',
          response:
            'Price is on every card and every listing page. The enquiry asks for a conversation about a specific car, not permission to see a number.'
        },
        {
          challenge: 'Inconsistent photography breaks listing layouts.',
          response:
            'Fixed image ratios, controlled cropping and a defined fallback keep cards aligned even when a seller supplies one photo or six.'
        },
        {
          challenge: 'The same car appearing in several sections with different details.',
          response:
            'Featured, recent and category rails all read from one inventory module, so a record is edited once and updated everywhere.'
        }
      ],
      outcomes: [
        'A searchable inventory with make, model, condition and price filtering.',
        'Featured, new-arrival and body-style collections generated from one vehicle model.',
        'WhatsApp enquiries that arrive with the exact vehicle reference attached.'
      ],
      decisions: [
        {
          title: 'Price on the card',
          body: 'Every listing shows its price in naira before the click. Hiding it adds a step and filters out nobody useful.'
        },
        {
          title: 'One record, many views',
          body: 'Featured, recent and category sections all read from a single inventory model, so a vehicle cannot appear twice with conflicting details.'
        },
        {
          title: 'Enquire where people already are',
          body: 'WhatsApp is the default conversation channel in the market. Deep links carry the vehicle reference so the first message has context.'
        }
      ],
      technical: [
        'Plain JavaScript rendering from a structured inventory module — no framework overhead for a content-led site.',
        'Fixed image ratios and responsive sources to protect layout stability.',
        'Keyboard-accessible filter controls and visible focus states.',
        'Semantic listing markup with descriptive alt text for every vehicle image.'
      ],
      note: 'Inventory, reviews and business details on this build are clearly labelled demonstration content.'
    }
  },
  {
    slug: 'madrasah-al-noor',
    index: '05',
    title: 'Madrasah Al-Noor',
    category: 'Education',
    type: 'Institutional website',
    year: '2026',
    url: 'https://madrasah-murex.vercel.app',
    description:
      "A community Islamic school teaching the Qur'an, Arabic and Islamic studies, with programmes, admissions enquiries and a teacher directory.",
    stack: ['Vue', 'Accessibility', 'Content design'],
    tags: ['Vue', 'Education', 'Admissions'],
    image: '/images/work/madrasah.png',
    imageAlt: 'Madrasah Al-Noor homepage with an Arabic calligraphic accent, programme cards and admissions prompt.',
    featured: false,
    status: 'Live demo',
    role: 'Design, frontend development, content structure',
    caseStudy: {
      context: [
        "Madrasah Al-Noor needs to do two jobs at once: explain five teaching programmes clearly, and make the first conversation with a family easy. The site treats admissions as a conversation rather than a form submission.",
        'Arabic appears as content, not decoration. That means real right-to-left text handling, correct typographic rhythm and no assumption that every visitor reads only one script.'
      ],
      features: [
        'Five programme pages with objectives, entry guidance and age ranges.',
        'A five-step admissions journey that explains what happens after an enquiry.',
        'Teacher profiles prepared for verified credentials rather than invented biographies.',
        'WhatsApp-first contact paths with clear expectations about placement and fees.'
      ],
      process: [
        {
          index: '01',
          title: 'Audit the programmes',
          body: 'Five pathways were separated by objective, age range and entry level, so a family can compare them without reading five pages of overlap.'
        },
        {
          index: '02',
          title: 'Design the admissions conversation',
          body: 'The journey documents what happens after an enquiry: goals, placement, available options, then registration. No form pretends to reserve a place.'
        },
        {
          index: '03',
          title: 'Handle Arabic properly',
          body: 'Arabic content gets its own font stack, line height and direction handling, rather than being pasted into a Latin type scale.'
        },
        {
          index: '04',
          title: 'Accessibility pass',
          body: 'Accordions, tabs and FAQ panels were rebuilt with correct button and region semantics, then checked by keyboard and with a screen reader.'
        }
      ],
      challenges: [
        {
          challenge: 'Five programmes with different ages, levels and formats.',
          response:
            'A single placement conversation replaces a generic registration form. The site explains the questions a family will be asked before they make contact.'
        },
        {
          challenge: 'Arabic and Latin text sharing one page.',
          response:
            'Separate font stacks and direction handling keep both scripts legible. Arabic is treated as content, never as a decorative texture.'
        },
        {
          challenge: 'Teacher profiles without verified credentials.',
          response:
            'Profile slots describe the teaching area and state that names and credentials will be published with approval. The layout is ready; the claims are not invented.'
        }
      ],
      outcomes: [
        'Five programme pages with objectives, age ranges and entry guidance.',
        'A five-step admissions journey that explains the process before anyone is asked for details.',
        'Arabic typography and right-to-left text handled with care across the site.'
      ],
      decisions: [
        {
          title: 'A conversation, not a queue',
          body: 'Placement depends on age, level and goals. The site explains the conversation and what the family will be asked, instead of presenting a generic registration form.'
        },
        {
          title: 'Arabic with dignity',
          body: 'Arabic text gets its own type treatment and direction handling. It never becomes a background pattern with the meaning stripped out.'
        },
        {
          title: 'Publish only what is verified',
          body: 'Teacher names, credentials and photographs stay unpublished until approved. Empty profile slots are honest; invented ones are not.'
        }
      ],
      technical: [
        'Vue with reusable programme and FAQ components.',
        'Right-to-left text support and Arabic font fallbacks.',
        'Accessible accordions with correct button and region semantics.',
        'Mobile-first enquiry paths built around WhatsApp.'
      ],
      note: 'Photography and teacher credentials on this build are placeholders or awaiting approval, and are labelled as such.'
    }
  },
  {
    slug: 'dars-school',
    index: '06',
    title: 'DARS School & Madrasah',
    category: 'Education',
    type: 'Institutional website',
    year: '2026',
    url: 'https://dars-pink-two.vercel.app',
    description:
      "One institution with two paths — a morning school for formal academics and an evening madrasah for Qur'an, Arabic and Islamic studies.",
    stack: ['TypeScript', 'Design system', 'Accessibility'],
    tags: ['TypeScript', 'Education', 'Madrasah'],
    image: '/images/work/dars.png',
    imageAlt: 'DARS School and Madrasah homepage with a “Two paths. One purpose.” headline and morning and evening division cards.',
    featured: false,
    status: 'Live demo',
    role: 'Design, frontend architecture, information architecture',
    caseStudy: {
      context: [
        'DARS is one institution with two distinct divisions, each with its own programmes, faculty, timetable and admissions route. A single navigation tree cannot pretend those journeys are the same.',
        'The site gives each division a clear section while keeping one institutional identity and one administration contact. The challenge is navigation scale without turning the header into a directory.'
      ],
      features: [
        'Two parallel information architectures under one shared brand and header.',
        'Programme catalogues for academic subjects and Islamic studies.',
        'Separate morning-school and evening-madrasah admissions journeys.',
        'A news and guidance section written for families rather than search engines.'
      ],
      process: [
        {
          index: '01',
          title: 'Separate the journeys',
          body: 'I mapped the morning school and the evening madrasah as two parallel trees before designing a single screen, so no template had to pretend the divisions were identical.'
        },
        {
          index: '02',
          title: 'Build the navigation system',
          body: 'Deep sections are grouped into labelled panels with a visible current-section state, plus breadcrumbs inside the tree.'
        },
        {
          index: '03',
          title: 'Share the primitives',
          body: 'Both divisions reuse the same type scale, spacing tokens and content components, which keeps one institutional identity across two structures.'
        },
        {
          index: '04',
          title: 'Content QA',
          body: 'Every route was reviewed for heading order, plain-language labels and a consistent admissions path, then checked for keyboard and screen-reader access.'
        }
      ],
      challenges: [
        {
          challenge: 'Two institutions under one brand and one header.',
          response:
            'The homepage asks the division question first, and each section carries its own colour-free identity through typography and labelling rather than competing colour schemes.'
        },
        {
          challenge: 'A deep page tree that could overwhelm the header.',
          response:
            'Grouped navigation panels keep the top level short while still exposing every programme, admissions route and faculty page within two interactions.'
        },
        {
          challenge: 'Content written for parents and for search engines.',
          response:
            'Headings stay in plain language, with structured data and descriptive metadata added around that copy instead of replacing it with keyword fragments.'
        }
      ],
      outcomes: [
        'Two parallel section trees sharing one header, one visual system and one administration contact.',
        'Separate admissions journeys for the school and the madrasah, each with clear next steps.',
        'Article-style news and guidance pages with their own metadata and shareable URLs.'
      ],
      decisions: [
        {
          title: 'Two paths, one institution',
          body: 'The homepage presents the division choice before anything else. A parent should know within seconds which journey applies to their child.'
        },
        {
          title: 'Group the navigation',
          body: 'Large section menus are grouped into panels with plain-language labels, so depth does not become a wall of links.'
        },
        {
          title: 'One point of contact',
          body: 'Both journeys end at the same administration team. The WhatsApp message carries context about which division the enquiry concerns.'
        }
      ],
      technical: [
        'TypeScript content models shared between both divisions.',
        'Grouped, keyboard-operable navigation panels for a deep page tree.',
        'Consistent heading hierarchy across long institutional pages.',
        'Token-based spacing and type scales reused across every division template.'
      ],
      note: 'Term dates, fees and intake details are presented as confirmed by the administration; the build is a demonstration.'
    }
  },
  {
    slug: 'ramadan-companion',
    index: '07',
    title: 'Ramadan Companion',
    category: 'Seasonal',
    type: 'Web application',
    year: '2026',
    url: 'https://ramadan-frontend.onrender.com',
    description:
      'A companion for the holy month — prayer, fasting, Quran reading and charity tracking, plus duas, recipes and daily reflections.',
    stack: ['React', 'TypeScript', 'Local-first'],
    tags: ['Seasonal', 'Content', 'SEO'],
    image: '/images/work/ramadan.png',
    imageAlt: 'Ramadan Companion dashboard showing prayer times, fasting progress and daily reading.',
    featured: false,
    status: 'Live demo',
    role: 'Design, frontend development, content',
    caseStudy: {
      context: [
        'Ramadan is a month of repeated daily actions: prayer, fasting, reading, giving. A companion app is only useful if checking it takes seconds and recording something feels lighter than not recording it.',
        'The build pairs small daily trackers with a content library of duas, recipes and reflections, so the same place answers both “where am I?” and “what do I read next?”.'
      ],
      features: [
        'Daily prayer and fasting overview with a clear next action.',
        "Qur'an reading progress and charity tracking that persist between visits.",
        'A library of duas, recipes and short daily reflections.',
        'A calm, reading-first layout that works on a low-end phone.'
      ],
      process: [
        {
          index: '01',
          title: 'Model the day',
          body: 'Prayer, fasting, reading and giving were treated as one daily unit, which gave the interface a single home screen instead of four disconnected tools.'
        },
        {
          index: '02',
          title: 'Build light trackers',
          body: 'Each tracker is one tap to record and one glance to read, with local persistence so nothing depends on an account.'
        },
        {
          index: '03',
          title: 'Gather the library',
          body: 'Duas, recipes and reflections were structured by day, so the app can be refreshed for a new year without redesigning anything.'
        },
        {
          index: '04',
          title: 'Test on a small screen',
          body: 'The whole flow was tested at 360px, with large touch targets, readable line lengths and no reliance on hover.'
        }
      ],
      challenges: [
        {
          challenge: 'Daily use has to be faster than not using it.',
          response:
            'The home screen answers “what is next?” immediately, and every tracker is a single tap. Nothing important sits behind a menu.'
        },
        {
          challenge: 'Content changes every year.',
          response:
            'Day-indexed content means a new year is a content update rather than a rebuild of routes or layouts.'
        },
        {
          challenge: 'No account, no lost progress.',
          response:
            'Progress is stored locally and restored on return. The app is useful on the first visit and still useful on the thirtieth.'
        }
      ],
      outcomes: [
        'A daily dashboard covering prayer, fasting, reading and charity in one view.',
        'A day-indexed library of duas, recipes and short reflections.',
        'Progress that persists between visits without asking for an account.'
      ],
      decisions: [
        {
          title: 'Progress without pressure',
          body: 'Trackers show what has been done, never a streak that punishes a missed day. The tone stays supportive rather than gamified.'
        },
        {
          title: 'Local-first by default',
          body: 'Personal progress stays in the browser. No account is required to get value from the app.'
        },
        {
          title: 'Built for a season',
          body: 'Content is structured by day so the app can be refreshed each year without rebuilding the interface.'
        }
      ],
      technical: [
        'React with TypeScript and a small local persistence layer.',
        'Day-indexed content routes for reflections, duas and recipes.',
        'Mobile-first layout tested at 360px with large touch targets.',
        'Seasonal metadata and internal linking for month-specific searches.'
      ],
      note: 'The demo is hosted on a free tier and may take a few seconds to wake from sleep.'
    }
  }
]

export const featuredProjects = projects.filter((project) => project.featured)

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}

export function getAdjacentProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug)
  if (index === -1) return { previous: undefined, next: undefined }
  return {
    previous: projects[(index - 1 + projects.length) % projects.length],
    next: projects[(index + 1) % projects.length]
  }
}

export type ProjectTone = 'violet' | 'cyan' | 'coral' | 'amber'

/** One accent family per project, shared by cards, header and case study. */
const projectTones: Record<string, ProjectTone> = {
  prime: 'violet',
  codeingot: 'cyan',
  sungrid: 'amber',
  'vantage-motors': 'coral',
  'madrasah-al-noor': 'violet',
  'dars-school': 'cyan',
  'ramadan-companion': 'coral'
}

export function getProjectTone(slug: string): ProjectTone {
  return projectTones[slug] ?? 'violet'
}
