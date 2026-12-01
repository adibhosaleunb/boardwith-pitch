// All deck copy lives here. Slide components only lay it out.
//
// Branch cs6971-final-pitch (1 December 2026): the CS 3971/6971 final pitch,
// 7 or 9 December 2026. Five minutes, eleven slides, then Q&A. Built from
// final-pitch and set in the order of the last slide of the course's
// "How to pitch" deck (Dominic Blakely, 30 November 2026): introduction,
// hook, problem, research, solution, market, competition, team, road map,
// finance / traction, ask / wrap-up. Traction is the dashboard on
// 1 December 2026. Each slide answers a line of the course rubric (README).
// `notes.five` and `timing.five` hold the live script (5:00 on the timer);
// `twenty` holds delivery notes and answers to have ready for Q&A.
// Interviewees are not named on screen: consent for public use of their
// names and quotes isn't confirmed, and this repository is public.
//
// Inline markup understood by <Rich>:
//   **bold**   *italic*   [FOUNDER INPUT: …]  (renders as a visible placeholder)

export const company = {
  name: 'Boardwith',
  oneLiner: 'The gates change. The face doesn’t.',
  founder: { name: 'Aditya Bhosale', title: 'Founder & CEO' },
  stage: 'Pre-seed',
  confidential: true,
  confidentialLine: 'Pre-seed. Confidential.',
  printLine: 'Boardwith. Pre-seed. Confidential.',
  email: 'aditya.bhosale@boardwith.com',
  website: 'boardwith.com',
};

// The live pitch: the notes tab label and the timer's countdown.
export const pitch = { shortLabel: '5 min', shortSeconds: 300, longLabel: 'Notes', longSeconds: 300 };

// Slide 8. Photos: public/images/team-*.webp. The first line ties each
// person to the problem (the rubric asks for values aligned with it).
export const team = [
  {
    name: 'Aditya Bhosale',
    role: 'Founder & CEO',
    initials: 'AB',
    photo: '/images/team-aditya.webp',
    lines: ['Lived it twice: his own first flight alone, then his mother’s', 'Built identity verification at Copart, 2021–25; MCS at UNB'],
    short: 'Identity verification at Copart',
  },
  {
    name: 'Adarsh Shaw',
    role: 'CTO',
    initials: 'AS',
    photo: '/images/team-adarsh.webp',
    lines: ['Software architect at Tavant', 'Built our sign-up API, ID check and deposit payment'],
    short: 'Software architect at Tavant',
  },
  {
    name: 'Shivani Shinde',
    role: 'HR & Operations',
    initials: 'SS',
    photo: '/images/team-shivani.webp',
    lines: ['MBA in HR and Finance; led frontline service teams', 'Runs companion recruitment, onboarding and support'],
    short: 'Runs companion operations',
  },
];

export const images = {
  lockup: { src: '/images/logo-lockup.png', alt: 'Boardwith', width: 2000, height: 613 },
  cover: {
    src: '/images/cover-story.webp',
    alt: 'Illustration: an older woman in a mustard coat stands alone in a grey airport, holding a phone with no Wi-Fi, under signs pointing in different directions.',
    position: '50% 50%',
  },
  solution: {
    src: '/images/solution-together.webp',
    alt: 'Illustration: the same woman in a warm, bright airport, her hand on the arm of a young companion with a backpack, who points the way to their gate.',
    position: '44% 50%',
  },
};

export const slides = [
  // ─── 1 Introduction ─────────────────────────────────────────────────
  {
    id: 'cover',
    number: 1,
    title: 'Introduction',
    layout: 'L1',
    theme: 'teal',
    headline: 'The gates change. The face doesn’t.',
    sub: 'Checked travel companions on the same flights, for anyone who shouldn’t fly alone. Starting between Canada and India.',
    timing: { five: 10, twenty: 10 },
    notes: {
      five: '“Hi, I’m Aditya Bhosale, founder of Boardwith. We match people flying alone with a checked companion on the same flights.”',
      twenty: [
        'The course asks a title slide for name and logo, the sector (travel companions) and how to reach you. All three are on screen.',
        'Hard stop at 5:00. The script runs about 4:40; rehearse to 4:30 so a pause doesn’t cost you the close.',
      ],
    },
  },

  // ─── 2 Hook ─────────────────────────────────────────────────────────
  {
    id: 'hook',
    number: 2,
    title: 'Hook',
    layout: 'L3',
    headline: 'Four flights, three connections, and no one beside her.',
    sub: 'My mother’s first time flying alone',
    stops: [
      { code: 'YFC', city: 'Fredericton', note: 'I watched her through the glass. Then I couldn’t reach her.' },
      { code: 'YYZ', city: 'Toronto', note: 'Alone through the connection.' },
      { code: 'DXB', city: 'Dubai', note: 'A stranger walked her to the right terminal.', hot: true },
      { code: 'DEL', city: 'Delhi', note: 'Alone through the connection.' },
      { code: 'IDR', city: 'Indore', note: 'Home.' },
    ],
    line: 'She got lucky. Every parent flying alone is counting on the same luck.',
    timing: { five: 32, twenty: 32 },
    notes: {
      five: '“Four flights. Three connections. My mother’s first time flying alone: Fredericton, Toronto, Dubai, Delhi, and home to Indore. I couldn’t go with her, and I found no one on her route in any Facebook or WhatsApp group. I watched her through the glass at Fredericton airport, and then I couldn’t reach her. In Dubai, a stranger walked her to the right terminal. She got lucky. Every parent flying alone is counting on the same luck.”',
      twenty: [
        'The hook is the story (the course’s third kind of hook: the problem itself). Slow down on “She got lucky.”',
        'Dubai is the slide’s one orange point: point to it when you say “a stranger”.',
      ],
    },
  },

  // ─── 3 Problem ──────────────────────────────────────────────────────
  {
    id: 'problem',
    number: 3,
    title: 'The problem',
    layout: 'L3',
    headline: 'Airline help stops at each gate. No one stays with them on the flight or through the layover.',
    journey: {
      stops: [
        { code: 'DEL', city: 'Delhi' },
        { code: 'YYZ', city: 'Toronto', layover: ['Immigration', 'Bags', 'New gate'] },
        { code: 'YFC', city: 'Fredericton' },
      ],
      help: 'Airline help',
      helpNote: 'to the gate',
      flight: 'Alone on the flight',
      layover: 'Alone through the layover',
    },
    numbers: [
      { value: '45 min', label: 'A son in Fredericton couldn’t reach his mother after she missed her Toronto connection.' },
      { value: '25–30 min', label: 'A traveller, 67, was alone after Toronto immigration, despite a wheelchair booking.' },
      { value: '30%+', label: 'of India–US passengers ask for a wheelchair. India now lets airlines charge those who don’t need one.' },
    ],
    sources: [
      'Interviews, September 2026 (6 conversations, in person and by phone).',
      'Onmanorama, 21 September 2026; Gulf News, 18 November 2025; DGCA revised CAR, via Devdiscourse, 31 October 2025.',
    ],
    timing: { five: 28, twenty: 28 },
    notes: {
      five: '“Airline help stops at each gate. No one stays with them on the flight or through the layover. One son couldn’t reach his mother for 45 minutes after she missed her Toronto connection. A 67-year-old traveller booked a wheelchair and was still alone for half an hour. Over 30% of passengers on India–US flights ask for a wheelchair, and India now lets airlines charge those who don’t need one.”',
      twenty: [
        'Rubric: problem and pain points, justified with data. Who feels it (families and the traveller), what they do now (wheelchair bookings, groups, a second ticket) and why it’s worth solving (hours out of contact).',
        'Never present the wheelchair point as a criticism of people who use one. People who need a wheelchair still get it free, as they should.',
        'If asked who the customer is: need follows being alone, new to flying and short on English, not age. Two of our six interviewees would not buy.',
      ],
    },
  },

  // ─── 4 Research ─────────────────────────────────────────────────────
  {
    id: 'research',
    number: 4,
    title: 'Research',
    layout: 'L4',
    headline: '401 survey responses and six interviews shaped what we built.',
    sub: 'Survey, April–May 2026 · interviews, September · 50+ conversations at Fredericton airport',
    stats: [
      { value: '59%', label: 'found trustworthy help for someone flying alone hard to find' },
      { value: '77%', label: 'chose verified identity as the top reason to trust a co-passenger' },
      { value: '58%', label: 'of people who arrange travel for others said they would use it' },
    ],
    heard: {
      title: 'What we heard',
      quotes: [
        { text: 'No one person knew her whole journey.', by: 'A son in Fredericton, on airline help' },
        { text: 'I would not want somebody treating me like a patient.', by: 'A traveller, 67, on her first solo trip' },
      ],
    },
    changed: {
      title: 'What we changed',
      items: [
        'Need follows being alone and new to flying, not age',
        'Parents flying alone come first, then first-time students',
        'Full journeys only: one companion the whole way',
        'A companion, not a caregiver, with both sides checked',
      ],
    },
    sources: [
      'Survey of 401 respondents, April–May 2026 (LinkedIn, UNB groups, community groups and in person); 58% is of the 98 respondents who arrange travel for others.',
      'Six interviews, September 2026, and 50+ conversations at Fredericton airport and by phone.',
    ],
    timing: { five: 25, twenty: 25 },
    notes: {
      five: '“We surveyed 401 people and interviewed six. 59% found trustworthy help hard to find. 77% said verified identity is what makes them trust a co-passenger. 58% of people who arrange travel for others would use us. And we were wrong about age: the need follows being alone and new to flying.”',
      twenty: [
        'Rubric: problem justified with data, and market viability. Say the numbers, then what changed because of them.',
        'If asked about the sample: five of six interviews came through my own network, and the survey went through our channels. That’s why the pilot asks for a refundable deposit at the full fare: a friendly sample can’t fake a payment.',
        'If asked “who would not buy?”: a couple aged 64 and 60 managed fine (“I am 64, not 84”), and one student needed only an hour of help at his connection.',
      ],
    },
  },

  // ─── 5 Solution and value proposition ───────────────────────────────
  {
    id: 'solution',
    number: 5,
    title: 'Solution and value proposition',
    layout: 'L2',
    headline: 'One checked companion on the same flights, the whole way.',
    sub: 'Peace of mind for families, without buying a second ticket.',
    lines: [
      { icon: 'plane', text: 'One person, every connection', detail: 'Often a student already flying home' },
      { icon: 'shield', text: 'Both sides checked', detail: 'Companion: ID and criminal record. Traveller: ID.' },
      { icon: 'hold', text: 'Payment held until arrival', detail: 'Rematch or refund if a companion cancels' },
      { icon: 'support', text: 'On call for every trip', detail: 'Missed check-ins escalated; airline help stays booked' },
    ],
    // App screens from Figma (app UI v2). Export three phone screens as PNG
    // (portrait, 390 × 844 or similar) to public/images/ and set each `src`.
    // When all three are set they replace the illustration on the right.
    app: {
      title: 'The app, in design',
      items: [
        { src: '', alt: 'App screen: booking a companion for a parent’s flights', caption: 'Book for a parent' },
        { src: '', alt: 'App screen: your match, both sides checked', caption: 'Your checked match' },
        { src: '', alt: 'App screen: travel day, the family view', caption: 'Travel day, family view' },
      ],
    },
    proof: { title: 'The pilot, live', items: [] },
    sources: ['Interviews, September 2026. Stripe Identity; Certn. Boardwith Terms v1.1 (draft).'],
    timing: { five: 26, twenty: 26 },
    notes: {
      five: '“So Boardwith gives that traveller one companion, on the same flights, the whole way. A companion, not a caregiver: often a student already flying home. Both sides pass an ID check, the companion passes a criminal record check, and we hold the family’s payment until the traveller lands. Peace of mind, without a second ticket.”',
      twenty: [
        'Rubric: value proposition. The sub line is the value proposition; say it word for word.',
        'If asked “why pay when airline help exists?”: airline help depends on screening, and it hands a parent over airport by airport. “No one person knew her whole journey.” Every pilot traveller who qualifies still books it; we work alongside it.',
        'Not built yet, so not claimed as live: in-app trip chat, masked calls and booking-reference (PNR) trip checks. The pilot matches by hand.',
        'The police clearance check is gone (13 November). Required checks: ID for both sides, and a criminal record check for the companion.',
      ],
    },
  },

  // ─── 6 Market ───────────────────────────────────────────────────────
  {
    id: 'market',
    number: 6,
    title: 'Market',
    layout: 'L4',
    headline: 'TAM, SAM and SOM: we start with 183,000 journeys a year.',
    sizes: [
      {
        key: 'tam',
        name: 'TAM',
        journeys: 594605,
        value: 'C$134–193M a year',
        label: 'About 595,000 first-time solo journeys a year on two routes: India–Canada and India–US.',
        tag: { kind: 'estimate' },
      },
      {
        key: 'sam',
        name: 'SAM',
        journeys: 182605,
        value: 'C$41–59M a year',
        label: 'About 183,000 a year on our first route, India–Canada: parents and students flying alone for the first time.',
        tag: { kind: 'estimate' },
      },
      {
        key: 'som',
        name: 'SOM',
        journeys: 20160,
        value: '≈ C$6M in bookings, year 3',
        label: '20,160 journeys (11% of SAM): C$1.51M revenue at C$75 a journey. Year 1: 372 in Atlantic Canada.',
        tag: { kind: 'projection' },
      },
    ],
    scaleNote: 'Circles to scale by journeys',
    who: 'Who first: adult children in Canada booking for a parent flying alone; then first-time international students.',
    sources: [
      'Values at our prices, C$225–325 a journey; SOM bookings at a C$300 average.',
      'Statistics Canada, 2024 (878,000 India–Canada visitor journeys). Parents: about 88,000 (estimate). IRCC study permits, 2025 (94,605). NTTO, 2025 (2.06M Indian visitors to the US × 2 × 10%). Plan: Go-to-Market and Execution Outline, 5 October 2026.',
    ],
    timing: { five: 24, twenty: 24 },
    notes: {
      five: '“Our total market is about 595,000 first-time solo journeys a year between India and Canada and India and the US: up to 193 million dollars. We serve India–Canada first: 183,000 journeys, 41 to 59 million. By year three we plan to win 20,160 journeys, about 6 million dollars in bookings.”',
      twenty: [
        'Rubric: target market and viability, with data. Start broad, define the serviceable segment, then justify the obtainable share (the course’s order).',
        'The hardest question: “SOM is 11% of SAM by year 3. Isn’t that aggressive?” Answer: it’s 17.5% of parent journeys and about 5% of student journeys; matching is by flight, so each new city adds travellers to the same routes; adding India–US brings the share needed to about 3.4%.',
        'Why 878,000 isn’t the TAM: it counts every visitor journey from India, and most of those travellers don’t need a companion.',
        'Working: TAM 594,605 × C$225–325 = C$134–193M. SAM 182,605 (about 88,000 parents + 94,605 students) × C$225–325 = C$41–59M. SOM 20,160 × C$300 = C$6.05M bookings; × C$75 = C$1.51M revenue.',
        'India–US is valued at our Canadian-dollar prices; US pricing may differ, so call it an estimate.',
      ],
    },
  },

  // ─── 7 Competition ──────────────────────────────────────────────────
  {
    id: 'competition',
    number: 7,
    title: 'Competition',
    layout: 'L3',
    headline: 'Only Boardwith is checked, stays every connection, and needs no second ticket.',
    options: [
      { name: 'Boardwith', cost: 'C$225–325', us: true },
      { name: 'Airline help', cost: 'Based on screening' },
      { name: 'Airport escort', cost: 'From C$282.50' },
      { name: 'Family flies along', cost: 'A second ticket' },
      { name: 'Matching sites', cost: 'US$25–75' },
      { name: 'Community groups', cost: 'Free' },
    ],
    // y = yes, n = no, s = sometimes or varies
    features: [
      { name: 'Background-checked person', marks: 'yyyynn' },
      { name: 'One person, every connection', marks: 'ynnyys' },
      { name: 'Matched on language and needs', marks: 'ynsyss' },
      { name: 'No second ticket or time off', marks: 'yyynyy' },
    ],
    legend: 'Sometimes, or varies',
    sources: ['Company websites reviewed September 2026: MatchMyFlight (matching site), ALLWAYS at Toronto Pearson (airport escort). DGCA revised CAR on wheelchair services, 31 October 2025. Interviews, September 2026.'],
    timing: { five: 22, twenty: 22 },
    notes: {
      five: '“Families have options, and each one helps. Airline help depends on screening, and it changes hands at every gate. Flying along costs a second ticket. Matching sites and community groups don’t check anyone. Boardwith is the only option that is checked, stays through every connection, and needs no second ticket.”',
      twenty: [
        'Rubric: benefit, competitive advantage and differentiation. Name each option’s strength before its gap; the course says never put competitors down.',
        'Airline help “based on screening”: since October 2025, India’s regulator lets airlines charge for wheelchair help when a passenger has no disability or reduced mobility, so whether it’s free depends on that check.',
        'If asked “what stops MatchMyFlight adding checks?”: nothing technical. It has a head start with our exact customers. Our edge is checks on both sides, the held payment and a checked companion pool on one corridor. Never say we have no competition.',
        'If asked “why won’t airlines do this?”: a route like Ahmedabad–Dubai–Toronto–Fredericton can involve several airlines; a person who stays across all of it is outside their model. Airports and airline desks could be a channel later.',
      ],
    },
  },

  // ─── 8 Team ─────────────────────────────────────────────────────────
  {
    id: 'team',
    number: 8,
    title: 'Team',
    layout: 'L4',
    headline: 'A team that has lived the problem and built trust systems before.',
    supportTitle: 'Supported by',
    support: 'Mitacs Accelerate (approved), with Dr. Kenneth Kent, UNB · Energia Ventures (incubator) · JHSC Ventures Summer Institute · Chris Ramsey, mentor',
    sources: ['Team members’ professional histories. Mitacs Accelerate internship, approved 1 December 2026.'],
    timing: { five: 22, twenty: 22 },
    notes: {
      five: '“Why us? I lived this twice, and I built identity verification at Copart. Adarsh, our CTO, is a software architect at Tavant and built our sign-up, ID check and payments. Shivani runs companion recruitment and support. And as of today, Mitacs has approved my internship, so I can work on Boardwith full-time.”',
      twenty: [
        'Rubric: team clearly presented, values aligned with the problem. Each person’s first line ties them to trust: lived it, checks it, supports it.',
        'Mitacs: approved on 1 December 2026, with Dr. Kenneth Kent (UNB) as academic supervisor. Our C$7,500 share comes from the raise; the internship award is C$15,000.',
        'If asked about time: Adarsh and Shivani give 15–20 hours a week each. The founders’ split and vesting are agreed and get signed before the SAFE closes.',
      ],
    },
  },

  // ─── 9 Road map ─────────────────────────────────────────────────────
  {
    id: 'roadmap',
    number: 9,
    title: 'Road map',
    layout: 'L3',
    headline: 'The pilot runs today. Here’s what comes next, and when.',
    // To show real screenshots, put images in public/images/ and set `shot`
    // on a step (landscape, names and documents masked).
    steps: [
      { icon: 'signup', title: 'Sign-up', detail: 'Families and companions sign up at boardwith.com', status: 'Live since 27 Oct', shot: '' },
      { icon: 'id', title: 'ID and selfie check', detail: 'Stripe Identity for both sides; Certn for companions', status: 'Live', shot: '' },
      { icon: 'match', title: 'Screening and matching', detail: 'Our team console screens sign-ups and matches journeys', status: 'Live: first match made', shot: '' },
      { icon: 'deposit', title: 'Deposit held', detail: 'Refundable, held until the traveller lands', status: 'Built; opens after legal review', shot: '' },
    ],
    milestones: [
      { when: 'Apr–May', what: '401 people surveyed', done: true },
      { when: 'Oct 27', what: 'Pilot site live', done: true },
      { when: 'Nov', what: 'ID checks live, first match, C$390 JHSC funding', done: true },
      { when: 'Dec 1', what: 'Mitacs internship approved', done: true },
      { when: 'Jan 8', what: 'Real cost of one trip reported' },
      { when: 'Month 6', what: '10 paid, insured pilot trips' },
      { when: 'Month 12', what: '31 journeys a month; seed round' },
    ],
    sources: ['Boardwith pilot, 27 October–1 December 2026. JHSC Accelerator Prototype Funding, November 2026. Months count from the close of this round.'],
    timing: { five: 27, twenty: 27 },
    notes: {
      five: '“The pilot is live. Families and companions sign up on our site, Stripe Identity checks their IDs, our team console screens and matches them, and the deposit is built. Next: on January 8th we report what one trip really costs. Then paid, insured pilot trips: ten by month six, and 31 journeys a month by month twelve.”',
      twenty: [
        'Rubric: prototype quality, and the course’s measurable road map: what’s done, what’s next, with dates and metrics.',
        'Built by: the sign-up API, Stripe Identity and the deposit by Adarsh; the team console by Aditya. Trip chat and masked calls are not built yet: say “next”, never “live”.',
        'The prototype-funded test: one hand-matched trip on our own stack, plus three companions through full verification, logging cost, turnaround and team-hours. We report on 8 January.',
        'If asked “has anyone paid?”: no. Families who heard the fare mostly said yes; deposits open once a New Brunswick lawyer reviews our Terms, and no paid trip runs without insurance.',
      ],
    },
  },

  // ─── 10 Finance and traction ────────────────────────────────────────
  {
    id: 'finance',
    number: 10,
    title: 'Finance and traction',
    layout: 'L4',
    headline: 'Sign-ups are growing, and each trip keeps about C$27.',
    traction: {
      title: 'Traction, 1 December',
      numbers: [
        { value: '17', label: 'travellers on the waitlist' },
        { value: '5', label: 'companions, 2 trips each a year expected' },
        { value: '16', label: 'routes so far' },
        { value: '1', label: 'match so far' },
        { value: '22', label: 'sign-ups in 30 days, 9 in the last 7' },
      ],
    },
    waterfall: {
      steps: [
        { key: 'pays', label: 'Family pays', value: 275, display: 'C$275', kind: 'total' },
        { key: 'companion', label: 'Companion', value: -200, display: '−C$200', kind: 'companion' },
        { key: 'card', label: 'Card fee', value: -8.28, display: '−C$8.28', kind: 'cost' },
        { key: 'record', label: 'Record check', value: -34.48, display: '−C$34.48', kind: 'cost' },
        { key: 'id', label: 'ID checks', value: -4.86, display: '−C$4.86', kind: 'cost' },
        { key: 'kept', label: 'We keep', value: 27.38, display: '≈ C$27', kind: 'kept' },
      ],
    },
    under: '**Break-even:** about 229 trips a month cover C$6,250 a month of costs at C$27 a trip, or 114 if companions fly 4 times a year. Our plan passes that pace in year 2.',
    lever: { value: '≈ C$55', label: 'a trip, if a companion flies 4 times a year', tag: { kind: 'assumption' } },
    projection: {
      title: 'Three-year forecast',
      tag: { kind: 'projection' },
      rows: [
        { year: 'Year 1', where: 'Atlantic Canada', journeys: '372', revenue: 'C$27,900' },
        { year: 'Year 2', where: 'Eastern Canada', journeys: '2,772', revenue: 'C$207,900' },
        { year: 'Year 3', where: 'All of Canada', journeys: '20,160', revenue: 'C$1.51M' },
      ],
      columns: { journeys: 'journeys', revenue: 'at C$75 kept' },
    },
    sources: [
      'Boardwith dashboard, 1 December 2026. Stripe 2.9% + C$0.30; Certn + OneID record check; Stripe Identity US$1.50 per check; HST included. Costs: C$75,000 over 12 months.',
    ],
    timing: { five: 33, twenty: 33 },
    notes: {
      five: '“And it’s moving: 17 travellers on the waitlist, 5 companions and 16 routes, with 22 sign-ups in the last 30 days, 9 of them in the last week. On one trip, the family pays 275 dollars, the companion earns 200, and after fees and checks we keep about 27, or about 55 when a companion flies four times a year. We break even at about 229 trips a month, a pace our plan passes in year two.”',
      twenty: [
        'Rubric: basic financial model and forecast. The course asks for costs, revenue streams and the path to break-even: the waterfall is the costs, C$75 a journey is the revenue, the line under it is break-even.',
        'Traction is from the dashboard, 1 December. Sign-ups: 15 direct, 6 through our network, 1 from Facebook. Travel dates: 12 in December, 5 in January, 1 each in March and April, 3 already past.',
        'The break-even assumes costs stay at C$6,250 a month (the raise over 12 months), with no salaries. Say so if asked. Insurance and our own time per trip aren’t in the C$27 yet; our first trip measures both.',
        'If asked “C$27 is thin”: the floor charges every check to the first trip. Companions expect 2 trips a year today (dashboard). Levers: trips per companion (≈ C$55 at four a year), price (each extra C$25 adds about C$24 kept), add-ons later.',
        'The working: C$275 − C$200 − C$8.28 − C$34.48 − C$4.86 = C$27.38. Break-even: C$6,250 ÷ C$27.38 = 229; ÷ C$55.07 = 114. Year 2 runs at 231 journeys a month.',
      ],
    },
  },

  // ─── 11 Ask and wrap-up ─────────────────────────────────────────────
  {
    id: 'close',
    number: 11,
    title: 'Ask and wrap-up',
    layout: 'L1',
    theme: 'teal',
    headline: 'C$75,000 gives us 12 months of runway to our seed round.',
    seed: {
      title: 'What the seed round will see',
      items: [
        'Paid, insured trips running',
        '10 pilot trips done: match rate, price, safety',
        'The real cost of a trip, our time included',
        'The app live, replacing hand-matching',
        '31 journeys a month in Atlantic Canada',
      ],
    },
    ask: {
      title: 'The ask',
      value: 'C$75,000',
      instrument: 'Pre-seed SAFE, C$1.5M cap',
      fundsTitle: 'What it pays for, over 12 months',
      funds: [
        { label: 'App and infrastructure', value: 'C$25,000' },
        { label: 'Checks and companion support', value: 'C$20,000' },
        { label: 'Marketing and outreach', value: 'C$12,500' },
        { label: 'Insurance and legal', value: 'C$10,000' },
        { label: 'Our Mitacs share (approved)', value: 'C$7,500' },
      ],
      helpTitle: 'From this room',
      help: 'Introductions to angel investors, an insurance broker and a New Brunswick lawyer.',
    },
    close: 'With Boardwith, you can match right, so you travel light.',
    sources: [
      'Use of funds proposed 30 September 2026 for twelve months (C$6,250 a month). Mitacs Accelerate internship approved 1 December 2026: our C$7,500 share unlocks a C$15,000 award.',
    ],
    timing: { five: 30, twenty: 30 },
    notes: {
      five: '“We’re raising 75,000 dollars on a SAFE. That’s twelve months of runway to our seed round: the app, checks and support, outreach, and insurance and legal. From this room, we’d value introductions to angel investors, an insurance broker and a New Brunswick lawyer. My mother got lucky. The next parent shouldn’t need luck. With Boardwith, you can match right, so you travel light. Thank you.”',
      twenty: [
        'The course: a clear ask (money, plus connections and advice) and an easy follow-up (logo, email and website on screen).',
        'Runway: C$75,000 over 12 months is C$6,250 a month, with no salaries; the Mitacs award funds the founder’s internship. A seed round takes months to close, so we start raising by month 6, with the pilot’s numbers in hand.',
        'SAFE: post-money, C$1.5M cap (C$75,000 is 5% at the cap), 20% discount, C$10,000 minimum, so up to seven investors.',
        'End on the closing line, say thank you, then stop talking and wait for questions.',
      ],
    },
  },
];
