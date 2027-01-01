// SEO-rich content: service area zip codes & detailed service content
import paintingServices from './data/paintingServices.json';

export const SERVICE_AREAS_DETAIL = {
  'austin': {
    name: 'Austin',
    fullName: 'Austin, TX',
    intro: 'Maintain It Bandits LLC offers lawn care, landscaping, cleaning, and property maintenance in Austin and nearby communities. Share your property location and project details so we can discuss a quote and confirm availability.',
    landmarks: 'Whether your property is in Zilker, Circle C, Mueller, Hyde Park, or another Austin neighborhood, tell us what it needs and we can discuss the work, a quote, and availability.',
    description: 'Lawn care, landscaping, cleaning, and make-ready help across Austin \u2014 from Zilker to Circle C and Mueller. Free estimates: (512) 518-1558.',
    zips: [
      '78701','78702','78703','78704','78705','78712','78717','78719','78721','78722',
      '78723','78724','78725','78726','78727','78728','78729','78730','78731','78732',
      '78733','78734','78735','78736','78737','78738','78739','78741','78742','78744',
      '78745','78746','78747','78748','78749','78750','78751','78752','78753','78754',
      '78756','78757','78758','78759',
    ],
    neighborhoods: ['Downtown Austin','South Congress (SoCo)','East Austin','West Lake','Mueller','Hyde Park','Tarrytown','Allandale','Crestview','Circle C','Travis Heights','Barton Hills','Bouldin Creek','Zilker','Northwest Hills'],
  },
  'round-rock': {
    name: 'Round Rock',
    fullName: 'Round Rock, TX',
    intro: 'Need lawn care, landscaping, or property maintenance in Round Rock? Tell us about your property and the work you need. We can discuss lawn mowing, sod installation, or a landscape refresh and confirm the scope and availability for your location.',
    landmarks: 'If your property is near Old Settlers Park, Dell Diamond, Kalahari Resort, the Brushy Creek corridor, or another part of Round Rock, share its location when requesting a quote so we can confirm availability.',
    description: 'Weekly mowing, sod, and landscape refreshes for Round Rock homes near Brushy Creek, Teravista, and Forest Creek. Free estimates.',
    zips: ['78664','78665','78681','78680','78682','78683'],
    neighborhoods: ['Teravista','Forest Creek','Brushy Creek','Paloma Lake','Sonoma','Vista Oaks','Mayfield Ranch','Behrens Ranch'],
  },
  'cedar-park': {
    name: 'Cedar Park',
    fullName: 'Cedar Park, TX',
    intro: 'Cedar Park homeowners expect a high standard, and we deliver it. We provide lawn mowing, landscaping design, sod installation, weed control, and complete property maintenance throughout Cedar Park. The area\'s Hill Country-influenced soil and hot summers require a specific approach to lawn care - and our team has the local experience to get it right every time.',
    landmarks: 'From Buttercup Creek and Twin Creeks to the Ranch at Brushy Creek and Cypress Canyon, we service Cedar Park neighborhoods that demand quality. We are familiar with the limestone and clay soil mix common in this area and always recommend the right grass variety and fertilization program to match.',
    description: 'Hill Country soil and hot summers take a specific touch. We mow, fertilize, and maintain Cedar Park lawns in Buttercup Creek, Twin Creeks, and beyond.',
    zips: ['78613','78630'],
    neighborhoods: ['Buttercup Creek','Cypress Canyon','Twin Creeks','Anderson Mill West','Ranch at Brushy Creek','Cedar Park Town Center'],
  },
  'georgetown': {
    name: 'Georgetown',
    fullName: 'Georgetown, TX',
    intro: 'Georgetown is one of the fastest-growing cities in Texas and we are proud to serve its expanding community of homeowners. From the historic downtown square neighborhood to the massive Sun City retirement community and the newer Wolf Ranch and Parkside developments, Maintain It Bandits LLC provides lawn care, landscaping, and property maintenance services throughout Georgetown.',
    landmarks: 'Georgetown\'s growth means a lot of newly established lawns that need the right care from the start. We help new homeowners set up proper mowing schedules, fertilization programs, and weed control plans that work with Georgetown\'s soil and climate. Sun City residents in particular appreciate our reliable scheduling and professional communication.',
    description: 'New lawns, Sun City schedules, and full property care across Georgetown \u2014 from the historic square to Wolf Ranch. Reliable crews, free estimates.',
    zips: ['78626','78627','78628','78633'],
    neighborhoods: ['Sun City','Wolf Ranch','Berry Creek','Cimarron Hills','Crystal Falls','Madison Oaks'],
  },
  'pflugerville': {
    name: 'Pflugerville',
    fullName: 'Pflugerville, TX',
    intro: 'Pflugerville is a tight-knit community with a lot of pride in home appearance - and our crew reflects that standard on every visit. We provide weekly and bi-weekly lawn mowing, weed control, mulching, sod installation, and full property maintenance across Pflugerville. Our crews know the Pflugerville neighborhoods and can often schedule faster than larger companies.',
    landmarks: 'We serve properties throughout Blackhawk, Falcon Pointe, Avalon, Heatherwilde, and Sorento. Pflugerville\'s mix of clay and sandy loam soil means lawn care needs vary by neighborhood - our team assesses each property individually and recommends the right approach rather than a one-size-fits-all plan.',
    description: 'Weekly and bi-weekly mowing, weed control, and mulching for Pflugerville \u2014 Blackhawk, Falcon Pointe, Avalon, and more. Fast scheduling, free estimates.',
    zips: ['78660','78691'],
    neighborhoods: ['Blackhawk','Falcon Pointe','Avalon','Highland Park','Heatherwilde','Sorento'],
  },
  'leander': {
    name: 'Leander',
    fullName: 'Leander, TX',
    intro: 'Leander has grown from a small railroad town into one of the most desirable communities in Central Texas, and we have grown alongside it. We provide complete lawn and property services to Leander homeowners across all price points - from weekly mowing for starter homes to full landscape design and installation for custom Hill Country estates.',
    landmarks: 'We regularly work in Travisso, Crystal Falls, Bryson, and Mason Hills. Leander\'s location on the edge of the Hill Country means many properties have rocky terrain, cedar trees, and native grasses that require a different touch than a standard suburban lawn. Our team is comfortable with all of it.',
    description: 'From starter-home mowing to Hill Country estate landscapes in Travisso and Crystal Falls \u2014 complete lawn and property care across Leander, TX.',
    zips: ['78641','78645','78646'],
    neighborhoods: ['Travisso','Crystal Falls','Bryson','Mason Hills','Caughfield','Larkspur'],
  },
  'bee-cave': {
    name: 'Bee Cave',
    fullName: 'Bee Cave, TX',
    intro: 'Bee Cave properties set a high bar, and Maintain It Bandits LLC meets it. We provide premium lawn care, landscape design, hardscaping, flower bed installation, and complete property maintenance for Bee Cave homeowners. Many Bee Cave estates have larger lots, Hill Country terrain, and custom landscapes that require experienced crews and attention to detail.',
    landmarks: 'We service properties near the Hill Country Galleria, Falconhead, Spanish Oaks, Ladera, and Sweetwater. Bee Cave\'s proximity to Lake Travis and its Hill Country setting means we frequently work with drought-tolerant native plantings, decomposed granite pathways, and high-end landscape features. We treat every property here with the care it deserves.',
    description: 'Premium lawn care and landscape design for Bee Cave estates near Falconhead, Spanish Oaks, and the Hill Country Galleria. Detail-obsessed crews.',
    zips: ['78738'],
    neighborhoods: ['Falconhead','Spanish Oaks','Ladera','Sweetwater','Lake Pointe','Uplands'],
  },
  'west-lake-hills': {
    name: 'West Lake Hills',
    fullName: 'West Lake Hills, TX',
    intro: 'West Lake Hills is one of the most prestigious communities in the Austin metro, and our services reflect that standard. Maintain It Bandits LLC delivers precise, detail-oriented lawn care and landscape maintenance for West Lake Hills homeowners who expect nothing less than perfection. From weekly mowing to full landscape overhauls, we bring the same professionalism to every property.',
    landmarks: 'Properties in West Lake Hills often have steep terrain, mature oak trees, natural areas, and high-end landscape features that require careful handling. We are experienced working around these conditions and take extra care with every visit. Our crews are respectful, punctual, and professional - because that is the standard in this community.',
    description: 'Precise, detail-oriented lawn care for West Lake Hills \u2014 steep terrain, mature oaks, and high-end landscapes handled with care. Free estimates.',
    zips: ['78746'],
    neighborhoods: ['Rollingwood','Westlake Hills','Davenport Ranch','Pemberton Heights'],
  },
  'lakeway': {
    name: 'Lakeway',
    fullName: 'Lakeway, TX',
    intro: 'Lakeway homeowners enjoy some of the most beautiful properties in Central Texas - and we help keep them that way. Maintain It Bandits LLC provides professional lawn mowing, sod installation, landscape design, and full property maintenance services throughout Lakeway. Many Lakeway properties back up to Lake Travis or enjoy Hill Country views that make curb appeal especially important.',
    landmarks: 'We service Rough Hollow, Serene Hills, Flintrock Falls, Lakeway Highlands, and surrounding communities. Lakeway\'s terrain, large oak trees, and custom landscapes require crews with real experience - not just anyone with a mower. We bring the expertise and equipment to handle every property correctly.',
    description: 'Lake Travis views deserve sharp curb appeal. Mowing, sod, and landscape design for Lakeway homes in Rough Hollow, Serene Hills, and Flintrock Falls.',
    zips: ['78734','78738'],
    neighborhoods: ['Lakeway','Rough Hollow','Serene Hills','Flintrock Falls','Lakeway Highlands'],
  },
  'dripping-springs': {
    name: 'Dripping Springs',
    fullName: 'Dripping Springs, TX',
    intro: 'Dripping Springs is known as the Gateway to the Hill Country, and the properties here reflect that rugged beauty. Lots are often larger, landscapes frequently incorporate native plants and natural areas, and water-wise design is a priority. Maintain It Bandits LLC understands the Dripping Springs aesthetic and provides lawn care and landscaping services that work with - not against - the natural Hill Country environment.',
    landmarks: 'We serve Belterra, Caliterra, Headwaters, Howard Ranch, and surrounding communities. Dripping Springs properties often have significant land to manage, unique terrain challenges, and an appreciation for native Texas plants. We bring knowledge of local soil conditions, appropriate grass varieties, and low-water landscaping solutions that Dripping Springs homeowners expect.',
    description: 'Water-wise lawn care and native-plant landscaping for Dripping Springs \u2014 Belterra, Caliterra, Headwaters, and the wider Hill Country. Free estimates.',
    zips: ['78620'],
    neighborhoods: ['Belterra','Caliterra','Howard Ranch','Headwaters','Sunset Canyon','Big Sky Ranch'],
  },
  'hutto': {
    name: 'Hutto',
    fullName: 'Hutto, TX',
    intro: 'Hutto is one of the fastest-growing cities in Williamson County and Maintain It Bandits LLC is proud to serve its growing community of homeowners. From the newer subdivisions off Limmer Loop to established neighborhoods near downtown Hutto, we provide professional lawn care, landscaping, junk haul-off, pressure washing, and property maintenance throughout the city.',
    landmarks: 'We service properties throughout Hutto near the Hutto Community Park, Star Ranch Golf Club, and the rapidly expanding neighborhoods along SH-130. Hutto\'s newer developments often have freshly established lawns that need the right fertilization and mowing programs to thrive in Williamson County soil.',
    description: 'Fast-growing Hutto needs lawns that keep up. Mowing, fertilization, pressure washing, and haul-off for Star Ranch, Riverwalk, and new builds off SH-130.',
    zips: ['78634'],
    neighborhoods: ['Star Ranch','Legends of Hutto','Riverwalk','Hutto Highlands','Carmel Creek','Enclave at Hutto'],
  },
  'taylor': {
    name: 'Taylor',
    fullName: 'Taylor, TX',
    intro: 'Taylor is experiencing a massive growth surge thanks to the Samsung semiconductor plant and surrounding development, and Maintain It Bandits LLC is ready to serve the wave of new homeowners moving into the area. We provide lawn mowing, landscaping, sod installation, pressure washing, and junk haul-off throughout Taylor TX.',
    landmarks: 'We serve properties across Taylor near the historic downtown square, Murphy Park, and the new residential developments being built throughout the city. Taylor\'s rapid growth means many new lawns need establishment programs - sod installation, fertilization, and proper mowing schedules from the start.',
    description: 'New Taylor homeowners \u2014 get your lawn established right. Sod, fertilization, mowing, and pressure washing near downtown, Murphy Park, and new developments.',
    zips: ['76574'],
    neighborhoods: ['Taylor Ranch','Mallard Park','Heritage Oaks','Legends of Taylor','Downtown Taylor','Mustang Creek Estates'],
  },
};

export const SERVICE_SEO = {
  'interior-painting': paintingServices['interior-painting'].seo,
  'exterior-painting': paintingServices['exterior-painting'].seo,
  'lawn-mowing': {
    metaTitle: 'Lawn Mowing Austin TX | Maintain It Bandits LLC',
    metaDesc: 'Professional lawn mowing in Austin TX — weekly and bi-weekly schedules, precise edging and premium equipment. Licensed & insured. Free estimates.',
    keywords: 'lawn mowing Austin TX, weekly lawn service Austin, lawn maintenance Austin, lawn care company Austin',
    longContent: [
      {
        heading: 'Austin\u2019s Trusted Lawn Mowing Service',
        body: 'Maintain It Bandits LLC offers lawn mowing and maintenance in Austin and nearby communities. Tell us about your property, your preferred schedule, and the work needed to discuss a quote and availability.',
      },
      {
        heading: 'What Makes Our Lawn Mowing Different',
        body: 'Lawn needs vary with grass type, weather and growth. Tell us about your property and preferred schedule; mowing, trimming, edging and cleanup can be discussed as part of the quote.',
      },
      {
        heading: 'Choosing Between Weekly and Bi-Weekly Mowing',
        body: 'Most Austin lawns benefit from weekly mowing from March through October when growth is strongest. Bi-weekly service works well during cooler months and for slower-growing varieties. We\u2019ll recommend the right schedule based on your grass type, watering pattern, sun exposure, and goals \u2014 and you can adjust any time.',
      },
      {
        heading: 'What Affects Your Mowing Quote',
        body: 'A mowing quote depends on the property, not a flat rate. The size of the turf (not the lot), the height and condition of the grass, slopes, narrow gates and obstacles, what is included in the visit, and how often we come all shape the number. Share the address and a photo of the yard and we will discuss a quote for your property.',
      },
      {
        heading: 'Mowing Heights by Grass Type',
        body: 'We cut to the height your grass wants, not a single setting: Bermuda at 1–2 inches, St. Augustine at 2.5–3.5 inches, and Zoysia at 1.5–2.5 inches. Cutting too short stresses the lawn and invites weeds; cutting at the right height keeps it dense and healthy through the Austin summer.',
      },
      {
        heading: 'Weekly, Bi-Weekly, or One-Time',
        body: 'Weekly service keeps the grass at a steady height, so each visit is quick and the lawn always looks finished. Biweekly visits cost more per visit, because two weeks of Central Texas growth means longer grass and more work each time. One-time visits — an overgrown yard, a pre-listing cleanup, a first cut after a vacancy — are priced on the condition of the property when we see it. Weekly is the best value per cut; biweekly is the best value if you would rather stretch the budget between visits.',
      },
      {
        heading: 'Service Areas for Lawn Mowing',
        body: 'We provide weekly and bi-weekly lawn mowing throughout the Austin metro area, including Austin ({CITY_ZIPS}), {OTHER_CITIES}, and nearby communities, generally within about 50 miles of Austin.',
      },
    ],
    faqs: [
      { q: 'How often should I mow my Austin lawn?', a: 'During peak growing season (April\u2013September), most Austin lawns need weekly mowing. In cooler months, bi-weekly is usually sufficient.' },
      { q: 'What mowing height do you use for St. Augustine?', a: 'St. Augustine is cut at 2.5–3.5 inches, taller in shade and summer heat. Bermuda is cut at 1–2 inches and Zoysia at 1.5–2.5 inches.' },
      { q: 'Do you bag the clippings or mulch them?', a: 'We typically mulch clippings to return nutrients to your lawn, but we can bag if you prefer or if growth is excessive.' },
      { q: 'Are you licensed and insured?', a: 'Yes \u2014 Maintain It Bandits LLC is fully licensed and insured to protect your property and our crew.' },
      { q: 'How much does lawn mowing cost in Austin?', a: 'There is no flat rate — price depends on turf size (not lot size), grass height and condition, slopes and gate access, what is included in the visit, and frequency. Weekly service is the best value per cut; bi-weekly costs more per visit because of two weeks of growth. Share your address and a yard photo for a quote: (512) 518-1558.' },
      { q: 'Do you offer one-time mowing for overgrown yards?', a: 'Yes. One-time cuts for overgrown yards, pre-listing cleanups, and first cuts after a vacancy are priced on the condition of the property when we see it. Tall growth is cut down in passes, not scalped in one pass.' },
    ],
  },
  'landscaping': {
    metaTitle: 'Landscaping Austin TX | Maintain It Bandits LLC',
    metaDesc: 'Custom landscaping in Austin TX. Garden bed design, mulching, hardscaping, and native plant installation. Transform your outdoor space. Free estimates.',
    keywords: 'landscaping Austin TX, landscape design Austin, hardscaping Austin, garden bed installation Austin',
    longContent: [
      { heading: 'Custom Landscape Design for Austin Homes', body: 'From small front-yard refreshes to complete backyard transformations, our landscape designers create outdoor spaces that look beautiful, work with the Austin climate, and increase your property value. We specialize in native and drought-tolerant plants that thrive in Central Texas soil.' },
      { heading: 'Hardscaping & Outdoor Living', body: 'Patios, walkways, retaining walls, dry creek beds, fire pits, and stonework \u2014 we build hardscape features that complement your landscape and extend your living space. All installs are built to last, with proper drainage and prep work.' },
      { heading: 'Garden Beds, Mulching & Edging', body: 'Fresh mulch every season protects roots, retains moisture, and dramatically improves curb appeal. We install premium hardwood, cedar, or dyed mulch and create crisp edges between beds and turf.' },
      { heading: 'Native Plant Expertise', body: 'We design with Texas-tough plants like Salvia greggii, Mexican Feather Grass, Mountain Laurel, Yaupon Holly, and Lantana \u2014 plants that look gorgeous and won\u2019t demand constant water or replacement.' },
    ],
    faqs: [
      { q: 'How long does a landscape install take?', a: 'Timing depends on the size, site conditions, materials and agreed scope. Share your target date when requesting an estimate.' },
      { q: 'Do you offer landscape design plans?', a: 'Yes \u2014 we provide design consultations and detailed plans so you know exactly what your finished landscape will look like.' },
      { q: 'Can you work with my existing irrigation?', a: 'Absolutely. We design around existing irrigation and can recommend updates if needed.' },
    ],
  },
  'fertilization': {
    metaTitle: 'Lawn Fertilization Austin TX | Maintain It Bandits LLC',
    metaDesc: 'Seasonal fertilization & weed control programs for Austin TX lawns. Pre-emergent, post-emergent, and custom feeding plans. Free estimates.',
    keywords: 'lawn fertilization Austin, weed control Austin TX, lawn treatment Austin, fertilizer company Austin',
    longContent: [
      { heading: 'Custom Fertilization Programs for Central Texas', body: 'A healthy Austin lawn requires more than just water and [mowing](/services/lawn-mowing). Our seasonal fertilization programs are designed specifically for St. Augustine, Bermuda, and Zoysia grasses in Central Texas \u2014 delivering the right nutrients at the right times. [Request a free estimate](/contact) and we will build the program around your grass, soil, and sun.' },
      { heading: 'When to Fertilize in Central Texas', body: 'Feed a lawn while it is growing. In Central Texas that usually means a first feeding in spring, once the grass has greened up and been mowed twice \u2014 typically late March or April \u2014 a summer feeding while the grass is actively growing, and a fall feeding in September or October to help roots going into winter. Texas A&M AgriLife Extension guidance puts the last nitrogen no later than six weeks before the expected first frost \u2014 in Central Texas that usually means by mid-October. Do not fertilize dormant winter grass \u2014 it cannot use the nutrients, and they can wash away in winter rain. The right schedule depends on the grass type, soil and weather, so discuss timing for your lawn before setting a plan \u2014 and see our [year-round lawn care calendar](/guides/austin-lawn-care-calendar.html) for the seasonal sequence.' },
      { heading: 'Feeding by Grass: St. Augustine, Bermuda, and Zoysia', body: 'St. Augustine is the most common Austin grass and a moderate feeder: a spring feeding once it is green and growing, a light summer feeding, and a fall feeding in September or early October to build roots for winter. Go easy in summer heat \u2014 heavy summer feeding can push weak, leggy growth. Bermuda is the hungriest of the three: it takes a spring feeding as it greens up, feedings through the summer while it grows hard, and a fall feeding by mid-October. Zoysia is the lightest feeder of the three: a spring and a fall feeding are usually enough, with a light summer feeding only if the lawn looks thin. A newly laid lawn is different \u2014 fresh sod needs its own establishment care, so see [sod installation](/services/sod-installation) if your lawn is new. Exact products and amounts always follow the grass, a soil test, and the product label.' },
      { heading: 'Pre-Emergent & Post-Emergent Weed Control', body: 'Pre-emergent products target certain weeds before they sprout, while post-emergent products target existing weeds. In Central Texas the spring pre-emergent window is late February to early March, before the soil holds around 55\u00b0F and crabgrass starts to sprout, and the fall window is late September to early October, as the soil cools and winter weeds get going. Suitability depends on the grass, weed and product label. Discuss options for your lawn.' },
      { heading: 'Common Austin Weeds', body: 'Crabgrass, dallisgrass, nutsedge, clover and henbit are common Austin lawn weeds. Pre-emergent products target certain weeds before they sprout \u2014 timing matters, and a missed window means waiting for the next season. Post-emergent products target weeds that are already growing. Suitability depends on the grass, the weed and the product label, so discuss options for your lawn rather than treating on a fixed schedule.' },
      { heading: 'Soil Testing & Customization', body: 'Austin soil varies dramatically from neighborhood to neighborhood. We can test soil pH and nutrient levels to ensure our applications are tuned to your specific lawn. Healthy soil is the base for everything else in the yard \u2014 it is the same starting point for our [landscaping](/services/landscaping) work.' },
      { heading: 'What Affects Your Fertilization Quote', body: 'A fertilization quote depends on the lawn size, grass type and condition, weed pressure, soil test results and how many applications the plan includes. Share the approximate lawn size and your main concerns \u2014 brown patches, thin areas, weeds \u2014 and we will discuss the work and a quote. Request a quote below or call (512) 518-1558.' },
      { heading: 'Questions About Lawn Treatments', body: 'Ask about the specific product and read its label, including instructions for people, pets and pollinators. Requirements vary by treatment.' },
    ],
    faqs: [
      { q: 'How many treatments will I need each year?', a: 'Treatment frequency depends on the grass, soil, lawn condition and product. Discuss your goals and the applicable product labels before setting a schedule.' },
      { q: 'When is the best time to fertilize my Austin lawn?', a: 'While the grass is actively growing \u2014 a first feeding in spring once it has greened up and been mowed twice, typically late March or April, again in summer, and a fall feeding in September or October, with the last one by mid-October in Central Texas. Do not fertilize dormant winter grass. The exact timing depends on the grass type, soil and weather.' },
      { q: 'Can weeds be treated and the lawn fed in the same visit?', a: 'It depends on the products and the lawn. Some treatments combine feeding and weed control; others are applied separately. Discuss the plan and product labels before scheduling.' },
      { q: 'When can I let my pets back on the lawn?', a: 'Follow the specific product label and any instructions from the applicator before allowing pets or people onto treated areas. Re-entry times vary by product.' },
      { q: 'Will fertilization fix my brown lawn?', a: 'Brown patches can have several causes, including drought, disease or pests. Fertilizer is not always appropriate; discuss the conditions before choosing a treatment.' },
    ],
  },
  'sod-installation': {
    metaTitle: 'Sod Installation Austin TX | Maintain It Bandits LLC',
    metaDesc: 'Professional sod installation in Austin TX. Premium Bermuda, St. Augustine, and Zoysia varieties. Site prep included. Free estimates.',
    keywords: 'sod installation Austin TX, new sod Austin, Bermuda sod Austin, St Augustine sod, Zoysia sod Austin',
    longContent: [
      { heading: 'Instant Green Lawn with Professional Sod Installation', body: 'Whether you\u2019re starting fresh, replacing a dead lawn, or finishing new construction \u2014 we install premium sod that gives you a lush, green lawn the same day. Our team handles every step: site prep, soil amendment, sod delivery, installation, and rolling.' },
      { heading: 'Choosing the Right Sod for Austin', body: 'Bermuda thrives in full sun and high traffic. St. Augustine (Raleigh, Palmetto, Floratam) handles shade better and gives that classic Southern lawn look. Zoysia provides a fine-bladed, dense turf with great drought tolerance. We\u2019ll help you pick the right variety for your yard.' },
      { heading: 'Site Preparation Matters', body: 'A great sod install starts with great prep. We remove old grass, till and grade the soil, add quality topsoil where needed, and ensure proper drainage before laying a single piece of sod.' },
      { heading: 'Aftercare for New Sod', body: 'Ask about care for your new sod and check current watering rules with your water provider. Establishment varies with weather, grass and site conditions.' },
    ],
    faqs: [
      { q: 'How long until I can walk on new sod?', a: 'Avoid heavy traffic while roots establish. Ask your installer for guidance suited to the sod, weather and conditions on your property.' },
      { q: 'When is the best time to install sod in Austin?', a: 'Spring (March\u2013May) and fall (September\u2013October) are ideal, though we install year-round.' },
      { q: 'How much water does new sod need?', a: 'New sod needs an establishment plan suited to the weather, grass and site. Ask your installer for guidance and check current local watering rules and any applicable variances.' },
    ],
  },
  'property-maintenance': {
    metaTitle: 'Property Maintenance Austin TX | Maintain It Bandits LLC',
    metaDesc: 'Comprehensive property maintenance in Austin TX for homes and commercial properties. Seasonal cleanups, shrub trimming, leaf removal & more.',
    keywords: 'property maintenance Austin TX, property management maintenance vendors Austin, landlord maintenance services Austin, rental property maintenance Austin, commercial property maintenance Austin',
    longContent: [
      { heading: 'Complete Property Care \u2014 One Trusted Company', body: 'Why juggle 5 vendors when one team can keep your entire property in shape? Our property maintenance plans cover lawn care, landscape care, seasonal cleanups, shrub and hedge trimming, leaf removal, and storm cleanup \u2014 with consistent crews and reliable scheduling.' },
      { heading: 'Residential Property Maintenance', body: 'Routine and seasonal maintenance for Austin homeowners who want their property looking its best without lifting a finger — lawn care, beds, trimming, leaf removal, and cleanups on a schedule that fits the season.' },
      { heading: 'Commercial Property Maintenance', body: 'HOAs, multi-family, retail, and small office properties. We offer recurring maintenance contracts with punch lists, seasonal packages, a single point of contact, and reliable invoicing — one crew for the whole property, scheduled around your tenants and your calendar.' },
      { heading: 'For Landlords & Property Managers', body: 'Rental portfolios need a vendor who answers, shows up, and documents the work. We coordinate recurring maintenance around turnovers and lease dates, keep one point of contact for the whole portfolio, and provide photo documentation on request. Tell us how many doors you manage and we will discuss a maintenance plan. When a unit turns, our [make-ready services in Austin](/make-ready-turnovers) cover the full scope between tenants.' },
      { heading: 'Seasonal Cleanups', body: 'Spring cleanups to wake your landscape from winter, fall cleanups to prep beds for cooler months, and storm response when Mother Nature gets rough.' },
    ],
    faqs: [
      { q: 'Do you handle tree trimming or fence repairs?', a: 'Minor tree trimming and fence-board repairs are handled as part of a rental make-ready scope, not as standalone services. Shrub and hedge trimming is available on its own. Large or hazardous trees may require a qualified arborist.' },
      { q: 'How much does property maintenance cost in Austin?', a: 'It is quoted per property after a walkthrough — turf and bed size, visit frequency, and scope (mowing, beds, trimming, leaf removal, cleanups) set the price. Estimates are free; call (512) 518-1558.' },
      { q: 'What areas do you serve?', a: 'Austin and surrounding communities, generally within about 50 miles — including Round Rock, Cedar Park, Georgetown, Pflugerville, Leander, Hutto, Taylor, Manor, Buda, and Kyle.' },
      { q: 'Do you offer commercial contracts?', a: 'Yes \u2014 contact us for a custom maintenance proposal.' },
      { q: 'Is leaf removal included?', a: 'Yes, during fall and winter we provide leaf cleanup as part of our maintenance plans or as a one-time service.' },
    ],
  },
  'cleaning': {
    metaTitle: 'Cleaning Services Austin TX | Maintain It Bandits LLC',
    metaDesc: 'Move-in, move-out, deep cleaning and specialty cleanup in Austin TX — licensed and insured crews, free estimates for your property.',
    keywords: 'move out cleaning Austin TX, deep cleaning Austin, move in cleaning Austin, Airbnb turnover cleaning Austin, rodent cleanup Austin',
    longContent: [
      { heading: 'Move-In & Move-Out Cleaning You Can Trust', body: 'Whether you\u2019re moving into your dream home or trying to get your deposit back, our cleaning crews do the deep work \u2014 inside cabinets, inside appliances, baseboards, blinds, light fixtures, and every corner most people forget.' },
      { heading: 'Deep Cleaning for Austin Homes', body: 'Top-to-bottom cleans that include scrubbing of kitchens, bathrooms, floors, baseboards, fixtures, and high-touch surfaces.' },
      { heading: 'For Landlords & Airbnb Hosts', body: 'Between tenants, a move-out clean is the first step of every turn — we clean kitchens, bathrooms, floors, and fixtures so the unit is ready to show. For Airbnb and short-term rental hosts, we handle turnover cleans on your changeover schedule, with the same scope every time so guests walk into a consistently clean space. Need more than the clean — touch-ups, haul-off and repairs too? That is our [apartment make-ready](/make-ready-turnovers) scope.' },
      { heading: 'Rodent Droppings and Specialty Cleanup', body: 'Rodent droppings can require special precautions. Describe the affected area and conditions when you request an estimate so safety requirements, appropriate methods and the scope of work can be discussed.' },
      { heading: 'Do you clean offices and commercial spaces?', body: 'Yes \u2014 recurring [commercial cleaning](/services/commercial-cleaning) for Austin-area offices, dental and medical practices runs weekly, several nights a week, or nightly, with starting-at monthly pricing published on that page and a final quote after a walkthrough.' },
      { heading: 'Planning Your Cleaning Request', body: 'Tell us which rooms and surfaces need attention, your desired date and any requests for supplies or products. The work and schedule depend on the agreed scope and availability.' },
    ],
    faqs: [
      { q: 'How much does move-out cleaning cost in Austin?', a: 'Vacant move-out and make-ready cleaning starts at $195 for a 1-bedroom, $245 for a 2-bedroom, and $450 for a house. Final price depends on size and condition and is confirmed before work starts. Call (512) 518-1558 or request a free estimate.' },
      { q: 'Do you clean occupied homes?', a: 'No. We specialize in vacant move-out, make-ready, turnover, and commercial cleaning, so the home needs to be empty for a move-out clean. Recurring cleaning is available for offices and commercial spaces.' },
      { q: 'Do you bring your own supplies?', a: 'Mention any supply or product preferences when requesting a quote so the details can be discussed for your property.' },
      { q: 'How long does a move-out clean take?', a: 'Timing depends on the property size, condition and agreed work. Share your target date when requesting a quote.' },
      { q: 'Is rodent cleanup safe?', a: 'Do not sweep or vacuum rodent droppings. Follow current CDC guidance and discuss the conditions, precautions and appropriate scope before work begins.' },
    ],
  },
  'commercial-cleaning': {
    metaTitle: 'Commercial Cleaning Austin TX | Janitorial Service from $400/mo',
    metaDesc: 'Recurring commercial cleaning and janitorial service in Austin TX for offices, dental and medical practices. Weekly from $400/mo, 3x/week from $1,000/mo. Walkthrough quotes: (512) 518-1558.',
    keywords: 'commercial cleaning Austin TX, janitorial service Austin, office cleaning Austin TX, dental office cleaning Austin, medical office cleaning Austin, recurring cleaning service Austin',
    longContent: [
      { heading: 'What does recurring commercial cleaning include?', body: 'A recurring clean covers the areas your staff and customers use every day: restrooms cleaned and checked for restocking, trash and recycling pulled, floors swept, mopped, and vacuumed, break rooms and kitchenettes wiped down, and glass, doors, and high-touch surfaces cleaned. The exact scope is set after a walkthrough of your space, so the checklist matches your square footage, restrooms, and floor types instead of a generic template.' },
      { heading: 'How often should an office or practice be cleaned?', body: 'Most small offices start with weekly cleaning. Dental and medical practices, and offices with steady foot traffic, usually need several nights a week so restrooms, operatories, and waiting areas reset before the next day. Nightly service fits larger spaces and high-traffic locations. We will recommend a frequency at the walkthrough based on headcount, visitors, and how the space actually gets used.' },
      { heading: 'Who is commercial cleaning a fit for?', body: 'Offices, dental and medical practices, and other commercial spaces across Austin and Central Texas that want a local crew and one point of contact instead of a national contract. Starting-at pricing is published on this page \u2014 weekly small-office cleaning from $400/mo and weekly dental/medical cleaning from $500/mo \u2014 and your final quote is confirmed after a walkthrough. Need a one-time clean instead? See our [cleaning services](/services/cleaning) for move-in, move-out, and turnover cleans, or [make-ready turnovers](/make-ready-turnovers) for rental turns.' },
      { heading: 'How do I get a commercial cleaning quote?', body: 'Call (512) 518-1558 or request a quote online and we will schedule a walkthrough of your space. Pricing depends on square footage, number of restrooms, floor types, and how many nights a week you need service. Nightly cleaning and larger spaces are quoted after the walkthrough rather than from a starting-at number.' },
    ],
    faqs: [
      { q: 'How much does commercial cleaning cost in Austin?', a: 'Starting-at pricing: small-office weekly cleaning from $400/mo, dental/medical weekly cleaning from $500/mo, and 3x-per-week service from $1,000/mo. Nightly cleaning and larger spaces are quoted after a walkthrough based on square footage, restrooms, and scope.' },
      { q: 'Do you clean dental and medical offices?', a: 'Yes. Dental and medical practices are a core part of our recurring commercial cleaning in the Austin area, with weekly service starting at $500/mo and multi-night schedules available. Scope is confirmed at a walkthrough.' },
      { q: 'What areas do you serve for commercial cleaning?', a: 'Austin and Central Texas, including Round Rock, Cedar Park, Georgetown, Pflugerville, Leander, Hutto, Manor, Taylor, Buda, Kyle, Bee Cave, Lakeway, and Dripping Springs. Call (512) 518-1558 to confirm your location.' },
      { q: 'How do I get an exact price?', a: 'Schedule a walkthrough. We look at square footage, restrooms, floor types, and frequency, then confirm a monthly price for your space. Published prices are starting-at ("from") prices.' },
    ],
  },
  'mulching': {
    metaTitle: 'Mulching Austin TX | Maintain It Bandits LLC',
    metaDesc: 'Mulch installation in Austin TX — hardwood, cedar and pine bark mulch supplied and installed. Retains moisture, stops weeds, boosts curb appeal.',
    keywords: 'mulching Austin TX, mulch installation Austin, garden bed mulch Austin, cedar mulch Austin TX',
    longContent: [
      {
        heading: 'Why Mulching Is Essential for Austin Landscapes',
        body: 'Austin\'s summer heat is brutal on plant roots. A proper 2-3 inch layer of mulch acts as insulation, keeping soil temperatures cooler, retaining moisture between waterings, and dramatically reducing how often you need to water. It also suppresses weeds by blocking sunlight from reaching weed seeds in the soil.',
      },
      {
        heading: 'Choosing the Right Mulch for Central Texas',
        body: 'Hardwood mulch is the most popular choice in Austin yards for its natural look and slow decomposition. Cedar mulch is great for areas where insect deterrence matters. Pine bark drains well and works great on slopes. Decomposed granite and river rock are popular zero-maintenance alternatives for xeriscape or modern landscapes.',
      },
      {
        heading: 'How We Install Mulch',
        body: 'We start by cleaning out beds, removing old debris, and edging clean borders between turf and beds. Then we apply fresh mulch at an even 2-3 inch depth, keeping it well away from plant stems and tree trunks to prevent rot. The result is a clean, professional finish that lasts a full season.',
      },
      {
        heading: 'When to Refresh Mulch in Austin',
        body: 'We recommend refreshing mulch twice a year in Austin: once in early spring before summer heat arrives, and once in late fall before winter. Organic mulch breaks down over time which is actually beneficial for your soil, but it does need topping up to maintain proper depth and weed suppression.',
      },
    ],
    faqs: [
      { q: 'How much mulch do I need?', a: 'One cubic yard of mulch covers approximately 100 square feet at a 3-inch depth. We calculate the right amount for your beds during your free estimate.' },
      { q: 'Should mulch touch my plants and tree trunks?', a: 'No. Mulch should be kept 2-3 inches away from stems and tree trunks to prevent moisture buildup and rot. We always follow this rule on our installs.' },
      { q: 'Do you haul off old mulch before installing new?', a: 'If old mulch is still in decent condition we top it up. If it is heavily compacted or contaminated we can remove it. We assess during the estimate.' },
      { q: 'What types of mulch do you offer?', a: 'We install hardwood mulch, cedar mulch, pine bark, shredded mulch, and dyed mulch. We can also install decorative rock and decomposed granite as permanent alternatives.' },
    ],
  },
  'shrub-trimming': {
    metaTitle: 'Shrub Trimming Austin TX | Maintain It Bandits LLC',
    metaDesc: 'Expert shrub and hedge trimming in Austin TX. We shape, prune, and maintain all shrub types. Licensed & insured. Request an estimate.',
    keywords: 'shrub trimming Austin TX, hedge trimming Austin, bush trimming Austin TX, shrub pruning Cedar Park',
    longContent: [
      {
        heading: 'Proper Pruning Makes a Difference',
        body: 'There is a right and wrong way to prune shrubs in Austin. Cut at the wrong time, and you can stress the plant going into summer heat or remove flower buds before they bloom. Our crew knows the correct timing and technique for the most common Central Texas shrubs including Ligustrum, Indian Hawthorn, Photinia, Boxwood, Yaupon Holly, and ornamental grasses.',
      },
      {
        heading: 'Shaping vs. Reduction Pruning',
        body: 'Shaping keeps your shrubs looking tidy and at their current size. Reduction pruning cuts them back significantly, which is sometimes necessary when plants have been neglected or overgrown. We assess each shrub individually and recommend the right approach. We never top or butcher shrubs just to get the job done fast.',
      },
      {
        heading: 'Hedges and Privacy Screens',
        body: 'Privacy hedges are one of the most popular requests we get from Austin homeowners. We maintain clean, level hedgerows for both aesthetics and function. Whether you have a formal squared hedge or a natural informal screen, we shape and maintain it to your preference.',
      },
      {
        heading: 'Add-On or Standalone Service',
        body: 'Shrub trimming can be booked as a standalone service or added to a regular lawn maintenance visit. Many of our customers have us trim shrubs quarterly while mowing weekly, keeping everything looking sharp year-round without an extra trip to schedule.',
      },
    ],
    faqs: [
      { q: 'When is the best time to trim shrubs in Austin?', a: 'For most flowering shrubs, prune immediately after they bloom. For non-flowering shrubs like Ligustrum and Boxwood, late winter or early spring before new growth is ideal. We can advise based on what you have.' },
      { q: 'Do you clean up the clippings?', a: 'Yes. We bag or blow all clippings and leave your property clean.' },
      { q: 'Can you trim large overgrown shrubs?', a: 'Tell us about the shrubs and their approximate size. Large or hazardous trees may require a qualified arborist.' },
      { q: 'How often should hedges be trimmed?', a: 'Most hedges in Austin need trimming 3-4 times per year to stay looking sharp. Fast growers like Ligustrum may need more frequent attention.' },
    ],
  },
  'flower-bed-planting': {
    metaTitle: 'Flower Bed Planting Austin TX | Maintain It Bandits LLC',
    metaDesc: 'Custom flower bed design and planting in Austin TX. Native and seasonal plants, soil prep, mulching included. Transform your curb appeal. Free estimates.',
    keywords: 'flower bed design Austin TX, garden bed installation Austin, flower bed planting Round Rock Cedar Park, garden installation Austin TX',
    longContent: [
      {
        heading: 'Flower Beds Designed for Austin\'s Climate',
        body: 'Most plants that look great on the nursery shelf struggle in Austin\'s clay soil, intense summer heat, and unpredictable rainfall. We select plants we know will thrive here, including drought-tolerant perennials, heat-loving annuals for seasonal color, and Texas native species that look great with minimal water and no replacement year after year.',
      },
      {
        heading: 'Our Flower Bed Installation Process',
        body: 'We start with the design, laying out beds and selecting plants based on your sun exposure, soil, style, and budget. We then prep the soil with amendments, install the plants at proper spacing, water them in thoroughly, and finish with a fresh layer of mulch to protect roots and lock in moisture. You get a bed that looks professionally done from day one.',
      },
      {
        heading: 'Seasonal Color vs. Perennial Plantings',
        body: 'Seasonal annuals like Vincas, Petunias, and Begonias give you bold color that changes each season. Perennials like Salvia, Lantana, and Black-Eyed Susan come back every year with little effort. We design beds that often combine both, giving you year-round structure with seasonal pops of color.',
      },
      {
        heading: 'Front Yard Curb Appeal Is Our Specialty',
        body: 'A well-planted front yard bed is one of the fastest ways to transform the street view of your Austin home. We design beds that complement your home\'s architecture, frame your entryway, and make a strong first impression. Many customers tell us neighbors stop to ask who did their landscaping.',
      },
    ],
    faqs: [
      { q: 'Do you provide the plants or do I need to buy them?', a: 'We supply everything. Plants, soil amendments, and mulch are all included in our install quotes.' },
      { q: 'How long does a flower bed installation take?', a: 'Timing depends on the bed size, site conditions, plant availability and agreed work. Share your preferred schedule when requesting a quote.' },
      { q: 'Will the plants survive Austin summers?', a: 'Plant performance depends on the variety, sun, soil, watering and weather. Discuss plant choices and care for your property.' },
      { q: 'Can you replant or refresh existing beds?', a: 'Absolutely. We can remove tired or dead plants, refresh the soil, and replant with new selections. This is one of our most popular spring services.' },
    ],
  },
  'seasonal-cleanup': {
    metaTitle: 'Seasonal Cleanup Austin TX | Maintain It Bandits LLC',
    metaDesc: 'Spring and fall yard cleanup services in Austin TX. Leaf removal, bed cleanouts, debris hauling & more. Licensed & insured. Request an estimate.',
    keywords: 'seasonal yard cleanup Austin TX, spring cleanup Austin, fall yard cleanup Austin TX, leaf removal Austin',
    longContent: [
      {
        heading: 'Spring Cleanup: Set Your Lawn Up for a Great Summer',
        body: 'March and April are the most important months to get your Austin property in shape. Our spring cleanup service clears out winter debris, dead plant material, and accumulated leaves from beds, cleans up overgrown edges, and prepares your turf and landscape for the growing season. Starting the season clean means less maintenance work all summer long.',
      },
      {
        heading: 'Fall Cleanup: Protect Your Investment Going Into Winter',
        body: 'Leaves left on your Austin lawn through fall can smother grass and encourage fungal disease. Our fall cleanup removes leaf buildup, cleans out beds, cuts back dead perennials, and leaves your property tidy heading into the cooler months. This also gives your landscape a much better starting point come spring.',
      },
      {
        heading: 'What Is Included in a Seasonal Cleanup',
        body: 'Every seasonal cleanup includes leaf blowing and removal, bed edge cleanout, removal of dead annuals and spent plant material, general debris collection, and haul-off. We can add shrub trimming, mulch refresh, and bed replanting as upgrades. Everything is customized to what your property actually needs.',
      },
      {
        heading: 'One-Time or Recurring Service',
        body: 'Many of our customers book spring and fall cleanups as one-time services while keeping us on a regular mowing schedule the rest of the year. Others prefer a full-service property maintenance plan that includes cleanups automatically. Either way works for us.',
      },
    ],
    faqs: [
      { q: 'When should I book a spring cleanup in Austin?', a: 'We recommend scheduling in February or early March before the growing season kicks in. Our schedule fills up fast in spring so booking early gets you the best availability.' },
      { q: 'Do you haul away the debris?', a: 'Yes. All debris from cleanups is bagged and hauled off your property. We leave nothing behind.' },
      { q: 'Can I add mulching to a seasonal cleanup?', a: 'Absolutely. A fresh mulch install after a spring cleanup is one of the most popular combinations we offer. It makes a huge visual difference.' },
      { q: 'How long does a yard cleanup take?', a: 'The time depends on the property size, amount of debris and work requested. Share your target date when requesting an estimate.' },
    ],
  },
  'yard-work': {
    metaTitle: 'Yard Work Austin TX | Maintain It Bandits LLC',
    metaDesc: 'Professional yard work in Austin TX. Mowing, edging, raking, trimming, cleanup and more. Licensed & insured. Request an estimate.',
    keywords: 'yard work Austin TX, yard maintenance Austin, general yard cleanup Austin TX, yard workers Austin near me',
    longContent: [
      {
        heading: 'All the Yard Work You Hate Doing',
        body: 'We handle the full list: mowing, edging, string trimming, blowing, raking, leaf removal, debris pickup, and general yard cleanup. Whether you need a quick weekly tidy or a full day of work on a neglected property, our crew shows up, gets it done, and leaves your yard looking sharp.',
      },
      {
        heading: 'Great for Homeowners, Landlords, and Property Managers',
        body: 'We serve a wide mix of customers for yard work. Busy homeowners who just want their weekends back. Landlords with rental properties who need consistent, reliable service between tenants. Property managers handling multiple addresses who want one trusted crew. We work with all of them across the Austin metro area.',
      },
      {
        heading: 'No Long-Term Contracts Required',
        body: 'You can book a one-time yard cleanup or set up recurring weekly or bi-weekly service. We do not require contracts. Customers stay with us because we show up on time and do quality work, not because they are locked in.',
      },
      {
        heading: 'Discuss Your Preferred Schedule',
        body: 'Have a target date for your yard work? Share the property location and requested tasks so we can discuss a quote and availability. We respond within 24 hours.',
      },
    ],
    faqs: [
      { q: 'What is included in a general yard work visit?', a: 'It depends on what you need. Standard visits include mowing, edging, trimming, and blowing. We can add raking, leaf removal, bed cleanup, and debris haul-off based on your property.' },
      { q: 'Do you offer one-time yard cleanups?', a: 'Yes. No contract required. Many customers start with a one-time cleanup and then switch to recurring service once they see the results.' },
      { q: 'How quickly can you schedule?', a: 'Tell us your preferred date. Scheduling depends on the work requested and current availability.' },
      { q: 'Do you work on rental properties?', a: 'Yes. We work with many Austin landlords and property managers to maintain rental properties on a regular schedule.' },
    ],
  },
  'mulch-rock-installation': {
    metaTitle: 'Mulch & Rock Austin TX | Maintain It Bandits LLC',
    metaDesc: 'Mulch and decorative rock installation in Austin TX. River rock, decomposed granite, and hardwood mulch. Weed suppression and curb appeal. Free estimates.',
    keywords: 'mulch and rock installation Austin TX, decomposed granite Austin TX, river rock landscaping Austin, decorative rock Austin TX',
    longContent: [
      {
        heading: 'Groundcover That Works as Hard as You Do',
        body: 'The right groundcover does three things at once: suppresses weeds, retains soil moisture, and makes your landscape look polished and intentional. Whether you prefer the natural warmth of hardwood mulch, the permanence of river rock, or the clean modern look of decomposed granite, we supply and install it all across the Austin metro area.',
      },
      {
        heading: 'Decomposed Granite: Austin\'s Favorite Low-Maintenance Option',
        body: 'DG is everywhere in Austin landscaping for a reason. It drains perfectly, handles foot traffic, and gives a clean natural look that works with Hill Country aesthetics. We compact and install DG over weed barrier fabric for long-lasting results. It is especially popular for pathways, side yards, and xeriscape front yards throughout the Austin metro area.',
      },
      {
        heading: 'River Rock and Decorative Stone',
        body: 'River rock and decorative stone are ideal for areas where you want a permanent, zero-maintenance solution. Common uses include drainage swales, dry creek beds, tree rings, and accent borders. We carry multiple sizes and colors to match your existing landscape.',
      },
      {
        heading: 'Weed Barrier Installation',
        body: 'Weed barrier fabric is one option to discuss for rock or gravel installations. The appropriate preparation depends on the site, materials and maintenance goals.',
      },
    ],
    faqs: [
      { q: 'What is the difference between mulch and rock for Austin landscapes?', a: 'Organic mulch like hardwood and cedar breaks down over time, feeding the soil but requiring replacement every 1-2 years. Rock and gravel are permanent with no replacement needed. Mulch is better for planted beds while rock is better for low-traffic accent areas.' },
      { q: 'Do you install weed barrier under rock?', a: 'Ask about options for site preparation and weed barrier fabric when discussing your project. The scope depends on the property and materials.' },
      { q: 'How much decomposed granite do I need?', a: 'We calculate the right amount during your free estimate based on the square footage and desired depth. Typically 3-4 inches of DG is recommended for pathways and 2 inches for decorative areas.' },
      { q: 'Can you remove old rock and replace with mulch or new rock?', a: 'Yes. We can remove existing rock groundcover and replace it with fresh mulch or updated stone as part of a landscape refresh.' },
    ],
  },
  'junk-haul-off': {
    metaTitle: 'Junk Removal Austin TX | Haul-Off Pricing from $125',
    metaDesc: 'Junk removal and haul-off in Austin TX from $125 for a single item, full loads from $750. Brush, yard debris, storm waste, and cleanout junk. Text a photo to (512) 518-1558 for a quote.',
    keywords: 'junk removal Austin TX, junk haul off Austin TX, brush removal Austin TX, yard debris removal Austin, storm debris cleanup Austin TX, junk removal cost Austin',
    longContent: [
      {
        heading: 'How much does junk removal cost in Austin?',
        body: 'Junk removal pricing starts at $125 for a single item, $250 for a quarter load, $450 for a half load, $595 for a three-quarter load, and $750 for a full load. Those are starting-at prices \u2014 your final price depends on volume, weight, and access, and is confirmed before we load anything. Text photos of what needs to go to (512) 518-1558 and we will quote it from the pictures.',
      },
      {
        heading: 'We Handle the Stuff No One Else Wants to Deal With',
        body: 'Big brush piles from a tree trim. Storm debris scattered across the yard. A garage full of junk you have been meaning to clear out for two years. Old patio furniture, broken equipment, wood scraps, and landscaping waste. Our crew loads it all up and hauls it away, leaving your property completely clear. No mess left behind.',
      },
      {
        heading: 'Storm Cleanup in Austin TX',
        body: 'Storms can leave branches and debris across a property. Tell us what needs attention, including any access or safety concerns, so we can discuss the work and availability.',
      },
      {
        heading: 'Great for Landlords and Property Managers',
        body: 'Share the property location, the items or brush to be removed, and your preferred date. We can discuss a haul-off quote and availability for landlords and property managers. Clearing a unit between tenants? Our [rental turnover crew](/make-ready-turnovers) handles the trash-out and the rest of the turn.',
      },
      {
        heading: 'What We Can and Cannot Haul',
        body: 'We haul yard debris, brush, limbs, leaves, old mulch, rock, soil, outdoor furniture, fencing, lumber, and general yard junk. We do not haul hazardous materials, chemicals, paint, or appliances with refrigerant. If you are unsure, just call us and we will let you know.',
      },
    ],
    faqs: [
      { q: 'How quickly can you do a haul-off?', a: 'Tell us what needs to be removed and your preferred date so we can discuss availability.' },
      { q: 'How much does junk removal cost in Austin?', a: 'Starting-at pricing by load size: single item from $125, quarter load from $250, half load from $450, three-quarter load from $595, full load from $750. Final price depends on volume, weight, and access and is confirmed from your photos before work starts.' },
      { q: 'Can I get a junk removal quote from a photo?', a: 'Yes \u2014 text photos of what needs to go to (512) 518-1558 and we will confirm your price before scheduling. Photos of the pile and the access path (driveway, gate, stairs) make the quote exact.' },
      { q: 'Do you do storm debris cleanup?', a: 'Storm debris cleanup and haul-off can be discussed for your property. Share your location, the material and your preferred date to confirm scope and availability.' },
      { q: 'Do you do rental cleanouts and trash-outs?', a: 'Yes — tenant-left furniture, mattresses, bagged trash, brush, and debris hauled as part of a cleanout or a full make-ready turn, with before-and-after photos. Load pricing starts at $125 for a single item and $750 for a full load.' },
      { q: 'Can you clear a whole lot or overgrown property?', a: 'Yes. Full lot clearing and heavily overgrown property cleanups are jobs we handle regularly. Contact us for a custom quote.' },
    ],
  },
  'pressure-washing': {
    metaTitle: 'Pressure Washing Austin TX | Maintain It Bandits LLC',
    metaDesc: 'Professional pressure washing in Austin TX. We remove dirt, mold & grime from driveways, patios, fences & siding. Request an estimate. Call (512) 518-1558.',
    keywords: 'pressure washing Austin TX, power washing Austin, driveway cleaning Austin TX, patio cleaning Austin, soft wash Austin TX',
    longContent: [
      {
        heading: 'Austin Homes Need Pressure Washing More Than You Think',
        body: 'Austin\'s combination of heat, humidity, oak pollen, and limestone dust means surfaces get dirty fast. Driveways develop dark oil stains and green algae. Patios grow slippery mold. Fences accumulate years of grime. A professional pressure wash once or twice a year keeps all of it under control and dramatically improves your home\'s curb appeal.',
      },
      {
        heading: 'Pressure Washing vs Soft Washing',
        body: 'Different materials and surface conditions need different cleaning methods. Share what needs cleaning so the approach, products and scope can be discussed before work begins.',
      },
      {
        heading: 'What We Pressure Wash in Austin',
        body: 'We wash concrete driveways, sidewalks, patios, pool decks, garage floors, brick and stone walls, wood and vinyl fencing, and exterior siding. We also offer driveway degreasing for oil stains and algae treatment for persistently slippery surfaces.',
      },
      {
        heading: 'What Affects Your Pressure Washing Quote',
        body: 'A pressure washing quote depends on the surfaces, their size, and their condition: a driveway and a two-story house are different jobs. The material matters too — concrete, pavers, wood, vinyl, and brick each need a different approach. Share what needs cleaning and its approximate size and we will discuss a quote for your property.',
      },
      {
        heading: 'What Can and Can\u2019t Be High-Pressure Washed',
        body: 'Concrete driveways, walkways, patios, pool decks, and garage floors take high pressure well. Painted wood siding, stucco, old or damaged mortar, windows, and roof shingles do not — high pressure can strip paint, crack stucco, blast out mortar, break window seals, and strip shingle granules. Those surfaces get a soft wash instead: lower pressure with a cleaning solution matched to the material.',
      },
      {
        heading: 'How Often Should You Pressure Wash in Austin?',
        body: 'For most Austin homes, once a year in spring is the sweet spot - right before outdoor entertaining season. Driveways and patios under heavy tree cover or facing north may need cleaning twice a year due to faster algae and mold growth.',
      },
    ],
    faqs: [
      { q: 'Will pressure washing damage my concrete?', a: 'Pressure washing can damage surfaces if the method or pressure is not suited to the material. Share the surface condition and ask how the work will be approached.' },
      { q: 'How long does pressure washing take?', a: 'Timing depends on the surfaces, their condition and the agreed scope. Ask about the schedule when requesting a quote.' },
      { q: 'Do I need to be home during pressure washing?', a: 'No. As long as we have access to the areas being washed and a water spigot, we can complete the job without you present.' },
      { q: 'How soon can I walk on the surface after washing?', a: 'Ask about slip hazards and when each surface is safe to use. Drying time varies with the surface, weather and products used.' },
    ],
  },
  'make-ready-services': {
    metaTitle: 'Make Ready Services Austin TX | Maintain It Bandits LLC',
    metaDesc: 'Rental make-ready services for Austin-area landlords and property managers. Discuss cleaning, touch-ups, haul-off and exterior work for your rental.',
    keywords: 'make ready services Austin TX, apartment make ready Austin, unit turns Austin, rental make ready Austin, property manager make ready',
    longContent: [
      { heading: 'Make-Ready Work for Austin Rental Properties', body: 'Preparing a rental for the next tenant starts with a clear scope. Tell us what needs cleaning, touch-ups, haul-off or exterior attention, and share your property type and desired date. We will respond within 24 hours to discuss your request.' },
      { heading: 'What a Make-Ready Scope Covers', body: 'A typical make-ready scope covers deep cleaning (kitchen, bathrooms, floors, appliances), paint touch-ups and minor repairs, junk and debris haul-off, and exterior work (mowing, beds, debris removal, pressure washing where needed) — finished with a final walkthrough and photos. Where the scope needs it, that can also include minor tree trimming, drywall touch-ups, fence-board repairs and window screen replacement — these are part of a make-ready scope, not standalone services. Share your checklist and we will confirm what is included before work starts.' },
      { heading: 'For Property Managers and Landlords', body: 'One point of contact, one invoice, and recurring scheduling for the whole portfolio. Send your make-ready checklist once and we scope each unit on its own, schedule the work as a batch, and document the finished turn with photos. If you manage multiple units, include the number of properties, locations and requested dates so availability and scope can be discussed. Ask about volume pricing for portfolios — share the number of units and locations to discuss it. For the step-by-step sequence a turn follows, see [how a tenant turnover works](/services/tenant-turnover-services).' },
      { heading: 'Serving Greater Austin', body: 'We consider make-ready requests across the Austin metro area and nearby communities, generally within about 50 miles of Austin. Contact us to confirm your location and availability.' },
      { heading: 'A Quote for Your Property', body: 'Every rental has different needs. Pricing and timing depend on the work requested, property condition, location and availability. Maintain It Bandits LLC is fully licensed and insured.' },
    ],
    faqs: [
      { q: 'What is a make-ready?', a: 'Make-ready work helps prepare a rental for its next tenant. Depending on the project, the scope can include cleaning, touch-ups, haul-off and exterior work.' },
      { q: 'How much does make-ready cleaning cost in Austin?', a: 'Make-ready cleaning starts at $195 for a 1-bedroom, $245 for a 2-bedroom, and $450 for a house. Punch work starts at $175/$225/$325, full paint at $550/$750/$1,000, and carpet cleaning at $125/$175/$250. A light full turn starts at $1,250 and a standard full turn at $2,000; heavy turns are quoted per property. Final price depends on size, condition, and scope and is confirmed in a flat quote before work starts. Estimates are free — call (512) 518-1558.' },
      { q: 'How fast can a make-ready be finished?', a: 'Most single-unit turns are scheduled within days of scope confirmation and finished in one coordinated visit sequence — trash-out, repairs and paint touch-ups, deep clean, exterior work, then a final walkthrough with photos. Send your checklist, location, and target ready date and we respond within 24 hours.' },
      { q: 'How soon can the work be done?', a: 'We respond within 24 hours. The work schedule depends on the requested scope and availability.' },
      { q: 'Can I send my property manager checklist?', a: 'Yes. Share your checklist, property location, number of units and desired dates when requesting a quote.' },
      { q: 'Are you licensed and insured?', a: 'Yes. Maintain It Bandits LLC is fully licensed and insured.' },
    ],
  },
  'tenant-turnover-services': {
    metaTitle: 'Tenant Turnover Austin TX | Maintain It Bandits LLC',
    metaDesc: 'Tenant turnover work for Austin-area landlords and property managers. Share your checklist, locations and desired dates for a custom quote.',
    keywords: 'tenant turnover services Austin TX, unit turns Austin TX, apartment turnover Austin, rental turnover Austin, property management turnover Austin',
    longContent: [
      { heading: 'Plan Your Next Rental Turnover', body: 'Between tenants, a rental may need interior cleaning, touch-ups, debris removal or exterior attention. Share the work you need and your desired date so we can discuss the project and a custom quote.' },
      { heading: 'How a Turn Works', body: 'A turn follows the same sequence every time: trash-out and debris removal first, then repairs and paint touch-ups, then a deep clean, then exterior work — and a final walkthrough with photos before the unit goes back on the market. Each step is scoped from your checklist, so nothing is missed and nothing is done twice.' },
      { heading: 'For Property Managers and Rental Owners', body: 'We welcome requests from landlords and property managers. Include your checklist, property location and number of units, along with any access or reporting requirements.' },
      { heading: 'Austin and Nearby Communities', body: 'We consider requests across the Austin metro area and surrounding areas, generally within about 50 miles of Austin. Ask us to confirm availability for your property.' },
      { heading: 'Scope and Scheduling', body: 'The work, price and schedule depend on the property and availability. Maintain It Bandits LLC is fully licensed and insured, and we respond within 24 hours.' },
    ],
    faqs: [
      { q: 'What are tenant turnover services?', a: 'Tenant turnover work helps prepare a property between occupants. The requested scope may include cleaning, touch-ups, haul-off and exterior work.' },
      { q: 'What should I send to get a turnover quote?', a: 'Your checklist, the property location and unit number, the number of units, access details, and your target ready date. Photos of the current condition help us scope accurately without a second visit.' },
      { q: 'Do you document the finished turn?', a: 'Yes — we photograph the finished unit at walkthrough so you can show owners or list the property with confidence. Ask for photos or a report when you request the quote.' },
      { q: 'How long will my turnover take?', a: 'Tell us your desired date. The schedule depends on the work requested and availability; we respond within 24 hours to discuss your request.' },
      { q: 'Can I request work for multiple units?', a: 'Yes. Include the number of units, locations, checklist and requested dates so we can discuss the work and availability.' },
      { q: 'How is the work priced?', a: 'Each project is quoted based on its location, condition, requested work and timing.' },
      { q: 'What areas do you cover?', a: 'We consider requests across Austin and nearby communities, generally within about 50 miles. Contact us to confirm your property.' },
    ],
  },
  'blinds-installation': {
    metaTitle: 'Blinds Installation Austin TX | Residential & Commercial',
    metaDesc: 'Professional blinds installation in Austin and Central Texas. Residential, apartment, builder, multifamily, and property management installation.',
    keywords: 'blinds installation Austin TX, blind installation Austin, window blinds installation Austin, new construction blind installation Austin, multifamily blinds installation, commercial blinds installation Austin',
    longContent: [
      {
        heading: 'What Blinds Installation Covers',
        body: 'Maintain It Bandits LLC now offers professional blinds installation in Austin and Central Texas. This is an installation-only service: we install blinds and window shades you have already purchased, or that your builder or supplier provides. We install horizontal blinds, window shades, and vertical blinds, replace existing blinds, remove old blinds, and measure windows before install. We also install blinds for new construction, apartments and multifamily properties, and property management portfolios.',
      },
      {
        heading: 'Blinds Installation for Homeowners, Landlords, and Realtors',
        body: 'Already bought blinds and need them installed? We install blinds for homeowners, landlords, rental owners, realtors, and investors across the Austin area — a single window, a whole house, or a rental being readied for its next tenant. Tell us how many windows you have, the type of blinds, and your location, and we will discuss the work and a quote.',
      },
      {
        heading: 'Builder & Multifamily Blinds Installation',
        body: 'We install blinds for developers, apartment management, multifamily construction, home builders, general contractors, property managers, and investors — from one building to a whole community. For a multi-unit installation quote, request one through the contact form (choose Blinds Installation, then tell us the number of units, the window count per unit, and your target dates) or call (512) 518-1558.',
      },
      {
        heading: 'What to Share for a Quote',
        body: 'To quote a blinds installation, share the number of windows, the window measurements (or ask us to measure), the type of blinds — horizontal blinds, window shades, or vertical blinds — the property location, and your target date. For multi-unit projects, include the number of units and whether the blinds are already on site.',
      },
    ],
    faqs: [
      { q: 'Do you sell the blinds, or only install them?', a: 'We are an installation-only service: we install blinds and window shades you have already purchased, or that your builder or supplier provides. We do not sell blinds.' },
      { q: 'What types of blinds do you install?', a: 'Horizontal blinds, window shades, and vertical blinds — including replacement of existing blinds and removal of old ones.' },
      { q: 'Do you install blinds in apartments or new construction?', a: 'Yes — we install blinds for single homes, apartments and multifamily properties, and new construction projects, including multi-unit work for builders, developers, and property managers.' },
      { q: 'What do you need from me to quote a blinds installation?', a: 'The number of windows, the window measurements (or we can measure), the type of blinds, the property location, and your target date. For multi-unit projects, share the number of units too.' },
    ],
  },
};

// City-specific FAQs for service x city pages, keyed by `${serviceSlug}/${citySlug}`.
// These are the ONLY FAQs rendered on city pages (ServiceCityDetail /
// RentalCityDetail): the generic SERVICE_SEO faqs stay on the main service
// page. Every entry below is written for that city from facts already
// established in the page's long-form copy — no city-name swaps, no invented
// claims. A city without an entry gets no FAQ section (and no FAQPage schema)
// rather than a duplicated generic block. Rendered raw, never through
// withCity, so city names inside the text are never swapped.
export const SERVICE_CITY_FAQS = {
  'lawn-mowing/austin': [
    { q: 'What mowing height works for an Austin lawn?', a: 'It depends on the grass: St. Augustine under the old pecans in Hyde Park wants a higher cut, 2.5 to 3.5 inches, while Bermuda in a sunny Circle C yard can take a shorter cut, 1 to 2 inches. Zoysia falls in between at 1.5 to 2.5 inches. We set the deck height to the grass on each property, not to a citywide pattern.' },
    { q: 'How do you mow older Austin neighborhoods with narrow side yards?', a: 'With walk-behind mowers that fit where a wide deck cannot. We edge along sidewalks, driveways, and curbs, trim around trees, mailboxes, fences, and beds where the mower cannot reach, and blow clippings off hard surfaces before we leave.' },
  ],
  'lawn-mowing/west-lake-hills': [
    { q: 'How do you mow a steep West Lake Hills lot?', a: 'With a walk-behind mower and a steady pace, working across the grade rather than straight up and down it, so the turf is cut evenly. The grass here is usually St. Augustine or shade-tolerant Zoysia under the oaks, rather than sun-loving Bermuda.' },
    { q: 'What happens to all the oak leaves after a mow in West Lake Hills?', a: 'Oak leaf litter is a fact of life in Rollingwood and Davenport Ranch, so every visit ends with a thorough blow-off of driveways, walks, patios, and steps, plus edging along the stone and concrete borders that frame these lots. A mow without that blow-off leaves the property looking unfinished.' },
  ],
  'lawn-mowing/pflugerville': [
    { q: 'How often should a Pflugerville lawn be mowed?', a: 'Weekly through the hot months. Bermuda and St. Augustine are the common grasses here, and both do best on a weekly schedule, with clean edging and a full blow-off on every visit. Pflugerville lawns sit on a mix of Blackland Prairie clay and sandy loam, so one street can hold water while the next dries out — we cut to the grass and the conditions on each property.' },
    { q: 'Do you edge and blow off on every Pflugerville mow?', a: 'Yes. Every visit includes precise edging along walkways and a full blow-off of hard surfaces. A mow without edging and a blow-off leaves the yard looking unfinished, especially on the wider lots in Blackhawk, Falcon Pointe, and Avalon.' },
  ],
  'lawn-mowing/round-rock': [
    { q: 'What mowing schedule works for a Round Rock lawn?', a: 'Weekly from April through September, shifting to bi-weekly in the cooler months. Most Round Rock lawns are St. Augustine or Bermuda, and they do best on that rhythm, with precise edging and a clean blow-off on every visit.' },
    { q: 'How do you mow Round Rock clay soil?', a: 'By watching the conditions, not the calendar alone. Blackland Prairie clay holds water after rain and bakes hard in a dry summer, so mowing height and timing matter as much as the cut itself. We adjust to the property rather than running a fixed pattern.' },
  ],
  'landscaping/austin': [
    { q: 'What plants work in a shaded Austin yard?', a: 'Shade-tolerant natives under the mature oaks in Zilker and Travis Heights, and sun-loving, drought-tolerant varieties on open south and west exposures. We plant Texas-tough natives like Salvia greggii, Mexican Feather Grass, Mountain Laurel, Yaupon Holly, and Lantana, with deep mulch to hold moisture through July and August.' },
    { q: 'How do you handle drainage on an Austin lot?', a: 'We walk the lot first, noting shade, standing water, and soil, then build the plan around those facts. On lots with mixed soil and uneven grade we add dry creek beds where runoff cuts across the yard, set patios and walkways on a solid base, and use stone steps and edging to hold beds in place on slopes.' },
  ],
  'landscaping/west-lake-hills': [
    { q: 'What can you plant under mature oaks in West Lake Hills?', a: 'Shade-tolerant natives under the canopy, with drought-tolerant varieties like Salvia greggii and Lantana saved for the open sunny spots. We refresh beds with deep mulch and crisp edging, and build stone steps and walkways that manage water on slopes.' },
    { q: 'How do you landscape a steep West Lake Hills lot?', a: 'With structure: stone steps that make the lot walkable, retaining edges that hold beds in place, and dry creek beds that carry runoff down the grade instead of across the lawn. Walkways are set on a solid base so they stay level, and every install is graded so water moves away from the house.' },
  ],
  'landscaping/bee-cave': [
    { q: 'What plants work on a Bee Cave estate lot?', a: 'Native and drought-tolerant plants like Mountain Laurel, Mexican Feather Grass, and Salvia greggii, chosen for sun, shade, and soil the way the lot actually falls. Bee Cave properties near Falconhead, Spanish Oaks, Ladera, and Sweetwater often have larger lots and Hill Country terrain, so the planting has to suit the ground, not fight it.' },
    { q: 'Do you build paths and drainage into Bee Cave landscaping?', a: 'Yes. We refresh beds with deep mulch, build decomposed granite paths, stone walkways, and dry creek beds with proper drainage. Lake Travis proximity means water-wise planting matters here, and we plan every bed for the lot as it is.' },
  ],
  'landscaping/cedar-park': [
    { q: 'How do you landscape a Cedar Park yard in Hill Country soil?', a: 'With native and drought-tolerant plants like Mountain Laurel, Mexican Feather Grass, and Salvia greggii, with deep mulch to hold moisture. Cedar Park soil is a limestone and clay mix that drains fast and dries out in summer, so the planting has to work with the ground — and we rebuild tired beds, add crisp edging, and install stone walkways and dry creek beds that suit the rocky terrain.' },
    { q: 'What does a front-yard refresh include in Cedar Park?', a: 'A rebuilt bed, fresh mulch, crisp edging, and plantings chosen for the sun and soil on that lot. Homes in Buttercup Creek, Twin Creeks, and the Ranch at Brushy Creek often ask for a front-yard refresh that lasts through summer without constant watering.' },
  ],
  'landscaping/lakeway': [
    { q: 'How do you landscape a Lakeway lot with oaks and Hill Country views?', a: 'With native, drought-tolerant plants like Mountain Laurel, Mexican Feather Grass, and Yaupon Holly, chosen for sun, shade, and rocky soil. Lakeway properties in Rough Hollow, Serene Hills, and Flintrock Falls often pair large lots with mature oaks, so the planting has to frame the view without constant upkeep.' },
    { q: 'Do you add walkways and drainage to Lakeway landscaping?', a: 'Yes. We refresh beds with deep mulch and add stone walkways and dry creek beds with proper drainage. Homes backing to Lake Travis often want a clean front-yard refresh and tidy beds that frame the view, and the hardscape has to handle the slope and the soil.' },
  ],
  'landscaping/leander': [
    { q: 'What grows in a Leander yard on thin, rocky soil?', a: 'St. Augustine handles the cedar shade while native grasses and drought-tolerant plants take the open sun. Leander yards sit on the Hill Country edge, where thin, rocky soil over limestone and cedar shade change what grows where, so we plant for sun and shade the way each lot actually falls.' },
    { q: 'What does a Leander front-yard refresh include?', a: 'Fresh mulch, crisp edging, and plantings chosen for the lot, plus stone walkways and dry creek beds that suit the rocky terrain. Homes in Travisso, Crystal Falls, and Bryson often ask for a refresh that holds up through summer without constant watering.' },
  ],
  'landscaping/pflugerville': [
    { q: 'How do you landscape a Pflugerville yard when the soil changes street by street?', a: 'We assess each yard before choosing plants. Pflugerville soil is a mix of Blackland Prairie clay and sandy loam, and native, drought-tolerant varieties like Lantana, Salvia greggii, and Yaupon Holly handle both extremes, with deep mulch to keep beds moist through the summer heat.' },
    { q: 'What does a Pflugerville landscape refresh cover?', a: 'Tired beds refreshed, edging rebuilt, and stone walkways and dry creek beds added where drainage needs help. Homes in Blackhawk, Falcon Pointe, and Avalon often pair a bed refresh with a full front-yard cleanup for curb appeal.' },
  ],
  'fertilization/austin': [
    { q: 'When should pre-emergent go down on an Austin lawn?', a: 'Late February to early March, before the soil holds around 55°F and crabgrass starts to sprout, with a second window in late September to early October as the soil cools and winter weeds get going. The exact timing shifts with the weather and the grass, so confirm the dates for your lawn before setting a plan.' },
    { q: 'Does my Austin lawn need a soil test before fertilizing?', a: 'It helps. Austin soil changes dramatically from one neighborhood to the next, from thin limestone ground in the west to deeper clay in the east, and guessing at nutrients wastes product and money. We can test soil pH and nutrient levels so the program is tuned to what the lawn actually lacks.' },
  ],
  'fertilization/west-lake-hills': [
    { q: 'When should pre-emergent go down on a West Lake Hills lawn?', a: 'The spring window is late February to early March, ahead of crabgrass germination, and the fall window runs late September to early October. Which product goes down depends on whether the lawn is St. Augustine or Zoysia, and the label decides the details — the timing follows the same Central Texas calendar as the rest of Austin.' },
    { q: 'How do you feed a shaded West Lake Hills lawn?', a: 'With lighter, steadier nutrition: heavy feeding in low light pushes weak, leggy growth. We clear heavy oak leaf litter first so the product reaches the soil instead of sitting on a leaf layer, and we apply carefully across the grade so granules do not wash downhill or pile up under the trees.' },
  ],
  'fertilization/bee-cave': [
    { q: 'How do you fertilize a Bee Cave lawn in thin limestone soil?', a: 'Feeding has to help the grass hold moisture and stay thick when water is scarce, so we time fertilizer to the grass: St. Augustine thrives in the shade of the area\'s oaks while Bermuda covers the sunny slopes. Both do best with spring and summer applications, then a fall feeding to carry the turf through the cooler months.' },
    { q: 'When should a Bee Cave lawn be fed?', a: 'Spring and summer, with a fall application to finish the year. Larger lots here pair fertilization with a steady mowing schedule, so the feeding and the cutting work together. Share your grass type and lawn concerns and we will discuss product options.' },
  ],
  'fertilization/cedar-park': [
    { q: 'What does fertilization do for a Cedar Park lawn?', a: 'Cedar Park lawns grow in a Hill Country mix of limestone and clay that drains fast and dries out in heat, so feeding has to help the grass hold moisture and stay thick. We time fertilizer to the grass — St. Augustine in the shade of the oaks, Bermuda in the full-sun spots — paired with weed control where needed.' },
    { q: 'How often should a Cedar Park lawn be fertilized?', a: 'Lawns here do best with spring and summer applications, then a fall feeding to carry the turf through the cooler months. The exact plan depends on the grass and the lot, so share your grass type and concerns and we will discuss product options.' },
  ],
  'fertilization/round-rock': [
    { q: 'How do you fertilize a Round Rock lawn on clay soil?', a: 'Round Rock lawns sit on Blackland Prairie clay that holds water after rain and bakes hard in summer, so feeding has to work with the soil, not against it. We time fertilizer to the grass — Bermuda and St. Augustine green up with spring and summer applications — paired with weed control where needed, adjusting for sun, shade, and drainage.' },
    { q: 'When is the best time to feed a Round Rock lawn?', a: 'Spring and summer, then a fall application to carry the turf through winter. The schedule shifts with the grass and the lot, so share your grass type and past treatments and we will discuss product options.' },
  ],
  'sod-installation/austin': [
    { q: 'Why does grading matter before sod goes down in Austin?', a: 'A good install is decided before the first roll is laid. We check how water moves across the lot, grade low spots that would pool after a storm, and make sure the finished grade slopes away from the house. Older lots in Hyde Park and Tarrytown often have settled ground and buried roots to work around, while newer Mueller yards need the builder grade checked.' },
    { q: 'How do I care for new sod through an Austin summer?', a: 'After install we water the new sod in and walk you through the aftercare, because the first weeks decide whether the turf roots or dries out. New sod needs a steady watering routine while the roots reach into the soil, and the schedule shifts as the grass takes hold. We also check current watering rules with the water provider, since local restrictions change.' },
  ],
  'sod-installation/west-lake-hills': [
    { q: 'What grass works under West Lake Hills oaks?', a: 'Under mature oaks, Bermuda thins out and dies back no matter how much water it gets. St. Augustine handles the filtered light under the canopy, and shade-tolerant Zoysia gives a dense turf where the light is stronger. We look at how much sun reaches the ground through the seasons before recommending a variety.' },
    { q: 'Will new sod hold on a steep West Lake Hills slope?', a: 'It will if it is laid right. We lay the turf with care across the grade so each piece sits tight against the next, on a smooth, firm base that keeps the sod from shifting before the roots take hold. The grading underneath matters as much as the turf on top, moving water off the slope instead of letting it pool at the bottom.' },
  ],
  'sod-installation/bee-cave': [
    { q: 'How do you install sod on a Bee Cave Hill Country lot?', a: 'With grading and soil prep suited to thin limestone soil. We remove worn turf, level the ground, and add topsoil where needed so the new grass roots in evenly. St. Augustine thrives in the shade of the area\'s oaks while Bermuda covers the sunny slopes, and Zoysia offers a dense, drought-tolerant turf for high-end lawns.' },
    { q: 'What grass works on a Bee Cave estate lawn?', a: 'St. Augustine in the shade, Bermuda in the sun, and Zoysia where a dense, drought-tolerant turf fits. Bee Cave properties near Falconhead, Spanish Oaks, and Sweetwater often have larger lots and Hill Country terrain, so the grass has to match the sun and the slope on each part of the lot.' },
  ],
  'sod-installation/georgetown': [
    { q: 'Can you lay sod on a new Georgetown lot?', a: 'Yes. Many lawns in Wolf Ranch, Berry Creek, and Crystal Falls are new lots that need sod from bare dirt. We grade the soil, add topsoil where needed, and lay the sod so it roots in evenly, then water it in and explain aftercare. Bermuda suits sunny new yards while St. Augustine handles shade, and Zoysia offers a dense turf for busy family lawns.' },
    { q: 'Do you replace worn turf on older Georgetown lawns?', a: 'Yes. Older lawns near the historic downtown square can be replaced when worn turf no longer recovers. We remove the old grass, prep the soil, and lay new sod so the lawn comes back even, then walk you through the watering routine.' },
  ],
  'sod-installation/hutto': [
    { q: 'Can you lay sod on a new Hutto lot from bare dirt?', a: 'Yes. Many lawns in Star Ranch, Legends of Hutto, and Riverwalk are new lots that need sod from bare dirt. We grade the soil, add topsoil where needed, and lay the sod so it roots in evenly, then water it in and walk you through aftercare. Bermuda suits sunny new yards while St. Augustine handles the shade.' },
    { q: 'How do you care for new sod on Hutto clay?', a: 'With a steady watering routine while the roots establish. Freshly laid sod needs water to root into Williamson County clay, and Zoysia offers a dense turf for family lawns. We water in the new sod and walk you through aftercare so the lawn takes hold.' },
  ],
  'sod-installation/lakeway': [
    { q: 'What grass works on a Lakeway lot under mature oaks?', a: 'Bermuda grows in the open while St. Augustine covers the ground under the trees, and Zoysia offers a dense turf for busy family lawns. Lakeway properties in Rough Hollow, Serene Hills, and Flintrock Falls often pair large lots with mature oaks and Hill Country terrain, so lawns here are a mix of sun and shade.' },
    { q: 'How do you install sod on thin, rocky Lakeway ground?', a: 'We remove worn turf, grade the soil, and add topsoil where needed so the new sod roots in evenly on thin, rocky ground. Then we water in the new sod and walk you through aftercare, because the first weeks decide whether the turf takes hold.' },
  ],
  'sod-installation/pflugerville': [
    { q: 'What grass suits a Pflugerville lawn?', a: 'Bermuda and St. Augustine are the common grasses here, with Zoysia a good fit for dense, drought-tolerant turf. Pflugerville lawns sit on a mix of Blackland Prairie clay and sandy loam, so one street can hold water while the next dries out, and new sod needs grading and soil prep matched to each lot.' },
    { q: 'How do you install sod on Pflugerville clay and sandy loam?', a: 'We remove worn turf, level the ground, and add topsoil where needed so the new grass roots in evenly. Then we water in the new sod and walk you through aftercare, because grading and soil prep matched to the lot decide whether the turf roots in evenly.' },
  ],
  'sod-installation/round-rock': [
    { q: 'What grass works on a Round Rock lawn?', a: 'Bermuda takes the full-sun spots while St. Augustine covers shaded yards in Teravista, Forest Creek, and Paloma Lake. Round Rock lawns sit on Blackland Prairie clay that holds water after rain and bakes hard in summer, so a new sod install starts with grading and soil prep, not just laying turf.' },
    { q: 'How do you install sod on Round Rock clay?', a: 'We remove old or worn grass, level the ground, and add topsoil where needed so the new sod roots in evenly and drains properly. Then we water in the new turf and walk you through aftercare, because the grading underneath decides whether the lawn drains or pools.' },
  ],
  'property-maintenance/austin': [
    { q: 'What does a maintenance plan cover for an Austin property?', a: 'Mowing, landscape care, seasonal cleanups, shrub and hedge trimming, and leaf removal — one crew handling the whole property instead of several vendors working around each other. The mix changes with the property: older homes in Hyde Park and Zilker need different attention than newer builds in Mueller and Circle C.' },
    { q: 'Do you maintain rental properties in Austin?', a: 'Yes. Rentals across Austin turn over often, and property managers need the same reliability homeowners do: a crew that shows up on schedule, keeps the yard and exterior tidy, and reports what needs attention. We work from your checklist or build the scope together, for single homes and multi-unit properties across the city.' },
  ],
  'property-maintenance/west-lake-hills': [
    { q: 'What does maintenance look like on a steep, shaded West Lake Hills lot?', a: 'A plan here covers mowing on slopes, shrub and hedge trimming, leaf removal, and seasonal cleanups, with crews who take extra care around stone work, steps, and natural areas. West Lake Hills lots in Rollingwood and Davenport Ranch are often steep, heavily shaded by mature oaks, and full of high-end landscape features that need careful handling.' },
    { q: 'How do you handle oak leaves on a West Lake Hills property?', a: 'Oak leaf litter is a year-round job here, and a thorough blow-off matters as much as the cut itself. Fall cleanups remove leaves before they smother the lawn, spring visits clear winter debris from beds and edges, and we keep the same crew on the property so the slopes, shade, and plantings are handled the same way every visit.' },
  ],
  'property-maintenance/bee-cave': [
    { q: 'What does property maintenance cover for a Bee Cave estate?', a: 'Mowing and edging, trimming, yard cleanup, and small repairs, keeping the property looking sharp without constant oversight. Bee Cave properties near Falconhead, Spanish Oaks, Ladera, and Sweetwater are often larger lots with Hill Country terrain and custom landscaping that need experienced, detail-oriented care.' },
    { q: 'How do you plan maintenance for a large Bee Cave lot?', a: 'Around sun, shade, and soil. Proximity to Lake Travis means water-wise upkeep matters here, and we plan each visit around the lot as it is. Tell us what needs attention and whether you want a one-time visit or ongoing care.' },
  ],
  'property-maintenance/cedar-park': [
    { q: 'What does recurring property care include in Cedar Park?', a: 'Mowing and edging, shrub trimming, bed and debris clearing, and small repairs that keep the property looking sharp. Cedar Park homes in Buttercup Creek, Twin Creeks, and the Ranch at Brushy Creek are often larger family houses with big yards, so upkeep here is a steady routine rather than a one-off job.' },
    { q: 'How do you handle summer watering on a Cedar Park maintenance plan?', a: 'Hill Country limestone and clay soil means beds dry out fast in summer, so regular watering checks and mulch top-ups matter. We adjust the routine to how each lot actually holds water and shade, and we set up a schedule that fits.' },
  ],
  'property-maintenance/georgetown': [
    { q: 'What does property maintenance cover in Georgetown?', a: 'Mowing, trimming, yard cleanup, and small repairs, keeping the property show-ready between tenants or through the seasons. Georgetown properties split two ways: new homes in Wolf Ranch and Berry Creek that need a steady routine from the start, and established homes near the historic downtown square that need beds refreshed and aging trim repaired.' },
    { q: 'Do you handle maintenance for Sun City rentals?', a: 'Yes. Sun City residents often want reliable, low-fuss upkeep without constant scheduling. Tell us what needs attention and how often you want us out, and we will set up a routine that fits the property.' },
  ],
  'property-maintenance/lakeway': [
    { q: 'What does property maintenance cover for a Lakeway home?', a: 'Mowing and edging, shrub trimming, yard debris clearing, and small repairs, keeping the property show-ready through the seasons. Lakeway homes in Rough Hollow, Serene Hills, and Flintrock Falls often pair large lots with mature oaks and Hill Country views, so curb appeal matters and upkeep has to keep pace.' },
    { q: 'How do you keep a Lakeway lake-view property tidy?', a: 'With a clean front yard and tidy beds that frame the view without constant work. Homes backing to Lake Travis often want the approach to the house neat and the beds shaped, and we keep the same crew coming back so the property always looks cared for.' },
  ],
  'property-maintenance/round-rock': [
    { q: 'What does a Round Rock maintenance plan include?', a: 'Mowing, shrub trimming, leaf removal, and seasonal cleanups on one schedule, so the property stays showing-ready between tenants without chasing several vendors. Round Rock has many family homes and rentals across Teravista, Forest Creek, Brushy Creek, and Paloma Lake, and steady turnover keeps landlords and property managers busy.' },
    { q: 'How does clay soil change a Round Rock maintenance routine?', a: 'Blackland Prairie clay holds water after rain and bakes hard in dry summers, so mowing height and timing matter, and beds need mulch to hold moisture. We adjust the routine to the property rather than running a fixed pattern, and we keep edges, walkways, and entries clean on every visit.' },
  ],
  'cleaning/austin': [
    { q: 'What does a move-out clean cover in an Austin home?', a: 'Kitchens and baths first, then floors, baseboards, blinds, and light fixtures, with inside cabinets and appliances included. Older homes in Hyde Park and Tarrytown often need extra attention on built-up grime and dusty ceiling fans, while newer condos in Mueller and East Austin usually need a fast turnover between tenants.' },
    { q: 'Do you clean rentals between tenants in Austin?', a: 'Yes. Austin homes turn over constantly, from older houses in Hyde Park and Zilker to newer condos in Mueller and East Austin, and each one needs a clean matched to its condition. Rental turnovers usually need speed as much as thoroughness, so we work top to bottom and dust falls to floors that get cleaned last.' },
  ],
  'cleaning/west-lake-hills': [
    { q: 'What makes a West Lake Hills deep clean different?', a: 'The homes are larger and multi-level: big kitchens, multiple baths, and mature oak shade that keeps interiors dusty. A deep clean starts where it shows most — kitchens and baths first, then bedrooms and living spaces, inside cabinets and appliances, over baseboards and blinds, and down to floors last — with extra care on stairs, landings, and upper floors.' },
    { q: 'How long does a deep clean take in a West Lake Hills home?', a: 'It depends on the room count and the condition of the property. Large kitchens, multiple baths, and several levels take real time, and steep lots and multi-level layouts take extra care with stairs and landings. Share the room count and condition when you reach out and we will confirm the scope before work begins.' },
  ],
  'cleaning/bee-cave': [
    { q: 'What does a deep clean cover in a Bee Cave home?', a: 'Big kitchens, multiple baths, and custom finishes first — ovens, stone counters, showers, and tile — then baseboards, blinds, and light fixtures throughout. Larger homes near Falconhead, Spanish Oaks, Ladera, and Sweetwater show dust and buildup fast, so a deep clean here means serious time on the surfaces you touch every day, with floors finished last.' },
    { q: 'Do you handle move-out cleans for Bee Cave rentals?', a: 'Yes. Move-out cleans follow the same top-to-bottom order as a deep clean, so the final walkthrough holds up: kitchens and baths first, then bedrooms and living areas, inside cabinets and appliances, with floors last. Tell us the room count and the property condition and we will confirm the scope and availability.' },
  ],
  'cleaning/georgetown': [
    { q: 'What does a move-out clean include in Georgetown?', a: 'Kitchens and baths first, then bedrooms and living spaces, working inside cabinets and appliances, over baseboards and blinds, and down to the floors last. New owners in Wolf Ranch and Berry Creek usually want a fresh start before moving in, while Sun City residents downsizing often need a thorough clean before the home goes on the market.' },
    { q: 'How do you clean older Georgetown homes near the square?', a: 'With extra care on worn fixtures and older tile, while still delivering a full deep clean. Older homes near the historic downtown square have surfaces that need a gentler touch, so we adjust the approach room by room instead of treating every surface the same.' },
  ],
  'cleaning/hutto': [
    { q: 'What does a move-out clean cover in a new Hutto home?', a: 'Kitchens and baths first, then bedrooms and living spaces, inside cabinets and appliances, over baseboards and blinds, and down to floors last. Newer builds in Star Ranch, Legends of Hutto, and Riverwalk often still carry construction dust in vents, tracks, and light fixtures, so a turnover clean here includes time on the details a quick wipe misses.' },
    { q: 'Can you clean a Hutto rental between tenants on a tight date?', a: 'Yes. Much of our Hutto work follows a move, and newer builds usually need a fast clean between tenants. Share the room count and your target date when you reach out and we will confirm the scope and availability before the work begins.' },
  ],
  'cleaning/lakeway': [
    { q: 'What does a deep clean cover in a Lakeway home?', a: 'Multiple baths, big kitchens, and outdoor living spaces that track in Hill Country dust. We clean kitchens and baths first, then bedrooms and living areas, inside cabinets and appliances, baseboards, blinds, and fixtures, with floors last. Lived-in homes get extra time on showers, ovens, and tile grout, where daily use and hard water leave their mark.' },
    { q: 'Do you clean lake-area homes in Rough Hollow and Serene Hills?', a: 'Yes. Lakeway homes in Rough Hollow, Serene Hills, Flintrock Falls, and Lakeway Highlands are often larger properties with big living spaces, so we plan the visit around the room count and the condition. Tell us the rooms, the condition, and your target date and we will confirm the scope.' },
  ],
  'cleaning/pflugerville': [
    { q: 'What does a move-out clean include in Pflugerville?', a: 'A top-to-bottom clean of kitchens, baths, bedrooms, and living areas — inside cabinets and appliances, baseboards, blinds, and light fixtures — with floors finished last so the home shows well. Families in Blackhawk, Falcon Pointe, Avalon, and Heatherwilde often book us between tenants or before listing a home.' },
    { q: 'How do you price a Pflugerville deep clean?', a: 'By the home, not by a flat rate. Share the room count, the property condition, and your target date, and we will confirm the scope and availability before the work begins. A lived-in home with built-up grease and grime takes more time than a fresh turnover between tenants.' },
  ],
  'cleaning/round-rock': [
    { q: 'What does a move-out clean cover in Round Rock?', a: 'Kitchens and bathrooms first, then bedrooms and living areas, cleaning inside cabinets and appliances, scrubbing baseboards and fixtures, and finishing floors last so the home is walk-through ready. Most move-out cleans here are booked on a tight turnover deadline, so we work room by room in the same order every time.' },
    { q: 'Do you clean rentals in Teravista and Forest Creek?', a: 'Yes. Round Rock has a steady stream of families moving between master-planned neighborhoods like Teravista, Forest Creek, Paloma Lake, and Sonoma, and most of our cleaning work here follows a move. Deep cleans for lived-in homes follow the same room-by-room order, with extra time on high-touch surfaces and built-up grease.' },
  ],
  'mulching/austin': [
    { q: 'What mulch works for shaded Austin beds?', a: 'Hardwood or cedar mulch under the live oaks in Hyde Park, Tarrytown, and Zilker, where turf thins out and bare soil shows through. The mulch covers the ground, holds moisture, and keeps weeds from filling the gaps where grass will not grow.' },
    { q: 'How does mulch help Austin soil?', a: 'Austin soil changes from one street to the next, with heavy clay in some yards and thin rocky ground in others, and both lose moisture fast once summer heat sets in. A thick mulch layer keeps root zones cooler through long hot afternoons and cuts down on how often beds need water.' },
  ],
  'mulching/west-lake-hills': [
    { q: 'What mulch holds on a steep West Lake Hills slope?', a: 'Shredded hardwood, because the pieces knit together and hold their place instead of washing downhill in heavy rain. We shape a low edge at the bottom of each bed and keep the layer level, so coverage stays even from the top of the slope to the bottom.' },
    { q: 'How do you mulch under mature oaks without harming them?', a: 'We rake the beds clear of packed oak leaves and twigs first, so new mulch never sits on a wet mat of old leaves. Then we spread a level layer that shades the roots and holds moisture, kept clear of the trunk and spread thin over the root zone — never piled into a volcano that holds moisture against the bark.' },
  ],
  'mulching/bee-cave': [
    { q: 'Why does mulching matter for Bee Cave beds?', a: 'Bee Cave properties near Falconhead, Spanish Oaks, and Sweetwater often have larger beds, Hill Country terrain, and native plantings that need mulch to hold moisture through the dry summer. A deep mulch layer is one of the simplest ways to keep beds healthy without constant watering, and Lake Travis proximity makes water-wise planting matter here.' },
    { q: 'How do you mulch around trees and plantings in Bee Cave?', a: 'We clean out beds, edge crisp borders, and lay fresh mulch at an even depth around trees and plantings, keeping it away from stems and trunks to prevent rot. The mulch goes where the roots are, not piled against the bark.' },
  ],
  'shrub-trimming/austin': [
    { q: 'What shrubs do you trim most in Austin?', a: 'Ligustrum, Photinia, Indian Hawthorn, Boxwood, Yaupon Holly, and ornamental grasses. The timing matters: cut a flowering shrub at the wrong time and you can strip its buds for the season, so we prune spring bloomers right after they flower and shape non-flowering varieties in late winter before new growth.' },
    { q: 'How do you keep foundation plantings from swallowing an Austin house?', a: 'We shape plantings along the foundation to a clean line, cut back growth that presses against siding and windows, and thin crowded centers so light and air reach the inner branches. The finished planting looks tidy and intentional, with room for the beds below to breathe and the house to show through.' },
  ],
  'shrub-trimming/west-lake-hills': [
    { q: 'How do you trim hedges on a steep West Lake Hills lot?', a: 'We shape Ligustrum and Boxwood in Rollingwood and Davenport Ranch to a clean, level line, clear growth from stone steps, entries, and windows, and cut back overgrown plants in stages so they stay full. Clippings are hauled away on every visit, and steps and paths are blown clean.' },
    { q: 'Why do West Lake Hills hedges thin out in the middle?', a: 'Shade keeps the hedges damp, and a crowded hedge in deep shade thins out from the inside. We thin crowded centers just enough to let air and light reach the inner branches, shaping the outside to a clean line, so the hedge stays full instead of bare in the middle.' },
  ],
  'shrub-trimming/cedar-park': [
    { q: 'What shrubs do you trim in Cedar Park?', a: 'Yaupon Holly, Boxwood, and Photinia in Buttercup Creek, Twin Creeks, and the Ranch at Brushy Creek, which can quickly crowd rock borders and shade out the beds beneath them. We shape hedges to a clean, level line, clear growth from walkways and windows, and cut back overgrown plants in stages so they fill back in healthy.' },
    { q: 'Do you haul away clippings after trimming in Cedar Park?', a: 'Yes. Every visit includes haul-away of clippings and a blow-off of paths and driveways. Cedar Park shrubs grow in Hill Country limestone and clay, so staged cutbacks matter — a hard cut all at once can leave a hedge thin for a season.' },
  ],
  'shrub-trimming/dripping-springs': [
    { q: 'What shrubs do you trim on Dripping Springs lots?', a: 'Ligustrum, Yaupon Holly, and ornamental grasses in Belterra, Caliterra, and Headwaters, which can crowd driveways and block windows fast in the growing season. We shape hedges to a clean line, clear growth from entries and paths, and cut back overgrown shrubs in stages so they fill back in healthy in thin Hill Country soil.' },
    { q: 'How do you trim shrubs on a larger Dripping Springs lot?', a: 'In stages, so the plants recover well and the property stays tidy. Larger lots mean more hedge line to shape and more clippings to haul, so every visit ends with clippings hauled away and the property left tidy.' },
  ],
  'shrub-trimming/georgetown': [
    { q: 'What shrubs do you trim in Georgetown?', a: 'Established Ligustrum and Indian Hawthorn near the historic downtown square that need steady shaping, and fast-growing plantings in Wolf Ranch and Berry Creek that can crowd new walkways within a season. We shape hedges to a clean line, clear growth from entries and windows, and reduce overgrown shrubs in stages so they recover well in the clay and limestone soil.' },
    { q: 'Do you clear growth from windows and entries in Georgetown?', a: 'Yes. Every visit includes clearing growth from entries and windows, with clippings hauled away and paths blown clean. Georgetown shrubs split two ways, so we shape the established hedges and the fast new growth differently.' },
  ],
  'shrub-trimming/hutto': [
    { q: 'What shrubs do you trim in new Hutto neighborhoods?', a: 'Ligustrum, Photinia, and Boxwood in Star Ranch, Legends of Hutto, and Riverwalk, which can crowd fresh sidewalks and block front windows within a season of planting. We shape hedges to a level line, clear growth from entries and paths, and cut back overgrown plants in stages so young shrubs establish well on Williamson County clay.' },
    { q: 'How often should young Hutto shrubs be trimmed?', a: 'Often enough that they never crowd the walk or block a window. Hutto shrubs grow fast in new neighborhoods, so a regular trim keeps the hedge line clean and lets young shrubs establish instead of growing wild in their first seasons.' },
  ],
  'flower-bed-planting/austin': [
    { q: 'How do you design a flower bed for an Austin front yard?', a: 'We place taller plants at the back and shorter color up front, mixing perennials like Salvia, Lantana, and Black-Eyed Susan for structure that comes back every year with seasonal annuals like Vincas and Petunias for bold color. Every bed gets soil prep, crisp edging, and deep mulch so it holds moisture through July and August.' },
    { q: 'What soil prep do Austin flower beds need?', a: 'Austin soil varies from lot to lot, and a bed planted in unamended ground struggles from the start. We work compost and quality topsoil into each bed, break up compacted clay so roots can spread, and set plants at the depth they need — that prep lets heat-tolerant perennials establish in their first season instead of sitting stalled.' },
  ],
  'flower-bed-planting/west-lake-hills': [
    { q: 'What can you plant in a shaded West Lake Hills bed?', a: 'Shade-tolerant color where the sun rarely reaches, with heat-tolerant perennials like Lantana and Salvia saved for the sunny pockets where the light breaks through. We prep the soil, set plants at proper spacing for Rollingwood and Davenport Ranch lots, and finish with crisp edging and mulch to hold moisture on slopes.' },
    { q: 'How do flower beds stay put on a steep West Lake Hills slope?', a: 'We terrace planting areas with stone edging so soil and mulch hold on the slope, and plant shade-tolerant varieties that root well under the oaks. Mulch is laid deep and held by the edging, so it stays in the bed through heavy rain instead of washing down the grade.' },
  ],
  'flower-bed-planting/dripping-springs': [
    { q: 'What plants work in a Dripping Springs flower bed?', a: 'Water-wise, heat-tolerant plants that fit the rugged Hill Country setting: perennials like Salvia, Lantana, and Black-Eyed Susan with seasonal color. Beds in Belterra, Caliterra, and Headwaters often sit on larger lots with native plantings nearby, so we design the bed to look good year-round without constant watering.' },
    { q: 'How do you build a flower bed on thin Dripping Springs soil?', a: 'We prep the thin soil first, then plant, then finish with crisp edging and mulch to hold moisture. A front-yard bed here is planned around sun, shade, and the lot, so the planting takes hold instead of struggling through the first summer.' },
  ],
  'flower-bed-planting/hutto': [
    { q: 'Can you build flower beds in a new Hutto yard?', a: 'Yes. Many Hutto beds in Star Ranch, Legends of Hutto, and Riverwalk start as bare dirt, so we begin with soil prep suited to Williamson County clay, then plant heat-tolerant perennials like Salvia, Lantana, and Black-Eyed Susan with seasonal annuals for fresh color. A new bed here is planned to root in and grow with the neighborhood.' },
    { q: 'How do you keep a new Hutto flower bed alive through summer?', a: 'With soil prep, the right plants, and mulch. We finish every bed with crisp edging and a mulch layer to hold summer moisture, so the planting establishes instead of drying out. New beds need that first season of care to root in properly.' },
  ],
  'flower-bed-planting/pflugerville': [
    { q: 'What grows well in a Pflugerville flower bed?', a: 'Heat-tolerant perennials like Lantana, Salvia, and Black-Eyed Susan give lasting color, while seasonal annuals add fresh color through the year. Pflugerville soil is a mix of clay and sandy loam that changes street by street, so we assess each bed before choosing plants and amending the soil.' },
    { q: 'How do you finish a Pflugerville flower bed?', a: 'With crisp edging and a mulch layer to hold moisture through summer heat and keep the front yard looking polished. Beds in Blackhawk, Falcon Pointe, and Avalon get the same treatment: soil assessed first, plants chosen for the spot, then edging and mulch to finish.' },
  ],
  'seasonal-cleanup/austin': [
    { q: 'Why do Austin yards need a fall cleanup?', a: 'Leaves left on an Austin lawn through fall can smother the grass and invite fungal problems. Our fall cleanup removes the leaf buildup, cleans out the beds, cuts back dead perennials, and leaves the property tidy heading into the cooler months — and that clean start in fall gives the landscape a much better beginning come spring.' },
    { q: 'What does a spring cleanup cover in Austin?', a: 'March and April are the months to get an Austin property in shape, before the heat arrives and growth takes off. We clear winter debris and dead plant material from beds, clean up overgrown edges, and leave the turf ready for the season. Starting clean means less work all summer, since weeds and dead growth never get a foothold.' },
  ],
  'seasonal-cleanup/west-lake-hills': [
    { q: 'Why is leaf cleanup a bigger job in West Lake Hills?', a: 'Mature oaks over West Lake Hills lots in Rollingwood and Davenport Ranch drop leaves, twigs, and limbs through much of the year, and the fall drop is heavy. Leaves left on the lawn smother the grass, while leaves in the beds pack down into a wet mat — so we remove them from lawns and beds, clear the steps and walks, and haul everything away.' },
    { q: 'How do you clean steep West Lake Hills lots safely?', a: 'With careful footing on slopes and around stonework. Stone steps and narrow walks get slick and cluttered when leaves pile up, which matters on steep ground, so we clear each step and walkway, blow off the grit, and cut back the growth crowding the edges, so the paths are safe to use again.' },
  ],
  'seasonal-cleanup/dripping-springs': [
    { q: 'What does a seasonal cleanup cover on a Dripping Springs lot?', a: 'Leaves, fallen limbs, and storm debris cleared from lawns, beds, and paths, with overgrown native growth cut back and everything hauled away. Properties in Belterra, Caliterra, and Headwaters often have larger lots with native plantings and natural areas, where debris collects along fence lines and in low spots.' },
    { q: 'How often should a Dripping Springs property get a seasonal cleanup?', a: 'At least twice a year, spring and fall, so the property looks tended and stays easier to maintain through the next stretch of growth. Larger lots with natural areas collect debris faster than a suburban yard, so the cleanup keeps the lot from getting ahead of you.' },
  ],
  'seasonal-cleanup/hutto': [
    { q: 'What does a seasonal cleanup include in Hutto?', a: 'Leaves and dead growth cleared from beds and lawns, overgrown shrubs and edges cut back, and branches and yard debris hauled away. Hutto homes in Star Ranch, Legends of Hutto, and Riverwalk are often newer lots where leaves, construction debris, and fast summer growth pile up between seasons.' },
    { q: 'Do new Hutto yards need a seasonal cleanup?', a: 'Yes. For freshly established yards, the visit gives the lawn and plantings a clean start so regular mowing and care can keep up. Newer neighborhoods along SH-130 often have freshly established lawns and beds that need steady help to stay ahead of weeds and fast growth.' },
  ],
  'seasonal-cleanup/pflugerville': [
    { q: 'What does a seasonal cleanup cover in Pflugerville?', a: 'Leaves and dead plant material cleared, overgrowth cut back, and branches and yard debris hauled away from the whole property. Pflugerville homes in Blackhawk, Falcon Pointe, Avalon, and Heatherwilde see leaves pile up in beds and along fences after every windy stretch, and summer growth quickly gets ahead of a busy household.' },
    { q: 'How often should a Pflugerville yard get a seasonal cleanup?', a: 'Spring and fall work well for most yards, with a single thorough visit enough to reset a yard that has gotten ahead of its owners. Homeowners who book a spring and fall cleanup each year rarely let the yard get ahead of them again.' },
  ],
  'yard-work/austin': [
    { q: 'What does a yard work visit cover in Austin?', a: 'Mowing, edging, string trimming around obstacles, blowing hard surfaces clean, raking, and general debris pickup — the whole yard handled in one trip instead of piecemeal. The list changes with the property, from small lots in Hyde Park and Zilker to larger properties in Circle C and Mueller.' },
    { q: 'Do you do yard work for Austin rentals?', a: 'Yes. Rentals across Austin need the same steady care as owner-occupied homes, and landlords and property managers often book recurring visits between tenants. We work from your list of tasks, whether that is a weekly tidy or a full cleanup of a neglected property, and we leave the yard looking sharp when we finish.' },
  ],
  'yard-work/west-lake-hills': [
    { q: 'What does yard work cover on a steep West Lake Hills lot?', a: 'Mowing on slopes, edging, string trimming, blowing hard surfaces clean, and raking up oak leaves, with a careful touch on steep ground. We trim around stone work and beds, clear leaves from entries and patios, and haul off what we collect — and a thorough blow-off matters as much as the cut itself when leaves pile up.' },
    { q: 'Why does the same crew matter for a West Lake Hills yard?', a: 'Steep, shaded lots reward consistency: the same crew learns where the slopes are tricky, which corners collect leaves, and how the shade falls across the lawn. Recurring weekly or bi-weekly visits keep that knowledge working for you, and a one-time cleanup is available when the yard needs a reset.' },
  ],
  'yard-work/hutto': [
    { q: 'What yard work do you handle in Hutto?', a: 'Clearing brush, hauling limbs, weeding beds, and tidying yards in Star Ranch, Legends of Hutto, and Riverwalk. Hutto yard work covers the outdoor jobs on new and growing lots, and newer neighborhoods along SH-130 often have freshly established lawns and beds that need steady help to stay ahead of weeds and fast growth.' },
    { q: 'Can you clear a Hutto yard in one visit?', a: 'Yes. Tell us the tasks on your list and we will work through them and haul away the material. We work through your list in one visit so the property stays tidy, and we haul away what we clear.' },
  ],
  'yard-work/pflugerville': [
    { q: 'What yard work do you handle in Pflugerville?', a: 'Weeding beds, clearing brush, hauling limbs, raking leaves, and tidying lots in Blackhawk, Falcon Pointe, Avalon, and Heatherwilde. Fast growth in the warm months can overwhelm a yard quickly, especially along fences and in side yards that are easy to overlook.' },
    { q: 'Do you haul away what you clear in Pflugerville?', a: 'Yes. We work through your list in one visit and haul away what we clear so the property stays tidy. A yard that gets ahead of its owners usually just needs one thorough visit to get back on track.' },
  ],
  'mulch-rock-installation/austin': [
    { q: 'Should I choose mulch or rock for my Austin yard?', a: 'Often both, in different places. We put hardwood or cedar mulch in planted beds where roots need moisture and soil that improves over time, and river rock or decomposed granite where the ground should stay dry and permanent. Hyde Park, Mueller, and Circle C yards each get the mix that fits how the space is used.' },
    { q: 'How does rock help with Austin rain?', a: 'Heavy Austin rain pools fast on flat lots and runs hard down slopes, so we shape river rock swales and dry creek beds that guide water away from foundations and walkways. The rock slows the flow, keeps soil from washing out, and looks intentional even when dry.' },
  ],
  'mulch-rock-installation/west-lake-hills': [
    { q: 'What ground cover works on a steep, shaded West Lake Hills lot?', a: 'One material cannot cover the whole yard. We install hardwood mulch under the oaks, keeping it clear of trunks, and use river rock and decomposed granite on slopes, steps, and drainage paths where mulch would wash downhill. Each zone gets what holds.' },
    { q: 'How do you build paths on a steep West Lake Hills lot?', a: 'With decomposed granite, which compacts into a level surface that drains well. We lay granite on walkways and between stone steps, edging it so it does not spill onto beds or the lawn, and we set stone borders along each bed so the ground cover stays put through heavy rain.' },
  ],
  'mulch-rock-installation/cedar-park': [
    { q: 'What mulch works best in Cedar Park beds?', a: 'Hardwood and cedar mulch, laid deep to hold moisture in beds that sit in a Hill Country mix of limestone and clay. We install it in beds in Buttercup Creek, Twin Creeks, and the Ranch at Brushy Creek, keeping it clear of stems and trunks, with crisp edging to separate beds from turf.' },
    { q: 'Where does rock work better than mulch in Cedar Park?', a: 'On paths and in sunny, low-water areas, where decomposed granite and river rock hold their shape through rain and foot traffic. Rock borders hold up where mulch would wash away, and we lay both so beds drain properly.' },
  ],
  'mulch-rock-installation/hutto': [
    { q: 'Can you mulch and rock a brand-new Hutto yard?', a: 'Yes. Many yards in Star Ranch, Legends of Hutto, and Riverwalk start as bare dirt that needs ground cover from the beginning. We install fresh mulch in new beds to hold moisture and keep weeds down while plantings establish, and lay decomposed granite and river rock on paths and in drainage areas where a tougher surface fits better.' },
    { q: 'How do you finish mulch and rock in a new Hutto bed?', a: 'With clean edging and borders that give each new bed a finished shape, and we grade ground cover so rain drains away from foundations and walkways. A new bed needs that shaping from the start, or water finds its own path.' },
  ],
  'mulch-rock-installation/leander': [
    { q: 'What ground cover works on a Leander Hill Country lot?', a: 'Deep mulch in beds to hold moisture around shade-tolerant plantings, and river rock and decomposed granite on slopes and paths where mulch would slide or wash away. Leander sits on the Hill Country edge, where thin, rocky soil over limestone dries fast and cedar shade changes what grows where.' },
    { q: 'How do you handle drainage with mulch and rock in Leander?', a: 'We shape drainage areas so summer storms move water away from the house, with stone borders and crisp edging that suit the rocky terrain. Beds in Travisso, Crystal Falls, and Bryson get the same treatment: mulch where it stays put, rock where it would not.' },
  ],
  'junk-haul-off/austin': [
    { q: 'What kinds of junk do you haul from Austin homes?', a: 'A garage full of boxes from the last move, a side yard stacked with broken patio furniture, and a brush pile from the spring oak trim that never got hauled. Our crew loads it all in one visit, working around narrow East Austin driveways, steep entries in Barton Hills, and tight alleys behind Hyde Park duplexes.' },
    { q: 'Do you haul storm debris in Austin?', a: 'Yes. A strong Central Texas storm can drop limbs across a yard in Zilker, Circle C, or Mueller overnight, and the city bulk pickup will not take most of it. We cut manageable limbs down to loadable lengths, gather scattered debris from lawns and beds, and haul the whole load away the same visit where access allows.' },
  ],
  'junk-haul-off/west-lake-hills': [
    { q: 'How do you handle a cleanout in a multi-level West Lake Hills home?', a: 'Carefully: steep driveways, stairs, and entries need a crew that works around them. We load furniture, appliances, and remodel debris room by room, protecting floors and door frames on the way out — a remodel or estate load here often means high-end material that takes two people to move safely through a narrow stairwell.' },
    { q: 'What storm debris do you haul in West Lake Hills?', a: 'Mature oaks over West Lake Hills yards drop limbs in storms and shed heavy leaf loads every season, and a shaded lot can hide a brush pile under the canopy for months. We gather limbs and leaves, cut long pieces down, and haul the load away, working under the trees without damaging roots or low branches.' },
  ],
  'junk-haul-off/dripping-springs': [
    { q: 'What can you haul off a Dripping Springs property?', a: 'Bulky household items, construction debris, and brush — clearing yards, garages, and storage areas in one visit where access allows. Properties in Belterra, Caliterra, and Headwaters often sit on larger lots, so a cleanout can mean brush piles, limbs, and storm debris across more ground than a suburban yard.' },
    { q: 'How do you handle brush and storm debris in Dripping Springs?', a: 'We load it and remove it, clearing the property so it is ready for its next use. Share what needs to go and where it sits, and we will clear the space — limbs, brush piles, and debris included — and leave the lot tidy.' },
  ],
  'pressure-washing/austin': [
    { q: 'What makes Austin driveways get dirty so fast?', a: 'Heat, humidity, oak pollen, and limestone dust coat driveways, patios, and siding fast. Concrete turns dark with algae, north-facing surfaces grow slippery mold, and fences collect years of grime. A spring wash clears the winter buildup before outdoor season, and shaded lots often need a second pass in fall.' },
    { q: 'Do you soft wash siding in Austin?', a: 'Yes. Siding, wood fencing, and delicate stone need a gentler approach than concrete, so we soft wash those surfaces with lower pressure and a cleaning solution that lifts dirt, grime, algae, and mold without forcing water behind the siding or chewing up wood. Tell us which surfaces are siding, wood, or stone when you request a quote, so the method matches the material.' },
  ],
  'pressure-washing/west-lake-hills': [
    { q: 'Why do West Lake Hills driveways get slippery?', a: 'The lots are steep and heavily shaded by mature oaks, so driveways, walkways, and patios grow slippery algae and collect leaf litter year-round. We wash driveways, sidewalks, patios, and stone steps, treating algae first and degreasing oil marks before the main pass. Shaded, north-facing surfaces here often need a wash twice a year, while sunnier entries do well with one spring cleaning.' },
    { q: 'How do you wash stone steps on a steep West Lake Hills lot?', a: 'Carefully, and with a soft wash on stone and wood where high pressure would cause damage. West Lake Hills homes often have stone steps, sloped walkways, and retaining walls that collect oak pollen and algae, and we work around the landscaping on the slope. Tell us about steep areas or delicate stone when you reach out, so the access and method are planned before work starts.' },
  ],
  'pressure-washing/cedar-park': [
    { q: 'What does pressure washing remove from Cedar Park concrete?', a: 'Limestone dust and oak pollen that settle into concrete pores, stone walls, and patio joints. We wash driveways, sidewalks, patios, and pool decks, treat algae on shaded or north-facing surfaces, and soft wash siding and wood fencing to avoid damage.' },
    { q: 'How often should a Cedar Park home be pressure washed?', a: 'A spring wash clears the winter grime before outdoor season, and heavily shaded lots around the area\'s oaks often need a second cleaning in fall. Homes in Buttercup Creek, Twin Creeks, and Cypress Canyon see the most buildup where shade holds moisture.' },
  ],
  'pressure-washing/dripping-springs': [
    { q: 'What surfaces do you pressure wash in Dripping Springs?', a: 'Driveways, sidewalks, patios, and pool decks, with algae treated on shaded surfaces and siding and fencing soft washed where high pressure would cause damage. Properties in Belterra, Caliterra, and Headwaters often have long driveways and big patios, so there is more surface to keep clean.' },
    { q: 'How often should a Dripping Springs property be washed?', a: 'Most homes here do well with a spring wash and a second pass in fall for shaded or north-facing areas. Larger lots mean more surface, and native plantings shed debris onto outdoor surfaces through the year.' },
  ],
  'pressure-washing/georgetown': [
    { q: 'What does pressure washing remove from a Georgetown driveway?', a: 'Oil stains, tire marks, and algae streaks, plus new construction dust that makes it worse. We wash driveways, sidewalks, patios, and garage floors, degrease oil spots first, and soft wash siding and fences where pressure alone would cause damage.' },
    { q: 'Do Sun City homes need pressure washing more often?', a: 'Shaded patios and north-facing entries often need a second wash in fall, since algae grows fastest where the sun rarely reaches. Newer concrete in Wolf Ranch, Berry Creek, Crystal Falls, and Cimarron Hills shows every stain, so a regular wash keeps it looking new.' },
  ],
  'interior-painting/austin': [
    { q: 'How do you prep older Austin homes for interior painting?', a: 'Older homes in Hyde Park and Tarrytown often have worn plaster, layered paint, and trim that has been painted many times. We take time on sanding, patching, and caulking so the new coat sits smooth instead of showing every old edge. Tell us about peeling areas or soft spots up front so the prep is in the scope, not a surprise mid-job.' },
    { q: 'How does Austin sun affect paint color?', a: 'Austin sun is strong, and it changes how a color reads from morning to afternoon. Rooms with big west-facing windows can make a warm color look much deeper by evening, while shaded rooms under live oaks stay cooler and darker. We can paint sample patches on the wall so you see the color in your own light before the full job starts.' },
  ],
  'interior-painting/west-lake-hills': [
    { q: 'How do you paint a multi-level West Lake Hills home?', a: 'Carefully, from prep to final coat. We protect floors, built-ins, and custom finishes, repair drywall scuffs first, and keep the job site tidy each day. Multi-level layouts mean tall stairwells and vaulted ceilings, and we take the time to cut clean lines on every one.' },
    { q: 'Can paint brighten a shaded West Lake Hills room?', a: 'Yes. Mature oaks shade many West Lake Hills lots, and that shade can leave interior rooms feeling dark even on a bright day. A lighter wall color with bright white trim opens up a shaded living room or bedroom without changing the furniture. We can paint samples on the darkest walls first, so you see the lift in your own light before committing to the whole room.' },
  ],
  'interior-painting/lakeway': [
    { q: 'What does interior painting cover in a Lakeway home?', a: 'Walls, ceilings, and trim, with drywall repaired before painting and rooms refreshed that have faded or scuffed over years of use. Lakeway homes in Rough Hollow, Serene Hills, and Flintrock Falls are often larger lake-area properties with big living spaces, multiple bedrooms, and tall ceilings.' },
    { q: 'Can a color update change a large Lakeway home?', a: 'Yes. A color update can make a large home feel warmer and more current, especially in rooms with Hill Country views that deserve a clean backdrop. Tell us the rooms, colors, and timing and we will confirm the scope.' },
  ],
  'exterior-painting/austin': [
    { q: 'What wears down Austin exterior paint?', a: 'Strong sun, summer storms, oak pollen, and limestone dust — and paint that was not prepped well peels early. We wash the surfaces, scrape loose paint, caulk gaps, and prime bare wood before any finish coat goes on. That prep is what makes a paint job last in Austin, and it is part of every exterior scope we agree with you.' },
    { q: 'Do you paint older Austin bungalows?', a: 'Yes. Older bungalows in Hyde Park and Tarrytown often have wood siding, cracked trim, and worn window frames that need real prep before painting. We repair what we can, prime the bare wood, and paint siding, trim, doors, and shutters with a weather-resistant finish built for heat and humidity. Tell us about any soft or rotted wood up front so the scope covers it honestly.' },
  ],
  'exterior-painting/west-lake-hills': [
    { q: 'How do you paint a steep West Lake Hills lot?', a: 'With careful access planning. We set up ladders and lifts around slopes, mature oaks, and stone walls, and we protect the landscaping below as we work. Tall walls and multi-level exteriors take more time, and the estimate should reflect the access work before painting starts.' },
    { q: 'Why do shaded West Lake Hills walls need special prep?', a: 'Shaded, north-facing walls often collect moisture and mildew where oak cover keeps the sun away. We wash those walls thoroughly, check for peeling and soft spots, and prep them carefully before painting with a finish suited to damp, shaded conditions. A repaint that skips the shaded side will fail there first, so we give those walls the same care as the sunny front.' },
  ],
  'exterior-painting/lakeway': [
    { q: 'How do you prep a Lakeway home for exterior paint?', a: 'We wash every surface, then scrape, caulk, and prime before any paint goes on. Lakeway homes in Rough Hollow, Serene Hills, and Flintrock Falls face strong sun and lake humidity, both of which wear paint down, so the prep decides how long the finish lasts.' },
    { q: 'What wears exterior paint down fastest in Lakeway?', a: 'Sun and lake humidity. Homes backing to Lake Travis often need extra attention on sun-exposed walls and trim, which fade fastest. We use weather-resistant finishes made for Central Texas heat and storms, and we paint siding, trim, doors, and shutters as one job.' },
  ],
  'make-ready-services/austin': [
    { q: 'How fast can an Austin rental be turned between tenants?', a: 'An Austin rental between tenants has a short window: the last tenant is out, the next showing is already on the calendar, and the unit has to look ready. We handle the interior clean, the haul-off, the touch-ups, and the exterior tidy in one coordinated visit, from East Austin duplexes to Circle C family homes and Mueller townhouses.' },
    { q: 'What do property managers get besides a clean unit in Austin?', a: 'They get to know what was done, what was found, and what still needs a decision. We confirm the scope before we start, note condition issues we find along the way, and leave the unit ready for your walkthrough. Managers with several units turning over at once can send locations and dates together, and we line the work up in an order that keeps every unit on schedule.' },
  ],
  'make-ready-services/west-lake-hills': [
    { q: 'What makes a West Lake Hills make-ready different?', a: 'The homes are high-end, in Rollingwood and Davenport Ranch, on steep lots with multi-level layouts. A make-ready here means careful, detail-oriented work: a deep clean of kitchens and baths, haul-off of what was left behind, touch-ups on scuffed walls and trim, and a yard tidy — with extra care on stairs and entries.' },
    { q: 'What exterior work does a West Lake Hills make-ready include?', a: 'More than a mow. Steep lots shaded by mature oaks mean leaf litter on walkways, algae on shaded stone steps, and a yard that needs a careful tidy without disturbing the landscaping. We clear the entries and walkways, tidy the yard, and leave the approach to the front door clean for the first showing.' },
  ],
  'tenant-turnover-services/austin': [
    { q: 'How quickly can an Austin turnover be done?', a: 'A turnover starts the day the keys come back, and every day the unit sits empty is a day without rent. We move fast without cutting corners: trash-out and debris removal first, then repairs and paint touch-ups, then a deep clean, then exterior work — and a final walkthrough with photos before the unit goes back on the market.' },
    { q: 'What does a move-out usually leave behind in Austin?', a: 'A familiar mix: furniture the tenant did not take, bags of trash by the back door, a fridge that needs a real clean, and scuffs along every hallway wall. We clear the leftovers first, then clean top to bottom, touching up walls and trim so the next walkthrough holds up.' },
  ],
  'tenant-turnover-services/west-lake-hills': [
    { q: 'How does a multi-level West Lake Hills turnover work?', a: 'Floor by floor. A West Lake Hills rental often spans several levels: stairs and landings need careful cleaning, upper floors need the same attention as the main level, and the carry route for haul-off runs through entries that show every scuff. We finish each level before moving on, and we protect stairs and door frames as we load material out.' },
    { q: 'What does the exterior step of a West Lake Hills turnover cover?', a: 'The exterior step comes after the trash-out, the touch-ups, and the deep clean. On a steep, oak-shaded lot it means clearing leaf litter from walkways, treating algae on shaded stone steps, and tidying the yard without disturbing the landscaping, so the approach to the front door is clean for the first showing.' },
  ],
};
