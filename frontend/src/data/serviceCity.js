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
