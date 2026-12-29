import { Question } from '../types/study';

export const UNIT3_EXTRA_QUESTIONS: Question[] = [
  // ==================== ALMACENAMIENTO Y BASES DE DATOS (14 nuevas -> 22 total) ====================
  {
    id: 'stor-9',
    topicId: 'storage',
    difficulty: 'Esencial',
    prompt:
      'En Cloud Storage, ¿cuál es el período mínimo de retención facturable (minimum storage duration) para las clases Nearline, Coldline y Archive respectivamente?',
    options: [
      'Nearline: 30 días · Coldline: 90 días · Archive: 365 días.',
      'Nearline: 7 días · Coldline: 30 días · Archive: 90 días.',
      'Nearline: 90 días · Coldline: 180 días · Archive: 730 días.',
      'Ninguna clase de Cloud Storage tiene período mínimo de facturación.',
    ],
    correctIndex: 0,
    explanation:
      'Standard no tiene permanencia mínima. Nearline cobra mínimo 30 días (acceso <1 vez al mes), Coldline 90 días (trimestral) y Archive 365 días (anual).',
    examTip:
      'Memoriza la escalera de Cloud Storage: Standard (0d) → Nearline (30d) → Coldline (90d) → Archive (365d). Todas ofrecen milisegundos de latencia al primer byte.',
    serviceRef: 'Cloud Storage Classes',
  },
  {
    id: 'stor-10',
    topicId: 'storage',
    difficulty: 'Intermedio',
    prompt:
      'Una normativa financiera exige que los comprobantes PDF guardados en un bucket de Cloud Storage NO puedan borrarse ni sobreescribirse por nadie (ni siquiera por el propietario del proyecto) durante 5 años (modelo WORM). ¿Qué funcionalidad debes configurar?',
    options: [
      'Una política de retención bloqueada (Retention Policy con Bucket Lock).',
      'Desactivar IAM en el bucket.',
      'Cambiar la clase del bucket a Standard.',
      'Usar URLs firmadas sin fecha de expiración.',
    ],
    correctIndex: 0,
    explanation:
      'Bucket Lock bloquea irreversiblemente la Retention Policy del bucket, cumpliendo requisitos regulatorios WORM (Write-Once-Read-Many) para auditorías financieras y legales.',
    examTip:
      'Cumplimiento WORM (inmutable sin que ni el Owner pueda borrar antes de X años) = Cloud Storage Retention Policy + **Bucket Lock**.',
    serviceRef: 'Cloud Storage Bucket Lock',
  },
  {
    id: 'stor-11',
    topicId: 'storage',
    difficulty: 'Esencial',
    prompt:
      'Para simplificar el control de acceso en un bucket de Cloud Storage y evitar conflictos entre listas antiguas de permisos por objeto (ACLs) y políticas modernas de IAM, ¿qué configuración recomienda Google Cloud?',
    options: [
      'Habilitar Uniform Bucket-Level Access (Acceso uniforme a nivel de bucket).',
      'Configurar ACLs públicas en cada archivo individual.',
      'Guardar las credenciales dentro de los metadatos de cada objeto.',
      'Duplicar todos los archivos en dos proyectos distintos.',
    ],
    correctIndex: 0,
    explanation:
      'Uniform Bucket-Level Access deshabilita las ACLs heredadas por objeto y centraliza el 100 % de la autorización exclusivamente mediante Cloud IAM (y IAM Conditions).',
    examTip:
      'Control de acceso consistente y seguro en Cloud Storage = **Uniform Bucket-Level Access**.',
    serviceRef: 'Cloud Storage IAM',
  },
  {
    id: 'stor-12',
    topicId: 'storage',
    difficulty: 'Intermedio',
    prompt:
      'Un sistema bancario guarda el saldo de cada cuenta en una fila distinta de Cloud Bigtable. Durante una transferencia, se debita la cuenta A y ocurre un fallo antes de acreditar la cuenta B. ¿Por qué Bigtable NO revierte automáticamente el débito?',
    options: [
      'Porque Cloud Bigtable solo garantiza atomicidad a nivel de fila única (single-row atomicity), no transacciones ACID multi-fila.',
      'Porque Bigtable solo almacena archivos binarios de video.',
      'Porque Bigtable no permite actualizar valores numéricos.',
      'Porque Bigtable borra todas las filas cuando hay un error de red.',
    ],
    correctIndex: 0,
    explanation:
      'Bigtable está optimizado para ingesta masiva y latencia <10 ms sacrificando transacciones multi-fila; para transferencias ACID entre múltiples cuentas se requiere Cloud SQL o Cloud Spanner.',
    examTip:
      'Pregunta real de examen: Bigtable = atomicidad únicamente a nivel de **una sola fila** (single-row). Transacciones ACID globales multi-fila = Cloud Spanner.',
    serviceRef: 'Cloud Bigtable Atomicity',
  },
  {
    id: 'stor-13',
    topicId: 'storage',
    difficulty: 'Avanzado',
    prompt:
      'Al diseñar el esquema de claves de fila (row keys) en Cloud Bigtable para millones de eventos de sensores IoT, ¿por qué debes EVITAR usar un timestamp secuencial creciente al inicio de la row key?',
    options: [
      'Porque concentraría todas las escrituras recientes en un único nodo (hotspotting), desaprovechando el escalado horizontal del clúster.',
      'Porque Bigtable prohíbe caracteres numéricos en las claves.',
      'Porque duplicaría automáticamente el tamaño del disco duro.',
      'Porque impediría leer los datos desde Python.',
    ],
    correctIndex: 0,
    explanation:
      'Bigtable ordena lexicográficamente las filas por row key y las divide en tablets entre nodos. Si todas las claves nuevas empiezan con el timestamp actual, todo el tráfico cae sobre un solo nodo (hotspot).',
    examTip:
      'Evitar hotspotting en Bigtable: pon primero un identificador distribuido (`sensor_id#reverse_timestamp`), nunca un timestamp monotónico puro al inicio.',
    serviceRef: 'Bigtable Row Key Design',
  },
  {
    id: 'stor-14',
    topicId: 'storage',
    difficulty: 'Intermedio',
    prompt:
      'Tu aplicación en Cloud Run y Compute Engine necesita conectarse de forma cifrada y autenticada por IAM a una instancia de Cloud SQL sin gestionar certificados SSL manualmente ni autorizar rangos de IP abiertos (`0.0.0.0/0`). ¿Qué componente oficial de Google Cloud facilita esta conexión?',
    options: [
      'Cloud SQL Auth Proxy (o el conector nativo de Cloud SQL en Cloud Run).',
      'Cloud CDN.',
      'Cloud Scheduler.',
      'Cloud Armor.',
    ],
    correctIndex: 0,
    explanation:
      'Cloud SQL Auth Proxy establece un túnel cifrado TLS 1.3 automático autenticado mediante IAM/Service Accounts, eliminando listas manuales de IPs autorizadas y rotación manual de certificados.',
    examTip:
      'Conexión segura a Cloud SQL sin gestionar SSL ni whitelists de IP = **Cloud SQL Auth Proxy**.',
    serviceRef: 'Cloud SQL Auth Proxy',
  },
  {
    id: 'stor-15',
    topicId: 'storage',
    difficulty: 'Intermedio',
    prompt:
      'En Cloud SQL, ¿cuál es la diferencia clave entre habilitar Alta Disponibilidad (HA) con una instancia Standby y crear una Réplica de Lectura (Read Replica)?',
    options: [
      'La instancia Standby de HA usa replicación síncrona para failover automático ante fallos zonales (no atiende lecturas), mientras la Read Replica usa replicación asíncrona para descargar tráfico de consultas de lectura.',
      'La Read Replica reemplaza automáticamente a la primaria con cero pérdida de datos en 1 milisegundo.',
      'La instancia Standby atiende el 100 % de las consultas de reportes analíticos.',
      'Ambas funcionalidades son idénticas y tienen el mismo propósito.',
    ],
    correctIndex: 0,
    explanation:
      'HA (Standby en otra zona) protege contra caídas zonales con conmutación automática y replicación síncrona; Read Replicas escalan el rendimiento de lecturas (y reportes) de forma asíncrona.',
    examTip:
      'Disponibilidad/failover zonal en Cloud SQL = HA Standby (síncrono). Escalar lecturas pesadas = Read Replicas (asíncrono).',
    serviceRef: 'Cloud SQL HA vs Read Replicas',
  },
  {
    id: 'stor-16',
    topicId: 'storage',
    difficulty: 'Intermedio',
    prompt:
      'Al crear un bucket en Cloud Storage para almacenar archivos estáticos consumidos por usuarios en todo un continente con redundancia automática entre múltiples ubicaciones geográficas, ¿qué tipo de ubicación (Location Type) debes seleccionar?',
    options: [
      'Multi-region (o Dual-region si necesitas dos regiones específicas con turbo replicación).',
      'Zonal única no redundante.',
      'Local SSD temporal.',
      'Subred privada VPC.',
    ],
    correctIndex: 0,
    explanation:
      'Cloud Storage ofrece tres tipos de ubicación: Region (menor costo y latencia junto a cómputo en una región), Dual-region (dos regiones elegidas con RPO bajo) y Multi-region (alta disponibilidad geo-redundante a escala continental).',
    examTip:
      'Cómputo en 1 región (ej. BigQuery/GKE en us-central1) = bucket Regional. Usuarios globales/continentales = Multi-region. Dos regiones exactas por DR = Dual-region.',
    serviceRef: 'Cloud Storage Location Types',
  },
  {
    id: 'stor-17',
    topicId: 'storage',
    difficulty: 'Intermedio',
    prompt:
      'Varios Pods de GKE y máquinas virtuales de Compute Engine necesitan montar simultáneamente el MISMO sistema de archivos compartido compatible con POSIX/NFS en modo lectura-escritura (`ReadWriteMany`). ¿Qué servicio de GCP proporciona almacenamiento de archivos administrado?',
    options: [
      'Cloud Filestore.',
      'Local SSD.',
      'Cloud Bigtable.',
      'Cloud Pub/Sub.',
    ],
    correctIndex: 0,
    explanation:
      'Cloud Filestore ofrece servidores de archivos NFS totalmente administrados con interfaz POSIX compartida para múltiples VMs o Pods simultáneos.',
    examTip:
      'Bloques (1 VM) = Persistent Disk. Objetos (HTTP/APIs) = Cloud Storage. Archivos compartidos NFS (`ReadWriteMany`) = **Cloud Filestore**.',
    serviceRef: 'Cloud Filestore',
  },
  {
    id: 'stor-18',
    topicId: 'storage',
    difficulty: 'Esencial',
    prompt:
      'Tu equipo de analítica necesita ejecutar consultas SQL ad-hoc sobre 50 TB de historial de ventas diarios sin aprovisionar servidores ni gestionar índices, pagando por los bytes escaneados o capacidad de slots. ¿Qué data warehouse serverless de GCP corresponde?',
    options: [
      'BigQuery.',
      'Cloud SQL.',
      'Memorystore.',
      'Cloud Firestore.',
    ],
    correctIndex: 0,
    explanation:
      'BigQuery es el almacén de datos analítico (OLAP) serverless de escala petabyte de Google Cloud, con almacenamiento columnar y SQL estándar.',
    examTip:
      'Analítica OLAP / SQL sobre terabytes o petabytes sin administrar clústeres = **BigQuery**.',
    serviceRef: 'BigQuery',
  },
  {
    id: 'stor-19',
    topicId: 'storage',
    difficulty: 'Intermedio',
    prompt:
      'Las consultas diarias sobre una tabla de 10 TB en BigQuery resultan costosas porque cada consulta escanea la tabla completa aunque solo filtre por la columna `fecha_venta` de los últimos 7 días. ¿Qué dos optimizaciones reducen drásticamente los bytes escaneados y el costo?',
    options: [
      'Particionar la tabla por `fecha_venta` (Partitioning) y agruparla (Clustering) por columnas frecuentemente filtradas, evitando `SELECT *`.',
      'Convertir la tabla en archivos CSV sin comprimir dentro de una VM.',
      'Usar `SELECT *` en todas las vistas para que BigQuery cachee toda la tabla.',
      'Mover el data warehouse a Memorystore.',
    ],
    correctIndex: 0,
    explanation:
      'El particionamiento por fecha permite a BigQuery podar (ignorar) particiones fuera del rango filtrado, el clustering ordena bloques internos y elegir solo columnas necesarias aprovecha el formato columnar.',
    examTip:
      'Reducir costos de consulta en BigQuery = Partitioning (fecha/entero) + Clustering + evitar `SELECT *`.',
    serviceRef: 'Optimización BigQuery',
  },
  {
    id: 'stor-20',
    topicId: 'storage',
    difficulty: 'Avanzado',
    prompt:
      '¿Qué tecnología física de sincronización global de relojes (combinando relojes atómicos y GPS en los centros de datos de Google) permite a Cloud Spanner ofrecer consistencia fuerte externa (external consistency) a escala mundial?',
    options: [
      'TrueTime API.',
      'NTP público de Internet.',
      'Cron distribuido.',
      'Cloud DNS Anycast.',
    ],
    correctIndex: 0,
    explanation:
      'TrueTime acota la incertidumbre de tiempo entre centros de datos en unos pocos milisegundos, habilitando marcas temporales globales ordenables para transacciones ACID multi-región en Spanner.',
    examTip:
      'Consistencia fuerte global en Cloud Spanner = **TrueTime** (relojes atómicos + GPS).',
    serviceRef: 'Cloud Spanner TrueTime',
  },
  {
    id: 'stor-21',
    topicId: 'storage',
    difficulty: 'Intermedio',
    prompt:
      'Tu organización necesita migrar 80 TB de archivos históricos desde su centro de datos on-premises hacia Cloud Storage, pero su enlace corporativo a Internet es de solo 50 Mbps (tardaría varios meses por red). ¿Qué opción de Google Cloud acelera la transferencia?',
    options: [
      'Transfer Appliance (dispositivo físico cifrado de alta capacidad enviado por Google para cargar datos localmente y devolverlo por mensajería).',
      'Subir los archivos uno por uno desde Cloud Shell.',
      'Copiarlos por correo electrónico en bloques de 25 MB.',
      'Usar Cloud Functions con timeout de 60 segundos.',
    ],
    correctIndex: 0,
    explanation:
      'Cuando el volumen de datos es enorme (>10–20 TB) y el ancho de banda limitado hace inviable la carga en línea (Storage Transfer Service), Transfer Appliance permite migración offline segura.',
    examTip:
      'Migración masiva en línea (S3/Azure/on-prem con buen enlace) = Storage Transfer Service. Migración masiva con enlace lento (>20 TB) = **Transfer Appliance**.',
    serviceRef: 'Transfer Appliance',
  },
  {
    id: 'stor-22',
    topicId: 'storage',
    difficulty: 'Intermedio',
    prompt:
      'En Cloud Firestore, ¿cómo puedes proteger un bucket o base de datos frente a borrados accidentales de documentos/objetos en Cloud Storage? Específicamente en Cloud Storage, ¿qué característica guarda copias anteriores cada vez que un objeto se sobrescribe o elimina?',
    options: [
      'Object Versioning (Control de versiones de objetos) complementado con Soft Delete.',
      'Signed URLs temporales.',
      'Cloud Armor.',
      'Cloud Load Balancing.',
    ],
    correctIndex: 0,
    explanation:
      'Object Versioning conserva versiones no actuales (noncurrent) de los objetos cuando son modificados o eliminados, permitiendo restaurarlos y combinarlos con reglas de Lifecycle para limpiar versiones antiguas.',
    examTip:
      'Recuperar versiones previas sobrescritas en Cloud Storage = **Object Versioning** (y combinarlo con Lifecycle para no inflar costos).',
    serviceRef: 'Cloud Storage Object Versioning',
  },

  // ==================== MENSAJERÍA, EVENTOS Y MICROSERVICIOS (13 nuevas -> 21 total) ====================
  {
    id: 'msg-9',
    topicId: 'messaging',
    difficulty: 'Esencial',
    prompt:
      'En Cloud Pub/Sub, ¿cuál es la diferencia operativa entre una suscripción tipo Pull y una suscripción tipo Push?',
    options: [
      'En Pull el suscriptor solicita activamente los mensajes mediante la API de Pub/Sub; en Push Pub/Sub envía automáticamente cada mensaje mediante una petición HTTP POST hacia un endpoint (como Cloud Run).',
      'Pull solo funciona con Java y Push solo funciona con Python.',
      'Push almacena los mensajes en disco local sin usar HTTP.',
      'Pull entrega los mensajes únicamente una vez al mes.',
    ],
    correctIndex: 0,
    explanation:
      'Las suscripciones Pull son ideales para workers/Dataflow que controlan su propio ritmo de consumo; las suscripciones Push entregan eventos en tiempo real hacia webhooks HTTPS (como Cloud Run o App Engine).',
    examTip:
      'Worker procesando a su ritmo / alto volumen = Pull. Disparar un endpoint HTTPS serverless (Cloud Run) automáticamente = Push.',
    serviceRef: 'Pub/Sub Push vs Pull',
  },
  {
    id: 'msg-10',
    topicId: 'messaging',
    difficulty: 'Intermedio',
    prompt:
      'Tu microservicio consumidor de Pub/Sub recibe eventos de facturación y, debido a la garantía estándar de entrega "al menos una vez" (at-least-once), ocasionalmente llega un mensaje duplicado. ¿Cómo debe diseñarse el consumidor para evitar cobrar dos veces al cliente?',
    options: [
      'Implementar procesamiento idempotente verificando un identificador único de transacción (idempotency key) antes de aplicar el cargo (y opcionalmente habilitar Exactly-Once Delivery en suscripciones Pull).',
      'Ignorar la mitad de los mensajes al azar.',
      'Reiniciar el servidor cada vez que llega un mensaje.',
      'Desactivar los acuses de recibo (ack) en Pub/Sub.',
    ],
    correctIndex: 0,
    explanation:
      'En sistemas distribuidos orientados a eventos, la idempotencia garantiza que procesar el mismo evento dos veces produce exactamente el mismo estado final sin efectos secundarios duplicados.',
    examTip:
      'Ante entrega at-least-once en Pub/Sub, la respuesta arquitectónica siempre incluye **consumidores idempotentes** (deduplicación por ID).',
    serviceRef: 'Pub/Sub Idempotencia',
  },
  {
    id: 'msg-11',
    topicId: 'messaging',
    difficulty: 'Intermedio',
    prompt:
      'En Pub/Sub, si un suscriptor recibe un mensaje pero NO envía el acuse de recibo (`ack`) antes de que expire el `ackDeadline` (por defecto 10 segundos), ¿qué hace Pub/Sub?',
    options: [
      'Asume que el procesamiento falló y vuelve a entregar el mensaje a otro suscriptor disponible (o al mismo más tarde).',
      'Elimina permanentemente el tópico completo.',
      'Apaga el servicio de Cloud Run que lo recibió.',
      'Marca el mensaje como entregado con éxito y lo borra de inmediato.',
    ],
    correctIndex: 0,
    explanation:
      'El mecanismo de `ackDeadline` asegura confiabilidad: si un worker se cae a mitad del trabajo, Pub/Sub reintenta la entrega al vencer el plazo (que puede extenderse hasta 600 s).',
    examTip:
      'Sin `ack` antes del `ackDeadline` -> Pub/Sub reentrega el mensaje automáticamente (y tras N fallos puede enviarlo a un Dead Letter Topic).',
    serviceRef: 'Pub/Sub Ack Deadline',
  },
  {
    id: 'msg-12',
    topicId: 'messaging',
    difficulty: 'Intermedio',
    prompt:
      'Un bug en tu consumidor de Pub/Sub procesó mal los eventos de las últimas 3 horas. Ya corregiste y desplegaste el parche, y necesitas reprocesar todos los mensajes de esas últimas 3 horas desde la misma suscripción. ¿Qué funcionalidad de Pub/Sub permite retroceder el cursor?',
    options: [
      'Message Retention + `Seek` (retroceder a un timestamp o a un Snapshot previo).',
      'Borrar la suscripción y crear una nueva (pierde mensajes antiguos).',
      'Reiniciar Cloud DNS.',
      'Activar Cloud CDN sobre el tópico.',
    ],
    correctIndex: 0,
    explanation:
      'Si habilitas retención de mensajes confirmados (`retain_acked_messages`) o creas Snapshots, `Seek` te permite rebobinar la suscripción a un punto en el tiempo para reprocesar eventos.',
    examTip:
      'Reprocesar mensajes ya confirmados en Pub/Sub = **Seek** (por timestamp o Snapshot) con retención habilitada.',
    serviceRef: 'Pub/Sub Seek & Snapshots',
  },
  {
    id: 'msg-13',
    topicId: 'messaging',
    difficulty: 'Intermedio',
    prompt:
      'Necesitas asegurar que todos los eventos de cambio de estado de un mismo pedido (`order-123`) se entreguen estrictamente en el orden en que fueron publicados en Pub/Sub. ¿Qué debes configurar?',
    options: [
      'Asignar el mismo `orderingKey` (ej. `order-123`) al publicar y habilitar Message Ordering en la suscripción (publicando en un endpoint regional).',
      'Usar múltiples tópicos distintos sin claves.',
      'Desactivar los reintentos en la suscripción.',
      'Usar Cloud Scheduler cada segundo.',
    ],
    correctIndex: 0,
    explanation:
      'Pub/Sub garantiza entrega ordenada para mensajes que comparten la misma `orderingKey` cuando la suscripción tiene activada la opción de ordenamiento y los mensajes se publican en la misma región.',
    examTip:
      'Orden garantizado por entidad en Pub/Sub = `orderingKey` + suscripción con Message Ordering habilitado.',
    serviceRef: 'Pub/Sub Ordering Keys',
  },
  {
    id: 'msg-14',
    topicId: 'messaging',
    difficulty: 'Intermedio',
    prompt:
      'Quieres garantizar que ningún productor envíe JSON malformado o sin campos obligatorios a un tópico crítico de Pub/Sub, rechazando mensajes inválidos en el momento mismo de publicación. ¿Qué funcionalidad nativa usas?',
    options: [
      'Pub/Sub Schemas (validación con Apache Avro o Protocol Buffers asociada al tópico).',
      'Cloud Armor WAF.',
      'Cloud Filestore.',
      'BigQuery Scheduled Queries.',
    ],
    correctIndex: 0,
    explanation:
      'Los Schemas de Pub/Sub definen un contrato estricto en Avro o Protobuf a nivel de tópico; cualquier mensaje que no cumpla el esquema es rechazado automáticamente al publicarse.',
    examTip:
      'Validar contratos de eventos en tiempo de publicación = **Pub/Sub Schemas** (Avro / Protobuf).',
    serviceRef: 'Pub/Sub Schemas',
  },
  {
    id: 'msg-15',
    topicId: 'messaging',
    difficulty: 'Esencial',
    prompt:
      '¿Cuál es la diferencia arquitectónica principal entre usar Cloud Pub/Sub y usar Cloud Tasks?',
    options: [
      'Pub/Sub desacopla productores que desconocen a los múltiples consumidores (invocación implícita muchos-a-muchos), mientras Cloud Tasks realiza invocaciones explícitas hacia un destino conocido con control fino de tasa, concurrencia y programación diferida.',
      'Cloud Tasks reemplaza completamente a las bases de datos relacionales.',
      'Pub/Sub solo admite 1 suscriptor por tópico y Cloud Tasks admite 1000.',
      'Cloud Tasks no soporta reintentos automáticos.',
    ],
    correctIndex: 0,
    explanation:
      'En Pub/Sub el emisor solo publica un evento sin saber quién escuchará (fan-out). En Cloud Tasks el emisor sabe exactamente qué endpoint llamar y controla rate-limiting, reintentos y retraso.',
    examTip:
      'Desacoplamiento / fan-out / streaming = Pub/Sub. Invocar un endpoint concreto con límite de tasa o ejecución diferida = Cloud Tasks.',
    serviceRef: 'Pub/Sub vs Cloud Tasks',
  },
  {
    id: 'msg-16',
    topicId: 'messaging',
    difficulty: 'Intermedio',
    prompt:
      '¿Qué formato estándar abierto de la CNCF utiliza Eventarc para entregar eventos desde más de 90 fuentes de Google Cloud (Cloud Storage, Audit Logs, Pub/Sub, Firestore) hacia Cloud Run, Workflows o GKE?',
    options: [
      'CloudEvents.',
      'SOAP XML.',
      'FTP Binary.',
      'CSV delimitado por tabulaciones.',
    ],
    correctIndex: 0,
    explanation:
      'Eventarc estandariza los metadatos y cabeceras HTTP de todos los eventos usando la especificación abierta CloudEvents, simplificando el consumo en servicios serverless.',
    examTip:
      'Eventarc entrega eventos estandarizados en formato **CloudEvents** sobre HTTP hacia Cloud Run, GKE o Workflows.',
    serviceRef: 'Eventarc & CloudEvents',
  },
  {
    id: 'msg-17',
    topicId: 'messaging',
    difficulty: 'Intermedio',
    prompt:
      'Un proceso de aprobación de créditos debe llamar a 3 APIs en secuencia, luego esperar hasta 48 horas a que un analista haga clic en un enlace de aprobación humano y finalmente notificar al cliente. ¿Qué servicio serverless orquesta esto sin mantener contenedores corriendo durante las 48 horas?',
    options: [
      'Cloud Workflows (usando pasos declarativos y Callbacks para esperas prolongadas).',
      'Compute Engine con un bucle `while(true)` en Python.',
      'Cloud DNS.',
      'Memorystore.',
    ],
    correctIndex: 0,
    explanation:
      'Cloud Workflows puede pausar una ejecución hasta por 1 año esperando un callback HTTP externo sin cobrar cómputo activo durante la espera, retomando exactamente donde quedó.',
    examTip:
      'Orquestación con estado, ramificaciones, reintentos y esperas largas sin pagar CPU ociosa = **Cloud Workflows**.',
    serviceRef: 'Cloud Workflows',
  },
  {
    id: 'msg-18',
    topicId: 'messaging',
    difficulty: 'Intermedio',
    prompt:
      'Tu organización planea monetizar sus APIs públicas vendiendo planes de consumo a socios externos, con portal de desarrolladores, analítica de negocio avanzada, cuotas por plan y políticas de transformación complejas. ¿Qué plataforma de gestión de APIs de Google Cloud corresponde?',
    options: [
      'Apigee API Management.',
      'Cloud NAT.',
      'Cloud Scheduler.',
      'Cloud Filestore.',
    ],
    correctIndex: 0,
    explanation:
      'Mientras API Gateway cubre publicación ligera y autenticación básica de backends serverless, Apigee es la plataforma empresarial completa con portal de desarrolladores, monetización y analítica avanzada.',
    examTip:
      'Proxy ligero serverless (OpenAPI + auth + cuotas simples) = API Gateway. Portal de desarrolladores, monetización y gobierno empresarial = **Apigee**.',
    serviceRef: 'Apigee vs API Gateway',
  },
  {
    id: 'msg-19',
    topicId: 'messaging',
    difficulty: 'Intermedio',
    prompt:
      'Necesitas leer un flujo continuo de eventos de ventas desde Pub/Sub en tiempo real, calcular promedios móviles en ventanas de 5 minutos, enriquecer los datos y escribir el resultado en BigQuery sin administrar servidores. ¿Qué servicio gestionado basado en Apache Beam debes elegir?',
    options: [
      'Cloud Dataflow.',
      'Cloud Scheduler.',
      'Cloud Filestore.',
      'Cloud Armor.',
    ],
    correctIndex: 0,
    explanation:
      'Cloud Dataflow ejecuta pipelines unificados de procesamiento batch y streaming escritos en Apache Beam con autoescalado completamente administrado.',
    examTip:
      'Streaming/Batch ETL + ventanas de tiempo (Apache Beam) entre Pub/Sub y BigQuery = **Cloud Dataflow**.',
    serviceRef: 'Cloud Dataflow',
  },
  {
    id: 'msg-20',
    topicId: 'messaging',
    difficulty: 'Intermedio',
    prompt:
      'Tu equipo de ingeniería de datos ya mantiene DAGs complejos escritos en Apache Airflow para coordinar trabajos diarios en BigQuery, Dataflow y Dataproc, y quiere migrarlos a un servicio totalmente administrado en GCP. ¿Cuál es el servicio equivalente?',
    options: [
      'Cloud Composer.',
      'Cloud Run Jobs.',
      'Cloud Trace.',
      'Cloud CDN.',
    ],
    correctIndex: 0,
    explanation:
      'Cloud Composer es el servicio administrado de orquestación de flujos de trabajo de datos basado en Apache Airflow (DAGs en Python).',
    examTip:
      'Orquestación de microservicios/APIs en YAML = Cloud Workflows. Orquestación de pipelines de datos con DAGs de Apache Airflow = **Cloud Composer**.',
    serviceRef: 'Cloud Composer',
  },
  {
    id: 'msg-21',
    topicId: 'messaging',
    difficulty: 'Intermedio',
    prompt:
      'Tienes un job programado con Cloud Scheduler que invoca un endpoint privado de Cloud Run cada madrugada a las 03:00 AM. ¿Cómo debes autenticar esa invocación de forma segura sin incrustar contraseñas ni claves estáticas?',
    options: [
      'Configurar un token OIDC en Cloud Scheduler asociado a una Service Account que tenga el rol `roles/run.invoker` sobre ese servicio de Cloud Run.',
      'Abrir el servicio de Cloud Run al público (`allUsers`) y ocultar la URL.',
      'Enviar la contraseña de administrador como parámetro en la URL (`?pass=1234`).',
      'Desactivar HTTPS en el servicio de destino.',
    ],
    correctIndex: 0,
    explanation:
      'Cloud Scheduler genera automáticamente tokens OIDC firmados por Google usando una Service Account autorizada (`roles/run.invoker`), logrando autenticación sin secretos estáticos.',
    examTip:
      'Invocar Cloud Run privado desde Cloud Scheduler, Cloud Tasks o Pub/Sub Push = autenticación **OIDC** con Service Account (`roles/run.invoker`).',
    serviceRef: 'Cloud Scheduler OIDC',
  },

  // ==================== CI/CD, CONTENEDORES Y OBSERVABILIDAD (13 nuevas -> 21 total) ====================
  {
    id: 'dev-9',
    topicId: 'devops',
    difficulty: 'Esencial',
    prompt:
      'En Cloud Build, ¿qué archivo declarativo en la raíz del repositorio define la secuencia de pasos (steps) de construcción, pruebas, empaquetado de imagen Docker y despliegue?',
    options: [
      '`cloudbuild.yaml`',
      '`app.yaml`',
      '`netplan.yaml`',
      '`/etc/fstab`',
    ],
    correctIndex: 0,
    explanation:
      '`cloudbuild.yaml` especifica cada paso (ejecutado en un contenedor builder), los argumentos, las imágenes a subir a Artifact Registry y variables de sustitución (`$SHORT_SHA`, `$PROJECT_ID`).',
    examTip:
      'Archivo pipeline CI/CD de Cloud Build = `cloudbuild.yaml`.',
    serviceRef: 'Cloud Build',
  },
  {
    id: 'dev-10',
    topicId: 'devops',
    difficulty: 'Intermedio',
    prompt:
      'Tu pipeline de Cloud Build necesita ejecutar pruebas de integración conectándose a una base de datos interna que solo es accesible mediante IP privada dentro de tu red VPC (sin IP pública). ¿Qué característica de Cloud Build habilita esto?',
    options: [
      'Private Pools (grupos de trabajadores privados de Cloud Build conectados a tu VPC mediante Private Service Access).',
      'Hacer pública la base de datos durante los 5 minutos que dura el build.',
      'Ejecutar el build desde la laptop personal del desarrollador.',
      'Instalar Cloud CDN delante de la base de datos.',
    ],
    correctIndex: 0,
    explanation:
      'Cloud Build Private Pools ofrece workers dedicados con acceso seguro a recursos privados de tu VPC (como Cloud SQL privado, GKE privado o servidores on-premises vía VPN/Interconnect).',
    examTip:
      'Cloud Build accediendo a recursos privados dentro de tu VPC = **Private Pools**.',
    serviceRef: 'Cloud Build Private Pools',
  },
  {
    id: 'dev-11',
    topicId: 'devops',
    difficulty: 'Intermedio',
    prompt:
      'Además de almacenar imágenes de contenedores Docker/OCI, ¿qué dos ventajas importantes aporta Artifact Registry frente al antiguo Container Registry (GCR)?',
    options: [
      'Almacena múltiples formatos de paquetes (npm, Python, Maven, Go, Helm, apt) en repositorios regionales con permisos IAM granulares por repositorio y análisis automático de vulnerabilidades.',
      'Reemplaza a Kubernetes ejecutando los contenedores directamente sin nodos.',
      'Elimina la necesidad de usar Git para el código fuente.',
      'Solo permite repositorios públicos accesibles desde todo Internet.',
    ],
    correctIndex: 0,
    explanation:
      'Artifact Registry unifica el almacenamiento seguro de imágenes OCI y paquetes de lenguaje, con control de acceso fino por repositorio y escaneo integrado de CVE (Artifact Analysis).',
    examTip:
      'Siempre elige **Artifact Registry** (Container Registry está obsoleto/retirado).',
    serviceRef: 'Artifact Registry',
  },
  {
    id: 'dev-12',
    topicId: 'devops',
    difficulty: 'Avanzado',
    prompt:
      'El equipo de seguridad exige garantizar que en tu clúster productivo de GKE o en Cloud Run ÚNICAMENTE puedan desplegarse imágenes de contenedores que hayan pasado pruebas automatizadas, escaneo de vulnerabilidades y tengan una firma criptográfica de aprobación (attestation). ¿Qué servicio aplica este control en tiempo de despliegue?',
    options: [
      'Binary Authorization.',
      'Cloud Armor.',
      'Cloud Scheduler.',
      'Cloud Profiler.',
    ],
    correctIndex: 0,
    explanation:
      'Binary Authorization actúa como guardián de cadena de suministro en tiempo de despliegue (deploy-time security), bloqueando cualquier imagen sin las firmas criptográficas (attestations) requeridas.',
    examTip:
      'Palabra clave de examen: "solo desplegar imágenes firmadas/verificadas en GKE o Cloud Run" = **Binary Authorization**.',
    serviceRef: 'Binary Authorization',
  },
  {
    id: 'dev-13',
    topicId: 'devops',
    difficulty: 'Intermedio',
    prompt:
      'Un servicio en producción en Cloud Run consume 4 veces más CPU y memoria RAM de lo esperado bajo carga normal. Quieres identificar exactamente qué función o método de tu código está consumiendo más ciclos de CPU y asignaciones de heap con impacto mínimo en producción. ¿Qué herramienta de observabilidad usas?',
    options: [
      'Cloud Profiler.',
      'Cloud Audit Logs.',
      'Cloud DNS.',
      'Cloud Storage Lifecycle.',
    ],
    correctIndex: 0,
    explanation:
      'Cloud Profiler realiza muestreo estadístico continuo de muy baja sobrecarga (<1 %) en producción y genera gráficos de llama (flame graphs) para localizar cuellos de botella de CPU y memoria a nivel de función.',
    examTip:
      'Latencia distribuida entre microservicios = **Cloud Trace**. Consumo interno de CPU/memoria por función en código = **Cloud Profiler**.',
    serviceRef: 'Cloud Profiler',
  },
  {
    id: 'dev-14',
    topicId: 'devops',
    difficulty: 'Esencial',
    prompt:
      'Durante un incidente con errores HTTP 500 en una aplicación desplegada en Google Cloud, ¿qué servicio te permite consultar, filtrar y analizar en tiempo real los registros generados por la aplicación y el entorno de ejecución para identificar la causa raíz?',
    options: [
      'Cloud Logging.',
      'Cloud Billing.',
      'Cloud CDN.',
      'Cloud Filestore.',
    ],
    correctIndex: 0,
    explanation:
      'Cloud Logging (Log Explorer) centraliza e indexa en tiempo real los logs estructurados (JSON) de stdout/stderr de Cloud Run, GKE, App Engine y VMs para diagnosticar fallos.',
    examTip:
      'Pregunta real de examen: consultar y filtrar registros en tiempo real = **Cloud Logging** (no confundir con Cloud Monitoring, que gestiona métricas numéricas y alertas).',
    serviceRef: 'Cloud Logging',
  },
  {
    id: 'dev-15',
    topicId: 'devops',
    difficulty: 'Intermedio',
    prompt:
      'Una aplicación muy ruidosa genera 500 GB mensuales de logs de depuración (`DEBUG`) innecesarios en producción, disparando la factura de Cloud Logging. ¿Cómo reduces drásticamente ese costo sin modificar ni redesplegar el código inmediatamente?',
    options: [
      'Configurar un filtro de exclusión (Exclusion Filter) en el Log Router de Cloud Logging para descartar los logs de severidad `DEBUG` antes de ser ingeridos.',
      'Apagar los servidores productivos durante la noche.',
      'Borrar la cuenta de facturación del proyecto.',
      'Mover los logs a Cloud Spanner.',
    ],
    correctIndex: 0,
    explanation:
      'El Log Router evalúa filtros de exclusión antes de almacenar logs en Cloud Logging, evitando pagar por ingesta de registros de bajo valor como `DEBUG` o health checks repetitivos.',
    examTip:
      'Reducir costos de Cloud Logging = **Exclusion Filters** en el Log Router (y exportaciones/Sinks a Cloud Storage Archive para retención larga económica).',
    serviceRef: 'Cloud Logging Cost Optimization',
  },
  {
    id: 'dev-16',
    topicId: 'devops',
    difficulty: 'Intermedio',
    prompt:
      'Tu aplicación registra en Cloud Logging un campo JSON `"evento": "pago_rechazado"` cada vez que falla una tarjeta. Quieres graficar esa tendencia en Cloud Monitoring y disparar una alerta si supera 20 rechazos por minuto. ¿Qué característica conecta Cloud Logging con Cloud Monitoring?',
    options: [
      'Log-based Metrics (Métricas basadas en registros).',
      'Signed URLs.',
      'VPC Peering.',
      'Cloud Build Substitutions.',
    ],
    correctIndex: 0,
    explanation:
      'Las Log-based Metrics cuentan automáticamente cuántas entradas de log coinciden con un filtro (o extraen valores numéricos) para crear gráficas y políticas de alerta en Cloud Monitoring.',
    examTip:
      'Convertir eventos/patrones de texto en logs en gráficas y alertas de Monitoring = **Log-based Metrics**.',
    serviceRef: 'Log-based Metrics',
  },
  {
    id: 'dev-17',
    topicId: 'devops',
    difficulty: 'Esencial',
    prompt:
      'Quieres comprobar automáticamente desde múltiples ubicaciones del mundo cada 1 minuto que tu aplicación pública en `https://app.midominio.com/health` responde con HTTP 200 y alertar al equipo si cae. ¿Qué funcionalidad de Cloud Monitoring debes configurar?',
    options: [
      'Uptime Checks (Comprobaciones de tiempo de actividad) vinculadas a una Alerting Policy.',
      'Cloud Profiler.',
      'Artifact Registry.',
      'Cloud Tasks.',
    ],
    correctIndex: 0,
    explanation:
      'Los Uptime Checks de Cloud Monitoring envían sondas periódicas HTTP/HTTPS/TCP desde distintas regiones globales para verificar disponibilidad externa y disparar alertas al instante.',
    examTip:
      'Monitoreo sintético externo de disponibilidad HTTP 200 desde varias regiones = **Cloud Monitoring Uptime Checks**.',
    serviceRef: 'Cloud Monitoring Uptime Checks',
  },
  {
    id: 'dev-18',
    topicId: 'devops',
    difficulty: 'Intermedio',
    prompt:
      'Tu equipo usa Cloud Deploy para promover entregas progresivas hacia GKE y Cloud Run (`Dev -> QA -> Prod`). ¿Qué herramienta de renderizado declarativo utiliza internamente Cloud Deploy para preparar los manifiestos de cada entorno y habilitar rollbacks con un clic?',
    options: [
      'Skaffold (combinado con Kustomize o Helm).',
      'Apache Maven exclusivamente.',
      'Cron y bash por SSH.',
      'Netplan.',
    ],
    correctIndex: 0,
    explanation:
      'Cloud Deploy utiliza Skaffold para separar la definición del pipeline de entrega del renderizado de manifiestos por entorno, generando releases inmutables y rollbacks auditados.',
    examTip:
      'Cloud Build = CI (compilar/probar). **Cloud Deploy** (con **Skaffold**) = CD (promoción por ambientes, aprobaciones, canary y rollback).',
    serviceRef: 'Cloud Deploy & Skaffold',
  },
  {
    id: 'dev-19',
    topicId: 'devops',
    difficulty: 'Intermedio',
    prompt:
      '¿Cuál es la diferencia fundamental entre una estrategia de despliegue Canary y una estrategia Blue-Green?',
    options: [
      'Canary envía inicialmente un pequeño porcentaje de tráfico real (ej. 5 %) a la nueva versión para validarla gradualmente; Blue-Green levanta un entorno paralelo idéntico completo y conmuta el 100 % del tráfico de golpe con rollback instantáneo al entorno anterior.',
      'Blue-Green requiere apagar la aplicación durante 4 horas; Canary no usa servidores.',
      'Canary solo funciona en bases de datos y Blue-Green solo en firewalls.',
      'Ambas estrategias sobrescriben todos los servidores a la vez sin posibilidad de rollback.',
    ],
    correctIndex: 0,
    explanation:
      'Canary minimiza el radio de impacto probando con un subconjunto pequeño de usuarios antes de escalar al 100 %. Blue-Green duplica temporalmente la infraestructura para un cambio instantáneo y reversible.',
    examTip:
      'Tráfico progresivo 5% -> 25% -> 100% = **Canary**. Dos entornos completos paralelos con switch instantáneo 100% = **Blue-Green**.',
    serviceRef: 'Estrategias Canary vs Blue-Green',
  },
  {
    id: 'dev-20',
    topicId: 'devops',
    difficulty: 'Intermedio',
    prompt:
      'Tu equipo quiere gestionar toda la infraestructura de GCP (VPCs, subredes, Cloud SQL, GKE y permisos IAM) como archivos de código versionados en Git, reproducibles entre Dev, Staging y Producción mediante Terraform gestionado de forma nativa en Google Cloud. ¿Qué enfoque y servicio corresponden?',
    options: [
      'Infraestructura como Código (IaC) con Terraform / Cloud Infrastructure Manager.',
      'Crear todos los recursos manualmente haciendo clic en la consola web cada semana.',
      'Guardar capturas de pantalla de la consola en Cloud Storage.',
      'Usar Cloud Scheduler para reiniciar VMs manualmente.',
    ],
    correctIndex: 0,
    explanation:
      'Infrastructure as Code (IaC) con Terraform (ejecutable de forma nativa y gestionada mediante Infrastructure Manager en GCP) garantiza entornos repetibles, auditables por Pull Request y sin drift de configuración.',
    examTip:
      'Infraestructura declarativa, reproducible y versionada en Git en GCP = **Terraform / Infrastructure Manager** (IaC).',
    serviceRef: 'IaC (Terraform / Infrastructure Manager)',
  },
  {
    id: 'dev-21',
    topicId: 'devops',
    difficulty: 'Intermedio',
    prompt:
      'Para instrumentar trazas distribuidas y métricas en tus microservicios escritos en Node.js, Go y Python sin quedar atado a librerías propietarias de un solo proveedor cloud, ¿qué estándar abierto recomienda Google Cloud para enviar telemetría hacia Cloud Trace y Cloud Monitoring?',
    options: [
      'OpenTelemetry.',
      'FTP pasivo.',
      'Telnet.',
      'Syslog sin cifrar exclusivamente.',
    ],
    correctIndex: 0,
    explanation:
      'OpenTelemetry (CNCF) es el estándar abierto recomendado por Google Cloud para instrumentar trazas, métricas y logs de forma portable y exportarlos a Cloud Trace, Cloud Monitoring y Cloud Logging.',
    examTip:
      'Instrumentación neutral/portable de trazas y métricas en GCP = **OpenTelemetry**.',
    serviceRef: 'OpenTelemetry en GCP',
  },
];
