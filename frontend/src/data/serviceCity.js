import { SERVICE_AREAS_DETAIL } from '../seo';

// Questions for a useful quote, tailored to the service rather than borrowed
// from a city's lawn-care introduction. These are examples, not fixed scope.
export const SERVICE_CITY_REQUEST_DETAILS = {
  'lawn-mowing': 'Share the approximate lawn size, the mowing and edging you need, and your preferred schedule.',
  'landscaping': 'Tell us about the outdoor space, your planting or landscape ideas, and any materials you have in mind.',
  'fertilization': 'Share your grass type, lawn concerns, and any past treatments. Ask about product options and label instructions.',
  'sod-installation': 'Describe the lawn size, current condition, sun and shade, and the grass you are considering.',
  'property-maintenance': 'Tell us what needs attention around the property and whether you are considering one-time or ongoing work.',
  'cleaning': 'Share the rooms, property condition, and whether you need move-in, move-out, or deep cleaning.',
  'interior-painting': 'Tell us about the rooms, surfaces, existing paint condition, color preferences and preferred timing.',
  'exterior-painting': 'Describe the exterior surfaces, condition, access, color preferences and preferred timing.',
  'mulching': 'Describe your garden beds, their approximate size, and the type of mulch you have in mind.',
  'shrub-trimming': 'Tell us about the shrubs or hedges, their approximate size, and whether you need trimmings removed.',
  'flower-bed-planting': 'Share the bed size, sun exposure, and your planting or design goals.',
  'seasonal-cleanup': 'Describe the leaves, overgrowth, yard debris, and areas you would like cleared.',
  'yard-work': 'List the mowing, raking, trimming, or other yard tasks you would like to discuss.',
  'mulch-rock-installation': 'Share the area dimensions, existing ground cover, and the mulch or decorative rock you have in mind.',
  'junk-haul-off': 'Describe the items or brush, the approximate amount, and where the material is located.',
  'pressure-washing': 'Tell us which outdoor surfaces need cleaning and mention any delicate materials or access concerns.',
};

export const serviceCityIntro = (service, city) => {
  const details = SERVICE_CITY_REQUEST_DETAILS[service.slug] || 'Tell us about your property and the work you have in mind.';
  return `Looking for ${service.title.toLowerCase()} in ${city.fullName}? ${details} We can discuss the work, a quote, and availability.`;
};

// City-specific notes that render on one service x city page only.
// Keyed by `${serviceSlug}/${citySlug}` — e.g. 'lawn-mowing/austin'.
export const SERVICE_CITY_NOTES = {
  'lawn-mowing/austin': {
    heading: 'Mowing Austin Lawns, Season by Season',
    body: 'Mowing in Austin is about more than a weekly cut \u2014 it is about matching the cut to the grass and the season. Bermuda, St. Augustine, and Zoysia each grow differently through the Central Texas heat, so most Austin lawns do best on a weekly schedule from April through September and shift to bi-weekly in the cooler months. Every visit includes precise edging along walkways, trimming around obstacles, and blowing hard surfaces clean, and we typically mulch clippings back into the lawn to return nutrients to the soil.',
  },  'lawn-mowing/round-rock': {
    heading: 'Mowing Round Rock Lawns on Blackland Prairie Clay',
    body: 'Round Rock sits on Blackland Prairie clay, which holds water after rain and bakes hard in a dry summer, so mowing height and timing matter as much as the cut itself. Most Round Rock lawns are St. Augustine or Bermuda, and they do best on a weekly schedule from April through September, shifting to bi-weekly in the cooler months, with precise edging and a clean blow-off on every visit.',
  },
  'lawn-mowing/cedar-park': {
    heading: 'Mowing Cedar Park Lawns in Hill Country Soil',
    body: 'Cedar Park lawns grow in a Hill Country mix of limestone and clay that drains fast and dries out quickly in summer heat, so a steady mowing height helps the grass hold moisture. St. Augustine does well in the shade of the area\u2019s live oaks while Bermuda takes the full-sun spots, and both need a weekly cut through the growing season with careful trimming around rock borders and beds.',
  },
  'lawn-mowing/georgetown': {
    heading: 'Mowing Georgetown Lawns, New and Established',
    body: 'Georgetown has a mix of long-established lawns and newly laid turf in its fast-growing neighborhoods, and the two need different care \u2014 new grass needs a consistent schedule to root in, while older lawns need steady edging and weed control. Most Georgetown lawns are Bermuda or St. Augustine on clay and limestone soils, and they do best on a weekly cut from April through September and bi-weekly in the cooler months.',
  },
  'lawn-mowing/pflugerville': {
    heading: 'Mowing Pflugerville Lawns on Clay and Sandy Loam',
    body: 'Pflugerville lawns sit on a mix of Blackland Prairie clay and sandy loam, so one street can hold water while the next dries out \u2014 we cut to the grass and the conditions on each property rather than a fixed pattern. Bermuda and St. Augustine are the common grasses here, and both do best on a weekly schedule through the hot months, with clean edging and a full blow-off on every visit.',
  },
  'lawn-mowing/leander': {
    heading: 'Mowing Leander Lawns on the Hill Country Edge',
    body: 'Leander sits on the edge of the Hill Country, where thin, rocky soil over limestone dries fast and cedar shade changes what grows where \u2014 St. Augustine handles the shade while Bermuda takes the open sun. Weekly mowing from April through September keeps growth even, and careful trimming around rock, native plantings, and uneven ground is part of every visit.',
  },
  'lawn-mowing/bee-cave': {
    heading: 'Mowing Bee Cave Lawns in Thin Hill Country Soil',
    body: 'Bee Cave lawns grow in thin limestone soil that dries quickly in the summer heat, so holding a steady mowing height matters \u2014 cutting too short stresses the grass when water is scarce. St. Augustine thrives in the shade of the area\u2019s oaks while Bermuda covers the sunny slopes, and larger lots here often pair weekly mowing with careful edging along stone, granite paths, and native beds.',
  },
  'lawn-mowing/west-lake-hills': {
    heading: 'Mowing West Lake Hills Lawns on Steep, Shaded Lots',
    body: 'West Lake Hills lots are often steep and heavily shaded by mature oaks, so the grass here is usually St. Augustine or shade-tolerant Zoysia rather than sun-loving Bermuda. Mowing on slopes takes a careful touch and sharp edging, and oak leaf litter means a thorough blow-off matters as much as the cut itself.',
  },
  'lawn-mowing/lakeway': {
    heading: 'Mowing Lakeway Lawns Around Oaks and Hill Country Terrain',
    body: 'Lakeway properties often pair large lots with mature oaks and Hill Country terrain, so lawns here are a mix of sun and shade \u2014 Bermuda in the open, St. Augustine under the trees. Thin, rocky soil dries fast in summer, so we keep a steady mowing height and a weekly schedule through the growing season, with careful trimming around stone work and sloped ground.',
  },
  'lawn-mowing/dripping-springs': {
    heading: 'Mowing Dripping Springs Lawns, Water-Wise by Nature',
    body: 'Dripping Springs lots are often larger, with native plantings and natural areas alongside the lawn, and the thin Hill Country soil means water-wise care is part of every visit. Bermuda and native grasses handle the hot, dry summers best, and we mow to the season \u2014 weekly when growth is strong, easing off in drought and cooler months so the grass is never stressed by a short cut.',
  },
  'lawn-mowing/hutto': {
    heading: 'Mowing Hutto Lawns as the City Grows',
    body: 'Hutto is growing fast, and many of its lawns are freshly established turf that needs a consistent mowing schedule to root in properly on Williamson County clay. St. Augustine and Bermuda are the common grasses, and they do best on a weekly cut from April through September with clean edging along new sidewalks and driveways, shifting to bi-weekly when growth slows.',
  },
  'lawn-mowing/taylor': {
    heading: 'Mowing Taylor Lawns on Blackland Prairie Clay',
    body: 'Taylor sits on Blackland Prairie clay, which holds moisture after rain and turns hard in a dry spell, so mowing height and timing do real work for the lawn here. St. Augustine and Bermuda are the grasses we see most, and both do best on a weekly schedule through the hot months \u2014 with new lawns in the city\u2019s growing neighborhoods getting the steady routine they need to establish.',
  },
  'cleaning/austin': {
    heading: 'Move-Out and Deep Cleaning Across Austin',
    body: 'Austin move-outs and deep cleans start with the rooms that decide a deposit or a first impression \u2014 kitchens and baths first, then floors, baseboards, blinds, and light fixtures, with inside cabinets and appliances included. Older homes in Hyde Park and Tarrytown often need extra attention on built-up grime and dusty ceiling fans, while newer condos in Mueller and East Austin usually need a fast turnover between tenants. We work room by room, top to bottom, so nothing is skipped and the property is ready to show.',
  },
  'cleaning/round-rock': {
    heading: 'Move-Out Cleans for Round Rock Rentals and Homes',
    body: 'Round Rock has a steady stream of families moving between its master-planned neighborhoods \u2014 Teravista, Forest Creek, Paloma Lake, and Sonoma \u2014 and most move-out cleans here are booked on a tight turnover deadline. We start with kitchens and bathrooms, then work through bedrooms and living areas, cleaning inside cabinets and appliances, scrubbing baseboards and fixtures, and finishing floors last so the home is walk-through ready. Deep cleans for lived-in homes follow the same room-by-room order, with extra time on high-touch surfaces and built-up grease.',
  },
  'cleaning/cedar-park': {
    heading: 'Deep and Move-Out Cleaning in Cedar Park',
    body: 'Cedar Park homes, from Buttercup Creek to Twin Creeks and the Ranch at Brushy Creek, tend to be larger family houses with open kitchens and multiple baths, so a deep clean here means real time on ovens, showers, and tile grout. Move-out cleans cover the full checklist landlords and buyers expect \u2014 inside cabinets and appliances, baseboards, blinds, fixtures, and floors \u2014 done top to bottom so the final walkthrough holds up. Tell us the room count and condition up front and we will confirm the scope before we start.',
  },
  'cleaning/georgetown': {
    heading: 'Move-In, Move-Out, and Deep Cleaning in Georgetown',
    body: 'Georgetown keeps growing, and a lot of our cleaning work here follows a move \u2014 new owners in Wolf Ranch and Berry Creek wanting a fresh start, or Sun City residents downsizing and needing a thorough move-out clean. We clean kitchens and baths first, then bedrooms and living spaces, working inside cabinets and appliances, over baseboards and blinds, and down to the floors last. For older homes near the historic downtown square, we take extra care with worn fixtures and older tile while still delivering a full deep clean.',
  },
  'cleaning/pflugerville': {
    heading: 'Move-Out and Deep Cleaning for Pflugerville Homes',
    body: 'Pflugerville families in Blackhawk, Falcon Pointe, Avalon, and Heatherwilde often book us between tenants or before listing a home, and the job is the same either way \u2014 a top-to-bottom clean that covers kitchens, baths, bedrooms, and living areas. Inside cabinets and appliances, baseboards, blinds, and light fixtures are all included, with floors finished last so the home shows well. Share the room count, the property condition, and your target date, and we will confirm the scope and availability before the work begins.',
  },
  'pressure-washing/austin': {
    heading: 'Pressure Washing Austin Driveways, Patios, and Siding',
    body: 'Austin heat, humidity, oak pollen, and limestone dust coat driveways, patios, and siding fast \u2014 concrete turns dark with algae, north-facing surfaces grow slippery mold, and fences collect years of grime. We wash driveways, sidewalks, patios, pool decks, and garage floors with high-pressure cleaning, and switch to a gentler soft wash for siding, wood fencing, and delicate stone. Most Austin homes do well with a wash once a year in spring, before outdoor season, while heavily shaded lots often need a second pass in fall.',
  },
  'pressure-washing/round-rock': {
    heading: 'Pressure Washing Round Rock Driveways and Patios',
    body: 'Round Rock driveways take a beating from Blackland Prairie clay tracked in after rain, plus oak pollen, algae, and oil stains. We start with a degreasing pass on stained concrete, then wash driveways, sidewalks, and patios, and finish with a soft wash on siding and fencing where high pressure would do damage. Homes near the Brushy Creek corridor and Old Settlers Park often have extra tree cover, which means faster algae growth \u2014 those surfaces usually need a wash twice a year rather than once.',
  },
  'pressure-washing/cedar-park': {
    heading: 'Pressure Washing Cedar Park Homes and Outdoor Surfaces',
    body: 'Cedar Park homes in Buttercup Creek, Twin Creeks, and Cypress Canyon sit in Hill Country air full of limestone dust and oak pollen, and that dust settles into concrete pores, stone walls, and patio joints. We wash driveways, sidewalks, patios, and pool decks, treat algae on shaded or north-facing surfaces, and soft wash siding and wood fencing to avoid damage. A spring wash clears the winter grime before outdoor season, and heavily shaded lots around the area\u2019s oaks often need a second cleaning in fall.',
  },
  'pressure-washing/georgetown': {
    heading: 'Pressure Washing Georgetown Driveways, Patios, and Walkways',
    body: 'Georgetown\u2019s fast-growing neighborhoods \u2014 Wolf Ranch, Berry Creek, Crystal Falls, and Cimarron Hills \u2014 are full of newer concrete that shows every oil stain, tire mark, and algae streak, and new construction dust makes it worse. We wash driveways, sidewalks, patios, and garage floors, degrease oil spots first, and soft wash siding and fences where pressure alone would cause damage. Sun City homes with shaded patios and north-facing entries often need a second wash in fall, since algae grows fastest where the sun rarely reaches.',
  },
  'pressure-washing/pflugerville': {
    heading: 'Pressure Washing Pflugerville Driveways and Patios',
    body: 'Pflugerville driveways in Blackhawk, Falcon Pointe, Avalon, and Sorento sit on clay and sandy loam that tracks onto concrete after every rain, and summer humidity turns shaded patios green with algae. We wash driveways, sidewalks, patios, and pool decks, degrease oil stains before the main pass, and soft wash siding and wood fencing to protect the finish. Most Pflugerville homes do well with one wash each spring, while lots with heavy oak shade usually need a second cleaning before fall.',
  },
  'landscaping/austin': {
    heading: 'Native and Water-Wise Landscaping in Austin',
    body: 'Austin landscaping works best when it is built for Central Texas \u2014 native and drought-tolerant plants like Salvia greggii, Mexican Feather Grass, Mountain Laurel, Yaupon Holly, and Lantana that handle the heat without constant watering. We refresh beds with fresh mulch and crisp edging, plant for sun and shade the way each lot actually falls, and build patios, walkways, and dry creek beds with proper drainage. Older lots in Hyde Park and Travis Heights often need shade-tolerant planting under mature oaks, while newer Mueller and Circle C yards start cleaner.',
  },
  'landscaping/round-rock': {
    heading: 'Landscaping Round Rock Yards for Clay Soil and Heat',
    body: 'Round Rock yards sit on Blackland Prairie clay that holds water after rain and bakes hard in summer, so planting here starts with the soil \u2014 amending beds, choosing plants that tolerate both extremes, and mulching to hold moisture. We design with Texas-tough natives like Lantana, Salvia greggii, and Yaupon Holly, refresh beds with fresh mulch and edging, and build walkways and dry creek beds that move water away from the house. Teravista, Forest Creek, and Paloma Lake homeowners pair new plantings with a front-yard refresh for curb appeal.',
  },
  'landscaping/cedar-park': {
    heading: 'Hill Country Landscaping for Cedar Park Homes',
    body: 'Cedar Park landscaping has to work with Hill Country soil \u2014 a limestone and clay mix that drains fast and dries out in summer \u2014 so we lean on native and drought-tolerant plants like Mountain Laurel, Mexican Feather Grass, and Salvia greggii, with deep mulch to hold moisture. We rebuild tired beds, add crisp edging, and install stone walkways and dry creek beds that suit the rocky terrain. Homes in Buttercup Creek, Twin Creeks, and the Ranch at Brushy Creek often ask for a front-yard refresh that lasts through summer.',
  },
  'landscaping/georgetown': {
    heading: 'Landscaping New and Established Georgetown Yards',
    body: 'Georgetown is one of the fastest-growing cities in Texas, and its yards split two ways \u2014 new lots in Wolf Ranch and Berry Creek that need a full landscape from bare dirt, and established homes near the historic downtown square that need beds refreshed and aging plantings replaced. We plant native, drought-tolerant varieties for Georgetown\u2019s clay and limestone soils, mulch deep to hold summer moisture, and add walkways, edging, and dry creek beds with proper drainage. Sun City residents often want low-maintenance beds that look good year-round without constant upkeep.',
  },
  'landscaping/pflugerville': {
    heading: 'Landscaping Pflugerville Yards, Built for the Soil',
    body: 'Pflugerville soil is a mix of Blackland Prairie clay and sandy loam, and it changes street by street, so we assess each yard before choosing plants. Native and drought-tolerant varieties like Lantana, Salvia greggii, and Yaupon Holly handle both extremes, and deep mulch keeps beds moist through the summer heat. We refresh tired beds, rebuild edging, and add stone walkways and dry creek beds where drainage needs help. Homes in Blackhawk, Falcon Pointe, and Avalon often pair a bed refresh with a full front-yard cleanup for curb appeal.',
  },
  'make-ready-services/austin': {
    heading: 'Make-Ready Work for Austin Rentals',
    body: 'Turning an Austin rental between tenants means moving fast without cutting corners \u2014 deep cleaning inside cabinets and appliances, hauling off what the last tenant left behind, touching up scuffed walls and trim, and tidying the yard and exterior. We work from your checklist or build the scope with you, and we handle single units and multi-unit turnovers across the city, from East Austin and Mueller to Circle C and Hyde Park. Send the property details and target date and we will respond within 24 hours to discuss the work.',
  },
  'make-ready-services/round-rock': {
    heading: 'Rental Make-Ready Services in Round Rock',
    body: 'Round Rock rentals turn over steadily, and landlords and property managers here usually need the same thing \u2014 a crew that can clean, haul, touch up, and tidy the exterior on a tight schedule between tenants. We deep clean kitchens and baths, clear leftover furniture and debris, handle minor touch-ups, and freshen the yard and entry so the home shows well at the first viewing. Teravista, Forest Creek, and Paloma Lake see regular turnover, and we can take on single units or several at once when the dates line up.',
  },
  'make-ready-services/cedar-park': {
    heading: 'Make-Ready Services for Cedar Park Rentals',
    body: 'Cedar Park rentals in Buttercup Creek, Twin Creeks, and the Ranch at Brushy Creek are often larger family homes, so a make-ready here is a bigger job \u2014 a full deep clean through multiple baths, haul-off of leftover items, touch-ups on walls and trim, and exterior work to bring the yard and entry back to showing condition. We work from your property manager checklist or build the scope together, and we confirm timing up front so the unit is ready for the next tenant on the date you need.',
  },
  'make-ready-services/georgetown': {
    heading: 'Georgetown Rental Make-Ready, On Schedule',
    body: 'Georgetown\u2019s growth means constant rental turnover \u2014 new tenants moving into Wolf Ranch and Berry Creek, and Sun City owners needing a unit refreshed between residents. A make-ready here usually means a deep clean of kitchens and baths, haul-off of what was left behind, touch-ups on scuffed walls and trim, and a yard tidy so the first showing lands well. We work from your checklist, confirm the scope and date up front, and respond within 24 hours so you can lock in the next lease without a gap.',
  },
  'make-ready-services/pflugerville': {
    heading: 'Make-Ready Services for Pflugerville Rentals',
    body: 'Pflugerville landlords in Blackhawk, Falcon Pointe, Avalon, and Heatherwilde often juggle several turnovers at once, and a make-ready crew has to keep pace \u2014 deep cleaning kitchens and baths, hauling off leftover furniture and debris, touching up walls and trim, and tidying the yard and entry. We take your checklist or build the scope with you, confirm the date up front, and work through single units or multiple properties when the schedule allows. Send the property details and target date and we will respond within 24 hours.',
  },
};

// ---- City-name swapping for shared SEO copy ---------------------------
// Phrases where "Austin" names the region or home base — not the page's
// city. These are shielded from the swap and restored verbatim afterwards,
// so "Austin metro area" never becomes "Round Rock metro area".
const PROTECTED_PHRASES = [
  'Austin metro area',
  'Greater Austin',
  '50 miles of Austin',
];

// Compact a ZIP list into ranges: ['78664','78665','78680'] -> '78664\u201378665, 78680'
const compactZips = (zips = []) => {
  const nums = [...new Set(zips.map(Number))].sort((a, b) => a - b);
  if (!nums.length) return '';
  const parts = [];
  let start = nums[0];
  let prev = nums[0];
  for (let i = 1; i <= nums.length; i++) {
    const n = nums[i];
    if (n === prev + 1) { prev = n; continue; }
    parts.push(start === prev ? String(start) : `${start}\u2013${prev}`);
    start = n;
    prev = n;
  }
  return parts.join(', ');
};

// The other service-area cities, in site order: 'A, B, and C'.
const otherCities = (cityName) => {
  const names = Object.values(SERVICE_AREAS_DETAIL).map((c) => c.name).filter((n) => n !== cityName);
  if (names.length === 0) return '';
  if (names.length === 1) return names[0];
  return `${names.slice(0, -1).join(', ')}, and ${names[names.length - 1]}`;
};

// Swap "Austin" for the page's city in shared SEO copy. Region references
// stay untouched, and {CITY_ZIPS} / {OTHER_CITIES} tokens expand from the
// page's own city data (its ZIPs and the other service-area cities).
export const withCity = (text, cityMeta) => {
  if (!text) return text;
  let out = text;
  const shields = PROTECTED_PHRASES.map((_, i) => `\u0000${i}\u0000`);
  PROTECTED_PHRASES.forEach((phrase, i) => { out = out.split(phrase).join(shields[i]); });
  out = out.replace(/Austin TX/g, `${cityMeta.name} TX`).replace(/Austin/g, cityMeta.name);
  out = out.replace(/\{CITY_ZIPS\}/g, compactZips(cityMeta.zips));
  out = out.replace(/\{OTHER_CITIES\}/g, otherCities(cityMeta.name));
  PROTECTED_PHRASES.forEach((phrase, i) => { out = out.split(shields[i]).join(phrase); });
  return out;
};
