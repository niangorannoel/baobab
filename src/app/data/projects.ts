export interface Project {
  title: string;
  category: string;
  year: string;
  desc: string;
  tags: string[];
  hue: string;
}

export const PROJECTS: Project[] = [
  {
    title: 'Projet Yamoussoukro',
    category: 'Infrastructure & sécurité',
    year: '2023',
    desc: "Déploiement complet d'une infrastructure sécurisée pour un site industriel majeur.",
    tags: ['Vidéosurveillance', 'Pose de pylônes', 'Interconnexion de sites'],
    hue: '#d56c38',
  },
  {
    title: 'Projet TIETTO Minerals',
    category: 'Mines & télécoms',
    year: '2023',
    desc: "Mise en place de l'infrastructure de communication pour un site d'extraction minière.",
    tags: ['Pylônes', 'Configuration radio', 'Infrastructure IT'],
    hue: '#c5a059',
  },
  {
    title: 'DataCenter Baobab',
    category: 'Infrastructure IT',
    year: '2023',
    desc: 'Conception et réalisation d’un centre de données avec refroidissement passif.',
    tags: ['Architecture', 'Refroidissement passif', 'Supervision'],
    hue: '#1a1a1a',
  },
  {
    title: 'Agro-Connect 5G',
    category: 'Télécommunications',
    year: '2024',
    desc: 'Réseau privé 5G pour optimiser les récoltes grâce à des capteurs IoT en temps réel.',
    tags: ['5G privée', 'IoT', 'Temps réel'],
    hue: '#8a6a3a',
  },
];
