// All deck copy lives here. Slide components only lay it out.
//
// Branch cs6971-final-pitch (1 December 2026): the CS 3971/6971 final pitch,
// 7 or 9 December 2026. Five minutes, eleven slides, then Q&A. Built from
// final-pitch and ordered to the course's "How to pitch" structure
// (Dominic Blakely, 30 November 2026): introduction and hook, problem,
// research, solution, prototype, market, competition, team, finance, road
// map, traction and the ask, then a closing slide (logo, taglines, contact).
// Traction is the Boardwith dashboard on 1 December 2026; Mitacs Accelerate
// was approved that day. Each slide answers a line of the rubric (README).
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
  // ─── 1 Introduction and hook ────────────────────────────────────────
  {
    id: 'cover',
    number: 1,
    title: 'Introduction',
    layout: 'L1',
    theme: 'teal',
    headline: 'The gates change. The face doesn’t.',
    sub: 'Checked travel companions on the same flights, for anyone who shouldn’t fly alone. Starting between Canada and India.',
    timing: { five: 36, twenty: 36 },
    notes: {
      five: '“Four flights. Three connections. My mother’s first time flying alone: Fredericton, Toronto, Dubai, Delhi, and home to Indore. I couldn’t go with her. I searched Facebook and WhatsApp groups for someone on her route. Nobody. I watched her through the glass at Fredericton airport, and then I couldn’t reach her. In Dubai, a stranger walked her to the right terminal. She got lucky. I’m Aditya Bhosale, founder of Boardwith. We replace that luck with a checked companion on the same flights.”',
      twenty: [
        'The hook is the story (the course’s third kind of hook: the problem itself). Open cold, before your name. Slow down on “Nobody.” and “She got lucky.”',
        'The slide carries what the course asks of a title slide: name and logo, the sector (travel companions), and how to reach you.',
        'Hard stop at 5:00. The script runs about 4:50; rehearse to 4:40 so a pause doesn’t cost you the close on slide 11.',
      ],
    },
  },

  // ─── 2 Problem ──────────────────────────────────────────────────────
  {
    id: 'problem',
    number: 2,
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
    timing: { five: 32, twenty: 32 },
    notes: {
      five: '“Airline help stops at each gate. No one stays with them on the flight or through the layover. One son couldn’t reach his mother for 45 minutes after she missed her Toronto connection. A 67-year-old traveller booked a wheelchair and was still alone for half an hour. So families book wheelchairs for parents who can walk: over 30% of passengers on India–US flights ask for one, and India now lets airlines charge for it.”',
      twenty: [
        'Rubric: problem and pain points, justified with data. Who feels it (families and the traveller), what they do now (wheelchair bookings, groups, a second ticket) and why it’s worth solving (hours out of contact).',
        'Never present the wheelchair point as a criticism of people who use one. People who need a wheelchair still get it free, as they should.',
        'If asked who the customer is: need follows being alone, new to flying and short on English, not age. Two of our six interviewees would not buy.',
      ],
    },
  },

  // ─── 3 Research ─────────────────────────────────────────────────────
  {
    id: 'research',
    number: 3,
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
    timing: { five: 27, twenty: 27 },
    notes: {
      five: '“We surveyed 401 people and interviewed six families and travellers. 59% found trustworthy help hard to find. 77% said verified identity is what makes them trust a co-passenger. And 58% of people who arrange travel for others would use us. We were wrong about age: the need follows being alone and new to flying. So we start with parents flying alone for the first time.”',
      twenty: [
        'Rubric: problem justified with data, and market viability. Say the numbers, then what changed because of them.',
        'If asked about the sample: five of six interviews came through my own network, and the survey went through our channels. That’s why the pilot asks for a refundable deposit at the full fare: a friendly sample can’t fake a payment.',
        'If asked “who would not buy?”: a couple aged 64 and 60 managed fine (“I am 64, not 84”), and one student needed only an hour of help at his connection.',
      ],
    },
  },

  // ─── 4 Solution and value proposition ───────────────────────────────
  {
    id: 'solution',
    number: 4,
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
    timing: { five: 27, twenty: 27 },
    notes: {
      five: '“Boardwith gives that traveller one companion, on the same flights, the whole way. A companion, not a caregiver: often a student already flying home. Both sides pass an ID check, and the companion passes a criminal record check. The family pays up front, and we hold the money until the traveller lands. That’s our value: peace of mind, without a second ticket.”',
      twenty: [
        'Rubric: value proposition. The sub line is the value proposition; say it word for word.',
        'If asked “why pay when airline help exists?”: airline help depends on screening, and it hands a parent over airport by airport. “No one person knew her whole journey.” Every pilot traveller who qualifies still books it; we work alongside it.',
        'Not claimed here because not built yet: in-app trip chat, masked calls and booking-reference (PNR) trip checks. The pilot matches by hand.',
        'The police clearance check is gone (13 November). Required checks: ID for both sides, and a criminal record check for the companion.',
      ],
    },
  },

  // ─── 5 Prototype and progress ───────────────────────────────────────
  {
    id: 'prototype',
    number: 5,
    title: 'Prototype',
    layout: 'L3',
    headline: 'The pilot runs today, end to end, on our own stack.',
    // To show real screenshots, put three images in public/images/ and set
    // `shot` on the first three steps (landscape, names and documents masked).
    steps: [
      { icon: 'signup', title: 'Sign-up', detail: 'Families and companions sign up at boardwith.com', status: 'Live since 27 Oct', shot: '' },
      { icon: 'id', title: 'ID and selfie check', detail: 'Stripe Identity, for both sides; Certn record check for companions', status: 'Live', shot: '' },
      { icon: 'match', title: 'Screening and matching', detail: 'Our team console screens sign-ups and matches whole journeys', status: 'Live: first match made', shot: '' },
      { icon: 'deposit', title: 'Deposit held', detail: 'Refundable, held until the traveller lands', status: 'Built; opens after legal review', shot: '' },
    ],
    loop: [
      { title: 'Tests', text: '22 sign-ups in 30 days and 16 routes gave 1 match. Trip one runs end to end on JHSC prototype funding.' },
      { title: 'Insights', text: 'Families say yes to the fare. Our own legal review is what keeps deposits closed.' },
      { title: 'Next', text: 'A mobile app (React Native): matching, checks, payment and trip chat in one flow.' },
    ],
    sources: ['Boardwith pilot and dashboard, 27 October–1 December 2026. JHSC Accelerator Prototype Funding, November 2026.'],
    timing: { five: 29, twenty: 29 },
    notes: {
      five: '“This isn’t a concept. Our pilot went live on October 27th. Families and companions sign up at boardwith.com, Stripe Identity checks their IDs, and our team console screens and matches them. The deposit payment is built and opens after our legal review. Twenty-two sign-ups in the last month gave us our first match. Prototype funding now pays for that first trip end to end, and the mobile app comes next.”',
      twenty: [
        'Rubric: prototype quality, understandable and well explained. The course’s order on this slide: progress (the four steps), tests, insights, vision.',
        'Built by: the sign-up API, Stripe Identity and the deposit by Adarsh; the team console by Aditya. Trip chat and masked calls are not built yet: say “next”, never “live”.',
        'The prototype-funded test: one hand-matched trip on our own stack, plus three companions through full verification, logging cost, turnaround and team-hours. We report on 8 January.',
        'Stronger with real screenshots: add three (sign-up form, screening page with names masked, a completed ID check with the document masked) and set `shot` on steps 1–3.',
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
      five: '“Our total addressable market is about 595,000 first-time solo journeys a year between India and Canada and India and the US: up to 193 million dollars. We serve India–Canada first: 183,000 journeys, 41 to 59 million dollars. By year three we plan to win 20,160 journeys, about 6 million dollars in bookings.”',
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
      five: '“Families have options, and they all help. Airline help depends on screening, and it changes hands at every gate. Flying along costs a second ticket. Matching sites and community groups don’t check anyone. Boardwith is the only option that is checked, stays through every connection, and doesn’t need a second ticket.”',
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
    timing: { five: 24, twenty: 24 },
    notes: {
      five: '“Why us? I lived this twice, and I built identity verification at Copart. Adarsh, our CTO, is a software architect at Tavant and built our sign-up, ID check and payments. Shivani runs companion recruitment and support. And today, Mitacs approved my internship, so I can work on Boardwith full-time.”',
      twenty: [
        'Rubric: team clearly presented, values aligned with the problem. Each person’s first line ties them to trust: lived it, checks it, supports it.',
        'Mitacs Accelerate: approved on 1 December 2026, with Dr. Kenneth Kent (UNB) as academic supervisor. Our C$7,500 share comes from the raise; the internship award is C$15,000. We’re also incubated at Energia Ventures.',
        'If asked about time: Adarsh and Shivani give 15–20 hours a week each. The founders’ split and vesting are agreed and get signed before the SAFE closes.',
      ],
    },
  },

  // ─── 9 Financial model ──────────────────────────────────────────────
  {
    id: 'trip-money',
    number: 9,
    title: 'Financial model',
    layout: 'L4',
    headline: 'We keep C$75 a trip: about C$27 after card fees and checks.',
    sub: 'One trip, Delhi to Toronto to Fredericton. Not counted yet: insurance (quotes requested) and our own time.',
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
    leversTitle: 'What makes it bigger',
    levers: [{ value: '≈ C$55', label: 'a trip, if a companion flies 4 times a year', tag: { kind: 'assumption' } }],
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
      'Stripe card fee 2.9% + C$0.30. Certn record check C$24.99 + OneID C$4.99, and two Stripe Identity checks at US$1.50 each (C$1.41 per US$), all with 15% HST. Costs: the C$75,000 plan over 12 months (C$6,250 a month). Plan: Go-to-Market and Execution Outline, 5 October 2026.',
    ],
    timing: { five: 33, twenty: 33 },
    notes: {
      five: '“Here’s one trip. The family pays 275 dollars, the companion earns 200, and after card fees and checks we keep about 27. That’s the floor, because it charges every check to the companion’s first trip. When a companion flies four times a year, we keep about 55. At 27 dollars a trip we break even at about 229 trips a month, and our plan passes that pace in year two. Insurance and our own time aren’t in that 27 yet; our first trip measures both.”',
      twenty: [
        'Rubric: basic financial model and forecast. The course asks for cost structure, revenue streams and the path to break-even: the waterfall is the costs, C$75 a journey is the revenue, the line under it is break-even.',
        'The break-even assumes costs stay at C$6,250 a month (the raise over 12 months), with no salaries. Say so if asked; salaries and support aren’t modelled yet.',
        'If asked “C$27 is thin”: the floor charges every check to the first trip. Levers: trips per companion (≈ C$55 at four a year), price (each extra C$25 adds about C$24 kept), and add-ons later.',
        'The working: C$275 − C$200 − C$8.28 − C$34.48 − C$4.86 = C$27.38. Break-even: C$6,250 ÷ C$27.38 = 229; ÷ C$55.07 = 114. Year 2 runs at 231 journeys a month.',
        'Every price signal is stated, not paid: buyers offered C$150–400 in interviews; none has paid yet.',
        'Companions on the dashboard expect 2 trips each a year: that’s the C$27 floor. Four a year is the ≈ C$55 lever.',
      ],
    },
  },

  // ─── 10 Road map, traction and ask ──────────────────────────────────
  {
    id: 'ask',
    number: 10,
    title: 'Road map, traction and ask',
    layout: 'L1',
    theme: 'teal',
    headline: 'C$75,000 gives us 12 months of runway to our seed round.',
    where: {
      title: 'Traction and road map',
      numbers: [
        { value: '17', label: 'travellers on the waitlist' },
        { value: '5', label: 'companions' },
        { value: '1', label: 'match so far' },
        { value: '22', label: 'sign-ups in 30 days' },
      ],
      road: [
        { when: 'Oct 27', what: 'Pilot site live at boardwith.com', done: true },
        { when: 'Nov', what: 'ID checks live, first match, C$390 JHSC funding', done: true },
        { when: 'Dec 1', what: 'Mitacs internship approved', done: true },
        { when: 'Jan 8', what: 'We report what one trip really costs' },
        { when: 'Month 6', what: '10 pilot trips: match rate, price, safety' },
        { when: 'Month 12', what: '31 journeys a month; seed round' },
      ],
    },
    ask: {
      title: 'The ask',
      value: 'C$75,000',
      instrument: 'Pre-seed SAFE, C$1.5M cap',
      roomTitle: 'What it pays for, over 12 months',
      room: ['The app and infrastructure', 'Checks and support for paid, insured trips', 'Outreach to 31 journeys a month', 'Our share of the approved Mitacs internship'],
      helpTitle: 'From this room',
      help: 'Introductions to angel investors, an insurance broker and a New Brunswick lawyer.',
    },
    sources: [
      'Boardwith dashboard, 1 December 2026 (9 of the 22 sign-ups came in the last 7 days). JHSC Accelerator Prototype Funding, November 2026. Mitacs Accelerate, approved 1 December 2026. Use of funds proposed 30 September 2026: C$75,000 over twelve months.',
    ],
    timing: { five: 30, twenty: 30 },
    notes: {
      five: '“Seventeen travellers and five companions are on our waitlist, with 22 sign-ups in the last 30 days. We’re raising 75,000 dollars on a SAFE: twelve months of runway to our seed round. It pays for the app, checks and support for paid, insured trips, and outreach to reach 31 journeys a month. From this room, we’d value introductions to angel investors, an insurance broker and a New Brunswick lawyer.”',
      twenty: [
        'The course: a measurable road map (dates and metrics) and a clear ask (money, plus connections and advice). The follow-up details are on slide 11.',
        'Update the numbers the night before from the dashboard: `where.numbers` here, and the same sentence in the script. Don’t round up: “signed up” is not “onboarded”, and a match is not a booked trip.',
        'Runway: C$75,000 over 12 months is C$6,250 a month, with no salaries; the Mitacs award funds the founder’s internship. A seed round takes months to close, so we start raising by month 6, with the pilot’s numbers in hand.',
        'If asked “has anyone paid?”: no. Families who heard the fare mostly said yes; deposits open once a New Brunswick lawyer reviews our Terms, and no paid trip runs without insurance.',
        'Use of funds over twelve months: app and infrastructure C$25,000; verification and companion support C$20,000; marketing and outreach C$12,500; insurance and legal C$10,000; Mitacs share C$7,500 (unlocks the C$15,000 internship award). SAFE: post-money, C$1.5M cap, 20% discount, C$10,000 minimum.',
      ],
    },
  },

  // ─── 11 Close ───────────────────────────────────────────────────────
  // The course: repeat the company name and logo, give current contact
  // details, and leave a strong last impression. Leave it up during Q&A.
  {
    id: 'close',
    number: 11,
    title: 'Close',
    layout: 'L1',
    theme: 'teal',
    headline: 'The gates change. The face doesn’t.',
    sub: 'With Boardwith, you can match right, so you travel light.',
    timing: { five: 10, twenty: 10 },
    notes: {
      five: '“My mother got lucky. The next parent shouldn’t need luck. With Boardwith, you can match right, so you travel light. Thank you.”',
      twenty: [
        'Say thank you, then stop talking and wait for questions. Leave this slide up during Q&A so the contact details stay on screen.',
      ],
    },
  },
];
