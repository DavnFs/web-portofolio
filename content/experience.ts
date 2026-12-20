export interface ExperienceItem {
  id: string
  role: string
  organisation: string
  location: string
  period: string
  summary: string
  points: string[]
  stack: string[]
}

export const experience: ExperienceItem[] = [
  {
    id: "bpr-arto-moro",
    role: "Software Engineer Intern",
    organisation: "PT. BPR Arto Moro",
    location: "Semarang, ID",
    period: "Sep 2026 – Present",
    summary:
      "Developing internal web and mobile applications alongside backend services.",
    points: [
      "Built and maintained internal web application features using Laravel, React, and TypeScript.",
      "Developed mobile application features in Flutter and integrated backend services written in Go.",
      "Collaborated with engineering and IT teams on testing, releases, and day-to-day operational support.",
    ],
    stack: ["Laravel", "React", "TypeScript", "Go", "Flutter"],
  },
  {
    id: "polines-perception",
    role: "Research Assistant — Autonomous Vehicle Perception System",
    organisation: "Politeknik Negeri Semarang",
    location: "Semarang, ID",
    period: "Feb 2026 – Aug 2026",
    summary:
      "Undergraduate thesis research developing real-time edge object detection with uncertainty estimation on a custom 28-class road-safety dataset.",
    points: [
      "Researched and evaluated YOLOv11n architecture modifications using an ASPP-based triple detection head, Feature Pyramid Network (FPN), and Path Aggregation Network (PANet).",
      "Applied Monte Carlo Dropout for epistemic uncertainty estimation on ambiguous or occluded road scenes.",
      "Benchmarked mAP, precision, recall, model size, and end-to-end inference latency directly on an NVIDIA Jetson Orin NX.",
    ],
    stack: [
      "PyTorch",
      "YOLOv11",
      "ASPP",
      "FPN / PANet",
      "Monte Carlo Dropout",
      "Jetson Orin NX",
    ],
  },
  {
    id: "brin-smart-mechatronics",
    role: "Engineering Intern — Smart Mechatronics",
    organisation: "Badan Riset dan Inovasi Nasional (BRIN)",
    location: "Bandung, ID",
    period: "Aug 2025 – Dec 2025",
    summary:
      "Built operator telemetry and goal-dispatch tooling for an autonomous electric vehicle research platform.",
    points: [
      "Built a real-time interactive dashboard for an autonomous electric vehicle, integrating ROS1 Noetic sensor streams (LiDAR, GPS, IMU) into a Flutter operator interface.",
      "Designed a throttled WebSocket data pipeline connecting live vehicle sensor feeds to the UI for deterministic vehicle state monitoring and visualization.",
      "Integrated the cockpit with the autonomous navigation stack to dispatch operator-selected waypoint goal poses within the research test area.",
      "Researched end-to-end autonomous driving models on the nuScenes dataset, exploring multimodal camera-LiDAR fusion through Bird's Eye View (BEV) representations.",
    ],
    stack: ["ROS1 Noetic", "Flutter", "LiDAR", "GPS", "IMU", "WebSockets", "BEV", "nuScenes"],
  },
]
