export interface SkillCluster {
  id: string
  name: string
  description: string
  skills: string[]
}

export const skillClusters: SkillCluster[] = [
  {
    id: "backend-cloud",
    name: "Backend & APIs",
    description: "Service architecture, database modeling, and containerized deployment.",
    skills: ["Go", "FastAPI", "Laravel (PHP)", "Express.js", "PostgreSQL / SQL", "Docker"],
  },
  {
    id: "frontend-mobile",
    name: "Frontend & Mobile",
    description: "Cross-platform mobile apps and typed web interfaces.",
    skills: ["Flutter", "Dart", "Kotlin", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "edge-ai-robotics",
    name: "Edge AI & Robotics",
    description: "Real-time perception, uncertainty estimation, and sensor telemetry.",
    skills: ["PyTorch", "YOLOv11", "ROS1 Noetic", "NVIDIA Jetson", "OpenCV"],
  },
  {
    id: "engineering-qa",
    name: "Engineering & Tooling",
    description: "Version control, testing, embedded protocols, and Linux environments.",
    skills: ["Git", "Linux", "MQTT", "REST APIs", "WebSockets"],
  },
]
