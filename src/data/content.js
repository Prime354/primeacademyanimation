/**
 * ============================================================================
 * PRIME ACADEMY — 3D ANIMATION LANDING PAGE CONTENT & CONFIGURATION
 * ============================================================================
 * Edit this file to update business details, phone numbers, Gala Empire address,
 * animation course tracks, curriculum modules, student projects, and stats.
 * ============================================================================
 */

export const BUSINESS_INFO = {
  name: 'Prime Academy',
  tagline: 'Digital Art With Excellence',
  since: '2013',
  positioning: 'Ahmedabad’s top Institute for Animation & Creative Education.',
  // TODO: Confirm award wording & citation with client before publishing.
  awardBadge: 'National Award Winner — Best Animation Institute in Ahmedabad',
  website: 'primeacademyindia.com',
  websiteUrl: 'https://primeacademyindia.com',
  phones: [
    {
      display: '+91 90332 22499',
      raw: '+919033222499',
      shortDisplay: '90332 22499',
    },
    {
      display: '+91 98253 08959',
      raw: '+919825308959',
      shortDisplay: '98253 08959',
    },
  ],
  whatsappUrl:
    'https://wa.me/919033222499?text=Hi%2C%20I%27m%20interested%20in%20the%20Animation%20Course%20at%20Prime%20Academy.%20Please%20share%20the%20course%20details%20and%20duration.',
  emails: ['info@primeacademyindia.com'],
  social: {
    instagram: 'https://www.instagram.com/primeacademyindia/',
    facebook: 'https://www.facebook.com/primeacademyabd/',
  },
  branches: [
    {
      id: 'gala-empire',
      name: 'Prime Academy — Gala Empire, Thaltej',
      shortName: 'Gala Empire, Thaltej',
      address:
        '601, Gala Empire, Opp. Doordarshan Metro Station, Drive-In Road, Thaltej, Ahmedabad, Gujarat 380054',
      // Replace with exact Google Maps Embed URL from Google Maps -> Share -> Embed a map
      mapEmbedUrl:
        'https://maps.google.com/maps?q=601+Gala+Empire,+Opp.+Doordarshan+Metro+Station,+Drive-In+Road,+Thaltej,+Ahmedabad,+Gujarat+380054&t=&z=16&ie=UTF8&iwloc=&output=embed',
      mapDirectionsUrl:
        'https://www.google.com/maps/search/?api=1&query=601+Gala+Empire+Opp+Doordarshan+Metro+Station+Drive-In+Road+Thaltej+Ahmedabad+380054',
    },
  ],
  copyright: '© 2013 - 2026 Prime Academy',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Courses & Syllabus', href: '#learn' },
  { label: 'Student Work', href: '#showcase' },
  { label: 'Careers', href: '#careers' },
  { label: 'Why Prime', href: '#why-prime' },
  { label: 'Location', href: '#contact' },
];

export const HERO_DATA = {
  badges: ['National Award Winning Institute'],
  title: 'Build Your Career in 3D Animation & Digital Art',
  subtitle:
    'Turn your creativity into studio-ready 3D characters, animated short films, and production reels with hands-on training in Ahmedabad.',
  primaryCta: 'Enquire Now',
  secondaryCta: 'Call 90332 22499',
  highlights: [
    '100% Practical Studio Training',
    '100% Job Assistance',
    'Industry Mentors & Live Projects',
  ],
};

// Requested 3D Animation Course Tracks (Course | Duration | Course Content)
export const ANIMATION_COURSES_TABLE = [
  {
    id: 'basic-animation',
    course: 'Basic Animation',
    duration: '6–7 Months',
    content: 'Professional 3D Modeling & Animation',
  },
  {
    id: 'animation-foundation',
    course: 'Animation Foundation',
    duration: '18–20 Months',
    content: '3D Animation, 2D Animation & Motion Graphics',
  },
  {
    id: 'animation-advance',
    course: 'Animation Advance',
    duration: '28–32 Months',
    content:
      'Comprehensive Animation Training, Advanced Animation Techniques & Complete Production Workflow',
  },
];

// 2. WHAT YOU WILL LEARN — 9 Core Production Modules
export const LEARN_MODULES = [
  {
    id: 'modeling',
    title: '3D Modeling',
    iconKey: 'cube',
    tag: 'Assets & Environments',
    description:
      'Build clean-topology props, vehicles, environments, and hard-surface assets ready for animation and games.',
  },
  {
    id: 'sculpting',
    title: '3D Sculpting',
    iconKey: 'sculpt',
    tag: 'High-Detail Anatomy',
    description:
      'Sculpt expressive characters, creatures, facial anatomy, and organic surface details in ZBrush.',
  },
  {
    id: 'texturing-shading',
    title: '3D Texturing & Shading',
    iconKey: 'brush',
    tag: 'PBR Materials',
    description:
      'Paint realistic skin, metal, fabric, and weathered surfaces with UV mapping and PBR shading pipelines.',
  },
  {
    id: 'lighting-rendering',
    title: 'Lighting & Rendering',
    iconKey: 'light',
    tag: 'Mood & LookDev',
    description:
      'Shape cinematic depth with studio lighting, HDRI setups, V-Ray, Corona, and Arnold multi-pass rendering.',
  },
  {
    id: 'character-rigging',
    title: 'Character Rigging',
    iconKey: 'rig',
    tag: 'Skeleton & Facial Rigs',
    description:
      'Construct custom biped and quadruped skeletons, IK/FK systems, skin weights, and expressive facial controls.',
  },
  {
    id: 'mechanical-rigging',
    title: 'Mechanical Rigging',
    iconKey: 'gears',
    tag: 'Vehicles & Robotics',
    description:
      'Engineer precision rigs for vehicles, hydraulic joints, robots, weapons, and hard-surface mechanisms.',
  },
  {
    id: '3d-animation',
    title: '3D Animation',
    iconKey: 'animation',
    tag: 'Acting & Motion',
    description:
      'Master the 12 principles of animation, weight, body mechanics, walk cycles, lip-sync, and character acting.',
  },
  {
    id: 'vfx',
    title: 'Visual Effects (VFX)',
    iconKey: 'vfx',
    tag: 'Simulations & FX',
    description:
      'Create dynamic fluids, fire, smoke, destruction, and particle effects using RealFlow, Chaos Phoenix, and After Effects.',
  },
  {
    id: 'live-action-integration',
    title: 'Live-Action Filmmaking & Integration',
    iconKey: 'film',
    tag: 'Camera & Compositing',
    description:
      'Combine live-action footage with CG assets through camera matching, lighting integration, editing, and compositing.',
  },
];

// Software Marquee — exact 14 tools covered
export const SOFTWARE_TOOLS = [
  { name: 'Autodesk Maya', short: 'MY', role: '3D Animation & Rigging' },
  { name: 'Autodesk 3ds Max', short: '3D', role: '3D Modeling & Visualization' },
  { name: 'Adobe Photoshop', short: 'PS', role: 'Textures & Concept Art' },
  { name: 'Adobe Premiere Pro', short: 'PR', role: 'Film & Reel Editing' },
  { name: 'Adobe After Effects', short: 'AE', role: 'Motion & Compositing' },
  { name: 'Adobe Animate', short: 'AN', role: '2D Character Animation' },
  { name: 'Blender', short: 'BL', role: '3D Modeling & Animation' },
  { name: 'ZBrush', short: 'ZB', role: 'Digital Sculpting' },
  { name: 'Adobe Substance 3D Painter', short: 'SP', role: 'PBR Texturing' },
  { name: 'RealFlow', short: 'RF', role: 'Fluid & Dynamics Sim' },
  { name: 'Chaos Phoenix', short: 'PX', role: 'Fire, Smoke & Liquid FX' },
  { name: 'Chaos V-Ray', short: 'VR', role: 'Photorealistic Rendering' },
  { name: 'Chaos Corona', short: 'CR', role: 'Lighting & Rendering' },
  { name: 'Autodesk Arnold', short: 'AR', role: 'Production Raytracing' },
];

// 3. STUDENT PROJECT SHOWCASE
// TODO: Replace placeholder thumbnails with real student renders, videos & photos.
export const PORTFOLIO_ITEMS = [
  {
    id: 'proj-1',
    title: 'Hero Mech — Walk Cycle & Combat Reel',
    category: 'Student Animations',
    student: 'Batch Project • Maya',
    accent: '#FF4A1C',
    bgStart: '#1D1408',
    bgEnd: '#3B2006',
    summary:
      'Full keyframe character animation study demonstrating weight shifts, secondary motion, and dynamic camera framing.',
  },
  {
    id: 'proj-2',
    title: 'Guardian Warrior — 3D Character Sculpt',
    category: '3D Characters',
    student: 'Batch Project • ZBrush & Substance',
    accent: '#FFC83D',
    bgStart: '#141414',
    bgEnd: '#2B170A',
    summary:
      'High-detail anatomical character sculpted in ZBrush, retopologized in Maya, and textured with PBR maps.',
  },
  {
    id: 'proj-3',
    title: 'The Last Lantern — 3D Animated Short Film',
    category: 'Short Films',
    student: 'Team Production • Maya & Premiere Pro',
    accent: '#E2380F',
    bgStart: '#1F1304',
    bgEnd: '#462608',
    summary:
      'End-to-end student short film covering storyboarding, custom rigging, lighting, multi-pass rendering, and final edit.',
  },
  {
    id: 'proj-4',
    title: 'Heritage Courtyard — Lighting & Render Study',
    category: 'Creative Projects',
    student: 'Batch Project • 3ds Max & Arnold',
    accent: '#F8A300',
    bgStart: '#171717',
    bgEnd: '#352208',
    summary:
      'Atmospheric architectural & environment lighting study with realistic shaders and volumetric sunbeams.',
  },
  {
    id: 'proj-5',
    title: 'Biped Facial & Body Rigging Showreel',
    category: 'Student Animations',
    student: 'Batch Project • Maya Rigging',
    accent: '#FF6B3D',
    bgStart: '#1A1109',
    bgEnd: '#3D1D08',
    summary:
      'Clean IK/FK spine and limb rig paired with expressive blendshape controls tested in dialogue animation.',
  },
  {
    id: 'proj-6',
    title: 'Cyber Alley — Real-Time Unreal Scene',
    category: 'Creative Projects',
    student: 'Batch Project • Blender & Unreal Engine',
    accent: '#FFC83D',
    bgStart: '#121212',
    bgEnd: '#2F1D06',
    summary:
      'Game-ready modular street props lit in real time with dynamic reflections and cinematic sequencer shots.',
  },
];

// 4. CAREER OPPORTUNITIES
export const CAREER_PATHS = [
  {
    id: 'car-character-artist',
    title: '3D Character Artist',
    iconKey: 'cube',
    scope: 'Animation • Games • Films',
    description:
      'Sculpt, model, and texture memorable characters and creatures in ZBrush, Maya, and Substance 3D Painter.',
  },
  {
    id: 'car-environment-artist',
    title: '3D Environment Artist',
    iconKey: 'environment',
    scope: 'Feature Films • Gaming • Sets',
    description:
      'Design expansive 3D worlds, architectural props, foliage, and atmospheric production sets.',
  },
  {
    id: 'car-character-animator',
    title: '3D Character Animator',
    iconKey: 'animation',
    scope: 'Feature Animation • OTT • Studios',
    description:
      'Bring characters to life through believable acting, body mechanics, facial expressions, and storytelling motion.',
  },
  {
    id: 'car-product-mechanical',
    title: '3D Product & Mechanical Animator',
    iconKey: 'gears',
    scope: 'Product Viz • Engineering • Commercials',
    description:
      'Animate machinery, vehicles, gadgets, and exploded product demos with technical precision.',
  },
  {
    id: 'car-vfx-fx',
    title: 'VFX Artist / FX Technical Artist',
    iconKey: 'magic',
    scope: 'Movies • Web Series • Post Houses',
    description:
      'Simulate dynamic fluids, fire, smoke, and destruction using RealFlow, Chaos Phoenix, and After Effects.',
  },
  {
    id: 'car-archviz',
    title: '3D Architectural Visualization Artist',
    iconKey: 'building',
    scope: 'Real Estate • Interior • Exterior Design',
    description:
      'Create photorealistic architectural walkthroughs and renders using 3ds Max, V-Ray, and Corona.',
  },
  {
    id: 'car-lighting-lookdev',
    title: 'Lighting & Look Development Artist',
    iconKey: 'light',
    scope: 'Cinema • Advertising • CG Studios',
    description:
      'Shape mood, shaders, realistic surface response, and studio lighting with Arnold, V-Ray, and Corona.',
  },
  {
    id: 'car-rigger',
    title: 'Character & Mechanical Rigger',
    iconKey: 'rig',
    scope: 'Animation Pipelines • Robotics • Games',
    description:
      'Build skeletal rigs, facial blendshapes, and mechanical control systems that empower animators.',
  },
  {
    id: 'car-motion-ads',
    title: '3D Motion Graphics & Advertising Artist',
    iconKey: 'film',
    scope: 'Brand Campaigns • Broadcast • Digital Ads',
    description:
      'Craft high-impact 3D commercials, title sequences, and broadcast motion visuals for agencies and brands.',
  },
];

// 5. WHY CHOOSE PRIME ACADEMY?
export const STATS_DATA = [
  {
    id: 'experience',
    value: 13,
    suffix: '+',
    label: 'Years of Experience',
  },
  {
    id: 'students',
    value: 15000,
    suffix: '+',
    label: 'Students Trained',
  },
  {
    id: 'practical',
    value: 100,
    suffix: '%',
    label: 'Practical Training',
  },
  {
    id: 'job-assistance',
    value: 100,
    suffix: '%',
    label: 'Job Assistance',
  },
];

export const WHY_CHOOSE_DATA = [
  {
    id: 'national-award',
    title: 'National Award-Winning Institute',
    iconKey: 'award',
    highlight: '13+ Years of Excellence',
    description:
      'Established in 2013, Prime Academy has been shaping creative talent in Ahmedabad through professional training in Animation, VFX and Digital Design.',
  },
  {
    id: 'alumni-legacy',
    title: 'A Strong Alumni Legacy',
    iconKey: 'users',
    highlight: '15,000+ Students Trained',
    description:
      'Empowering over 15,000 learners with creative knowledge, technical expertise and industry-relevant skills to build successful careers.',
  },
  {
    id: 'industry-faculty',
    title: 'Industry-Experienced Faculty',
    iconKey: 'userTie',
    highlight: 'Professional Production Experience',
    description:
      'Learn from industry experts with professional production experience, gaining practical insights and guidance aligned with industry standards.',
  },
  {
    id: 'practical-training',
    title: 'Industry-Oriented Practical Training',
    iconKey: 'desktop',
    highlight: 'Live Projects & Production Workflows',
    description:
      'Gain hands-on experience through live industry projects and real-world production workflows, preparing you to meet professional industry expectations.',
  },
  {
    id: 'placement-assistance',
    title: '100% Job Placement Assistance',
    iconKey: 'briefcase',
    highlight: 'Career Development Support',
    description:
      'Receive dedicated placement assistance to help you prepare for interviews, showcase your skills and explore career opportunities in the creative industry.',
  },
];

// Dropdown course options — strictly the 3 Animation programs only
export const FORM_COURSE_OPTIONS = ANIMATION_COURSES_TABLE.map((item) => ({
  value: `${item.course} (${item.duration})`,
  label: `${item.course} (${item.duration})`,
}));
