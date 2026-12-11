export type SectorIcon = 'security' | 'telecom' | 'energy' | 'erp' | 'cyber';

export interface Sector {
  id: string;
  number: string;
  icon: SectorIcon;
  title: string;
  summary: string;
  description: string;
  points: string[];
}

export const SECTORS: Sector[] = [
  {
    id: 'securite',
    number: '01',
    icon: 'security',
    title: 'Vidéosurveillance & sécurité électronique',
    summary: 'Protéger les sites, les personnes et les flux, 24h/24.',
    description:
      "Vidéosurveillance assistée par IA, contrôle d'accès biométrique et détection d'intrusion pour sites industriels, mines et bâtiments sensibles. Une supervision centralisée pour garder la main sur chaque point d'accès.",
    points: ['Vidéosurveillance IA', "Contrôle d'accès biométrique", "Détection d'intrusion", 'Supervision centralisée'],
  },
  {
    id: 'telecom',
    number: '02',
    icon: 'telecom',
    title: 'Télécoms, réseaux & infrastructures',
    summary: 'Connecter les sites isolés et les réseaux critiques.',
    description:
      'Ingénierie, installation et maintenance de pylônes GSM et de liaisons radio, déploiement de fibre optique et de réseaux industriels robustes, jusqu’à la 5G privée.',
    points: ['Pylônes & sites isolés', 'Fibre optique', 'Réseaux industriels', '5G privée'],
  },
  {
    id: 'energie',
    number: '03',
    icon: 'energy',
    title: 'Énergie solaire & efficacité énergétique',
    summary: "Garantir la continuité de l'alimentation, hors réseau si besoin.",
    description:
      "Solutions hybrides photovoltaïques, stockage sur batteries et monitoring de la consommation pour réduire la facture énergétique et sécuriser vos opérations.",
    points: ['Solaire hybride', 'Stockage batteries', 'Redondance électrique', 'Monitoring énergie'],
  },
  {
    id: 'numerique',
    number: '04',
    icon: 'erp',
    title: 'Solutions numériques & ERP',
    summary: 'Piloter finances et production avec des données fiables.',
    description:
      "Expertise Sage et ERP sur mesure pour le pilotage financier et opérationnel de votre industrie, avec des tableaux de bord en temps réel pour décider plus vite.",
    points: ['Expertise Sage', 'ERP sur mesure', 'Gestion de production', 'Analyses temps réel'],
  },
  {
    id: 'cyber',
    number: '05',
    icon: 'cyber',
    title: 'Cybersécurité & infogérance',
    summary: 'Protéger vos données et externaliser l’exploitation de votre SI.',
    description:
      "Audit de vulnérabilité, protection firewall, surveillance par SOC et infogérance avec maintenance en condition opérationnelle, sur tout le territoire.",
    points: ['Audit de vulnérabilité', 'Protection firewall', 'SOC industriel', 'Infogérance 24/7'],
  },
];
