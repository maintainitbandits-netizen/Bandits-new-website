// Austin city-page <h1> overrides — one per service (full-audit finding R1).
//
// Without these, every /services/<slug>/austin page renders the same H1 as
// its service hub page ("<Service> in Austin, TX"): the hub H1 is
// "<Service> in Austin, TX" and the city template appends "in Austin, TX"
// to the same service title. Hub-page H1s are untouched; only the Austin
// city pages use these wordings. The other 11 cities are unaffected —
// their H1s already differ via the city-name swap.
//
// Pattern: "{Service} for Austin {audience}". Consulted by
// ServiceCityDetail.jsx and RentalCityDetail.jsx when the city is Austin.
// The components split each string on " for Austin " so the hero keeps its
// two-line look (white service line, green "for Austin ..." line).
export const AUSTIN_CITY_H1 = {
  'cleaning': 'Cleaning Services for Austin Homes & Rentals',
  'exterior-painting': 'Exterior Painting for Austin Homes',
  'fertilization': 'Fertilization & Weed Control for Austin Lawns',
  'flower-bed-planting': 'Flower Bed Design & Planting for Austin Yards',
  'interior-painting': 'Interior Painting for Austin Homes',
  'junk-haul-off': 'Junk & Brush Haul-Off for Austin Properties',
  'landscaping': 'Landscaping & Design for Austin Properties',
  'lawn-mowing': 'Lawn Mowing & Maintenance for Austin Homes',
  'mulch-rock-installation': 'Mulch & Rock Installation for Austin Yards',
  'mulching': 'Mulching for Austin Yards & Beds',
  'pressure-washing': 'Pressure Washing for Austin Homes & Businesses',
  'property-maintenance': 'Property Maintenance for Austin Landlords & Managers',
  'make-ready-services': 'Rental Make Ready Services for Austin Landlords & Property Managers',
  'seasonal-cleanup': 'Seasonal Yard Cleanups for Austin Homes',
  'shrub-trimming': 'Shrub & Hedge Trimming for Austin Yards',
  'sod-installation': 'Sod Installation for Austin Lawns',
  'tenant-turnover-services': 'Tenant Turnover Services for Austin Rentals',
  'yard-work': 'Yard Work for Austin Homes & Properties',
};
