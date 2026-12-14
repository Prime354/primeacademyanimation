/**
 * ============================================================================
 * PRIME ACADEMY — 3D ANIMATION LANDING PAGE CONTENT & CONFIGURATION
 * ============================================================================
 * Edit this file to update business details, phone numbers, Gala Empire address,
 * animation course tracks, curriculum modules, student projects, and stats.
 * ============================================================================
 */

import modelingSpacecraftImg from '../assets/visuals/modeling-spacecraft.webp';
import sculptingCreatureImg from '../assets/visuals/sculpting-creature.webp';
import texturingPbrCameraImg from '../assets/visuals/texturing-pbr-camera.webp';
import heritageCourtyardImg from '../assets/visuals/heritage-courtyard.webp';
import characterRiggingImg from '../assets/visuals/character-rigging.webp';
import mechanicalRiggingImg from '../assets/visuals/mechanical-rigging.webp';
import heroMechImg from '../assets/visuals/hero-mech.webp';
import vfxSimulationsImg from '../assets/visuals/vfx-simulations.webp';
import liveActionIntegrationImg from '../assets/visuals/live-action-integration.webp';
import modModelingImg from '../assets/visuals/mod-modeling.webp';
import modSculptingImg from '../assets/visuals/mod-sculpting.webp';
import modTexturingImg from '../assets/visuals/mod-texturing.webp';
import modLightingImg from '../assets/visuals/mod-lighting.webp';
import modCharacterRigImg from '../assets/visuals/mod-character-rig.webp';
import modMechanicalRigImg from '../assets/visuals/mod-mechanical-rig.webp';
import modAnimationImg from '../assets/visuals/mod-animation.webp';
import modVfxImg from '../assets/visuals/mod-vfx.webp';
import modLiveActionImg from '../assets/visuals/mod-live-action.webp';
import certAchievement1Img from '../assets/visuals/cert-achievement-1.webp';
import certAchievement2Img from '../assets/visuals/cert-achievement-2.webp';
import certAchievement3Img from '../assets/visuals/cert-achievement-3.webp';
import certAchievement4Img from '../assets/visuals/cert-achievement-4.webp';
import whyNationalAwardImg from '../assets/visuals/why-national-award.webp';
import whyIndustryFacultyImg from '../assets/visuals/why-industry-faculty.webp';
import whyPlacementAssistanceImg from '../assets/visuals/why-placement-assistance.webp';
import whyPracticalTrainingImg from '../assets/visuals/why-practical-training.webp';
import whyGmbReviewsImg from '../assets/visuals/why-gmb-reviews.webp';
import whyAlumniLegacyImg from '../assets/visuals/why-alumni-legacy.webp';
import toolPhotoshopIcon from '../assets/tools/photoshop.svg';
import toolIllustratorIcon from '../assets/tools/illustrator.svg';
import toolPremiereIcon from '../assets/tools/premiere.svg';
import toolAfterEffectsIcon from '../assets/tools/after-effects.svg';
import toolAuditionIcon from '../assets/tools/audition.svg';
import toolAnimateIcon from '../assets/tools/animate.svg';
import toolMayaIcon from '../assets/tools/maya.svg';
import toolBlenderIcon from '../assets/tools/blender.svg';
import toolArnoldIcon from '../assets/tools/arnold.svg';
import toolVrayIcon from '../assets/tools/vray.svg';
import toolCoronaIcon from '../assets/tools/corona.svg';
import tool3dsMaxIcon from '../assets/tools/3dsmax.svg';
import toolZbrushIcon from '../assets/tools/zbrush.webp';
import toolSubstancePainterIcon from '../assets/tools/substance-painter.svg';
import toolRealflowIcon from '../assets/tools/realflow.webp';
import toolPhoenixIcon from '../assets/tools/phoenix.svg';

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
  primaryCta: 'Book Free Demo',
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
    image: modModelingImg,
    description:
      'Build clean-topology props, vehicles, environments, and hard-surface assets ready for animation and games.',
  },
  {
    id: 'sculpting',
    title: '3D Sculpting',
    iconKey: 'sculpt',
    tag: 'High-Detail Anatomy',
    image: modSculptingImg,
    description:
      'Sculpt expressive characters, creatures, facial anatomy, and organic surface details in ZBrush.',
  },
  {
    id: 'texturing-shading',
    title: '3D Texturing & Shading',
    iconKey: 'brush',
    tag: 'PBR Materials',
    image: modTexturingImg,
    description:
      'Paint realistic skin, metal, fabric, and weathered surfaces with UV mapping and PBR shading pipelines.',
  },
  {
    id: 'lighting-rendering',
    title: 'Lighting & Rendering',
    iconKey: 'light',
    tag: 'Mood & LookDev',
    image: modLightingImg,
    description:
      'Shape cinematic depth with studio lighting, HDRI setups, V-Ray, Corona, and Arnold multi-pass rendering.',
  },
  {
    id: 'character-rigging',
    title: 'Character Rigging',
    iconKey: 'rig',
    tag: 'Skeleton & Facial Rigs',
    image: modCharacterRigImg,
    description:
      'Construct custom biped and quadruped skeletons, IK/FK systems, skin weights, and expressive facial controls.',
  },
  {
    id: 'mechanical-rigging',
    title: 'Mechanical Rigging',
    iconKey: 'gears',
    tag: 'Vehicles & Robotics',
    image: modMechanicalRigImg,
    description:
      'Engineer precision rigs for vehicles, hydraulic joints, robots, weapons, and hard-surface mechanisms.',
  },
  {
    id: '3d-animation',
    title: '3D Animation',
    iconKey: 'animation',
    tag: 'Acting & Motion',
    image: modAnimationImg,
    description:
      'Master the 12 principles of animation, weight, body mechanics, walk cycles, lip-sync, and character acting.',
  },
  {
    id: 'vfx',
    title: 'Visual Effects (VFX)',
    iconKey: 'vfx',
    tag: 'Simulations & FX',
    image: modVfxImg,
    description:
      'Create dynamic fluids, fire, smoke, destruction, and particle effects using RealFlow, Chaos Phoenix, and After Effects.',
  },
  {
    id: 'live-action-integration',
    title: 'Live-Action Filmmaking & Integration',
    iconKey: 'film',
    tag: 'Camera & Compositing',
    image: modLiveActionImg,
    description:
      'Combine live-action footage with CG assets through camera matching, lighting integration, editing, and compositing.',
  },
];

// Tools & Software Covered — exact 16 tools for 3D Animation
export const SOFTWARE_TOOLS = [
  { name: 'Adobe Photoshop', short: 'PS', icon: toolPhotoshopIcon, role: 'Textures & Concept Art' },
  { name: 'Adobe Illustrator', short: 'AI', icon: toolIllustratorIcon, role: 'Vector Art & Character Design' },
  { name: 'Adobe Premiere Pro', short: 'PR', icon: toolPremiereIcon, role: 'Film & Reel Editing' },
  { name: 'Adobe After Effects', short: 'AE', icon: toolAfterEffectsIcon, role: 'Motion & Compositing' },
  { name: 'Adobe Audition', short: 'AU', icon: toolAuditionIcon, role: 'Voiceover, Lip-Sync & Audio' },
  { name: 'Adobe Animate CC', short: 'AN', icon: toolAnimateIcon, role: '2D Character Animation' },
  { name: 'Autodesk Maya', short: 'MY', icon: toolMayaIcon, role: '3D Animation & Rigging' },
  { name: 'Blender', short: 'BL', icon: toolBlenderIcon, role: '3D Modeling & Animation' },
  { name: 'Autodesk Arnold', short: 'AR', icon: toolArnoldIcon, role: 'Production Raytracing' },
  { name: 'Chaos V-Ray', short: 'VR', icon: toolVrayIcon, role: 'Photorealistic Rendering' },
  { name: 'Chaos Corona', short: 'CR', icon: toolCoronaIcon, role: 'Lighting & Rendering' },
  { name: 'Autodesk 3ds Max', short: '3D', icon: tool3dsMaxIcon, role: '3D Modeling & Visualization' },
  { name: 'ZBrush', short: 'ZB', icon: toolZbrushIcon, role: 'Digital Sculpting' },
  {
    name: 'Adobe Substance 3D Painter',
    short: 'SP',
    icon: toolSubstancePainterIcon,
    role: 'PBR Texturing',
  },
  { name: 'RealFlow', short: 'RF', icon: toolRealflowIcon, role: 'Fluid & Dynamics Sim' },
  { name: 'Chaos Phoenix FD', short: 'PX', icon: toolPhoenixIcon, role: 'Fire, Smoke & Liquid FX' },
];

// 3. STUDENT PROJECT SHOWCASE — Aligned with the 9 Core Production Disciplines
export const PORTFOLIO_ITEMS = [
  {
    id: 'proj-modeling',
    title: 'Orbital Recon Craft — Hard-Surface 3D Modeling',
    category: '3D Modeling',
    student: 'Maya & Blender • Assets & Environments',
    image: modelingSpacecraftImg,
    accent: '#FF4A1C',
    bgStart: '#1D1408',
    bgEnd: '#3B2006',
    summary:
      'Clean-topology hard-surface spacecraft featuring beveled fuselage panels, glass cockpit canopy, landing gear, and multi-stage thruster geometry.',
  },
  {
    id: 'proj-sculpting',
    title: 'Desert Behemoth — High-Detail Creature Sculpt',
    category: '3D Sculpting',
    student: 'ZBrush • High-Detail Anatomy',
    image: sculptingCreatureImg,
    accent: '#FFC83D',
    bgStart: '#141414',
    bgEnd: '#2B170A',
    summary:
      'Anatomical creature study sculpted in ZBrush with multi-level skin folds, organic pore displacement, and sculpted rock terrain.',
  },
  {
    id: 'proj-texturing',
    title: 'Vintage Rangefinder — PBR Texturing & LookDev',
    category: '3D Texturing & Shading',
    student: 'Substance 3D Painter • PBR Materials',
    image: texturingPbrCameraImg,
    accent: '#E2380F',
    bgStart: '#1F1304',
    bgEnd: '#462608',
    summary:
      'Photorealistic UV and PBR material study combining pebbled leather grain, brushed brass edge wear, knurled metal, and refractive coated glass.',
  },
  {
    id: 'proj-lighting',
    title: 'Heritage Courtyard — Lighting & Render Study',
    category: 'Lighting & Rendering',
    student: '3ds Max, V-Ray & Arnold • Mood & LookDev',
    image: heritageCourtyardImg,
    accent: '#F8A300',
    bgStart: '#171717',
    bgEnd: '#352208',
    summary:
      'Atmospheric architectural & environment lighting study with realistic shaders, HDRI bounce fill, and volumetric sunbeams.',
  },
  {
    id: 'proj-character-rig',
    title: 'Biped Facial Topology & Blendshape Rig Study',
    category: 'Character Rigging',
    student: 'Autodesk Maya • Skeleton & Facial Rigs',
    image: characterRiggingImg,
    accent: '#FF6B3D',
    bgStart: '#1A1109',
    bgEnd: '#3D1D08',
    summary:
      'Deformation-ready quad facial topology paired with custom control curves, eye rig constraints, and expressive blendshape targets.',
  },
  {
    id: 'proj-mech-rig',
    title: 'Articulated Naval Cannon — Mechanical Rigging',
    category: 'Mechanical Rigging',
    student: 'Maya & 3ds Max • Vehicles & Robotics',
    image: mechanicalRiggingImg,
    accent: '#FFC83D',
    bgStart: '#121212',
    bgEnd: '#2F1D06',
    summary:
      'Precision mechanical prop rig built with driven wheel axles, trunnion elevation joints, linked chain constraints, and recoil controls.',
  },
  {
    id: 'proj-animation',
    title: 'Hero Mech — Walk Cycle & Combat Reel',
    category: '3D Animation',
    student: 'Autodesk Maya • Acting & Motion',
    image: heroMechImg,
    accent: '#FF4A1C',
    bgStart: '#1D1408',
    bgEnd: '#3B2006',
    summary:
      'Full keyframe character animation study demonstrating weight shifts, secondary motion, and dynamic camera framing.',
  },
  {
    id: 'proj-vfx',
    title: 'Pyro Blast, Smoke & Glass Shatter VFX',
    category: 'Visual Effects (VFX)',
    student: 'Chaos Phoenix & After Effects • Simulations & FX',
    image: vfxSimulationsImg,
    accent: '#E2380F',
    bgStart: '#141414',
    bgEnd: '#2B170A',
    summary:
      'High-energy fluid fire and smoke simulation combined with rigid-body glass fracture, character cloth dynamics, and motion-blurred debris.',
  },
  {
    id: 'proj-live-action',
    title: 'Midnight Alley — Live-Action CG Vehicle Composite',
    category: 'Live-Action Integration',
    student: 'Camera Tracking & Compositing • Filmmaking',
    image: liveActionIntegrationImg,
    accent: '#F8A300',
    bgStart: '#171717',
    bgEnd: '#352208',
    summary:
      'Live-action night plate integrated with a CG vehicle through 3D camera matchmoving, volumetric streetlight matching, wet asphalt reflections, and final compositing.',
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
      'Established in 2013, Prime Academy shapes creative talent in Ahmedabad through Animation, VFX, and Digital Design.',
    image: whyNationalAwardImg,
    imagePosition: 'center 15%',
  },
  {
    id: 'alumni-legacy',
    title: 'A Strong Alumni Legacy',
    iconKey: 'users',
    highlight: '15,000+ Students Trained',
    description:
      'Empowering 15,000+ learners with creative knowledge, technical mastery, and skills to build lasting careers.',
    image: whyAlumniLegacyImg,
    imagePosition: 'center 14%',
  },
  {
    id: 'industry-faculty',
    title: 'Industry-Experienced Faculty',
    iconKey: 'userTie',
    highlight: 'Professional Production Experience',
    description:
      'Learn directly from studio veterans with real production experience and practical, industry-aligned guidance.',
    image: whyIndustryFacultyImg,
    imagePosition: 'center 52%',
  },
  {
    id: 'practical-training',
    title: 'Industry-Oriented Practical Training',
    iconKey: 'desktop',
    highlight: 'Live Projects & Production Workflows',
    description:
      'Gain hands-on mastery through live studio projects and real-world production workflows from day one.',
    image: whyPracticalTrainingImg,
    imagePosition: 'center 32%',
  },
  {
    id: 'placement-assistance',
    title: '100% Job Placement Assistance',
    iconKey: 'briefcase',
    highlight: 'Career Development Support',
    description:
      'Receive dedicated placement support for interviews, showreel reviews, and creative industry opportunities.',
    image: whyPlacementAssistanceImg,
    imagePosition: 'center center',
  },
  {
    id: 'gmb-reviews',
    title: '4.8★ Google Rated Academy (GMB)',
    iconKey: 'google',
    highlight: '4.8 / 5.0 Student Reviews',
    description:
      'Trusted by students and parents across Ahmedabad for quality education, expert faculty, and practical training.',
    image: whyGmbReviewsImg,
    imageFit: 'contain',
    imageBg: '#ffffff',
  },
];

// Student Achievements and Review Gallery + Verified Google Reviews
export const ACHIEVEMENTS_ITEMS = [
  {
    id: 'cert-1',
    badge: 'Professional Certification',
    title: '3D Animation & Visual Effects — Course Completion',
    alt: 'Prime Academy student certificate presentation 1',
    image: certAchievement1Img,
  },
  {
    id: 'cert-2',
    badge: 'Professional Certification',
    title: 'Game Design & Development — Course Completion',
    alt: 'Prime Academy student certificate presentation 2',
    image: certAchievement2Img,
  },
  {
    id: 'cert-3',
    badge: 'Professional Certification',
    title: '3D Modeling & Digital Production — Course Completion',
    alt: 'Prime Academy student certificate presentation 3',
    image: certAchievement3Img,
  },
  {
    id: 'cert-4',
    badge: 'Professional Certification',
    title: '3D Animation, Game Art & VFX — Course Completion',
    alt: 'Prime Academy student certificate presentation 4',
    image: certAchievement4Img,
  },
];

export const STUDENT_GOOGLE_REVIEWS = {
  items: [
    // Animation-focused reviews first
    {
      id: 'rev-harsh',
      name: 'Harsh Patel',
      initial: 'H',
      avatarBg: '#E2380F',
      meta: '3 reviews • Google',
      rating: 5,
      quote:
        'I had a great experience learning animation at Prime Academy. The faculty explained animation concepts very clearly, and practical sessions made learning interesting. Great environment for beginners who want to build a career in animation.',
    },
    {
      id: 'rev-krisha',
      name: 'Krisha Mehta',
      initial: 'K',
      avatarBg: '#8E24AA',
      meta: '2 reviews • Google',
      rating: 5,
      quote:
        'I joined the animation course and really enjoyed the learning experience. The teaching is excellent, and I got to learn character animation, 3D concepts and creative techniques. Faculty members are very supportive.',
    },
    {
      id: 'rev-meet',
      name: 'Meet Thakkar',
      initial: 'M',
      avatarBg: '#0D7A6F',
      meta: '5 reviews • Google',
      rating: 5,
      quote:
        'Best place to explore animation and creative skills. The faculty members have good knowledge and explain everything step by step. I especially liked the practical approach and friendly learning environment.',
    },
    {
      id: 'rev-dhruv',
      name: 'Dhruv Shah',
      initial: 'D',
      avatarBg: '#1E5BB8',
      meta: '4 reviews • Google',
      rating: 5,
      quote:
        'Visited Prime Academy for animation course counselling. They explained the complete course structure, software and career opportunities in detail. Really impressed with their guidance and professional approach.',
    },
    {
      id: 'rev-rohit',
      name: 'Rohit Dabhi',
      initial: 'R',
      avatarBg: '#D84315',
      meta: '3 reviews • Google',
      rating: 5,
      quote:
        'I got animation course nice counseling .. Good Faculty Nature. Must visit',
    },
    {
      id: 'rev-sandeep',
      name: 'Sandeep Khichi',
      initial: 'S',
      avatarBg: '#C62828',
      meta: 'Local Guide • 92 reviews • 11 photos',
      rating: 5,
      quote:
        'Totally recommended.. one of the finest academy for animation institute in Ahmedabad.',
    },
    // Workshop, counselling & general academy reviews
    {
      id: 'rev-varun',
      name: 'Varun Bayad',
      initial: 'V',
      avatarBg: '#2E7D32',
      meta: '3 reviews • Google',
      rating: 5,
      quote:
        'I had a great experience at this workshop. The teaching was very good, everything was explained clearly, and the environment was friendly. I learned new things and really enjoyed it. Thank you for organizing such a wonderful workshop',
    },
    {
      id: 'rev-chirag',
      name: 'Chirag Vakhare',
      initial: 'C',
      avatarBg: '#00838F',
      meta: '4 reviews • Google',
      rating: 5,
      quote:
        'I had a great meeting with the team at Prime Academy. They explained the course very well and gave me some really helpful suggestions. I really liked their approach and the overall guidance. It was a great experience, and I’m very happy with the feedback and support I received. Highly recommended!',
    },
    {
      id: 'rev-aryan',
      name: 'Aryan Darji',
      initial: 'A',
      avatarBg: '#0D7A6F',
      meta: '1 review • Google',
      rating: 5,
      quote:
        'Best academy! Nice teaching, nice teachers, best practice area and events are amazing.',
    },
    {
      id: 'rev-hasit',
      name: 'Hasit Ved',
      initial: 'H',
      avatarBg: '#1E5BB8',
      meta: '2 reviews • Google',
      rating: 5,
      quote: 'Best academy in Gujarat.',
    },
  ],
};

// Dropdown course options — strictly the 3 Animation programs only
export const FORM_COURSE_OPTIONS = ANIMATION_COURSES_TABLE.map((item) => ({
  value: `${item.course} (${item.duration})`,
  label: `${item.course} (${item.duration})`,
}));

// Google Apps Script Web App endpoint for storing landing page leads in Google Sheets
export const GOOGLE_SHEETS_LEADS_URL =
  'https://script.google.com/macros/s/AKfycbwRx9kP4-x8gkkmX6FYXe7b3PcIIw7YBH4DB_CCMRS7FJxsjBmHoYn234sAz-7B4zElMg/exec';
