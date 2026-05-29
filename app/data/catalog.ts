import type {
  AlternativePage,
  Category,
  Collection,
  Comparison,
  Tool
} from "../types/catalog";

export const categories: Category[] = [
  {
    name: "AI Video Generators",
    slug: "ai-video-generators",
    summary: "Text-to-video, image-to-video and prompt-based video generation tools for creators, marketers and teams.",
    tags: ["Text to video", "Image to video", "Prompt video"],
    relatedCollections: ["free-ai-video-generators", "ai-video-tools-for-youtube"],
    seoTitle: "Best AI Video Generators to Compare",
    seoDescription: "Compare AI video generators by free plan, watermark, input type, output quality and best use case."
  },
  {
    name: "AI Video Editors",
    slug: "ai-video-editors",
    summary: "AI-assisted editing, cleanup, repurposing and post-production tools for video workflows.",
    tags: ["Editing", "Repurpose", "Post production"],
    relatedCollections: ["ai-video-tools-for-youtube", "ai-video-tools-for-product-demo"],
    seoTitle: "Best AI Video Editing Tools",
    seoDescription: "Find AI video editing tools for cleanup, repurposing, subtitles, social clips and production workflows."
  },
  {
    name: "AI Avatar Video Tools",
    slug: "ai-avatar-video-tools",
    summary: "Avatar, presenter and localization video tools for training, sales, explainers and business content.",
    tags: ["Avatar", "Presenter", "Localization"],
    relatedCollections: ["ai-avatar-video-tools", "ai-video-tools-for-product-demo"],
    seoTitle: "Best AI Avatar Video Tools",
    seoDescription: "Compare AI avatar video tools for presenters, business explainers, localization and training videos."
  },
  {
    name: "AI Subtitle Tools",
    slug: "ai-subtitle-tools",
    summary: "Subtitle, transcription and translation tools for making videos easier to publish and localize.",
    tags: ["Subtitles", "Translation", "Transcription"],
    relatedCollections: ["ai-video-tools-for-youtube"],
    seoTitle: "Best AI Subtitle Tools for Video Creators",
    seoDescription: "Compare AI subtitle tools for captions, translation, transcription and social video publishing."
  },
  {
    name: "AI Social Video Tools",
    slug: "ai-social-video-tools",
    summary: "Tools for short clips, social posts, repurposing, talking videos and fast video experiments.",
    tags: ["Short clips", "TikTok", "YouTube Shorts"],
    relatedCollections: ["free-ai-video-generators", "ai-video-tools-for-youtube"],
    seoTitle: "Best AI Social Video Tools",
    seoDescription: "Find AI social video tools for TikTok, YouTube Shorts, Reels, short ads and fast creator workflows."
  }
];

const baseTools: Array<Omit<Tool, "relatedComparisons" | "seoTitle" | "seoDescription">> = [
  {
    name: "Runway",
    slug: "runway",
    websiteUrl: "https://runwayml.com",
    logoText: "RW",
    summary: "AI video generation and editing platform for creators and production teams.",
    description: "Runway combines AI video generation, editing controls and creative production tools in one workflow. It is often a fit for creators and teams that need more than a simple prompt-to-video tool.",
    categories: ["ai-video-generators", "ai-video-editors"],
    tags: ["Text to video", "Image to video", "Video editing", "Commercial workflow"],
    pricingModel: "Freemium",
    freePlan: "Free plan available with usage limits.",
    watermark: "Exports may include limits or watermark behavior depending on plan.",
    commercialUse: "Commercial use is best checked against the current paid plan terms.",
    inputTypes: ["Text", "Image", "Video"],
    outputUseCases: ["Brand videos", "Product demos", "Social clips"],
    bestFor: "Creators and teams that need generation plus editing control.",
    notIdealFor: "Users who only want the simplest free prompt tool.",
    chooseIf: "You need production controls, editing depth and a broader creative workflow.",
    considerAlternativesIf: "You mainly need quick social experiments, lower cost or easier onboarding.",
    outputQuality: "Strong fit for polished creative and marketing assets.",
    learningCurve: "Moderate",
    pros: ["Generation and editing in one place", "Useful for production workflows", "Strong creator brand recognition"],
    cons: ["Advanced workflows take time to learn", "Free usage can be limited", "Plan details need checking before commercial publishing"],
    alternatives: ["pika", "kling-ai", "luma-dream-machine"],
    updatedAt: "2026-05-29"
  },
  {
    name: "Pika",
    slug: "pika",
    websiteUrl: "https://pika.art",
    logoText: "PK",
    summary: "Fast AI video generator for short creative clips and social experiments.",
    description: "Pika is useful when a creator wants to move from idea to short clip quickly. It focuses on simple creative generation rather than a heavy production editing workflow.",
    categories: ["ai-video-generators", "ai-social-video-tools"],
    tags: ["Text to video", "Image to video", "Short clips", "Free plan"],
    pricingModel: "Freemium",
    freePlan: "Free plan available with usage limits.",
    watermark: "Watermark behavior depends on export and plan.",
    commercialUse: "Check plan terms before using clips commercially.",
    inputTypes: ["Text", "Image"],
    outputUseCases: ["Short clips", "Social experiments", "Creative drafts"],
    bestFor: "Creators who want fast AI video drafts and social clip ideas.",
    notIdealFor: "Teams that need deep editing control or long production workflows.",
    chooseIf: "You want quick entry, fast drafts and a lightweight creative workflow.",
    considerAlternativesIf: "You need stronger editing controls, more production features or brand workflows.",
    outputQuality: "Good fit for quick visual ideas and short social assets.",
    learningCurve: "Low",
    pros: ["Fast to try", "Friendly for short clips", "Good entry point for beginners"],
    cons: ["Less production depth than Runway", "Commercial terms need checking", "Output control can vary by prompt"],
    alternatives: ["runway", "haiper", "hailuo-ai"],
    updatedAt: "2026-05-29"
  },
  {
    name: "Sora",
    slug: "sora",
    websiteUrl: "https://openai.com/sora",
    logoText: "SO",
    summary: "AI video model known for cinematic prompt-based video generation.",
    description: "Sora is known for cinematic AI video generation from prompts. It is most relevant to users comparing high-end generation quality and future creative workflows.",
    categories: ["ai-video-generators"],
    tags: ["Text to video", "Cinematic", "Prompt video", "Limited access"],
    pricingModel: "Limited access",
    freePlan: "Availability depends on current access and product terms.",
    watermark: "Export and watermark behavior depends on current access terms.",
    commercialUse: "Commercial use should be checked against current terms.",
    inputTypes: ["Text"],
    outputUseCases: ["Cinematic scenes", "Concept videos", "Story visuals"],
    bestFor: "Users researching high-quality prompt-based video generation.",
    notIdealFor: "Users who need open, predictable access today.",
    chooseIf: "You care most about cinematic generation quality and model capability.",
    considerAlternativesIf: "You need a tool you can use immediately for daily production.",
    outputQuality: "Designed for high-quality generated scenes.",
    learningCurve: "Moderate",
    pros: ["Strong cinematic positioning", "High interest among creators", "Useful benchmark for AI video quality"],
    cons: ["Access can be limited", "Workflow details may change", "Not always the easiest daily production option"],
    alternatives: ["runway", "kling-ai", "veo"],
    updatedAt: "2026-05-29"
  },
  {
    name: "Kling AI",
    slug: "kling-ai",
    websiteUrl: "https://klingai.com",
    logoText: "KL",
    summary: "AI video generation tool for realistic motion, scenes and image animation.",
    description: "Kling AI is often considered by users who care about realistic motion and image-to-video output. It fits creators comparing visual quality, scene movement and free plan limits.",
    categories: ["ai-video-generators", "ai-social-video-tools"],
    tags: ["Image to video", "Text to video", "Realistic motion", "Free plan"],
    pricingModel: "Freemium",
    freePlan: "Free plan available with usage limits.",
    watermark: "Watermark behavior depends on the export plan.",
    commercialUse: "Commercial use should be checked against current plan terms.",
    inputTypes: ["Text", "Image"],
    outputUseCases: ["Realistic clips", "Image animation", "Social videos"],
    bestFor: "Creators who want realistic motion and strong image-to-video tests.",
    notIdealFor: "Users who need a full editing suite around generated clips.",
    chooseIf: "You want image animation and realistic scene movement.",
    considerAlternativesIf: "You need deeper editing or avatar-led business video.",
    outputQuality: "Strong fit for realistic motion tests.",
    learningCurve: "Moderate",
    pros: ["Good image-to-video positioning", "Useful realistic motion results", "Relevant for social clips"],
    cons: ["Plan limits need checking", "Editing workflow is not the main strength", "Prompt results can vary"],
    alternatives: ["runway", "luma-dream-machine", "pika"],
    updatedAt: "2026-05-29"
  },
  {
    name: "Hailuo AI",
    slug: "hailuo-ai",
    websiteUrl: "https://hailuoai.video",
    logoText: "HL",
    summary: "Short-form AI video generation for fast creative testing and social clips.",
    description: "Hailuo AI is a practical choice for creators exploring short-form AI video ideas. It is especially relevant when speed and social clip output matter more than deep editing.",
    categories: ["ai-video-generators", "ai-social-video-tools"],
    tags: ["Text to video", "Short clips", "Free plan", "Social video"],
    pricingModel: "Freemium",
    freePlan: "Free plan available with usage limits.",
    watermark: "Watermark behavior depends on plan and export.",
    commercialUse: "Check current terms before commercial publishing.",
    inputTypes: ["Text", "Image"],
    outputUseCases: ["Short videos", "Social tests", "Creative drafts"],
    bestFor: "Creators testing short AI video ideas quickly.",
    notIdealFor: "Teams that need complex editing or formal review workflows.",
    chooseIf: "You want fast social video tests with a simple workflow.",
    considerAlternativesIf: "You need more editing depth, avatar features or team workflows.",
    outputQuality: "Good fit for short creative tests.",
    learningCurve: "Low",
    pros: ["Fast short video testing", "Simple creator workflow", "Useful for social concepts"],
    cons: ["Not a full editor", "Plan details may change", "Commercial terms need checking"],
    alternatives: ["pika", "haiper", "kling-ai"],
    updatedAt: "2026-05-29"
  },
  {
    name: "Veo",
    slug: "veo",
    websiteUrl: "https://deepmind.google/technologies/veo/",
    logoText: "VO",
    summary: "Advanced AI video model for high-quality prompt-based video generation.",
    description: "Veo is relevant for users comparing advanced prompt-based AI video models and high-quality creative generation. It is often researched alongside Sora and Runway.",
    categories: ["ai-video-generators"],
    tags: ["Prompt video", "Cinematic", "High quality", "Limited access"],
    pricingModel: "Limited access",
    freePlan: "Availability depends on current access terms.",
    watermark: "Export rules depend on current product access.",
    commercialUse: "Commercial use should be checked against current terms.",
    inputTypes: ["Text"],
    outputUseCases: ["Cinematic concepts", "Creative research", "High-quality prompts"],
    bestFor: "Users comparing advanced AI video model quality.",
    notIdealFor: "Users who need predictable everyday access right away.",
    chooseIf: "You want to understand high-end prompt-to-video capability.",
    considerAlternativesIf: "You need practical daily production, editing or social workflows.",
    outputQuality: "Strong fit for high-quality prompt-based video research.",
    learningCurve: "Moderate",
    pros: ["Advanced model positioning", "Strong for quality comparisons", "Relevant for cinematic use cases"],
    cons: ["Access can be limited", "Workflow details can change", "Not always a complete production tool"],
    alternatives: ["sora", "runway", "kling-ai"],
    updatedAt: "2026-05-29"
  },
  {
    name: "Haiper",
    slug: "haiper",
    websiteUrl: "https://haiper.ai",
    logoText: "HP",
    summary: "Creator-friendly AI video generator for quick prompts and visual tests.",
    description: "Haiper is useful for fast prompt-based video experiments and creative testing. It is a lightweight option for users who want to compare output before committing to a heavier tool.",
    categories: ["ai-video-generators", "ai-social-video-tools"],
    tags: ["Text to video", "Free plan", "Creative testing", "Short clips"],
    pricingModel: "Freemium",
    freePlan: "Free plan available with usage limits.",
    watermark: "Watermark behavior depends on export and plan.",
    commercialUse: "Check plan terms before commercial publishing.",
    inputTypes: ["Text", "Image"],
    outputUseCases: ["Creative tests", "Short clips", "Prompt experiments"],
    bestFor: "Creators who want a quick way to test visual prompts.",
    notIdealFor: "Users who need advanced post-production tools.",
    chooseIf: "You want simple prompt testing and fast creative iteration.",
    considerAlternativesIf: "You need stronger production controls or avatar workflows.",
    outputQuality: "Good fit for quick prompt experiments.",
    learningCurve: "Low",
    pros: ["Easy to test", "Good for fast visual ideas", "Useful for free-plan comparisons"],
    cons: ["Less editing depth", "Output consistency can vary", "Commercial terms need checking"],
    alternatives: ["pika", "hailuo-ai", "runway"],
    updatedAt: "2026-05-29"
  },
  {
    name: "Luma Dream Machine",
    slug: "luma-dream-machine",
    websiteUrl: "https://lumalabs.ai/dream-machine",
    logoText: "LU",
    summary: "AI video generator for expressive motion, visual scenes and image animation.",
    description: "Luma Dream Machine is often considered for expressive motion, visual scene generation and image animation. It fits creators comparing motion quality across AI video generators.",
    categories: ["ai-video-generators"],
    tags: ["Image to video", "Motion", "Prompt video", "Freemium"],
    pricingModel: "Freemium",
    freePlan: "Free plan available with usage limits.",
    watermark: "Watermark behavior depends on plan and export.",
    commercialUse: "Check current terms before commercial use.",
    inputTypes: ["Text", "Image"],
    outputUseCases: ["Motion tests", "Visual scenes", "Image animation"],
    bestFor: "Creators who care about expressive motion and visual scene tests.",
    notIdealFor: "Users who need a complete editing workspace.",
    chooseIf: "You want image animation and stylized motion output.",
    considerAlternativesIf: "You need team editing, avatar videos or subtitle workflows.",
    outputQuality: "Strong fit for expressive motion experiments.",
    learningCurve: "Low to moderate",
    pros: ["Good motion focus", "Useful image-to-video workflow", "Clear creative use case"],
    cons: ["Not a full editor", "Plan limits need checking", "Output can vary by prompt"],
    alternatives: ["kling-ai", "runway", "pika"],
    updatedAt: "2026-05-29"
  },
  {
    name: "Synthesia",
    slug: "synthesia",
    websiteUrl: "https://www.synthesia.io",
    logoText: "SY",
    summary: "AI avatar video platform for business training, explainers and teams.",
    description: "Synthesia is built around avatar-led business video. It is useful for training, explainers, sales enablement and repeatable presenter videos.",
    categories: ["ai-avatar-video-tools"],
    tags: ["Avatar", "Training", "Business video", "Localization"],
    pricingModel: "Paid",
    freePlan: "Free trial or demo availability may vary.",
    watermark: "Watermark behavior depends on plan and export.",
    commercialUse: "Commercial business use is plan-dependent.",
    inputTypes: ["Text"],
    outputUseCases: ["Training videos", "Explainers", "Business updates"],
    bestFor: "Teams creating presenter-led business videos.",
    notIdealFor: "Creators who need cinematic prompt-to-video generation.",
    chooseIf: "You need avatar presenters, training videos and business explainers.",
    considerAlternativesIf: "You want cinematic scenes, social clips or free prompt experiments.",
    outputQuality: "Strong fit for polished avatar-led business videos.",
    learningCurve: "Low to moderate",
    pros: ["Strong business avatar workflow", "Useful for training content", "Good fit for repeatable explainers"],
    cons: ["Not a cinematic generator", "Paid plans matter", "Creative style is presenter-led"],
    alternatives: ["heygen", "d-id", "colossyan"],
    updatedAt: "2026-05-29"
  },
  {
    name: "HeyGen",
    slug: "heygen",
    websiteUrl: "https://www.heygen.com",
    logoText: "HG",
    summary: "AI avatar and video translation tool for marketing and personalized videos.",
    description: "HeyGen focuses on avatar video, translation and personalized business content. It is often compared with Synthesia for presenter-led video workflows.",
    categories: ["ai-avatar-video-tools"],
    tags: ["Avatar", "Translation", "Marketing video", "Personalization"],
    pricingModel: "Freemium",
    freePlan: "Free plan or trial availability may vary.",
    watermark: "Watermark behavior depends on plan and export.",
    commercialUse: "Commercial use is plan-dependent.",
    inputTypes: ["Text", "Video"],
    outputUseCases: ["Marketing videos", "Localized videos", "Personalized outreach"],
    bestFor: "Marketing teams that need avatar videos and localization.",
    notIdealFor: "Users who need raw cinematic video generation.",
    chooseIf: "You need avatar-led marketing videos or translated video content.",
    considerAlternativesIf: "You need prompt-based scenes, editing controls or free social clips.",
    outputQuality: "Strong fit for avatar and localization videos.",
    learningCurve: "Low",
    pros: ["Good avatar and translation workflow", "Useful for marketing teams", "Clear business use case"],
    cons: ["Not a general AI video generator", "Plan details matter", "Avatar style may not fit every brand"],
    alternatives: ["synthesia", "d-id", "elai"],
    updatedAt: "2026-05-29"
  }
];

type ExtraToolRow = [
  name: string,
  slug: string,
  websiteUrl: string,
  logoText: string,
  summary: string,
  categories: string[],
  tags: string[],
  pricingModel: Tool["pricingModel"],
  inputTypes: string[],
  outputUseCases: string[],
  bestFor: string
];

const extraToolRows: ExtraToolRow[] = [
  ["Descript", "descript", "https://www.descript.com", "DS", "AI video and audio editor for creators, podcasts and social clips.", ["ai-video-editors", "ai-subtitle-tools"], ["Editing", "Transcription", "Clips"], "Freemium", ["Video", "Audio"], ["Podcasts", "Social clips"], "Creators editing spoken video and clips."],
  ["CapCut", "capcut", "https://www.capcut.com", "CC", "Video editor with AI features for social creators and short-form content.", ["ai-video-editors", "ai-social-video-tools"], ["Editing", "Templates", "Social video"], "Freemium", ["Video", "Image"], ["TikTok", "Shorts"], "Creators making short social videos."],
  ["OpusClip", "opusclip", "https://www.opus.pro", "OC", "AI clipping tool that turns long videos into short social clips.", ["ai-video-editors", "ai-social-video-tools"], ["Repurpose", "Clips", "Social video"], "Freemium", ["Video"], ["Short clips", "Repurposing"], "Creators repurposing long videos."],
  ["VEED", "veed", "https://www.veed.io", "VD", "Online video editor with AI subtitles, cleanup and social publishing tools.", ["ai-video-editors", "ai-subtitle-tools"], ["Editor", "Subtitles", "Social video"], "Freemium", ["Video", "Audio"], ["Subtitles", "Social clips"], "Teams editing videos online."],
  ["Kapwing", "kapwing", "https://www.kapwing.com", "KP", "Collaborative online video editor with AI tools for creators and teams.", ["ai-video-editors", "ai-social-video-tools"], ["Editor", "Collaboration", "Subtitles"], "Freemium", ["Video", "Image", "Audio"], ["Social clips", "Team editing"], "Teams and creators editing web videos."],
  ["Fliki", "fliki", "https://fliki.ai", "FL", "Text-to-video and voiceover tool for explainers, social videos and lessons.", ["ai-video-generators", "ai-avatar-video-tools"], ["Text to video", "Voiceover", "Explainers"], "Freemium", ["Text"], ["Explainers", "Lessons"], "Users turning scripts into narrated videos."],
  ["InVideo AI", "invideo-ai", "https://invideo.io", "IV", "AI video creation platform for scripts, ads, explainers and social videos.", ["ai-video-generators", "ai-social-video-tools"], ["Script to video", "Ads", "Templates"], "Freemium", ["Text"], ["Ads", "Explainers"], "Marketers creating structured videos from prompts."],
  ["Canva AI Video", "canva-ai-video", "https://www.canva.com", "CV", "Design-first video creation with AI features and templates.", ["ai-video-editors", "ai-social-video-tools"], ["Templates", "Design", "Social video"], "Freemium", ["Text", "Image", "Video"], ["Social posts", "Presentations"], "Teams that want design-led video assets."],
  ["Adobe Firefly Video", "adobe-firefly-video", "https://www.adobe.com/products/firefly.html", "AF", "Adobe AI video generation and creative workflow features.", ["ai-video-generators", "ai-video-editors"], ["Generative video", "Creative suite", "Commercial workflow"], "Limited access", ["Text", "Image"], ["Creative assets", "Production"], "Creative teams in Adobe workflows."],
  ["Kaiber", "kaiber", "https://kaiber.ai", "KB", "AI video generation tool for music videos and stylized visual motion.", ["ai-video-generators"], ["Music video", "Style", "Motion"], "Paid", ["Text", "Image", "Audio"], ["Music visuals", "Stylized clips"], "Creators making stylized AI visuals."],
  ["D-ID", "d-id", "https://www.d-id.com", "DI", "AI talking avatar and digital human video tool.", ["ai-avatar-video-tools"], ["Avatar", "Talking video", "API"], "Paid", ["Text", "Image"], ["Talking avatars", "Support videos"], "Teams creating talking avatar videos."],
  ["Elai", "elai", "https://elai.io", "EL", "AI avatar video maker for training, education and business content.", ["ai-avatar-video-tools"], ["Avatar", "Training", "Business"], "Paid", ["Text"], ["Training", "Explainers"], "Businesses making avatar explainers."],
  ["Colossyan", "colossyan", "https://www.colossyan.com", "CO", "AI video platform for workplace learning and presenter-led content.", ["ai-avatar-video-tools"], ["Avatar", "Learning", "Training"], "Paid", ["Text"], ["Learning videos", "Training"], "Learning teams creating training videos."],
  ["DeepBrain AI", "deepbrain-ai", "https://www.deepbrain.io", "DB", "AI human video and avatar platform for business presentations.", ["ai-avatar-video-tools"], ["Avatar", "AI human", "Business"], "Paid", ["Text"], ["Presentations", "Support"], "Businesses needing AI human presenters."],
  ["Hour One", "hour-one", "https://hourone.ai", "H1", "AI avatar video creation for enterprise training and communication.", ["ai-avatar-video-tools"], ["Avatar", "Enterprise", "Training"], "Paid", ["Text"], ["Training", "Communication"], "Enterprise teams needing avatar videos."],
  ["Rephrase.ai", "rephrase-ai", "https://www.rephrase.ai", "RP", "AI personalized video platform for marketing and sales outreach.", ["ai-avatar-video-tools"], ["Personalized video", "Avatar", "Sales"], "Paid", ["Text"], ["Sales videos", "Marketing"], "Teams creating personalized avatar outreach."],
  ["Steve AI", "steve-ai", "https://www.steve.ai", "ST", "Text-to-video tool for animation, explainers and social videos.", ["ai-video-generators"], ["Text to video", "Animation", "Explainers"], "Freemium", ["Text"], ["Explainers", "Animated videos"], "Users turning text into explainer videos."],
  ["Pictory", "pictory", "https://pictory.ai", "PT", "AI video creation tool for turning scripts and long content into videos.", ["ai-video-generators", "ai-video-editors"], ["Script to video", "Repurpose", "Clips"], "Paid", ["Text", "Video"], ["Content repurposing", "Explainers"], "Marketers repurposing content into video."],
  ["Lumen5", "lumen5", "https://lumen5.com", "L5", "AI-assisted video maker for blog posts, marketing and social videos.", ["ai-video-generators", "ai-social-video-tools"], ["Blog to video", "Templates", "Marketing"], "Paid", ["Text"], ["Marketing videos", "Social posts"], "Marketing teams making structured videos."],
  ["Wisecut", "wisecut", "https://www.wisecut.video", "WC", "AI video editor for jump cuts, captions and background music.", ["ai-video-editors", "ai-subtitle-tools"], ["Editing", "Captions", "Jump cuts"], "Freemium", ["Video", "Audio"], ["Talking videos", "Social clips"], "Creators editing talking videos faster."],
  ["Submagic", "submagic", "https://www.submagic.co", "SM", "AI subtitle and short-form video enhancement tool.", ["ai-subtitle-tools", "ai-social-video-tools"], ["Subtitles", "Short clips", "Social video"], "Paid", ["Video"], ["Captions", "Short videos"], "Creators adding engaging captions."],
  ["Captions", "captions", "https://www.captions.ai", "CA", "AI video creation and captioning app for talking videos.", ["ai-subtitle-tools", "ai-social-video-tools"], ["Captions", "Talking videos", "Mobile"], "Freemium", ["Video"], ["Talking videos", "Short clips"], "Creators making captioned videos."],
  ["Rask AI", "rask-ai", "https://www.rask.ai", "RA", "AI video translation and dubbing platform for localization.", ["ai-subtitle-tools"], ["Translation", "Dubbing", "Localization"], "Paid", ["Video", "Audio"], ["Localized videos", "Dubbing"], "Teams translating video content."],
  ["Dubverse", "dubverse", "https://dubverse.ai", "DU", "AI dubbing and subtitle tool for multilingual video content.", ["ai-subtitle-tools"], ["Dubbing", "Subtitles", "Translation"], "Paid", ["Video", "Audio"], ["Localization", "Subtitles"], "Creators localizing videos."],
  ["Papercup", "papercup", "https://www.papercup.com", "PC", "AI dubbing and video localization for media and enterprise teams.", ["ai-subtitle-tools"], ["Dubbing", "Localization", "Enterprise"], "Paid", ["Video", "Audio"], ["Media localization", "Dubbing"], "Teams needing professional localization."],
  ["ElevenLabs Dubbing", "elevenlabs-dubbing", "https://elevenlabs.io/dubbing", "ELV", "AI dubbing workflow for translating video and audio content.", ["ai-subtitle-tools"], ["Dubbing", "Voice", "Translation"], "Freemium", ["Audio", "Video"], ["Dubbing", "Localization"], "Creators translating voices across languages."],
  ["FlexClip", "flexclip", "https://www.flexclip.com", "FX", "Online video maker with AI tools, templates and editing features.", ["ai-video-editors", "ai-social-video-tools"], ["Templates", "Editor", "Social video"], "Freemium", ["Video", "Image", "Text"], ["Social posts", "Ads"], "Creators needing quick template videos."],
  ["Vizard", "vizard", "https://vizard.ai", "VZ", "AI video repurposing tool for turning long videos into clips.", ["ai-video-editors", "ai-social-video-tools"], ["Repurpose", "Clips", "Social video"], "Freemium", ["Video"], ["Short clips", "Repurposing"], "Creators cutting long videos into shorts."],
  ["Munch", "munch", "https://www.getmunch.com", "MU", "AI content repurposing platform for extracting short clips from long videos.", ["ai-video-editors", "ai-social-video-tools"], ["Repurpose", "Short clips", "Social"], "Paid", ["Video"], ["Social clips", "Content marketing"], "Teams repurposing webinars and podcasts."],
  ["Vidyo.ai", "vidyo-ai", "https://vidyo.ai", "VY", "AI video clipping and repurposing tool for podcasts and creators.", ["ai-video-editors", "ai-social-video-tools"], ["Clips", "Repurpose", "Subtitles"], "Freemium", ["Video"], ["Podcast clips", "Shorts"], "Creators making short clips from long videos."],
  ["Choppity", "choppity", "https://www.choppity.com", "CH", "AI video editor for finding and editing short clips from long content.", ["ai-video-editors", "ai-social-video-tools"], ["Clips", "Editing", "Repurpose"], "Paid", ["Video"], ["Short clips", "Social content"], "Creators finding highlight clips."],
  ["Klap", "klap", "https://klap.app", "KP", "AI tool for turning YouTube videos into TikTok and Shorts clips.", ["ai-video-editors", "ai-social-video-tools"], ["YouTube clips", "Shorts", "Repurpose"], "Paid", ["Video"], ["YouTube Shorts", "TikTok"], "YouTubers making short clips."],
  ["Gling", "gling", "https://www.gling.ai", "GL", "AI video editor for removing silences and bad takes from talking videos.", ["ai-video-editors"], ["Talking video", "Cleanup", "Editing"], "Freemium", ["Video", "Audio"], ["YouTube videos", "Talking clips"], "Creators cleaning up talking videos."],
  ["Autopod", "autopod", "https://www.autopod.fm", "AP", "AI editing plugin workflow for podcasts and multi-camera videos.", ["ai-video-editors"], ["Podcast editing", "Multicam", "Workflow"], "Paid", ["Video", "Audio"], ["Podcasts", "Interviews"], "Editors cutting podcasts faster."],
  ["Topaz Video AI", "topaz-video-ai", "https://www.topazlabs.com/topaz-video-ai", "TZ", "AI video enhancement and upscaling tool for quality restoration.", ["ai-video-editors"], ["Upscale", "Enhancement", "Restoration"], "Paid", ["Video"], ["Upscaling", "Restoration"], "Editors improving existing footage quality."],
  ["PixVerse",
    "pixverse",
    "https://pixverse.ai",
    "PV",
    "AI video generator for prompt-based and image-based short clips.",
    ["ai-video-generators", "ai-social-video-tools"],
    ["Text to video", "Image to video", "Short clips"],
    "Freemium",
    ["Text", "Image"],
    ["Social clips", "Creative tests"],
    "Creators testing AI video generation quickly."
  ],
  ["Genmo", "genmo", "https://www.genmo.ai", "GM", "AI creative video generation tool for prompt-based visual experiments.", ["ai-video-generators"], ["Prompt video", "Creative tests", "Motion"], "Freemium", ["Text", "Image"], ["Creative tests", "Motion"], "Creators exploring prompt-based video ideas."],
  ["LeiaPix", "leiapix", "https://www.leiapix.com", "LP", "Image animation tool for turning still images into depth motion clips.", ["ai-video-generators"], ["Image animation", "Motion", "Social"], "Freemium", ["Image"], ["Image motion", "Social clips"], "Creators animating still images."],
  ["Plask", "plask", "https://plask.ai", "PL", "AI motion capture and animation workflow for creators and teams.", ["ai-video-generators"], ["Motion capture", "Animation", "3D"], "Freemium", ["Video"], ["Animation", "Motion capture"], "Creators working with motion animation."],
  ["Wonder Studio", "wonder-studio", "https://wonderdynamics.com", "WS", "AI tool for adding CG characters and animation into video scenes.", ["ai-video-editors"], ["VFX", "Animation", "Production"], "Paid", ["Video"], ["VFX", "Character animation"], "Teams adding character VFX to footage."],
  ["Unscreen", "unscreen", "https://www.unscreen.com", "US", "AI background removal tool for video clips.", ["ai-video-editors"], ["Background removal", "Cleanup", "Social"], "Freemium", ["Video"], ["Background removal", "Social clips"], "Creators removing video backgrounds."],
  ["RunPod Video", "runpod-video", "https://www.runpod.io", "RPD", "GPU workflow option for teams experimenting with AI video models.", ["ai-video-generators"], ["Model workflow", "GPU", "Developer"], "Paid", ["Text", "Image", "Video"], ["Model experiments", "Developer workflows"], "Developers testing AI video workflows."],
  ["Replicate Video Models", "replicate-video-models", "https://replicate.com", "RE", "Hosted model platform with AI video generation models and APIs.", ["ai-video-generators"], ["API", "Models", "Developer"], "Paid", ["Text", "Image"], ["Model tests", "Developer workflows"], "Developers comparing AI video models."],
  ["ComfyUI Video Workflows", "comfyui-video-workflows", "https://www.comfy.org", "CU", "Node-based open workflow environment often used for AI video experiments.", ["ai-video-generators"], ["Workflow", "Open source", "Advanced"], "Free", ["Text", "Image", "Video"], ["Advanced workflows", "Experiments"], "Advanced users building custom video workflows."],
  ["AnimateDiff", "animatediff", "https://github.com/guoyww/AnimateDiff", "AD", "Open AI animation workflow often used for motion experiments.", ["ai-video-generators"], ["Open source", "Animation", "Advanced"], "Free", ["Text", "Image"], ["Animation tests", "Research"], "Advanced users testing open animation workflows."],
  ["Stable Video Diffusion", "stable-video-diffusion", "https://stability.ai", "SVD", "AI video model family for image-to-video and motion experiments.", ["ai-video-generators"], ["Image to video", "Model", "Research"], "Free", ["Image"], ["Motion experiments", "Research"], "Users comparing open video model workflows."],
  ["Artlist AI Voiceover", "artlist-ai-voiceover", "https://artlist.io", "AR", "AI voice and media workflow support for creator video production.", ["ai-social-video-tools"], ["Voiceover", "Creator workflow", "Media"], "Paid", ["Text", "Audio"], ["Voiceover", "Social videos"], "Creators needing voiceover support for videos."],
  ["Typeframes", "typeframes", "https://www.typeframes.com", "TF", "Video maker for product videos, launch clips and text-led motion.", ["ai-social-video-tools"], ["Product video", "Text motion", "Launch"], "Paid", ["Text"], ["Product demos", "Launch videos"], "Founders making product videos."],
  ["Guidde", "guidde", "https://www.guidde.com", "GD", "AI video documentation tool for product walkthroughs and how-to videos.", ["ai-video-editors"], ["Product demo", "Documentation", "Walkthrough"], "Freemium", ["Video"], ["How-to videos", "Product demos"], "Teams creating product walkthroughs."],
  ["Tella", "tella", "https://www.tella.tv", "TA", "Screen recording and editing tool with AI-assisted creator workflow.", ["ai-video-editors"], ["Screen recording", "Editing", "Creator workflow"], "Paid", ["Video", "Screen"], ["Product demos", "Tutorials"], "Creators making polished screen videos."],
  ["Screen Studio", "screen-studio", "https://www.screen.studio", "SS", "Screen recording video tool with polished automatic zoom and editing flow.", ["ai-video-editors"], ["Screen recording", "Product demo", "Editing"], "Paid", ["Screen", "Video"], ["Product demos", "Tutorials"], "Founders and creators making screen demos."],
  ["Wondershare Virbo", "wondershare-virbo", "https://virbo.wondershare.com", "VB", "AI avatar and video translation tool for marketing and education.", ["ai-avatar-video-tools"], ["Avatar", "Translation", "Marketing"], "Freemium", ["Text", "Video"], ["Avatar videos", "Localization"], "Users making avatar marketing videos."],
  ["Akool", "akool", "https://akool.com", "AK", "AI video platform for avatars, face swap, translation and marketing content.", ["ai-avatar-video-tools"], ["Avatar", "Translation", "Marketing"], "Freemium", ["Text", "Image", "Video"], ["Marketing videos", "Avatar content"], "Marketing teams testing avatar and translation workflows."]
];

const extraTools = extraToolRows.map((item) => ({
  name: item[0],
  slug: item[1],
  websiteUrl: item[2],
  logoText: item[3],
  summary: item[4],
  categories: item[5],
  tags: item[6],
  pricingModel: item[7],
  inputTypes: item[8],
  outputUseCases: item[9],
  bestFor: item[10]
}));

function enrichTool(tool: typeof extraTools[number]): Tool {
  const categoryName = categories.find((category) => tool.categories.includes(category.slug))?.name || "AI Video Tools";
  const hasFree = tool.pricingModel === "Free" || tool.pricingModel === "Freemium";
  return {
    ...tool,
    description: `${tool.name} helps users handle ${tool.outputUseCases.join(", ").toLowerCase()} with an AI-assisted video workflow. It is useful to compare by pricing, watermark behavior, input type, commercial terms and how quickly a creator can reach a publishable result.`,
    freePlan: hasFree ? "Free access or a free plan is available, usually with usage limits." : "Free access is not the main offer; check current trial or demo terms.",
    watermark: hasFree ? "Free exports may include watermark or export limits depending on the plan." : "Watermark behavior depends on the selected paid plan.",
    commercialUse: "Commercial use should be checked against the current plan terms before publishing.",
    notIdealFor: `Users who need a different workflow than ${tool.outputUseCases[0].toLowerCase()} or require deeper production controls.`,
    chooseIf: `You need ${tool.bestFor.toLowerCase()}`,
    considerAlternativesIf: "You need lower cost, different input support, stronger editing controls or a more specialized workflow.",
    outputQuality: `Best reviewed in the context of ${tool.outputUseCases[0].toLowerCase()}.`,
    learningCurve: tool.tags.includes("Advanced") ? "High" : tool.categories.includes("ai-avatar-video-tools") ? "Low to moderate" : "Low",
    pros: [
      `Clear fit for ${tool.outputUseCases[0].toLowerCase()}`,
      `Useful tags: ${tool.tags.slice(0, 2).join(", ")}`,
      `Relevant category: ${categoryName}`
    ],
    cons: [
      "Plan limits should be checked before publishing",
      "Watermark behavior may depend on export settings",
      "Not every use case fits every AI video workflow"
    ],
    alternatives: findAlternativeSlugs(tool.slug, tool.categories[0]),
    relatedComparisons: [],
    updatedAt: "2026-05-29",
    seoTitle: `${tool.name} Review, Pricing, Features and Alternatives`,
    seoDescription: `Compare ${tool.name} for ${tool.outputUseCases.join(", ").toLowerCase()}. Check pricing, free plan, watermark, commercial use and alternatives.`
  };
}

function findAlternativeSlugs(slug: string, category: string): string[] {
  return [...baseTools.map((tool) => tool.slug), ...extraTools.map((tool) => tool.slug)]
    .filter((candidate) => candidate !== slug)
    .filter((candidate) => {
      const candidateTool = [...baseTools, ...extraTools].find((tool) => tool.slug === candidate);
      return candidateTool?.categories.includes(category);
    })
    .slice(0, 3);
}

export const tools: Tool[] = [
  ...baseTools.map((tool) => ({
    ...tool,
    relatedComparisons: [],
    seoTitle: `${tool.name} Review, Pricing, Features and Alternatives`,
    seoDescription: `Compare ${tool.name} by pricing, free plan, watermark, commercial use, input types, best use cases and alternatives.`
  })),
  ...extraTools.map(enrichTool)
].slice(0, 50);

export const comparisons: Comparison[] = [
  createComparison("runway-vs-pika", "runway", "pika", "Runway is stronger for production editing and team workflows. Pika is easier for fast creative clips and short social tests."),
  createComparison("sora-vs-kling-ai", "sora", "kling-ai", "Sora is useful for cinematic model research, while Kling AI is more practical for realistic motion and image-to-video tests."),
  createComparison("pika-vs-haiper", "pika", "haiper", "Pika is a stronger short clip entry point, while Haiper is useful for quick prompt experiments and free-plan testing."),
  createComparison("synthesia-vs-heygen", "synthesia", "heygen", "Synthesia fits training and business explainers, while HeyGen is strong for marketing avatars and localization."),
  createComparison("runway-vs-kling-ai", "runway", "kling-ai", "Runway gives more editing workflow depth, while Kling AI is attractive for realistic motion and image-to-video output.")
];

export const collections: Collection[] = [
  {
    title: "Best Free AI Video Generators for Creators",
    slug: "free-ai-video-generators",
    summary: "A starting list for creators who want to test AI video quality, watermark behavior and prompt workflows before paying.",
    selectionCriteria: ["Free access or free plan", "Useful output for short clips", "Clear input workflow", "Watermark and export limits are easy to compare"],
    tools: ["pika", "haiper", "hailuo-ai", "kling-ai", "luma-dream-machine", "pixverse", "genmo"],
    seoTitle: "Best Free AI Video Generators for Creators",
    seoDescription: "Compare free AI video generators by watermark, free plan limits, output quality and creator workflow."
  },
  {
    title: "Best AI Video Tools for YouTube",
    slug: "ai-video-tools-for-youtube",
    summary: "Tools for creators who need Shorts, long-form repurposing, captions, talking videos and polished channel assets.",
    selectionCriteria: ["Works for YouTube or Shorts", "Supports editing or clipping", "Helps with captions or repurposing", "Clear creator workflow"],
    tools: ["runway", "descript", "opusclip", "vidyo-ai", "klap", "captions", "veed"],
    seoTitle: "Best AI Video Tools for YouTube Creators",
    seoDescription: "Find AI video tools for YouTube Shorts, captions, repurposing, talking videos and creator workflows."
  },
  {
    title: "Best AI Video Tools for Product Demo",
    slug: "ai-video-tools-for-product-demo",
    summary: "Tools for founders, marketers and product teams creating demos, explainers and launch videos.",
    selectionCriteria: ["Good for explaining a product", "Works for screen or presenter videos", "Supports repeatable editing", "Commercial terms can be checked"],
    tools: ["runway", "invideo-ai", "canva-ai-video", "lumen5", "pictory", "fliki", "synthesia"],
    seoTitle: "Best AI Video Tools for Product Demo Videos",
    seoDescription: "Compare AI video tools for product demos, launch videos, explainers and screen-based tutorials."
  },
  {
    title: "Best AI Avatar Video Tools",
    slug: "ai-avatar-video-tools",
    summary: "Avatar and presenter tools for training, business explainers, localization and marketing videos.",
    selectionCriteria: ["Presenter quality", "Localization support", "Business use cases", "Commercial plan clarity"],
    tools: ["synthesia", "heygen", "d-id", "elai", "colossyan", "deepbrain-ai", "rephrase-ai"],
    seoTitle: "Best AI Avatar Video Tools for Business Videos",
    seoDescription: "Compare AI avatar video tools for presenters, training videos, marketing, localization and business explainers."
  },
  {
    title: "Best AI Subtitle and Dubbing Tools",
    slug: "ai-subtitle-dubbing-tools",
    summary: "Tools for captions, dubbing, translation and localizing video content for more audiences.",
    selectionCriteria: ["Caption accuracy", "Translation workflow", "Export options", "Good fit for social or business videos"],
    tools: ["veed", "submagic", "captions", "rask-ai", "dubverse", "papercup", "elevenlabs-dubbing"],
    seoTitle: "Best AI Subtitle and Dubbing Tools for Video",
    seoDescription: "Compare AI subtitle and dubbing tools for captions, translation, localization and social video publishing."
  }
];

export const alternatives: AlternativePage[] = tools.slice(0, 12).map((tool) => ({
  tool: tool.slug,
  reasons: [
    {
      title: "Cheaper alternatives",
      copy: `Compare ${tool.name} with lower-cost or free-plan tools when budget and watermark limits matter.`,
      tools: tool.alternatives
    },
    {
      title: "Easier alternatives",
      copy: `Look at simpler tools when ${tool.name} feels too advanced for a quick creator workflow.`,
      tools: tool.alternatives
    },
    {
      title: "Better by use case",
      copy: "Choose alternatives by short clips, avatar videos, subtitles, product demos or image-to-video output.",
      tools: tool.alternatives
    }
  ]
}));

export const guideCards = [
  {
    title: "For short social clips",
    copy: "Start with tools that support fast prompt tests, simple exports and clear watermark limits."
  },
  {
    title: "For ads and product demos",
    copy: "Prioritize commercial use terms, editing control, brand-safe output and repeatable workflows."
  },
  {
    title: "For avatar videos",
    copy: "Compare presenter quality, localization, voice workflow and whether the style fits your brand."
  },
  {
    title: "For subtitles and translation",
    copy: "Check caption accuracy, export formats, language support and how well the tool handles existing videos."
  }
];

export const pageFaqs = [
  {
    question: "Are free AI video tools good enough for real projects?",
    answer: "Free plans are useful for testing quality and workflow, but watermark, export length and commercial terms should be checked before publishing."
  },
  {
    question: "Which AI video tool is easiest for beginners?",
    answer: "Prompt-first tools such as Pika, Haiper and Hailuo AI are easier starting points than deeper production suites."
  },
  {
    question: "Can I use AI-generated videos commercially?",
    answer: "Commercial use depends on each tool's current plan terms, so check the official terms before publishing brand or client work."
  },
  {
    question: "What should I compare before choosing a tool?",
    answer: "Compare input types, output quality, pricing, free plan limits, watermark behavior, commercial use and whether the tool fits your actual workflow."
  }
];

function createComparison(slug: string, toolASlug: string, toolBSlug: string, summary: string): Comparison {
  const toolA = findTool(toolASlug);
  const toolB = findTool(toolBSlug);
  return {
    slug,
    toolA: toolASlug,
    toolB: toolBSlug,
    summary,
    chooseAIf: toolA.chooseIf,
    chooseBIf: toolB.chooseIf,
    signals: [
      { label: "Best for", toolA: toolA.bestFor, toolB: toolB.bestFor },
      { label: "Input types", toolA: toolA.inputTypes.join(", "), toolB: toolB.inputTypes.join(", ") },
      { label: "Editing workflow", toolA: toolA.categories.includes("ai-video-editors") ? "Stronger editing workflow" : "Generation-focused workflow", toolB: toolB.categories.includes("ai-video-editors") ? "Stronger editing workflow" : "Generation-focused workflow" },
      { label: "Output style", toolA: toolA.outputQuality, toolB: toolB.outputQuality },
      { label: "Free plan", toolA: toolA.freePlan, toolB: toolB.freePlan },
      { label: "Watermark", toolA: toolA.watermark, toolB: toolB.watermark },
      { label: "Commercial use", toolA: toolA.commercialUse, toolB: toolB.commercialUse },
      { label: "Learning curve", toolA: toolA.learningCurve, toolB: toolB.learningCurve }
    ],
    relatedLinks: [`/tools/${toolASlug}`, `/tools/${toolBSlug}`, `/alternatives/${toolASlug}`, "/best/free-ai-video-generators"],
    seoTitle: `${toolA.name} vs ${toolB.name}: Which AI Video Tool Should You Use?`,
    seoDescription: `Compare ${toolA.name} vs ${toolB.name} by best use case, input types, pricing, watermark, commercial use and learning curve.`
  };
}

export function findTool(slug: string): Tool {
  const tool = tools.find((item) => item.slug === slug);
  if (!tool) {
    throw new Error(`Missing tool: ${slug}`);
  }
  return tool;
}

export function findCategory(slug: string): Category {
  const category = categories.find((item) => item.slug === slug);
  if (!category) {
    throw new Error(`Missing category: ${slug}`);
  }
  return category;
}

export function toolsByCategory(slug: string): Tool[] {
  return tools.filter((tool) => tool.categories.includes(slug));
}

export function findCollection(slug: string): Collection {
  const collection = collections.find((item) => item.slug === slug);
  if (!collection) {
    throw new Error(`Missing collection: ${slug}`);
  }
  return collection;
}

export function findComparison(slug: string): Comparison {
  const comparison = comparisons.find((item) => item.slug === slug);
  if (!comparison) {
    throw new Error(`Missing comparison: ${slug}`);
  }
  return comparison;
}

export function findAlternativePage(slug: string): AlternativePage {
  const page = alternatives.find((item) => item.tool === slug);
  if (!page) {
    const tool = findTool(slug);
    return {
      tool: slug,
      reasons: [
        {
          title: "Alternative tools to compare",
          copy: `Compare ${tool.name} with tools that may be cheaper, easier or better for a specific workflow.`,
          tools: tool.alternatives
        }
      ]
    };
  }
  return page;
}
