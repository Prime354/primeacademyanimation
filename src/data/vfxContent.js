/**
 * ============================================================================
 * PRIME ACADEMY — VISUAL EFFECTS (VFX) & COMPOSITING LANDING PAGE CONTENT
 * ============================================================================
 * Mirrors the exact structure, visual system, and rules of content.js and
 * gamingContent.js for the VFX sub-page (/vfx).
 * ============================================================================
 */

import vfxModRotoImg from '../assets/visuals/vfx-mod-roto.webp';
import vfxModChromaImg from '../assets/visuals/vfx-mod-chroma.webp';
import vfxModCompositingImg from '../assets/visuals/vfx-mod-compositing.webp';
import vfxModTrackingImg from '../assets/visuals/vfx-mod-tracking.webp';
import vfxModCleanupImg from '../assets/visuals/vfx-mod-cleanup.webp';
import vfxModMatteImg from '../assets/visuals/vfx-mod-matte.webp';
import vfxModDynamicsImg from '../assets/visuals/vfx-mod-dynamics.webp';
import vfxModLookdevImg from '../assets/visuals/vfx-mod-lookdev.webp';
import vfxModGradingImg from '../assets/visuals/vfx-mod-grading.webp';
import vfxPortSetExtensionImg from '../assets/visuals/vfx-port-set-extension.webp';
import vfxPortRotoPrepImg from '../assets/visuals/vfx-port-roto-prep.webp';
import vfxPortHoloHudImg from '../assets/visuals/vfx-port-holo-hud.webp';
import vfxPortCgMechImg from '../assets/visuals/vfx-port-cg-mech.webp';
import vfxPortEnvCompImg from '../assets/visuals/vfx-port-env-comp.webp';
import vfxPortSparksFxImg from '../assets/visuals/vfx-port-sparks-fx.webp';
import vfxPortWorkshopCompImg from '../assets/visuals/vfx-port-workshop-comp.webp';
import vfxPortNightMatchmoveImg from '../assets/visuals/vfx-port-night-matchmove.webp';
import vfxPortOrbitalEarthImg from '../assets/visuals/vfx-port-orbital-earth.webp';
import toolPhotoshopIcon from '../assets/tools/photoshop.svg';
import toolPremiereIcon from '../assets/tools/premiere.svg';
import toolAfterEffectsIcon from '../assets/tools/after-effects.svg';
import toolAuditionIcon from '../assets/tools/audition.svg';
import tool3dsMaxIcon from '../assets/tools/3dsmax.svg';
import toolVrayIcon from '../assets/tools/vray.svg';
import toolCoronaIcon from '../assets/tools/corona.svg';
import toolMayaIcon from '../assets/tools/maya.svg';
import toolBlenderIcon from '../assets/tools/blender.svg';
import toolArnoldIcon from '../assets/tools/arnold.svg';
import toolPhoenixIcon from '../assets/tools/phoenix.svg';
import toolRealflowIcon from '../assets/tools/realflow.webp';
import toolNukeIcon from '../assets/tools/nuke.svg';
import toolFusionIcon from '../assets/tools/fusion.png';
import toolMochaProIcon from '../assets/tools/mocha-pro.svg';
import toolSilhouetteIcon from '../assets/tools/silhouette.svg';
import toolPftrackIcon from '../assets/tools/pftrack.svg';
import { BUSINESS_INFO, WHY_CHOOSE_DATA } from './content';

export const VFX_PAGE_TITLE =
  'Prime Academy | Best VFX & Visual Effects Institute in Ahmedabad';

export const VFX_WHATSAPP_URL =
  'https://wa.me/919033222499?text=Hi%2C%20I%27m%20interested%20in%20the%20VFX%20%26%20Visual%20Effects%20Course%20at%20Prime%20Academy.%20Please%20share%20the%20course%20details%20and%20duration.';

export const VFX_HERO_DATA = {
  badges: ['National Award Winning Institute'],
  title: 'Build Your Career in Visual Effects (VFX)',
  subtitle:
    'Turn live-action footage into cinematic blockbuster shots — master rotoscoping, chroma keying, matchmoving, FX simulations, and multi-pass film compositing in Ahmedabad.',
  primaryCta: 'Book Free Demo',
  secondaryCta: 'Call 90332 22499',
  highlights: [
    '100% Practical Film VFX Lab',
    '100% Job Assistance',
    'Live-Action Plates & Studio Mentors',
  ],
  visualPills: [
    { iconKey: 'film', label: 'Chroma & Roto' },
    { iconKey: 'light', label: 'Matchmoving & 3D' },
    { iconKey: 'gears', label: 'Fire & Fluid FX' },
    { iconKey: 'cube', label: 'CGI Integration' },
  ],
  selectPlaceholder: 'Choose a VFX Program',
  leadSource: 'VFX Landing Page — Hero Enquiry Form',
};

// VFX Course Tracks (Course | Duration | Course Content)
export const VFX_COURSES_TABLE = [
  {
    id: 'vfx-basic',
    course: 'VFX Basic',
    duration: '6–7 Months',
    content:
      'Digital Image Editing, Video Editing, Audio Production, Visual Effects Creation, Basic Compositing & Color Grading',
  },
  {
    id: 'vfx-foundation',
    course: 'VFX Foundation',
    duration: '14 Months',
    content:
      '3D Animation Software Specialization, 3D Modelling, Texturing, Lighting, Animation, Motion Graphics & Visual Effects',
  },
  {
    id: 'vfx-advanced',
    course: 'VFX Advanced',
    duration: '28–32 Months',
    content:
      'Two 3D Animation Software Specializations, Advanced Visual Effects, Live-Action Film Compositing, Animated Film Production & Advanced Compositing Techniques',
  },
];

export const VFX_FORM_COURSE_OPTIONS = VFX_COURSES_TABLE.map((item) => ({
  value: `${item.course} (${item.duration})`,
  label: `${item.course} (${item.duration})`,
}));

// 2. WHAT YOU WILL LEARN — 9 Core VFX Production Modules
export const VFX_LEARN_MODULES = [
  {
    id: 'vfx-roto-prep',
    title: 'Rotoscoping, Paint & Clean Plate Prep',
    iconKey: 'brush',
    tag: 'Silhouettes & Rig Removal',
    image: vfxModRotoImg,
    description:
      'Trace frame-accurate animated splines, remove wires and tracking markers, and rebuild clean plates for seamless post-production.',
  },
  {
    id: 'vfx-chroma-keying',
    title: 'Chroma Keying & Live-Action Extraction',
    iconKey: 'film',
    tag: 'Green Screen & Spill Removal',
    image: vfxModChromaImg,
    description:
      'Pull crisp edge mattes from green and blue screen footage while preserving fine hair detail, motion blur, and natural light wrap.',
  },
  {
    id: 'vfx-node-compositing',
    title: 'Multi-Pass Node Compositing',
    iconKey: 'desktop',
    tag: 'AOV Passes & Deep Comp',
    image: vfxModCompositingImg,
    description:
      'Combine CG diffuse, specular, reflection, shadow, and Z-depth passes cleanly using node-based film compositing workflows.',
  },
  {
    id: 'vfx-camera-tracking',
    title: '3D Camera Tracking & Matchmoving',
    iconKey: 'compass',
    tag: 'Lens Solve & Distortion',
    image: vfxModTrackingImg,
    description:
      'Solve live camera motion, lens focal lengths, and object tracks so 3D elements lock seamlessly into moving film plates.',
  },
  {
    id: 'vfx-object-cleanup',
    title: 'CGI Object Tracking & Set Replacement',
    iconKey: 'cube',
    tag: 'Prosthetics & Props',
    image: vfxModCleanupImg,
    description:
      'Replace practical props or extend on-set costumes with photoreal hard-surface CG assets and accurate contact shadows.',
  },
  {
    id: 'vfx-matte-painting',
    title: 'Digital Matte Painting & Set Extensions',
    iconKey: 'globe',
    tag: 'DMP & Camera Projection',
    image: vfxModMatteImg,
    description:
      'Design cinematic sci-fi skylines, epic worlds, and architectural set extensions projected onto 3D geometry.',
  },
  {
    id: 'vfx-dynamics-fx',
    title: 'Fire, Smoke, Pyro & Fluid Simulations',
    iconKey: 'vfx',
    tag: 'Chaos Phoenix & RealFlow',
    image: vfxModDynamicsImg,
    description:
      'Simulate high-energy explosions, volumetric smoke plumes, embers, splashes, and liquid dynamics for film action shots.',
  },
  {
    id: 'vfx-lighting-lookdev',
    title: 'CG Lighting Integration & LookDev',
    iconKey: 'light',
    tag: 'HDRI & Shader Response',
    image: vfxModLookdevImg,
    description:
      'Match on-set HDRI illumination, reflections, and surface shaders in Maya, Arnold, and V-Ray so CG blends like real photography.',
  },
  {
    id: 'vfx-grading-finishing',
    title: 'Film Color Grading & Optical Finishing',
    iconKey: 'gears',
    tag: 'Lens Flare, Grain & DI',
    image: vfxModGradingImg,
    description:
      'Apply anamorphic lens blooms, chromatic aberration, matched film grain, and cinema color grading for final theatrical showreels.',
  },
];

// Software Covered — 17 Industry VFX & Post-Production Tools
export const VFX_SOFTWARE_TOOLS = [
  { name: 'Adobe Photoshop', short: 'PS', icon: toolPhotoshopIcon, role: 'Matte Painting & Clean Plates' },
  { name: 'Adobe Premiere Pro', short: 'PR', icon: toolPremiereIcon, role: 'Film Editing & Reels' },
  { name: 'Adobe After Effects', short: 'AE', icon: toolAfterEffectsIcon, role: 'Motion & Compositing' },
  { name: 'Adobe Audition', short: 'AU', icon: toolAuditionIcon, role: 'Audio Editing & Sound Design' },
  { name: 'Autodesk 3ds Max', short: '3D', icon: tool3dsMaxIcon, role: 'FX Geometry & Destruction' },
  { name: 'Chaos V-Ray', short: 'VR', icon: toolVrayIcon, role: 'Photoreal Lighting & AOVs' },
  { name: 'Chaos Corona', short: 'CR', icon: toolCoronaIcon, role: 'Lighting & Rendering' },
  { name: 'Autodesk Maya', short: 'MY', icon: toolMayaIcon, role: 'CG Integration & Tracking' },
  { name: 'Blender', short: 'BL', icon: toolBlenderIcon, role: '3D Tracking & Cycles VFX' },
  { name: 'Autodesk Arnold', short: 'AR', icon: toolArnoldIcon, role: 'Raytraced Film Renders' },
  { name: 'Chaos Phoenix FD', short: 'PX', icon: toolPhoenixIcon, role: 'Fire, Smoke & Ocean FX' },
  { name: 'RealFlow', short: 'RF', icon: toolRealflowIcon, role: 'High-Res Fluid Dynamics' },
  { name: 'Foundry Nuke', short: 'NK', icon: toolNukeIcon, role: 'Node-Based Film Compositing' },
  { name: 'Blackmagic Fusion', short: 'FU', icon: toolFusionIcon, role: 'Node Compositing & VFX' },
  { name: 'Boris FX Mocha Pro', short: 'MP', icon: toolMochaProIcon, role: 'Planar Tracking & Roto' },
  { name: 'Boris FX Silhouette', short: 'SI', icon: toolSilhouetteIcon, role: 'Rotoscoping & Paint Prep' },
  { name: 'PFTrack', short: 'PF', icon: toolPftrackIcon, role: '3D Camera Tracking & Matchmove' },
];

// 3. STUDENT PROJECT SHOWCASE — VFX Student Production Studies
export const VFX_PORTFOLIO_ITEMS = [
  {
    id: 'vfx-proj-set-extension',
    title: 'Launchpad Horizon — Matte Painting & Set Extension',
    category: 'Matte Painting & DMP',
    student: 'Nuke & Photoshop • Sky Replacement & Comp',
    image: vfxPortSetExtensionImg,
    accent: '#FF4A1C',
    bgStart: '#1D1408',
    bgEnd: '#3B2006',
    summary:
      'Multi-plane camera projection set extension uniting live foreground architecture with atmospheric CG exhaust plumes and launch towers.',
  },
  {
    id: 'vfx-proj-roto-prep',
    title: 'Cybernetic Limb — Rig Removal & CG Replacement',
    category: 'Roto, Paint & CG Rig',
    student: 'Maya, Nuke & PF-Track • Live Prosthetic',
    image: vfxPortRotoPrepImg,
    accent: '#FFC83D',
    bgStart: '#141414',
    bgEnd: '#2B170A',
    summary:
      'Seamless live-action prosthetic replacement featuring clean-plate painting, 3D arm object tracking, metallic shadows, and film grain match.',
  },
  {
    id: 'vfx-proj-holo-hud',
    title: 'Optical Reticle HUD — Planar Track & Lens Glow Comp',
    category: 'Tracking & Optical UI',
    student: 'Nuke & Illustrator • Planar Stabilize',
    image: vfxPortHoloHudImg,
    accent: '#E2380F',
    bgStart: '#1F1304',
    bgEnd: '#462608',
    summary:
      'Curved additive holographic UI composited over live facial plates with optical chromatic aberration, shallow depth blur, and glare.',
  },
  {
    id: 'vfx-proj-cg-mech',
    title: 'Apex Rooftop Mech — Live-Action CGI Integration',
    category: 'CGI Integration',
    student: 'Maya & Arnold • 32-Bit HDRI Light Wrap',
    image: vfxPortCgMechImg,
    accent: '#F8A300',
    bgStart: '#171717',
    bgEnd: '#352208',
    summary:
      'Heavy mechanical asset lit with on-set 32-bit HDRI probes and composited into sunlit rooftop plates using deep shadows and sky haze.',
  },
  {
    id: 'vfx-proj-env-comp',
    title: 'Ruined Sanctuary — Set Dressing & Multi-Pass AOV Comp',
    category: 'Digital Environments',
    student: 'Maya, 3ds Max & Substance • Multi-Pass AOVs',
    image: vfxPortEnvCompImg,
    accent: '#FF6B3D',
    bgStart: '#1A1109',
    bgEnd: '#3D1D08',
    summary:
      'Crumbling brickwork and foliage environment layered cleanly through diffuse, specular, ambient occlusion, and Z-depth fog compositing.',
  },
  {
    id: 'vfx-proj-sparks-fx',
    title: 'Breach Impact — High-Speed Sparks & Debris FX',
    category: 'Particles & Dynamics',
    student: 'Chaos Phoenix & Nuke • Motion Blur FX',
    image: vfxPortSparksFxImg,
    accent: '#FFC83D',
    bgStart: '#121212',
    bgEnd: '#2F1D06',
    summary:
      'High-energy optical spark emitters, muzzle flash flare compositing, volumetric dust clouds, and directional velocity blur over stunt plates.',
  },
  {
    id: 'vfx-proj-workshop-comp',
    title: 'Workshop Calibration — Hard-Surface LookDev & Edge Blend',
    category: 'LookDev & Compositing',
    student: 'Maya & Arnold • Anamorphic Grain Comp',
    image: vfxPortWorkshopCompImg,
    accent: '#FF4A1C',
    bgStart: '#1D1408',
    bgEnd: '#3B2006',
    summary:
      'Close-up hard-surface armor integration demonstrating lens distortion matching, warm tungsten bounce fill, and unified grain structure.',
  },
  {
    id: 'vfx-proj-night-matchmove',
    title: 'Neon Precinct — Night Plate Matchmove & Vehicle Comp',
    category: '3D Camera Tracking',
    student: 'Blender & Maya Matchmove • Wet Road Speculars',
    image: vfxPortNightMatchmoveImg,
    accent: '#E2380F',
    bgStart: '#141414',
    bgEnd: '#2B170A',
    summary:
      'Low-light 3D camera solve integrating a dark hard-surface CG vehicle with anisotropic rain-slick road reflections and streetlight cones.',
  },
  {
    id: 'vfx-proj-orbital-earth',
    title: 'Orbital Horizon — Atmospheric Shader & Space Comp',
    category: 'Atmosphere & Fluid FX',
    student: 'Blender, V-Ray & Nuke • Rayleigh Falloff',
    image: vfxPortOrbitalEarthImg,
    accent: '#F8A300',
    bgStart: '#171717',
    bgEnd: '#352208',
    summary:
      'Orbital planetary VFX composite combining Rayleigh limb-scattering shaders, night city emission masks, starfields, and optical bloom.',
  },
];

// 4. CAREER OPPORTUNITIES IN VFX
export const VFX_CAREER_PATHS = [
  {
    id: 'vcar-compositor',
    title: 'VFX Compositor',
    iconKey: 'film',
    scope: 'Feature Films • OTT Series • Post Houses',
    description:
      'Blend live-action footage, chroma plates, CG passes, mattes, and atmospheric effects into seamless final cinema frames.',
  },
  {
    id: 'vcar-fx-td',
    title: 'FX Technical Artist / Dynamics Artist',
    iconKey: 'magic',
    scope: 'Fire • Fluids • Destruction FX',
    description:
      'Simulate photorealistic fire, explosions, smoke plumes, water splashes, and rigid-body destruction with Chaos Phoenix and RealFlow.',
  },
  {
    id: 'vcar-matchmove',
    title: 'Matchmove & 3D Tracking Artist',
    iconKey: 'gears',
    scope: 'Film VFX • Camera Solve • Object Track',
    description:
      'Reconstruct exact on-set camera movement, lens distortion, and actor motion tracks so 3D assets lock cleanly into live plates.',
  },
  {
    id: 'vcar-roto-prep',
    title: 'Roto & Paint / Prep Artist',
    iconKey: 'cube',
    scope: 'Feature Pipelines • Clean Plates • Stereoscopy',
    description:
      'Craft clean animated rotoscope mattes, remove rigs and wires, reconstruct hidden backgrounds, and prepare studio plates.',
  },
  {
    id: 'vcar-matte-painter',
    title: 'Digital Matte Painter (DMP)',
    iconKey: 'environment',
    scope: 'Environment Extensions • Sky • Worlds',
    description:
      'Build sweeping digital landscapes, historic cities, and 2.5D camera-projected world extensions using Photoshop, Maya, and Nuke workflows.',
  },
  {
    id: 'vcar-lighting-lookdev',
    title: 'VFX Lighting & LookDev Artist',
    iconKey: 'light',
    scope: 'Arnold • V-Ray • Photorealism',
    description:
      'Replicate real-world HDRI lighting, optical reflections, and multi-pass AOVs so computer-generated characters look filmed on set.',
  },
  {
    id: 'vcar-cg-generalist',
    title: 'CG / VFX Environment Artist',
    iconKey: 'building',
    scope: 'Cinema Sets • Destruction Assets • Digital Doubles',
    description:
      'Model and texture high-resolution architectural sets, vehicles, and props built for close-up feature film VFX shots.',
  },
  {
    id: 'vcar-rigging',
    title: 'Creature & Mechanical VFX Rigger',
    iconKey: 'rig',
    scope: 'Muscle Sim • Cloth • Mechanical VFX',
    description:
      'Rig complex film creatures, mechanical exosuits, and dynamic cloth setups for photo-real cinema animation.',
  },
  {
    id: 'vcar-motion-finishing',
    title: 'Motion VFX & Finishing Artist',
    iconKey: 'animation',
    scope: 'Trailers • Commercials • Broadcast VFX',
    description:
      'Create high-impact broadcast commercials, title sequences, HUD holograms, color finishing, and cinematic brand spots.',
  },
];

export const VFX_SECTION_COPY = {
  programs: {
    title: 'VFX & Visual Effects Programs',
    subtitle:
      'Choose your VFX career track based on your timeline — from VFX Basic and VFX Foundation to VFX Advanced live-action film compositing & production.',
    tableTitle: 'VFX & Post-Production Course Tracks',
    badge: 'Career-Focused VFX Programs',
  },
  whyChoose: {
    subtitle: `${BUSINESS_INFO.positioning} Build a studio-ready film VFX showreel with 100% practical training and job assistance.`,
    items: WHY_CHOOSE_DATA,
  },
  portfolio: {
    subtitle:
      'Studio-grade student VFX composites spanning matte painting set extensions, roto & rig removal, 3D matchmoving, particle sparks, lookdev, and CGI integration.',
  },
  learn: {
    title: 'What You Will Learn',
    subtitle:
      'Master rotoscoping, chroma keying, multi-pass compositing, 3D camera tracking, matte painting, fire & fluid dynamics, CG lighting, and theatrical finishing.',
  },
  tools: {
    title: 'Tools & Software Covered',
    subtitle:
      'Get hands-on studio training across 17 industry-standard VFX compositing, planar & 3D camera tracking, FX fluid simulation, lighting, audio, and finishing tools.',
  },
  careers: {
    subtitle:
      'Build a specialized film VFX showreel and step into high-demand roles across feature films, OTT web series, VFX post-production houses, and advertising studios.',
  },
  journeyCta: {
    title: 'Start Your VFX & Compositing Journey Today',
    subtitle:
      'Book a free career counseling session and live VFX software & breakdown demo with our senior faculty in Ahmedabad.',
  },
  contact: {
    intro:
      'Have questions about VFX Basic, VFX Foundation, or VFX Advanced? Call, email, or submit an enquiry above.',
  },
};

// Verified Student Google Reviews tailored for VFX at Prime Academy
export const VFX_GOOGLE_REVIEWS = {
  items: [
    {
      id: 'vrev-krunal',
      name: 'Krunal Desai',
      initial: 'K',
      avatarBg: '#E2380F',
      meta: '4 reviews • Google',
      rating: 5,
      quote:
        'Joined Prime Academy for VFX and compositing. Faculty teaches roto, green screen keying, camera tracking, and After Effects workflows step by step on real footage shots.',
    },
    {
      id: 'vrev-parth',
      name: 'Parth Trivedi',
      initial: 'P',
      avatarBg: '#8E24AA',
      meta: '3 reviews • Google',
      rating: 5,
      quote:
        'Best VFX institute in Ahmedabad. I learned Phoenix FD fire and water simulations along with Maya lighting and live-action compositing at Prime Academy with full lab support.',
    },
    {
      id: 'vrev-sneha',
      name: 'Sneha Chauhan',
      initial: 'S',
      avatarBg: '#0D7A6F',
      meta: '5 reviews • Google',
      rating: 5,
      quote:
        'The practical training at Prime Academy helped me build my entire VFX showreel from scratch—from clean plates and matchmoving to final color-graded film shots.',
    },
    {
      id: 'vrev-yash',
      name: 'Yash Makwana',
      initial: 'Y',
      avatarBg: '#1E5BB8',
      meta: '2 reviews • Google',
      rating: 5,
      quote:
        'Supportive faculty and great studio atmosphere at Prime Academy. Doubt solving during practical sessions made difficult tracking and CGI integration topics easy to understand.',
    },
    {
      id: 'vrev-zeel',
      name: 'Zeel Patel',
      initial: 'Z',
      avatarBg: '#D97706',
      meta: '4 reviews • Google',
      rating: 5,
      quote:
        'Great place to learn VFX in Ahmedabad. Everything taught at Prime Academy is hands-on—rotoscoping, matte painting, 3D renders, and editing—no boring theory lectures.',
    },
    {
      id: 'vrev-dhaval',
      name: 'Dhaval Jadeja',
      initial: 'D',
      avatarBg: '#B82A08',
      meta: '3 reviews • Google',
      rating: 5,
      quote:
        'I enrolled in the VFX Advanced course at Prime Academy. From foundational compositing to fluid FX and LookDev lighting, faculty guided every shot in my portfolio.',
    },
  ],
};
