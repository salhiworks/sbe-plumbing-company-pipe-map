// Bore & Bend's services and the questions the request form asks for each.
// `service-business-engine setup` installs them in a new Supabase project;
// after that the owner changes them in the dashboard (Services, Request form)
// and this file is only used for the development preview and the demo.
// Option ids and question keys are permanent: change a label freely, never
// reuse an id for a different meaning.
//
// What a plumber needs before replying (DESIGN.md, "The business"): the kind of
// job, the fixture or the part of the home, what the visitor can see or hear,
// the property, access, and whether photos could be emailed later. Never:
// uploads (the engine takes no attachments), access codes, when the home is
// empty, or anything that implies the form is an emergency line.
import { defineServiceNiche } from '@profitstudio/service-business-engine';

const options = (...pairs: Array<[string, string]>) => pairs.map(([id, label]) => ({ id, label }));

export const niche = defineServiceNiche({
  id: 'plumbing',
  label: 'Plumbing Company',
  contact: { mode: 'email_or_phone', preferred: ['phone', 'email', 'text'] },
  location: { area: 'required', postcode: 'optional', address: 'hidden' },
  description: 'optional',
  // Shown with the business's phone number when "water is escaping now" is answered yes.
  // Never a response-time promise: the form is not an emergency line.
  urgentNotice:
    'This form is not an emergency line. If water is escaping, turn off your stopcock (main water valve) first, then phone us or another plumber. If you smell gas, leave the building and call 0800 111 999.',
  questions: {
    leak_now: {
      kind: 'yesNo',
      label: 'Is water escaping right now?',
      help: 'If it is, turn off your stopcock (main water valve) before anything else.',
      urgentWhen: 'yes',
    },
    fixture: {
      kind: 'select',
      label: 'Where is the problem?',
      required: true,
      options: options(
        ['kitchen-sink', 'Kitchen sink or taps'],
        ['appliance', 'Washing machine or dishwasher'],
        ['basin', 'Bathroom basin'],
        ['bath-shower', 'Bath or shower'],
        ['wc', 'Toilet'],
        ['cylinder', 'Hot water cylinder or water heater'],
        ['pipe-visible', 'A pipe I can see'],
        ['pipe-hidden', 'A pipe I can’t see (in a wall, floor or ceiling)'],
        ['outside-tap', 'Outside tap'],
        ['stopcock', 'The stopcock (main water valve)'],
        ['unsure', 'Not sure'],
      ),
    },
    symptoms: {
      kind: 'multiSelect',
      label: 'What can you see or hear?',
      required: true,
      options: options(
        ['dripping', 'A dripping or running tap'],
        ['leak', 'Water where it shouldn’t be'],
        ['stain', 'A stain or damp patch on a ceiling or wall'],
        ['pressure', 'Low water pressure'],
        ['no-hot', 'No hot water, or not hot enough'],
        ['wc-running', 'A toilet that keeps running or won’t flush'],
        ['noise', 'Banging or knocking pipes'],
        ['slow-drain', 'Water draining slowly'],
        ['other', 'Something else'],
      ),
    },
    bathroom_scope: {
      kind: 'multiSelect',
      label: 'What needs plumbing in?',
      required: true,
      options: options(
        ['bath', 'A bath'],
        ['shower', 'A shower or shower enclosure'],
        ['basin', 'A basin'],
        ['wc', 'A toilet'],
        ['taps-valves', 'Taps, mixers or valves'],
        ['layout', 'Pipework moved for a new layout'],
      ),
    },
    bathroom_stage: {
      kind: 'select',
      label: 'Who is doing the rest of the bathroom?',
      options: options(['others', 'Someone else — we need the plumbing only'], ['help', 'Nobody yet — we’d like advice on the whole room'], ['unsure', 'Not decided yet']),
    },
    fixtures_bought: { kind: 'yesNo', label: 'Have you already bought the bath, shower or basin?' },
    kitchen_items: {
      kind: 'multiSelect',
      label: 'What does the kitchen need?',
      required: true,
      options: options(
        ['sink', 'A new or replacement sink'],
        ['tap', 'A new tap'],
        ['dishwasher', 'A dishwasher connected'],
        ['washer', 'A washing machine connected'],
        ['waste', 'A leaking or blocked sink waste'],
        ['move', 'Pipework moved for a new layout'],
      ),
    },
    kitchen_refit: { kind: 'yesNo', label: 'Is this part of a kitchen refit?' },
    heater_type: {
      kind: 'select',
      label: 'What heats your water now?',
      required: true,
      help: 'Work on a gas boiler or gas water heater must be done by a registered gas engineer — we’ll tell you who does that part.',
      options: options(
        ['vented', 'A hot water cylinder, with a tank in the loft'],
        ['unvented', 'A mains-pressure (unvented) cylinder'],
        ['combi', 'A combi boiler — no cylinder'],
        ['electric', 'An electric water heater'],
        ['unsure', 'Not sure'],
      ),
    },
    heater_job: {
      kind: 'select',
      label: 'What do you need?',
      required: true,
      options: options(['not-working', 'It isn’t working properly'], ['replace', 'Replace it'], ['new', 'Fit one where there isn’t one'], ['advice', 'Advice on the options']),
    },
    heater_age: {
      kind: 'select',
      label: 'Roughly how old is it?',
      options: options(['under-5', 'Under 5 years'], ['5-15', '5 to 15 years'], ['over-15', 'Over 15 years'], ['unknown', 'I don’t know']),
    },
    drain_where: {
      kind: 'select',
      label: 'Which drain?',
      required: true,
      options: options(
        ['kitchen-sink', 'Kitchen sink'],
        ['bath-shower', 'Bath or shower'],
        ['basin', 'Basin'],
        ['wc', 'Toilet'],
        ['outside', 'An outside drain or gully'],
        ['several', 'Several at once'],
      ),
    },
    drain_signs: {
      kind: 'multiSelect',
      label: 'What is happening?',
      required: true,
      options: options(['slow', 'Draining slowly'], ['backing-up', 'Water backing up or overflowing'], ['smell', 'A bad smell'], ['gurgling', 'Gurgling noises'], ['recurring', 'It keeps coming back']),
    },
    repipe_scope: {
      kind: 'select',
      label: 'How much pipework?',
      required: true,
      options: options(['one-run', 'One pipe run'], ['rooms', 'A kitchen, bathroom or part of the house'], ['whole', 'The whole house'], ['supply', 'The incoming water supply pipe']),
    },
    pipe_material: {
      kind: 'select',
      label: 'What are the pipes now?',
      help: 'A guess is fine — we check on the visit.',
      options: options(['copper', 'Copper'], ['plastic', 'Plastic'], ['lead', 'Dull grey and soft — possibly lead'], ['steel', 'Galvanised steel'], ['unsure', 'Not sure']),
    },
    property_age: {
      kind: 'select',
      label: 'Roughly when was the property built?',
      options: options(['pre-1919', 'Before 1919'], ['1919-1970', '1919 to 1970'], ['1970-2000', '1970 to 2000'], ['after-2000', 'After 2000'], ['unknown', 'I don’t know']),
    },
    property_type: {
      kind: 'select',
      label: 'What kind of property?',
      required: true,
      options: options(['terraced', 'Terraced house'], ['semi', 'Semi-detached house'], ['detached', 'Detached house'], ['flat', 'Flat or maisonette'], ['bungalow', 'Bungalow'], ['other', 'Something else']),
    },
    access: {
      kind: 'multiSelect',
      label: 'Anything we should know about access?',
      options: options(
        ['boards', 'Floorboards that can be lifted'],
        ['solid', 'Solid or tiled floors'],
        ['boxed', 'Pipes boxed in or behind tiles'],
        ['loft', 'Work in the loft'],
        ['upstairs', 'A flat above the ground floor'],
        ['parking', 'Limited parking'],
      ),
    },
    stopcock_known: {
      kind: 'yesNo',
      label: 'Do you know where your stopcock (main water valve) is?',
      help: 'If not, we can show you on the visit.',
    },
    photos_later: {
      kind: 'yesNo',
      label: 'Could you email a few photos if we ask?',
      help: 'Please don’t send any yet — this form doesn’t take attachments. We ask only if photos would help.',
    },
    timing: {
      kind: 'select',
      label: 'When would suit you?',
      help: 'A preference to plan around — not a booking.',
      options: options(['soon', 'Soon — in the next week or two'], ['weeks', 'In the next few weeks'], ['planning', 'Planning ahead — a month or more'], ['flexible', 'I’m flexible']),
    },
  },
  services: [
    {
      slug: 'repairs-leaks',
      name: 'Repairs and leaks',
      summary: 'Dripping taps, running toilets, weeping joints and damp patches — found and put right.',
      description:
        'Most calls start with something small: a tap that won’t stop, a toilet that keeps filling, a stain spreading across a ceiling. We find where the water is coming from before anything is replaced, and explain what we found.\n\n- Dripping and running taps\n- Toilets that run, leak or won’t flush\n- Leaking joints, valves and pipes\n- Tracing the source of a damp patch\n- Low pressure and noisy pipes',
      priceNote: 'Quoted once we know the job',
      questions: ['leak_now', 'fixture', 'symptoms', 'property_type', 'stopcock_known', 'photos_later', 'timing'],
    },
    {
      slug: 'bathroom-plumbing',
      name: 'Bathroom plumbing',
      summary: 'Baths, showers, basins and toilets plumbed in — for a new bathroom or a single change.',
      description:
        'The plumbing of a bathroom, whether you are changing one basin or the whole room. We work alongside your tiler or fitter, or tell you plainly which other trades the room needs.\n\n- Baths and shower enclosures\n- Basins, vanity units and toilets\n- Mixer showers, taps and valves\n- Pipework moved for a new layout\n- Wastes and traps',
      priceNote: 'Quoted after a visit',
      questions: ['bathroom_scope', 'bathroom_stage', 'fixtures_bought', 'property_type', 'access', 'photos_later', 'timing'],
    },
    {
      slug: 'kitchen-plumbing',
      name: 'Kitchen plumbing',
      summary: 'Sinks, taps and appliance connections, for a refit or a single swap.',
      description:
        'Kitchen plumbing is mostly in a tight space under the worktop. We fit and connect sinks, taps and appliances, sort leaking wastes, and move pipework when a layout changes.\n\n- Sinks and taps\n- Dishwasher and washing machine connections\n- Sink wastes and traps\n- Pipework for a new layout',
      priceNote: 'Quoted after a visit or photos',
      questions: ['kitchen_items', 'kitchen_refit', 'property_type', 'access', 'photos_later', 'timing'],
    },
    {
      slug: 'hot-water-cylinders',
      name: 'Hot water cylinders',
      summary: 'Cylinders and water heaters repaired, replaced or fitted — with honest advice on which type.',
      description:
        'Hot water comes from a cylinder, an electric water heater or a combi boiler. We look at what you have, what your water pressure allows and what you need, then quote for the right one.\n\nMains-pressure (unvented) cylinders are notifiable work under the Building Regulations and must be fitted by a competent, qualified installer. Gas boilers and gas water heaters are worked on only by a registered gas engineer.\n\n- Vented and mains-pressure cylinders\n- Electric water heaters\n- Immersion heaters and valves\n- Advice on replacing an old system',
      priceNote: 'Quoted after a visit',
      questions: ['heater_type', 'heater_job', 'heater_age', 'leak_now', 'property_type', 'photos_later', 'timing'],
    },
    {
      slug: 'drains-blockages',
      name: 'Drains and blockages',
      summary: 'Slow sinks, blocked toilets and smelly gullies — cleared, and the cause explained.',
      description:
        'A drain that blocks once is a nuisance; one that keeps blocking has a reason. We clear the blockage, look for why it happened and tell you whether anything needs changing.\n\n- Sinks, baths, showers and basins\n- Toilets\n- Outside gullies\n- Wastes that smell or gurgle',
      priceNote: 'Quoted once we know the job',
      questions: ['drain_where', 'drain_signs', 'leak_now', 'property_type', 'photos_later', 'timing'],
    },
    {
      slug: 're-piping',
      name: 'Re-piping',
      summary: 'Old lead or steel pipework replaced, new runs installed, supply pipes renewed.',
      description:
        'Older houses can still have lead or galvanised steel pipes, and many have runs that have been patched for decades. We survey what is there, plan the new route with as little disruption as possible, and replace it in sections.\n\n- Lead and galvanised pipe replacement\n- New pipe runs and extensions\n- The incoming supply pipe\n- New stopcocks and isolating valves',
      priceNote: 'Quoted after a survey',
      questions: ['repipe_scope', 'pipe_material', 'property_age', 'property_type', 'access', 'stopcock_known', 'photos_later', 'timing'],
    },
  ],
});

export default niche;
