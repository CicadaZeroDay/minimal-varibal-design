import type { Industry } from './industry-types'

export const tradeIndustries: Industry[] = [
  {
    slug: 'plumbers',
    name: 'Plumbers and heating engineers',
    title: 'AI Receptionist for UK Plumbers & Heating Engineers | No Missed Calls',
    description: 'Keep taking plumbing and heating enquiries while you work. Capture postcodes, job details and callback numbers from missed calls. Follow up with the right lead.',
    heading: 'AI receptionist for plumbers and heating engineers',
    summary: 'When you are fixing a leak or servicing a boiler, answering the phone can wait until you have a free hand. The customer may be calling around in the meantime. No Missed Calls answers forwarded calls and gets the details you need to offer a visit or arrange a callback.',
    keywords: [
      'AI receptionist for plumbers',
      'plumber call answering service',
      'AI receptionist for heating engineers',
      'after-hours answering service for plumbers',
    ],
    sections: [
      {
        heading: 'Separate a call-out from a job you can plan',
        paragraphs: [
          'A caller with water coming through the ceiling may need a prompt response. Someone booking an annual boiler service is usually looking for a date that suits. A quote for moving a radiator needs a different conversation again. With an agreed script, your AI receptionist can ask what has happened, where the property is and how to reach the caller. You get the work type and postcode before you pick up the phone.',
          'Set your service area and the work you take on. When you read an enquiry that fits, you can call back with a realistic next step. The same notification gives you enough information to decline work outside your patch promptly.',
        ],
      },
      {
        heading: 'Put your callback rules into the script',
        paragraphs: [
          'Start with the calls you miss most often. If you have cover in the evening, set a transfer rule for the categories your on-call person handles. If your next available visits are the following morning, give callers that expectation and take their contact details for a callback. Agree which routine bookings can go into your diary if you choose to configure booking.',
          'For a small team, a single named person can own new enquiries while everyone else stays on jobs. Test a leak, a service enquiry and an out-of-area postcode before switching on forwarding. Check that each call leaves your team with the details it would normally ask for.',
        ],
      },
      {
        heading: 'See which enquiries turned into paid work',
        paragraphs: [
          'For the first month, tag captured calls as call-out, service, quote or existing job. Track how many you called back, booked and completed. Compare the value of additional paid work with parts, travel, direct labour and the cost of answering. Keep customers you would have reached anyway out of that calculation. For larger heating quotes, follow the enquiry until the decision comes in so you can tell the difference between a busy phone and a paying job.',
          'If winter breakdowns are filling your diary, look separately at how many routine enquiries you pick up. A caller can be flexible about a boiler service or an installation survey even when you cannot offer an immediate visit. A reliable callback and a workable date help you build a pipeline for the quieter weeks.',
        ],
      },
    ],
    example: {
      leadCount: 12,
      conversionPercent: 50,
      revenuePerJob: 220,
      variableCostPerJob: 120,
      monthlyServiceCost: 399,
      explanation: 'Suppose 12 enquiries you would otherwise miss lead to six paid jobs in a month. Each job brings in £220 and costs £120 in parts, travel and direct labour. The £399 service cost is illustrative.',
    },
    faqs: [
      { question: 'Can customers keep calling my usual plumbing number?', answer: 'Yes. Your existing number stays the number customers use. We agree how your provider will forward incoming calls for the cover you want.' },
      { question: 'Can it handle an out-of-hours plumbing call?', answer: 'It can capture the customer’s contact details, postcode and reason for calling, then follow the transfer or callback rules you set. Your team decides how to respond and when it can attend.' },
    ],
    source: {
      label: 'ONS data on UK plumbing and heating installation businesses',
      url: 'https://www.ons.gov.uk/businessindustryandtrade/business/activitysizeandlocation/adhocs/3633enterprisesinplumbingandheatinginstallationsbyemployeesizeandlegalstatusuk2025',
    },
    articleSlug: 'plumber-case-study-emergency-calls-leeds',
  },
  {
    slug: 'electricians',
    name: 'Electricians',
    title: 'AI Receptionist for UK Electricians | No Missed Calls',
    description: 'Pick up electrical enquiries during site work. An AI receptionist takes details for fault calls, EICRs and quotes and sends them to your team for follow-up.',
    heading: 'AI receptionist for electricians',
    summary: 'A phone ringing in the van cannot tell you whether a landlord needs an EICR before a tenancy starts or whether a builder wants a quote for a rewire. An AI call answering service collects the details while you are on site, then sends them to the person who can take the enquiry forward.',
    keywords: [
      'AI receptionist for electricians',
      'electrician call answering service',
      'telephone answering for electrical contractors',
      'AI call answering for electricians',
    ],
    sections: [
      {
        heading: 'Ask for the job details that change your quote',
        paragraphs: [
          'An electrical installation condition report, a fault and an installation each need a different set of questions. A landlord may have several addresses and a handover date. A caller who has noticed a fault can describe what they observed and say whether the property is occupied. If a business needs new lighting, it helps to know its opening hours before offering a visit.',
          'NICEIC’s enquiry process asks for details such as the property type and preferred timeframe. Your own script can follow the same principle with the questions that matter to your work. If you specialise in domestic jobs, record the property type and postcode up front so you can focus callbacks on enquiries you can serve.',
        ],
      },
      {
        heading: 'Give the person who answers a clear remit',
        paragraphs: [
          'Agree which enquiries can be passed to an available team member and which go into your callback queue. The receptionist follows your instructions as the caller describes the problem. Your qualified staff assess the fault, decide whether it needs a visit and confirm what they can do.',
          'During a testing day, your admin can group local EICR requests by postcode and confirm each appointment with the customer. If you configure calendar booking, begin with a job your team can schedule predictably. Keep rewires and commercial estimates in a callback queue so you can check the scope before committing time.',
        ],
      },
      {
        heading: 'Measure what came from answering the call',
        paragraphs: [
          'Keep a weekly tally by enquiry type and mark which contacts would otherwise have gone unanswered. An EICR, an installation and a repair use different amounts of labour and materials. To see which calls paid off, compare the contribution from the additional completed jobs after direct costs. If you run several vans, also record jobs you could schedule together to see whether the enquiries fit your routes.',
          'A single property manager might call with several inspections due. Record the appointment outcome for each address and keep all of them linked to the original enquiry. This gives you a clearer view of the work one captured call produced and shows where a late callback cost you a deadline.',
        ],
      },
    ],
    example: {
      leadCount: 10,
      conversionPercent: 40,
      revenuePerJob: 320,
      variableCostPerJob: 180,
      monthlyServiceCost: 399,
      explanation: 'Suppose four of ten additional enquiries become paid jobs. Each contributes £140 after £180 of direct costs, before the illustrative monthly answering fee. Count a quote after the customer accepts it and the work is completed.',
    },
    faqs: [
      { question: 'Can the receptionist collect details for EICRs?', answer: 'Yes. The script can request the property postcode, number of properties, preferred date and callback number for your team to confirm the inspection.' },
      { question: 'Can a call about an electrical fault go straight to an electrician?', answer: 'Yes, when you configure a transfer to a member of staff who is available. You can agree the callback action for times when nobody is available to take the call.' },
    ],
    source: {
      label: 'NICEIC’s electrician enquiry process',
      url: 'https://niceic.com/find-a-tradesperson/',
    },
  },
  {
    slug: 'garages',
    name: 'Garages and MOT centres',
    title: 'AI Receptionist for UK Garages & MOT Centres | No Missed Calls',
    description: 'Answer garage calls while the workshop is busy. Capture vehicle registrations, MOT requests and repair enquiries so your team can follow up with the right slot.',
    heading: 'AI receptionist for garages and MOT centres',
    summary: 'The phone can ring while your service adviser is checking in the morning queue or while you are under a car. No Missed Calls takes forwarded garage calls, so your workshop can see who needs an MOT, which vehicle needs a diagnosis and who is calling about work already under way.',
    keywords: [
      'AI receptionist for garages',
      'MOT centre telephone answering service',
      'garage call answering service',
      'AI receptionist for car repair shops',
    ],
    sections: [
      {
        heading: 'Take the registration before your first callback',
        paragraphs: [
          'GOV.UK directs motorists to contact an approved MOT centre to book a test in Great Britain. A caller may want an MOT, a combined service and MOT or help with a warning light. Have your receptionist read back the registration, take a callback number and confirm the reason for the call. Ask for the preferred day or any deadline at the same time.',
          'Give the service desk a different route for progress updates on cars already in the workshop. Your adviser can check the job sheet and then return the call with an answer. Grouping bookings, repair quotes and collection queries helps the desk find the calls it can act on next.',
        ],
      },
      {
        heading: 'Protect workshop capacity when you take bookings',
        paragraphs: [
          'A test bay has a different diary from a ramp used for repairs. A model-specific repair might also depend on parts or a technician being available. Set out which work the receptionist can offer to book when you configure a diary connection and where it takes a preferred time for the service adviser to confirm.',
          'If you regularly have short gaps in the MOT diary, use captured enquiries to identify callers who can come at short notice. If someone asks for a repair estimate, collect enough detail for your technician to choose the next step. That could be a diagnostic appointment or a callback with a price once the garage understands the job.',
        ],
      },
      {
        heading: 'Follow a captured call through to the invoice',
        paragraphs: [
          'Track daytime overflow and after-hours tyres, MOT and servicing enquiries separately. When a caller books, check whether they attend and what work you complete. Subtract parts and other costs directly attributable to that work. The result is most useful when you include only additional jobs linked to the answering service. For workshops close to capacity, record whether new bookings filled a gap or would have displaced another customer.',
          'When someone phones both in the evening and again the next morning, match the records by registration and contact number. Your workshop then sees a single lead. It also avoids putting both an unconfirmed appointment request and the booking your adviser later confirms into the same customer’s record as separate jobs.',
        ],
      },
    ],
    example: {
      leadCount: 20,
      conversionPercent: 40,
      revenuePerJob: 145,
      variableCostPerJob: 85,
      monthlyServiceCost: 399,
      explanation: 'Suppose eight of twenty otherwise missed calls lead to a mix of servicing and MOT-related work. Each completed job contributes £60 after direct costs. The monthly fee in this example is illustrative.',
    },
    faqs: [
      { question: 'Can you take MOT bookings over the phone?', answer: 'Your receptionist can capture a preferred slot. When booking is configured for the right diary and test types, it can offer available appointments under your rules.' },
      { question: 'Can it handle calls about a car already in the workshop?', answer: 'It can capture the registration and what the customer wants to know, then send the enquiry to your team or transfer it when you have configured that option.' },
    ],
    source: {
      label: 'GOV.UK guidance on booking an MOT',
      url: 'https://www.gov.uk/getting-an-mot/booking-an-mot',
    },
    articleSlug: 'auto-repair-shop-case-study-missed-calls',
  },
  {
    slug: 'locksmiths',
    name: 'Locksmiths',
    title: 'AI Receptionist for UK Locksmiths | No Missed Calls',
    description: 'Catch lockout calls while you are on a job. Capture the location and callback details and pass each enquiry to your locksmith team using your call-out rules.',
    heading: 'AI receptionist for locksmiths',
    summary: 'A caller locked out after work may need an answer immediately. You might already be on a job, driving between appointments or outside your normal hours. An AI receptionist can answer forwarded calls, collect the location and alert your team so you can decide whether to take the job.',
    keywords: [
      'AI receptionist for locksmiths',
      'locksmith answering service',
      'after-hours call answering for locksmiths',
      'locksmith telephone answering service',
    ],
    sections: [
      {
        heading: 'Get the postcode and find out what the caller needs',
        paragraphs: [
          'The Master Locksmiths Association distinguishes emergency lockouts, lost keys and damaged locks. Calls about spare keys, replacing a lock after a move or fitting a lock at a business can usually take a callback. Ask for the postcode, contact number and whether the caller needs help now or wants to arrange a visit. Your team can then assess the journey and check whether it can help.',
          'For enquiries from several towns, use service areas that reflect the work you actually cover. A call from the far side of your patch on a Friday evening may be a different proposition from an enquiry a few streets from your next appointment.',
        ],
      },
      {
        heading: 'Match the answer to your cover that day',
        paragraphs: [
          'If you have someone on call, configure the receptionist to try that person for the categories you agree. When the team is fully booked, you can agree a message and take details for a callback. Set the wording to reflect when you can realistically reply. The person taking the job can check availability, discuss price and confirm an arrival time with the caller.',
          'One practical test is to ring from an unfamiliar number while the person on call is busy. Check where that enquiry goes. Then test an appointment request and a postcode outside your area. A service that follows all three paths fits the way a small locksmith business takes work.',
        ],
      },
      {
        heading: 'Compare the value of the jobs with the journey',
        paragraphs: [
          'For a month, record which captured lockouts you could reach, which callers accepted and which jobs were paid. Note each job’s travel time and materials. This tells you whether extending your cover in a particular area brings in enough work to be worthwhile. Track routine bookings and quotes separately since they can be planned into an existing route and may have a different margin.',
          'Record enquiries that remain open at the end of a shift. A callback the following day may still suit a customer planning a replacement lock, while someone who called because they were locked out may already have found help. Reviewing those outcomes shows where a handover between shifts could save time.',
        ],
      },
    ],
    example: {
      leadCount: 10,
      conversionPercent: 50,
      revenuePerJob: 135,
      variableCostPerJob: 55,
      monthlyServiceCost: 399,
      explanation: 'Suppose five of ten otherwise missed enquiries become paid jobs. At £135 revenue and £55 direct cost per job, each contributes £80. The £399 answering fee in this example is illustrative.',
    },
    faqs: [
      { question: 'Can a lockout caller be put through to the person on call?', answer: 'Yes, when a transfer is configured and the person is available. Agree what the receptionist tells the customer and which details it collects if the transfer cannot connect.' },
      { question: 'Can I use it when my locksmith business is closed?', answer: 'Yes. Your forwarding and call script can cover the hours you choose, with an accurate explanation of your availability and a notification for your next callback.' },
    ],
    source: {
      label: 'Master Locksmiths Association guidance on emergency locksmith call-outs',
      url: 'https://www.locksmiths.co.uk/services/emergency-locksmith/',
    },
  },
  {
    slug: 'roofers',
    name: 'Roofers',
    title: 'AI Receptionist for UK Roofers | No Missed Calls',
    description: 'Keep taking roofing enquiries while you are on site. Capture details for leaks, repairs and replacements so your team can schedule callbacks and surveys.',
    heading: 'AI receptionist for roofers',
    summary: 'A wet forecast can bring several calls while the crew is on a roof. The first step is finding out what each customer needs and where the property is. No Missed Calls answers forwarded roofing enquiries so you have those details when you come down and can make the next call count.',
    keywords: [
      'AI receptionist for roofers',
      'roofing call answering service',
      'AI receptionist for roofing companies',
      'telephone answering service for roofers',
    ],
    sections: [
      {
        heading: 'Sort leak calls from surveys and estimates',
        paragraphs: [
          'The National Federation of Roofing Contractors describes repair, replacement and new roofs as separate services. Your own calls might range from a suspected leak after a storm to a homeowner planning a full replacement. Ask the caller to describe the issue in their own words. Capture the postcode, property type, callback number and when they want the work done. For a planned project, it helps to know who will arrange access and whether they are still gathering quotes.',
          'When you have these details to hand, you can decide who needs a callback first and which surveys could be done on the same route. Your surveyor confirms the scope after speaking to the customer or visiting.',
        ],
      },
      {
        heading: 'Set up the phone for the days when calls bunch up',
        paragraphs: [
          'Choose what happens when both the office and the people on site are tied up. You might forward calls after a set ring time during the day and use a different callback message in the evening. For a storm-related surge, set sensible expectations and use the captured details to organise a call list when the team is free.',
          'If you have regular survey slots and configure booking, let suitable callers choose an available visit. Have the team review jobs that involve unusual access or larger premises before offering a time. You can also use a separate callback route for existing customers asking about the progress of a job.',
        ],
      },
      {
        heading: 'Track the enquiry from the phone to the finished roof',
        paragraphs: [
          'A captured request may turn into a survey this week and a paid job next month. Mark each stage in your normal job records so you can connect a quote to the call that started it. Compare additional completed work after material, access, travel and direct labour costs. For a full roof replacement, record deposits and final invoices separately so you can see what has actually been paid.',
          'Keep a survey on your list if bad weather pushes it back, and record the new date against the same enquiry. At the end of the month, you can see whether the bottleneck was answering the phone, arranging inspections or getting quotes out after the visit.',
        ],
      },
    ],
    example: {
      leadCount: 8,
      conversionPercent: 25,
      revenuePerJob: 650,
      variableCostPerJob: 380,
      monthlyServiceCost: 399,
      explanation: 'Suppose two of eight additional repair enquiries become completed jobs. After £380 of materials, access and other direct costs, each £650 job contributes £270. This example uses an illustrative monthly service fee.',
    },
    faqs: [
      { question: 'Can the receptionist arrange a roofing survey?', answer: 'It can take the property details and a preferred date. If you configure diary booking and agree which visits qualify, it can offer the slots you make available.' },
      { question: 'How are enquiries about roof leaks passed on?', answer: 'The receptionist records what the caller reports and lets your team know according to your agreed script. Your team confirms whether it can attend and what the next step will be.' },
    ],
    source: {
      label: 'National Federation of Roofing Contractors guidance for finding a roofer',
      url: 'https://www.nfrc.co.uk/',
    },
  },
]
