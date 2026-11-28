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
