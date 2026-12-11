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

// Submission copy: the ?print PDF carries no sources line, no "Pre-seed.
// Confidential." line and no confidentiality note on the cover. Sources stay
// in the speaker notes and in phone reading mode. Set any to true for an
// investor send-ahead.
export const output = { printSources: false, printLine: false, coverConfidential: false };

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
        'Hard stop at 5:00. The script runs about 4:40 at a calm pace, which leaves 20 seconds for a pause or a stumble before the close on slide 11.',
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
      { value: '≈30%', label: 'of Air India’s India–US passengers asked for a wheelchair. India now lets airlines charge those who don’t need one.' },
    ],
    sources: [
      'Interviews I1–I2, documented from about 70 customer interviews, April–September 2026 (Validation Reports, 6 November 2026).',
      'Indian Eagle, 3 November 2025, on early-2025 wheelchair requests (S8); DGCA revised CAR, via The Week / PTI, 31 October 2025 (S7).',
    ],
    timing: { five: 32, twenty: 32 },
    notes: {
      five: '“Airline help stops at each gate. No one stays with them on the flight or through the layover. One son couldn’t reach his mother for 45 minutes after she missed her Toronto connection. A 67-year-old traveller booked a wheelchair and was still alone for half an hour. So families book wheelchairs for parents who can walk: nearly 30% of Air India’s India–US passengers asked for one, and India now lets airlines charge for it.”',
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
    headline: '400+ surveys and about 70 customer interviews shaped what we built.',
    sub: 'Survey, April–May 2026 · about 70 interviews, April–September 2026, 6 documented in depth',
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
      'About 70 customer interviews, April–September 2026, plus 50+ informal conversations at Fredericton airport and by phone; 6 documented in depth as I1–I6 (Validation Reports, 6 November 2026).',
    ],
    timing: { five: 27, twenty: 27 },
    notes: {
      five: '“We surveyed more than 400 people and interviewed about 70 families and travellers. 59% found trustworthy help hard to find. 77% said verified identity is what makes them trust a co-passenger. And 58% of people who arrange travel for others would use us. We were wrong about age: the need follows being alone and new to flying. So we start with parents flying alone for the first time.”',
      twenty: [
        'Rubric: problem justified with data, and market viability. Say the numbers, then what changed because of them.',
        'If asked about the sample: about 70 customer interviews, plus 50+ informal conversations at Fredericton airport and by phone; 6 documented in depth, chosen at random and all from outside my own network. The survey went through our channels, and none of it is a representative sample. That’s why the pilot asks for a refundable deposit at the full fare: stated interest can’t fake a payment.',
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
    // App screens from the Figma file (app UI v2, sample data), exported from
    // Boardwith_UI_draft.zip: 1·03 What would you like to do?, 5·20 Your
    // checks, 3·10 Your match, 2·08 Pay a refundable deposit. The tags give
    // the live pilot's status for each step.
    shotsTag: 'Screens: our app prototype in Figma · sample data',
    steps: [
      { icon: 'signup', title: 'Sign-up', detail: 'Families and companions sign up at boardwith.com', status: 'Live since 27 Oct', shot: '/images/proto-signup.webp', shotAlt: 'App prototype: What would you like to do? Book a companion for family, for myself, or offer help on my own flights.' },
      { icon: 'id', title: 'ID and selfie check', detail: 'Stripe Identity for both sides; Certn for companions', status: 'Live', shot: '/images/proto-checks.webp', shotAlt: 'App prototype: two checks before any match, ID and selfie verified and a Canadian criminal record check.' },
      { icon: 'match', title: 'Screening and matching', detail: 'Our team console screens sign-ups and matches whole journeys', status: 'Live: first match made', shot: '/images/proto-match.webp', shotAlt: 'App prototype: your match, a checked companion on the same flights, both legs, with both checks clear.' },
      { icon: 'deposit', title: 'Deposit held', detail: 'Refundable, held until the traveller lands', status: 'Built; opens after legal review', shot: '/images/proto-deposit.webp', shotAlt: 'App prototype: pay a refundable C$275 deposit, fully refunded if no match is confirmed.' },
    ],
    loop: [
      { title: 'Tests', text: '22 sign-ups and 16 routes gave 1 match. Trip one runs end to end on JHSC funding.' },
      { title: 'Insights', text: 'Families say yes to the fare. Our own legal review is what keeps deposits closed.' },
      { title: 'Next', text: 'A mobile app (React Native): matching, checks, payment and trip chat in one flow.' },
    ],
    sources: ['Screens: Boardwith app UI v2 (Figma), sample data. Boardwith pilot and dashboard, 27 October–1 December 2026. JHSC Accelerator Prototype Funding, November 2026.'],
    timing: { five: 25, twenty: 29 },
    notes: {
      five: '“Our pilot went live on October 27th, and these are the app screens we’re building on it. Families and companions sign up at boardwith.com, Stripe Identity checks their IDs, and our team console screens and matches them. Twenty-two sign-ups in the last month gave us our first match. Prototype funding now pays for that first trip, end to end.”',
      twenty: [
        'Rubric: prototype quality, understandable and well explained. The course’s order on this slide: progress (the four steps), tests, insights, vision.',
        'Built by: the sign-up API, Stripe Identity and the deposit by Adarsh; the team console by Aditya. Trip chat and masked calls are not built yet: say “next”, never “live”.',
        'The prototype-funded test: one hand-matched trip on our own stack, plus three companions through full verification, logging cost, turnaround and team-hours. We report on 8 January.',
        'The screens are the app prototype in Figma (app UI v2, 55 screens), with sample data: sign-up (03), the two checks (20), your match (10) and the refundable deposit (08). The tags are the live pilot, which runs on the web today. Never say the app is live.',
      ],
    },
  },

  // ─── 6 Market ───────────────────────────────────────────────────────
  {
    id: 'market',
    number: 6,
    title: 'Market',
    layout: 'L4',
    headline: 'TAM, SAM and SOM: we start with about 127,700 journeys a year.',
    sizes: [
      {
        key: 'tam',
        name: 'TAM',
        journeys: 878000,
        value: 'C$198–285M a year',
        label: 'About 878,000 visitor journeys a year between India and Canada: the ceiling, not a forecast.',
        tag: { kind: 'estimate' },
      },
      {
        key: 'sam',
        name: 'SAM',
        journeys: 127700,
        value: 'C$28.7–41.5M a year',
        label: 'About 127,700 a year on India–Canada: parents and first-time students flying alone for the first time.',
        tag: { kind: 'estimate' },
      },
      {
        key: 'som',
        name: 'SOM',
        journeys: 20160,
        value: '≈ C$5.5M in bookings, year 3',
        label: '20,160 journeys (15.8% of SAM): C$1.51M revenue at C$75 a journey. Year 1, after the pilot: 372 in Atlantic Canada.',
        tag: { kind: 'projection' },
      },
    ],
    scaleNote: 'Circles to scale by journeys',
    who: 'Who first: adult children in Canada booking for a parent flying alone; then first-time international students.',
    sources: [
      'Values at our prices, C$225–325 a journey; SOM bookings at a C$275 average.',
      'Statistics Canada, 2024 (439,000 visits × 2, S1). Parents: 878,000 × 34% aged 55+ (S4) × 30% first time and alone (assumption) ≈ 89,600. Students: 155,000 new-student permits × 24.6% India share (S5–S6) ≈ 38,100. Validation Reports, 6 November 2026; business plan, 11 December 2026.',
    ],
    timing: { five: 24, twenty: 24 },
    notes: {
      five: '“Our total market is about 878,000 visitor journeys a year between India and Canada: up to 285 million dollars at our prices. We serve parents and students flying alone for the first time: about 128,000 journeys, 29 to 42 million dollars. By year three we plan to win 20,160 journeys, about 5.5 million dollars in bookings.”',
      twenty: [
        'Rubric: target market and viability, with data. Start broad, define the serviceable segment, then justify the obtainable share (the course’s order).',
        'The hardest question: “SOM is 15.8% of SAM by year 3. Isn’t that aggressive?” Answer: yes, it’s ambitious: about 17% of parent journeys and 13% of student journeys. Matching is by flight, so each new city adds travellers to the same routes, and adding India–US (about 412,000 serviceable journeys a year by the same method) brings the share needed to about 3.7%.',
        'Why 878,000 is only a ceiling: it counts every visitor journey from India, and most of those travellers don’t need a companion. The SAM is the illustrative scenario from our Validation Reports, not a count of customers: at 15% instead of 30% first time and alone, it falls to about 82,900.',
        'Working: TAM 878,000 × C$225–325 = C$198–285M. SAM ≈127,700 (≈89,600 parents + ≈38,100 students) × C$225–325 = C$28.7–41.5M. SOM 20,160 × C$275 = C$5.54M bookings; × C$75 = C$1.51M revenue.',
        'India–US is an expansion estimate, not in these circles; US pricing may differ.',
      ],
    },
  },

  // ─── 7 Competition ──────────────────────────────────────────────────
  // The Gate 1 positioning map (backup A5), updated: airline help depends on
  // screening. x: one airport → the whole trip; y: unchecked → checked.
  {
    id: 'competition',
    number: 7,
    title: 'Competition',
    layout: 'L3',
    headline: 'Today, trusted help for the whole trip costs a second ticket.',
    sub: 'Help is either checked for one airport, or unchecked for the whole route.',
    axes: {
      x: { from: 'One airport', to: 'The whole trip' },
      y: { from: 'Unchecked', to: 'Checked' },
    },
    // x, y in 0–1. Heights leave room for each two-line label.
    options: [
      { name: 'Airline assistance, based on screening', text: 'Handed over airport by airport', x: 0.05, y: 0.94 },
      { name: 'Airport escort, from C$282.50', text: 'One airport only', x: 0.05, y: 0.68 },
      { name: 'Family flies along', text: 'A second ticket plus time off', x: 0.95, y: 0.94, align: 'right' },
      { name: 'MatchMyFlight, US$25–75', text: 'Checks phone, email and ticket', x: 0.95, y: 0.44, align: 'right' },
      { name: 'Community groups, free', text: 'Unchecked; prone to scams', x: 0.95, y: 0.2, align: 'right' },
      { name: 'A kind stranger', text: 'Luck', x: 0.05, y: 0.2 },
    ],
    boardwith: { name: 'Boardwith, C$225–325', text: 'Checked, the whole trip, no second ticket. Not yet proven.', x: 0.95, y: 0.69 },
    sources: [
      'Company websites, September 2026 (MatchMyFlight, TravelSakha, ALLWAYS, Marhaba). DGCA CAR, 31 October 2025. Interviews, September 2026.',
    ],
    timing: { five: 19, twenty: 22 },
    notes: {
      five: '“Airline help depends on screening, and it changes hands at every gate. Flying along costs a second ticket. Matching sites and community groups don’t check anyone. Boardwith is the only option that is checked, stays through every connection, and doesn’t need a second ticket.”',
      twenty: [
        'Rubric: benefit, competitive advantage and differentiation. The map: one airport to the whole trip (across), unchecked to checked (up). Only two options sit top right: a family member flying along, which costs a second ticket, and Boardwith. Name each option’s strength before its gap; the course says never put competitors down.',
        'Airline help “based on screening”: since October 2025, India’s regulator lets airlines charge for wheelchair help when a passenger has no disability or reduced mobility, so whether it’s free depends on that check.',
        'If asked “what stops MatchMyFlight adding checks?”: nothing technical. It has a head start with our exact customers. Our edge is checks on both sides, the held payment and a checked companion pool on one corridor. Never say we have no competition.',
        'If asked “why won’t airlines do this?”: a route like Ahmedabad–Dubai–Toronto–Fredericton can involve several airlines; a person who stays across all of it is outside their model. Airports and airline desks could be a channel later.',
      ],
    },
  },

  // ─── 8 Team ─────────────────────────────────────────────────────────
  // Classroom version: the course team is the founder alone.
  {
    id: 'team',
    number: 8,
    title: 'Team',
    layout: 'L4',
    headline: 'A founder who has lived the problem and built trust systems before.',
    founderRole: 'Founder & CEO · Master of Computer Science, UNB',
    proofs: [
      { icon: 'plane', title: 'Lived the problem twice', detail: 'His own first flight alone to study in Canada, then his mother’s first solo trip, Fredericton to Indore.' },
      { icon: 'id', title: 'Built identity verification before', detail: 'At Copart (2021–25), ID checks for user registration: the core of our trust checks.' },
      { icon: 'code', title: 'Builds the product himself', detail: '6+ years in production software; built our team console and runs the live pilot.' },
      { icon: 'research', title: 'Full-time, with research backing', detail: 'Mitacs Accelerate approved 1 December 2026, with Dr. Kenneth Kent at UNB.' },
    ],
    supportTitle: 'Supported by',
    support: 'Mitacs Accelerate (approved), with Dr. Kenneth Kent, UNB · Energia Ventures (incubator) · JHSC Ventures Summer Institute · Chris Ramsey, mentor',
    sources: ['Founder’s professional history. Mitacs Accelerate internship, approved 1 December 2026.'],
    timing: { five: 22, twenty: 25 },
    notes: {
      five: '“Why me? I’ve lived this problem twice: my own first flight alone, and my mother’s. At Copart I built identity verification, the same kind of check Boardwith runs on every companion, and I built our pilot’s team console myself. This month, Mitacs approved my internship with UNB, so I’m on Boardwith full-time.”',
      twenty: [
        'Rubric: team clearly presented, values aligned with the problem. Each line ties you to the problem: you lived it, you’ve built the checks before, you build the product, and you’re full-time on it.',
        'Mitacs Accelerate: approved on 1 December 2026, with Dr. Kenneth Kent (UNB) as academic supervisor. We paid our share (C$8,615) up front; Mitacs turns it into C$15,000, paid to the founder over the 4-month internship. We’re also incubated at Energia Ventures.',
        'If asked who else is involved: in this course I’m the only team member. Outside it, two part-time co-founders support engineering (sign-up, ID check and deposit) and operations (companion recruitment and support).',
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
    waterfall: {
      caption: 'One trip: Delhi → Toronto → Fredericton',
      steps: [
        { key: 'pays', label: 'Family pays', value: 275, display: 'C$275', kind: 'total' },
        { key: 'companion', label: 'Companion', value: -200, display: '−C$200', kind: 'companion' },
        { key: 'card', label: 'Card fee', value: -8.28, display: '−C$8.28', kind: 'cost' },
        { key: 'record', label: 'Record check', value: -34.48, display: '−C$34.48', kind: 'cost' },
        { key: 'id', label: 'ID checks', value: -4.86, display: '−C$4.86', kind: 'cost' },
        { key: 'kept', label: 'We keep', value: 27.38, display: '≈ C$27', kind: 'kept' },
      ],
    },
    under: '**Break-even:** about 196 trips a month at ≈ C$37 a trip, the harmonic mean of C$27 and C$55 (not every companion flies 4 times a year), founder paid: month 24 on our forecast.',
    // Path to break-even: what we keep each month (trips × kept per trip)
    // against running costs with the founder paid (about C$7,200 a month).
    // Monthly trips follow the forecast (pilot 10, year 1 372, year 2 2,772),
    // drawn as a straight-line ramp within each year (assumption).
    breakEven: {
      title: 'Path to break-even',
      tag: { kind: 'projection' },
      cost: 7167,
      costLabel: 'Running costs, founder paid',
      yMax: 23000,
      trips: [0, 0, 1, 2, 3, 4, 15, 17.9, 20.8, 23.7, 26.6, 29.5, 32.5, 35.4, 38.3, 41.2, 44.1, 47, 60, 91.1, 122.2, 153.3, 184.4, 215.5, 246.5, 277.6, 308.7, 339.8, 370.9, 402],
      // The orange line: the harmonic mean of C$27 (1 trip a year) and C$55
      // (4 trips a year), because not every companion flies 4 times.
      lines: [
        { k: 55.07, label: 'C$55', tone: 'faint' },
        { k: 36.58, label: '≈ C$37', tone: 'main', mark: true, markLabel: 'Break-even, month 24' },
        { k: 27.38, label: 'C$27', tone: 'faint' },
      ],
      segments: [
        { from: 1, to: 6, label: 'Pilot' },
        { from: 7, to: 18, label: 'Year 1' },
        { from: 19, to: 30, label: 'Year 2' },
      ],
    },
    projection: {
      title: 'Forecast',
      tag: { kind: 'projection' },
      rows: [
        { year: 'Pilot', where: 'Months 1–6', journeys: '10', revenue: 'C$750' },
        { year: 'Year 1', where: 'Atlantic Canada', journeys: '372', revenue: 'C$27,900' },
        { year: 'Year 2', where: 'Eastern Canada', journeys: '2,772', revenue: 'C$207,900' },
        { year: 'Year 3', where: 'All of Canada', journeys: '20,160', revenue: 'C$1.51M' },
      ],
      columns: { journeys: 'journeys', revenue: 'at C$75 kept' },
    },
    sources: [
      'Stripe, Certn, OneID, Stripe Identity, 15% HST. Costs ≈ C$7,200/month, founder paid. C$37: harmonic mean of C$27 and C$55.',
    ],
    timing: { five: 32, twenty: 33 },
    notes: {
      five: '“Here’s one trip. The family pays 275 dollars, the companion earns 200, and after card fees and checks we keep about 27. That’s our floor. When a companion flies four times a year, the checks are spread across trips and we keep about 55. Not every companion flies four times, so we plan on about 37 a trip. With me paid, we break even at about 196 trips a month: month 24 on our forecast.”',
      twenty: [
        'Rubric: basic financial model and forecast. The course asks for cost structure, revenue streams and the path to break-even: the waterfall is the costs, C$75 a journey is the revenue, the line under it is break-even.',
        'Break-even uses running costs after the app is built: about C$7,200 a month with the founder paid at C$3,000 (infrastructure, checks, support, marketing, insurance, bookkeeping). The one-off app build and legal review aren’t in it.',
        'If asked “C$27 is thin”: the floor charges every check to the first trip. Levers: trips per companion (≈ C$55 at four a year), price (each extra C$25 adds about C$24 kept), and add-ons later.',
        'The working: C$275 − C$200 − C$8.28 − C$34.48 − C$4.86 = C$27.38. Break-even: C$7,167 ÷ C$27.38 = 262; ÷ C$55.07 = 130. At C$27 we don’t break even in year 2 (231 a month); at C$55 we do.',
        'Forecast: year 1 starts after the 10-trip pilot, so “372 in year 1” and “10 pilot trips by month 6” don’t clash. If asked “which is it?”, say: the pilot first, then year 1.',
        'Every price signal is stated, not paid: buyers offered C$150–400 in interviews; none has paid yet.',
        'If asked what companions actually expect: 2 trips each a year (dashboard), which keeps about C$46 a trip and puts break-even at about 156 trips a month (month 23).',
        'The chart: what we keep each month against about C$7,200 of running costs with the founder paid. The orange line is ≈ C$37 a trip, the harmonic mean of C$27 and C$55: break-even at about 196 trips a month, month 24. The faint lines are the range: month 22 at C$55, month 26 at C$27. Months count from the round closing; the ramp inside each year is a straight line (assumption). It stops at year 2, because past that costs would rise with volume.',
        'If asked “why the harmonic mean?”: it’s our conservative case. It works out to companions flying about 1.3 times a year; our dashboard says they expect 2, which would keep C$46 a trip (month 23). Insurance and team time are in the running costs, not yet in the C$27.',
        'The hard follow-up: losses until break-even add up to about C$128,000 at C$37 a trip (C$113,000–139,000 across the range), more than this round. That is why this round is runway to a seed round, and the seed round pays for the rest of the climb.',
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
    headline: 'C$100,000 gives us 12 months of runway to our seed round.',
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
        { when: 'Month 6', what: '10 pilot trips done; seed raise starts' },
        { when: 'Month 12', what: '31 journeys a month; seed round' },
      ],
    },
    ask: {
      title: 'The ask',
      value: 'C$100,000',
      instrument: 'Pre-seed SAFE, C$1.5M cap',
      fundsTitle: 'What it pays for, over 12 months',
      funds: [
        { label: 'App and infrastructure', value: 'C$25,000' },
        { label: 'Founder full-time, months 5–12', value: 'C$24,000' },
        { label: 'Checks and companion support', value: 'C$20,000' },
        { label: 'Insurance and legal', value: 'C$14,000' },
        { label: 'Marketing and outreach', value: 'C$12,500' },
        { label: 'Bookkeeping and a buffer', value: 'C$4,500' },
      ],
      helpTitle: 'From this room',
      help: 'Introductions to angel investors, an insurance broker and a New Brunswick lawyer.',
    },
    sources: [
      'Boardwith dashboard, 1 December 2026 (9 of the 22 sign-ups came in the last 7 days). JHSC Accelerator Prototype Funding, November 2026. Mitacs Accelerate, approved 1 December 2026; our C$8,615 share is paid and funds the founder for months 1–4. Use of funds: runway model, 1 December 2026.',
    ],
    timing: { five: 26, twenty: 30 },
    notes: {
      five: '“Seventeen travellers and five companions are on our waitlist. We’re raising 100,000 dollars on a SAFE: twelve months of runway to our seed round, with me full-time throughout. It pays for the app, checks, insurance and outreach, to reach 31 journeys a month. From this room, we’d value introductions to angel investors, an insurance broker and a New Brunswick lawyer.”',
      twenty: [
        'The course: a measurable road map (dates and metrics) and a clear ask (money, plus connections and advice). The follow-up details are on slide 11.',
        'Update the numbers the night before from the dashboard: `where.numbers` here, and the same sentence in the script. Don’t round up: “signed up” is not “onboarded”, and a match is not a booked trip.',
        'Runway (model, 1 December): C$73,000 of running and build costs plus C$24,000 for the founder (C$3,000 a month, months 5–12; Mitacs pays months 1–4) and a C$3,000 buffer. Cash at month 6: about C$41,700, when the seed raise starts. Cash at month 12: about C$6,800 at C$27 a trip.',
        'If only C$75,000 closes: everything except the founder’s pay is still covered (C$73,000), so the 12-month plan runs; the founder is unpaid in months 5–12.',
        'If asked “has anyone paid?”: no. Families who heard the fare mostly said yes; deposits open once a New Brunswick lawyer reviews our Terms, and no paid trip runs without insurance.',
        'Use of funds over twelve months: app and infrastructure C$25,000; founder pay, months 5–12, C$24,000; verification and companion support C$20,000; insurance and legal C$14,000; marketing and outreach C$12,500; bookkeeping C$1,500 and buffer C$3,000. SAFE: post-money, C$1.5M cap (C$100,000 is 6.7% at the cap), 20% discount, C$10,000 minimum, so up to ten investors.',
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
