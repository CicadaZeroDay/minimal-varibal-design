import { moreCallFlowIndustries } from './call-flow-more-industries';

export interface CallFlowRoute {
  label: string;
  question: string;
  reply: string;
  fields: string[];
  status: string;
  customer: string;
  team: string;
  value?: { amount: string; label: string; note: string };
}

export interface CallFlowIndustry {
  slug: string;
  name: string;
  photo: string;
  atWork: string;
  context: string;
  team: CallFlowRoute;
  invoice?: CallFlowRoute;
}

export const callFlowIndustries: CallFlowIndustry[] = [
  {
    slug: 'garages',
    name: 'Garages',
    photo: '/workshop-call-flow.webp',
    atWork: 'Mechanic mid-repair',
    context: 'The mechanic is under the bonnet when the workshop phone rings.',
    team: {
      label: 'Team follow-up',
      question: 'Can someone look at my brakes this week?',
      reply: 'What’s your vehicle registration and the best number for the workshop to call?',
      fields: ['Brake check', 'Registration', 'Callback number'],
      status: 'Ready for a callback',
      customer: 'The driver knows the workshop will call back about a brake check.',
      team: 'The service desk gets the registration and can prepare the quote.',
      value: {
        amount: '£180',
        label: 'Example repair revenue',
        note: 'If the customer accepts the quote and pays for the completed repair.',
      },
    },
    invoice: {
      label: 'Send an invoice',
      question: 'Can I book your £79 winter check?',
      reply: 'Of course. What’s your registration, and where should we send the invoice?',
      fields: ['Winter check', 'Registration', 'Billing email'],
      status: 'Example invoice sent',
      customer: 'The driver gets a link to pay the agreed price from their phone.',
      team: 'The workshop can check the payment in its connected billing system.',
      value: {
        amount: '£79',
        label: 'Example fixed-price invoice',
        note: 'Requires an approved price and connected billing. Payment is still due.',
      },
    },
  },
  {
    slug: 'plumbers',
    name: 'Plumbers',
    photo: '/plumber-call-flow.webp',
    atWork: 'Plumber on a job',
    context: 'The plumber is fitting a tap at one property when another customer calls.',
    team: {
      label: 'Quote request',
      question: 'Can you repair a dripping kitchen tap?',
      reply: 'What’s the property postcode and your best callback number?',
      fields: ['Dripping tap', 'Postcode', 'Callback number'],
      status: 'Repair enquiry captured',
      customer: 'The caller has left the details needed to arrange a visit.',
      team: 'The plumber checks the postcode and calls back between jobs.',
      value: {
        amount: '£95',
        label: 'Example repair revenue',
        note: 'If the visit goes ahead and the customer pays for the repair.',
      },
    },
  },
  {
    slug: 'beauty-salons',
    name: 'Beauty salons',
    photo: '/salon-call-flow.webp',
    atWork: 'With a salon client',
    context: 'The therapist is finishing a treatment when a new client phones.',
    team: {
      label: 'Booking request',
      question: 'Do you have time for a gel manicure on Saturday?',
      reply: 'Do you prefer morning or afternoon, and which number should the salon call?',
      fields: ['Gel manicure', 'Preferred time', 'Callback number'],
      status: 'Appointment requested',
      customer: 'The client can ask for a suitable slot during the call.',
      team: 'The salon gets the request and can fill a gap in the diary.',
      value: {
        amount: '£35',
        label: 'Example appointment revenue',
        note: 'If the slot is confirmed and the client attends and pays.',
      },
    },
    invoice: {
      label: 'Send an invoice',
      question: 'Could I book a gel manicure this Saturday?',
      reply: 'Would 11 am work? Where can we send the link for your £15 deposit?',
      fields: ['Gel manicure', '11 am slot', 'Deposit email'],
      status: 'Example deposit link sent',
      customer: 'The client can confirm the appointment by paying the agreed deposit.',
      team: 'The salon can see the deposit status in its connected billing system.',
      value: {
        amount: '£15',
        label: 'Example appointment deposit',
        note: 'Requires a connected diary, billing and an agreed deposit policy. Payment is still due.',
      },
    },
  },
  {
    slug: 'estate-agents',
    name: 'Estate agents',
    photo: '/estate-agent-call-flow.webp',
    atWork: 'Showing a property',
    context: 'The negotiator is at a viewing when a landlord calls the branch.',
    team: {
      label: 'Valuation request',
      question: 'Could you give me a rental valuation for my flat?',
      reply: 'What’s the property postcode and the best number for our lettings team to call?',
      fields: ['Rental valuation', 'Property postcode', 'Callback number'],
      status: 'Valuation request captured',
      customer: 'The landlord knows the lettings team will call back to discuss a valuation.',
      team: 'The branch has the property postcode and can arrange the valuation.',
    },
  },
  ...moreCallFlowIndustries,
];
