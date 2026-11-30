import type { Locale } from "@/shared/types";

export const messages = {
  en: {
    nav: {
      about: "About",
      community: "Community & Events",
      projects: "Projects",
      expertise: "Skills",
      education: "Education",
      contact: "Contact",
      menu: "Open navigation menu",
    },
    theme: { dark: "Switch to dark theme", light: "Switch to light theme" },
    hero: {
      intro: "I bridge hardware and software, integrating embedded systems, robotics, and intelligent connectivity to develop autonomous, smart robotic systems.",
      primary: "Explore projects",
      secondary: "Get in touch",
      photoAlt: "Portrait of Heni Mezni",
    },
    about: {
      eyebrow: "01 / PROFILE",
      title: "Bridging Embedded Systems and Intelligent Robotics.",
      body: "With an engineering background in Electronic Systems and a specialization in Connected Systems, I bridge hardware and software to design embedded solutions, connected systems, and robotic applications, from classical robotics and real-time control to intelligent perception, autonomous navigation, and machine learning.",
      languagesTitle: "Languages",
      languages: ["Arabic · Native", "French · TCF level C1", "English · Advanced", "German · Beginner"],
    },
    system: {
      eyebrow: "ENGINEERING APPROACH",
      title: "When hardware and software unite, innovation happens.",
      items: ["Sense", "Compute", "Perceive", "Decide", "Control"],
    },
    projects: {
      eyebrow: "02 / PROJECTS",
      title: "Intelligent systems built to sense, reason, and act.",
      intro: "Projects span ROS 2, computer vision, and embedded systems, with work in reinforcement learning, robotic-arm control, 3D map construction using modern SLAM approaches, intelligent robotics, autonomous navigation, multi-robot coordination, and robotic-system simulation.",
    },
    community: {
      eyebrow: "03 / COMMUNITY & EVENTS",
      title: "Community & Events",
      intro: "Highlights from robotics competitions, startup challenges, and community leadership.",
    },
    expertise: {
      eyebrow: "04 / SKILLS",
      title: "Skills",
      intro: "The technologies and tools I use to design and develop embedded, connected, and robotic systems.",
    },
    education: {
      eyebrow: "05 / EDUCATION",
      title: "A foundation in connected systems.",
    },
    contact: {
      eyebrow: "06 / CONTACT",
      title: "Learn, progress, and take on challenges",
      body: "For me, every project is an opportunity to grow academically and professionally. I continually improve my skills and am always ready to take on new challenges that push me further.",
      email: "Send an email",
      linkedin: "Connect on LinkedIn",
      github: "View GitHub profile",
      locationLabel: "LOCATION",
    },
    footer: {
      top: "Back to top",
    },
    metadata: {
      title: "Heni Mezni — Engineer in Electronic Systems and Communication Engineering",
      description: "Robotics and embedded systems engineering portfolio: ROS 2, 3D SLAM, LiDAR–IMU fusion, computer vision and autonomous systems.",
    },
  },
  fr: {
    nav: {
      about: "Profil",
      community: "Communauté et événements",
      projects: "Projets",
      expertise: "Compétences",
      education: "Formation",
      contact: "Contact",
      menu: "Ouvrir le menu de navigation",
    },
    theme: { dark: "Activer le thème sombre", light: "Activer le thème clair" },
    hero: {
      intro: "Je fais le lien entre matériel et logiciel en intégrant les systèmes embarqués, la robotique et une connectivité intelligente pour développer des systèmes robotiques autonomes et intelligents.",
      primary: "Découvrir les projets",
      secondary: "Me contacter",
      photoAlt: "Portrait de Heni Mezni",
    },
    about: {
      eyebrow: "01 / PROFIL",
      title: "À la croisée des systèmes embarqués et de la robotique intelligente.",
      body: "Avec une formation d’ingénieur en systèmes électroniques et une spécialisation en systèmes connectés, je fais le lien entre matériel et logiciel pour concevoir des solutions embarquées, des systèmes connectés et des applications robotiques, de la robotique classique et du contrôle en temps réel à la perception intelligente, à la navigation autonome et à l’apprentissage automatique.",
      languagesTitle: "Langues",
      languages: ["Arabe · langue maternelle", "Français · TCF niveau C1", "Anglais · niveau avancé", "Allemand · débutant"],
    },
    system: {
      eyebrow: "APPROCHE D’INGÉNIERIE",
      title: "Quand le matériel et les logiciels s’unissent, l’innovation naît.",
      items: ["Détecter", "Calculer", "Percevoir", "Décider", "Commander"],
    },
    projects: {
      eyebrow: "02 / PROJETS",
      title: "Des systèmes intelligents capables de percevoir, raisonner et agir.",
      intro: "Les projets couvrent ROS 2, la vision par ordinateur et les systèmes embarqués, ainsi que l’apprentissage par renforcement, la commande de bras robotisés, la construction de cartes 3D avec des approches SLAM modernes, la robotique intelligente, la navigation autonome, la coordination multi-robots et la simulation de systèmes robotiques.",
    },
    community: {
      eyebrow: "03 / COMMUNAUTÉ ET ÉVÉNEMENTS",
      title: "Communauté et événements",
      intro: "Quelques temps forts de compétitions robotiques, de défis entrepreneuriaux et d’engagement communautaire.",
    },
    expertise: {
      eyebrow: "04 / COMPÉTENCES",
      title: "Compétences",
      intro: "Les technologies et outils que j’utilise pour concevoir et développer des systèmes embarqués, connectés et robotiques.",
    },
    education: {
      eyebrow: "05 / FORMATION",
      title: "Un socle en systèmes connectés.",
    },
    contact: {
      eyebrow: "06 / CONTACT",
      title: "Apprendre, progresser, relever des défis",
      body: "Pour moi, chaque projet est une opportunité d'évoluer académiquement et professionnellement. J'améliore constamment mes compétences et je suis toujours partant pour de nouveaux défis qui me poussent à aller plus loin.",
      email: "Envoyer un e-mail",
      linkedin: "Me retrouver sur LinkedIn",
      github: "Voir le profil GitHub",
      locationLabel: "LOCALISATION",
    },
    footer: {
      top: "Retour en haut",
    },
    metadata: {
      title: "Heni Mezni — Ingénieur en Génie des systèmes électroniques et communication",
      description: "Portfolio d’ingénierie en robotique et systèmes embarqués : ROS 2, SLAM 3D, fusion LiDAR–IMU, vision par ordinateur et systèmes autonomes.",
    },
  },
} as const;

export function getMessages(locale: Locale) {
  return messages[locale];
}
