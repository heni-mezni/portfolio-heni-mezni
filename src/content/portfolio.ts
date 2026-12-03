import type { CommunityEvent, Education, Project, SkillGroup } from "@/shared/types";

export const projects: Project[] = [
  {
    slug: "3d-slam-point-lio",
    title: {
      en: "Final Year Project Internship (PFE): 3D SLAM Optimization with Point-LIO and Unitree L2 4D LiDAR",
      fr: "Stage de Projet de Fin d'Études (PFE) : Optimisation du SLAM 3D avec Point-LIO et LiDAR 4D Unitree L2",
    },
    organization: { en: "Novel-Ti, Sfax, Tunisia", fr: "Novel-Ti, Sfax, Tunisie" },
    period: { en: "02/2026 - 06/2026", fr: "02/2026 - 06/2026" },
    image: "/images/projects/point-lio-slam.webp",
    imageAlt: {
      en: "Indoor 3D mapping robot equipped with a LiDAR",
      fr: "Robot de cartographie 3D intérieure équipé d’un LiDAR",
    },
    details: [
      { en: "Design of an indoor 3D mapping system for an agricultural robot in poultry houses.", fr: "Conception d’un système de cartographie 3D intérieure pour un robot agricole dans les poulaillers." },
      { en: "Comparative study of 3D SLAM methods and selection of Point-LIO.", fr: "Étude comparative des méthodes SLAM 3D et sélection de Point-LIO." },
      { en: "Integration of the Unitree L2 4D LiDAR and Point-LIO with ROS 2 on an NVIDIA Jetson Xavier NX.", fr: "Intégration du LiDAR 4D Unitree L2 et de Point-LIO sous ROS 2 sur NVIDIA Jetson Xavier NX." },
      { en: "Optimization of Point-LIO parameters for real-world operating conditions.", fr: "Optimisation des paramètres de Point-LIO pour les conditions réelles d’utilisation." },
    ],
  },
  {
    slug: "smartfleet-dropx",
    title: {
      en: "Smart Fleet Project: Cooperative Multi-Robot Delivery",
      fr: "Projet Flotte Intelligente : Livraison coopérative multi-robots",
    },
    organization: { en: "IEEE TSYP 13 Congress, Tunisia", fr: "Congrès IEEE TSYP 13, Tunisie" },
    period: { en: "12/2025", fr: "12/2025" },
    image: "/images/projects/smartfleet.webp",
    imageAlt: {
      en: "Multi-robot cooperative delivery project",
      fr: "Projet de livraison coopérative multi-robots",
    },
    details: [
      { en: "Implementation of DCCBBA for decentralized mission allocation under ROS 2 (services and actions).", fr: "Implémentation de DCCBBA pour l’allocation décentralisée des missions sous ROS 2 (services et actions)." },
    ],
  },
  {
    slug: "gesture-controlled-robot-arm",
    title: {
      en: "Internship: Development of an Intelligent Gesture-Control System for a Robotic Arm",
      fr: "Stage : Création d’un système intelligent de commande gestuelle d’un bras robotique",
    },
    organization: { en: "Digital Research Center of Sfax, Tunisia", fr: "Centre de Recherche en Numérique de Sfax, Tunisie" },
    period: { en: "06/2025", fr: "06/2025" },
    image: "/images/projects/gesture-robot-arm.webp",
    imageAlt: {
      en: "Gesture-based robotic arm control system",
      fr: "Système de commande gestuelle d’un bras robotique",
    },
    details: [
      { en: "Capture and extraction of 3D arm and hand coordinates using Kinect v1 and MediaPipe.", fr: "Capture et extraction des coordonnées 3D du bras et de la main avec Kinect v1 et MediaPipe." },
      { en: "Integration of an MLP model to map human gestures to joint commands under ROS 2.", fr: "Intégration d’un modèle MLP pour associer les gestes humains aux commandes articulaires sous ROS 2." },
      { en: "Configuration of the URDF/Xacro model and validation by simulation under Gazebo Ignition 6 and RViz2.", fr: "Configuration du modèle URDF/Xacro et validation par simulation sous Gazebo Ignition 6 et RViz2." },
    ],
  },
  {
    slug: "autonomous-robot-q-learning",
    title: {
      en: "End-of-Year Project (PFA): Design of an Autonomous Line-Following Mobile Robot with Q-Learning",
      fr: "Projet de fin d’année (PFA) : Conception d’un robot mobile autonome suiveur de ligne avec Q-Learning",
    },
    organization: {
      en: "National School of Electronics and Telecommunications of Sfax (ENETCOM), Tunisia",
      fr: "École Nationale d'Électronique et des Télécommunications de Sfax (ENETCOM), Tunisie",
    },
    period: { en: "01/2025 - 04/2025", fr: "01/2025 - 04/2025" },
    image: "/images/projects/q-learning-robot.webp",
    imageAlt: {
      en: "Autonomous line-following mobile robot",
      fr: "Robot mobile autonome suiveur de ligne",
    },
    details: [
      { en: "Development of ROS 2 nodes in Python for communication and decision-making.", fr: "Développement de nœuds ROS 2 en Python pour la communication et la prise de décision." },
      { en: "Integration of a Jetson Nano, ESP32, L298N, and motors with a camera for control and visual tracking.", fr: "Intégration de Jetson Nano, ESP32, L298N, moteurs DC et caméra pour le contrôle et le suivi visuel." },
    ],
  },
  {
    slug: "malta-robotics-competition",
    title: {
      en: "International Robotics Competition",
      fr: "Compétition internationale de robotique",
    },
    organization: { en: "IEEE REGION 8 Robot Championship, Malta", fr: "IEEE REGION 8 Robot Championship, Malte" },
    period: { en: "11/2024", fr: "11/2024" },
    image: "/images/projects/malta-competition.webp",
    imageAlt: {
      en: "Teleoperated robot designed for competition missions",
      fr: "Robot télécommandé conçu pour des missions de compétition",
    },
    details: [
      { en: "Design of a teleoperated robot for mission execution; second place in the STEM Award.", fr: "Conception d’un robot télécommandé pour l’exécution de missions, deuxième place dans STEM Award." },
    ],
  },
  {
    slug: "qr-code-computer-vision",
    title: {
      en: "Internship: Development of a QR-Code Acquisition and Detection Microservice",
      fr: "Stage : Développement d’un microservice d’acquisition et de détection de QR Codes",
    },
    organization: { en: "TELNET INCORPORATED, Sfax, Tunisia", fr: "TELNET INCORPORATED, Sfax, Tunisie" },
    period: { en: "07/2024", fr: "07/2024" },
    image: "/images/projects/qr-vision.webp",
    imageAlt: {
      en: "QR-code detection and acquisition microservice",
      fr: "Microservice d’acquisition et de détection de QR Codes",
    },
    details: [
      { en: "Development of a QR-code detection and decoding microservice using OpenCV and pyzbar on Raspberry Pi 4, with YAML configuration and remote administration via SSH.", fr: "Développement d’un microservice de détection et décodage de QR Codes avec OpenCV et pyzbar sur Raspberry Pi 4, avec configuration YAML et administration distante via SSH." },
    ],
  },
];

export const communityEvents: CommunityEvent[] = [
  {
    slug: "national-robotics-competition-achievements",
    title: { en: "National Robotics Competition Achievements", fr: "Distinctions aux compétitions nationales de robotique" },
    photos: [
      { src: "/images/community/robotics-competition-01.jpg", alt: { en: "Heni Mezni working on a small mobile robot during a national robotics competition", fr: "Heni Mezni intervenant sur un petit robot mobile lors d’une compétition nationale de robotique" } },
      { src: "/images/community/robotics-competition-02.jpeg", alt: { en: "Heni Mezni preparing a robot for a RoboCup ENIS competition", fr: "Heni Mezni préparant un robot pour une compétition RoboCup ENIS" } },
    ],
  },
  {
    slug: "tunisia-2056-startup-challenge",
    title: { en: "2nd Place - Tunisia 2056 Startup Challenge", fr: "2ᵉ place - Tunisia 2056 Startup Challenge" },
    photos: [
      { src: "/images/community/tunisia-2056-01.jpg", alt: { en: "Heni Mezni with the Tunisia 2056 Challenge robotics project", fr: "Heni Mezni avec le projet robotique du Tunisia 2056 Challenge" } },
      { src: "/images/community/tunisia-2056-02.jpg", alt: { en: "Presentation of the Tunisia 2056 Challenge robot on stage", fr: "Présentation sur scène du robot du Tunisia 2056 Challenge" } },
    ],
  },
  {
    slug: "ieee-trsyp-competition-manager",
    title: { en: "Competition Manager - IEEE TRSYP 2.0", fr: "Responsable de compétition - IEEE TRSYP 2.0" },
    photos: [
      { src: "/images/community/trsyp-competition-manager-01.jpg", alt: { en: "Heni Mezni speaking on stage at IEEE TRSYP", fr: "Heni Mezni prenant la parole sur scène à l’IEEE TRSYP" } },
      { src: "/images/community/trsyp-competition-manager-02.jpg", alt: { en: "Heni Mezni at the IEEE TRSYP event venue", fr: "Heni Mezni sur le site de l’événement IEEE TRSYP" } },
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  { name: { en: "Programming", fr: "Programmation" }, skills: [
    { en: "Python", fr: "Python" },
    { en: "C++", fr: "C++" },
    { en: "C", fr: "C" },
  ] },
  { name: { en: "Robotics", fr: "Robotique" }, skills: [
    { en: "ROS 2", fr: "ROS 2" },
    { en: "URDF/Xacro", fr: "URDF/Xacro" },
    { en: "Gazebo", fr: "Gazebo" },
    { en: "RViz", fr: "RViz" },
    { en: "SLAM", fr: "SLAM" },
    { en: "Point-LIO", fr: "Point-LIO" },
    { en: "Sensor fusion", fr: "Fusion de capteurs" },
    { en: "Extended Kalman Filter (EKF)", fr: "Filtre de Kalman étendu (EKF)" },
  ] },
  { name: { en: "Artificial Intelligence", fr: "Intelligence artificielle" }, skills: [
    { en: "Machine Learning", fr: "Machine Learning" },
    { en: "Reinforcement Learning (Q-Learning)", fr: "Apprentissage par renforcement (Q-Learning)" },
    { en: "Computer Vision", fr: "Vision par ordinateur" },
  ] },
  { name: { en: "Embedded Systems", fr: "Systèmes embarqués" }, skills: [
    { en: "NVIDIA Jetson (Xavier NX, Nano)", fr: "NVIDIA Jetson (Xavier NX, Nano)" },
    { en: "Raspberry Pi", fr: "Raspberry Pi" },
    { en: "ESP32", fr: "ESP32" },
    { en: "Arduino", fr: "Arduino" },
  ] },
];

export const education: Education[] = [
  {
    degree: {
      en: "Co-constructed Professional Master’s Degree (M2) in Information and Communication Technologies",
      fr: "Master Professionnel Co-Construit M2 en Technologies de l'Information et de la Communication",
    },
    institution: {
      en: "National School of Electronics and Telecommunications of Sfax (ENETCOM)",
      fr: "École Nationale d'Electronique et des Télécommunications de Sfax (ENETCOM)",
    },
    location: { en: "Tunisia", fr: "Tunisie" },
    period: { en: "In progress", fr: "En cours" },
    detail: {
      en: "Specialization: Automotive and Aeronautical Engineering",
      fr: "Spécialité : Ingénierie Automobile et Aéronautique",
    },
  },
  {
    degree: { en: "Engineer in Electronic Systems and Communication Engineering", fr: "Ingénieur en Génie des Systèmes Électroniques et Communication" },
    institution: { en: "ENETCOM", fr: "ENETCOM" },
    location: { en: "Sfax — Tunisia", fr: "Sfax — Tunisie" },
    period: { en: "2023 - 2026", fr: "2023 - 2026" },
    detail: { en: "Specialization: Connected Systems", fr: "Spécialité : Systèmes communicants" },
  },
  {
    degree: { en: "Preparatory Cycle for Engineering Studies", fr: "Cycle préparatoire aux études d’ingénieur" },
    institution: { en: "Faculty of Sciences of Sfax (FSS)", fr: "Faculté des Sciences de Sfax (FSS)" },
    location: { en: "Tunisia", fr: "Tunisie" },
    period: { en: "2021 - 2023", fr: "2021 - 2023" },
    detail: { en: "Success in the National Entrance Examination for Engineering Schools | Specialization: Physics–Chemistry (PC)", fr: "Réussite au Concours National d'Entrée aux Écoles d'Ingénieurs | Spécialité : PC (Physique – Chimie)" },
  },
  {
    degree: { en: "Baccalaureate in Mathematics : with Honors (Good)", fr: "Baccalauréat Mathématiques : Mention Bien" },
    institution: { en: "Pilot High School", fr: "Lycée Pilote" },
    location: { en: "Sfax — Tunisia", fr: "Sfax — Tunisie" },
    period: { en: "2021", fr: "2021" },
  },
];

export const profile = {
  name: "Heni Mezni",
  role: { en: "Engineer in Electronic Systems and Communication Engineering", fr: "Ingénieur en Génie des systèmes électroniques et communication" },
  email: "henimezni01@gmail.com",
  linkedin: "https://www.linkedin.com/in/heni-mezni-/",
  github: "https://github.com/heni-mezni",
  location: { en: "Sfax, Tunisia", fr: "Sfax, Tunisie" },
  photo: "/images/profile/heni-mezni.webp",
};
