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
  'cleaning/leander': {
    heading: 'Deep and Move-Out Cleaning in Leander',
    body: 'Leander homes in Travisso, Crystal Falls, Bryson, and Mason Hills range from starter houses to Hill Country estates, and the cleaning work changes with the property. A move-out clean covers kitchens and baths first, then bedrooms and living areas, inside cabinets and appliances, baseboards, blinds, fixtures, and floors last. Larger homes with multiple baths need real time on ovens, showers, and tile grout, while newer builds need a fast, thorough turnover between tenants. Share the room count, condition, and target date, and we will confirm the scope before we start.',
  },
  'cleaning/bee-cave': {
    heading: 'Move-Out and Deep Cleaning for Bee Cave Homes',
    body: 'Bee Cave homes near Falconhead, Spanish Oaks, Ladera, and Sweetwater are often larger properties with big kitchens, multiple baths, and custom finishes that show dust and buildup fast. A deep clean here means serious time on ovens, stone counters, showers, and tile, plus baseboards, blinds, and light fixtures throughout. Move-out cleans follow the same top-to-bottom order so the final walkthrough holds up, with floors finished last. Tell us the room count and property condition and we will confirm the scope and availability.',
  },
  'cleaning/west-lake-hills': {
    heading: 'Deep Cleaning for West Lake Hills Homes',
    body: 'West Lake Hills homes in Rollingwood, Davenport Ranch, and Pemberton Heights have large kitchens, multiple baths, and mature oak shade that keeps interiors dusty, so a deep clean starts where it shows most. We clean kitchens and baths first, then bedrooms and living spaces, working inside cabinets and appliances, over baseboards and blinds, and down to floors last. Steep lots and multi-level layouts take extra care with stairs and landings. Share the room count and condition and we will confirm the scope before the work begins.',
  },
  'cleaning/lakeway': {
    heading: 'Move-Out and Deep Cleaning in Lakeway',
    body: 'Lakeway homes in Rough Hollow, Serene Hills, Flintrock Falls, and Lakeway Highlands are often larger lake-area properties with multiple baths, big kitchens, and outdoor living spaces that track in Hill Country dust. A move-out clean covers kitchens and baths first, then bedrooms and living areas, inside cabinets and appliances, baseboards, blinds, and fixtures, with floors last. Deep cleans for lived-in homes add extra time on showers, ovens, and tile grout. Tell us the room count, the condition, and your target date and we will confirm the scope.',
  },
  'cleaning/dripping-springs': {
    heading: 'Deep and Move-Out Cleaning in Dripping Springs',
    body: 'Dripping Springs homes in Belterra, Caliterra, Headwaters, and Howard Ranch often sit on larger lots with big kitchens and multiple baths, and a move-out clean here is a full top-to-bottom job. We start with kitchens and baths, then work through bedrooms and living areas, cleaning inside cabinets and appliances, scrubbing baseboards and fixtures, and finishing floors last so the home is walk-through ready. Ranch-style layouts and guest houses add rooms, so share the full room count and condition up front and we will confirm the scope and date.',
  },
  'cleaning/hutto': {
    heading: 'Move-Out and Deep Cleaning for Hutto Homes',
    body: 'Hutto is growing fast, and much of our work follows a move: new owners in Star Ranch, Legends of Hutto, and Riverwalk wanting a fresh start, or renters leaving a home that needs a turnover clean. We clean kitchens and baths first, then bedrooms and living spaces, inside cabinets and appliances, over baseboards and blinds, and down to floors last. Newer builds need a fast clean between tenants, while lived-in homes get time on ovens and showers. Share the room count and target date and we will confirm the scope.',
  },
  'cleaning/taylor': {
    heading: 'Deep and Move-Out Cleaning in Taylor',
    body: 'Taylor homes near the downtown square, Murphy Park, and the new developments in Taylor Ranch and Heritage Oaks are seeing steady turnover as the city grows, and a move-out clean here covers the checklist. We start with kitchens and baths, then bedrooms and living areas, inside cabinets and appliances, baseboards, blinds, and fixtures, with floors finished last so the home shows well. Older homes near downtown need extra attention on worn fixtures and built-up grime. Tell us the room count, condition, and target date and we will confirm the scope.',
  },
  'pressure-washing/leander': {
    heading: 'Pressure Washing Leander Driveways, Patios, and Siding',
    body: 'Leander homes in Travisso, Crystal Falls, and Bryson sit on the Hill Country edge, where rocky terrain and cedar shade keep driveways and patios damp and algae-prone. We wash driveways, sidewalks, patios, and pool decks, degrease oil stains first, and soft wash siding and wood fencing where high pressure would cause damage. Homes with heavy cedar cover usually need a wash twice a year, while sunnier lots do well with one spring cleaning before outdoor season.',
  },
  'pressure-washing/bee-cave': {
    heading: 'Pressure Washing Bee Cave Homes and Outdoor Surfaces',
    body: 'Bee Cave properties near Falconhead, Spanish Oaks, and Sweetwater pair large driveways and patios with Hill Country terrain, and limestone dust settles into concrete pores and stone joints fast. We wash driveways, sidewalks, patios, and pool decks, treat algae on shaded or north-facing surfaces, and soft wash siding, stone, and wood fencing to protect the finish. A spring wash clears winter grime before outdoor season, and heavily shaded lots under the area\'s oaks often need a second cleaning in fall.',
  },
  'pressure-washing/west-lake-hills': {
    heading: 'Pressure Washing West Lake Hills Driveways and Patios',
    body: 'West Lake Hills lots in Rollingwood and Davenport Ranch are steep and heavily shaded by mature oaks, so driveways, walkways, and patios grow slippery algae and collect leaf litter year-round. We wash driveways, sidewalks, patios, and stone steps, degrease oil spots first, and soft wash siding and wood fencing where pressure alone would damage the finish. Shaded, north-facing surfaces here often need a wash twice a year, while sunnier entries do well with one spring cleaning.',
  },
  'pressure-washing/lakeway': {
    heading: 'Pressure Washing Lakeway Driveways, Patios, and Pool Decks',
    body: 'Lakeway homes in Rough Hollow, Serene Hills, and Flintrock Falls have large driveways, patios, and pool decks that collect Hill Country dust, oak pollen, and algae under the area\'s mature trees. We wash driveways, sidewalks, patios, and pool decks, degrease oil stains before the main pass, and soft wash siding and wood fencing to avoid damage. A spring wash clears winter grime before lake season, and heavily shaded lots usually need a second cleaning in fall.',
  },
  'pressure-washing/dripping-springs': {
    heading: 'Pressure Washing Dripping Springs Driveways and Patios',
    body: 'Dripping Springs properties in Belterra, Caliterra, and Headwaters often have long driveways, big patios, and native plantings that shed debris onto outdoor surfaces. We wash driveways, sidewalks, patios, and pool decks, treat algae on shaded surfaces, and soft wash siding and fencing where high pressure would cause damage. Larger lots mean more surface to keep clean, so most homes here do well with a spring wash and a second pass in fall for shaded or north-facing areas.',
  },
  'pressure-washing/hutto': {
    heading: 'Pressure Washing Hutto Driveways, Patios, and Walkways',
    body: 'Hutto\'s fast-growing neighborhoods, Star Ranch, Legends of Hutto, Riverwalk, and Hutto Highlands, are full of newer concrete that shows every oil stain, tire mark, and algae streak, and construction dust makes it worse. We wash driveways, sidewalks, patios, and garage floors, degrease oil spots first, and soft wash siding and fences where pressure alone would cause damage. Most Hutto homes do well with one wash each spring, while lots with heavy shade usually need a second cleaning before fall.',
  },
  'pressure-washing/taylor': {
    heading: 'Pressure Washing Taylor Driveways and Patios',
    body: 'Taylor driveways near the historic downtown square, Murphy Park, and the new developments in Taylor Ranch and Heritage Oaks collect Blackland Prairie clay after rain, plus pollen and algae in the summer humidity. We wash driveways, sidewalks, patios, and garage floors, degrease oil stains before the main pass, and soft wash siding and wood fencing to protect the finish. Most Taylor homes do well with one wash each spring, while shaded entries and north-facing patios usually need a second cleaning in fall.',
  },
  'landscaping/leander': {
    heading: 'Hill Country Landscaping for Leander Yards',
    body: 'Leander yards sit on the Hill Country edge, where thin, rocky soil over limestone and cedar shade change what grows where. St. Augustine handles the shade while native grasses and drought-tolerant plants take the open sun. We refresh beds with fresh mulch and crisp edging, plant for sun and shade the way each lot actually falls, and build stone walkways and dry creek beds that suit the rocky terrain. Homes in Travisso, Crystal Falls, and Bryson often ask for a front-yard refresh that holds up through summer without constant watering.',
  },
  'landscaping/bee-cave': {
    heading: 'Premium Landscaping for Bee Cave Estates',
    body: 'Bee Cave properties near Falconhead, Spanish Oaks, Ladera, and Sweetwater often have larger lots, Hill Country terrain, and custom landscapes that need experienced care. We design with native and drought-tolerant plants like Mountain Laurel, Mexican Feather Grass, and Salvia greggii, refresh beds with deep mulch, and build decomposed granite paths, stone walkways, and dry creek beds with proper drainage. Lake Travis proximity means water-wise planting matters here, and we plan every bed for sun, shade, and soil the way the lot actually falls.',
  },
  'landscaping/west-lake-hills': {
    heading: 'Landscaping West Lake Hills Yards, Built for Shade and Slopes',
    body: 'West Lake Hills yards in Rollingwood and Davenport Ranch are steep, heavily shaded by mature oaks, and full of high-end landscape features that need careful handling. We plant shade-tolerant natives under the oaks, refresh beds with deep mulch and crisp edging, and build stone steps, walkways, and dry creek beds that manage water on slopes. Open sunny spots take drought-tolerant varieties like Salvia greggii and Lantana, while shaded beds get plants that thrive without direct sun. Every visit is careful and detail-oriented, because that is the standard in this community.',
  },
  'landscaping/lakeway': {
    heading: 'Lakeway Landscaping for Large Lots and Hill Country Views',
    body: 'Lakeway properties in Rough Hollow, Serene Hills, and Flintrock Falls often pair large lots with mature oaks and Hill Country views, so curb appeal matters and the planting has to work with sun, shade, and rocky soil. We design with native, drought-tolerant plants like Mountain Laurel, Mexican Feather Grass, and Yaupon Holly, refresh beds with deep mulch, and add stone walkways and dry creek beds with proper drainage. Homes backing to Lake Travis often want a clean front-yard refresh and tidy beds that frame the view without constant upkeep.',
  },
  'landscaping/dripping-springs': {
    heading: 'Native and Water-Wise Landscaping in Dripping Springs',
    body: 'Dripping Springs lots in Belterra, Caliterra, Headwaters, and Howard Ranch are often larger, with native plantings and natural areas alongside the lawn, and water-wise design is a priority here. We plant native, drought-tolerant varieties like Salvia greggii, Mexican Feather Grass, and Yaupon Holly, mulch deep to hold moisture in thin Hill Country soil, and build dry creek beds and stone walkways that fit the rugged terrain. A front-yard refresh here means beds that look good year-round without constant watering.',
  },
  'landscaping/hutto': {
    heading: 'Landscaping New Hutto Yards from the Ground Up',
    body: 'Hutto is one of the fastest-growing cities in Williamson County, and many of its yards in Star Ranch, Legends of Hutto, and Riverwalk are new lots that need a full landscape from bare dirt. We plant native, drought-tolerant varieties suited to Williamson County clay, mulch deep to hold summer moisture, and add edging, walkways, and dry creek beds with proper drainage. Freshly established turf and new beds need a steady routine to root in, so we set up a planting plan that grows in with the neighborhood.',
  },
  'landscaping/taylor': {
    heading: 'Landscaping Taylor Yards, New and Established',
    body: 'Taylor yards split two ways: new lots in Taylor Ranch and Heritage Oaks that need a full landscape from bare dirt, and established homes near the downtown square and Murphy Park that need beds refreshed and aging plantings replaced. We plant native, drought-tolerant varieties for Taylor\'s Blackland Prairie clay, mulch deep to hold summer moisture, and add walkways, edging, and dry creek beds with proper drainage. As the city grows with the Samsung plant, a front-yard refresh is one of the fastest ways to lift a home\'s curb appeal.',
  },
  'make-ready-services/leander': {
    heading: 'Rental Make-Ready Services in Leander',
    body: 'Leander rentals turn over steadily as the city grows, and landlords and property managers here usually need the same thing: a crew that can clean, haul, touch up, and tidy the exterior on a tight schedule between tenants. We deep clean kitchens and baths, clear leftover furniture and debris, handle minor touch-ups, and freshen the yard and entry so the home shows well. Travisso, Crystal Falls, and Bryson see regular turnover, and we can take on single units or several at once when the dates line up.',
  },
  'make-ready-services/bee-cave': {
    heading: 'Make-Ready Services for Bee Cave Rentals',
    body: 'Bee Cave rentals near Falconhead, Spanish Oaks, and Sweetwater are larger homes, so a make-ready here is a bigger job: a deep clean through multiple baths, haul-off of leftover items, touch-ups on walls and trim, and exterior work to bring the yard and entry back to showing condition. We work from your checklist or build the scope together, and we confirm timing up front so the unit is ready on the date you need. Send the property details and target date and we will respond within 24 hours.',
  },
  'make-ready-services/west-lake-hills': {
    heading: 'Rental Make-Ready in West Lake Hills',
    body: 'West Lake Hills rentals in Rollingwood and Davenport Ranch are high-end homes, and a make-ready here means careful, detail-oriented work: a deep clean of kitchens and baths, haul-off of what was left behind, touch-ups on scuffed walls and trim, and a yard tidy so the first showing lands well. Steep lots and multi-level layouts take extra care with stairs and entries. We work from your checklist, confirm the scope and date up front, and respond within 24 hours so you can lock in the next lease without a gap.',
  },
  'make-ready-services/lakeway': {
    heading: 'Make-Ready Services for Lakeway Rentals',
    body: 'Lakeway rentals in Rough Hollow, Serene Hills, and Flintrock Falls are larger homes, so a make-ready here covers a deep clean through multiple baths, haul-off of leftover furniture and debris, touch-ups on walls and trim, and exterior work to bring the yard, patio, and entry back to showing condition. We take your checklist or build the scope with you, confirm the date up front, and work through single units or several properties when the schedule allows. Send the property details and target date and we will respond within 24 hours.',
  },
  'make-ready-services/dripping-springs': {
    heading: 'Dripping Springs Rental Make-Ready, On Schedule',
    body: 'Dripping Springs rentals in Belterra, Caliterra, and Headwaters sit on larger lots, so a make-ready here means a deep clean of kitchens and baths, haul-off of what was left behind, touch-ups on scuffed walls and trim, and a yard tidy across more ground than a suburban lot. We work from your checklist, confirm the scope and date up front, and respond within 24 hours so you can lock in the next lease without a gap. Ranch-style layouts and guest houses add rooms, so share details when you reach out.',
  },
  'make-ready-services/hutto': {
    heading: 'Make-Ready Services for Hutto Rentals',
    body: 'Hutto\'s fast growth means constant rental turnover, with new tenants moving into Star Ranch, Legends of Hutto, and Riverwalk, and landlords needing units refreshed between residents. A make-ready here usually means a deep clean of kitchens and baths, haul-off of what was left behind, touch-ups on scuffed walls and trim, and a yard tidy so the first showing lands well. We work from your checklist, confirm the scope and date up front, and respond within 24 hours so you can lock in the next lease without a gap.',
  },
  'make-ready-services/taylor': {
    heading: 'Rental Make-Ready Services in Taylor',
    body: 'Taylor rentals near the downtown square, Murphy Park, and the developments in Taylor Ranch and Heritage Oaks are turning over steadily as the city grows with the Samsung plant. A make-ready here means a deep clean of kitchens and baths, haul-off of what was left behind, touch-ups on scuffed walls and trim, and a yard tidy so the first showing lands well. We work from your checklist, confirm the scope and date up front, and respond within 24 hours so you can lock in the next lease without a gap.',
  },
  'tenant-turnover-services/austin': {
    heading: 'Tenant Turnover Cleans and Make-Ready for Austin Rentals',
    body: 'Austin rentals turn over, and a tenant turnover here means moving fast without cutting corners: a deep clean of kitchens and baths, haul-off of furniture and debris, touch-ups on walls, and a yard and entry tidy so the unit shows well. We work from your checklist or build the scope with you, and we handle single and multi-unit turnovers across the city, from East Austin and Mueller to Circle C and Hyde Park. Send the property details and target date and we will respond within 24 hours to discuss it.',
  },
  'tenant-turnover-services/round-rock': {
    heading: 'Tenant Turnover Services for Round Rock Rentals',
    body: 'Round Rock rentals in Teravista, Forest Creek, Paloma Lake, and Sonoma turn over, and managers here need a crew that can clean, haul, and tidy on a tight schedule between tenants. A turnover here means a deep clean of kitchens and baths, clearing furniture and debris, touch-ups on walls and trim, and freshening the yard and entry so the home shows well. We take single units or several at once when the dates line up, and we confirm timing upfront so the unit is ready on the date you need.',
  },
  'tenant-turnover-services/cedar-park': {
    heading: 'Tenant Turnover Services for Cedar Park Rentals',
    body: 'Cedar Park rentals in Buttercup Creek, Twin Creeks, and the Ranch at Brushy Creek are larger homes, so a turnover here is a bigger job: a deep clean through multiple baths, haul-off of items, touch-ups on walls and trim, and exterior work to bring the yard and entry back to showing condition. We work from your checklist or build the scope together, and we confirm timing up front so the unit is ready on the date you need. Send details and target date and we will respond within 24 hours.',
  },
  'tenant-turnover-services/georgetown': {
    heading: 'Tenant Turnover Services in Georgetown',
    body: 'Georgetown\'s growth means constant rental turnover, with new tenants moving into Wolf Ranch and Berry Creek, and Sun City owners needing a unit refreshed between residents. A turnover here usually means a deep clean of kitchens and baths, haul-off of what was left behind, touch-ups on scuffed walls and trim, and a yard tidy so the first showing lands well. We work from your checklist, confirm the scope and date up front, and respond within 24 hours so you can lock in the next lease without a gap.',
  },
  'tenant-turnover-services/pflugerville': {
    heading: 'Tenant Turnover Services for Pflugerville Rentals',
    body: 'Pflugerville landlords in Blackhawk, Falcon Pointe, Avalon, and Heatherwilde often juggle several turnovers at once, and a turnover crew has to keep pace, deep cleaning kitchens and baths, hauling off leftover furniture and debris, touching up walls and trim, and tidying the yard and entry. We take your checklist or build the scope with you, confirm the date up front, and work through single units or multiple properties when the schedule allows. Send the property details and target date and we will respond within 24 hours.',
  },
  'tenant-turnover-services/leander': {
    heading: 'Tenant Turnover Services for Leander Rentals',
    body: 'Leander rentals in Travisso, Crystal Falls, and Bryson turn over as it grows, and managers here need a crew that can clean, haul, and tidy on a tight schedule between tenants. A turnover here means a deep clean of kitchens and baths, clearing furniture and debris, touch-ups on walls and trim, and freshening the yard and entry so the home shows well. We take single units or several at once when the dates line up, and we confirm timing upfront so the unit is ready on the date you need.',
  },
  'tenant-turnover-services/bee-cave': {
    heading: 'Tenant Turnover Services for Bee Cave Rentals',
    body: 'Bee Cave rentals near Falconhead, Spanish Oaks, and Sweetwater are larger homes, so a turnover here is a bigger job: a deep clean through multiple baths, haul-off of items, touch-ups on walls and trim, and exterior work to bring the yard and entry back to showing condition. We work from your checklist or build the scope together, and we confirm timing up front so the unit is ready on the date you need. Send details and target date and we will respond within 24 hours.',
  },
  'tenant-turnover-services/west-lake-hills': {
    heading: 'Tenant Turnover Services in West Lake Hills',
    body: 'West Lake Hills rentals in Rollingwood and Davenport Ranch are high-end homes, and a turnover here means careful, detail-oriented work: a deep clean of kitchens and baths, haul-off of what was left behind, touch-ups on scuffed walls and trim, and a yard tidy so the first showing lands well. Steep lots and multi-level layouts take extra care with stairs and entries. We work from your checklist, confirm the scope and date up front, and respond within 24 hours so you can lock in the next lease without a gap.',
  },
  'tenant-turnover-services/lakeway': {
    heading: 'Tenant Turnover Services for Lakeway Rentals',
    body: 'Lakeway rentals in Rough Hollow, Serene Hills, and Flintrock Falls are larger homes, so a turnover here covers a deep clean through multiple baths, haul-off of leftover furniture and debris, touch-ups on walls and trim, and exterior work to bring the yard, patio, and entry back to showing condition. We take your checklist or build the scope with you, confirm the date up front, and work through single units or several properties when the schedule allows. Send the property details and target date and we will respond within 24 hours.',
  },
  'tenant-turnover-services/dripping-springs': {
    heading: 'Tenant Turnover Services in Dripping Springs',
    body: 'Dripping Springs rentals in Belterra, Caliterra, and Headwaters sit on larger lots, so a turnover here means a deep clean of kitchens and baths, haul-off of what was left behind, touch-ups on scuffed walls and trim, and a yard tidy across more ground than a suburban lot. We work from your checklist, confirm the scope and date up front, and respond within 24 hours so you can lock in the next lease without a gap. Ranch-style layouts and guest houses add rooms, so share the details when you reach out.',
  },
  'tenant-turnover-services/hutto': {
    heading: 'Tenant Turnover Services for Hutto Rentals',
    body: 'Hutto\'s fast growth means constant rental turnover, with new tenants moving into Star Ranch, Legends of Hutto, and Riverwalk, and landlords needing units refreshed between residents. A turnover here usually means a deep clean of kitchens and baths, haul-off of what was left behind, touch-ups on scuffed walls and trim, and a yard tidy so the first showing lands well. We work from your checklist, confirm the scope and date up front, and respond within 24 hours so you can lock in the next lease without a gap.',
  },
  'tenant-turnover-services/taylor': {
    heading: 'Tenant Turnover Services for Taylor Rentals',
    body: 'Taylor rentals near the downtown square, Murphy Park, and the developments in Taylor Ranch and Heritage Oaks are turning over as the city grows with the Samsung plant. A turnover here means a deep clean of kitchens and baths, haul-off of what was left behind, touch-ups on scuffed walls and trim, and a yard tidy so the first showing lands well. We work from your checklist, confirm the scope and date up front, and respond within 24 hours so you can lock in the next lease without a gap.',
  },
  'fertilization/austin': {
    heading: 'Lawn Fertilization for Austin Grass, Timed to the Season',
    body: 'Austin lawns need feeding on a schedule that matches the grass and the season: Bermuda and Zoysia green up with spring applications, while St. Augustine needs steady nutrition to stay thick through the heat. We apply fertilizer timed to local growth, with weed control where needed, adjusting for sun, shade, and soil the way each lot falls. Most Austin lawns do best with applications in spring and summer, then in fall to carry the turf through winter. Share your grass type and lawn concerns and we will discuss product options.',
  },
  'fertilization/round-rock': {
    heading: 'Lawn Fertilization for Round Rock Lawns on Clay Soil',
    body: 'Round Rock lawns sit on Blackland Prairie clay that holds water and bakes hard in summer, so feeding has to work with the soil, not against it. We time fertilizer to the grass: Bermuda and St. Augustine green up with spring and summer applications, paired with weed control where needed, adjusting for sun, shade, and drainage. Round Rock lawns do best with spring and summer feeding, then a fall application to carry the turf through winter. Share your grass type and past treatments and we will discuss product options.',
  },
  'fertilization/cedar-park': {
    heading: 'Fertilization for Cedar Park Lawns in Hill Country Soil',
    body: 'Cedar Park lawns grow in a Hill Country mix of limestone and clay that drains fast and dries out in heat, so feeding has to help the grass hold moisture and stay thick. We time fertilizer to the grass: St. Augustine in the shade of the oaks, Bermuda in the full-sun spots, paired with weed control where needed. Lawns do best with spring and summer applications, then a fall feeding to carry the turf through the cooler months. Share your grass type and concerns and we will discuss product options.',
  },
  'fertilization/georgetown': {
    heading: 'Lawn Fertilization for Georgetown Lawns, New and Established',
    body: 'Georgetown has a mix of established lawns and newly laid turf in its neighborhoods, and the two need different feeding: new grass needs a steady program to root in, while older lawns need nutrition to stay thick. We time fertilizer to Bermuda and St. Augustine on the area\'s clay and limestone soils, with weed control where needed, adjusting for sun and shade. Georgetown lawns do best with spring and summer applications, then a fall feeding. Share your grass type and past treatments and we will discuss product options.',
  },
  'fertilization/pflugerville': {
    heading: 'Fertilization for Pflugerville Lawns on Clay and Sandy Loam',
    body: 'Pflugerville lawns sit on a mix of Blackland Prairie clay and sandy loam, so one street can hold water while the next dries out. We feed to the grass and the conditions on each property rather than a fixed pattern. Bermuda and St. Augustine are the common grasses here, and both do best with spring and summer applications, then a fall feeding to carry the turf through winter, with weed control where needed. Share your grass type, lawn concerns, and past treatments, and we will discuss product options and instructions.',
  },
  'fertilization/leander': {
    heading: 'Lawn Fertilization for Leander Lawns on the Hill Country Edge',
    body: 'Leander sits on the edge of the Hill Country, where thin, rocky soil dries fast and cedar shade changes what grows where: St. Augustine handles the shade while Bermuda takes the open sun. We time fertilizer to the grass, with spring and summer applications to green up the turf and a fall feeding to carry it through winter, plus weed control where needed. Steady feeding helps thin-soil lawns hold up through summer heat without constant watering. Share your grass type and past treatments and we will discuss product options.',
  },
  'fertilization/bee-cave': {
    heading: 'Fertilization for Bee Cave Lawns in Thin Hill Country Soil',
    body: 'Bee Cave lawns grow in thin limestone soil that dries in the summer heat, so feeding has to help the grass hold moisture and stay thick when water is scarce. St. Augustine thrives in the shade of the area\'s oaks while Bermuda covers the sunny slopes, and both do best with spring and summer applications, then a fall feeding to carry the turf through the cooler months. Larger lots here pair fertilization with a steady mowing schedule. Share your grass type and lawn concerns and we will discuss product options.',
  },
  'fertilization/west-lake-hills': {
    heading: 'Lawn Fertilization for West Lake Hills Shaded Lawns',
    body: 'West Lake Hills lots are steep and shaded by mature oaks, so the grass here is St. Augustine or shade-tolerant Zoysia rather than sun-loving Bermuda, and feeding has to match the shade. We time fertilizer to the grass, with spring and summer applications to keep shaded turf thick and a fall feeding to carry it through winter, plus weed control where needed. Oak leaf litter and slope runoff mean careful, even application matters. Share your grass type and lawn concerns and we will discuss product options.',
  },
  'fertilization/lakeway': {
    heading: 'Fertilization for Lakeway Lawns Around Oaks and Hill Country Terrain',
    body: 'Lakeway properties pair large lots with mature oaks and Hill Country terrain, so lawns here are a mix of sun and shade: Bermuda grows in the open while St. Augustine covers the ground under the trees. We time fertilizer to the grass, with spring and summer applications and a fall feeding to carry the turf through winter, plus weed control where needed, adjusting for sun, shade, and thin rocky soil. Steady feeding keeps lawns thick through summer. Share your grass type and past treatments and we will discuss product options.',
  },
  'fertilization/dripping-springs': {
    heading: 'Water-Wise Lawn Fertilization in Dripping Springs',
    body: 'Dripping Springs lots are often larger, with native plantings and natural areas alongside the lawn, and the thin Hill Country soil means feeding has to work with water-wise care. We time fertilizer to Bermuda and native grasses that handle hot, dry summers, with spring and summer applications and a fall feeding, plus weed control where needed. Steady, well-timed feeding helps the lawn stay thick without heavy watering, which matters where water conservation is a priority. Share your grass type and lawn concerns and we will discuss product options.',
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
