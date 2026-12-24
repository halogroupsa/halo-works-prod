import { haloWorksBudgetBand } from "./project-budget";

export const blogAuthor = "Ansar";

export type Article = {
  slug: string;
  title: string;
  category: string;
  image: string;
  imageAlt?: string;
  publishedAt?: string;
  updatedAt?: string;
  author?: string;
  excerpt: string;
  sections: readonly (readonly [heading: string, body: string])[];
  serviceSlugs: readonly [primary: string, ...related: string[]];
  sources?: readonly { label: string; href: string }[];
  relatedLink?: { intro: string; href: string; label: string };
};

const communityRules = {
  label: "Emaar Community Management home modification FAQs",
  href: "https://www.emaar.com/en/faq",
};
const fitOutPermit = {
  label: "Dubai Development Authority fit-out permit",
  href: "https://dda.gov.ae/planning-development/construction/permits-nocs/fit-out-permit",
};
const maintenanceGuide = {
  label: "Emaar Community Management home maintenance guide",
  href: "https://www.ecm.ae/wp-content/uploads/2024/11/Property-Maintenance-new.pdf",
};

export const serviceArticles: Article[] = [
  {
    slug: "what-can-a-tenant-change-in-a-rented-dubai-home",
    publishedAt: "2026-12-24",
    relatedLink: {
      intro: "Before you change anything, keep proof of how the home looked on day one with",
      href: "https://haloinspection.ae/blog/dubai-rental-move-in-condition-record",
      label: "Halo Property Inspection’s move-in record guide"
    },
    title: "What can a tenant change in a rented Dubai home?",
    category: "Rental property refresh",
    image: "contact-studio",
    imageAlt: "Bright sitting room with two green armchairs, a framed print and a tall plant by the windows",
    excerpt: "Painting, shelves, lights or a new kitchen front: what to ask your Dubai landlord before you start, what to put in writing and which changes are easy to undo.",
    serviceSlugs: [
      "quick-transformations",
      "painting"
    ],
    sources: [
      {
        label: "Dubai Law No. 26 of 2007 on landlord and tenant relations",
        href: "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(26)%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html"
      }
    ],
    sections: [
      [
        "The short answer: ask first, in writing",
        "Dubai’s tenancy law says a tenant may not make changes to the property, or carry out restoration or maintenance works, without the landlord’s permission and any licences the authorities require. In practice that covers more than people expect. Painting a wall counts as a change. So does drilling for a shelf. Many landlords are happy to agree, but a yes on the phone is hard to prove two years later, so ask by email and keep the reply. Your own contract may add rules, so read that too. For a dispute, speak to a legal adviser."
      ],
      [
        "Changes that are easy to agree and easy to undo",
        "Start with anything that leaves no mark. Freestanding wardrobes, rugs, plug-in lamps, curtains on existing tracks and furniture on felt pads usually need no work at all. Next come the small jobs a landlord will often accept: a feature wall in a new colour, replacement cabinet handles, a different light fitting or a few shelves. Offer to put each one back at the end, and say how. Keep the original handles and light fittings in a labelled box, because you will need them on the way out."
      ],
      [
        "Painting: agree the colour and the ending",
        "Paint is the change with the biggest effect for the money, and the one that causes arguments at move-out. Send the landlord the colour name and the exact walls. Ask one question directly: should I repaint it in the original colour before I leave, or can it stay? Ask for the original paint reference as well, since “white” comes in dozens of shades. If you are moving in soon, [what you can realistically refresh before move-in](/blog/quick-home-refresh-before-move-in/) helps you decide which rooms come first, and [painting preparation](/blog/painting-preparation-and-colour-samples/) explains why the wall matters more than the tin."
      ],
      [
        "Changes that need more than the landlord",
        "Some work goes beyond a private agreement. Moving or adding a wall, changing the electrical layout, altering plumbing, fixing anything to the facade or touching sprinklers and smoke detectors can need building management, the community developer or an authority to approve it. Even a light gypsum divider is not a quick weekend job. If you are thinking about one, read FitOutPermits’ guide to [permits for renovation and layout changes](https://fitoutpermits.ae/services/renovation-modification-permits) before you ask for a price."
      ],
      [
        "What to put in the email",
        "Keep it short and specific. List each change by room, attach a photo and a sample or product link, name who will do the work and give the dates. Then add three lines: who pays, whether the item stays or goes when you leave, and what condition the wall or floor should be returned to. Ask the landlord to reply “agreed” to the list. If the building needs a work permit or a contractor’s insurance, include that request at the same time so you are not waiting twice."
      ],
      [
        "Who should pay for what",
        "There is no single rule for upgrades, so it comes down to what you agree. A useful way to split it is to separate repairs from wishes. A worn worktop, a door that will not close or a failing tap is a maintenance conversation, and your contract should say who covers it. A nicer colour or better lighting is your choice. Some landlords will share the cost of an upgrade that stays, particularly if you are renewing. It is worth asking, with a price in hand."
      ],
      [
        "Leave it easy to hand back",
        "Take photos before the work, after the work and again on the day you leave. Fill screw holes properly, let the filler dry and paint to a corner rather than leaving a patch. If you are a landlord reading this from the other side, our guide to [refreshing an apartment between tenancies](/blog/rental-apartment-refresh-between-tenancies-dubai/) covers the same handover. When you know what you want to change and have the go-ahead, our [quick transformations](/services/quick-transformations/) team can price a small package with a fixed list of items."
      ]
    ]
  },
  {
    slug: "villa-renovation-timeline-dubai",
    publishedAt: "2026-12-15",
    relatedLink: {
      intro: "Planning to renovate the whole villa? See",
      href: "https://halo.ae/services/villa-renovation-dubai",
      label: "luxury villa renovation in Dubai by Halo Interiors",
    },
    title: "How long does a villa renovation take in Dubai?",
    category: "Renovation",
    image: "project-references/arabian-ranches-open-plan-kitchen",
    imageAlt: "Open-plan villa kitchen in Arabian Ranches with a long island and lit display shelving",
    excerpt: "A Dubai villa renovation timeline depends less on the trades than on surveys, community approval, long-lead orders and handover. Map those stages before you agree dates.",
    serviceSlugs: ["villa-renovation", "home-renovation", "project-delivery"],
    sources: [communityRules],
    sections: [
      [
        "Count the weeks before anyone is on site",
        "Most owners ask how long the building work will take. The part that catches people out is everything before it: the survey, layout options, revised drawings, quotes you can actually compare and the time it takes the family to agree. On a villa where walls move, a kitchen opens up or bathrooms are relocated, this stage can easily take as long as the site work. Put it on the programme as its own line rather than hoping it happens in the background.",
      ],
      [
        "Find out early whether your changes need approval",
        "Repainting and replacing finishes like for like is very different from removing a wall, changing the facade, adding a pergola or building a pool. Changes like those usually need drawings and a no-objection certificate from the master developer or community team, and sometimes an authority permit as well. Emaar, for example, publishes its own home modification rules. Ask which route applies to your plot before the design is final, because the review time sits directly on the critical path.",
      ],
      [
        "Order long-lead items before the strip-out starts",
        "Kitchens, wardrobes, stone worktops, internal doors and imported sanitaryware are often what holds a villa open for weeks. Joinery usually goes into production only after the site is measured with new walls and ceilings in place, so there is a real gap between measurement and installation. Sign off the selections, samples and hardware before demolition, so the factory work runs alongside the site work rather than after it.",
      ],
      [
        "Sequence the trades, then check the calendar",
        "A typical order runs from protection and strip-out to first-fix plumbing and electrics, walls and ceilings, waterproofing and tiling, second fix, joinery and painting. Each step waits for the one before. Then look at the calendar: community working hours, Ramadan hours and the summer midday break on outdoor work all change how much gets done in a day. A garden, roof or pool scope feels that far more than an indoor bathroom.",
      ],
      [
        "Leave real time for snagging and handover",
        "The last ten percent takes longer than people expect. Plan a joint walk-through, time for the fixes, a proper clean and a document handover with warranties and manuals before the movers arrive. As a rough guide, a paint, floor and lighting refresh is usually measured in weeks, while a full villa renovation with layout changes and approvals is a matter of months. Ask your contractor for a programme that names each stage, its owner and its dependency, and an update every week.",
      ],
    ],
  },
  {
    slug: "renovating-in-dubai-summer-midday-break",
    publishedAt: "2026-12-15",
    title: "Renovating in a Dubai summer? Plan around the midday break and the heat",
    category: "Renovation",
    image: "landscaping-courtyard",
    imageAlt: "Paved courtyard with seating and planted borders",
    excerpt: "How the 15 June to 15 September midday break, heat-sensitive materials and an empty home change a Dubai summer renovation, and what to agree before you travel.",
    serviceSlugs: ["villa-renovation", "apartment-renovation", "landscaping", "painting"],
    sources: [{
      label: "MOHRE midday break announcement (2025 season)",
      href: "https://mohre.gov.ae/en/media-center/news/3/6/2025/mohre-to-implement-midday-break-for-the-21st-consecutive-year-from-15-june-to-15-september-2025",
    }],
    sections: [
      [
        "Know what the midday break actually stops",
        "Every year from 15 June to 15 September, the Ministry of Human Resources and Emiratisation bans work under direct sunlight and in open-air spaces between 12:30 and 3pm. Work inside an air-conditioned room is not the target. Gardens, roofs, facades, pools, terraces and loading are. So a villa job that is mostly indoors loses far less time than a landscaping or pool scope. Ask your contractor which parts of your project are outdoors and how they will reschedule them.",
      ],
      [
        "Check the community's working hours too",
        "The obvious answer is to start earlier, but many buildings and communities set their own permitted hours and windows for noisy work. If the crew cannot start before eight and must stop outdoor work at half past twelve, the outdoor day is short. Ask building management for the summer working hours in writing, and plan the noisy demolition and outdoor work around both sets of rules.",
      ],
      [
        "Treat heat as a materials question",
        "Tile adhesives, grout, paint, sealants and microcement all have application temperatures on their data sheets. A closed villa with the air conditioning switched off can be far hotter than that, and a terrace tile in direct sun is hotter still. Agree that cooling runs in the rooms where finishes are being applied, and that materials are stored indoors rather than in a van or on a balcony. For the main finish, ask the applicator what conditions the manufacturer specifies.",
      ],
      [
        "Use the quiet months, but lock in decisions early",
        "Many families travel over the summer, which makes it a practical time to work in an empty home with no one living around the dust. Suppliers and site teams take leave too, though. Confirm the kitchen, joinery, stone and sanitaryware selections before you fly, and make sure long-lead orders have been placed rather than just quoted.",
      ],
      [
        "Agree how the project runs while you're away",
        "Name one person who can approve a change, and agree a spending limit for decisions that cannot wait. Ask for photo updates on a fixed day each week. Leave access passes, the building's rules and a contact for the security desk. Before you return, book a walk-through and a clean. If you are briefing Halo Works, send your travel dates and the rooms that must be ready when you are back.",
      ],
    ],
  },
  {
    slug: "microcement-or-tiles-bathroom-dubai",
    publishedAt: "2026-12-15",
    title: "Microcement or tiles for a Dubai bathroom? How to choose",
    category: "Bathroom renovation",
    image: "project-references/jumeirah-living-double-vanity",
    imageAlt: "Microcement double vanity with twin vessel basins and shaped mirrors at Jumeirah Living WTC",
    excerpt: "Compare microcement and tiles for a Dubai bathroom: the surface underneath, waterproofing, shower floors, cleaning and repairs, before you choose a finish from photos.",
    serviceSlugs: ["bathroom-renovation", "flooring-finishes"],
    relatedLink: {
      intro: "To see how a continuous microcement vanity was detailed, look at",
      href: "/project/jumeirah-living-microcement-vanity/",
      label: "our Jumeirah Living WTC bathroom",
    },
    sections: [
      [
        "Start with what is underneath",
        "Microcement is a hand-applied coating only a few millimetres thick, so it follows the surface beneath it. That is why it can sometimes go straight over existing tiles and save a messy strip-out. It is also why loose or hollow tiles, cracks and movement tend to show through later. Ask the applicator to tap-test the old surface and to write down what preparation, mesh and primer the price includes. Tiles are a little more forgiving of an uneven wall, but they still need a sound base.",
      ],
      [
        "Waterproofing is a separate decision",
        "Neither the tile nor the coating should be your only protection against water. The shower area and the floor need a waterproofing membrane under either finish, carefully detailed at the drain, corners, niches and pipe entries. Ask which product does the waterproofing and whether it will be tested before the finish goes on. Once the surface is finished, nobody can check it.",
      ],
      [
        "Think about the shower floor",
        "A seamless floor looks calm, but the water still has to run to the drain. The falls are formed in the screed underneath, not in the coating, so they need to be right first. Ask about a slip-resistant finish for wet areas. Smaller tiles give more grip underfoot because of the grout lines, while large-format tiles mean fewer joints but need flatter floors and more careful falls.",
      ],
      [
        "Compare cleaning and repairs, not just looks",
        "A cracked tile can be swapped if you keep a few spares, though grout needs cleaning and occasional resealing. Microcement has no grout lines and cleans with pH-neutral products, but a local repair is hard to make invisible, so damage often means recoating a whole wall or panel. Decide where towel rails, hooks and glass fixings go before the final seal, because drilling later creates a weak point. It is also worth seeing how a dark matt sample looks after Dubai tap water has dried on it.",
      ],
      [
        "Mixing the two is common",
        "Many Dubai bathrooms combine both: microcement on the vanity and walls, tiles on the shower floor, or the reverse. That works well when the junctions are planned with trims and continuous waterproofing. Ask for a sample board in your own bathroom light, and agree the order of work with the vanity and glass installers so nobody damages a finished surface.",
      ],
    ],
  },
  {
    slug: "fitted-wardrobe-board-materials-dubai",
    publishedAt: "2026-12-15",
    title: "What should a fitted wardrobe in Dubai be made of?",
    category: "Joinery",
    image: "project-references/jumeirah-park-fitted-bedroom-wardrobe",
    imageAlt: "Full-height fitted wardrobes with long handles in a Jumeirah Park bedroom",
    excerpt: "MDF, moisture-resistant MDF, plywood or particleboard? What the carcass, doors and edges of a fitted wardrobe are made from, and what to ask before you sign a joinery quote.",
    serviceSlugs: ["wardrobes-cabinets", "bespoke-joinery"],
    sections: [
      [
        "Separate the carcass from the doors",
        "A quote line that says MDF wardrobe tells you very little. The carcass, meaning the sides, shelves and back, is often a different board from the doors, and each can have a different finish. Ask for the board type, thickness and finish of every part: laminate, melamine, lacquer or veneer. Two wardrobes that look the same in a render can be built very differently.",
      ],
      [
        "Know the boards you are likely to be offered",
        "Standard MDF is smooth and machines cleanly, which makes it a good base for painted or lacquered doors, but it swells if water gets into a raw edge. Moisture-resistant MDF, often sold as MR or HMR board, copes better with humidity but is not waterproof. Plywood holds screws well and stays stable, though quality varies widely by grade. Melamine-faced particleboard is an economical carcass material, with weaker screw holding at the edges.",
      ],
      [
        "Find the places where humidity really matters",
        "Most Dubai bedrooms are air-conditioned, so the risk is usually local rather than everywhere. Watch for a wardrobe that backs onto a bathroom wall or an outside wall, a unit near an AC with condensate lines, and villas closed up over the summer with the cooling switched off. Specify moisture-resistant board and sealed edges in those spots, and ask whether the back panel will have a small ventilation gap from the wall.",
      ],
      [
        "Edges and hardware decide how long it lasts",
        "Edge banding is what seals the board, so ask for every exposed edge to be banded, including the hidden ones near the floor. Ask for the hinge and drawer runner brands, the load rating of the runners and how the doors are adjusted after installation. Very tall doors can bow over time, so ask how the joiner will keep them straight or whether they should be split.",
      ],
      [
        "Put it all in writing",
        "Ask the joiner to list the board for each component, the edge banding, the hardware make and what the warranty covers. This makes it far easier to compare two quotes like for like and to know what to expect five years from now. If you are briefing Halo Works, send photos of the wall, the room's position in the home and what you plan to store.",
      ],
    ],
  },
  {
    slug: "office-fit-out-timeline-dubai-lease-to-move-in",
    publishedAt: "2026-12-15",
    title: "Office fit-out in Dubai: working back from move-in day",
    category: "Commercial fit-out",
    image: "project-references/office-navy-reception",
    imageAlt: "Navy reception counter and timber slat walls in an office waiting area",
    excerpt: "Plan a Dubai office fit-out from lease signing to the first working day: the rent-free period, landlord and authority approvals, long-lead furniture, IT and handover.",
    serviceSlugs: ["office-fit-out", "interior-fit-out", "project-delivery"],
    sources: [fitOutPermit],
    sections: [
      [
        "Start with the date that cannot move",
        "Every office move has one fixed date: the old lease ends, a team starts or a client visit is booked. Work back from it before you sign the new lease, because the rent-free fit-out period is usually negotiated at that point. A period agreed without a realistic programme often ends with rent being paid on a building site.",
      ],
      [
        "Ask for the landlord's fit-out guide on day one",
        "Most commercial buildings have a tenant fit-out manual that sets out the drawings they need, insurance, deposits, working hours and which contractors may touch the fire alarm or sprinkler systems. Then confirm the authority route, which depends on the location: Dubai Municipality, a free zone or another authority. Where the Dubai Development Authority is responsible, it runs a fit-out permit service. Design and approvals have to happen before the site work, so they belong at the front of the programme.",
      ],
      [
        "Order what takes the longest first",
        "Workstations, glass partitions, meeting pods, AV equipment and custom joinery can have long lead times. So can changes that the building's nominated contractors must carry out. Finalise the layout and specification early enough to place those orders while approvals are under review, rather than after.",
      ],
      [
        "Treat IT and the move as their own project",
        "New internet lines, the comms room, data cabling and access control all need to be ready before the ceilings close. Book the provider early and get the cabling done during first fix. Plan the move itself, usually a weekend, with a list of who sits where, labelled crates and a person testing printers, screens and logins before Monday morning.",
      ],
      [
        "Leave a buffer for inspections and snagging",
        "Landlord and authority inspections, completion documents and snagging all come at the end, when time feels shortest. Build a buffer between practical completion and the move date. If you are briefing Halo Works, send the lease dates, the landlord's fit-out manual and your headcount plan so the programme starts from the facts.",
      ],
    ],
  },
  {
    slug: "rental-apartment-refresh-between-tenancies-dubai",
    publishedAt: "2026-11-30",
    title: "What to agree before refreshing a rental apartment between tenancies",
    category: "Rental property refresh",
    image: "project-references/downtown-taupe-galley",
    imageAlt: "Taupe galley kitchen in a Downtown Dubai apartment",
    excerpt: "Plan apartment painting and small repairs between Dubai tenancies. Agree room by room what gets touched up, repaired or changed before the next handover.",
    serviceSlugs: [
      "quick-transformations",
      "painting"
    ],
    relatedLink: {
      intro: "If the refresh includes a feature wall or a different finish, compare an actual sample in the flat with",
      href: "https://decopaint.ae/free-samples",
      label: "DecoPaint’s sample review"
    },
    sections: [
      [
        "Walk the empty flat before agreeing the scope",
        "Start apartment painting and repairs between tenancies with a room-by-room walk-through. Take a wide photo and a close-up of each issue. In a bedroom, a rubbed corner may only need local attention. A visible patch of a different sheen across the wall may make painting the complete wall a better choice."
      ],
      [
        "Separate painting, minor repairs and hardware",
        "Write three short lists. For paint, name the walls, doors or trim and the proposed finish. For repairs, name the loose hinge, sticking drawer or open seal that needs attention. For hardware, record what can be tightened and what will be replaced. Ask the team to show what needs a diagnosis if a stain or fault keeps returning."
      ],
      [
        "Plan access and work backwards from the keys",
        "Confirm the first access slot, lift booking if required, and when the water and power will be available. Put repair work before finishing, and reserve time for cleanup and a joint check before handover. If the deadline is close, agree what comes first and what the team should price separately."
      ],
      [
        "Make the handover walk-through easy",
        "Use the same photos and room list at the end. Check finish consistency under the normal room lights, operate the items that were repaired and record any outstanding work with an owner and date. Keep the paint references and matching hardware details with your handover notes."
      ]
    ]
  },
  {
    slug: "villa-handover-maintenance-asset-register-dubai",
    publishedAt: "2026-11-28",
    title: "How to turn a villa handover pack into a maintenance asset register",
    category: "Home maintenance",
    image: "journal-studio",
    imageAlt: "Desk with floor plans, notebooks and reference files",
    excerpt: "Turn a Dubai villa handover pack into a room-by-room list of equipment, service dates, warranties and contacts that you can use when something needs attention.",
    serviceSlugs: ["annual-maintenance", "project-delivery"],
    sources: [{ label: "Emaar Community Management’s example of handover pack contents", href: "https://www.ecm.ae/wp-content/uploads/2024/11/Property-Maintenance.pdf" }],
    relatedLink: {
      intro: "If you want a record of defects and outstanding checks before accepting the keys, read",
      href: "https://haloinspection.ae/blog/property-snagging-before-handover-dubai",
      label: "Halo Inspection’s handover inspection guide",
    },
    sections: [
      [
        "Start with the equipment you are likely to call someone about",
        "Open your villa handover pack and look for commissioning sheets, equipment manuals, warranties and installer contacts. Give each maintainable item a row with a location and enough detail to identify it. Start with equipment such as AC units, water heaters and pumps. A short list you can use on a call is more helpful than a folder you never open.",
      ],
      [
        "Build the first row from the commissioning record",
        "Here is an illustrative entry. Asset AC-01, upstairs landing, indoor AC unit. Serial number EX-AC-001, copied from the label. Commissioned 10 November 2026. Last service not yet recorded. Next service date to confirm against the manual. Warranty expires 10 November 2027, as stated on the example certificate. Add the installer’s phone number and a link to the commissioning sheet. Use your own records to confirm dates and terms.",
      ],
      [
        "Match the paperwork to the villa",
        "Two units can share a model number and have different service histories. Ask the handover team to identify which is which, where it can be accessed and who supplied it. Mark any missing serial number, manual or warranty in the register. Give someone a date to follow up.",
      ],
      [
        "Keep the register useful after the first visit",
        "After a service, add the visit date, the contractor and its report reference. Update the next service date where the provider or equipment guidance calls for it. Keep the defect list alongside the register so items that need a developer or contractor response stay visible. Share the current list when requesting a villa maintenance proposal.",
      ],
    ],
  },
  {
    slug: "office-meeting-pod-checklist-dubai",
    publishedAt: "2026-11-27",
    title: "What to check before adding a meeting pod to a Dubai office",
    category: "Commercial fit-out",
    image: "project-references/office-glazed-meeting-booth",
    imageAlt: "Glazed office meeting booth with upholstered chairs",
    excerpt: "Check placement, delivery access, ventilation, power and acoustic expectations before ordering an office meeting pod in Dubai.",
    serviceSlugs: ["office-fit-out", "interior-fit-out"],
    sources: [{ label: "Dubai Development Authority fit-out permit guidance", href: "https://dda.gov.ae/en/planning-development/construction/permits-nocs/fit-out-permit" }],
    sections: [
      [
        "Start with the conversation the pod will host",
        "Before buying a meeting pod, agree who will use it, how many people need to fit and how private the conversation should be. A place for short video calls has different needs from a room for two people reviewing a confidential contract. Ask the supplier what its acoustic test measured and how the installed pod will ventilate.",
      ],
      [
        "Mark the occupied footprint on the office plan",
        "Show the door swing, the access needed for assembly and the space needed for servicing. Walk the nearby route when the pod door is open. Give facilities the pod dimensions and proposed position so it can review circulation and any effects on building services, including the existing fire and life safety layout.",
      ],
      [
        "Check what the proposal needs from the building",
        "Ask what power and data connections the model requires and how the components will reach the office. Have the landlord or building manager and appointed fit-out team confirm the review or approval route before ordering. Record which changes the fit-out team will price and which tasks the supplier covers.",
      ],
      [
        "Agree on a handover check",
        "At the briefing, send the pod specification, the proposed location and photos of the approach to the room. Ask the team to include assembly access, commissioning and the person responsible for confirming the pod is ready to use. Sit inside during the handover and try a call with the door closed and the ventilation running.",
      ],
    ],
  },
  {
    slug: "occupied-commercial-fit-out-tenant-access-dubai",
    publishedAt: "2026-11-26",
    title: "Planning fit-out work around a tenant who needs to stay operational",
    category: "Commercial fit-out",
    image: "workplace-natural",
    imageAlt: "Office reception with a timber desk beside a glazed meeting room",
    excerpt: "Plan an occupied commercial fit-out in Dubai with agreed tenant access, shutdown windows and a clear process for reopening each area.",
    serviceSlugs: ["interior-fit-out", "office-fit-out", "project-delivery"],
    sources: [{
      label: "Dubai Development Authority fit-out permit",
      href: "https://dda.gov.ae/en/planning-development/construction/permits-nocs/fit-out-permit",
    }],
    sections: [
      [
        "Walk the site with the tenant before you set the dates",
        "Plan an occupied fit-out by dividing the work into areas the tenant can give up in turn. Agree which access routes must stay open, when noisy work or service interruptions can happen, and who signs off each area before reopening. In a showroom that opens at nine, walk the customer route and the delivery route to the service lift with the tenant and building manager. Where they cross, agree a delivery window and name the person who will meet the crew.",
      ],
      [
        "Agree which interruptions the tenant can absorb",
        "For the showroom, the first phase could keep the desk in use while materials come in through a booked service lift slot. Plan the reception work for an agreed closing window only after the building manager signs off the access plan. Release the reception back to the tenant before moving to the corridor. Put deliveries, noisy work and any service interruption on the same schedule, with a start time, an expected return time and the person who confirms that the service is back.",
      ],
      [
        "Get permissions and a workable access plan together",
        "Have the appointed team check the building’s work rules, permit route and access requirements before the first phase is booked. Where DDA is the relevant authority, it has a fit-out permit service for applicable commercial spaces. Ask building management how it will review site separation and circulation during each phase. If the team cannot maintain the agreed routes, revisit the sequence or arrange a temporary closure for that part of the work.",
      ],
      [
        "Give each party a reason to pause the work",
        "Agree one point of contact each for the tenant, building management and contractor. Decide who can call a pause if a delivery blocks the agreed route, an outage runs over or the work area affects customers. Record who has to agree to the revised plan, then tell the people due on site before they set off.",
      ],
      [
        "Agree who releases a space back to the tenant",
        "Put time in the programme for a joint walk-through ahead of reopening. Ask the responsible trades and facilities team to confirm the agreed checks for services, access and cleaning, and record any outstanding items. Bring the tenancy layout, operating hours and likely interruption windows to the fit-out briefing so they can be planned into the quote.",
      ],
    ],
  },
  {
    slug: "move-in-refresh-service-lift-bookings-dubai",
    publishedAt: "2026-11-25",
    title: "Planning a 2027 move-in refresh with only two lift bookings",
    category: "Renovation",
    image: "detail-natural",
    imageAlt: "Freshly finished pale wall with a blue vase on a stone ledge",
    excerpt: "Use two service lift bookings to plan a Dubai apartment refresh, from the contractor’s first load to moving in after the work is ready.",
    serviceSlugs: ["quick-transformations","apartment-renovation","painting"],
    sources: [
      {"label":"Emaar South move-in permit guidance","href":"https://www.ecm.ae/en/communities/emaar-south/lifestyle/faqs/moving-in-emaar-south/"},
    ],
    sections: [
      [
        "Confirm what each booking allows",
        "Ask building management whether building access, a move-in permit and a service lift reservation are separate for your apartment. Emaar South, for example, has its own move-in permit process. Confirm which slot can be used by contractors, how they can remove waste and whether the move-in slot can be shared by more than one company. Ask for the permitted loading route, time window, lift size and protection requirements in writing.",
      ],
      [
        "Use the first slot to get the work started",
        "List what needs the lift and give the contractor the packed sizes and quantities before the booking. A small wall refresh might only need protection, paint and tools. Changes that need bulky flooring, joinery or large waste loads may need another access plan. For each load, give the supplier a person to call from the loading bay and enough time to move through security. Agree where materials can go without blocking access or covering surfaces the contractor needs to inspect.",
      ],
      [
        "Give the flat a handover of its own",
        "Between bookings, schedule a walkthrough and a clean before the movers arrive. Ask the contractor when the specified finishes are ready for normal use and when furniture can go against new paint or onto renewed flooring. Check the areas the sofa, bed or wardrobe will cover while they are still visible. If something is unfinished, identify one safe drop zone for boxes and make sure the delivery crew knows how to reach it.",
      ],
      [
        "Use the second slot for the move",
        "Send the mover a short unload order. Bring in the large items that need the clear route first, then bring boxes that can go straight into their rooms. Keep traffic away from any work that is still drying. If a replacement door frame or built-in unit needs its own crew, agree a different delivery plan before counting it in the same window. Give the people at the loading bay and inside the flat the same list.",
      ],
      [
        "Decide in advance what can wait",
        "A late material or shorter slot should trigger a decision. List the work that must be ready before sleeping in the apartment and the items you can finish after moving. That could mean completing the bedroom walls and leaving a replacement cabinet front until its hardware arrives. If you are briefing Halo Works, send the building’s written rules, both booking windows and the rooms that need to be usable on move-in day.",
      ],
    ],
  },
  {
    slug: "where-to-start-home-renovation",
    title: "Renovating more than one room? Start here",
    category: "Renovation",
    image: "living-natural",
    imageAlt: "Living room with fitted timber shelves and glazed doors facing a garden",
    excerpt: "Decide what to keep, what to do first and which rooms can stay usable while the work goes on.",
    serviceSlugs: ["home-renovation", "villa-renovation", "apartment-renovation"],
    sections: [
      [
        "Take a lap around the house",
        "Go from the front door to the room you use most and notice what you do along the way. Where do bags land? Which switch do you reach for in the dark? Then do the same at the time of day the house is busiest. Those observations make a useful starting brief because you can tell a designer exactly what you would like to do differently.",
      ],
      [
        "Decide what earns its place",
        "Walk through with three lists of things to keep, repair and replace. A floor you still like can stay if its condition and the new layout allow it. Put the kitchen units you are unsure about on the inspection list. Ask the surveyor to check condition and service routes before you spend money on drawings that assume everything comes out.",
      ],
      [
        "Plan around one ordinary weekday",
        "If you want to stay at home, work through breakfast, showers, calls and bedtime with the contractor. Agree which routes stay open, when water or power may be interrupted and which room stays usable. A sequence that looks fine on paper can fall apart if the only working bathroom is across the work zone.",
      ],
      [
        "Ask for a price you can trim",
        "Ask for the base scope and optional upgrades to be priced separately. You might keep the bedroom floor and spend the difference on kitchen storage you use every day. Before splitting the work into phases, check whether wiring, flooring levels or deliveries for the later rooms would disturb the rooms you finish first.",
      ],
    ],
  },
  {
    slug: "villa-renovation-budget-and-phasing",
    title: "How to set a villa renovation budget room by room",
    relatedLink: {
      intro: "For a full villa renovation, compare this with",
      href: "https://halo.ae/services/villa-renovation-dubai",
      label: "Halo Interiors’ villa renovation guide and price ranges",
    },
    category: "Renovation",
    image: "hero-natural",
    imageAlt: "Villa exterior with timber screens, glazed doors and a swimming pool",
    excerpt: "A practical way to separate essentials from upgrades and find the decisions that can push a villa quote up.",
    serviceSlugs: ["villa-renovation", "home-renovation", "villa-extensions-doors"],
    sources: [communityRules],
    sections: [
      [
        "Write down what each room needs",
        `Halo Works plans projects in the ${haloWorksBudgetBand} range, and the actual price varies with the property and scope. To see what fits your budget, write down what has to work better in each room, what stays and which finish you would happily change if the numbers come back high. Give repairs, everyday improvements and optional upgrades their own lines so you can discuss trade-offs against a measured scope.`,
      ],
      [
        "Give shared work its own line",
        "A lighting circuit, a floor that runs through several rooms and an AC route can each cross the boundaries on your list. Ask the team to show the shared work separately. If a price includes floor replacement in the living room but stops at the corridor, you can then see where the transition and making good sit in the quote.",
      ],
      [
        "Find the items that need a decision early",
        "A bigger garden opening, altered exterior or fixed shade can bring specialist drawings and community review into the plan. Get the rules for your community and have the proposed changes assessed before you price them as definite work. Emaar’s home modification FAQs illustrate why the exact scope matters when checking what approvals and access arrangements apply.",
      ],
      [
        "Read the allowances before you sign",
        "Look for allowances on tile, sanitaryware, hardware and appliances. Ask what happens if you choose something above the allowance or if strip-out exposes a repair. Agree who can approve an extra and how it is recorded. Keep money for things the site survey cannot confirm, and choose the upgrades you would drop first if that money is needed.",
      ],
    ],
  },
  {
    slug: "apartment-renovation-building-checklist-dubai",
    title: "Renovating a Dubai apartment? Call building management first",
    category: "Renovation",
    image: "living",
    imageAlt: "Apartment living room with a fitted shelving wall",
    excerpt: "Ask about approvals, lift bookings and shared services before you fix the start date or order anything bulky.",
    serviceSlugs: ["apartment-renovation", "home-renovation", "flooring-finishes"],
    sources: [communityRules],
    sections: [
      [
        "Send a real scope with your first email",
        "Tell management the unit number and list what you plan to remove, move and keep. “Replace kitchen fronts, keep the sink” gives them a better basis to respond than “renovate kitchen.” Ask which forms, drawings and contractor documents apply, who approves them and how your contractor books access once permission is in place.",
      ],
      [
        "Check the route from the truck to the flat",
        "Get the service-lift dimensions and ask about booking windows, parking, protection for common areas and waste removal. Measure the tight turns as well as the lift door. A stone worktop may need to be delivered in sections even though it fits perfectly on the plan. Agree who pays for protection or deposits if the building requires them.",
      ],
      [
        "Put shared services on the survey list",
        "Before moving a bathroom or putting new lights and cabinetry into a ceiling, ask the specialists to identify what connects to shared building systems. Keep required inspection points accessible. If part of the design depends on changing a service, ask what the plan would look like with that service left in place.",
      ],
      [
        "Keep access and work dates separate",
        "The date the team can start removing finishes depends on more than its availability. Put approvals, access bookings, noisy-work hours and long-lead deliveries on the same calendar. If you are moving in, agree which parts have to be usable and which can be finished later. Check these points before handing in notice on another flat.",
      ],
    ],
  },
  {
    slug: "kitchen-renovation-keep-or-replace-cabinets",
    title: "New kitchen or new cabinet fronts? How to decide",
    category: "Renovation",
    image: "kitchen-natural",
    imageAlt: "Fitted kitchen with an island and timber cabinets",
    excerpt: "Check the cabinet boxes, layout and appliances before paying for a full kitchen replacement.",
    serviceSlugs: ["kitchen-renovation", "bespoke-joinery", "home-renovation", "bathroom-renovation"],
    sections: [
      [
        "Open the doors before you open a catalogue",
        "Empty the unit under the sink and look for swollen edges, staining or doors that will no longer line up. Pull out the heaviest drawer and see how it runs. If the boxes are sound and you like where everything sits, ask for a refresh option. Have the joiner check whether the new fronts and hinges suit the existing units.",
      ],
      [
        "Price the layout before falling for the island",
        "Put the fridge, sink, hob and bins on a sketch, then draw the doors open. Could someone get past while the dishwasher is being unloaded? If an island needs power, plumbing or extraction, have the route checked and priced separately. An island for serving and storage may solve your problem while keeping services where they are.",
      ],
      [
        "Bring model numbers to the design meeting",
        "A fridge that fits the width on paper can still need room for its door to open fully. Confirm the appliance specifications, ventilation and service access with the designer before ordering the cabinets. Ask who supplies the sink and taps, who makes the cut-outs and when the fitted cabinets will be ready for the worktop measurement.",
      ],
      [
        "Compare the things missing from the quote",
        "Check whether removal, disposal, wall repairs, splashback, lighting, connections and appliance fitting are included. Ask for hardware and cabinet interiors to be named. If you are choosing between a refresh and a full replacement, ask for both prices to describe the kitchen you get at the end, down to the last connection.",
      ],
    ],
  },
  {
    slug: "bathroom-renovation-waterproofing-checklist",
    title: "What to check before your bathroom gets tiled",
    category: "Renovation",
    image: "scope-bathroom-natural",
    imageAlt: "Stone bathroom vanity with a metal tap and green wall tiles",
    excerpt: "Agree how drainage, waterproofing and concealed fittings will be checked while you can still see them.",
    serviceSlugs: ["bathroom-renovation", "apartment-renovation", "flooring-finishes", "home-renovation"],
    sections: [
      [
        "Start with the puddle you already know about",
        "Show the team where water collects, where the grout discolours or where a smell appears after a shower. Those clues help them decide what to inspect. If you want a walk-in shower or a relocated drain, ask the specialist to confirm the available floor depth and the connection route before choosing a tray or ordering tile.",
      ],
      [
        "Agree the inspection while the floor is open",
        "Ask what waterproofing system the installer intends to use, who is responsible for the corners and pipe penetrations, and what checks the system and building require. Make those checks a written step before tiles go down. Ask for photos of the concealed work and the result of any agreed tests to keep with the handover records.",
      ],
      [
        "Check the small parts you will have to reach later",
        "Ask how you would reach a concealed cistern, shut-off valve or fan after the walls are finished. Then take the chosen tile sizes and vanity dimensions back to the plan. A small change to a mirror, niche or screen position now can avoid awkward cuts or a handle that clashes with the shower door later.",
      ],
      [
        "Try the bathroom before calling it finished",
        "Run the shower and basin, watch how water leaves the floor and open the vanity drawers with the bathroom door in its usual position. Check the fan, sealant and fittings with the installer present. If this is the household’s only bathroom, arrange an alternative before strip-out and ask when the room can actually be used again.",
      ],
    ],
  },
  {
    slug: "quick-home-refresh-before-move-in",
    title: "What can you realistically refresh before move-in?",
    category: "Renovation",
    image: "scope-protection-natural",
    imageAlt: "Worker taping protective paper over a timber floor at a doorway",
    excerpt: "A short move-in window works best when you prioritise available finishes, targeted repairs and a proper clean.",
    serviceSlugs: ["quick-transformations", "painting", "apartment-renovation", "flooring-finishes"],
    sections: [
      [
        "Start with the keys and the furniture date",
        "Write down the first day you can get contractors in and the day your furniture arrives. Take out any days the building restricts work and leave time for cleaning and touch-ups. If you only have a narrow window, make one room genuinely ready instead of leaving a little work unfinished in every room.",
      ],
      [
        "Walk the flat with two lists",
        "The first list covers the work that makes the place feel ready, such as patching damaged walls, repainting marked rooms or replacing worn handles. The second is anything that depends on investigating a leak, changing a layout or waiting for made-to-measure parts. Price and schedule that work separately so the simple jobs can go ahead.",
      ],
      [
        "Pick finishes you can check in person",
        "Ask the supplier to confirm that the quantity and batch you need are available before you build a programme around a sample. Try the paint against the flooring in the actual room. Agree how the contractor will protect the rooms you are keeping and who puts back switches, curtains or fittings taken down for the work. If you are renting, check [what a tenant can change](/blog/what-can-a-tenant-change-in-a-rented-dubai-home/) before you book anything.",
      ],
      [
        "Have a plan if something is still drying",
        "Ask when each finish can take foot traffic, furniture or cleaning under its installation instructions. Decide where the movers can put boxes if a room is still off limits. Keep a short list of repairs to walk through with the contractor before you bring in the sofa and cover the areas you need to inspect.",
      ],
    ],
  },
  {
    slug: "shell-and-core-vs-fitted-space-dubai",
    title: "Shell and core or already fitted? Compare the real cost",
    category: "Commercial fit-out",
    image: "workplace",
    imageAlt: "Commercial reception with a curved stone desk and timber detailing",
    excerpt: "Two units with similar rent can need very different work. Here is what to ask for before choosing one.",
    serviceSlugs: ["interior-fit-out", "office-fit-out", "retail-fit-out", "hospitality-interiors", "project-delivery"],
    sources: [fitOutPermit],
    sections: [
      [
        "Ask what the landlord is actually handing over",
        "One agent’s “fitted” can mean carpet, a ceiling and a few lights. Another unit may already have meeting rooms and usable services. Ask for a written handover list and any available drawings, then have the fit-out team compare them with what is on site. Mark the items you can reuse, the ones you must test and what needs removing.",
      ],
      [
        "Take your intended layout to the first inspection",
        "Show where you want enclosed rooms, specialist equipment or a busy reception. Ask the relevant specialists to check whether cooling, electrical capacity, fire systems and drainage can support the plan. A good-looking ceiling may have to come down if the proposed partitions or services cannot work with it.",
      ],
      [
        "Put the handover requirements on the calendar",
        "Find out which submissions, access arrangements, inspections and completion records apply to the address. Dubai Development Authority, for example, has a fit-out permit and completion route for properties under its remit. Ask the building team who will confirm your route and who has to lodge each submission.",
      ],
      [
        "Compare the cost of reaching opening day",
        "Ask for comparable scopes for both spaces. Include any strip-out, new services, fabrication, testing and the time you will pay rent before the space can operate. A fitted unit can be a good choice when what is already installed suits your needs. The value disappears quickly if you have to pull most of it out.",
      ],
    ],
  },
  {
    slug: "office-fit-out-while-team-is-working",
    title: "Can you fit out an office while the team is still working?",
    category: "Commercial fit-out",
    image: "scope-office-natural",
    imageAlt: "Office meeting room with glazed partitions and fitted lighting",
    excerpt: "Plan desks, IT cutovers, noisy work and temporary meeting space before agreeing to a phased office fit-out.",
    serviceSlugs: ["office-fit-out", "interior-fit-out", "project-delivery", "ac-installation"],
    sources: [fitOutPermit],
    sections: [
      [
        "Count how many desks the team needs",
        "Ask each team how many desks they actually need on the busiest day and which functions cannot move. A reception desk, a server cupboard and a quiet place for calls may matter more than a few spare workstations. Put those needs on the plan and ask where they will sit during each phase.",
      ],
      [
        "Give IT its own move plan",
        "A temporary desk still needs power and a usable network. Ask IT to list what must stay connected, when services can switch over and who will test them. Schedule a check of Wi-Fi, door access and meeting-room equipment with time to recover before people are expected back at their desks.",
      ],
      [
        "Get the building constraints in writing",
        "Ask facilities management about permitted hours, access and how work areas will be separated. Confirm the approval route for partitions, services or other changes before dates are promised. Where Dubai Development Authority is the relevant authority, its fit-out permit page is a starting point. Have the team check what applies to the work you are proposing.",
      ],
      [
        "Define what ready means for each phase",
        "Walk the phase before the team returns. Test doors, lights, cooling, data and the equipment people will actually use, and give each outstanding item an owner. If there is nowhere for the team to work safely during noisy or disruptive stages, compare a short temporary move with the cost and complexity of staying put.",
      ],
    ],
  },
  {
    slug: "cafe-restaurant-fit-out-before-signing-lease",
    title: "Opening a café in Dubai? What to check before signing",
    category: "Commercial fit-out",
    image: "hospitality-natural",
    imageAlt: "Restaurant dining space with timber finishes and warm lighting",
    excerpt: "Take the menu and equipment list to the first site visit, and find out what the unit can support.",
    serviceSlugs: ["hospitality-interiors", "interior-fit-out", "retail-fit-out", "project-delivery"],
    sources: [
      {
        label: "Dubai Municipality guidance for food establishments",
        href: "https://www.dm.gov.ae/municipality-business/food-traders-establishments/",
      },
      fitOutPermit,
    ],
    sections: [
      [
        "Take the busiest order through the room",
        "Picture a Saturday rush. Where does someone order, where does the barista work, and where do delivery riders wait? Sketch the route of a tray, a food delivery and the rubbish. If those routes cross at one narrow door, change the plan on paper while the decision is still cheap.",
      ],
      [
        "Let the menu decide what the unit needs",
        "Coffee and delivered pastries use a space differently from a menu that needs cooking, washing and more cold storage. Share the equipment schedule with a qualified specialist and ask them to check power, water, drainage, extraction and maintenance access. Ask the landlord what routes and connection points they will allow before assuming the unit can support the menu.",
      ],
      [
        "Find the review route before paying for fabrication",
        "Ask for the landlord’s fit-out pack and have your appointed team confirm which building and food-establishment reviews apply to your activity and address. Dubai Municipality publishes food-establishment guidance worth sharing with your designer. Agree who submits what and when you need a decision before committing to counters or equipment.",
      ],
      [
        "Leave a rehearsal between handover and opening",
        "Walk the space as a shift team. Fill the ice bin, run a mock order, collect a tray and clean down the counter. Make time for testing, training and any required closeout before advertising a date. These tasks are easier to schedule when they are treated as part of opening rather than a favour after the fit-out ends.",
      ],
    ],
  },
  {
    slug: "retail-fit-out-landlord-pack-checklist",
    title: "What to ask the landlord before designing your shop",
    category: "Commercial fit-out",
    image: "scope-retail",
    imageAlt: "Timber shelving and stone display plinths in a shop",
    excerpt: "A shopfront, sign or display can look right in a drawing and still miss the building’s requirements.",
    serviceSlugs: ["retail-fit-out", "interior-fit-out", "hospitality-interiors"],
    sources: [
      {
        label: "Central Park Towers retail fit-out manual",
        href: "https://www.centralparktowers.ae/wp-content/uploads/2024/01/Retail-Fitout-Manual_new.pdf",
      },
    ],
    sections: [
      [
        "Request the fit-out pack and a current plan",
        "Find out where the shopfront line is, how signs may be fixed, and which landlord finishes need to remain. Ask about loading, work hours and the steps for opening. Central Park Towers publishes an example of a landlord manual. Get your own building’s current pack, since its rules and approval sequence may differ.",
      ],
      [
        "Plan around a delivery as well as a sale",
        "Take the largest carton you expect to receive and follow its route from the loading bay to the shelf. Think about who will restock while customers are in the store. On the sales floor, draw out a queue and mark the return point, card terminal and wrapping station. Give the busy spots enough room before the fixtures are made.",
      ],
      [
        "Decide what comes from the brand and what is made locally",
        "Draw up a list of supplied fixtures, items the contractor makes and equipment that needs a connection or bracket. Include lead times, final site measurements and who checks each piece on delivery. Confirm the light and power positions with the display team before walls and counters close.",
      ],
      [
        "Ask who releases the shop to trade",
        "Agree which inspections, records and sign-offs have to happen after installation. Put them on the same schedule as merchandising, staff training and stock delivery. If the landlord comments on a shopfront detail, you want to see which order is affected and who can approve a revision without losing the rest of the programme.",
      ],
    ],
  },
  {
    slug: "how-to-compare-bespoke-joinery-quotes",
    title: "Why two bespoke joinery quotes can be so different",
    category: "Materials",
    image: "scope-joinery-natural",
    imageAlt: "Joiner checking the fit of a timber drawer",
    excerpt: "Compare what goes inside the cabinet, what the installer will do on site and what happens after fitting.",
    serviceSlugs: ["bespoke-joinery", "wardrobes-cabinets", "kitchen-renovation", "interior-design"],
    sections: [
      [
        "Ask for a drawing that opens the doors",
        "An elevation shows what a cabinet looks like from across the room. Ask for another view that shows what is inside, including fixed and adjustable shelves, drawer sizes and any cables or pipework that have to pass through. A low quote for the outside of a unit is hard to compare with a price that includes fitted interiors.",
      ],
      [
        "Get specific about the parts you touch",
        "Check the finish on the door face, the edge you will grab, the material on the inside and the hardware that carries the weight. Try a drawer with something in it. If two quotes both say “soft close,” ask for the proposed hinge or runner and whether the same specification applies to every unit.",
      ],
      [
        "Ask what happens at an uneven wall",
        "Bring the joiner to site before manufacture. Ask how the cabinet meets the skirting, floor and ceiling, and how the fitters will deal with walls that are out of line. If the unit contains lighting, a tap or an appliance, agree who provides the connection and who makes good after installation.",
      ],
      [
        "Compare the installed result",
        "Ask each supplier to price the same drawings, finishes and fittings. Check what they include for delivery and installation, then compare the exclusions. Request a sample of the actual finish, then confirm when you will sign it off. At handover, open every drawer, switch on the lighting and ask who to call if a door needs adjustment.",
      ],
    ],
  },
  {
    slug: "fitted-wardrobe-layout-drawers-and-doors",
    title: "Design a fitted wardrobe around what you actually own",
    category: "Materials",
    image: "about-craft",
    imageAlt: "Specialist checking the alignment of built-in cabinet doors",
    excerpt: "Measure the things going inside first. Then settle the door style, drawers, lighting and clearances.",
    serviceSlugs: ["wardrobes-cabinets", "bespoke-joinery", "interior-design", "apartment-renovation"],
    sections: [
      [
        "Count the things that need a home",
        "Pick five items that are awkward to put away now. Maybe it is a suitcase, a long dress, a stack of folded linen and two pairs of boots. Measure those first. Then look at how many clothes you hang and how often you use each group. This gives the joiner a more useful brief than a photograph of somebody else’s wardrobe.",
      ],
      [
        "Try the doors and drawers on the floor plan",
        "Mark the position of the bed and any bedside furniture. Draw the swing of a hinged door and the full depth of a drawer when it is open. Sliding doors can help in a tight room, but check which sections can be reached at the same time. Make sure a drawer can clear the door where the panels overlap.",
      ],
      [
        "Make room for the awkward bits",
        "Show the surveyor the skirting, switches, sockets, ceiling steps and any access hatch. If you want integrated lighting, decide where it turns on and where its power supply can be reached later. Ask for an internal elevation with dimensions you can check against your belongings before the cabinet is ordered.",
      ],
      [
        "Put the useful storage within reach",
        "Keep everyday clothes and shoes where they are easy to see. Use higher shelves for things you take down a few times a year. If your storage needs are likely to change, ask which shelves and rails can be moved later. Check one sample of the door and handle in the bedroom’s evening light before you sign off the finish.",
      ],
    ],
  },
  {
    slug: "can-you-lay-new-flooring-over-tiles",
    title: "Can you put new flooring over old tiles?",
    category: "Materials",
    image: "scope-protection",
    imageAlt: "Installer taping floor protection beside an existing doorway",
    excerpt: "Check the old floor, door clearance and the installation instructions before choosing an overlay.",
    serviceSlugs: ["flooring-finishes", "bathroom-renovation", "painting", "quick-transformations"],
    sections: [
      [
        "Find out what the old floor is telling you",
        "Point out cracked grout, loose tiles, damp patches and places that feel uneven underfoot. Ask the installer to assess the substrate and explain which problems can be prepared for an overlay and which need investigating first. Covering a damp or moving floor can hide the symptom while leaving the reason for it in place.",
      ],
      [
        "Measure the finished height at every edge",
        "Take the total thickness of the proposed system, including any underlay or preparation layers, to the doors and transitions. Check the balcony threshold, adjacent bathroom and the space under a dishwasher or fitted wardrobe. A sample held on top of a tile gives a rough idea. The installer should confirm the finished levels before you order.",
      ],
      [
        "Ask for the installation instructions",
        "Show the installer the product name and installation sheet. Ask what the manufacturer permits over tile and what it requires for flatness, moisture and expansion. If the plan involves a wet room, agree the drainage and waterproofing implications separately with the relevant specialist.",
      ],
      [
        "Compare both routes with the same finish",
        "Ask for overlay and removal prices with preparation, trims, skirting, disposal and any door adjustments shown separately. Check how long each route leaves the room out of use and when furniture can go back. You can then decide whether keeping the tiles saves meaningful time or moves the cost to another part of the work.",
      ],
    ],
  },
  {
    slug: "painting-preparation-and-colour-samples",
    title: "Repainting a room? Look at the wall before choosing the colour",
    category: "Materials",
    image: "detail",
    imageAlt: "A textured interior wall beside a pale stone plinth",
    excerpt: "Work out why the old finish is failing, then test paint where the room is brightest and darkest.",
    serviceSlugs: ["painting", "quick-transformations", "flooring-finishes"],
    sections: [
      [
        "Photograph the places that keep marking up",
        "A rubbed patch beside a dining chair needs a different conversation from a stain that comes back after every shower. Show the painter where the finish is peeling, where cracks return and when stains appeared. If a leak or movement is suspected, arrange the appropriate inspection before paying to repaint the area.",
      ],
      [
        "Put two samples on the actual wall",
        "Paint a test patch near the window and another on the wall you see when you walk in. Look at both in daylight and with the lights you normally use at night. Keep a piece of the flooring or curtain nearby. A white that looks clean on a small card can look cold next to warm timber across an entire room.",
      ],
      [
        "Ask what the preparation price covers",
        "Get repairs, sanding, sealing or priming and the proposed coating system described in the quote. Check whether ceilings, doors, skirting and touch-ups are included. In an occupied home, agree who moves furniture and which rooms will be clear for how long, including time for ventilation and drying under the product instructions.",
      ],
      [
        "Keep a record for the next touch-up",
        "Before the furniture goes back, check the finish in the light the room normally gets. Look around sockets, corners and the line where the walls meet the ceiling. Keep the paint name, colour code, sheen and room list. A labelled leftover tin is much easier to identify later than a row of nearly identical whites.",
      ],
    ],
  },
  {
    slug: "interior-design-drawings-before-construction",
    title: "Which interior design drawings do you need before work starts?",
    category: "Planning",
    image: "scope-planning",
    imageAlt: "Interior material samples laid out over drawings",
    excerpt: "Use the layout, finish schedule and service drawings to settle the details that a render leaves open.",
    serviceSlugs: ["interior-design", "bespoke-joinery", "project-delivery", "interior-fit-out", "wardrobes-cabinets"],
    sections: [
      [
        "Start with what you need to decide",
        "A rendered room helps you see how the finishes work together. For pricing, the team also needs to know which walls and fittings stay, how large the furniture is and where doors open. Ask for a measured plan you can walk through with the designer and note the spots that need checking on site.",
      ],
      [
        "Take the room through an evening",
        "Imagine coming home, cooking, turning on a reading light and plugging in a charger. Mark each switch and socket you reach for. Ask the designer and relevant specialists to coordinate these points with joinery, ceiling details and cooling. It is much easier to move a socket on a drawing than to relocate it behind a fitted cabinet.",
      ],
      [
        "Ask who draws the pieces that get made",
        "Clarify who produces the measured joinery and installation drawings, who checks them against the design and who signs off samples. For each quoted finish, record the chosen material and the alternative if it becomes unavailable. Keep the revision dates visible so a supplier can tell which drawing is current.",
      ],
      [
        "Check what the design appointment includes",
        "Ask which rooms, drawing stages, revision rounds, site visits and specialist coordination are in the proposal. Confirm who handles any approval drawings or technical design that sits outside it. You should know what information goes to contractors for a quote and what still needs to be decided before anyone starts on site.",
      ],
    ],
  },
  {
    slug: "renovation-change-orders-and-snagging",
    title: "How to handle renovation extras and snagging without losing track",
    category: "Planning",
    image: "process-hero",
    imageAlt: "Drawings and tools set out on a fit-out workbench",
    excerpt: "Use a simple record to keep site discoveries, cost changes and handover items from getting buried in messages.",
    serviceSlugs: ["project-delivery", "office-fit-out", "villa-renovation", "interior-design"],
    sections: [
      [
        "Agree what counts as a change before site starts",
        "A change can be your decision to add a cupboard or a repair discovered once a wall is opened. Keep the original quotation and drawings together so the team can show what is different. Give one person the job of approving changes, and tell the team what to do if that person cannot be reached.",
      ],
      [
        "Ask for three things before saying yes",
        "What changes on site, what does it cost, and does it move another date? Get the answer and your approval in the same place. If a sink change also delays the worktop template, put the revised date in the programme. That saves the plumber and cabinet fitter from working to two different versions of the job.",
      ],
      [
        "Walk the rooms with the list open",
        "Describe each item by room, location and what needs to happen. “Adjust left vanity drawer so it clears the door” is more useful than “fix bathroom.” Add a photo where it helps, agree who owns the item and set a date to recheck it. Keep safety and operating issues visible ahead of cosmetic touch-ups.",
      ],
      [
        "Collect what you will need once the team leaves",
        "Ask for the relevant care instructions, warranties, test records and drawings showing installed work. Find out how to reach the people who look after different packages. Keep the final change log with those records so you can see what was supplied if you need a replacement hinge, a matching tile or a service visit later.",
      ],
    ],
  },
  {
    slug: "villa-garden-doors-widening-an-opening",
    title: "Widening a villa opening for garden doors? Check these first",
    category: "Outdoor living",
    image: "scope-villa-doors",
    imageAlt: "Folding villa doors opening onto a paved terrace",
    excerpt: "Review structure, clear opening and the indoor–outdoor threshold before ordering sliding or folding doors.",
    serviceSlugs: ["villa-extensions-doors", "villa-renovation", "landscaping", "swimming-pools"],
    sources: [communityRules],
    sections: [
      [
        "Start with the opening you already have",
        "Photograph the wall and frame from both sides, including the head of the opening, floor level and any nearby grilles or switches. Share available drawings with an appointed specialist. Ask them to confirm whether the work affects the structure or services. Get that assessment before agreeing to remove masonry or ordering a frame to a proposed size.",
      ],
      [
        "Draw the doors open and closed",
        "Ask where folding panels stack and how much clear opening a sliding system leaves. Think about the dining table, curtains and the route someone takes to the garden with a tray. Check which way the door opens and whether handles or raised tracks affect that route. Compare systems against the usable opening you need.",
      ],
      [
        "Resolve the threshold with the terrace plan",
        "A flush-looking threshold needs a coordinated detail for rainwater, drainage and the two finished floor levels. Ask the door supplier and landscape team to review the junction together and confirm who handles sealing and making good. If you are changing the paving later, show the final proposed level now.",
      ],
      [
        "Find out what can be approved before ordering",
        "Exterior changes may be reviewed by the community and other relevant parties, depending on the property and scope. Ask for the current modification requirements and confirm who will prepare any necessary drawings. Allow time for the final site measurement and for the finish or frame detail to be accepted before releasing the order.",
      ],
    ],
  },
  {
    slug: "villa-pool-planning-before-paving",
    title: "Planning a villa pool? Think beyond the waterline",
    category: "Outdoor living",
    image: "scope-swimming-pool",
    imageAlt: "Villa pool with steps and a paved seating area",
    excerpt: "Work out how people, water and service teams move around the pool before committing to the surrounding paving.",
    serviceSlugs: ["swimming-pools", "landscaping", "villa-extensions-doors", "annual-maintenance"],
    sources: [communityRules],
    sections: [
      [
        "Walk the garden with the proposed pool marked out",
        "Mark the edge and steps on the ground, then walk from the house to the seating area. Could someone carry food outside while another person gets out of the pool? Leave room for the furniture you expect to use and discuss safety measures with the pool specialist. Let those routes shape the pool position before you settle on a shape.",
      ],
      [
        "Give the equipment a place you can reach",
        "Ask the pool specialist to show where equipment, services and maintenance access would sit. Check the route for bringing equipment in and replacing it later. A screen can make the area tidier, but it still needs to work for servicing, ventilation and any requirements the specialist identifies. Keep the access out of the main seating route where possible.",
      ],
      [
        "Get the edge and drainage agreed together",
        "Have the pool and landscape teams mark finished levels, coping, paving and drainage on the same drawing. Ask who builds each part and which sample is suitable for the wet area under its product specification. Review the proposed surface in the sun as well. You will notice the feel of the paving every time you walk out barefoot.",
      ],
      [
        "Separate installation from getting the pool ready",
        "Ask which permissions, access arrangements and inspections apply before any digging is scheduled. Then check what the quote includes at handover, such as commissioning, a demonstration of the controls, care instructions and ongoing service. Ask who to call if the pump or lighting needs attention after handover.",
      ],
    ],
  },
  {
    slug: "dubai-home-maintenance-contract-what-to-check",
    title: "What should a home maintenance contract actually cover?",
    category: "Maintenance",
    image: "process-inspection",
    imageAlt: "A specialist inspecting fitted hardware",
    excerpt: "Compare scheduled visits, call-outs, labour and parts on one list before choosing an annual plan.",
    serviceSlugs: ["annual-maintenance", "ac-installation", "painting"],
    sources: [maintenanceGuide],
    sections: [
      [
        "Make a list of the equipment you look after",
        "Walk the property and note the systems, their model numbers if available and anything that keeps going wrong. Check with the building team which systems they manage and which sit with you. In a rental, read the maintenance terms and agree who can authorise work before buying a plan that might duplicate existing cover.",
      ],
      [
        "Make the visits comparable",
        "Give each provider the same list and ask what will be checked on each scheduled visit, how often they come and what they leave in writing. Emaar Community Management’s maintenance guide shows the range of checks that can sit behind a broad label like AC maintenance. Ask the provider to describe the actual work on your equipment.",
      ],
      [
        "Ask about the call you might make after hours",
        "Ask what happens if the bedroom stops cooling on a Friday night. Who answers, when can someone attend, and are the visit, diagnosis and labour all covered? Check how parts, specialist equipment and issues found on the first inspection are priced. Get any response targets and exclusions recorded with the quote.",
      ],
      [
        "Look at the record after the first visit",
        "Ask for the date, equipment checked, work done and items that need a decision. If a fault returns, you want the next technician to know what was tried last time. Keep the service reports and warranties together so you can compare a repair recommendation with the equipment’s history instead of starting the conversation from scratch.",
      ],
    ],
  },
  {
    slug: "ac-replacement-during-renovation",
    title: "Replacing AC during a renovation? Decide before the ceiling closes",
    category: "Maintenance",
    image: "scope-ac-installation",
    imageAlt: "Open ceiling showing cooling ducts and a recessed supply grille",
    excerpt: "Ask an HVAC specialist what can stay and coordinate ducts, grilles, drainage and future access with the fit-out.",
    serviceSlugs: ["ac-installation", "annual-maintenance", "office-fit-out", "interior-fit-out"],
    sources: [maintenanceGuide],
    sections: [
      [
        "Describe what is wrong in each room",
        "Note when the room feels warm, when the unit is noisy and where you see any dripping. Give the specialist the system type, past service records and the proposed new layout. Ask them to diagnose the cause and explain which existing equipment, if any, can stay. A replacement quote should describe what problem the new work is meant to solve.",
      ],
      [
        "Put cooling on the ceiling drawing",
        "Mark the grilles alongside lights, bulkheads, tall cabinets and curtain tracks. Ask where the ducts, power and condensate route will run, and which parts the building team needs to review. If a grille or access panel would land above a wardrobe, solve it with the design and HVAC teams before the cabinet drawings are signed off.",
      ],
      [
        "Ask how the technician will get to it next year",
        "Stand under the proposed access point and imagine opening it with the room furnished. Ask which filters, drains and equipment need regular attention and what clearance the specialist requires. In an apartment, confirm where your system meets building-managed equipment before choosing work that depends on altering the shared side.",
      ],
      [
        "Agree what will be checked at handover",
        "Ask the specialist to describe the installation checks and commissioning records included in the scope. Walk the rooms together and try the controls. Ask for model numbers, warranties and the recommended service routine. Keep the location of shut-offs and service access panels with the rest of your handover information.",
      ],
    ],
  },
  {
    slug: "dubai-garden-shade-drainage-and-lighting",
    title: "Planning a Dubai garden you will actually use",
    category: "Outdoor living",
    image: "landscaping-shade",
    imageAlt: "Slatted pergola above an outdoor dining area and planted borders",
    excerpt: "Plan shade around the hours you sit outside and settle irrigation, drainage and lighting before paving.",
    serviceSlugs: ["landscaping", "swimming-pools", "villa-extensions-doors", "villa-renovation"],
    sources: [communityRules],
    sections: [
      [
        "Visit the garden when you would normally use it",
        "Take a photo in the morning and one in the late afternoon. Mark where the sun reaches the seating and where the wind comes through. If you mostly eat outdoors in the evening, put the table where getting to it from the kitchen feels easy. Use the photos to decide where shade and privacy would make the biggest difference.",
      ],
      [
        "Watch where water goes",
        "Show the landscape team any spots where irrigation leaves puddles or stains. Ask them to review levels around doors, paths and planted areas before choosing paving. Agree where irrigation and lighting will run and where they can be reached for maintenance. Installing a new line after the paving is finished may mean lifting work you have just paid for.",
      ],
      [
        "Choose planting around the care you can give it",
        "Ask a planting specialist what suits the light, soil, water supply and space available at maturity. Use that information to decide where you want shade, screening or something low along a path. If keeping the garden simple matters to you, ask what the proposed planting needs in the hottest months as well as when it first goes in.",
      ],
      [
        "Get the built elements checked early",
        "Tell the community team about any fixed pergola, raised deck or change near a boundary. Ask which documents are needed for the scope before booking installation. Agree how the lights and irrigation will be demonstrated at handover, and keep a note of where the lines are before adding pots, furniture or more planting later.",
      ],
    ],
  },
];
