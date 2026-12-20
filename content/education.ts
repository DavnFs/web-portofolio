export interface Education {
  degree: string
  field: string
  school: string
  location: string
  period: string
  thesis: string
  coursework: string[]
  courses: string[]
}

export const education: Education = {
  degree: "D4 — Bachelor of Applied Technology",
  field: "Computer Engineering",
  school: "Politeknik Negeri Semarang",
  location: "Semarang, ID",
  period: "2022 – 2026",
  thesis:
    "YOLOv11n-based autonomous vehicle perception system on a custom 28-class dataset, pairing an ASPP triple detection head, FPN/PANet neck, and Monte Carlo Dropout uncertainty estimation on NVIDIA Jetson Orin NX.",
  coursework: [
    "Cloud Computing: deployed a Linux VPS on AWS EC2 with multi-domain hosting and reverse proxy configuration.",
    "Techcompfest 2025 Committee: Planning, Design & Documentation Division.",
  ],
  courses: [
    "Software Engineering",
    "Web Development",
    "Mobile App Development",
    "Database Management",
    "Machine Learning",
    "Big Data Processing",
    "IoT Systems",
    "UI/UX Design",
  ],
}

export const languages = [
  { name: "Indonesian", level: "Native" },
  { name: "English", level: "Professional working proficiency (TOEIC 915)" },
]
