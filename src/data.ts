import { Project } from './types';
import img05 from './assets/images/sculpture_chrome_1779959480339.png';
import img06 from './assets/images/mechanism_metallic_1779959540071.png';
import img07 from './assets/images/architecture_concrete_1779959501300.png';
import img08 from './assets/images/crystal_iridescent_1779959519367.png';

// ============================================================================
// HIKUMOTION - CURATED PORTFOLIO DATABASE ACTIVE RETRIEVAL
// ============================================================================

export const PROJECTS: Project[] = [
  {
    id: 'aura-skincare-system',
    title: 'AURA SKINCARE SYSTEM',
    category: 'cgi',
    year: '2026',
    client: 'AURA France',
    role: 'Lead CGI Look-Dev Artist',
    software: ['Blender', 'Cycles', 'After Effects'],
    
    genericThumbnail: '05',
    genericStills: ['01', '02', '03', '04', '05', '06'],

    // Local beautiful high-fidelity asset from previously compiled folder
    thumbnail: img05,
    highRes: img05,
    // Complementary Unsplash premium macro architectural & luxury product still grid
    stills: [
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1615397349754-cfa2066a298e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1594125356957-4529a764d9a4?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'
    ],
    
    videoUrl: 'https://player.vimeo.com/video/1126771717',
    videoLoopUrl: 'https://player.vimeo.com/external/459389137.sd.mp4?s=91ae2fdf10cd3accccd5be8eeff863e46ef09a91&profile_id=139',
    description: 'A structural design studying liquid-filled glass shells and micro light reflections. Synthesizing organic curvatures with clinical studio light configurations to achieve a pure virtual sculpture.',
    details: [
      'Advanced absorption and scattering shaders for liquid density.',
      'Refraction depth indexing mapping fine metallic light dispersion.',
      'Symmetric shell sculpting with clean subsurf mesh topology.',
      'Calm camera panning paths focusing on optical refractions.'
    ]
  },
  {
    id: 'apex-h-1-sound',
    title: 'APEX H-1 SOUND',
    category: 'motion',
    year: '2026',
    client: 'Apex Acoustics Geneva',
    role: 'Principal 3D Artist & Lead Motion Designer',
    software: ['Blender', 'Octane', 'After Effects'],

    genericThumbnail: '06',
    genericStills: ['01', '02', '03', '04', '05', '06'],

    // Highlighted macro gear mechanism
    thumbnail: img06,
    highRes: img06,
    stills: [
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&q=80&w=800'
    ],

    videoUrl: 'https://player.vimeo.com/video/1126771717',
    videoLoopUrl: 'https://player.vimeo.com/external/403423714.sd.mp4?s=694d50e82c5ba2b1aa5444e21a8cd3dfa8eff85c&profile_id=139',
    description: 'A mechanical study of industrial rotation structures, sandblasted copper textures, and macro-gear configurations. Synthesizing complex synchronized kinetic systems with physical light physics.',
    details: [
      'Functional mechanical gear chains driven by exact mathematical rotations.',
      'Anisotropic metal brushing shaders simulating real luxury watch design.',
      'Double-coated anti-reflective sapphire glass material profiling.',
      'Macro lens camera keyframes with extreme shallow depth-of-field changes.'
    ]
  },
  {
    id: 'monolith-tour',
    title: 'MONOLITH TOUR',
    category: 'spatial',
    year: '2026',
    client: 'Monolith Collective',
    role: 'Virtual Spatial Director',
    software: ['Blender', 'Unreal Engine 5', 'After Effects'],

    genericThumbnail: '07',
    genericStills: ['01', '02', '03', '04', '05', '06'],

    // Brutalist arch scale structure
    thumbnail: img07,
    highRes: img07,
    stills: [
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1617396900799-f4ec2b43c7ae?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&q=80&w=800'
    ],

    videoUrl: 'https://player.vimeo.com/video/1126771717',
    videoLoopUrl: 'https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c054273b167c36f026b96e7ef1511a28&profile_id=139',
    description: 'An architectural study detailing giant raw aggregate aggregate arches with floating glass elements. Sweeping beams of volumetric light collide against silent brutalist corridors.',
    details: [
      'Multi-layered height-displaced aggregate concrete surface shaders.',
      'Thin-film interference refraction models on glass quartz structures.',
      'Dust-mote atmosphere dynamics illuminated under heavy volume light beams.',
      'Calm anamorphic camera orbits accentuating spatial scale.'
    ]
  },
  {
    id: 'velours-nomade',
    title: 'VELOURS NOMADE',
    category: 'motion',
    year: '2025',
    client: 'Velours Studio Paris',
    role: 'Principal 3D Material Specialist',
    software: ['Marvelous Designer', 'Blender', 'Octane'],

    genericThumbnail: '08',
    genericStills: ['01', '02', '03', '04', '05', '06'],

    // Iridescent crystals
    thumbnail: img08,
    highRes: img08,
    stills: [
      'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1542156822-6924d1a71aba?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=800'
    ],

    videoUrl: 'https://player.vimeo.com/video/1126771717',
    videoLoopUrl: 'https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c054273b167c36f026b96e7ef1511a28&profile_id=139',
    description: 'An exploration mapping tactile textiles and velvet fabrics over micro-crystalline structures. Studying light dispersion coefficients and custom procedural woven material shaders.',
    details: [
      'Procedural velvet fuzz and stitch generation maps.',
      'Thin film refraction of crystal core grids with extreme gloss value changes.',
      'Subsurface light bounce within velvet cloth loops.',
      'Macro sweeping orbit paths.'
    ]
  }
];
