import type { Service } from './data';

export type ServiceSection = { h: string; p: string[] };
export type ServicePage = {
  slug: string;
  title: string;
  description: string;
  heading: string;
  service: Service;
  name: string;
  linkText: string;
  eyebrow: string;
  intro: string[];
  image?: { src: string; alt: string };
  scope: { t: string; d: string }[];
  planning: ServiceSection[];
  local: { t: string; d: string }[];
  faqs: { q: string; a: string }[];
  related: string[];
  prep: string[];
};

export const servicePages: ServicePage[] = [
  {
    slug: 'home-renovations',
    title: 'Home Renovations in Kelowna | Zehner Construction Solutions',
    description: 'Planning a home renovation in Kelowna? Practical guidance on scope, sequencing, budgets and Okanagan timing, plus how Zehner Construction approaches the work.',
    heading: 'Home Renovations in Kelowna',
    service: 'Home Renovation',
    name: 'Home Renovations',
    linkText: 'Plan a whole-home or multi-room renovation',
    eyebrow: 'Interior renovation',
    image: { src: 'service-construction', alt: 'Residential interior renovation work by Zehner Construction' },
    intro: [
      'A good renovation starts long before the first wall comes down. It starts with an honest look at how your household actually uses the house: where the morning traffic jams happen, which rooms sit empty, and what has been bothering you for years. We help Kelowna homeowners turn that list into a scope of work that can be built properly, in a sensible order, without surprises that could have been caught on paper.',
      'Our renovation work covers single rooms, connected living spaces and larger whole-home updates. We manage the job from demolition through to the finished result, so you are not left coordinating every step yourself.',
    ],
    scope: [
      { t: 'Living and family spaces', d: 'Opening up or reconfiguring rooms, new flooring, trim, doors and lighting changes that make a space work better day to day.' },
      { t: 'Kitchens and bathrooms', d: 'Often the heart of a larger renovation. See our dedicated kitchen and bathroom pages for detail on those rooms.' },
      { t: 'Interior finishing', d: 'Drywall repair and finishing, baseboards, casings, paint-ready surfaces and the carpentry details that make a room look complete.' },
      { t: 'Basement and lower-level updates', d: 'Refreshing finished lower floors into usable rooms for family, guests or work, with attention to moisture and comfort.' },
      { t: 'Full home renovations', d: 'Multi-room projects planned in phases so work flows logically and disruption is kept to what is genuinely necessary.' },
    ],
    planning: [
      { h: 'Start with priorities, not finishes', p: ['It is tempting to begin with tile samples and paint colours. We suggest beginning with problems: rooms that are too dark, storage that does not work, layouts that force people through the kitchen. Ranking those problems makes it easier to decide where the budget does the most good, and which items can wait for a later phase.'] },
      { h: 'Sequence matters', p: ['Renovations go smoother when work happens in the right order. Anything hidden inside walls or floors gets addressed before surfaces close up; finish carpentry and fixtures come last. When a project touches several rooms, we look at which areas can stay usable so your household can keep functioning while the work moves through the house.'] },
      { h: 'Older homes and hidden conditions', p: ['Many Kelowna houses have been updated more than once over the decades. Opening a wall can reveal previous repairs, uneven framing or materials that need attention. We build a little room for discovery into planning and talk through options with you if something unexpected turns up, rather than pushing ahead without a conversation.'] },
      { h: 'Permits and inspections', p: ['Depending on what is involved, such as structural changes, plumbing or electrical alterations, some renovations may require permits from the City of Kelowna or your local authority. Requirements vary by project and change over time, so we recommend confirming with the municipality early in planning. We are happy to discuss how the scope may affect that process.'] },
    ],
    local: [
      { t: 'Seasonal timing', d: 'Interior work can happen year round, but Okanagan summers are busy with outdoor projects and guests. Planning interior renovations for fall or winter often makes scheduling easier for everyone.' },
      { t: 'Dry climate, real swings', d: 'Low summer humidity and cold winters cause wood flooring and trim to move. Letting materials acclimatize indoors before installation helps reduce gaps later.' },
      { t: 'Homes across the city', d: 'From older homes near downtown and the South Pandosy area to newer builds in the Upper Mission or Glenmore, every house brings its own construction era and quirks to plan around.' },
    ],
    faqs: [
      { q: 'Can I live in my home during a renovation?', a: 'Often, yes, especially when work is phased room by room. Projects that affect your only kitchen or bathroom need more planning. We will talk through what daily life will look like before work begins.' },
      { q: 'How do I figure out a realistic budget?', a: 'Start with a clear scope and a list of must-haves versus nice-to-haves. Once we understand the project, we can provide a straightforward quote, and you can adjust scope to fit what you are comfortable spending.' },
      { q: 'Should I renovate everything at once or in phases?', a: 'Both can work. Doing it at once can reduce repeated setup and disruption; phasing spreads cost and lets you live with changes before committing to the next step. The right choice depends on your home and priorities.' },
      { q: 'What should I prepare before asking for a quote?', a: 'Photos of the spaces, rough measurements if you have them, a list of what is not working, and any inspiration images. Even a loose idea is enough to start a useful conversation.' },
    ],
    prep: ['Walk each room and note what frustrates you, not just what looks dated.', 'Gather photos of the spaces from a few angles, including ceilings and floors.', 'Find any past renovation records or original house plans if you have them.', 'Decide which rooms must stay usable during the work, and for how long.', 'Separate must-haves from nice-to-haves so scope can flex with budget.', 'Think about timing around school, work travel and summer guests.'],
    related: ['kitchen-renovations', 'bathroom-renovations', 'custom-carpentry'],
  },
  {
    slug: 'kitchen-renovations',
    title: 'Kitchen Renovations in Kelowna | Layout, Cabinets & Finishes',
    description: 'Kitchen renovation guidance for Kelowna homeowners: layout planning, cabinetry, counters, sequencing and timing, with practical advice from Zehner Construction.',
    heading: 'Kitchen Renovations in Kelowna',
    service: 'Kitchen Renovation',
    name: 'Kitchen Renovations',
    linkText: 'Rework your kitchen layout, cabinets and finishes',
    eyebrow: 'The working heart of the house',
    intro: [
      'A kitchen is the hardest-working room in most homes, and the one where small layout decisions show up every single day. The best kitchen renovations are less about trends and more about how you cook, how many people are in the room at once, and where things land when you walk in the door with groceries.',
      'We help Kelowna homeowners plan and build kitchens that are practical first and beautiful because of it, drawing on our carpentry background for cabinetry, counters and the finish details that tie a room together.',
    ],
    scope: [
      { t: 'Layout and flow', d: 'Reworking the relationship between sink, cooktop, fridge and prep space, and planning clear walkways around islands and doors.' },
      { t: 'Cabinetry', d: 'New or reconfigured cabinets, including custom built pieces where standard boxes will not fit the space or the way you use it.' },
      { t: 'Countertops', d: 'Countertop installation and custom wood counters or butcher-block sections built in our carpentry practice.' },
      { t: 'Backsplash, flooring and trim', d: 'The surfaces and finishing carpentry that make a kitchen feel complete rather than assembled.' },
      { t: 'Kitchen refreshes', d: 'Not every kitchen needs gutting. New counters, updated doors, better lighting or an added pantry can make a big difference.' },
    ],
    planning: [
      { h: 'Map how you actually cook', p: ['Before looking at cabinet styles, spend a week noticing where you set things down, what you reach for most and where people tend to gather. That information shapes everything: where the dishwasher goes relative to the dish storage, whether an island needs seating or prep space, and how much counter you need beside the cooktop.'] },
      { h: 'Decide early what moves', p: ['Keeping the sink and major appliances roughly in place usually keeps a project simpler. Moving them is often possible but may involve plumbing, venting or electrical changes, which can add time, cost and, depending on the work, permit requirements. Knowing which elements must move helps set a realistic scope from the start.'] },
      { h: 'Order of work and lead times', p: ['Cabinets, counters and appliances can have long lead times. Selections made early help keep the schedule steady. Counters are typically measured after cabinets are installed, so there is a natural gap in the middle of most kitchen projects. Planning a temporary kitchen elsewhere in the house makes those weeks much easier.'] },
      { h: 'Storage that earns its place', p: ['Deep drawers for pots, vertical dividers for trays, a properly sized pantry and a spot for small appliances often matter more than any finish choice. This is where custom carpentry can solve awkward corners and odd dimensions that off-the-shelf products leave wasted.'] },
    ],
    local: [
      { t: 'Entertaining season', d: 'Okanagan summers bring visitors and patio dinners. If your kitchen is the hub for that, scheduling the renovation outside the busiest months can save some stress.' },
      { t: 'Indoor-outdoor connection', d: 'Many Kelowna homes have decks or patios off the kitchen. Thinking about that route when planning layout can make outdoor meals much more practical.' },
      { t: 'Dry air and wood', d: 'Solid wood counters and cabinet parts respond to the dry Okanagan climate. Proper finishing and allowing materials to acclimatize help them stay stable.' },
    ],
    faqs: [
      { q: 'How long does a kitchen renovation take?', a: 'It depends on scope and material lead times. A refresh is much shorter than a full layout change. Once we understand the project, we can give you a realistic timeline rather than a generic estimate.' },
      { q: 'Can you build custom cabinets or counters?', a: 'Yes. Custom cabinetry and countertops are part of our carpentry work, which is useful for unusual spaces, islands and pieces you want to stand out.' },
      { q: 'Do I need a permit for a kitchen renovation?', a: 'Cosmetic updates often may not, while changes to plumbing, electrical, gas or structure may. Requirements depend on the specific work, so it is worth checking with the City of Kelowna or your municipality during planning.' },
    ],
    prep: ['Measure the room and note window, door and appliance locations.', 'List the appliances you are keeping and any you plan to replace.', 'Note what you store and where it currently lives, from pots to small appliances.', 'Collect a few images of kitchens you like, and note why you like them.', 'Plan where a temporary kitchen could go: a counter, a microwave and a sink nearby.'],
    related: ['custom-carpentry', 'home-renovations', 'bathroom-renovations'],
  },
  {
    slug: 'bathroom-renovations',
    title: 'Bathroom Renovations in Kelowna | Tile, Vanities & Showers',
    description: 'Bathroom renovations in Kelowna: tile, vanities, glass showers and fixtures, with honest advice on waterproofing, ventilation, scheduling and realistic scope.',
    heading: 'Bathroom Renovations in Kelowna',
    service: 'Bathroom Renovation',
    name: 'Bathroom Renovations',
    linkText: 'Renovate a bathroom, ensuite or powder room',
    eyebrow: 'Wet areas, done carefully',
    image: { src: 'service-renovation', alt: 'Renovated bathroom with tile and vanity by Zehner Construction' },
    intro: [
      'Bathrooms pack a lot into a small footprint: water, ventilation, storage, lighting and finishes all have to work together in a room that gets used hard every day. What you see at the end, the tile and the vanity, depends entirely on what goes on behind it.',
      'We renovate bathrooms, ensuites and powder rooms for Kelowna homeowners with quality tile work, custom vanities, glass showers and fixtures, with the same care given to the layers no one sees.',
    ],
    scope: [
      { t: 'Full bathroom renovations', d: 'Taking the room back to the right point and rebuilding with a layout and finishes that fit how it is used.' },
      { t: 'Showers and tub areas', d: 'Tiled showers, tub surrounds and glass shower installations, with attention to the preparation underneath.' },
      { t: 'Tile work', d: 'Floors, walls and feature areas laid out so cuts land sensibly and lines stay straight.' },
      { t: 'Vanities and storage', d: 'Custom or installed vanities, medicine cabinets and built-in storage that use small spaces efficiently.' },
      { t: 'Fixtures and finishing', d: 'Updated fixtures, mirrors, lighting placement and the trim details that make the room feel finished.' },
    ],
    planning: [
      { h: 'Water management comes first', p: ['The most important part of any shower or tub area is what happens behind the tile. Proper waterproofing, slopes toward the drain and careful detailing around niches and benches are what keep a bathroom sound over time. This is not where we look for shortcuts, and it is worth asking about with anyone you hire.'] },
      { h: 'Ventilation is not optional', p: ['Moisture that cannot escape ends up in drywall and framing. Planning a fan that is properly sized and actually vented outside helps protect the investment you are making in new finishes, and helps mirrors and walls dry quickly after showers.'] },
      { h: 'Who uses this room?', p: ['A main family bathroom, a primary ensuite and a guest powder room each have different needs. Think about storage for each person, whether a tub is still wanted, and whether features like a curbless shower or grab-bar blocking would help as needs change over the years.'] },
      { h: 'Plan around your only bathroom', p: ['If the house has one bathroom, scheduling needs extra care. We talk through timing honestly so you can plan where everyone will shower during the work. Moving plumbing or changing walls may also involve permits depending on the scope, which is worth confirming with your municipality early.'] },
    ],
    local: [
      { t: 'Hard water', d: 'Many Okanagan households notice mineral buildup on glass and fixtures. Finish and glass choices that are easy to clean make daily upkeep more manageable.' },
      { t: 'Winter ventilation', d: 'Cold winter exterior walls can make condensation more noticeable. Good ventilation and sensible insulation details matter on outside walls.' },
      { t: 'Guest season', d: 'Lots of Kelowna homes host summer visitors. Renovating a second bathroom before or after peak season keeps the house functional when it is fullest.' },
    ],
    faqs: [
      { q: 'Can you install glass shower enclosures?', a: 'Yes, glass showers are part of our bathroom renovation work. We plan the tile and framing so the glass can be fitted properly once surfaces are complete.' },
      { q: 'Is it worth replacing a tub with a walk-in shower?', a: 'For many homeowners it is more practical day to day. If it is your only tub, consider whether young children or future buyers may want one. We can discuss both options.' },
      { q: 'Can I keep my existing layout to save money?', a: 'Keeping fixtures in the same locations usually simplifies plumbing work. You can still get a very different room through tile, vanity, lighting and storage choices.' },
      { q: 'How do I keep a new shower from leaking?', a: 'It comes down to proper waterproofing, correct drain slopes and careful detailing at corners, niches and fixtures before tile goes on. We treat that preparation as the most important part of the job.' },
    ],
    prep: ['Note who uses the room and at what times of day.', 'Photograph the existing shower, vanity, fan and any signs of moisture or damage.', 'Decide whether a tub is staying, going or being added.', 'List the storage you need: towels, toiletries, cleaning supplies, medications.', 'Look at tile and fixture styles, keeping cleaning effort in mind.', 'Plan an alternative bathroom arrangement for the duration of the work.'],
    related: ['home-renovations', 'kitchen-renovations', 'property-maintenance'],
  },
  {
    slug: 'custom-carpentry',
    title: 'Custom Carpentry & Furniture in Kelowna | Tables & Built-ins',
    description: 'Custom carpentry and furniture in Kelowna: dining tables, built-in cabinetry, countertops and finish carpentry designed for your space and built to be used.',
    heading: 'Custom Carpentry & Furniture in Kelowna',
    service: 'Custom Carpentry / Furniture',
    name: 'Custom Carpentry & Furniture',
    linkText: 'Commission tables, built-ins, counters and finish carpentry',
    eyebrow: 'Made for one room',
    image: { src: 'service-carpentry', alt: 'Custom woodworking and carpentry by Zehner Construction' },
    intro: [
      'Off-the-shelf furniture is designed for an average room that does not exist. Custom carpentry starts with your actual space: the alcove beside the fireplace, the sloped ceiling, the dining room that needs a table for eight that still lets people walk past.',
      'We design and build dining tables, cabinetry, built-ins, countertops and one-of-a-kind pieces for Kelowna homeowners, along with the finish carpentry that ties a renovation together.',
    ],
    scope: [
      { t: 'Custom dining tables', d: 'Tables sized for your room and household, with thought given to leg placement, overhang and how chairs fit.' },
      { t: 'Built-in cabinetry', d: 'Entertainment walls, mudroom lockers, window seats, office built-ins and storage fitted to awkward spaces.' },
      { t: 'Countertops', d: 'Wood counters, island tops and butcher-block sections built and finished for real use.' },
      { t: 'Finish carpentry', d: 'Trim, casings, baseboards, wainscoting, shelving and the detailing that makes rooms feel finished.' },
      { t: 'Bespoke furniture', d: 'Benches, consoles, shelving units and individual pieces built to your specifications.' },
    ],
    planning: [
      { h: 'Measure the room, then the life', p: ['Dimensions matter, but so does use. A dining table needs clearance for chairs pulled out, not just pushed in. A built-in needs to hold what you actually own, so it helps to measure your books, records, files or shoes before talking about shelf spacing. The more we know about what goes in or around a piece, the better it will fit.'] },
      { h: 'Wood choice and character', p: ['Different species vary in hardness, grain, colour and how they age. Harder woods resist dents on a table that will see homework and family dinners; others are chosen for appearance on pieces that see lighter use. We can talk through how each option will look and wear in your home.'] },
      { h: 'Finishes that suit the use', p: ['A kitchen counter, a dining table and a display shelf need different finishes. Some are easier to repair and refresh at home; others are more resistant to water and heat. Choosing the right one up front saves frustration later.'] },
      { h: 'Built-ins and walls', p: ['Built-in pieces attach to the house, so we look at what is behind the wall, whether floors and walls are level, and how the piece meets trim and ceilings. Scribing to uneven surfaces is what makes a built-in look like it was always there.'] },
    ],
    local: [
      { t: 'Seasonal wood movement', d: 'Solid wood expands and contracts with humidity. Okanagan summers are dry and indoor winter heating dries air further, so pieces are built to allow natural movement.' },
      { t: 'Sun-filled rooms', d: 'Strong valley sunlight through large windows can change the colour of wood and finishes over time. Placement and finish choice can help.' },
      { t: 'Lake-house living', d: 'Many homes around Kelowna are built for gathering. Larger tables and generous storage for gear are common requests worth planning for.' },
    ],
    faqs: [
      { q: 'Can you match existing trim or cabinetry?', a: 'Often, yes. Matching profiles and finishes takes careful work, especially in older homes, but it is a regular part of finish carpentry. We will be honest if a close match is not practical.' },
      { q: 'How should I care for a solid wood table?', a: 'Wipe spills promptly, use trivets for hot dishes, and avoid placing it directly against heat sources. We will share care guidance suited to the finish used on your piece.' },
      { q: 'Do I need a design before contacting you?', a: 'No. A photo of the space, rough measurements and a few reference images are enough to start. We can work through the details together.' },
    ],
    prep: ['Measure the space, including ceiling height, baseboards and nearby outlets.', 'Photograph the room and the surrounding trim, flooring and furniture.', 'List what the piece must hold or seat, with sizes where it matters.', 'Gather reference images for style, wood tone and hardware.', 'Decide on a preferred timeline, especially if a piece is needed for an occasion.', 'Think about how the piece will be moved into the room: stairs, doors and corners.'],
    related: ['kitchen-renovations', 'home-renovations', 'deck-construction'],
  },
  {
    slug: 'deck-construction',
    title: 'Deck Construction & Repair in Kelowna | Outdoor Living Spaces',
    description: 'Deck construction and deck repair in Kelowna: practical planning for sun, slope, snow and materials so your outdoor space works through every Okanagan season.',
    heading: 'Deck Construction & Repair in Kelowna',
    service: 'Deck Construction',
    name: 'Deck Construction',
    linkText: 'Build a new deck or repair an existing one',
    eyebrow: 'Outdoor living',
    intro: [
      'In the Okanagan, a deck is not an afterthought. For a good part of the year it becomes a second living room, a dining room and the place where evenings end. That makes it worth planning with the same care as any indoor space.',
      'We build new decks, repair tired ones and add outdoor living structures for Kelowna homeowners, using quality materials and clean, lasting construction that holds up to hot summers and cold winters.',
    ],
    scope: [
      { t: 'New deck construction', d: 'Ground-level platforms, raised decks off main floors and multi-level layouts that follow the yard.' },
      { t: 'Deck repairs', d: 'Replacing damaged boards, stairs and railings, and assessing framing so repairs address the cause, not just the surface.' },
      { t: 'Resurfacing', d: 'Where framing is sound, new decking and railings can transform an older deck.' },
      { t: 'Stairs and railings', d: 'Safe, comfortable stairs and railings that suit the house and the view.' },
      { t: 'Outdoor living structures', d: 'Shade structures and built features that make the deck usable through the hottest afternoons.' },
    ],
    planning: [
      { h: 'Follow the sun', p: ['A west-facing deck can be beautiful in the evening and punishing at four in the afternoon in July. Think about when you will actually use the space, and whether shade, orientation or a covered section would make it more comfortable. Material choice matters here too, as some decking surfaces get much hotter underfoot than others.'] },
      { h: 'Size for furniture, not just footprint', p: ['Lay out your table, chairs, barbecue and loungers on the lawn with tape or stakes before deciding on dimensions. People are often surprised how much room a dining set needs once chairs are pulled back. Leave clear paths to doors and stairs.'] },
      { h: 'Inspect what is underneath', p: ['On repair projects, the visible boards are only part of the story. Posts, beams, joists, connections to the house and footings all deserve a look. Repairs that ignore soft framing or poor connections rarely last.'] },
      { h: 'Height, permits and rules', p: ['Raised decks, covered structures and work near property lines may require permits or need to meet setback rules, depending on the details. Strata properties may also have their own rules. We recommend checking with the City of Kelowna or your local authority, and your strata if applicable, before finalizing a design.'] },
    ],
    local: [
      { t: 'Build in the shoulder seasons', d: 'Spring and early fall are popular times to build so the deck is ready for summer. Starting the conversation in winter gives more room for planning and materials.' },
      { t: 'Hillside lots', d: 'Many Kelowna properties, including hillside areas such as the Upper Mission and Dilworth, sit on grades that make raised decks and stairs a key part of the design.' },
      { t: 'Snow and freeze-thaw', d: 'Winter snow load and freeze-thaw cycles affect footings, drainage and fasteners. Keeping water moving away from the structure extends its life.' },
    ],
    faqs: [
      { q: 'Should I repair or replace my deck?', a: 'If the framing is sound, repairs or new surface boards may be enough. If posts, joists or connections are compromised, replacement is often the better long-term choice. We assess the structure before recommending either.' },
      { q: 'Wood or composite decking?', a: 'Wood is warm and can be refinished but needs regular upkeep. Composites generally need less maintenance but vary in heat retention and appearance. We can talk through the trade-offs for your space.' },
      { q: 'When should I book a deck project?', a: 'Reaching out in late winter or early spring gives time to plan before the season fills up. Fall can also be a good time for repairs and resurfacing.' },
    ],
    prep: ['Photograph the existing deck or yard from several angles, including underneath.', 'Note which way the deck faces and when it gets sun and shade.', 'Mark out the size you are imagining with stakes or tape.', 'List what the deck needs to hold: dining set, barbecue, hot tub, planters.', 'Check for strata rules or neighbourhood requirements that may apply.', 'Think about lighting, privacy and how the deck connects to the yard.'],
    related: ['fencing-gates', 'roofing-exterior', 'property-maintenance'],
  },
  {
    slug: 'fencing-gates',
    title: 'Fencing & Gates in Kelowna | Privacy Fences & Custom Gates',
    description: 'Fence and gate construction in Kelowna: privacy fences, replacements and gates that close properly, with practical advice on layout, slopes and lot lines.',
    heading: 'Fencing & Gates in Kelowna',
    service: 'Fencing & Gates',
    name: 'Fencing & Gates',
    linkText: 'Build or replace a fence and add gates that work',
    eyebrow: 'Boundaries, done properly',
    intro: [
      'A fence does several jobs at once. It marks a boundary, keeps kids and pets in, gives privacy from neighbours and the street, and frames the yard. A gate is the one part of it you touch every day, so it needs to swing, latch and stay square for years.',
      'We build new fences, replace worn-out ones and make gates that work for Kelowna homeowners, with an emphasis on solid posts, straight lines and sensible details.',
    ],
    scope: [
      { t: 'Privacy fencing', d: 'Full-height fencing that screens yards, patios and hot tubs from neighbours and the street.' },
      { t: 'Fence replacement', d: 'Removing failing sections and rebuilding with new posts and panels where needed.' },
      { t: 'Fence repairs', d: 'Re-setting leaning posts, replacing broken boards and fixing sections damaged by wind or snow.' },
      { t: 'Custom gates', d: 'Walk gates and wider gates built with proper bracing and hardware so they do not sag.' },
      { t: 'Decorative and yard fencing', d: 'Lower fences around gardens, play areas or front yards that define space without closing it in.' },
    ],
    planning: [
      { h: 'Know where the line is', p: ['Before any fence goes up, be confident about where your property line sits. Survey pins or a property survey can help. Talking with neighbours early is good practice, especially if a fence will be shared or replace one that already exists.'] },
      { h: 'Check the rules first', p: ['Fence height limits, corner-lot sightlines and setbacks may apply depending on your property and municipality, and strata properties often have their own requirements. We recommend confirming with the City of Kelowna or your local authority before finalizing height and placement.'] },
      { h: 'Posts make or break a fence', p: ['Most fence problems start at the posts. Depth, spacing and how water drains away from the base all affect how long a fence stays straight. Locating buried utilities before digging is an essential step on every project.'] },
      { h: 'Gates need extra thought', p: ['A gate is a moving part on a fixed structure. Proper bracing, strong hinge posts and quality hardware keep it from dragging. Think about what needs to pass through: a wheelbarrow, a lawn mower, a trailer, or just people.'] },
    ],
    local: [
      { t: 'Sloped yards', d: 'Hillside lots are common around Kelowna. Fences can be stepped or raked to follow the grade, each with a different look and gap pattern underneath.' },
      { t: 'Sun and dry heat', d: 'Intense summer sun weathers wood quickly. A protective finish and periodic upkeep help fences keep their colour and resist checking.' },
      { t: 'Wind and winter', d: 'Valley winds and snow piled against fences add load. Solid posts and sensible panel design help fences stay upright through the seasons.' },
    ],
    faqs: [
      { q: 'How tall can my fence be?', a: 'It depends on your municipality, where on the lot the fence is and any strata rules. Check current requirements with the City of Kelowna or your local authority before deciding on height.' },
      { q: 'Why does my gate sag, and can it be fixed?', a: 'Sagging usually comes from missing or poor bracing, an undersized or loose hinge post, or worn hardware. Many gates can be rebuilt or re-hung; sometimes the hinge post needs replacing.' },
      { q: 'Can you replace only part of a fence?', a: 'Often, yes. If the rest of the fence is in good condition, failing sections can be rebuilt. New wood will look different from weathered sections at first.' },
    ],
    prep: ['Locate survey pins or property documents that show your lot lines.', 'Measure the approximate run of fence and note slopes, trees and obstacles.', 'Decide on the purpose: privacy, pets, children, pool or simply appearance.', 'Talk with neighbours who share the fence line about plans and timing.', 'Note where gates are needed and what must fit through each one.', 'Check municipal and strata rules on height and placement.'],
    related: ['deck-construction', 'property-maintenance', 'roofing-exterior'],
  },
  {
    slug: 'roofing-exterior',
    title: 'Roofing & Exterior Upgrades in Kelowna | Repairs & Replacement',
    description: 'Residential roofing repairs, roof replacement and exterior upgrades in Kelowna, with practical guidance on inspection, Okanagan weather and timing your project.',
    heading: 'Roofing & Exterior Work in Kelowna',
    service: 'Roofing',
    name: 'Roofing & Exterior',
    linkText: 'Repair or replace a roof and upgrade exteriors',
    eyebrow: 'Protecting the house',
    intro: [
      'The roof and exterior are the parts of a house that work hardest and get noticed least, until something goes wrong. Okanagan homes face intense summer sun, winter snow and the freeze-thaw cycles in between, and all of that takes a toll over time.',
      'We carry out residential roofing work, including repairs and full replacements, along with exterior improvements that protect your home and improve its appearance. Straightforward work done properly.',
    ],
    scope: [
      { t: 'Roof repairs', d: 'Addressing damaged or missing roofing, worn flashing and problem areas around vents, chimneys and valleys.' },
      { t: 'Roof replacement', d: 'Removing worn roofing and installing a new system, with attention to the deck and details underneath.' },
      { t: 'Flashing and transitions', d: 'Where roofs meet walls, skylights and chimneys, careful flashing work is what keeps water out.' },
      { t: 'Exterior upgrades', d: 'Exterior trim, fascia and residential exterior improvements that refresh how the house looks and protect it.' },
      { t: 'General exterior work', d: 'Repairs to exterior components that have been damaged by weather or simply worn out.' },
    ],
    planning: [
      { h: 'Look before you leap', p: ['Signs that a roof needs attention include curling or missing shingles, granules collecting in gutters, stains on ceilings and damp spots in the attic. Not every issue means replacement. A careful assessment helps separate a targeted repair from a roof that has reached the end of its life.'] },
      { h: 'Think about the whole system', p: ['A roof is more than its surface. Underlayment, flashing, ventilation and drainage all affect how long it lasts. When replacing a roof, it is the right time to address those layers, because they are hard to reach afterwards.'] },
      { h: 'Combine exterior work sensibly', p: ['If you are planning other exterior work such as trim, fascia or gutters, coordinating it with roofing can reduce repeated setup and make sure the details tie together cleanly at the edges.'] },
      { h: 'Permits and safety', p: ['Depending on your municipality and the scope, roof replacements and some exterior work may require permits. It is worth confirming current requirements with the City of Kelowna or your local authority. Roof work is done with appropriate safety practices for working at height.'] },
    ],
    local: [
      { t: 'Weather windows', d: 'Roofing needs dry, workable weather. Late spring through early fall is the typical window, and it fills up. Planning ahead gives the best scheduling flexibility.' },
      { t: 'Summer heat and UV', d: 'Strong Okanagan sun ages roofing materials and exterior finishes. Good attic ventilation helps manage heat in the roof assembly.' },
      { t: 'Snow and ice', d: 'Winter snow and freeze-thaw cycles test flashing, valleys and eaves. Areas prone to ice buildup deserve extra attention during repairs or replacement.' },
    ],
    faqs: [
      { q: 'Do I need a full roof replacement?', a: 'Not always. Localized damage can often be repaired. Widespread wear, repeated leaks or problems with the deck underneath may point toward replacement. We will give you an honest assessment.' },
      { q: 'What time of year is best for roofing in Kelowna?', a: 'Dry, moderate weather is ideal, so late spring through early fall is most common. Contacting us early in the year helps with planning.' },
      { q: 'Can you handle exterior work at the same time as the roof?', a: 'Yes. Coordinating roofing with exterior upgrades like trim and fascia can be efficient and helps the finished details work together.' },
    ],
    prep: ['Note any leaks, ceiling stains or damp spots, and when they appear.', 'Photograph the roof from the ground and any visible damage up close.', 'Check the attic if safely accessible for daylight, moisture or staining.', 'Gather any records of when the roof was last replaced or repaired.', 'List other exterior items you would like addressed at the same time.', 'Avoid climbing onto the roof yourself; ground-level photos are enough to start.'],
    related: ['property-maintenance', 'deck-construction', 'home-renovations'],
  },
  {
    slug: 'property-maintenance',
    title: 'Home Repairs & Property Maintenance in Kelowna | Zehner',
    description: 'Home repairs and property maintenance in Kelowna: practical fixes, seasonal upkeep and ongoing care for homeowners who want small jobs done right.',
    heading: 'Home Repairs & Property Maintenance in Kelowna',
    service: 'Repairs & Maintenance',
    name: 'Repairs & Property Maintenance',
    linkText: 'Book repairs, seasonal upkeep and handyman work',
    eyebrow: 'Practical, reliable upkeep',
    intro: [
      'Not every project is a renovation. Most houses carry a running list of small things: a sticking door, a loose railing, damaged drywall, trim that came away, a gate that no longer latches. Individually they are minor; together they wear on how a home feels and, left long enough, some become bigger problems.',
      'We handle the repairs and maintenance that keep Kelowna homes in good shape, with practical, reliable work for homeowners who want things done right the first time.',
    ],
    scope: [
      { t: 'General repairs', d: 'Doors, trim, drywall, railings, stairs and the many small carpentry fixes a house needs over time.' },
      { t: 'Handyman work', d: 'A list of smaller tasks tackled in one visit, which is often more efficient than booking each separately.' },
      { t: 'Seasonal upkeep', d: 'Getting the house ready for summer or winter, including exterior checks and small fixes before the weather turns.' },
      { t: 'Ongoing maintenance', d: 'Regular care for homeowners who want a reliable person to keep things in order.' },
      { t: 'Pre-sale and move-in fixes', d: 'Taking care of the items that tend to come up when a home is being sold or after a move.' },
    ],
    planning: [
      { h: 'Keep a running list', p: ['Keep one list on your phone or the fridge and add to it whenever something comes up. Photos help. When you have a few items, booking them together makes better use of the visit and makes it easier to prioritize what matters most.'] },
      { h: 'Prioritize by risk', p: ['Anything involving water, safety or structure should go to the top: loose railings, soft deck boards, leaks, damaged exterior trim letting water in. Cosmetic items can follow. A small leak addressed early is usually far simpler than the damage it causes later.'] },
      { h: 'Know when a repair is not enough', p: ['Sometimes the same fix keeps coming back. When that happens, we will tell you honestly if a larger repair or replacement would be the better use of your money, and why.'] },
      { h: 'Trades and permits', p: ['Some work, such as certain electrical, gas or plumbing tasks, may need a licensed trade or a permit depending on the scope. We will be clear about what falls within our work and recommend checking requirements with your municipality where relevant.'] },
    ],
    local: [
      { t: 'Spring check', d: 'After winter, look for heaved steps, fence damage, deck boards affected by snow and ice, and exterior trim that needs attention.' },
      { t: 'Fall preparation', d: 'Before freezing temperatures, check gutters, exterior doors, weatherstripping and anything that will hold water through winter.' },
      { t: 'Seasonal homes', d: 'Many Okanagan properties sit empty part of the year. Regular checks and maintenance help catch small problems before they grow.' },
    ],
    faqs: [
      { q: 'Do you take on small jobs?', a: 'Yes. Repairs and maintenance are a core part of what we do, not something we squeeze in. Grouping several small tasks often makes the most of a visit.' },
      { q: 'Can you set up regular maintenance?', a: 'We can discuss an ongoing arrangement that suits your home, whether that is seasonal visits or checking in when your list builds up.' },
      { q: 'What should I send when I ask for a quote?', a: 'A list of the items, photos and rough measurements where relevant. The more we can see in advance, the more accurately we can plan the visit.' },
    ],
    prep: ['Write every item down, even the ones that seem too small to mention.', 'Take photos and note the room or location of each item.', 'Mark anything involving water, safety or structure as a priority.', 'Note whether materials, such as replacement hardware, are already on hand.', 'Mention access details: pets, gate codes, parking or tenant schedules.', 'Let us know if the property is a seasonal or rental home with timing constraints.'],
    related: ['roofing-exterior', 'fencing-gates', 'home-renovations'],
  },
];

export const servicePageBySlug = (slug: string) => servicePages.find((p) => p.slug === slug);
