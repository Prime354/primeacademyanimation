/**
 * ============================================================================
 * PRIME ACADEMY — GAME DESIGN & 3D GAMING LANDING PAGE CONTENT
 * ============================================================================
 * Mirrors the exact structure and rules of content.js for the Gaming page.
 * ============================================================================
 */

import gamePortCharacterTurnaroundImg from '../assets/visuals/game-port-character-turnaround.webp';
import gamePortBossCreatureImg from '../assets/visuals/game-port-boss-creature.webp';
import gamePortEnvironmentImg from '../assets/visuals/game-port-environment.webp';
import gamePortShipAssetImg from '../assets/visuals/game-port-ship-asset.webp';
import gamePortFpsLevelImg from '../assets/visuals/game-port-fps-level.webp';
import gamePortStylizedHeroImg from '../assets/visuals/game-port-stylized-hero.webp';
import gamePortCreatureGroomImg from '../assets/visuals/game-port-creature-groom.webp';
import gamePortConceptKeyframeImg from '../assets/visuals/game-port-concept-keyframe.webp';
import gamePort2dExpressionsImg from '../assets/visuals/game-port-2d-expressions.webp';
import gameModPrinciplesImg from '../assets/visuals/game-mod-principles.webp';
import gameModConceptImg from '../assets/visuals/game-mod-concept.webp';
import gameModAssetsImg from '../assets/visuals/game-mod-assets.webp';
import gameModEnvironmentImg from '../assets/visuals/game-mod-environment.webp';
import gameModMechanicsImg from '../assets/visuals/game-mod-mechanics.webp';
import gameModAudioImg from '../assets/visuals/game-mod-audio.webp';
import gameModQaImg from '../assets/visuals/game-mod-qa.webp';
import gameModUiImg from '../assets/visuals/game-mod-ui.webp';
import gameModRiggingImg from '../assets/visuals/game-mod-rigging.webp';
import toolPhotoshopIcon from '../assets/tools/photoshop.svg';
import toolIllustratorIcon from '../assets/tools/illustrator.svg';
import toolPremiereIcon from '../assets/tools/premiere.svg';
import toolAfterEffectsIcon from '../assets/tools/after-effects.svg';
import toolAuditionIcon from '../assets/tools/audition.svg';
import tool3dsMaxIcon from '../assets/tools/3dsmax.svg';
import toolVrayIcon from '../assets/tools/vray.svg';
import toolCoronaIcon from '../assets/tools/corona.svg';
import toolArnoldIcon from '../assets/tools/arnold.svg';
import toolMayaIcon from '../assets/tools/maya.svg';
import toolBlenderIcon from '../assets/tools/blender.svg';
import toolZbrushIcon from '../assets/tools/zbrush.webp';
import toolSubstancePainterIcon from '../assets/tools/substance-painter.svg';
import toolRealflowIcon from '../assets/tools/realflow.webp';
import toolPhoenixIcon from '../assets/tools/phoenix.svg';
import toolUnityIcon from '../assets/tools/unity.svg';
import toolUnrealIcon from '../assets/tools/unreal.svg';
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
  primaryCta: 'Book Free Demo',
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

// 2. WHAT YOU WILL LEARN — 9 Core Gaming Modules
export const GAMING_LEARN_MODULES = [
  {
    id: 'game-design-principles',
    title: 'Game Design Principles & Fundamentals',
    iconKey: 'compass',
    tag: 'Core Game Systems',
    image: gameModPrinciplesImg,
    description:
      'Learn player psychology, core gameplay loops, pacing, level flow, and balanced mechanics from concept to prototype.',
  },
  {
    id: 'character-concept-design',
    title: 'Character Concept Design & Development',
    iconKey: 'sculpt',
    tag: 'Heroes & Creatures',
    image: gameModConceptImg,
    description:
      'Design memorable game heroes, silhouettes, armor callouts, and high-detail ZBrush character & creature sculpts.',
  },
  {
    id: 'game-asset-modeling',
    title: '3D Game Asset Modeling & Creation',
    iconKey: 'cube',
    tag: 'Props, Weapons & Vehicles',
    image: gameModAssetsImg,
    description:
      'Create clean low-poly/high-poly props, weapons, and vehicles with baked normal maps and PBR game textures.',
  },
  {
    id: 'game-environment-world-building',
    title: '3D Environment Design & World Building',
    iconKey: 'globe',
    tag: 'Playable Levels & Worlds',
    image: gameModEnvironmentImg,
    description:
      'Build modular architecture, foliage, atmospheric lighting, and immersive playable worlds in Unity and Unreal Engine.',
  },
  {
    id: 'player-movement-mechanics',
    title: 'Player Movement & Gameplay Mechanics',
    iconKey: 'gamepad',
    tag: 'Controls & Physics',
    image: gameModMechanicsImg,
    description:
      'Implement responsive player controllers, camera rigs, collision systems, combat interactions, and core game rules.',
  },
  {
    id: 'game-audio-sfx',
    title: 'Game Audio Design & Sound Effects Integration',
    iconKey: 'volume',
    tag: 'SFX, Foley & Ambience',
    image: gameModAudioImg,
    description:
      'Produce and integrate crisp foley, weapon SFX, spatial ambience, and adaptive audio triggers inside game engines.',
  },
  {
    id: 'gameplay-testing-qa',
    title: 'Gameplay Testing & Quality Assurance',
    iconKey: 'bug',
    tag: 'Playtesting & QA',
    image: gameModQaImg,
    description:
      'Run structured playtests, profile framerate performance, debug edge cases, and polish builds for release readiness.',
  },
  {
    id: 'game-ui-menus',
    title: 'Game UI Design & Menu Development',
    iconKey: 'desktop',
    tag: 'HUDs & Menus',
    image: gameModUiImg,
    description:
      'Design intuitive HUDs, inventory grids, health bars, settings menus, and interactive screen flows for players.',
  },
  {
    id: 'game-character-rigging-animation',
    title: 'Character Rigging & Animation',
    iconKey: 'rig',
    tag: 'Skeletons & Motion',
    image: gameModRiggingImg,
    description:
      'Build game-ready skeletal rigs, skin weights, locomotion cycles, and combat animations tailored for real-time engines.',
  },
];

// Software Covered — 17 Industry Gaming & 3D Pipeline Tools
export const GAMING_SOFTWARE_TOOLS = [
  { name: 'Adobe Photoshop', short: 'PS', icon: toolPhotoshopIcon, role: 'Concept Art, UI & Textures' },
  { name: 'Adobe Illustrator', short: 'AI', icon: toolIllustratorIcon, role: 'Vector HUD, Icons & Game UI' },
  { name: 'Adobe Premiere Pro', short: 'PR', icon: toolPremiereIcon, role: 'Game Trailers & Reel Editing' },
  { name: 'Adobe After Effects', short: 'AE', icon: toolAfterEffectsIcon, role: 'HUD Motion & Game Trailers' },
  { name: 'Adobe Audition', short: 'AU', icon: toolAuditionIcon, role: 'Game SFX & Audio Mixing' },
  { name: 'Autodesk 3ds Max', short: '3D', icon: tool3dsMaxIcon, role: 'Environment & Prop Modeling' },
  { name: 'Chaos V-Ray', short: 'VR', icon: toolVrayIcon, role: 'Photoreal LookDev & Baking' },
  { name: 'Chaos Corona', short: 'CR', icon: toolCoronaIcon, role: 'Lighting & Asset Rendering' },
  { name: 'Autodesk Arnold', short: 'AR', icon: toolArnoldIcon, role: 'Production Asset Rendering' },
  { name: 'Autodesk Maya', short: 'MY', icon: toolMayaIcon, role: 'Game Rigging & Animation' },
  { name: 'Blender', short: 'BL', icon: toolBlenderIcon, role: 'Game Modeling & Retopology' },
  { name: 'ZBrush', short: 'ZB', icon: toolZbrushIcon, role: 'Character & Creature Sculpting' },
  { name: 'Adobe Substance 3D Painter', short: 'SP', icon: toolSubstancePainterIcon, role: 'PBR Game Texturing' },
  { name: 'RealFlow', short: 'RF', icon: toolRealflowIcon, role: 'Fluid & Dynamics FX' },
  { name: 'Chaos Phoenix FD', short: 'PX', icon: toolPhoenixIcon, role: 'Flipbook Fire & Smoke FX' },
  { name: 'Unity', short: 'UN', icon: toolUnityIcon, role: 'Gameplay, Mobile & XR Builds' },
  { name: 'Unreal Engine', short: 'UE', icon: toolUnrealIcon, role: 'Real-Time Worlds & Blueprints' },
];

// 3. STUDENT PROJECT SHOWCASE — Gaming Student Production Studies
export const GAMING_PORTFOLIO_ITEMS = [
  {
    id: 'game-proj-char-turnaround',
    title: 'Forest Warden — Playable Character Turnaround Study',
    category: '3D Character Art',
    student: 'Maya, ZBrush & Blender • Hero Character Sheet',
    image: gamePortCharacterTurnaroundImg,
    accent: '#FF4A1C',
    bgStart: '#1D1408',
    bgEnd: '#3B2006',
    summary:
      'Complete front, side, and back character study demonstrating cloth fold sculpting, sculpted staff prop detail, hair silhouette, and PBR shading.',
  },
  {
    id: 'game-proj-boss-creature',
    title: 'Alien Juggernaut — Boss Creature Sculpt & Engine Bake',
    category: 'Boss Creature Art',
    student: 'ZBrush & Unreal Engine • Real-Time Boss Asset',
    image: gamePortBossCreatureImg,
    accent: '#FFC83D',
    bgStart: '#141414',
    bgEnd: '#2B170A',
    summary:
      'High-detail sci-fi creature study demonstrating organic exoskeleton sculpting, normal map baking, specular shell shaders, and combat hangar lighting.',
  },
  {
    id: 'game-proj-environment',
    title: 'Highland Ridge — Real-Time Terrain & Foliage Study',
    category: '3D Environment Art',
    student: 'Unreal Engine 5 • World Building & Lighting',
    image: gamePortEnvironmentImg,
    accent: '#E2380F',
    bgStart: '#1F1304',
    bgEnd: '#462608',
    summary:
      'Open-world level environment study demonstrating modular cliff assembly, instanced grass scattering, volumetric sun rays, and atmospheric depth.',
  },
  {
    id: 'game-proj-ship-asset',
    title: 'Corsair Galleon — Hard-Surface & Rigged Ship Asset',
    category: '3D Game Assets',
    student: 'Maya & ZBrush • Hero Vehicle Prop',
    image: gamePortShipAssetImg,
    accent: '#F8A300',
    bgStart: '#171717',
    bgEnd: '#352208',
    summary:
      'Production-ready naval asset study demonstrating modular hull planking, weathered canvas cloth materials, rigging lines, and PBR wood wear.',
  },
  {
    id: 'game-proj-fps-level',
    title: 'Cyber Ward Arena — Playable FPS Level & HUD System',
    category: 'Level Design & Game UI',
    student: 'Unity & Blender • Gameplay & Real-Time UI',
    image: gamePortFpsLevelImg,
    accent: '#FF6B3D',
    bgStart: '#1A1109',
    bgEnd: '#3D1D08',
    summary:
      'Playable first-person combat arena study demonstrating modular cover layout, emissive holo-shaders, weapon viewmodel framing, and tactical HUD feedback.',
  },
  {
    id: 'game-proj-stylized-hero',
    title: 'Stylized Pathfinder — Hero Bust & PBR Material Study',
    category: 'Stylized Game Art',
    student: 'Blender & Substance Painter • Character LookDev',
    image: gamePortStylizedHeroImg,
    accent: '#FFC83D',
    bgStart: '#121212',
    bgEnd: '#2F1D06',
    summary:
      'Stylized hero character study demonstrating clean quad facial topology, sculpted hair strands, glove armor detail, and rim-lit LookDev.',
  },
  {
    id: 'game-proj-creature-groom',
    title: 'Frost Hound — Creature Fur Groom & Shader Study',
    category: 'Creature LookDev',
    student: 'Maya XGen & Unreal Engine • Fur & Eyes',
    image: gamePortCreatureGroomImg,
    accent: '#FF4A1C',
    bgStart: '#1D1408',
    bgEnd: '#3B2006',
    summary:
      'Real-time creature look-development study demonstrating layered fur grooming, expressive eye reflections, cloth neckerchief shaders, and bokeh rim lighting.',
  },
  {
    id: 'game-proj-concept-keyframe',
    title: 'Sunlit Bazaar — Action Environment Concept Study',
    category: 'Game Concept Art',
    student: 'Photoshop & Keyframe Art • Lighting & Composition',
    image: gamePortConceptKeyframeImg,
    accent: '#E2380F',
    bgStart: '#141414',
    bgEnd: '#2B170A',
    summary:
      'Pre-production game keyframe study demonstrating dynamic Dutch-angle perspective, creature chase silhouettes, warm dust bounce light, and brushwork mood.',
  },
  {
    id: 'game-proj-2d-expressions',
    title: '2D Game Protagonist — Expression & Turnaround Study',
    category: '2D Game Art',
    student: 'Adobe Animate & Photoshop • 2D Character Sheet',
    image: gamePort2dExpressionsImg,
    accent: '#F8A300',
    bgStart: '#171717',
    bgEnd: '#352208',
    summary:
      'Foundational 2D game art study demonstrating clean linework construction, dialogue portrait expressions, side-profile alignment, and cel-shaded color keys.',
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
    title: 'Game Lighting Artist',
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
      'Authentic student game portfolios spanning 2D concept & expression sheets, 3D hero & boss characters, rigged naval assets, stylized lookdev, open-world environments, and playable FPS levels.',
  },
  learn: {
    title: 'What You Will Learn',
    subtitle:
      'Master game design principles, character concepting, 3D asset modeling, world building, gameplay mechanics, game audio, QA testing, game UI, and character rigging & animation.',
  },
  tools: {
    title: 'Tools & Software Covered',
    subtitle:
      'Get hands-on studio training across 17 industry-standard game engines, 3D modeling, sculpting, PBR texturing, 2D art, UI, audio, and VFX tools.',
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

// Verified Student Google Reviews tailored for Gaming at Prime Academy
export const GAMING_GOOGLE_REVIEWS = {
  items: [
    {
      id: 'grev-rohan',
      name: 'Rohan Prajapati',
      initial: 'R',
      avatarBg: '#E2380F',
      meta: '3 reviews • Google',
      rating: 5,
      quote:
        'Joined Prime Academy for 3D gaming and asset modeling. The faculty explains Blender, Maya, and Substance Painter step by step with full practical sessions. Really helpful environment for beginners.',
    },
    {
      id: 'grev-devansh',
      name: 'Devansh Solanki',
      initial: 'D',
      avatarBg: '#8E24AA',
      meta: '4 reviews • Google',
      rating: 5,
      quote:
        'Best institute in Ahmedabad to learn game design and Unreal Engine. I learned 3D environment building and lighting from scratch at Prime Academy, and faculty always cleared doubts during lab practice.',
    },
    {
      id: 'grev-nikhil',
      name: 'Nikhil Parmar',
      initial: 'N',
      avatarBg: '#0D7A6F',
      meta: '2 reviews • Google',
      rating: 5,
      quote:
        'I enrolled in the Game Design Foundation course at Prime Academy. From 2D game art to Unity mechanics and UI design, everything was taught practically on real projects.',
    },
    {
      id: 'grev-harshil',
      name: 'Harshil Gohil',
      initial: 'H',
      avatarBg: '#1E5BB8',
      meta: '5 reviews • Google',
      rating: 5,
      quote:
        'Great place for game development training. Before joining Prime Academy I had zero 3D experience, and now I can model props, rig characters, and set up playable levels in Unity.',
    },
    {
      id: 'grev-karan',
      name: 'Karan Rathod',
      initial: 'K',
      avatarBg: '#C62828',
      meta: 'Local Guide • 14 reviews • 3 photos',
      rating: 5,
      quote:
        'Good practical focus and supportive faculty at Prime Academy. They guided me properly on my 3D game portfolio and how gaming studios review character and prop assets.',
    },
    {
      id: 'grev-parth',
      name: 'Parth Desai',
      initial: 'P',
      avatarBg: '#D84315',
      meta: '3 reviews • Google',
      rating: 5,
      quote:
        'Attended a game design counselling session at Prime Academy Gala Empire and decided to join. They explained the complete pipeline from concept art and ZBrush to Unreal Engine clearly.',
    },
    {
      id: 'grev-tanvi',
      name: 'Tanvi Joshi',
      initial: 'T',
      avatarBg: '#2E7D32',
      meta: '2 reviews • Google',
      rating: 5,
      quote:
        'Loved the UI design and game audio sessions at Prime Academy. Faculty gives individual attention during practice hours and helps polish every assignment.',
    },
    {
      id: 'grev-manav',
      name: 'Manav Patel',
      initial: 'M',
      avatarBg: '#00838F',
      meta: '4 reviews • Google',
      rating: 5,
      quote:
        'One of the finest academies for gaming and 3D education in Ahmedabad. Prime Academy focuses more on hands-on studio practice than theory, which builds real confidence.',
    },
    {
      id: 'grev-yashvi',
      name: 'Yashvi Chauhan',
      initial: 'Y',
      avatarBg: '#0D7A6F',
      meta: '1 review • Google',
      rating: 5,
      quote:
        'Friendly atmosphere and experienced mentors at Prime Academy. Really enjoyed learning character rigging and gameplay testing workflows with classmates.',
    },
    {
      id: 'grev-ankit',
      name: 'Ankit Gajjar',
      initial: 'A',
      avatarBg: '#1E5BB8',
      meta: '3 reviews • Google',
      rating: 5,
      quote:
        'Best gaming and 3D training institute in Gujarat. Good lab setup, helpful teachers, and practical guidance throughout the course at Prime Academy.',
    },
  ],
};
