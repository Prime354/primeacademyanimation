/**
 * ============================================================================
 * PRIME ACADEMY — GAME DESIGN & 3D GAMING LANDING PAGE CONTENT
 * ============================================================================
 * Mirrors the exact structure and rules of content.js for the Gaming page.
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
import toolUnrealIcon from '../assets/tools/unreal.svg';
import toolUnityIcon from '../assets/tools/unity.svg';
import toolMayaIcon from '../assets/tools/maya.svg';
import tool3dsMaxIcon from '../assets/tools/3dsmax.svg';
import toolPhotoshopIcon from '../assets/tools/photoshop.svg';
import toolPremiereIcon from '../assets/tools/premiere.svg';
import toolAfterEffectsIcon from '../assets/tools/after-effects.svg';
import toolAnimateIcon from '../assets/tools/animate.svg';
import toolBlenderIcon from '../assets/tools/blender.svg';
import toolZbrushIcon from '../assets/tools/zbrush.webp';
import toolSubstancePainterIcon from '../assets/tools/substance-painter.svg';
import toolRealflowIcon from '../assets/tools/realflow.webp';
import toolPhoenixIcon from '../assets/tools/phoenix.svg';
import toolVrayIcon from '../assets/tools/vray.svg';
import toolArnoldIcon from '../assets/tools/arnold.svg';
import { BUSINESS_INFO, WHY_CHOOSE_DATA } from './content';

export const GAMING_PAGE_TITLE =
  'Prime Academy | Best Game Design & 3D Gaming Institute in Ahmedabad';

export const GAMING_WHATSAPP_URL =
  'https://wa.me/919033222499?text=Hi%2C%20I%27m%20interested%20in%20the%20Gaming%20%26%20Game%20Design%20Course%20at%20Prime%20Academy.%20Please%20share%20the%20course%20details%20and%20duration.';

export const GAMING_HERO_DATA = {
  badges: ['National Award Winning Institute'],
  title: 'Build Your Career in Game Design & 3D Gaming',
  subtitle:
    'Turn your passion for games into studio-ready 3D game characters, playable levels, and real-time Unreal & Unity portfolios with hands-on training in Ahmedabad.',
  primaryCta: 'Enquire Now',
  secondaryCta: 'Call 90332 22499',
  highlights: [
    '100% Practical Game Studio Training',
    '100% Job Assistance',
    'Industry Mentors & Live Game Projects',
  ],
  visualPills: [
    { iconKey: 'cube', label: '3D Game Assets' },
    { iconKey: 'gamepad', label: 'Unreal & Unity' },
    { iconKey: 'light', label: 'Game Design & UI' },
    { iconKey: 'gears', label: 'Playable Builds' },
  ],
  selectPlaceholder: 'Choose a Gaming Program',
  leadSource: 'Gaming Landing Page — Hero Enquiry Form',
};

// Gaming Course Tracks (Course | Duration | Course Content)
export const GAMING_COURSES_TABLE = [
  {
    id: 'basic-game-design',
    course: 'Basic Game Design',
    duration: '6 Months',
    content: '2D Game Art, Animation Fundamentals & Unity Game Development',
  },
  {
    id: 'game-design-foundation',
    course: 'Game Design Foundation',
    duration: '12 Months',
    content:
      '2D Animation, Game Asset Creation, Audio Production, Video Editing & Unity Engine',
  },
  {
    id: 'advanced-game-development',
    course: 'Advanced Game Development',
    duration: '28–32 Months',
    content:
      'Advanced Game Art & Animation, Professional Game Production, Unity Development & Unreal Engine Workflows',
  },
];

export const GAMING_FORM_COURSE_OPTIONS = GAMING_COURSES_TABLE.map((item) => ({
  value: `${item.course} (${item.duration})`,
  label: `${item.course} (${item.duration})`,
}));

// 2. WHAT YOU WILL LEARN — 9 Core Gaming Production Modules
export const GAMING_LEARN_MODULES = [
  {
    id: 'game-asset-modeling',
    title: '3D Game Asset Modeling',
    iconKey: 'cube',
    tag: 'Props & Weapons',
    image: modModelingImg,
    description:
      'Build low-poly/high-poly game props, sci-fi weapons, vehicles, and optimized modular assets for real-time engines.',
  },
  {
    id: 'game-character-sculpting',
    title: 'Character & Creature Sculpting',
    iconKey: 'sculpt',
    tag: 'ZBrush Game Art',
    image: modSculptingImg,
    description:
      'Sculpt stylized and realistic game heroes, enemies, armor sets, and bake clean normal maps from ZBrush.',
  },
  {
    id: 'game-pbr-texturing',
    title: 'PBR Game Texturing & Shaders',
    iconKey: 'brush',
    tag: 'Substance 3D Painter',
    image: modTexturingImg,
    description:
      'Author albedo, metallic, roughness, and normal maps for weathered weapons, armor, and next-gen game environments.',
  },
  {
    id: 'realtime-lighting-lookdev',
    title: 'Real-Time Lighting & LookDev',
    iconKey: 'light',
    tag: 'Unreal Lumen & Atmosphere',
    image: modLightingImg,
    description:
      'Craft dramatic level mood, post-processing volumes, volumetric fog, and real-time global illumination.',
  },
  {
    id: 'game-character-rigging',
    title: 'Game Character Rigging',
    iconKey: 'rig',
    tag: 'Engine-Ready Skeletons',
    image: modCharacterRigImg,
    description:
      'Build game-engine compatible humanoid and creature skeletons, IK/FK controls, and clean skin deformations.',
  },
  {
    id: 'weapon-vehicle-rigging',
    title: 'Weapon & Vehicle Rigging',
    iconKey: 'gears',
    tag: 'Interactive Mechanics',
    image: modMechanicalRigImg,
    description:
      'Set up articulated turret, vehicle suspension, reloadable weapon, and interactive prop rigs for gameplay.',
  },
  {
    id: 'game-combat-animation',
    title: 'Game Animation & Combat Cycles',
    iconKey: 'animation',
    tag: 'Gameplay Motion',
    image: modAnimationImg,
    description:
      'Animate responsive idle, run, jump, melee combo, and boss reaction cycles ready for engine state machines.',
  },
  {
    id: 'realtime-game-vfx',
    title: 'Real-Time VFX & Particles',
    iconKey: 'vfx',
    tag: 'FX & Shaders',
    image: modVfxImg,
    description:
      'Create muzzle flashes, explosions, magic spells, fire, smoke, and stylized hit impacts for gameplay.',
  },
  {
    id: 'level-design-engine',
    title: 'Level Design & Engine Integration',
    iconKey: 'film',
    tag: 'Unreal Engine & Unity',
    image: modLiveActionImg,
    description:
      'Assemble playable levels, camera framing, game UI, lighting bakes, and showcase builds in Unreal Engine and Unity.',
  },
];

// Software Covered — 15 Industry Gaming & 3D Pipeline Tools
export const GAMING_SOFTWARE_TOOLS = [
  { name: 'Unreal Engine 5', short: 'UE', icon: toolUnrealIcon, role: 'Real-Time Worlds & Blueprints' },
  { name: 'Unity Engine', short: 'UN', icon: toolUnityIcon, role: 'Gameplay, Mobile & XR Builds' },
  { name: 'Autodesk Maya', short: 'MY', icon: toolMayaIcon, role: 'Game Rigging & Animation' },
  { name: 'Blender', short: 'BL', icon: toolBlenderIcon, role: 'Game Modeling & Retopology' },
  { name: 'ZBrush', short: 'ZB', icon: toolZbrushIcon, role: 'Character & Creature Sculpting' },
  {
    name: 'Adobe Substance 3D Painter',
    short: 'SP',
    icon: toolSubstancePainterIcon,
    role: 'PBR Game Texturing',
  },
  { name: 'Autodesk 3ds Max', short: '3D', icon: tool3dsMaxIcon, role: 'Environment & Prop Modeling' },
  { name: 'Adobe Photoshop', short: 'PS', icon: toolPhotoshopIcon, role: 'Game UI & Texture Maps' },
  { name: 'Adobe After Effects', short: 'AE', icon: toolAfterEffectsIcon, role: 'HUD Motion & Trailers' },
  { name: 'Adobe Premiere Pro', short: 'PR', icon: toolPremiereIcon, role: 'Gameplay Reel Editing' },
  { name: 'Adobe Animate', short: 'AN', icon: toolAnimateIcon, role: '2D Game Sprites & UI' },
  { name: 'RealFlow', short: 'RF', icon: toolRealflowIcon, role: 'Fluid &FX Simulations' },
  { name: 'Chaos Phoenix', short: 'PX', icon: toolPhoenixIcon, role: 'Flipbook Fire & Smoke FX' },
  { name: 'Chaos V-Ray', short: 'VR', icon: toolVrayIcon, role: 'High-Res Bake & LookDev' },
  { name: 'Autodesk Arnold', short: 'AR', icon: toolArnoldIcon, role: 'Portfolio Turntable Renders' },
];

// 3. STUDENT PROJECT SHOWCASE — Aligned with the 9 Gaming Production Disciplines
export const GAMING_PORTFOLIO_ITEMS = [
  {
    id: 'game-proj-modeling',
    title: 'Orbital Recon Craft — Game-Ready Vehicle Asset',
    category: '3D Game Assets',
    student: 'Maya & Blender • Low-Poly & Bake',
    image: modelingSpacecraftImg,
    accent: '#FF4A1C',
    bgStart: '#1D1408',
    bgEnd: '#3B2006',
    summary:
      'Game-optimized hard-surface spacecraft built with clean LOD topology, baked normal maps, and cockpit glass shaders ready for Unreal Engine.',
  },
  {
    id: 'game-proj-sculpting',
    title: 'Desert Behemoth — Next-Gen Boss Creature Sculpt',
    category: 'Creature Sculpting',
    student: 'ZBrush • High-Poly Game Art',
    image: sculptingCreatureImg,
    accent: '#FFC83D',
    bgStart: '#141414',
    bgEnd: '#2B170A',
    summary:
      'High-detail boss creature sculpted in ZBrush with layered armor plates, organic skin pores, and retopologized game mesh baking.',
  },
  {
    id: 'game-proj-texturing',
    title: 'Tactical Rangefinder — PBR Game Prop & Materials',
    category: 'PBR Game Texturing',
    student: 'Substance 3D Painter • 4K Game Maps',
    image: texturingPbrCameraImg,
    accent: '#E2380F',
    bgStart: '#1F1304',
    bgEnd: '#462608',
    summary:
      'Hero pickup prop textured with metallic edge wear, micro-scratches, pebbled grip shaders, and physically accurate lens reflections.',
  },
  {
    id: 'game-proj-lighting',
    title: 'Heritage Courtyard — Real-Time Game Environment',
    category: 'Level Lighting',
    student: 'Unreal Engine & 3ds Max • Modular Level',
    image: heritageCourtyardImg,
    accent: '#F8A300',
    bgStart: '#171717',
    bgEnd: '#352208',
    summary:
      'Modular game environment lit in real time with dynamic sunlight, bounce fill, and atmospheric depth for exploration gameplay.',
  },
  {
    id: 'game-proj-character-rig',
    title: 'Biped Hero Rig — Engine Skeleton & Facial Controls',
    category: 'Game Rigging',
    student: 'Autodesk Maya • Unreal & Unity Export',
    image: characterRiggingImg,
    accent: '#FF6B3D',
    bgStart: '#1A1109',
    bgEnd: '#3D1D08',
    summary:
      'Game-ready skeletal hierarchy with clean weight painting, facial blendshapes, and retargeting compatibility for engine animators.',
  },
  {
    id: 'game-proj-mech-rig',
    title: 'Articulated Naval Cannon — Interactive Weapon Rig',
    category: 'Weapon & Mech Rig',
    student: 'Maya & 3ds Max • Gameplay Mechanics',
    image: mechanicalRiggingImg,
    accent: '#FFC83D',
    bgStart: '#121212',
    bgEnd: '#2F1D06',
    summary:
      'Interactive heavy-weapon rig featuring yaw/pitch turret constraints, recoil pistons, and modular wheel axles for vehicle combat.',
  },
  {
    id: 'game-proj-animation',
    title: 'Hero Mech — Combat Walk & Attack Cycle Reel',
    category: 'Game Animation',
    student: 'Autodesk Maya & Unreal • State Machine',
    image: heroMechImg,
    accent: '#FF4A1C',
    bgStart: '#1D1408',
    bgEnd: '#3B2006',
    summary:
      'Looping locomotion and combat animation set crafted for responsive player input, snappy anticipation, and clean blend transitions.',
  },
  {
    id: 'game-proj-vfx',
    title: 'Pyro Blast & Glass Fracture — Real-Time Game FX',
    category: 'Real-Time VFX',
    student: 'Phoenix Flipbooks & Engine Particles',
    image: vfxSimulationsImg,
    accent: '#E2380F',
    bgStart: '#141414',
    bgEnd: '#2B170A',
    summary:
      'Explosion sprite sheets, spark emitters, and destructible debris studies engineered for high-framerate combat effects.',
  },
  {
    id: 'game-proj-level',
    title: 'Midnight Alley — Playable Scene & Vehicle Showcase',
    category: 'Level Integration',
    student: 'Unreal Engine 5 • Real-Time Cinematics',
    image: liveActionIntegrationImg,
    accent: '#F8A300',
    bgStart: '#171717',
    bgEnd: '#352208',
    summary:
      'Playable rain-soaked street level integrating hero vehicle assets, wet asphalt roughness maps, volumetric street lights, and Sequencer cameras.',
  },
];

// 4. CAREER OPPORTUNITIES IN GAMING
export const GAMING_CAREER_PATHS = [
  {
    id: 'gcar-character-artist',
    title: '3D Game Character Artist',
    iconKey: 'cube',
    scope: 'AAA Studios • Indie Games • Metaverse',
    description:
      'Sculpt, retopologize, and PBR-texture playable heroes, NPCs, armor sets, and creatures in ZBrush, Maya, and Substance 3D Painter.',
  },
  {
    id: 'gcar-environment-artist',
    title: '3D Game Environment Artist',
    iconKey: 'environment',
    scope: 'Open Worlds • Level Art • Props',
    description:
      'Craft modular architectural kits, foliage, terrain materials, and immersive playable worlds for Unreal Engine and Unity.',
  },
  {
    id: 'gcar-game-animator',
    title: 'Game Animator',
    iconKey: 'animation',
    scope: 'Combat • Locomotion • Cinematics',
    description:
      'Animate responsive combat combos, walk/run cycles, creature locomotion, and in-game cutscene performances.',
  },
  {
    id: 'gcar-weapon-hardsurface',
    title: 'Hard-Surface & Weapon Artist',
    iconKey: 'gears',
    scope: 'FPS • Vehicles • Sci-Fi Props',
    description:
      'Model and bake intricate first-person weapons, tactical gear, vehicles, and mechanical assets optimized for real-time framerates.',
  },
  {
    id: 'gcar-realtime-vfx',
    title: 'Real-Time VFX Artist',
    iconKey: 'magic',
    scope: 'Unreal Niagara • Unity • Shaders',
    description:
      'Build dynamic explosions, magic abilities, weather systems, and shader-driven particle effects for games.',
  },
  {
    id: 'gcar-level-designer',
    title: 'Game Level Designer',
    iconKey: 'building',
    scope: 'Gameplay Flow • Lighting • World Building',
    description:
      'Block out playable maps, balance sightlines and pacing, and assemble complete game levels in Unreal Engine 5 and Unity.',
  },
  {
    id: 'gcar-lighting-lookdev',
    title: 'Game Lighting & LookDev Artist',
    iconKey: 'light',
    scope: 'Real-Time Rendering • PBR • Mood',
    description:
      'Shape level atmosphere, color grading, real-time Lumen lighting, and shader response across diverse game biomes.',
  },
  {
    id: 'gcar-game-rigger',
    title: 'Game Character & Creature Rigger',
    iconKey: 'rig',
    scope: 'Skeletons • Cloth • Engine Pipelines',
    description:
      'Engineer clean bone hierarchies, facial blendshapes, and physics-ready rigs tailored for real-time engine pipelines.',
  },
  {
    id: 'gcar-ui-tech-artist',
    title: 'Game UI & Technical Artist',
    iconKey: 'film',
    scope: 'Game UI • Optimization • Pipelines',
    description:
      'Design crisp HUDs, interactive menus, material shaders, and asset optimization workflows connecting art and engineering.',
  },
];

export const GAMING_SECTION_COPY = {
  programs: {
    title: 'Game Design & 3D Gaming Programs',
    subtitle:
      'Choose your gaming track based on your career timeline — from Basic Game Design to complete Unreal Engine & Unity game production.',
    tableTitle: 'Game Design & Development Course Tracks',
    badge: 'Career-Focused Professional Programs',
  },
  whyChoose: {
    subtitle: `${BUSINESS_INFO.positioning} Build a studio-ready game art & playable portfolio with 100% practical training and job assistance.`,
    items: WHY_CHOOSE_DATA,
  },
  portfolio: {
    subtitle:
      'Studio-grade student game art spanning hard-surface props, creatures, PBR materials, playable environments, rigging, combat animation, and real-time VFX.',
  },
  learn: {
    title: 'What You Will Learn',
    subtitle:
      'Master 3D game asset modeling, character sculpting, PBR game texturing, real-time lighting, rigging, combat animation, VFX, and Unreal & Unity integration.',
  },
  tools: {
    title: 'Tools & Software Covered',
    subtitle:
      'Get hands-on studio training across 15 industry-standard game engines, 3D modeling, sculpting, PBR texturing, VFX, and animation tools.',
  },
  careers: {
    subtitle:
      'Build a studio-ready game portfolio and step into high-demand creative and technical roles across AAA game studios, indie teams, mobile gaming, and XR studios.',
  },
  journeyCta: {
    title: 'Start Your Gaming & Game Art Journey Today',
    subtitle:
      'Book a free career counseling session and live 3D game software demo with our senior faculty in Ahmedabad.',
  },
  contact: {
    intro:
      'Have questions about Basic Game Design, Game Design Foundation, or Advanced Game Development? Call, email, or submit an enquiry above.',
  },
};
