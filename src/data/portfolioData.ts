export type PortfolioCategory =
  | 'All'
  | 'Instagram Reels'
  | 'TikTok'
  | 'YouTube Shorts'
  | 'Talking Head';

export interface TimelineBeat {
  id: string;
  startSec: number;
  endSec: number;
  caption: string;
  shotLabel: string;
  sfx: string;
  transition: string;
  track: 'Hook' | 'Value' | 'Proof' | 'CTA';
}

export interface PortfolioItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<PortfolioCategory, 'All'>;
  year: string;
  duration: string;
  platform: 'Instagram Reels' | 'TikTok' | 'YouTube Shorts';
  aspectRatio: '9:16';
  tools: string;
  hookWindow: string;
  image?: string;
  imageAlt: string;
  visualType?: 'photo' | 'blueprint';
  featured?: boolean;
  summary: string;
  outcomeMetric: string;
  challenge: string;
  approach: string;
  outcome: string;
  deliverables: string[];
  stack: string[];
  totalSeconds: number;
  beats: TimelineBeat[];
}

export interface ProofMetric {
  value: string;
  label: string;
  context: string;
}

export interface CapabilityItem {
  number: string;
  title: string;
  description: string;
  deliverables: string;
  typicalWindow: string;
}

export interface RoleFitItem {
  requirement: string;
  evidence: string;
  toolOrPractice: string;
}

export interface IntroScriptBeat {
  time: string;
  section: string;
  script: string;
  visualCue: string;
}

export const CONTACT_EMAIL = 'd0849599@gmail.com';

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_industrial_studio_1798426499904.jpg',
  alt: 'Minimalist dark charcoal editing desk workstation setup with crisp directional lighting',
};

export const PROOF_METRICS: ProofMetric[] = [
  {
    value: '9:16',
    label: 'Vertical-First Formats',
    context: 'Instagram Reels, TikTok & YouTube Shorts',
  },
  {
    value: 'CapCut · PR',
    label: 'Core Editing Stack',
    context: 'CapCut & Adobe Premiere Pro workflow',
  },
  {
    value: '24–48 hrs',
    label: 'Draft Turnaround',
    context: 'Fast first cut with clean revision rounds',
  },
  {
    value: 'Remote',
    label: 'Ready to Start',
    context: 'Part-time or flexible schedule alignment',
  },
];

export const INTRO_VIDEO_SCRIPT: IntroScriptBeat[] = [
  {
    time: '0:00 – 0:10',
    section: 'Hook & Introduction',
    script:
      'Hi Radenta team — I’m Dave Bautista, a remote short-form video editor who turns raw footage into clean, scroll-stopping Instagram Reels, TikToks, and YouTube Shorts.',
    visualCue: 'Tight chest-up frame, crisp subtitle bar, subtle whoosh-in title.',
  },
  {
    time: '0:10 – 0:28',
    section: 'Editing Experience & Tools',
    script:
      'I edit daily in CapCut and Adobe Premiere Pro — selecting the strongest takes, tightening pacing around the first three seconds, and layering readable captions, music beats, SFX, and clean transitions that never distract from the message.',
    visualCue: 'Quick B-roll cutaway of timeline cuts and caption sync.',
  },
  {
    time: '0:28 – 0:46',
    section: 'Strengths & Reliability',
    script:
      'What I focus on most is timing, storytelling, and consistency: matching your exact brand style, staying up to date with current short-form formats, applying feedback quickly, and hitting every deadline without back-and-forth drama.',
    visualCue: 'Clean split caption highlighting Timing · Story · Reliability.',
  },
  {
    time: '0:46 – 1:00',
    section: 'Close & Test Edit Offer',
    script:
      'You can explore my interactive cut breakdowns in this portfolio or reach me directly at d0849599@gmail.com. Send over a raw clip anytime if you’d like a quick test edit — I’d love to work with you.',
    visualCue: 'Hold clean smile, lower-third email d0849599@gmail.com, soft music tail.',
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'product-launch-reel',
    index: '01',
    title: '3-Second Hook Product Showcase',
    subtitle: 'Beat-synced vertical Reel turning raw desk B-roll into a tight 24-second launch edit',
    category: 'Instagram Reels',
    year: '2026',
    duration: '0:24',
    platform: 'Instagram Reels',
    aspectRatio: '9:16',
    tools: 'Adobe Premiere Pro',
    hookWindow: '0:00 – 0:03',
    image: '/src/assets/images/project_ledger_os_1798426500127.jpg',
    imageAlt: 'Studio monitor showing clean dark slate analytics and editing frame',
    visualType: 'photo',
    featured: true,
    summary:
      'Built to hold attention from frame one: opens on motion + headline caption, trims every dead pause, and lands every feature reveal directly on the music downbeat.',
    outcomeMetric: '4 clean beat cuts in opening 6 seconds',
    challenge:
      'Raw studio B-roll clips often start slow with flat pacing, causing viewers to swipe before the main product benefit ever appears.',
    approach:
      'Selected the sharpest 8 seconds of motion from longer takes, opened with a bold readable caption hook, synced simple punch-in zooms to percussion hits, and kept transitions clean and understated.',
    outcome:
      'Produces a clear, brand-consistent vertical Reel ready for organic Instagram feed, Reels discovery, and Stories reposts with safe-zone captions.',
    deliverables: [
      '9:16 Master Cut (1080×1920)',
      'Burned-in Dynamic Captions',
      'SFX & Music Mix',
      'Clean Cover Frame',
    ],
    stack: ['Premiere Pro', 'Beat Sync', 'Safe-Zone Captions', 'Subtle SFX'],
    totalSeconds: 24,
    beats: [
      {
        id: 'b1',
        startSec: 0,
        endSec: 3,
        caption: 'Stop scrolling — watch this setup transform.',
        shotLabel: 'Tight motion reveal + instant punch-in',
        sfx: 'Soft riser + crisp whoosh',
        transition: 'Hard cut on beat 1',
        track: 'Hook',
      },
      {
        id: 'b2',
        startSec: 3,
        endSec: 10,
        caption: 'One clean frame. Zero visual clutter.',
        shotLabel: 'Hero angle pan synced to bass pulse',
        sfx: 'Low bass hit',
        transition: 'Match-cut slide',
        track: 'Value',
      },
      {
        id: 'b3',
        startSec: 10,
        endSec: 18,
        caption: 'Tight pacing keeps eyes locked to the finish.',
        shotLabel: 'Detail close-ups cut every 1.8s',
        sfx: 'Micro camera clicks',
        transition: 'Jump cut + 108% zoom',
        track: 'Proof',
      },
      {
        id: 'b4',
        startSec: 18,
        endSec: 24,
        caption: 'Follow for more clean build breakdowns.',
        shotLabel: 'Hold clean hero shot + subtle CTA line',
        sfx: 'Smooth music tail fade',
        transition: 'Cross-dissolve (6 frames)',
        track: 'CTA',
      },
    ],
  },
  {
    id: 'workflow-explainer-reel',
    index: '02',
    title: 'Fast-Paced Process Explainer',
    subtitle: 'Step-by-step TikTok rhythm edit with crisp visual cues and punchy word-by-word captions',
    category: 'TikTok',
    year: '2026',
    duration: '0:32',
    platform: 'TikTok',
    aspectRatio: '9:16',
    tools: 'CapCut',
    hookWindow: '0:00 – 0:02.5',
    image: '/src/assets/images/project_relay_flow_1798426501122.jpg',
    imageAlt: 'Overhead modular grid composition representing structured step-by-step editing sequence',
    visualType: 'photo',
    featured: true,
    summary:
      'Turns multi-step educational talking points into a crisp, high-retention 32-second sequence with structured numbering, clear sound cues, and zero fluff.',
    outcomeMetric: 'Readable mute-friendly captions end to end',
    challenge:
      'Educational clips lose retention quickly when the speaker rambles or when walls of captions cover the screen.',
    approach:
      'Cut filler words and breath gaps down to conversational tempo, added 2–4 word highlighted captions inside TikTok safe zones, and paired every new step with a soft tactile SFX cue.',
    outcome:
      'Delivers an energetic, easy-to-follow explainer built for silent scrolling and repeat saves without over-editing or distracting stickers.',
    deliverables: [
      'TikTok 9:16 Export',
      'Word-Level Highlight Captions',
      'Music Ducking (-18 dB VO)',
      'Revision-Ready CapCut Project',
    ],
    stack: ['CapCut', 'Jump-Cut Tightening', 'Caption Hierarchy', 'Audio Ducking'],
    totalSeconds: 32,
    beats: [
      {
        id: 't1',
        startSec: 0,
        endSec: 4,
        caption: '3 quick cuts that fix boring videos.',
        shotLabel: 'Direct-to-camera bold opener',
        sfx: 'Pop transient',
        transition: 'Quick whip-zoom',
        track: 'Hook',
      },
      {
        id: 't2',
        startSec: 4,
        endSec: 14,
        caption: '01 · Trim the first half-second of silence.',
        shotLabel: 'Split screen: raw pause vs tight trim',
        sfx: 'Snip click',
        transition: 'Clean vertical cut',
        track: 'Value',
      },
      {
        id: 't3',
        startSec: 14,
        endSec: 25,
        caption: '02 · Keep captions short — 3 words max.',
        shotLabel: 'On-screen safe zone preview highlight',
        sfx: 'Subtle swoosh',
        transition: 'Hard cut on phrase',
        track: 'Proof',
      },
      {
        id: 't4',
        startSec: 25,
        endSec: 32,
        caption: '03 · End cleanly so viewers replay.',
        shotLabel: 'Seamless loop transition cue',
        sfx: 'Light chime hit',
        transition: 'Loop match cut',
        track: 'CTA',
      },
    ],
  },
  {
    id: 'brand-direction-cut',
    index: '03',
    title: 'Brand Style & Typography Reel',
    subtitle: 'Editorial minimal motion treatment adhering strictly to brand grids, color, and tone',
    category: 'Instagram Reels',
    year: '2026',
    duration: '0:20',
    platform: 'Instagram Reels',
    aspectRatio: '9:16',
    tools: 'Adobe Premiere Pro',
    hookWindow: '0:00 – 0:03',
    image: '/src/assets/images/project_monolith_ui_1798426500399.jpg',
    imageAlt: 'Minimalist graphite grid cards and red marker representing strict brand style direction',
    visualType: 'photo',
    featured: true,
    summary:
      'Demonstrates restraint and brand discipline — matching exact client fonts, margins, color tokens, and subtle transitions instead of loud generic templates.',
    outcomeMetric: 'Strict brand guideline & safe-zone fidelity',
    challenge:
      'Many short-form edits rely on noisy viral presets that clash with professional technology or B2B brand identities.',
    approach:
      'Applied clean lower-thirds, measured pacing aligned to an instrumental track, consistent subtle color balance, and smooth linear eases that reflect a modern tech brand.',
    outcome:
      'A polished social cut that feels native to Reels while keeping every visual detail unmistakably on-brand for companies like Radenta Technologies.',
    deliverables: [
      'Brand-Matched 9:16 Reel',
      'Reusable Caption Preset',
      'Color-Balanced Clips',
      'Clean Thumbnail Export',
    ],
    stack: ['Premiere Pro', 'Brand Typography', 'Color Matching', 'Minimal Transitions'],
    totalSeconds: 20,
    beats: [
      {
        id: 'm1',
        startSec: 0,
        endSec: 4,
        caption: 'Good design feels calm on fast feeds.',
        shotLabel: 'Slow macro glide over grid sheet',
        sfx: 'Deep warm swell',
        transition: 'Clean fade-up',
        track: 'Hook',
      },
      {
        id: 'm2',
        startSec: 4,
        endSec: 11,
        caption: 'Consistent fonts. Zero chaotic presets.',
        shotLabel: 'Typography card lockup + rule line',
        sfx: 'Gentle paper slide',
        transition: 'Precision hard cut',
        track: 'Value',
      },
      {
        id: 'm3',
        startSec: 11,
        endSec: 16,
        caption: 'Every transition serves the story.',
        shotLabel: 'Color-matched detail cut sequence',
        sfx: 'Soft percussive tap',
        transition: 'Subtle cross-cut',
        track: 'Proof',
      },
      {
        id: 'm4',
        startSec: 16,
        endSec: 20,
        caption: 'Save this look for your next drop.',
        shotLabel: 'Minimal end card + brand mark',
        sfx: 'Clean ambient stop',
        transition: 'Hold to black',
        track: 'CTA',
      },
    ],
  },
  {
    id: 'talking-head-shorts',
    index: '04',
    title: 'Talking-Head Authority Short',
    subtitle: 'Executive & creator clip edit with micro-zooms, noise cleanup, and clean captions',
    category: 'Talking Head',
    year: '2026',
    duration: '0:42',
    platform: 'YouTube Shorts',
    aspectRatio: '9:16',
    tools: 'CapCut · Premiere Pro',
    hookWindow: '0:00 – 0:03',
    image: '/src/assets/images/project_fieldkit_app_1798426501867.jpg',
    imageAlt: 'Matte black tablet showing clean minimal interface framing for talking head overlays',
    visualType: 'photo',
    summary:
      'Elevates raw phone or webcam commentary into crisp, trustworthy vertical Shorts using clean vocal EQ, deliberate J-cuts, and subtle framing variation.',
    outcomeMetric: 'Crisp -14 LUFS loudness & zero dead air',
    challenge:
      'Unedited talking-head clips often have room echo, uneven volume, long pauses, and monotonous static framing.',
    approach:
      'Cleaned dialogue noise, balanced voice levels over subtle background music, introduced subtle 100% → 112% framing punches on key takeaways, and inserted relevant B-roll cards every 5–7 seconds.',
    outcome:
      'Turns long-form interviews or quick phone notes into sharp, authoritative Shorts that build trust immediately.',
    deliverables: [
      'YouTube Shorts 9:16 Cut',
      'Cleaned Voice Track',
      'Subtle Dynamic Subtitles',
      'Platform-Safe Framing',
    ],
    stack: ['Audio Cleanup', 'J-Cut / L-Cut', 'Punch-In Pacing', 'CapCut Subtitles'],
    totalSeconds: 42,
    beats: [
      {
        id: 'th1',
        startSec: 0,
        endSec: 5,
        caption: 'Most teams lose viewers in 3 seconds.',
        shotLabel: 'Close framing + immediate eye-line',
        sfx: 'Subtle sub-hit',
        transition: 'Open cold on speech',
        track: 'Hook',
      },
      {
        id: 'th2',
        startSec: 5,
        endSec: 18,
        caption: 'Lead with the takeaway, not the intro.',
        shotLabel: 'Cut away to clean visual cue card',
        sfx: 'Quiet UI click',
        transition: 'J-cut audio lead',
        track: 'Value',
      },
      {
        id: 'th3',
        startSec: 18,
        endSec: 32,
        caption: 'Keep audio crisp and music understated.',
        shotLabel: '110% framing shift for emphasis',
        sfx: 'Warm pad underneath',
        transition: 'Seamless jump cut',
        track: 'Proof',
      },
      {
        id: 'th4',
        startSec: 32,
        endSec: 42,
        caption: 'Subscribe for weekly workflow tips.',
        shotLabel: 'Return to natural framing + clean tag',
        sfx: 'Soft resolve chord',
        transition: 'Hold 12 frames',
        track: 'CTA',
      },
    ],
  },
  {
    id: 'product-unboxing-short',
    index: '05',
    title: 'Hardware Unboxing & B-Roll Cut',
    subtitle: 'Sensory ASMR-style SFX layering paired with clean overhead product pacing',
    category: 'YouTube Shorts',
    year: '2025',
    duration: '0:28',
    platform: 'YouTube Shorts',
    aspectRatio: '9:16',
    tools: 'Adobe Premiere Pro',
    hookWindow: '0:00 – 0:02.5',
    image: '/src/assets/images/project_foundry_brand_1798426501055.jpg',
    imageAlt: 'Minimal matte black packaging boxes and metallic case arranged for overhead product shots',
    visualType: 'photo',
    summary:
      'Lets natural sound textures and sharp framing carry the story — mixing clean foley clicks, crisp cut timing, and restrained captions.',
    outcomeMetric: 'Tactile SFX-first rhythm cut',
    challenge:
      'Unboxing clips feel forgettable when editors dump loud stock music over authentic physical texture and product detail.',
    approach:
      'Enhanced original box-lift and surface foley, dropped music out briefly for peak reveal beats, and paced every shot change to highlight build quality.',
    outcome:
      'An elevated, tactile Short built to drive curiosity, comments, and saves on YouTube Shorts and Instagram Reels alike.',
    deliverables: [
      '28s Vertical Master',
      'Foley & SFX Layering',
      'Minimal Spec Captions',
      'Export for Reels + Shorts',
    ],
    stack: ['Premiere Pro', 'Foley Audio', 'Speed Ramping', 'Color Contrast'],
    totalSeconds: 28,
    beats: [
      {
        id: 'u1',
        startSec: 0,
        endSec: 4,
        caption: 'Listen to that matte finish.',
        shotLabel: 'Overhead snap open on frame 1',
        sfx: 'Enhanced box-lift foley',
        transition: 'Hard cut on snap',
        track: 'Hook',
      },
      {
        id: 'u2',
        startSec: 4,
        endSec: 12,
        caption: 'Minimal packaging. Zero filler.',
        shotLabel: '3 rapid detail angles (1.5s each)',
        sfx: 'Crisp surface taps',
        transition: 'Rhythm hard cuts',
        track: 'Value',
      },
      {
        id: 'u3',
        startSec: 12,
        endSec: 21,
        caption: 'Built for everyday clean carry.',
        shotLabel: 'Slow reveal glide across basalt stone',
        sfx: 'Low ambient swell',
        transition: 'Smooth speed ramp',
        track: 'Proof',
      },
      {
        id: 'u4',
        startSec: 21,
        endSec: 28,
        caption: 'Would you run this on your desk?',
        shotLabel: 'Balanced flatlay hold',
        sfx: 'Clean audio tail',
        transition: 'Fade out cleanly',
        track: 'CTA',
      },
    ],
  },
  {
    id: 'story-structure-framework',
    index: '06',
    title: 'Raw Footage to Final Cut Blueprint',
    subtitle: 'Repeatable 4-stage editing template for daily Reels, TikTok, and Shorts consistency',
    category: 'TikTok',
    year: '2026',
    duration: '0:30',
    platform: 'TikTok',
    aspectRatio: '9:16',
    tools: 'CapCut · Premiere Pro',
    hookWindow: '0:00 – 0:03',
    imageAlt: 'Isometric layered blueprint diagram illustrating video editing tracks and timeline assembly',
    visualType: 'blueprint',
    summary:
      'Visual map of how every raw clip folder gets triaged, cut, captioned, mixed, and QA-checked so revisions stay minimal and deadlines never slip.',
    outcomeMetric: 'Consistent 4-track timeline discipline',
    challenge:
      'High-volume social calendars break down when every edit starts from scratch with disorganized project files and vague revision cycles.',
    approach:
      'Standardized a clear four-track sequence (A-roll selection, dynamic captions, music & SFX cues, safe-zone overlay check) for fast handoffs and effortless feedback rounds.',
    outcome:
      'Allows rapid batch delivery of 3–5 polished short-form videos per week with predictable quality and clean project backups.',
    deliverables: [
      'Organized Folder Structure',
      'Hook-First Rough Cut',
      'Safe-Zone Caption QA',
      'Feedback Revision Pass',
    ],
    stack: ['4-Track Timeline', 'Naming Standards', 'Revision Workflow', 'Batch Exports'],
    totalSeconds: 30,
    beats: [
      {
        id: 'f1',
        startSec: 0,
        endSec: 6,
        caption: 'Layer 1 — Select only the sharpest clips.',
        shotLabel: 'Cull raw footage down to best takes',
        sfx: 'Clean select blip',
        transition: 'Linear wipe',
        track: 'Hook',
      },
      {
        id: 'f2',
        startSec: 6,
        endSec: 15,
        caption: 'Layer 2 — Shape timing & music pulse.',
        shotLabel: 'Lock pacing curve to beat markers',
        sfx: 'Metronome accent',
        transition: 'Hard beat cut',
        track: 'Value',
      },
      {
        id: 'f3',
        startSec: 15,
        endSec: 23,
        caption: 'Layer 3 — Add captions, SFX & simple cuts.',
        shotLabel: 'Safe-zone overlay verification',
        sfx: 'Soft confirm click',
        transition: 'Match frame',
        track: 'Proof',
      },
      {
        id: 'f4',
        startSec: 23,
        endSec: 30,
        caption: 'Layer 4 — Review feedback & ship on time.',
        shotLabel: 'Final H.264 1080×1920 60fps export',
        sfx: 'Subtle finish tone',
        transition: 'Clean cut to end',
        track: 'CTA',
      },
    ],
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    number: '01',
    title: 'Short-Form Cuts (Reels, TikTok & Shorts)',
    description:
      'Vertical 9:16 edits crafted to hook viewers inside the first three seconds, select only the strongest clips, and hold attention naturally through the final frame.',
    deliverables: '1080×1920 H.264 masters · Cover frames · Clean loop endings',
    typicalWindow: '24–48 hrs',
  },
  {
    number: '02',
    title: 'Captions, Music & Sound Design',
    description:
      'Readable, mute-friendly dynamic subtitles positioned inside platform safe zones, balanced with music ducking, tasteful whooshes, pops, and tactile SFX.',
    deliverables: 'Word-synced captions · Balanced audio (-14 LUFS) · Beat-matched pacing',
    typicalWindow: 'Included per cut',
  },
  {
    number: '03',
    title: 'Clean Transitions & Brand Direction',
    description:
      'Simple, deliberate transitions and typography locked to your brand fonts, colors, and tone — zero cluttered templates or off-brand presets.',
    deliverables: 'Reusable caption styles · Color balance · Platform trend adaptation',
    typicalWindow: 'First-week setup',
  },
  {
    number: '04',
    title: 'Fast Revisions & Reliable Delivery',
    description:
      'Organized CapCut and Premiere Pro timelines so timestamped feedback turns around quickly, cleanly, and always on schedule in a remote setup.',
    deliverables: 'Timestamped revision passes · Clear file naming · Source backups',
    typicalWindow: 'Same / next day',
  },
];

export const ROLE_FIT_CHECKLIST: RoleFitItem[] = [
  {
    requirement: 'Instagram Reels, TikTok & YouTube Shorts',
    evidence:
      'Built vertical-first with strict platform safe-zone awareness so captions and hooks never collide with UI icons.',
    toolOrPractice: '9:16 Vertical Framing',
  },
  {
    requirement: 'Captions, music, SFX & simple transitions',
    evidence:
      'Every cut pairs crisp readable typography with audio-first rhythm, ducked music, and understated transitions.',
    toolOrPractice: 'Audio & Subtitle Sync',
  },
  {
    requirement: 'CapCut & Adobe Premiere Pro workflow',
    evidence:
      'Comfortable jumping between fast-turnaround CapCut edits and deeper multi-track Premiere Pro timelines.',
    toolOrPractice: 'CapCut · Premiere Pro',
  },
  {
    requirement: 'Feedback responsiveness & reliability',
    evidence:
      'Structured communication, organized revision rounds, and flexible remote schedule ready for Radenta Technologies.',
    toolOrPractice: '24–48 hr Turnaround',
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Instagram Reels',
  'TikTok',
  'YouTube Shorts',
  'Talking Head',
];
