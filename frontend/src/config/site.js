// Keep canonical URLs and structured-data references on the same origin.
export const SITE_ORIGIN = 'https://www.maintainitbandits.com';
export const BUSINESS_SCHEMA_ID = `${SITE_ORIGIN}/#business`;

// The 7 towns added to the service area Sun Nov 29 — named on the homepage,
// service-areas and blinds pages; no dedicated city pages exist for them.
// Bare names: each schema emitter formats them to match its own areaServed
// style ("Manor TX" in the LocalBusiness block, "Manor, TX" as a City).
// The values are real service areas (within ~50 miles of Austin).
export const SERVICE_AREA_TOWNS = ['Manor', 'Buda', 'Kyle', 'Jarrell', 'Liberty Hill', 'Elgin', 'San Marcos'];
