import {
  CharacterProfile,
  PlanTier,
  ProjectItem,
  StudioScene,
  VoiceProfile,
} from '../types/studio';

export const DESIGN_IMAGES = {
  monsoonMyth:
    'https://lh3.googleusercontent.com/aida/ALJJyrBE-NPmeDlbn5-ZfkRTCbyxkvPoOZACxaxkZ5O5A3XInbfaUMkuCTFHwQ1AoZ4TcD0p2brbDVenYBwM4KA9qANSS1RXeBfvPt7oj0Srz4_3GMqv90VJGREy754IBin-vxHDVX4l9GbYnuAN6MfyzItueaGoSJFD8o_MwWSLvmJtARzOBzRj6iSGphi6zZVM4HzgHUJ4J2YipDbuzDmwNNAeZq3-GgJuPoAUVASE7Jttxsz4JcrbIlEc3KhMNqE',
  quantumKids:
    'https://lh3.googleusercontent.com/aida/ALJJyrAYDnmbZUXXvGvgsVftrgnXdX7HvX_am21hvjzjFEaxSXJ4rjSf0Oii86fc0LMEYBYuRnQLgXS3hP0YFz08WoYPMy4NlMFIoA0-Wf5zLgEm1w0fq_OPedhu-ad5qeGm-LQ4M8LN_Gt9stjWKrXhkxbek6WgrHvmH8xyAy6Yv9JSHBaYikO7L7RMkXva2fiJILGEJ2KphEY4VSvgIThL9-5CF096f2tMzn25Ka5WRkqv6m1P2I_qKz8RuvPY-Zfu',
  brandReel:
    'https://lh3.googleusercontent.com/aida/ALJJyrAukD8eLMWoidIKtcHFGS1jXnWzA2PWPtemg6BxwXvLE2OMCKAjEnUekVCaIA-LDPf4lY6YeMqsxEC2xa0ILyD6X-CK_LEfbR69faC_-tbbHTjdwVEOVAZ-Wn2PLCPyueMWIlrBcmj2btMtFdmcjam_VsZHlUv_v5QWvdeS5KyyGc_NW9OkcfrkHLMovzU86rM2_hD76jToOrzsN-oO8d34r_BFstsgyPNq9IiCD7VltE91l9zA8Ubsh_M4aw',
  charArjun:
    'https://lh3.googleusercontent.com/aida/ALJJyrCey_D-34iKxaQXmHQWj4CtIDlZTV1Z0dGyigJnvhY4fdtxPpxPqCH-nvELk_Dz65lU7UV-5IyBYWuokP2CJ_BoJrzbnEE49bLt8zM9lXCMUUwZrVWhPm5q8Ia5mabGmPqwBpL6QArOS3UZu8rfxUpgP06ejCaQ2PmQN6jakfaUhhDjcEQPn3p6EJZt3oeZAWClRcZydF9gv8rQGeXk-OXlpP_V0U8iLGxSe9DBNWuRBIQrIg',
  charMeera:
    'https://lh3.googleusercontent.com/aida/ALJJyrCiuOdPU0SlQdvxK09285X02ur6ZyRt_rM2ZcsKPYEHjinWR34x4oC0srXM4TJ7RiUbmTTzWPBhahntW1R4IDEsuGA_ErLQjnMHnudSNlymTW2L8FKpgVYQytx6bq9sUSeGeAoq7xj2mVfLkqXRJaiyfuZlNmxZ_3BnrnPWL-k6yVrqLI6S-qdjjz9BzcSZxp5TFgrgvBH3tXfEOXzvboRyKBq5StkeKLkL4L4hWbkxxVOv6Q',
  charKabir:
    'https://lh3.googleusercontent.com/aida/ALJJyrCS9uMmt2Rj87hLzCQD7nMn8Aji96_Cw96UcyLGLLZyreGWiK8jlm045t3jS8720MqAmPqqh0ZcyubIbQu_s1-6uk2UkxpRgZqBHTZ216cayC70OWG6_eSy-BD-qcKFKd41indGGH0C3AkHho0XHqqMkbUJKGdEw8WBeeJVWTcFFkQycZbHqcUGNn-3RcgITH_KGC0GYs9UggCGVicp4D9Q0VsNsgmNG9PUq4g8GhD0siPF2w',
  yogaMountain:
    'https://lh3.googleusercontent.com/aida/ALJJyrD_5_Lmx9KB31ARV_onbXZKXhtKRgGREQz7iUtipzM1yk8AR0ENNAnH5vC_UahuKpozQmEh1MtPLJUDsJ2zzsYV03VjnzMNKKVVrZMMe14Ki0jADbYJ3f79Rk5N8HlT0_qndAly4AvGBLcCXHs3gcvJKUP7oDXTsmzr8oguCRDZbnwM8d1iJYeO58ybpssp7xGCvpyJzvUgVbfWwlgnFzDHjMqfUreyy9Cbg83oUS7tyTQxuaH86-uV-926k9s',
  yogaDownDog:
    'https://lh3.googleusercontent.com/aida/ALJJyrD6j_WABkwMKiD0iCbICFRHBvL5uBucwjySLDXeV95slgFlFRr3Sie6pzVYwRAdI7Fdwodv7VW4FU6lt9wfnB5obNBi0-p6QGbiYYqGiO7DVEpgYxuqaLZ3W1ii4fpOBdsWawL_4uIhBSVCUaK9Zyk5UQslv5zyCP183-7HiNflqgH0teL6nb98NOX78Nlr4UCe5FBDmWDHgM1YM6N5_vdyd5-qt45-EoGSd2uwetYC7QykiFlXOgzuaKdss6E',
  yogaWarrior2:
    'https://lh3.googleusercontent.com/aida/ALJJyrAA6NSBD7UNIzm18K0zbvZ7cRUgpuVZ-8vFrxw27eG6FzLl4YXDbSpIJPpHy-jRMeIP5tEQ2IcoWGWieA5wA6oWEx3ouCGL3u4kPriKq-IYUMX7FCbuRAqh36NOoafRFDFraj1_9xga-y1j4gwH6oyOzvbFY8DClOg0mqL3g7U5xZCQl_IQ9SIE9GarNkB6ohM8Yjlci2QZt0w-u52VxZkWNe5RbQ5-28ZnBvBHuDgsWqeL-y057FeXHYJpHy65',
  yogaTree:
    'https://lh3.googleusercontent.com/aida/ALJJyrA6GwiJC0d4pXL2zMl2m3HWuUKq0_Xdl7gH9BP2Ud2YrnQsCeqBOFniDRfquapleykBb2c-brFgSgS8oTiYduhEqeX6hme8dCWeTxFKeMiR8m13dFGdJyGY1x8zH0qDU0SLHa18Jk99VF8YeuC1fyHmI5yxADwz7AmE6mj_Gl4uJZaBwtWpF53OgzTIwHO-cBjgvRoozPdCGxfrM2CY6UWM0WYEDRlXMJJg33fDQEECX3A9mP2o3M40lxc',
  yogaChild:
    'https://lh3.googleusercontent.com/aida/ALJJyrA7Qb4vvI7Kuo5cwI0VSbgDiiIq2c0GqVpT_LvyBThzd0oU9jjWEfw6qPc2kfSkco0xtFdw9WIqBXyg35qbFYIgkpEcLBuYdXyNsEJfnIUHBNGwZc5rd7mHRFXzfVnOmp7XNMs2RBPRHfujttDQp0w4gBRfor3Scf2EuPu90tXTlIkIbrWQB3l12Hjme76-8yOb3wmo3Nsx-60L67NeHHRqOphlo42x0CQUpFk40ingdz8dL5MyDALT7MhO',
};

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'monsoon-ep4',
    title: 'Monsoon Mythology Ep. 4',
    duration: '04:12',
    aspectRatio: '16:9',
    language: 'Hindi',
    genre: '3D Animation',
    scenesCount: 8,
    statusLabel: 'Rendering 74%',
    statusVariant: 'status',
    actionLabel: 'Open Editor',
    targetRoute: 'video-editor',
    thumbnail: DESIGN_IMAGES.monsoonMyth,
    progress: 74,
  },
  {
    id: 'quantum-kids',
    title: 'Quantum Physics for Kids',
    duration: '06:30',
    aspectRatio: '16:9',
    language: 'English',
    genre: 'Educational',
    scenesCount: 12,
    statusLabel: 'Ready 1080p',
    statusVariant: 'success',
    actionLabel: 'Export MP4',
    targetRoute: 'projects',
    thumbnail: DESIGN_IMAGES.quantumKids,
    progress: 100,
  },
  {
    id: 'ayurvedic-reel',
    title: 'Ayurvedic Launch Reel',
    duration: '00:45',
    aspectRatio: '9:16',
    language: 'Marathi',
    genre: 'Commercial',
    scenesCount: 5,
    statusLabel: 'Storyboard Draft',
    statusVariant: 'warning',
    actionLabel: 'Approve Scenes',
    targetRoute: 'storyboard',
    thumbnail: DESIGN_IMAGES.brandReel,
    progress: 40,
  },
];

export const INITIAL_YOGA_SCENES: StudioScene[] = [
  {
    id: 'yoga-1',
    sceneNumber: 1,
    title: '1. Mountain Pose',
    subtitle: 'Tadasana · Grounding',
    badge: 'Scene 1 · Mountain Pose (Tadasana)',
    caption:
      'Stand tall with feet grounded, lengthen your spine, and take three slow morning breaths.',
    cameraCue: 'Slow Dolly In',
    timeRange: '00:00–00:10',
    durationSec: 10,
    img: DESIGN_IMAGES.yogaMountain,
  },
  {
    id: 'yoga-2',
    sceneNumber: 2,
    title: '2. Downward Dog',
    subtitle: 'Adho Mukha · Stretch',
    badge: 'Scene 2 · Downward Dog (Adho Mukha Svanasana)',
    caption:
      'Lift your hips high, press palms into the mat, and gently lengthen the back of your legs.',
    cameraCue: 'Smooth Pan',
    timeRange: '00:10–00:20',
    durationSec: 10,
    img: DESIGN_IMAGES.yogaDownDog,
  },
  {
    id: 'yoga-3',
    sceneNumber: 3,
    title: '3. Warrior II',
    subtitle: 'Virabhadrasana · Strength',
    badge: 'Scene 3 · Warrior II (Virabhadrasana II)',
    caption:
      'Open your hips wide, extend both arms strong, and soften your gaze over your front hand.',
    cameraCue: '360° Orbit',
    timeRange: '00:20–00:30',
    durationSec: 10,
    img: DESIGN_IMAGES.yogaWarrior2,
  },
  {
    id: 'yoga-4',
    sceneNumber: 4,
    title: '4. Tree Pose',
    subtitle: 'Vrksasana · Balance',
    badge: 'Scene 4 · Tree Pose (Vrksasana)',
    caption:
      'Root down through your standing foot, bring palms to heart center, and find steady balance.',
    cameraCue: 'Motion Brush',
    timeRange: '00:30–00:40',
    durationSec: 10,
    img: DESIGN_IMAGES.yogaTree,
  },
  {
    id: 'yoga-5',
    sceneNumber: 5,
    title: "5. Child's Pose",
    subtitle: 'Balasana · Rest & Exhale',
    badge: "Scene 5 · Child's Pose (Balasana)",
    caption:
      'Lower gently to the mat, rest your forehead down, and close with a calm, full exhale.',
    cameraCue: 'Gentle Fade',
    timeRange: '00:40–00:50',
    durationSec: 10,
    img: DESIGN_IMAGES.yogaChild,
  },
];

export const INITIAL_CHARACTERS: CharacterProfile[] = [
  {
    id: 'arjun',
    name: 'Arjun — Mythic Narrator',
    role: 'Mythic Narrator',
    details: 'Photorealistic · 3-angle sheet · Aarav voice',
    language: 'Hindi',
    avatar: DESIGN_IMAGES.charArjun,
    locked: true,
  },
  {
    id: 'meera',
    name: 'Meera — Science Guide',
    role: 'Science Guide',
    details: '3D Animated · 6 expressions · Kavya voice',
    language: 'Marathi',
    avatar: DESIGN_IMAGES.charMeera,
    locked: true,
  },
  {
    id: 'kabir',
    name: 'Kabir — Tech Presenter',
    role: 'Tech Presenter',
    details: 'Lip-Sync Ready · Studio · Rohan voice',
    language: 'English',
    avatar: DESIGN_IMAGES.charKabir,
    locked: true,
  },
];

export const INITIAL_VOICES: VoiceProfile[] = [
  {
    id: 'aarav',
    name: 'Aarav · Warm Storyteller',
    tagline: 'Warm Storyteller',
    details: 'Hindi & English · Dramatic · 1.0x speed',
    sampleLine:
      'When the monsoon clouds gather over the western valley, an ancient story awakens.',
    langCode: 'en-IN',
    accentTone: 'primary',
  },
  {
    id: 'kavya',
    name: 'Kavya · Crisp Educator',
    tagline: 'Crisp Educator',
    details: 'Marathi & English · Calm · -14 LUFS',
    sampleLine:
      'Stand tall with feet grounded, lengthen your spine, and take three slow morning breaths.',
    langCode: 'en-IN',
    accentTone: 'secondary',
  },
  {
    id: 'rohan',
    name: 'Rohan · Documentary Deep',
    tagline: 'Documentary Deep',
    details: 'English · Suspenseful · De-essed',
    sampleLine:
      'At the quantum scale, every particle holds a quiet rhythm waiting to be observed.',
    langCode: 'en-US',
    accentTone: 'primary',
  },
];

export const PLAN_TIERS: PlanTier[] = [
  {
    id: 'basic',
    name: 'Basic',
    audience: 'Beginners & students',
    badge: 'STARTER',
    priceInr: 199,
    credits: 300,
    features: [
      'Idea-to-script & basic editor',
      'Standard AI voices & auto-subtitles',
      '720p export · up to 10-min timeline',
      '300 monthly studio credits',
    ],
    accent: 'neutral',
  },
  {
    id: 'advance',
    name: 'Advance',
    audience: 'YouTube & Instagram creators',
    badge: 'Popular',
    priceInr: 399,
    credits: 900,
    features: [
      'Everything in Basic + 900 credits',
      'Character profiles & better voices',
      '1080p export & faster render queue',
      'Kling Image-to-Video & animated captions',
    ],
    accent: 'secondary',
  },
  {
    id: 'pro',
    name: 'Pro',
    audience: 'Agencies & serious creators',
    badge: 'FULL STUDIO',
    priceInr: 499,
    credits: 2000,
    features: [
      '2,000 monthly credits + priority queue',
      'Premium voices & advanced audio mix',
      'Character lock + Brand Kit + 1080p',
      'Commercial-use rights & extended storage',
    ],
    accent: 'primary',
  },
];
