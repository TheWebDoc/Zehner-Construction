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

export const blogPosts: BlogPost[] = [homeRenovationsGuide];

export const blogPostBySlug = (slug: string) => blogPosts.find((p) => p.slug === slug);

export function readingMinutes(post: BlogPost) {
  const words = post.body.flatMap((s) => [s.heading, ...s.blocks.flatMap((b) =>
    b.kind === 'ul' ? b.items : b.kind === 'ol' ? b.items.map((i) => `${i.lead} ${i.text}`) : [b.text])])
    .join(' ').split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}
