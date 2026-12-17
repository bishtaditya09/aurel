import heroLiving from '../assets/images/luxury_living_room_hero_1797429901973.webp';
import heroLivingSm from '../assets/images/luxury_living_room_hero_1797429901973-sm.webp';
import studioStillLife from '../assets/images/editorial_architectural_still_life_1797429900349.webp';
import studioStillLifeSm from '../assets/images/editorial_architectural_still_life_1797429900349-sm.webp';
import stillHouseMain from '../assets/images/the_still_house_interior_1797429925573.webp';
import stillHouseMainSm from '../assets/images/the_still_house_interior_1797429925573-sm.webp';
import stillHouseDetail from '../assets/images/the_still_house_bedroom_sanctuary_1797429938587.webp';
import stillHouseDetailSm from '../assets/images/the_still_house_bedroom_sanctuary_1797429938587-sm.webp';
import casaFormaMain from '../assets/images/casa_forma_interior_gallery_1797429939689.webp';
import casaFormaMainSm from '../assets/images/casa_forma_interior_gallery_1797429939689-sm.webp';
import casaFormaDetail from '../assets/images/casa_forma_luxury_kitchen_1797429938080.webp';
import casaFormaDetailSm from '../assets/images/casa_forma_luxury_kitchen_1797429938080-sm.webp';
import oliveResidenceMain from '../assets/images/olive_residence_dining_room_1797429922438.webp';
import oliveResidenceMainSm from '../assets/images/olive_residence_dining_room_1797429922438-sm.webp';
import oliveResidenceDetail from '../assets/images/olive_residence_bathroom_1797429940157.webp';
import oliveResidenceDetailSm from '../assets/images/olive_residence_bathroom_1797429940157-sm.webp';
import atelier08Main from '../assets/images/atelier_no_08_interior_1797429921126.webp';
import atelier08MainSm from '../assets/images/atelier_no_08_interior_1797429921126-sm.webp';
import atelier08Detail from '../assets/images/atelier_consultation_salon_1797429938030.webp';
import atelier08DetailSm from '../assets/images/atelier_consultation_salon_1797429938030-sm.webp';
import philosophyColonnade from '../assets/images/design_philosophy_colonnade_1797429924444.webp';
import philosophyColonnadeSm from '../assets/images/design_philosophy_colonnade_1797429924444-sm.webp';
import serviceStyling from '../assets/images/services_interior_styling_1797429924057.webp';
import serviceStylingSm from '../assets/images/services_interior_styling_1797429924057-sm.webp';

export const STUDIO_MEDIA = {
  hero: {
    src: heroLiving,
    srcSet: `${heroLivingSm} 720w, ${heroLiving} 1344w`,
    alt: 'Minimalist European luxury living room with travertine coffee table, ivory bouclé sofa, and tall sheer linen drapery',
  },
  studioIntro: {
    src: studioStillLife,
    srcSet: `${studioStillLifeSm} 640w, ${studioStillLife} 864w`,
    alt: 'Tactile architectural study of Roman travertine, fluted pale oak joinery, limewash plaster, and handmade stoneware',
  },
  philosophy: {
    src: philosophyColonnade,
    srcSet: `${philosophyColonnadeSm} 720w, ${philosophyColonnade} 1344w`,
    alt: 'Minimalist limestone colonnade corridor bathed in soft golden-hour sunlight and elongated architectural shadows',
  },
};

export const PROJECTS = [
  {
    slug: 'the-still-house',
    number: '01',
    title: 'The Still House',
    category: 'Residential',
    subtitle: 'Minimalist residential interior',
    concept:
      'An exercise in quiet restraint—where hand-troweled limewash, smoked oak, and diffused garden light compose a sanctuary free from visual noise.',
    typology: 'Private Residence',
    scope: 'Spatial Architecture, Custom Joinery & Furnishing',
    area: '340 sq m',
    status: 'Design Concept Study',
    heroImage: stillHouseMain,
    heroSrcSet: `${stillHouseMainSm} 720w, ${stillHouseMain} 1152w`,
    heroAlt:
      'The Still House living room featuring warm sand limewash walls, low natural linen daybed, monolithic limestone hearth, and dark bronze garden windows',
    detailImage: stillHouseDetail,
    detailSrcSet: `${stillHouseDetailSm} 640w, ${stillHouseDetail} 864w`,
    detailAlt:
      'The Still House primary bedroom with pale oak bed frame, oatmeal Belgian linen bedding, and floating travertine bedside plinth',
    layoutVariant: 'landscape-left',
    materials: [
      'Hand-Troweled Limewash',
      'Smoked European Oak',
      'Honed Limestone',
      'Undyed Belgian Linen',
    ],
    narrative: [
      'Conceived as an antidote to visual excess, The Still House strips residential living back to proportion, daylight, and honest materiality. Continuous mineral plaster walls soften incoming northern light, creating subtle tonal shifts from morning through dusk without decorative interruption.',
      'Custom pale oak millwork conceals storage behind flush architectural planes, allowing a monolithic limestone hearth and low-slung linen seating to anchor the room in calm, tactile permanence.',
    ],
    spatialNotes: [
      {
        title: 'Daylight Choreography',
        detail:
          'Slender blackened-bronze glazing frames the exterior mist while drawing diffused light deep across the oak floorboards.',
      },
      {
        title: 'Monolithic Hearth',
        detail:
          'Carved from single-block honed limestone to act as a quiet sculptural anchor between living and dining zones.',
      },
      {
        title: 'Acoustic Serenity',
        detail:
          'Heavy unbleached Belgian linen drapery and soft mineral finishes absorb ambient sound throughout the private suites.',
      },
    ],
  },
  {
    slug: 'casa-forma',
    number: '02',
    title: 'Casa Forma',
    category: 'Residential',
    subtitle: 'Contemporary luxury residence',
    concept:
      'Sculptural volume meets tactile warmth across a double-height residence anchored by curved plaster and vein-cut travertine.',
    typology: 'Contemporary Residence',
    scope: 'Interior Architecture & Bespoke Stonework',
    area: '520 sq m',
    status: 'Design Concept Study',
    heroImage: casaFormaMain,
    heroSrcSet: `${casaFormaMainSm} 640w, ${casaFormaMain} 864w`,
    heroAlt:
      'Casa Forma double-height gallery space with sculptural curved plaster staircase, fluted oak millwork, and honed travertine floors',
    detailImage: casaFormaDetail,
    detailSrcSet: `${casaFormaDetailSm} 720w, ${casaFormaDetail} 1344w`,
    detailAlt:
      'Casa Forma architectural kitchen featuring monolithic vein-cut travertine island, seamless smoked oak cabinetry, and bronze linear lighting',
    layoutVariant: 'portrait-right',
    materials: [
      'Vein-Cut Roman Travertine',
      'Brushed Smoked Oak',
      'Architectural Lime Plaster',
      'Aged Patinated Bronze',
    ],
    narrative: [
      'Casa Forma explores the tension between monumental scale and intimate domesticity. A sweeping double-height gallery welcomes daylight from a high clerestory skylight, washing over a curved plaster staircase that reads like a quiet piece of inhabited sculpture.',
      'In the adjacent culinary gallery, a monolithic vein-cut travertine island balances tall, seamless smoked oak joinery—demonstrating how architectural clarity and tactile warmth elevate everyday rituals.',
    ],
    spatialNotes: [
      {
        title: 'Sculptural Circulation',
        detail:
          'A continuous hand-finished plaster stair curves softly between levels without visible handrails or structural clutter.',
      },
      {
        title: 'Stone Monoliths',
        detail:
          'Large-format honed travertine slabs transition seamlessly from gallery floors into bespoke kitchen worktops.',
      },
      {
        title: 'Clerestory Illumination',
        detail:
          'Overhead daylight tracks natural time across fluted timber walls, reducing reliance on artificial fixtures by day.',
      },
    ],
  },
  {
    slug: 'the-olive-residence',
    number: '03',
    title: 'The Olive Residence',
    category: 'Residential',
    subtitle: 'Warm Mediterranean-inspired home',
    concept:
      'Sun-washed plaster arches and weathered oak frame a slow dialogue between interior stillness and courtyard olive groves.',
    typology: 'Courtyard Villa',
    scope: 'Full Interior Direction & Material Curation',
    area: '410 sq m',
    status: 'Design Concept Study',
    heroImage: oliveResidenceMain,
    heroSrcSet: `${oliveResidenceMainSm} 720w, ${oliveResidenceMain} 1344w`,
    heroAlt:
      'The Olive Residence dining room with hand-troweled ivory lime plaster archway opening to an olive courtyard and aged oak dining table',
    detailImage: oliveResidenceDetail,
    detailSrcSet: `${oliveResidenceDetailSm} 640w, ${oliveResidenceDetail} 864w`,
    detailAlt:
      'The Olive Residence sanctuary bathroom with carved limestone basin, recessed arched niche, and unlacquered brass fixtures',
    layoutVariant: 'landscape-offset',
    materials: [
      'Ivory Lime Plaster',
      'Weathered White Oak',
      'Honed Sandstone',
      'Woven Rush & Raw Linen',
    ],
    narrative: [
      'Rooted in coastal Mediterranean vernacular yet refined through contemporary restraint, The Olive Residence blurs the boundary between shaded interior rooms and sun-drenched limestone terraces. Deeply set plaster archways temper afternoon glare into a soft amber glow.',
      'Every piece—from the time-worn oak dining table and woven rush seating to the carved monolithic limestone bath basin—was selected to patinate gracefully with age, sun, and daily use.',
    ],
    spatialNotes: [
      {
        title: 'Threshold Architecture',
        detail:
          'Thick lime-plaster portals frame views of mature olive trees like living architectural compositions.',
      },
      {
        title: 'Natural Patina',
        detail:
          'Unlacquered brass, oiled timber, and raw limestone deepen in character over decades rather than wearing out.',
      },
      {
        title: 'Passive Cross-Breeze',
        detail:
          'Aligned courtyard openings and billowing sheer linen drapery invite natural coastal airflow throughout the villa.',
      },
    ],
  },
  {
    slug: 'atelier-no-08',
    number: '04',
    title: 'Atelier No. 08',
    category: 'Commercial',
    subtitle: 'Boutique commercial space',
    concept:
      'A composed gallery-like showroom and consultation salon where fluted timber and monolithic stone invite unhurried discovery.',
    typology: 'Boutique Showroom & Studio',
    scope: 'Spatial Brand Identity, Display Joinery & Lighting',
    area: '195 sq m',
    status: 'Design Concept Study',
    heroImage: atelier08Main,
    heroSrcSet: `${atelier08MainSm} 640w, ${atelier08Main} 864w`,
    heroAlt:
      'Atelier No. 08 boutique commercial interior with fluted warm oak wall panelling, travertine display plinths, and recessed warm cove lighting',
    detailImage: atelier08Detail,
    detailSrcSet: `${atelier08DetailSm} 720w, ${atelier08Detail} 1344w`,
    detailAlt:
      'Atelier No. 08 private consultation salon with curved linen armchairs, sculpted travertine table, and floor-to-ceiling sheer drapery',
    layoutVariant: 'portrait-compact',
    materials: [
      'Fluted European Oak',
      'Honed Roman Travertine',
      'Patinated Dark Bronze',
      'Natural Bouclé & Linen',
    ],
    narrative: [
      'Designed as an intimate physical expression of quiet luxury, Atelier No. 08 rejects conventional retail density in favour of gallery-paced stillness. Rhythmically fluted oak panelling wraps the perimeter, conceiving subtle shadow lines under warm recessed cove illumination.',
      'Beyond the public plinth gallery sits a sheltered consultation salon—where curved bouclé seating and draped daylight encourage unhurried dialogue around curated material trays.',
    ],
    spatialNotes: [
      {
        title: 'Gallery Pacing',
        detail:
          'Generous circulation around monolithic travertine plinths invites quiet examination of each curated object.',
      },
      {
        title: 'Tactile Brand Language',
        detail:
          'Warm timber fluting and patinated bronze shelving communicate craftsmanship without overt signage or branding.',
      },
      {
        title: 'Private Salon',
        detail:
          'Acoustic drapery separates the bespoke client consultation room into an intimate sanctuary for specification reviews.',
      },
    ],
  },
];

export const SERVICES = [
  {
    id: 'residential-interiors',
    number: '01',
    title: 'Residential Interiors',
    summary: 'Thoughtful spaces designed around individual lifestyles.',
    description:
      'From architectural spatial planning and bespoke millwork to full material specification, we craft private residences anchored in natural light, tactile calm, and enduring proportion.',
    deliverables: [
      'Spatial architecture & flow optimisation',
      'Custom joinery, kitchens & stonework detailing',
      'Full architectural lighting & material schedules',
    ],
    image: stillHouseDetail,
    imageSrcSet: `${stillHouseDetailSm} 640w, ${stillHouseDetail} 864w`,
    imageAlt: 'Serene minimalist bedroom interior crafted in warm oak, limewash plaster, and natural linen',
  },
  {
    id: 'commercial-interiors',
    number: '02',
    title: 'Commercial Interiors',
    summary: 'Distinctive environments that communicate brand identity.',
    description:
      'We shape flagship showrooms, boutique hospitality spaces, and creative studios where architecture embodies brand ethos through atmosphere, materiality, and thoughtful spatial pacing.',
    deliverables: [
      'Brand spatial translation & customer journey',
      'Bespoke display plinths & reception architecture',
      'Acoustic control & atmospheric lighting design',
    ],
    image: atelier08Detail,
    imageSrcSet: `${atelier08DetailSm} 720w, ${atelier08Detail} 1344w`,
    imageAlt: 'Private boutique consultation salon with curved linen armchairs and travertine table',
  },
  {
    id: 'interior-styling',
    number: '03',
    title: 'Interior Styling',
    summary: 'Carefully curated materials, furniture and finishing details.',
    description:
      'The final layer that brings architecture to life—uniting sculptural collectible furniture, natural textiles, stoneware, and subtle tonal objects into an effortless whole.',
    deliverables: [
      'Furniture, textile & collectible object curation',
      'Custom drapery, upholstery & tactile layering',
      'On-site editorial placement & finishing direction',
    ],
    image: serviceStyling,
    imageSrcSet: `${serviceStylingSm} 640w, ${serviceStyling} 864w`,
    imageAlt: 'Sculptural travertine side table with architecture monograph, stoneware vessel, and olive branch',
  },
];

export const PROCESS_STAGES = [
  {
    number: '01',
    title: 'Discover',
    description:
      'Understanding architecture, natural light, and daily rhythms through an unhurried initial study of site and intention.',
  },
  {
    number: '02',
    title: 'Conceptualise',
    description:
      'Translating intuition into cohesive spatial compositions, tactile material palettes, and proportion-driven volume studies.',
  },
  {
    number: '03',
    title: 'Refine',
    description:
      'Resolving bespoke joinery profiles, stone junctions, lighting temperatures, and custom furnishings to exacting detail.',
  },
  {
    number: '04',
    title: 'Realise',
    description:
      'Coordinating artisans, fabricators, and final object placement so the finished space settles effortlessly into stillness.',
  },
];
