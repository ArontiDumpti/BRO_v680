import { Flashcard } from '../types/study';

export const GCP_FLASHCARDS: Flashcard[] = [
  // Cómputo
  {
    id: 'fc-1',
    topicId: 'compute',
    front: '¿Cuándo elegir Cloud Run frente a GKE?',
    back: 'Usa Cloud Run para contenedores HTTP o impulsados por eventos sin estado que necesiten escalar a cero sin gestionar clústeres. Usa GKE cuando necesites orquestación Kubernetes completa, workloads con estado complejos o control fino de red.',
    keyCommand: 'gcloud run deploy mi-app --source . --region us-central1',
  },
  {
    id: 'fc-2',
    topicId: 'compute',
    front: 'Diferencia clave entre App Engine Standard y App Engine Flexible',
    back: 'Standard corre en sandbox, escala en milisegundos y puede bajar a 0 instancias. Flexible corre en contenedores Docker sobre Compute Engine, permite runtimes arbitrarios y mantiene al menos 1 instancia activa.',
  },
  {
    id: 'fc-3',
    topicId: 'compute',
    front: '¿Cómo eliminar el "cold start" en Cloud Run?',
    back: 'Configurando instancias mínimas (--min-instances=1 o superior) para mantener contenedores tibios listos para atender peticiones críticas de baja latencia.',
    keyCommand: 'gcloud run services update mi-api --min-instances=1',
  },
  {
    id: 'fc-4',
    topicId: 'compute',
    front: '¿Qué es GKE Autopilot y cómo se factura?',
    back: 'Es el modo totalmente gestionado de GKE donde Google administra los nodos y la seguridad del clúster. Solo pagas por la CPU, memoria y almacenamiento solicitados por tus pods.',
  },

  // Almacenamiento y Bases de Datos
  {
    id: 'fc-5',
    topicId: 'storage',
    front: 'Las 4 clases de Cloud Storage y su duración mínima',
    back: 'Standard (acceso frecuente, sin mínimo), Nearline (<1 vez/mes, 30 días), Coldline (<1 vez/trimestre, 90 días), Archive (<1 vez/año, 365 días). Todas ofrecen acceso en milisegundos.',
  },
  {
    id: 'fc-6',
    topicId: 'storage',
    front: 'Cloud SQL vs. Cloud Spanner',
    back: 'Cloud SQL es relacional regional gestionada (PostgreSQL, MySQL, SQL Server) con escalado vertical. Cloud Spanner es relacional global con consistencia fuerte externa, escalado horizontal ilimitado y SLA 99.999%.',
  },
  {
    id: 'fc-7',
    topicId: 'storage',
    front: 'Cloud Firestore vs. Cloud Bigtable',
    back: 'Firestore es NoSQL documental serverless ideal para apps web/móviles con sincronización en tiempo real y modo offline. Bigtable es NoSQL columna ancha para >1 TB de series temporales, IoT y baja latencia (<10 ms).',
  },
  {
    id: 'fc-8',
    topicId: 'storage',
    front: '¿Para qué sirve una Signed URL en Cloud Storage?',
    back: 'Concede acceso temporal y acotado (lectura o escritura) a un objeto privado específico para usuarios sin cuenta de Google, sin hacer público el bucket ni exponer claves de Service Account.',
  },

  // Redes
  {
    id: 'fc-9',
    topicId: 'networking',
    front: 'Alcance de VPC, Subred y Máquina Virtual en GCP',
    back: 'VPC = Global. Subred = Regional (abarca todas las zonas de esa región). Instancia de Compute Engine (VM) = Zonal.',
  },
  {
    id: 'fc-10',
    topicId: 'networking',
    front: '¿Para qué sirve Cloud NAT y en qué se diferencia de Private Google Access?',
    back: 'Cloud NAT permite a VMs sin IP pública salir a Internet de forma segura sin aceptar conexiones entrantes. Private Google Access solo da acceso privado a las APIs y servicios de Google sin pasar por Internet público.',
  },
  {
    id: 'fc-11',
    topicId: 'networking',
    front: 'Cloud Armor vs. Cloud CDN',
    back: 'Cloud Armor protege contra ataques DDoS y actúa como WAF (reglas OWASP, geobloqueo). Cloud CDN cachea contenido en el borde global de Google para bajar latencia y costos de salida.',
  },
  {
    id: 'fc-12',
    topicId: 'networking',
    front: '¿Cómo se conecta Cloud Run a una IP privada dentro de tu VPC?',
    back: 'Usando Direct VPC Egress (opción recomendada de mayor rendimiento) o un Serverless VPC Access Connector en la misma región.',
  },

  // Seguridad
  {
    id: 'fc-13',
    topicId: 'security',
    front: '¿Por qué evitar claves JSON descargadas de Service Accounts?',
    back: 'Son credenciales de larga duración difíciles de rotar y muy propensas a filtrarse en repositorios. En GCP usa Service Accounts adjuntas al recurso (ADC) y fuera de GCP usa Workload Identity Federation.',
  },
  {
    id: 'fc-14',
    topicId: 'security',
    front: 'Secret Manager vs. Cloud KMS',
    back: 'Secret Manager guarda secretos (API keys, contraseñas, certificados) con versionado. Cloud KMS gestiona claves criptográficas (CMEK) para cifrar y descifrar datos.',
  },
  {
    id: 'fc-15',
    topicId: 'security',
    front: '¿Qué hace Identity-Aware Proxy (IAP)?',
    back: 'Implementa seguridad Zero Trust (BeyondCorp) autenticando la identidad y el contexto de cada usuario antes de permitir acceso HTTPS o túneles SSH a apps internas, eliminando la necesidad de una VPN tradicional.',
  },
  {
    id: 'fc-16',
    topicId: 'security',
    front: 'Regla de herencia de políticas IAM en GCP',
    back: 'Las políticas ALLOW se heredan hacia abajo (Organización → Carpeta → Proyecto → Recurso) y son estrictamente aditivas: un hijo no puede revocar un permiso ALLOW concedido en un ancestro.',
  },

  // Mensajería y Eventos
  {
    id: 'fc-17',
    topicId: 'messaging',
    front: 'Pub/Sub vs. Cloud Tasks',
    back: 'Pub/Sub desacopla publicadores y suscriptores (muchos-a-muchos, fan-out, el emisor no conoce al receptor). Cloud Tasks gestiona ejecución explícita hacia un destino con control estricto de tasa (rate limiting) y programación.',
  },
  {
    id: 'fc-18',
    topicId: 'messaging',
    front: '¿Por qué los consumidores de Pub/Sub deben ser idempotentes?',
    back: 'Porque Pub/Sub garantiza entrega "at-least-once" (al menos una vez) por defecto; si el ACK se retrasa, un mismo mensaje puede entregarse más de una vez sin causar efectos duplicados si el código es idempotente.',
  },
  {
    id: 'fc-19',
    topicId: 'messaging',
    front: 'Eventarc vs. Cloud Workflows',
    back: 'Eventarc enruta eventos de servicios GCP en formato CloudEvents hacia Cloud Run/Functions (coreografía). Workflows orquesta paso a paso llamadas entre múltiples APIs con estado, condicionales y reintentos (orquestación).',
  },
  {
    id: 'fc-20',
    topicId: 'messaging',
    front: '¿Para qué sirve un Dead-Letter Topic en Pub/Sub?',
    back: 'Captura automáticamente mensajes que fallaron repetidamente tras alcanzar el límite de reintentos, evitando que bloqueen la suscripción y permitiendo depurarlos por separado.',
  },

  // DevOps y Observabilidad
  {
    id: 'fc-21',
    topicId: 'devops',
    front: 'Trío CI/CD nativo en Google Cloud',
    back: 'Cloud Build (compila, prueba y construye contenedores) → Artifact Registry (almacena imágenes y paquetes privados) → Cloud Deploy (promueve lanzamientos entre Dev, Staging y Prod con aprobaciones y rollback).',
    keyCommand: 'gcloud builds submit --config cloudbuild.yaml',
  },
  {
    id: 'fc-22',
    topicId: 'devops',
    front: 'Cloud Trace vs. Cloud Profiler',
    back: 'Cloud Trace mide latencia distribuida por solicitud (spans entre microservicios y BD). Cloud Profiler analiza continuamente el consumo de CPU y memoria por función en producción con sobrecarga mínima.',
  },
  {
    id: 'fc-23',
    topicId: 'devops',
    front: '¿Cómo enviar logs estructurados desde Cloud Run?',
    back: 'Imprimiendo objetos JSON en una sola línea hacia stdout/stderr con el campo "severity" (INFO, WARNING, ERROR). Cloud Logging los captura e indexa automáticamente.',
  },
  {
    id: 'fc-24',
    topicId: 'devops',
    front: '¿Para qué sirven los Log Sinks en Cloud Logging?',
    back: 'Enrutan automáticamente logs filtrados hacia destinos externos: Cloud Storage (retención económica a años), BigQuery (consultas analíticas SQL) o Pub/Sub (integración en tiempo real con herramientas SIEM).',
  },
];
