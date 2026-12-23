export type BlogBlock =
  | { kind: 'p'; text: string }
  | { kind: 'h3'; text: string }
  | { kind: 'ul'; items: string[] }
  | { kind: 'ol'; items: { lead: string; text: string }[] };

export type BlogSection = { id: string; heading: string; blocks: BlogBlock[] };

export type BlogPost = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  excerpt: string;
  eyebrow: string;
  image: { src: string; alt: string };
  relatedServices: string[];
  /** Text fragments wrapped in **double asterisks** render as <strong>. */
  body: BlogSection[];
};

export const blogIndexSeo = {
  title: 'Renovation Planning Blog | Zehner Construction Solutions Kelowna',
  description: 'Practical planning guidance for Kelowna and Okanagan homeowners: renovation goals, budgets, layouts, materials and working with a contractor.',
};

const homeRenovationsGuide: BlogPost = {
  slug: 'home-renovations-kelowna-planning-guide',
  title: 'Home Renovations Kelowna: A Practical Planning Guide',
  seoTitle: 'Home Renovations Kelowna: A Practical Planning Guide | Zehner Construction',
  description: 'Plan your Kelowna home renovation with confidence: set priorities, build a realistic budget, account for Okanagan climate, plan layout first and choose durable materials.',
  excerpt: 'Clear goals, a realistic budget, layout decisions before finishes, and materials chosen for real life. A step-by-step way to plan a renovation that suits your Kelowna home.',
  eyebrow: 'Planning guide',
  image: { src: 'service-renovation', alt: 'Interior home renovation in progress in Kelowna' },
  relatedServices: ['home-renovations', 'kitchen-renovations', 'bathroom-renovations'],
  body: [
    {
      id: 'practical-guide',
      heading: 'A practical guide to home renovations in Kelowna',
      blocks: [
        { kind: 'p', text: 'Whether you are updating a dated kitchen, creating more space for a growing family, or improving how your home functions day to day, **home renovations that Kelowna homeowners plan carefully** can provide lasting value and comfort. A successful renovation involves more than choosing finishes. It begins with clear goals, a realistic budget, thoughtful design decisions, and the right construction approach for your property.' },
        { kind: 'p', text: 'Kelowna homes range from older properties in established neighbourhoods to newer builds in growing communities. Each home comes with its own opportunities and constraints. Planning before work begins can help you make confident decisions, avoid unnecessary changes during construction, and create a space that suits your lifestyle.' },
      ],
    },
    {
      id: 'start-with-why',
      heading: 'Start with the reason for your renovation',
      blocks: [
        { kind: 'p', text: 'Before considering paint colours, flooring, or fixtures, identify what you want the renovation to address. The strongest projects are guided by practical priorities, not trends alone.' },
        { kind: 'p', text: 'Ask yourself a few important questions:' },
        { kind: 'ul', items: [
          'Which areas of the home are not working well today?',
          'Is the goal more space, better storage, improved flow, updated finishes, or accessibility?',
          'Are you renovating for your family’s long-term use or preparing the home for a future sale?',
          'Which features would make the biggest difference in your everyday routine?',
          'Are there structural, plumbing, electrical, or moisture issues that need attention first?',
        ] },
        { kind: 'p', text: 'For example, a kitchen renovation may involve more than new cabinets. It can be an opportunity to improve traffic flow, add pantry storage, update lighting, and create a more functional space for entertaining. Likewise, a bathroom renovation may include better ventilation, safer fixtures, and durable materials alongside a visual update.' },
        { kind: 'p', text: 'Write down your must-haves, nice-to-haves, and items that can wait. This list will be useful when setting a budget and discussing the project with a renovation professional.' },
      ],
    },
    {
      id: 'budget',
      heading: 'Build a realistic renovation budget',
      blocks: [
        { kind: 'p', text: 'A renovation budget should cover more than visible finishes. Labour, materials, permits, demolition, disposal, trade work, and potential upgrades behind the walls can all affect the final investment.' },
        { kind: 'p', text: 'A helpful approach is to divide the project into categories:' },
        { kind: 'ol', items: [
          { lead: 'Construction work', text: 'Demolition, framing, insulation, drywall, flooring, painting, and finishing work.' },
          { lead: 'Trades', text: 'Electrical, plumbing, heating, ventilation, and other specialized services where needed.' },
          { lead: 'Materials and fixtures', text: 'Cabinets, countertops, tile, lighting, appliances, faucets, doors, and hardware.' },
          { lead: 'Design and approvals', text: 'Drawings, engineering requirements, permit-related costs, or other project planning needs.' },
          { lead: 'Contingency', text: 'A reserve for unforeseen conditions or choices that change once the project is underway.' },
        ] },
        { kind: 'p', text: 'Older homes can reveal surprises after demolition, including outdated wiring, previous water damage, or structural details that need correction. A contingency helps you respond to these discoveries without putting the entire project under pressure.' },
        { kind: 'p', text: 'It is also helpful to prioritize investments that improve function and durability. A less expensive finish may make sense in some areas, while moisture-resistant materials, quality installation, and reliable fixtures can be especially important in kitchens, bathrooms, entryways, and other high-use spaces.' },
      ],
    },
    {
      id: 'climate-lifestyle',
      heading: 'Consider Kelowna’s climate and lifestyle',
      blocks: [
        { kind: 'p', text: 'When planning home renovations in Kelowna, local conditions should guide material and design choices. The Okanagan’s warm, dry summers, seasonal temperature changes, and active indoor-outdoor lifestyle can influence how a home is best updated.' },
        { kind: 'h3', text: 'Improve comfort and energy performance' },
        { kind: 'p', text: 'Windows, insulation, air sealing, ventilation, and heating or cooling considerations can all affect comfort throughout the year. If your renovation opens walls or includes an addition, it may be a good time to assess opportunities to improve the building envelope.' },
        { kind: 'p', text: 'A well-planned renovation can support more consistent indoor temperatures and make living spaces more enjoyable during hot summers and colder months. The best solution depends on the home’s age, layout, existing systems, and scope of work.' },
        { kind: 'h3', text: 'Make indoor-outdoor living easier' },
        { kind: 'p', text: 'Many Kelowna homeowners want living spaces that connect naturally with patios, decks, yards, or outdoor entertaining areas. Larger openings, improved access points, practical mudroom storage, durable flooring, and well-placed lighting can all support that goal.' },
        { kind: 'p', text: 'If you are changing an exterior wall, adding doors or windows, or extending the home, early planning is especially important. These changes may involve structural considerations and approvals, so they should be reviewed before the design is finalized.' },
      ],
    },
    {
      id: 'layout-first',
      heading: 'Plan the layout before selecting finishes',
      blocks: [
        { kind: 'p', text: 'It is easy to get excited about countertops, tile, and cabinet colours. However, layout decisions usually have a greater effect on how the home works each day.' },
        { kind: 'p', text: 'In a kitchen, consider the relationship between the sink, cooking area, refrigerator, prep surfaces, and storage. In a bathroom, think about clearances, towel storage, vanity lighting, and moisture management. For a basement, assess ceiling height, natural light, sound control, egress requirements, and how the new space will be used.' },
        { kind: 'p', text: 'A renovation professional can help identify practical details that may not be obvious at the beginning, including:' },
        { kind: 'ul', items: [
          'Load-bearing walls and structural limitations',
          'Locations of existing plumbing and electrical services',
          'Opportunities for storage',
          'Lighting layers for task, ambient, and accent needs',
          'Material transitions between rooms',
          'Access and staging during construction',
        ] },
        { kind: 'p', text: 'Making these decisions early can reduce costly revisions later. It also creates a clearer scope of work, supporting better scheduling and communication throughout the project.' },
      ],
    },
    {
      id: 'materials',
      heading: 'Choose materials for real life, not just appearance',
      blocks: [
        { kind: 'p', text: 'The best renovation materials balance style, maintenance, budget, and durability. Consider who uses the space and how materials will perform over time.' },
        { kind: 'p', text: 'For busy family kitchens, easy-to-clean surfaces and resilient flooring may matter more than a delicate finish. In bathrooms, proper waterproofing and ventilation are essential foundations for a lasting result. For entryways, choose materials that can handle dirt, moisture, and frequent use. If pets, children, or rental use are part of the picture, factor them into every major material decision.' },
        { kind: 'p', text: 'Rather than selecting every item independently, create a simple materials palette. Choose a primary flooring option, cabinet or wall colour direction, countertop material, metal finish, and lighting style that work together. This helps keep the home cohesive and can make purchasing decisions easier.' },
      ],
    },
    {
      id: 'communication',
      heading: 'Work with a renovation team that communicates clearly',
      blocks: [
        { kind: 'p', text: 'A renovation involves many moving parts, and clear communication is one of the most valuable services a contractor can provide. Before choosing a construction partner, ask how the team handles estimates, scheduling, changes, material selections, site protection, and project updates.' },
        { kind: 'p', text: 'You should understand what is included in the scope of work, what assumptions have been made, and how changes will be documented. A clear process helps everyone stay aligned as decisions are made.' },
        { kind: 'p', text: 'It is also worth discussing how your household will function while work is underway. Depending on the project, you may need a temporary kitchen setup, alternate bathroom arrangements, protected access routes, or a plan for pets and children. Preparing for these details can reduce disruption and make the construction period more manageable.' },
      ],
    },
    {
      id: 'conclusion',
      heading: 'Conclusion: plan home renovations in Kelowna with confidence',
      blocks: [
        { kind: 'p', text: 'The most successful **home renovations Kelowna homeowners undertake** start with a clear purpose and a practical plan. Define your priorities, establish a realistic budget, consider the needs of your home and the local climate, and make layout decisions before focusing on finishes. With careful preparation and experienced construction guidance, your renovation can create a more comfortable, functional, and enjoyable home for years to come.' },
        { kind: 'p', text: 'If you are considering a renovation and want to discuss your project goals, explore the services and approach offered by Zehner Construction Solutions.' },
      ],
    },
  ],
};

export const blogPosts: BlogPost[] = [
/* SEO-HUB-POST:kitchen-renovation-cost-planning-in-kelowna:START */
{
  "slug": "kitchen-renovation-cost-planning-in-kelowna",
  "title": "Kitchen Renovation Cost Planning in Kelowna",
  "seoTitle": "Kitchen Renovation Costs in Kelowna: Budget Guide",
  "description": "Learn what shapes kitchen renovation costs in Kelowna, from layout and cabinetry to permits and finishes, plus practical budgeting advice for homeowners.",
  "excerpt": "Learn what shapes kitchen renovation costs in Kelowna, from layout and cabinetry to permits and finishes, plus practical budgeting advice for homeowners.",
  "eyebrow": "SEO Guide",
  "image": {
    "src": "service-renovation",
    "alt": "Kitchen Renovation Cost Planning in Kelowna"
  },
  "relatedServices": [
    "home-renovations",
    "kitchen-renovations",
    "bathroom-renovations"
  ],
  "body": [
    {
      "id": "kitchen-renovation-cost-planning-in-kelo",
      "heading": "Kitchen Renovation Cost Planning in Kelowna",
      "blocks": [
        {
          "kind": "p",
          "text": "Understanding **kitchen renovation costs in Kelowna** means looking beyond cabinets and countertops. A kitchen is a highly connected space, with plumbing, electrical, ventilation, appliances, flooring, lighting, storage, and finishes all working together. Your final investment will depend on the condition of the existing room, the scope of the redesign, your material selections, and how much the layout changes."
        },
        {
          "kind": "p",
          "text": "For Kelowna homeowners, it is more useful to define what the kitchen needs to accomplish than to search for one universal price. Separate essential work from optional upgrades, then create a realistic plan that includes room for unexpected issues. This guide covers the main cost factors and the choices that can have the greatest impact on a kitchen renovation budget."
        }
      ]
    },
    {
      "id": "the-biggest-factors-that-affect-kitchen-",
      "heading": "The Biggest Factors That Affect Kitchen Renovation Costs in Kelowna",
      "blocks": [
        {
          "kind": "p",
          "text": "Every kitchen begins from a different place. Updating a functional kitchen with new finishes is very different from rebuilding an older space with outdated wiring, water damage, or an inefficient layout."
        },
        {
          "kind": "h3",
          "text": "1. The scope of the renovation"
        },
        {
          "kind": "p",
          "text": "The first and largest budget consideration is whether you are refreshing the kitchen or changing how it works."
        },
        {
          "kind": "p",
          "text": "A surface-level update may include:"
        },
        {
          "kind": "ul",
          "items": [
            "New cabinet doors, hardware, paint, and lighting",
            "Replacement countertops and backsplash",
            "A new sink, faucet, and appliances",
            "Flooring updates where needed"
          ]
        },
        {
          "kind": "p",
          "text": "A full renovation may also involve removing existing cabinetry, rebuilding the layout, moving walls, upgrading plumbing and electrical systems, improving ventilation, and installing entirely new cabinets and finishes. The more systems involved, the more planning, labour, and coordination the project will require."
        },
        {
          "kind": "p",
          "text": "Before choosing materials, make a list of what frustrates you about the current kitchen. Poor storage, limited prep space, awkward traffic flow, insufficient lighting, and worn finishes are all useful priorities to discuss with your renovation contractor."
        },
        {
          "kind": "h3",
          "text": "2. Layout changes and structural work"
        },
        {
          "kind": "p",
          "text": "Keeping major elements in roughly the same location is often more straightforward than moving them. Relocating a sink, dishwasher, range, or refrigerator may require changes to water lines, drains, electrical circuits, gas connections, or venting."
        },
        {
          "kind": "p",
          "text": "Opening the kitchen to an adjoining living area can improve light and flow, but it requires careful assessment. Some walls may be structural, and the work may require engineering, permits, and a safe plan for rerouting services. An island can also add function and value, although it may require dedicated electrical work and changes to flooring or ceiling lighting."
        },
        {
          "kind": "p",
          "text": "Layout changes are most worthwhile when they address a genuine usability issue. The goal is not simply to follow a trend, but to create a kitchen that suits how your household cooks, gathers, and stores everyday items."
        },
        {
          "kind": "h3",
          "text": "3. Cabinetry and storage solutions"
        },
        {
          "kind": "p",
          "text": "Cabinetry is often one of the largest components of a kitchen budget. Costs vary according to cabinet construction, material, finish, hardware, interior accessories, and the degree of customization."
        },
        {
          "kind": "p",
          "text": "Stock options can work well for a simple, standard layout. Semi-custom cabinetry provides more flexibility in sizing and finishes. Custom cabinetry can be especially helpful when working with unusual dimensions, maximizing a compact room, adding a pantry, or creating built-ins that connect the kitchen to nearby living spaces."
        },
        {
          "kind": "p",
          "text": "Useful storage features may include deep drawers for cookware, pull-out pantry shelves, recycling stations, tray dividers, corner solutions, and appliance garages. While these additions can increase the initial investment, they may make the kitchen easier to use every day. Start with the storage problems you need to solve rather than adding accessories simply because they are available."
        },
        {
          "kind": "h3",
          "text": "4. Countertops, backsplash, and finish selections"
        },
        {
          "kind": "p",
          "text": "Finishes give a kitchen its character, but they can also create a wide range in overall costs. Countertop pricing can vary considerably by material, thickness, edge profile, fabrication requirements, and the number of cutouts required for sinks and cooktops."
        },
        {
          "kind": "p",
          "text": "Backsplash options range from simple tile installations to detailed patterns, large-format slabs, and full-height stone. Flooring, cabinet hardware, faucets, light fixtures, and paint can also add up quickly. Selecting a few durable focal-point finishes and balancing them with practical, cost-conscious choices elsewhere can help keep the design cohesive."
        },
        {
          "kind": "p",
          "text": "When comparing products, consider more than appearance. Ask about maintenance, stain resistance, moisture performance, lead times, warranty coverage, and how each finish will stand up to the way your family uses the space."
        },
        {
          "kind": "h3",
          "text": "5. Electrical, plumbing, and ventilation upgrades"
        },
        {
          "kind": "p",
          "text": "Older homes can reveal important behind-the-wall needs once demolition begins. Kitchens often require additional circuits for modern appliances, improved task lighting, updated outlets, and properly placed switches. Plumbing changes may be needed for a new sink location, water filtration, a pot filler, or a refrigerator line."
        },
        {
          "kind": "p",
          "text": "Ventilation is another item that should not be overlooked. A properly planned range hood helps remove moisture, smoke, and cooking odours. Depending on the home and appliance selection, this may involve ducting work that should be considered early in the design process."
        },
        {
          "kind": "p",
          "text": "These details may not be as visually exciting as a new countertop, but they are essential to a safe, functional kitchen. Include them in the initial scope instead of treating them as last-minute extras."
        }
      ]
    },
    {
      "id": "how-to-build-a-realistic-kitchen-renovat",
      "heading": "How to Build a Realistic Kitchen Renovation Budget",
      "blocks": [
        {
          "kind": "p",
          "text": "A clear budget is a useful decision-making tool. Start by identifying a comfortable investment range, then divide it into categories before finalizing finishes."
        },
        {
          "kind": "p",
          "text": "A practical kitchen renovation budget should account for:"
        },
        {
          "kind": "ul",
          "items": [
            "Design, planning, and permits where applicable",
            "Demolition and disposal",
            "Framing, drywall, and painting",
            "Electrical, plumbing, and ventilation work",
            "Cabinets, countertops, and backsplash",
            "Flooring, lighting, fixtures, and hardware",
            "Appliances and installation requirements",
            "Labour, project coordination, and site protection",
            "A contingency for unforeseen conditions"
          ]
        },
        {
          "kind": "p",
          "text": "A contingency is particularly important during renovations. Once walls, ceilings, or old flooring are opened, a contractor may find water damage, outdated wiring, uneven surfaces, or previous work that needs correction. Setting aside part of the budget for unknowns can help reduce unnecessary stress during the project."
        }
      ]
    },
    {
      "id": "questions-to-ask-before-requesting-a-quo",
      "heading": "Questions to Ask Before Requesting a Quote",
      "blocks": [
        {
          "kind": "p",
          "text": "A detailed conversation at the outset can lead to a more useful quote and a smoother construction process. Before meeting with a contractor, gather inspiration images, rough room measurements, and a list of must-haves and nice-to-haves."
        },
        {
          "kind": "p",
          "text": "Ask questions such as:"
        },
        {
          "kind": "ol",
          "items": [
            {
              "lead": "",
              "text": "What work is included in the proposed scope?"
            },
            {
              "lead": "",
              "text": "Which allowances are included for cabinets, tile, fixtures, and other selections?"
            },
            {
              "lead": "",
              "text": "What changes could affect the budget after work begins?"
            },
            {
              "lead": "",
              "text": "Are permits or inspections likely to be required for this scope?"
            },
            {
              "lead": "",
              "text": "How will the site be protected and kept usable during construction?"
            },
            {
              "lead": "",
              "text": "What is the anticipated sequence and timeline for the work?"
            },
            {
              "lead": "",
              "text": "Who will coordinate trades and communicate progress?"
            }
          ]
        },
        {
          "kind": "p",
          "text": "Comparing quotes is easier when each proposal describes the same level of detail. A lower initial number may not include important work, finishes, or allowances that another proposal identifies clearly."
        }
      ]
    },
    {
      "id": "ways-to-prioritize-value-without-sacrifi",
      "heading": "Ways to Prioritize Value Without Sacrificing Function",
      "blocks": [
        {
          "kind": "p",
          "text": "A well-planned kitchen renovation does not need every premium feature to feel well made. Focus spending on elements that improve daily use, durability, and long-term satisfaction."
        },
        {
          "kind": "p",
          "text": "For many homeowners, high-value priorities include a functional layout, dependable cabinet hardware, adequate lighting, durable work surfaces, and storage that reduces clutter. If the budget is tight, consider keeping a workable layout, choosing a simpler backsplash pattern, or reserving specialty features for a later phase."
        },
        {
          "kind": "p",
          "text": "It is also wise to plan for the whole home. A new kitchen should transition naturally to adjoining rooms, flooring, and trim details. Coordinating these elements early can help prevent the renovated space from feeling disconnected."
        }
      ]
    },
    {
      "id": "plan-your-kelowna-kitchen-renovation-wit",
      "heading": "Plan Your Kelowna Kitchen Renovation With Confidence",
      "blocks": [
        {
          "kind": "p",
          "text": "The most accurate way to understand **kitchen renovation costs in Kelowna** is to start with a site-specific conversation about your home, goals, layout, and preferred finishes. A clear scope, realistic product selections, and an allowance for surprises provide a stronger foundation than a generic price estimate."
        },
        {
          "kind": "p",
          "text": "Whether your priority is better storage, a more open layout, durable family-friendly finishes, or a complete kitchen transformation, careful planning can turn the budget into a practical, lasting result. Work with an experienced local renovation team that can explain the options, identify potential challenges early, and build a kitchen suited to the way you live."
        }
      ]
    }
  ]
}
/* SEO-HUB-POST:kitchen-renovation-cost-planning-in-kelowna:END */,homeRenovationsGuide];

export const blogPostBySlug = (slug: string) => blogPosts.find((p) => p.slug === slug);

export function readingMinutes(post: BlogPost) {
  const words = post.body.flatMap((s) => [s.heading, ...s.blocks.flatMap((b) =>
    b.kind === 'ul' ? b.items : b.kind === 'ol' ? b.items.map((i) => `${i.lead} ${i.text}`) : [b.text])])
    .join(' ').split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}
