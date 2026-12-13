/**
 * Long-form, search-focused content for each service page.
 *
 * Kept separate from servicesData.ts so the card data (used across the site)
 * stays small. Merged into each Service in servicesData.ts.
 *
 * Prices here must match the packages in packagesData.ts / compareData.ts.
 */

export interface ServiceSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ServicePriceRow {
  label: string;
  price: string;
  note: string;
}

export interface ServicePricing {
  heading: string;
  intro: string;
  rows: ServicePriceRow[];
  footnote?: string;
}

/**
 * A real, completed project. Only add genuine projects: name the locality,
 * size and timeline exactly as delivered. The section is hidden while empty.
 */
export interface ServiceProject {
  title: string;
  location: string;
  summary: string;
  image?: string;
}

export interface ServiceContent {
  /** Page <title>, without the " | Construction Buddy" suffix. Keep under ~45 characters. */
  seoTitle: string;
  /** Meta description, ~140–160 characters. */
  metaDescription: string;
  sections: ServiceSection[];
  pricing?: ServicePricing;
  extraFaqs: { question: string; answer: string }[];
  relatedServices: string[];
  relatedBlogSlugs: string[];
  projects: ServiceProject[];
}

export const serviceContent: Record<string, ServiceContent> = {
  'architectural-structural-drawings': {
    seoTitle: 'Architect & Structural Drawings in Bangalore',
    metaDescription:
      'BBMP and BDA sanction-ready architectural plans, structural drawings and 3D elevations for homes in Bangalore. Integrated architect and structural engineer team.',
    sections: [
      {
        heading: 'Drawings you can build from, and get approved',
        paragraphs: [
          'A set of drawings has two jobs. It has to satisfy the sanctioning authority, and it has to tell the people on site exactly what to build. Many plot owners in Bangalore get a plan that does the first job and not the second, then discover the gaps when the contractor starts asking questions about column sizes, slab levels or where the sump goes.',
          'We prepare architectural and structural drawings together, in one team, so the layout, the structure and the services agree with each other before construction starts. The same drawings are used for your plan sanction and by our site engineers, which removes the usual back-and-forth between an architect, a separate structural consultant and the builder.',
        ],
      },
      {
        heading: 'What the drawing set includes',
        paragraphs: [
          'For a typical independent house or G+2 / G+3 building in Bangalore, the set covers:',
        ],
        bullets: [
          'Site plan with setbacks, plot boundaries, road width and north orientation',
          'Floor plans for every level, with furniture layout and door and window schedules',
          'Sections and elevations, including the front elevation in 3D',
          'Sanction drawings in the format required by BBMP or BDA, with area statements',
          'Structural drawings: footing layout, column schedule, beam and slab reinforcement details',
          'Staircase, lintel, chajja and sunshade details',
          'Electrical layout: switch boards, light and fan points, AC and geyser points',
          'Plumbing and drainage layout: supply lines, sump, overhead tank, inspection chambers and rainwater harvesting',
        ],
      },
      {
        heading: 'Planning around Bangalore bylaws',
        paragraphs: [
          'What you can build on a plot in Bangalore depends on the road width in front of it, the plot size and the zone. These decide the permissible floor area ratio (FAR), ground coverage, setbacks on each side and the maximum height. A 30×40 plot on a 30 ft road and a 40×60 plot on a 60 ft road have very different limits, so we check them before the first sketch rather than after.',
          'Plans also have to account for rainwater harvesting, which BWSSB requires on new buildings above a minimum site size, and for parking, which is often the deciding factor in how the ground floor is arranged. Where a plot is in a BDA layout or a BMRDA area, the rules and the approving office differ, and the drawings are prepared to suit.',
        ],
      },
      {
        heading: 'Structural design for Bangalore soil',
        paragraphs: [
          'Bangalore sits in seismic zone II, the lowest seismic risk zone in India, but soil conditions vary a lot across the city: hard rock at shallow depth in some areas, red sandy clay in others, and filled ground near old tanks and low-lying layouts. Foundation design starts from that, ideally with a soil test, rather than from a standard footing size.',
          'Our structural engineers design the frame to the Indian Standard codes (IS 456 for reinforced concrete, IS 875 for loads and IS 1893 for seismic design), sizing footings, columns, beams and slabs for your actual layout. Well-designed structure is also a cost question: over-designed columns and slabs waste steel and concrete, and under-designed ones are a risk you cannot see once the plaster is on.',
        ],
      },
      {
        heading: 'How long it takes',
        paragraphs: [
          'A house plan usually takes 2 to 4 weeks from the first brief to the final drawing set, depending on how quickly the design is agreed. Sanction timelines depend on the authority and the completeness of documents, so we prepare the submission set carefully to avoid avoidable rejections.',
        ],
      },
    ],
    extraFaqs: [
      {
        question: 'Can you prepare drawings for a plot I already own but am not building on yet?',
        answer:
          'Yes. Many clients get the drawings and sanction done first and start construction later. You keep the full drawing set, and if you build with us the same drawings are used on site.',
      },
      {
        question: 'Do you design for Vastu?',
        answer:
          'Yes, if you want it. We can plan the entrance, kitchen, puja room, bedrooms and staircase according to Vastu, and our free Vastu Compass tool lets you check room placements yourself before the design meeting.',
      },
      {
        question: 'Will I get a 3D elevation?',
        answer:
          'Yes. The front elevation is developed in 3D so you can see the facade, materials and colours before construction, and changes are made at drawing stage where they cost nothing.',
      },
    ],
    relatedServices: ['home-construction', 'building-information-modelling', 'renovation-repair'],
    relatedBlogSlugs: ['choosing-right-architect-bengaluru', 'beginners-guide-to-home-construction'],
    projects: [],
  },

  'home-construction': {
    seoTitle: 'House Construction in Bangalore from ₹1,940/sqft',
    metaDescription:
      'Turnkey house construction in Bangalore from ₹1,940/sqft. 7 packages with named brands, fixed-price contracts, milestone payments and a 10-year structural warranty.',
    sections: [
      {
        heading: 'Turnkey house construction, from plan to keys',
        paragraphs: [
          'Turnkey means one contract and one team for the whole job: drawings and approvals, foundation, structure, plumbing, electrical, flooring, painting and handover. You do not have to coordinate separate contractors, buy materials yourself or chase labour. You approve the design, choose a package, and track progress against agreed milestones.',
          'Every contract is priced per square foot of built-up area, with the materials and brands for your package written into it. Payments are linked to construction stages, so you pay for work that has been completed and checked, not in advance of it.',
        ],
      },
      {
        heading: 'What happens on site, stage by stage',
        paragraphs: [
          'Each stage has quality checks that must pass before the next one starts. For example, concrete cubes are taken from every slab pour and tested, steel is checked against the drawings before concrete is placed, and plumbing lines are pressure-tested before they are covered.',
        ],
        bullets: [
          'Site preparation: soil test, marking, excavation and PCC bed',
          'Foundation: footings, plinth beams and anti-termite treatment',
          'Structure: columns, beams and slabs, floor by floor, with curing',
          'Masonry: block or brick walls, lintels and chajjas',
          'Services: concealed electrical conduits, plumbing and drainage lines',
          'Plastering: internal and external plaster, and waterproofing in wet areas and the terrace',
          'Finishing: flooring, tiling, doors and windows, fixtures, painting',
          'Handover: final cleaning, snag list, documents and warranty',
        ],
      },
      {
        heading: 'Materials and brands, written into the contract',
        paragraphs: [
          'Most disputes with builders come down to what was promised and what was used. We avoid that by naming the brands and grades in your package: steel and cement, tiles with a per-sqft allowance, doors and windows, paint, sanitaryware, CP fittings, wiring and switches. Our Premium package, for example, uses Jindal or TATA steel, UltraTech or ACC cement, vitrified tiles up to ₹100/sqft, a teak main door, UPVC windows and Jaquar or Hindware fittings.',
          'You can compare every item, line by line, across all seven packages on our compare packages page, and substitute brands or upgrade individual items if you want something different.',
        ],
      },
      {
        heading: 'How long a house takes to build',
        paragraphs: [
          'The time depends mainly on the built-up area, the number of floors and the finishing level. As a guide, a G+1 home of around 2,000 to 2,500 sqft takes roughly 9 to 12 months from foundation to handover, and larger or more elaborate homes take longer. The agreed completion date is written into the contract.',
          'Monsoon months slow down some work, such as excavation and external plastering, so the schedule is planned around them rather than assumed away.',
        ],
      },
      {
        heading: 'Building across Bangalore',
        paragraphs: [
          'We build independent houses, duplex villas and G+2 to G+4 rental buildings across Bangalore, on plots from 20×30 to 60×80 and larger. Each locality has its own soil, water and approval considerations, which we cover on our individual area pages.',
        ],
      },
    ],
    pricing: {
      heading: 'House construction cost in Bangalore (per sqft)',
      intro:
        'Rates are per square foot of built-up area and include materials, labour and supervision for the package chosen. Use the cost calculator for an estimate for your plot size and number of floors.',
      rows: [
        { label: 'Standard', price: '₹1,940', note: 'Essential, budget-conscious build with trusted brands' },
        { label: 'Premium', price: '₹2,070', note: 'Our most chosen package: Jindal/TATA steel, Jaquar/Hindware fittings' },
        { label: 'Luxury', price: '₹2,400', note: 'Higher finishes, solar water heater provision, designer doors' },
        { label: 'Elite', price: '₹2,640', note: 'High-end finishes, EV charging point, Kohler/Grohe fittings' },
        { label: 'Imperial', price: '₹3,990', note: 'Italian marble and 12 ft ceilings' },
        { label: 'Royal Estate', price: '₹4,690', note: 'Smart automation, home elevator and air conditioning' },
        { label: 'Palatial', price: '₹5,490', note: 'Bespoke mansion with private lap pool' },
      ],
      footnote:
        'Excludes approval fees, utility connection charges and compound wall unless stated in your quotation. Final pricing depends on the design and is confirmed in writing before you sign.',
    },
    extraFaqs: [
      {
        question: 'How much does it cost to build a house on a 30×40 plot in Bangalore?',
        answer:
          'A 30×40 plot (1,200 sqft) typically allows around 1,800 to 2,400 sqft of built-up area across ground and first floors, depending on setbacks and FAR. At ₹2,070/sqft (Premium), 2,000 sqft comes to about ₹41.4 lakh. Use the cost calculator for your exact plot size, floors and package.',
      },
      {
        question: 'How are payments structured?',
        answer:
          'Payments are split into milestones tied to construction stages, such as foundation, each slab, masonry, plastering and finishing. Each payment is due only after that stage is completed and checked.',
      },
      {
        question: 'Do you help with plan sanction and utility connections?',
        answer:
          'Yes. We prepare the sanction drawings and support the application with BBMP or BDA, and guide you through BESCOM electricity and BWSSB water and sewerage connections.',
      },
    ],
    relatedServices: ['architectural-structural-drawings', 'interior-design', 'waterproofing-solutions'],
    relatedBlogSlugs: [
      'home-construction-cost-bengaluru-2026',
      'beginners-guide-to-home-construction',
      'what-families-must-know-before-building-home',
      'selecting-materials-for-construction-guide',
    ],
    projects: [],
  },

  'commercial-construction': {
    seoTitle: 'Commercial Construction Company in Bangalore',
    metaDescription:
      'Commercial construction in Bangalore: offices, retail, showrooms and mixed-use buildings. Approvals, fire safety, MEP coordination and on-time delivery.',
    sections: [
      {
        heading: 'Commercial buildings built for occupancy, not just completion',
        paragraphs: [
          'A commercial building earns nothing until it is occupied. That makes the schedule, the approvals and the building services as important as the structure itself. We plan commercial projects backwards from the date you need tenants or staff in the building, and coordinate approvals, structure, MEP and fit-out readiness against that date.',
          'We build offices, retail units and showrooms, restaurants, clinics, and mixed-use buildings with shops below and offices or homes above, across Bangalore.',
        ],
      },
      {
        heading: 'Approvals and compliance',
        paragraphs: [
          'Commercial use brings stricter rules than a house: land use must permit commercial activity, parking requirements are higher, and fire safety becomes a design requirement rather than an afterthought. Depending on the height and use of the building, a fire NOC from Karnataka Fire and Emergency Services may be needed, along with lift approvals and higher-capacity electrical connections.',
        ],
        bullets: [
          'Land use and zoning check before design',
          'Sanction drawings with parking, setbacks and FAR for commercial use',
          'Fire safety design: staircases, exits, hydrants, sprinklers and alarms where required',
          'Electrical load planning, transformer or HT connection where required',
          'Occupancy certificate documentation at completion',
        ],
      },
      {
        heading: 'Structure and building services',
        paragraphs: [
          'Commercial floors carry higher loads and need larger open spans than homes. We design for the intended use, whether that is open-plan office floors, heavy retail storage or restaurant kitchens, and choose RCC or steel framing to suit spans, speed and budget.',
          'Mechanical, electrical and plumbing (MEP) services are coordinated with the structure from the start: shafts, ducts for air conditioning, cable trays, drainage and fire lines all need space, and finding it late means cutting into beams and slabs. Building the coordinated model first, using BIM where it helps, avoids that.',
        ],
      },
      {
        heading: 'Cost control and GST documentation',
        paragraphs: [
          'Commercial clients get a detailed bill of quantities, milestone billing, and invoicing that supports GST input credit. Changes are priced and approved in writing before work proceeds, so the final cost does not drift away from the budget.',
        ],
      },
    ],
    extraFaqs: [
      {
        question: 'Can you build a mixed-use building with shops on the ground floor and homes above?',
        answer:
          'Yes. Mixed-use buildings are common on main roads in Bangalore. We check whether commercial use is permitted on your road and plot, then design the ground floor for retail and the upper floors for residential or office use.',
      },
      {
        question: 'Do you handle interior fit-out for offices?',
        answer:
          'We deliver the building ready for fit-out, and our interior team can also take on office fit-out: partitions, false ceilings, lighting, workstations and pantry.',
      },
    ],
    relatedServices: ['architectural-structural-drawings', 'building-information-modelling', 'waterproofing-solutions'],
    relatedBlogSlugs: ['commercial-construction-checklist', 'bim-future-of-construction-bengaluru'],
    projects: [],
  },

  'interior-design': {
    seoTitle: 'Home Interior Design in Bangalore',
    metaDescription:
      'Home interior design in Bangalore: modular kitchens, wardrobes, false ceilings and lighting, designed in 3D and built with BWR/BWP plywood and Hettich or Blum hardware.',
    sections: [
      {
        heading: 'Interiors designed around how you live',
        paragraphs: [
          'Good interiors start with how the home is used: who cooks and how often, how much storage each bedroom needs, where people work from home, and where the morning rush happens. We start with that brief, then plan layouts and storage before choosing finishes and colours.',
          'Every room is designed in 3D before production, so you see the kitchen, wardrobes and living spaces as they will look, and make changes on screen rather than on site.',
        ],
      },
      {
        heading: 'What we design and build',
        paragraphs: [],
        bullets: [
          'Modular kitchens: L-shaped, U-shaped, parallel and island layouts, with tall units and appliance planning',
          'Wardrobes: sliding and hinged, with lofts, drawers and internal organisers',
          'TV units, crockery units, study tables and shoe storage',
          'Puja units and pooja rooms',
          'False ceilings in gypsum, with cove and profile lighting',
          'Wall panelling, wallpaper and feature walls',
          'Lighting design and electrical changes to match the new layout',
          'Loose furniture and soft furnishings, sourced to match the design',
        ],
      },
      {
        heading: 'Materials that survive Bangalore humidity',
        paragraphs: [
          'Kitchens and bathrooms see water every day, and cheaper boards swell within a few years. We use boiling-water-resistant (BWR) plywood for cabinets and boiling-water-proof (BWP) plywood for areas under sinks and near water, with edge banding on all exposed edges.',
          'Hardware is from established brands such as Hettich and Blum: soft-close hinges, drawer channels and lift-up fittings that are rated for daily use. Finishes range from laminates for durability and value, to acrylic and PU for a high-gloss look.',
        ],
      },
      {
        heading: 'Timeline',
        paragraphs: [
          'After the design is approved, a typical home takes 4 to 6 weeks: modular units are made in the factory while site work such as false ceilings and electrical changes is completed, then installation takes place on site.',
          'If you are building a new home with us, interiors are planned alongside the construction drawings, so electrical points, plumbing and ceiling heights already suit the interior layout.',
        ],
      },
    ],
    extraFaqs: [
      {
        question: 'Do you do interiors for apartments as well as independent houses?',
        answer:
          'Yes. We design and build interiors for apartments, villas and independent houses, including single rooms such as a kitchen or master bedroom.',
      },
      {
        question: 'Which is better for kitchen cabinets, laminate or acrylic?',
        answer:
          'Laminate is more scratch-resistant and economical, and suits busy kitchens. Acrylic gives a seamless high-gloss look but needs more care. Many clients use acrylic for visible shutters and laminate elsewhere.',
      },
    ],
    relatedServices: ['home-construction', 'renovation-repair', 'building-information-modelling'],
    relatedBlogSlugs: ['interior-design-trends-2026', 'selecting-materials-for-construction-guide'],
    projects: [],
  },

  'waterproofing-solutions': {
    seoTitle: 'Waterproofing Services in Bangalore',
    metaDescription:
      'Terrace, bathroom, basement and wall waterproofing in Bangalore. Leak diagnosis, membrane and PU systems, 48-hour flood testing and warranty-backed work.',
    sections: [
      {
        heading: 'Fix the cause of the leak, not just the patch',
        paragraphs: [
          'Damp patches and peeling paint usually appear some distance away from where the water actually gets in. Painting over them, or applying a coating to the wrong surface, rarely lasts more than one monsoon. We start by finding the source: a cracked terrace, a failed joint around a bathroom floor trap, a plumbing line, or water rising through a wall from the ground.',
          'Bangalore gets rain from both the south-west monsoon (June to September) and the north-east monsoon (October to November), and many buildings face long wet spells followed by strong sun. That expansion and contraction is what cracks terrace surfaces and opens joints, so systems are chosen for flexibility and UV resistance, not just water resistance.',
        ],
      },
      {
        heading: 'Areas we waterproof',
        paragraphs: [],
        bullets: [
          'Terraces and roofs: exposed and tiled, including sloped roofs',
          'Bathrooms and toilets: floors, wall junctions and around floor traps and pipes',
          'Kitchens and utility areas',
          'Basements and retaining walls, including water pressure from outside',
          'Sumps, overhead tanks and swimming pools',
          'External walls with seepage, and parapet and window junctions',
          'Expansion joints and cracks with active leaks',
        ],
      },
      {
        heading: 'Systems we use',
        paragraphs: [
          'The right system depends on the surface and how it is used. Exposed terraces typically get an elastomeric or polyurethane (PU) coating, or an APP-modified bitumen membrane with a protective layer. Bathrooms get a cementitious or PU coating carried up the walls, with special treatment around pipes and floor traps before tiling. Basements and water tanks use crystalline waterproofing, which reacts within the concrete to block water from either side.',
          'Active leaks through cracks are sealed with PU injection grouting before the surface system is applied.',
        ],
      },
      {
        heading: 'Testing before handover',
        paragraphs: [
          'Terraces and bathrooms are flood-tested: drains are blocked and the area is kept under water for 48 hours while the rooms below are checked. Only then is the area handed over or tiled. The warranty period is stated in writing for the system used.',
        ],
      },
    ],
    extraFaqs: [
      {
        question: 'When is the best time to waterproof a terrace in Bangalore?',
        answer:
          'The dry months, roughly December to April, are best because coatings and membranes need a dry surface to bond. If you have an active leak during the monsoon, we can diagnose it and carry out temporary protection, then complete the full system when the surface dries.',
      },
      {
        question: 'Do I need to break bathroom tiles to fix a leak?',
        answer:
          'Not always. Leaks through tile joints can often be fixed by grouting with epoxy and treating the joints. If the waterproofing under the tiles has failed, the affected area has to be opened and treated properly. Diagnosis tells us which it is before any tiles are broken.',
      },
    ],
    relatedServices: ['renovation-repair', 'home-construction', 'commercial-construction'],
    relatedBlogSlugs: ['waterproofing-bangalore-monsoon-guide', 'selecting-materials-for-construction-guide'],
    projects: [],
  },

  'building-information-modelling': {
    seoTitle: 'BIM & 3D Modelling Services in Bangalore',
    metaDescription:
      'BIM services in Bangalore: coordinated 3D models, clash detection, quantity take-offs and 3D walkthroughs for homes and commercial buildings, using Revit and Navisworks.',
    sections: [
      {
        heading: 'What BIM is, in plain terms',
        paragraphs: [
          'Building Information Modelling (BIM) means building the project digitally before building it on site. Instead of separate 2D drawings for architecture, structure, plumbing and electrical, everything is modelled together in 3D, with real dimensions and quantities attached to every element.',
          'The model shows problems that 2D drawings hide: a drain pipe that runs through a beam, a duct that does not fit above the false ceiling, a staircase with too little headroom. Fixing these in the model costs nothing; fixing them on site means breaking concrete, delays and extra cost.',
        ],
      },
      {
        heading: 'What you get',
        paragraphs: [],
        bullets: [
          'A coordinated 3D model of architecture, structure and MEP services',
          'Clash detection reports, with each conflict resolved before construction',
          'Quantity take-offs for concrete, steel, blockwork, tiles and other materials',
          'Construction drawings extracted from the coordinated model',
          '3D walkthroughs so you can move through the building before it exists',
          'Optional 4D sequencing (the model linked to the schedule) for larger projects',
        ],
      },
      {
        heading: 'Is BIM worth it for a house?',
        paragraphs: [
          'For a large commercial building, BIM is standard practice. For a house, the benefit is more practical than it sounds: homes have little spare space, so plumbing, electrical conduits and structural members compete for the same walls and slabs. Coordinating them in the model avoids cutting into structure later and gives a more accurate bill of quantities, which makes the cost estimate more reliable.',
          'Clients also find the walkthrough useful for decisions that are hard to judge on paper, such as ceiling heights, window sizes and how much light reaches a room.',
        ],
      },
      {
        heading: 'Software and standards',
        paragraphs: [
          'We model in Autodesk Revit and coordinate in Navisworks, with models developed to the level of detail the project needs, from design-stage models to detailed models used for construction and handover.',
        ],
      },
    ],
    extraFaqs: [
      {
        question: 'Can you create a BIM model from my existing 2D drawings?',
        answer:
          'Yes. We can build the model from your architect\'s and engineer\'s drawings, run coordination checks, and return a list of clashes and corrected drawings.',
      },
      {
        question: 'Does BIM increase the project cost?',
        answer:
          'There is a modelling cost, but on most projects it is offset by fewer site changes, less material wastage and more accurate quantities. For homes we build, coordination is part of our design process.',
      },
    ],
    relatedServices: ['architectural-structural-drawings', 'commercial-construction', 'home-construction'],
    relatedBlogSlugs: ['bim-future-of-construction-bengaluru', 'commercial-construction-checklist'],
    projects: [],
  },

  'renovation-repair': {
    seoTitle: 'Home Renovation & Floor Addition in Bangalore',
    metaDescription:
      'Home renovation in Bangalore: floor additions, structural repairs, kitchen and bathroom remodelling, rewiring and facade upgrades, starting with a structural audit.',
    sections: [
      {
        heading: 'Renovation starts with knowing what the building can take',
        paragraphs: [
          'Many Bangalore homes built 15 to 30 years ago are now being extended upwards, opened up, or modernised. The first question is always structural: can the existing foundation and columns carry another floor, can this wall be removed, is the concrete still sound? Guesswork here is expensive and unsafe.',
          'Every renovation that touches structure starts with an assessment. We review the original drawings if available, inspect the building, and use non-destructive tests such as rebound hammer and ultrasonic pulse velocity to check concrete quality, before proposing a design.',
        ],
      },
      {
        heading: 'What we renovate',
        paragraphs: [],
        bullets: [
          'Floor additions: adding a first or second floor, or a penthouse on the terrace',
          'Structural strengthening: column and beam jacketing, repairing corroded reinforcement and spalling concrete',
          'Layout changes: removing or moving walls with steel beams to carry the load',
          'Kitchen and bathroom remodelling, including new plumbing and waterproofing',
          'Electrical rewiring with fire-retardant wiring and new distribution boards',
          'Plumbing replacement with CPVC and UPVC lines',
          'Flooring, painting and facade upgrades',
        ],
      },
      {
        heading: 'Adding a floor to an existing house',
        paragraphs: [
          'A floor addition is possible when the existing structure has capacity for the extra load, and when the plot still has permissible floor area left under the bylaws. We check both. To keep the added load low, new floors are usually built with lightweight AAC blocks, and columns are strengthened where the assessment shows it is needed.',
          'Additional built-up area needs a modified sanction plan, so the floor addition is planned with approvals in mind from the start.',
        ],
      },
      {
        heading: 'Renovating while you live there',
        paragraphs: [
          'Many families stay in the house during renovation. We section off work areas with dust screens, protect floors and furniture in the rest of the home, schedule noisy work in agreed hours, and clear debris daily. Where a kitchen or bathroom is out of use, the work is sequenced to keep that period as short as possible.',
        ],
      },
    ],
    extraFaqs: [
      {
        question: 'How long does a floor addition take?',
        answer:
          'It depends on the size of the floor and the finishing level. As a guide, a single floor addition of 1,000 to 1,500 sqft typically takes around 4 to 6 months after approvals, including strengthening work.',
      },
    ],
    relatedServices: ['interior-design', 'waterproofing-solutions', 'architectural-structural-drawings'],
    relatedBlogSlugs: [
      'waterproofing-bangalore-monsoon-guide',
      'interior-design-trends-2026',
      'selecting-materials-for-construction-guide',
    ],
    projects: [],
  },
};
