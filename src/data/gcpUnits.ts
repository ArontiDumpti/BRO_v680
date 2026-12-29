import { StudyUnit, UnitId } from '../types/study';

export const GCP_UNITS: StudyUnit[] = [
  {
    id: 'unit-1',
    numberLabel: '1ra Unidad',
    ribbonLabel: '01 · 1RA UNIDAD',
    title: 'Fundamentos, Virtualización y Ubuntu IaaS',
    subtitle: 'Cloud Computing · Hipervisores · KVM/Ubuntu · VPC e IAM',
    description:
      'Domina 68 preguntas de opción múltiple y 15 ejercicios de completar espacios: fundamentos Cloud, jerarquía GCP, redes VPC, IAM, virtualización con hipervisores KVM y comandos Linux Ubuntu IaaS.',
    topicIds: ['fundamentos', 'virtualizacion', 'networking', 'security'],
    mascotMood: 'hero',
    hasCalculations: true,
    accentHex: '#3B82F6',
    secondaryHex: '#38BDF8',
    gradientFrom: '#081226',
    gradientVia: '#112954',
    gradientTo: '#0A1C3A',
    ribbonBgClass: 'bg-[#3B82F6]',
    accentBgClass: 'bg-[#3B82F6]',
    accentTextClass: 'text-[#60A5FA]',
    accentSoftClass: 'bg-[#3B82F6]/15',
    barClass: 'bg-[#3B82F6]',
  },
  {
    id: 'unit-2',
    numberLabel: '2da Unidad',
    ribbonLabel: '02 · 2DA UNIDAD',
    title: 'Cómputo, Contenedores y Cálculos',
    subtitle: 'VMs vs. Contenedores · Cloud Run · App Engine · GKE · Linux',
    description:
      'Entrena con 68 preguntas de opción múltiple (Compute Engine, App Engine, Vercel, Cloud Run, Docker, GKE, SRE y Linux) más 20 ejercicios de completar espacios y cálculo técnico.',
    topicIds: ['compute'],
    mascotMood: 'study',
    hasCalculations: true,
    accentHex: '#EF4444',
    secondaryHex: '#F59E0B',
    gradientFrom: '#1C090C',
    gradientVia: '#3F1218',
    gradientTo: '#2A1808',
    ribbonBgClass: 'bg-[#EF4444]',
    accentBgClass: 'bg-[#EF4444]',
    accentTextClass: 'text-[#F87171]',
    accentSoftClass: 'bg-[#EF4444]/15',
    barClass: 'bg-[#EF4444]',
  },
  {
    id: 'unit-3',
    numberLabel: '3ra Unidad',
    ribbonLabel: '03 · 3RA UNIDAD',
    title: 'Datos, Eventos y DevOps',
    subtitle: 'Storage · Bases de Datos · Pub/Sub · CI/CD y Observabilidad',
    description:
      'Domina 64 preguntas sobre Cloud Storage, Cloud SQL, Spanner, Firestore, Bigtable, BigQuery, Pub/Sub, Workflows, Cloud Build, Artifact Registry, Binary Authorization y Observabilidad.',
    topicIds: ['storage', 'messaging', 'devops'],
    mascotMood: 'celebrate',
    hasCalculations: false,
    accentHex: '#10B981',
    secondaryHex: '#34D399',
    gradientFrom: '#061A14',
    gradientVia: '#0C3527',
    gradientTo: '#0A221C',
    ribbonBgClass: 'bg-[#10B981]',
    accentBgClass: 'bg-[#10B981]',
    accentTextClass: 'text-[#34D399]',
    accentSoftClass: 'bg-[#10B981]/15',
    barClass: 'bg-[#10B981]',
  },
];

export function getUnitById(id: UnitId): StudyUnit {
  return GCP_UNITS.find((u) => u.id === id) ?? GCP_UNITS[0];
}
