import type { CommunityEvent, Project, SkillGroup } from "@/shared/types";

export const projects: Project[] = [
  {
    slug: "3d-slam-point-lio",
    title: { en: "3D SLAM Optimization with Point-LIO and Unitree 4D LiDAR L2", fr: "Optimisation du SLAM 3D avec Point-LIO et le LiDAR 4D Unitree L2" },
    category: { en: "Final-year engineering project", fr: "Projet de fin d’études" },
    organization: { en: "Novel-Ti", fr: "Novel-Ti" },
    period: { en: "Feb–Jun 2026", fr: "Fév.–juin 2026" },
    image: "/images/projects/point-lio-slam.webp",
    imageAlt: {
      en: "A mobile robot mapping a poultry-house aisle with LiDAR",
      fr: "Un robot mobile cartographiant un couloir d’élevage avec un LiDAR",
    },
    summary: {
      en: "Indoor 3D mapping for an agricultural robot in poultry-house environments, with Point-LIO and ROS 2.",
      fr: "Cartographie intérieure 3D pour un robot agricole en poulailler, avec Point-LIO et ROS 2.",
    },
    context: {
      en: "Indoor 3D mapping in poultry-house environments, comparative evaluation of 3D SLAM methods and selection of Point-LIO.",
      fr: "Cartographie intérieure 3D en poulailler, étude comparative des méthodes SLAM 3D et sélection de Point-LIO.",
    },
    approach: [
      { en: "Integration of the Unitree 4D LiDAR L2 and Point-LIO on an NVIDIA Jetson Xavier NX under ROS 2.", fr: "Intégration du LiDAR 4D Unitree L2 et de Point-LIO sur une NVIDIA Jetson Xavier NX sous ROS 2." },
      { en: "Comparative study of 3D SLAM methods and selection of Point-LIO for the mapping system.", fr: "Étude comparative des méthodes SLAM 3D et sélection de Point-LIO pour le système de cartographie." },
      { en: "Point-LIO parameter optimization for real-world use and LiDAR–IMU sensor fusion.", fr: "Optimisation des paramètres de Point-LIO pour les conditions réelles et fusion de capteurs LiDAR–IMU." },
    ],
    outcome: {
      en: "A Point-LIO-based indoor 3D mapping system optimized for real-world agricultural environments.",
      fr: "Un système de cartographie intérieure 3D fondé sur Point-LIO et optimisé pour des environnements agricoles réels.",
    },
    technologies: ["ROS 2", "Point-LIO", "Unitree 4D LiDAR L2", "LiDAR–IMU", "NVIDIA Jetson Xavier NX"],
    featured: true,
        },
  {
    slug: "smartfleet-dropx",
    title: { en: "SmartFleet Challenge: Cooperative Multi-Robot Delivery", fr: "SmartFleet Challenge : livraison coopérative multi-robots" },
    category: { en: "IEEE TSYP 13 Congress", fr: "Congrès IEEE TSYP 13" },
    organization: { en: "IEEE TSYP 13", fr: "IEEE TSYP 13" },
    period: { en: "Dec 2025", fr: "Déc. 2025" },
    image: "/images/projects/smartfleet.webp",
    imageAlt: {
      en: "Autonomous delivery robots coordinating routes across a city",
      fr: "Des robots de livraison autonomes coordonnant leurs itinéraires en ville",
    },
    summary: {
      en: "A distributed multi-robot delivery system with ROS 2 services and actions, DCCBBA mission allocation, and Firebase task injection.",
      fr: "Système distribué de livraison multi-robots avec services et actions ROS 2, allocation des missions par DCCBBA et injection des tâches via Firebase.",
    },
    context: {
      en: "SmartFleet Challenge work on decentralized, distributed multi-robot systems for cooperative delivery.",
      fr: "Travail dans le cadre du SmartFleet Challenge sur les systèmes multi-robots décentralisés et distribués pour la livraison coopérative.",
    },
    approach: [
      { en: "ROS 2 services and actions for decentralized, distributed multi-robot coordination.", fr: "Services et actions ROS 2 pour la coordination décentralisée et distribuée de plusieurs robots." },
      { en: "DCCBBA implementation for decentralized mission allocation.", fr: "Implémentation de DCCBBA pour l’allocation décentralisée des missions." },
      { en: "Firebase integration for task injection into the system.", fr: "Intégration de Firebase pour l’injection des tâches dans le système." },
    ],
    outcome: {
      en: "A decentralized multi-robot delivery system with DCCBBA mission allocation and Firebase-based task injection.",
      fr: "Système décentralisé de livraison multi-robots avec allocation des missions par DCCBBA et injection des tâches via Firebase.",
    },
    technologies: ["Multi-robot systems", "ROS 2 services and actions", "DCCBBA", "Firebase"],
    featured: false,
        },
  {
    slug: "gesture-controlled-robot-arm",
    title: { en: "Gesture-Based Robotic Arm Control", fr: "Commande gestuelle d’un bras robotisé" },
    category: { en: "Robotics & AI internship", fr: "Stage en robotique et IA" },
    organization: { en: "Digital Research Center of Sfax", fr: "Centre de Recherche en Numérique de Sfax" },
    period: { en: "Jul 2025", fr: "Juil. 2025" },
    image: "/images/projects/gesture-robot-arm.webp",
    imageAlt: {
      en: "Hand-landmark tracking controlling a simulated robotic arm",
      fr: "Suivi des points de la main commandant un bras robotisé simulé",
    },
    summary: {
      en: "3D arm and hand gesture-to-joint-command mapping through Kinect v1, MediaPipe, an MLP, and ROS 2 Humble.",
      fr: "Association des gestes 3D du bras et de la main aux commandes articulaires avec Kinect v1, MediaPipe, un MLP et ROS 2 Humble.",
    },
    context: {
      en: "Gesture-based robotic-arm control through the translation of human arm and hand movements into joint commands.",
      fr: "Commande gestuelle d’un bras robotisé par traduction des mouvements du bras et de la main en commandes articulaires.",
    },
    approach: [
      { en: "Kinect v1 and MediaPipe motion capture, with extraction of 3D arm and hand coordinates.", fr: "Capture des mouvements avec Kinect v1 et MediaPipe, et extraction des coordonnées 3D du bras et de la main." },
      { en: "MLP integration for human-gesture mapping to joint commands under ROS 2 Humble.", fr: "Intégration d’un MLP pour l’association des gestes humains aux commandes articulaires sous ROS 2 Humble." },
      { en: "URDF/Xacro model configuration and control-system testing in RViz2 and Gazebo Ignition 6.", fr: "Configuration du modèle URDF/Xacro et tests du système de commande dans RViz2 et Gazebo Ignition 6." },
    ],
    outcome: {
      en: "Validation of the gesture-control model through Gazebo Ignition 6 simulation and RViz2 testing.",
      fr: "Validation du modèle de commande gestuelle par simulation sous Gazebo Ignition 6 et tests dans RViz2.",
    },
    technologies: ["Kinect v1", "MediaPipe", "MLP", "ROS 2 Humble", "URDF/Xacro", "RViz2", "Gazebo Ignition 6"],
    featured: true,
        },
  {
    slug: "autonomous-robot-q-learning",
    title: { en: "Autonomous mobile robot with Q-learning", fr: "Robot mobile autonome avec Q-learning" },
    category: { en: "End-of-year project", fr: "Projet de fin d’année" },
    organization: { en: "ENET’Com", fr: "ENET’Com" },
    period: { en: "Jan–Apr 2025", fr: "Janv.–avr. 2025" },
    image: "/images/projects/q-learning-robot.webp",
    imageAlt: {
      en: "A small mobile robot following a visual path with a learning-based controller",
      fr: "Un petit robot mobile suivant une trajectoire avec une commande par apprentissage",
    },
    summary: {
      en: "An autonomous mobile robot for Q-learning-based path following with a real-time ROS 2 decision loop.",
      fr: "Robot mobile autonome pour le suivi de trajectoire par Q-learning avec une boucle de décision ROS 2 en temps réel.",
    },
    context: {
      en: "End-of-year project on the design and assembly of a Q-learning-based autonomous path-following robot.",
      fr: "Projet de fin d’année consacré à la conception et à l’assemblage d’un robot autonome de suivi de trajectoire par Q-learning.",
    },
    approach: [
      { en: "Custom Python ROS 2 package and node development for communication and real-time decision-making.", fr: "Développement d’un package ROS 2 personnalisé en Python et de nœuds pour la communication et la prise de décision en temps réel." },
      { en: "Q-learning integration and deployment of the navigation logic on an NVIDIA Jetson Nano.", fr: "Intégration du Q-learning et déploiement de la logique de navigation sur une NVIDIA Jetson Nano." },
      { en: "Jetson Nano, ESP32, L298N, DC motor, and Hikvision camera integration for motion control and visual path following.", fr: "Intégration d’une Jetson Nano, d’un ESP32, d’un L298N, de moteurs DC et d’une caméra Hikvision pour le contrôle moteur et le suivi visuel de trajectoire." },
    ],
    outcome: {
      en: "An embedded autonomous robot for real-time, Q-learning-based visual path following.",
      fr: "Robot autonome embarqué pour le suivi visuel de trajectoire en temps réel par Q-learning.",
    },
    technologies: ["Q-learning", "ROS 2", "Python", "NVIDIA Jetson Nano", "ESP32", "L298N", "DC motors", "Hikvision camera"],
    featured: true,
        },
  {
    slug: "malta-robotics-competition",
    title: { en: "IEEE Region 8 Robot Championship", fr: "IEEE Region 8 Robot Championship" },
    category: { en: "International robotics competition · Malta", fr: "Compétition internationale de robotique · Malte" },
    organization: { en: "IEEE Region 8", fr: "IEEE Region 8" },
    period: { en: "Nov 2024", fr: "Nov. 2024" },
    image: "/images/projects/malta-competition.webp",
    imageAlt: {
      en: "A teleoperated competition robot with a second-place medal",
      fr: "Un robot téléopéré en compétition avec une médaille de deuxième place",
    },
    summary: {
      en: "A teleoperated robot for mission-based challenges and second place in the STEM Award.",
      fr: "Robot télécommandé pour des missions et deuxième place au STEM Award.",
    },
    context: {
      en: "Mission-based robotics challenges at the IEEE Region 8 Robot Championship in Malta.",
      fr: "Défis robotiques par missions au championnat IEEE Region 8 à Malte.",
    },
    approach: [
      { en: "Design of a teleoperated robot for competition missions.", fr: "Conception d’un robot télécommandé pour les missions de la compétition." },
    ],
    outcome: {
      en: "Second place in the STEM Award at the IEEE Region 8 Robot Championship.",
      fr: "Deuxième place au STEM Award du championnat de robotique IEEE Region 8.",
    },
    technologies: ["Robotics", "Teleoperation", "Mission-based robot design"],
    featured: false,
        },
  {
    slug: "qr-code-computer-vision",
    title: { en: "QR-Code Detection and Acquisition Microservice", fr: "Microservice de détection et d’acquisition de QR codes" },
    category: { en: "Embedded systems & computer vision internship", fr: "Stage en systèmes embarqués et vision" },
    organization: { en: "TELNET", fr: "TELNET" },
    period: { en: "Jul 2024", fr: "Juil. 2024" },
    image: "/images/projects/qr-vision.webp",
    imageAlt: {
      en: "A Raspberry Pi camera detecting a QR code and passing data to a service",
      fr: "Une caméra Raspberry Pi détectant un QR code et transmettant les données à un service",
    },
    summary: {
      en: "A Raspberry Pi 4 microservice for QR-code detection and decoding, with HTTP/JSON exchange and YAML configuration.",
      fr: "Microservice sur Raspberry Pi 4 pour la détection et le décodage de QR codes, avec échanges HTTP/JSON et configuration YAML.",
    },
    context: {
      en: "QR-code detection and acquisition microservice development for Raspberry Pi 4.",
      fr: "Développement d’un microservice de détection et d’acquisition de QR codes sur Raspberry Pi 4.",
    },
    approach: [
      { en: "QR-code detection and decoding on Raspberry Pi 4 with OpenCV and pyzbar.", fr: "Détection et décodage des QR codes sur Raspberry Pi 4 avec OpenCV et pyzbar." },
      { en: "HTTP/JSON data exchange management and YAML-based service configuration.", fr: "Gestion des échanges de données HTTP/JSON et configuration du service au format YAML." },
      { en: "Remote administration over SSH with MobaXterm.", fr: "Administration à distance par SSH avec MobaXterm." },
    ],
    outcome: {
      en: "A Raspberry Pi 4 microservice combining QR-code detection, decoding, and HTTP/JSON data exchange.",
      fr: "Microservice sur Raspberry Pi 4 réunissant la détection et le décodage des QR codes ainsi que les échanges HTTP/JSON.",
    },
    technologies: ["Raspberry Pi 4", "OpenCV", "pyzbar", "HTTP / JSON", "YAML", "SSH", "MobaXterm"],
    featured: false,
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
    title: { en: "Competition Manager - IEEE TRSYP 2.0", fr: "Responsable des compétitions - IEEE TRSYP 2.0" },
    photos: [
      { src: "/images/community/trsyp-competition-manager-01.jpg", alt: { en: "Heni Mezni speaking on stage at IEEE TRSYP", fr: "Heni Mezni prenant la parole sur scène à l’IEEE TRSYP" } },
      { src: "/images/community/trsyp-competition-manager-02.jpg", alt: { en: "Heni Mezni at the IEEE TRSYP event venue", fr: "Heni Mezni sur le site de l’événement IEEE TRSYP" } },
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  { name: { en: "Programming", fr: "Programmation" }, skills: ["Python", "C++"] },
  { name: { en: "Robotics & middleware", fr: "Robotique et middleware" }, skills: ["ROS 2 (Humble, Dashing)", "URDF / Xacro", "RViz2", "Gazebo Ignition", "rosbag2"] },
  { name: { en: "SLAM, navigation & multi-agent systems", fr: "SLAM, navigation et systèmes multi-agents" }, skills: ["Point-LIO", "3D SLAM", "LiDAR–IMU fusion", "LiDAR-inertial odometry", "EKF", "CBBA / DCCBBA"] },
  { name: { en: "AI & perception", fr: "IA et perception" }, skills: ["Machine Learning", "Reinforcement Learning", "Q-learning", "MLP", "Computer Vision", "OpenCV", "MediaPipe", "pyzbar"] },
  { name: { en: "Embedded systems & sensors", fr: "Systèmes embarqués et capteurs" }, skills: ["NVIDIA Jetson Xavier NX", "NVIDIA Jetson Nano", "Raspberry Pi 4", "ESP32", "Arduino", "Unitree 4D LiDAR L2", "Kinect v1"] },
  { name: { en: "Communication & systems", fr: "Communication et systèmes" }, skills: ["DDS", "YAML", "Flask", "Linux", "SSH"] },
];

export const education = [
  {
    degree: { en: "Engineer in Electronic Systems and Communication Engineering", fr: "Ingénieur en Génie des Systèmes Électroniques et Communication" },
    institution: { en: "ENETCOM", fr: "ENETCOM" },
    location: { en: "Sfax · Tunisia", fr: "Sfax · Tunisie" },
    period: "2023 - 2026",
    detail: { en: "Specialization: Connected Systems", fr: "Spécialité : Systèmes connectés" },
  },
  {
    degree: { en: "Preparatory Cycle for Engineering Studies", fr: "Cycle préparatoire aux études d’ingénieur" },
    institution: { en: "Faculty of Sciences of Sfax (FSS)", fr: "Faculté des Sciences de Sfax (FSS)" },
    location: { en: "Tunisia", fr: "Tunisie" },
    period: "2021 - 2023",
    detail: { en: "Success in the National Entrance Examination for Engineering Schools | Specialization: Physics–Chemistry (PC)", fr: "Réussite au Concours National d'Entrée aux Écoles d'Ingénieurs | Spécialité : PC (Physique – Chimie)" },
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
