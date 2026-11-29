// Per-combo <title> overrides for the city pages whose computed title would
// otherwise run over 60 characters in search results. Same keyed-map pattern
// as serviceCityDescriptions.js and serviceCityLongForm.js: keyed by
// `${serviceSlug}/${citySlug}`, consulted by ServiceCityDetail.jsx and
// RentalCityDetail.jsx when building the <title>.
//
// Only the 11 over-60 combos are listed; every other title is built by the
// detail components as before (including the "drop LLC" rule in
// ServiceCityDetail.jsx). Rental titles drop " Services" (e.g. "Tenant
// Turnover Services Dripping Springs, TX" -> "Tenant Turnover Dripping
// Springs, TX"). The three non-rental titles contain no "Services" word, so
// the minimal equivalent trim is dropping " TX" (service + city + brand
// all stay first).
export const SERVICE_CITY_TITLE_OVERRIDES = {
  'tenant-turnover-services/dripping-springs': 'Tenant Turnover Dripping Springs, TX | Maintain It Bandits',
  'tenant-turnover-services/west-lake-hills': 'Tenant Turnover West Lake Hills, TX | Maintain It Bandits',
  'tenant-turnover-services/pflugerville': 'Tenant Turnover Pflugerville, TX | Maintain It Bandits',
  'tenant-turnover-services/round-rock': 'Tenant Turnover Round Rock, TX | Maintain It Bandits',
  'tenant-turnover-services/cedar-park': 'Tenant Turnover Cedar Park, TX | Maintain It Bandits',
  'tenant-turnover-services/georgetown': 'Tenant Turnover Georgetown, TX | Maintain It Bandits',
  'make-ready-services/dripping-springs': 'Make Ready Dripping Springs, TX | Maintain It Bandits',
  'make-ready-services/west-lake-hills': 'Make Ready West Lake Hills, TX | Maintain It Bandits',
  'property-maintenance/dripping-springs': 'Property Maintenance Dripping Springs | Maintain It Bandits',
  'property-maintenance/west-lake-hills': 'Property Maintenance West Lake Hills | Maintain It Bandits',
  'flower-bed-planting/dripping-springs': 'Flower Bed Planting Dripping Springs | Maintain It Bandits',
};
