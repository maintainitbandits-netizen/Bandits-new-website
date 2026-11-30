import { SERVICES, SERVICE_AREAS } from '../mock';
import { MAKE_READY_AREAS } from './makeReady';

export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/maqkbaql';
export const RENTAL_SLUGS = ['make-ready-services', 'tenant-turnover-services'];
export const PAINTING_SLUGS = ['interior-painting', 'exterior-painting'];
export const RENTAL_CITIES = MAKE_READY_AREAS.map(area => ({ ...area, name: `${area.name} TX` }));
export const PROPERTY_TYPES = ['Residential Home', 'Townhome / Condo', 'Commercial Property'];
export const RENTAL_PROPERTY_TYPES = [...PROPERTY_TYPES, 'Apartment / Multi-Unit', 'Other'];

export const isRentalService = title => SERVICES.some(s => RENTAL_SLUGS.includes(s.slug) && s.title === title);
export const isPaintingService = title => SERVICES.some(s => PAINTING_SLUGS.includes(s.slug) && s.title === title);
export const isBlindsService = title => SERVICES.some(s => s.slug === 'blinds-installation' && s.title === title);
export const usesExpandedQuoteDetails = title => isRentalService(title) || isPaintingService(title);
export const BLINDS_PROJECT_SIZES = ['Single home', 'Multiple homes', 'Apartment complex', 'Commercial project', 'Other'];

export function initialQuote(search = '') {
  const params = new URLSearchParams(search);
  const service = SERVICES.find(s => s.slug === params.get('service'));
  const expanded = service && usesExpandedQuoteDetails(service.title);
  const cities = expanded ? RENTAL_CITIES : SERVICE_AREAS;
  const city = cities.find(c => c.slug === params.get('city'));
  return {
    service: service?.title || '', city: city?.name || '', customCity: '', propertyType: '',
    propertyAddress: '', customerRole: '', units: '', desiredDate: '', projectSize: '', name: '', email: '', phone: '', message: '',
  };
}

// Keep existing general-service choices intact; rental and painting requests
// can also name another nearby city and use the expanded property types.
export function updateQuoteField(previous, key, value) {
  const next = { ...previous, [key]: value };
  if (key === 'service' && !usesExpandedQuoteDetails(value)) {
    if (!SERVICE_AREAS.some(area => area.name === previous.city)) next.city = '';
    if (!PROPERTY_TYPES.includes(previous.propertyType)) next.propertyType = '';
    next.customCity = '';
  }
  // The blinds project-size choice only applies to Blinds Installation.
  if (key === 'service' && !isBlindsService(value)) next.projectSize = '';
  return next;
}

export function quotePayload(form, source) {
  const rental = isRentalService(form.service);
  const expanded = usesExpandedQuoteDetails(form.service);
  const city = form.city === 'Other' ? form.customCity.trim() : form.city;
  const payload = {
    name: form.name.trim(), email: form.email.trim(), phone: form.phone.trim(),
    service: form.service, message: form.message,
    _subject: `New Quote Request — ${form.service || 'General'}${city ? ` in ${city}` : ''}`,
    source,
  };
  if (source === 'multi-step quote' || expanded) {
    payload.city = city;
    payload.propertyType = form.propertyType;
  }
  if (expanded) {
    payload.propertyAddress = form.propertyAddress.trim();
    payload.desiredDate = form.desiredDate;
  }
  if (rental) {
    payload.customerRole = form.customerRole;
    payload.units = form.units;
  }
  if (isBlindsService(form.service) && form.projectSize) {
    payload.projectSize = form.projectSize;
  }
  return payload;
}
