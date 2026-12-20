export type DiagramId =
  | "autonomous-perception"
  | "autonomous-perception-uncertainty"
  | "brin-vehicle-dashboard"
  | "brin-waypoint-sequence"
  | "simpul"
  | "simpul-escrow-rag"
  | "runa"
  | "runa-keystore-lifecycle"
  | "archive-water-aiot"
  | "archive-svings"
  | "archive-tunnelink"
  | "archive-catat-uang"
  | "archive-wotic"
  | "archive-stuntguard"

export interface DiagramEntry {
  id: DiagramId
  title: string
  chart: string
}

export const MERMAID_THEME_CONFIG = {
  startOnLoad: false,
  securityLevel: "antiscript" as const,
  theme: "base" as const,
  fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
  themeVariables: {
    background: "#FFFFFF",
    mainBkg: "#FFFFFF",
    primaryColor: "#FFFFFF",
    primaryTextColor: "#0F172A",
    primaryBorderColor: "#CBD5E1",
    nodeBorder: "#CBD5E1",
    lineColor: "#64748B",
    defaultLinkColor: "#64748B",
    textColor: "#0F172A",
    titleColor: "#0F172A",
    secondaryColor: "#F8FAFC",
    secondaryTextColor: "#0F172A",
    secondaryBorderColor: "#CBD5E1",
    tertiaryColor: "#EFF6FF",
    tertiaryTextColor: "#1E3A8A",
    tertiaryBorderColor: "#93C5FD",
    edgeLabelBackground: "#FFFFFF",
    clusterBkg: "#F8FAFC",
    clusterBorder: "#CBD5E1",
    actorBkg: "#FFFFFF",
    actorBorder: "#CBD5E1",
    actorTextColor: "#0F172A",
    actorLineColor: "#94A3B8",
    signalColor: "#475569",
    signalTextColor: "#0F172A",
    noteBkgColor: "#F8FAFC",
    noteBorderColor: "#CBD5E1",
    noteTextColor: "#334155",
    fontSize: "13px",
  },
  flowchart: {
    htmlLabels: false,
    curve: "basis" as const,
    nodeSpacing: 28,
    rankSpacing: 40,
    padding: 12,
    useMaxWidth: true,
  },
  sequence: {
    useMaxWidth: true,
    diagramMarginX: 16,
    diagramMarginY: 16,
    boxMargin: 8,
    messageMargin: 28,
    actorFontSize: 12,
    messageFontSize: 12,
    noteFontSize: 11,
  },
}

export const MERMAID_DIAGRAMS: Record<DiagramId, DiagramEntry> = {
  "autonomous-perception": {
    id: "autonomous-perception",
    title: "YOLOv11 ASPP + Monte Carlo Dropout Pipeline",
    chart: `flowchart LR
  CAM[RGB Frame] --> BB[YOLOv11 + ASPP]
  BB --> FPN[FPN + PANet Neck]
  FPN --> HEAD[Triple Detect Head]
  HEAD --> BOX[28-Class Boxes]
  HEAD --> MC[MC Dropout N=8]
  MC --> UNC[Epistemic Uncertainty]
  style BB fill:#EFF6FF,stroke:#2563EB,color:#1E3A8A
  style UNC fill:#F8FAFC,stroke:#0F172A,color:#0F172A`,
  },

  "autonomous-perception-uncertainty": {
    id: "autonomous-perception-uncertainty",
    title: "ASPP Multi-Scale Context and Stochastic Uncertainty",
    chart: `flowchart LR
  IN[Feature Map P3-P5] --> R1[Conv r=1]
  IN --> R6[Dilated r=6]
  IN --> R12[Dilated r=12]
  IN --> R18[Dilated r=18]
  R1 --> CAT[Concat + 1x1 Proj]
  R6 --> CAT
  R12 --> CAT
  R18 --> CAT
  CAT --> DROP[MC Dropout p=0.2 x 8]
  DROP --> LOW[Low Variance: Trust]
  DROP --> HIGH[High Variance: Flag]
  style CAT fill:#EFF6FF,stroke:#2563EB,color:#1E3A8A
  style HIGH fill:#FEF2F2,stroke:#DC2626,color:#991B1B
  style LOW fill:#F0FDF4,stroke:#16A34A,color:#166534`,
  },

  "brin-vehicle-dashboard": {
    id: "brin-vehicle-dashboard",
    title: "ROS1 Sensor Bus to Flutter Operator Cockpit",
    chart: `flowchart LR
  LIDAR[3D LiDAR] --> ROS[ROS1 Noetic Bus]
  GPS[RTK-GPS] --> ROS
  IMU[6-DOF IMU] --> ROS
  ROS -->|10Hz| WS[rosbridge WS]
  WS --> APP[Flutter Cockpit]
  APP -->|Goal Pose| ROS
  style WS fill:#EFF6FF,stroke:#2563EB,color:#1E3A8A
  style APP fill:#F8FAFC,stroke:#0F172A,color:#0F172A`,
  },

  "brin-waypoint-sequence": {
    id: "brin-waypoint-sequence",
    title: "Closed-Loop Waypoint Dispatch Sequence",
    chart: `sequenceDiagram
  participant Op as Flutter Cockpit
  participant Bridge as rosbridge (Wi-Fi)
  participant Planner as ROS1 move_base
  participant Sensors as LiDAR / GPS / IMU
  Sensors->>Bridge: Synced state (10Hz filter)
  Bridge->>Op: Telemetry JSON frame
  Op->>Bridge: Tap KST map target pose
  Bridge->>Planner: /move_base_simple/goal
  Planner->>Sensors: Full-rate local path control`,
  },

  simpul: {
    id: "simpul",
    title: "Simpul Marketplace Platform Architecture",
    chart: `flowchart LR
  CLIENT[Flutter & Admin] --> API[Express.js API]
  API --> DB[(Supabase DB)]
  API --> PAY[Midtrans Escrow]
  API --> AI[Python AI Service]
  AI --> DB
  style API fill:#EFF6FF,stroke:#2563EB,color:#1E3A8A
  style PAY fill:#F8FAFC,stroke:#0F172A,color:#0F172A`,
  },

  "simpul-escrow-rag": {
    id: "simpul-escrow-rag",
    title: "Escrow Webhook Idempotency and RAG Pre-Filtering",
    chart: `flowchart LR
  subgraph Escrow [Payment Verification]
    WH[Midtrans Webhook] --> SIG[SHA-512 Verify]
    SIG --> LOCK[Redis Idempotency]
    LOCK --> LEDGER[Escrow Ledger]
  end
  subgraph RAG [Context-Constrained AI]
    Q[Budget Query] --> SQL[SQL + pgvector]
    SQL -->|-60% Tokens| LLM[Vendor Assistant]
  end
  style LOCK fill:#EFF6FF,stroke:#2563EB,color:#1E3A8A
  style SQL fill:#EFF6FF,stroke:#2563EB,color:#1E3A8A`,
  },

  runa: {
    id: "runa",
    title: "Runa Zero-Network On-Device Architecture",
    chart: `flowchart LR
  BIO[Biometrics] --> KS[Keystore HSM]
  KS -->|AES-256| DB[(SQLCipher DB)]
  DB --> STAT[Median / MAD]
  STAT --> UI[Compose UI]
  NET[No INTERNET] -.-x DB
  style KS fill:#EFF6FF,stroke:#2563EB,color:#1E3A8A
  style NET fill:#FEF2F2,stroke:#DC2626,color:#991B1B`,
  },

  "runa-keystore-lifecycle": {
    id: "runa-keystore-lifecycle",
    title: "Biometric Unseal and Pause Zeroization",
    chart: `sequenceDiagram
  participant User as Biometrics
  participant HSM as Keystore HSM
  participant DB as SQLCipher DB
  participant Math as Median / MAD
  User->>HSM: Authenticate CryptoObject
  HSM->>DB: Unwrap AES-256 key in RAM
  DB->>Math: Query local cycle intervals
  Math->>User: Render median window + spread
  User->>DB: Backgrounded -> zeroize key`,
  },

  "archive-water-aiot": {
    id: "archive-water-aiot",
    title: "Water Quality AIoT Pipeline",
    chart: `flowchart LR
  ESP[ESP32 Probes] -->|MQTT| GO[Go Ingest]
  GO --> ML[XGBoost Model]
  style ML fill:#EFF6FF,stroke:#2563EB,color:#1E3A8A`,
  },

  "archive-svings": {
    id: "archive-svings",
    title: "Svings Email Expense Automation",
    chart: `flowchart LR
  MAIL[Bank Email] --> PARSE[Dart Parser]
  PARSE --> APP[Flutter Ledger]
  style PARSE fill:#EFF6FF,stroke:#2563EB,color:#1E3A8A`,
  },

  "archive-tunnelink": {
    id: "archive-tunnelink",
    title: "TunneLink SSH Tunnel Supervisor",
    chart: `flowchart LR
  UI[Tauri UI] -->|IPC| RUST[Rust Supervisor]
  RUST --> SSH[SSH Tunnels]
  style RUST fill:#EFF6FF,stroke:#2563EB,color:#1E3A8A`,
  },

  "archive-catat-uang": {
    id: "archive-catat-uang",
    title: "Catat Uang Telegram NLP Bot",
    chart: `flowchart LR
  TG[Telegram Bot] --> NLP[Python NLP]
  NLP --> SHEETS[Google Sheets]
  style NLP fill:#EFF6FF,stroke:#2563EB,color:#1E3A8A`,
  },

  "archive-wotic": {
    id: "archive-wotic",
    title: "Wotic.id Tourism Directory API",
    chart: `flowchart LR
  WEB[Portal UI] --> API[Laravel API]
  API --> DB[(MySQL DB)]
  style API fill:#EFF6FF,stroke:#2563EB,color:#1E3A8A`,
  },

  "archive-stuntguard": {
    id: "archive-stuntguard",
    title: "StuntGuard Clinical Screening Pipeline",
    chart: `flowchart LR
  UI[React Intake] --> API[FastAPI + ML]
  API --> WHO[WHO Fallback]
  style WHO fill:#EFF6FF,stroke:#2563EB,color:#1E3A8A`,
  },
}

export function getMermaidDiagram(id: DiagramId): DiagramEntry {
  return MERMAID_DIAGRAMS[id]
}

/**
 * Normalizes Mermaid's rendered SVG root tag so it scales cleanly inside any
 * responsive container while preserving its intrinsic viewBox aspect ratio.
 */
export function normalizeMermaidSvg(svg: string): string {
  return svg.replace(/<svg\b([^>]*)>/i, (_match, rawAttrs: string) => {
    const cleaned = rawAttrs
      .replace(/\s+width="[^"]*"/gi, "")
      .replace(/\s+height="[^"]*"/gi, "")
      .replace(/\s+style="[^"]*"/gi, "")
      .replace(/\s+preserveAspectRatio="[^"]*"/gi, "")

    return `<svg${cleaned} width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style="max-width:100%;height:100%;display:block">`
  })
}
