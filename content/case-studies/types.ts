import type { DiagramId } from "@/lib/diagrams/mermaid-registry"

export interface CaseStudyMeta {
  index: string
  slug: string
  title: string
  subtitle?: string
  tagline: string
  summary: string
  projectType: string
  year: string
  role: string
  organisation?: string
  stack: string[]
  outcomes: string[]
  highlights: string[]
  diagramId: DiagramId
  heroMedia: {
    type: "image" | "video" | "diagram"
    src: string
    alt: string
    aspectRatio?: "16/9" | "4/5" | "21/9"
  }
  featured: boolean
  published: boolean
  repoUrl?: string
  repoLabel?: string
  organization?: {
    name: string
    handle: string
    url: string
  }
  demoUrl?: string
}

export const CASE_STUDIES: CaseStudyMeta[] = [
  {
    index: "01",
    slug: "autonomous-perception",
    title: "YOLOv11n Edge Perception on Jetson Orin NX",
    subtitle: "Undergraduate Thesis & Applied Research",
    tagline: "YOLOv11 perception with calibrated uncertainty estimation on edge hardware",
    summary:
      "Perception architecture for road-safety scenarios pairing an ASPP-based triple detection head and FPN/PANet neck with Monte Carlo Dropout epistemic uncertainty on an NVIDIA Jetson Orin NX.",
    projectType: "Edge AI & Computer Vision",
    year: "2026",
    role: "Lead Researcher",
    organisation: "Politeknik Negeri Semarang",
    stack: ["PyTorch", "YOLOv11", "ASPP", "Monte Carlo Dropout", "NVIDIA Jetson Orin NX"],
    outcomes: ["28-Class Dataset", "Jetson Orin NX", "MC Dropout Uncertainty"],
    highlights: [
      "Trained and evaluated modified YOLOv11n architectures across a custom 28-class road-safety dataset.",
      "Combined Atrous Spatial Pyramid Pooling (ASPP) with FPN/PANet feature fusion to preserve multi-scale small-object context.",
      "Integrated Monte Carlo Dropout stochastic forward passes to quantify epistemic uncertainty on ambiguous or occluded scenes.",
      "Benchmarked mAP, model footprint, and end-to-end inference latency directly on a power-constrained NVIDIA Jetson Orin NX.",
    ],
    diagramId: "autonomous-perception",
    heroMedia: {
      type: "diagram",
      src: "/images/perception-architecture.svg",
      alt: "Autonomous vehicle perception pipeline diagram showing backbone, ASPP triple-head neck, and Monte Carlo Dropout output",
      aspectRatio: "16/9",
    },
    featured: true,
    published: true,
    repoUrl: "https://github.com/DavnFs/yolo_inference",
  },
  {
    index: "02",
    slug: "brin-vehicle-dashboard",
    title: "Autonomous Vehicle Telemetry Dashboard",
    subtitle: "ROS1 Noetic & Flutter Cockpit",
    tagline: "Real-time ROS1 sensor telemetry into a Flutter operator cockpit",
    summary:
      "Operator-facing control cockpit built at BRIN for an autonomous electric vehicle research platform, fusing live LiDAR, GPS, and IMU streams over ROS1 Noetic with interactive navigation goal-pose dispatch.",
    projectType: "Research Platform Engineering",
    year: "2025",
    role: "Engineering Intern — Smart Mechatronics",
    organisation: "BRIN",
    stack: ["ROS1 Noetic", "Flutter", "LiDAR", "GPS", "IMU", "WebSockets"],
    outcomes: ["10Hz ROS1 Stream", "LiDAR + GPS + IMU", "Closed-Loop Waypoints"],
    highlights: [
      "Integrated live ROS1 Noetic LiDAR, RTK-GPS, and IMU topics into a cross-platform Flutter operator dashboard over rosbridge WebSockets.",
      "Throttled high-frequency telemetry frames for UI stability without disturbing full-rate onboard autonomy loops.",
      "Enabled interactive map tap-to-dispatch waypoint commands directly into the vehicle's move_base navigation stack.",
      "Supported multimodal camera-LiDAR Bird's Eye View (BEV) research experiments on the nuScenes dataset.",
    ],
    diagramId: "brin-vehicle-dashboard",
    heroMedia: {
      type: "diagram",
      src: "/images/brin-dashboard-flow.svg",
      alt: "BRIN autonomous vehicle sensor-to-dashboard pipeline diagram",
      aspectRatio: "16/9",
    },
    featured: true,
    published: true,
  },
  {
    index: "03",
    slug: "simpul",
    title: "Simpul Marketplace",
    tagline: "Vendor KYB, booking workflows, and contextual LLM assistance",
    summary:
      "Multi-sided marketplace connecting wedding vendors and customers with escrow payment milestones, vendor KYB verification, and pre-filtered contextual AI vendor recommendations.",
    projectType: "Platform Engineering",
    year: "2025",
    role: "Backend & System Architect",
    stack: ["Express.js", "Flutter", "Supabase PostgreSQL", "Prisma ORM", "Midtrans"],
    outcomes: ["Midtrans Escrow", "SQL + pgvector RAG", "Vendor KYB"],
    highlights: [
      "Designed multi-sided booking state machines with Midtrans webhook verification and idempotent ledger updates.",
      "Built vendor KYB onboarding workflows and administrative review queues.",
      "Applied SQL + pgvector pre-filtering ahead of LLM inference to keep vendor recommendation prompts concise and grounded.",
    ],
    diagramId: "simpul",
    heroMedia: {
      type: "diagram",
      src: "/images/simpul-architecture.svg",
      alt: "Simpul platform architecture diagram showing client layers, API gateway, Supabase database and external services",
      aspectRatio: "16/9",
    },
    featured: true,
    published: true,
    repoUrl: "https://github.com/Simpul-Platform-Wedding-UMKM",
    repoLabel: "Simpul-Platform-Wedding-UMKM",
    organization: {
      name: "[Simpul] Platform Wedding UMKM",
      handle: "Simpul-Platform-Wedding-UMKM",
      url: "https://github.com/Simpul-Platform-Wedding-UMKM",
    },
  },
  {
    index: "04",
    slug: "runa",
    title: "Runa Cycle Tracker",
    tagline: "Private-first Android cycle tracking with zero network permissions",
    summary:
      "Offline Android application enforcing zero cloud dependency through encrypted SQLCipher storage, Android Keystore biometrics, and explainable median/MAD cycle predictions.",
    projectType: "Native Mobile & Privacy Architecture",
    year: "2024",
    role: "Lead Mobile Engineer",
    stack: ["Kotlin", "SQLCipher", "Android Keystore", "AES-256-GCM", "Jetpack Compose"],
    outcomes: ["Zero INTERNET Permission", "SQLCipher AES-256", "Median / MAD Model"],
    highlights: [
      "Enforced zero INTERNET permission at the Android manifest layer so personal logs remain strictly on-device.",
      "Wrapped SQLCipher encryption keys inside Android Keystore hardware-backed biometric CryptoObjects with pause zeroization.",
      "Implemented transparent median and Median Absolute Deviation (MAD) interval modeling instead of opaque cloud analytics.",
    ],
    diagramId: "runa",
    heroMedia: {
      type: "diagram",
      src: "/images/runa-security-flow.svg",
      alt: "Runa zero-network on-device cryptographic storage and prediction pipeline diagram",
      aspectRatio: "16/9",
    },
    featured: true,
    published: true,
    repoUrl: "https://github.com/DavnFs/Runa",
  },
]
