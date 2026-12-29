import { Question } from '../types/study';

export const UNIT2_EXTRA_QUESTIONS: Question[] = [
  // ==================== COMPUTE ENGINE & VMs (comp-21 a comp-28) ====================
  {
    id: 'comp-21',
    topicId: 'compute',
    difficulty: 'Esencial',
    prompt:
      '¿Qué tecnología de Compute Engine permite a Google realizar mantenimiento de hardware en el servidor físico anfitrión trasladando tu máquina virtual en ejecución a otro host sin reiniciarla ni interrumpir el servicio?',
    options: [
      'Live Migration (Migración en vivo).',
      'Spot VM Preemption.',
      'Cold Snapshot Restore.',
      'Cloud Run Scale-to-Zero.',
    ],
    correctIndex: 0,
    explanation:
      'Live Migration mueve el estado completo de la VM (RAM y CPU) a otro host físico durante eventos de mantenimiento de Google sin downtime perceptible para la aplicación.',
    examTip:
      'Mantenimiento transparente del host sin apagar la VM = Live Migration (no disponible para Spot VMs ni instancias con GPU).',
    serviceRef: 'Compute Engine Live Migration',
  },
  {
    id: 'comp-22',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      'Una empresa sabe con certeza que ejecutará un volumen estable de servidores en Compute Engine durante los próximos 3 años en la región `us-central1`. ¿Qué mecanismo ofrece el mayor descuento predecible en el costo de vCPU y RAM?',
    options: [
      'Committed Use Discounts (CUDs / Descuentos por uso comprometido de 1 o 3 años).',
      'Pagar tarifa bajo demanda sin compromisos.',
      'Migrar las cargas críticas a Spot VMs sin tolerancia a interrupciones.',
      'Desactivar la facturación de red saliente.',
    ],
    correctIndex: 0,
    explanation:
      'Los CUDs a 1 o 3 años ofrecen descuentos profundos (hasta 57% o 70% según familia) a cambio de comprometer un gasto o capacidad estable para cargas predecibles.',
    examTip:
      'Carga predecible 1–3 años = Committed Use Discounts (CUDs). Carga batch interrumpible = Spot VMs.',
    serviceRef: 'Compute Engine Pricing',
  },
  {
    id: 'comp-23',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      'Necesitas almacenamiento temporal ultra rápido (latencia sub-milisegundo y altísimos IOPS) para caché de procesamiento en una VM de Compute Engine, sabiendo que los datos pueden perderse si la instancia se detiene o falla. ¿Qué disco debes adjuntar?',
    options: [
      'Local SSD (disco NVMe físicamente conectado al servidor anfitrión).',
      'Cloud Storage Archive.',
      'Persistent Disk Standard (HDD).',
      'Cloud Filestore Basic.',
    ],
    correctIndex: 0,
    explanation:
      'Local SSD está físicamente adjunto al servidor de la VM, brindando máximo rendimiento IOPS y mínima latencia, pero es efímero: los datos solo persisten mientras la VM viva.',
    examTip:
      'Scratch/caché efímero ultra rápido = Local SSD. Datos que deben sobrevivir reinicios o desacoplarse de la VM = Persistent Disk / Hyperdisk.',
    serviceRef: 'Local SSD vs Persistent Disk',
  },
  {
    id: 'comp-24',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      '¿Qué característica de Compute Engine protege a las máquinas virtuales contra rootkits y malware en el arranque mediante Secure Boot, vTPM y monitoreo de integridad?',
    options: [
      'Shielded VMs.',
      'Preemptible VMs.',
      'Custom Machine Types.',
      'Managed Instance Groups.',
    ],
    correctIndex: 0,
    explanation:
      'Shielded VMs verifica criptográficamente las firmas del bootloader y kernel mediante Secure Boot y un módulo virtual TPM (vTPM) para garantizar integridad desde el arranque.',
    examTip:
      'Protección contra rootkits/bootkits en VMs GCP = Shielded VMs.',
    serviceRef: 'Shielded VMs',
  },
  {
    id: 'comp-25',
    topicId: 'compute',
    difficulty: 'Esencial',
    prompt:
      'Al configurar un Managed Instance Group (MIG) con autoescalado en Compute Engine, ¿qué elemento es obligatorio crear primero para definir de forma inmutable la imagen, tipo de máquina, discos y red de cada VM que el grupo genere?',
    options: [
      'Una Plantilla de instancia (Instance Template).',
      'Un archivo `app.yaml`.',
      'Un clúster de Bigtable.',
      'Una suscripción Pull de Pub/Sub.',
    ],
    correctIndex: 0,
    explanation:
      'Los MIGs utilizan una Instance Template inmutable como molde para crear, reemplazar (autohealing) y autoescalar instancias idénticas automáticamente.',
    examTip:
      'Recuerda: las Instance Templates son INMUTABLES; para actualizar las VMs de un MIG se crea una nueva plantilla y se aplica un rolling update.',
    serviceRef: 'Instance Templates & MIG',
  },
  {
    id: 'comp-26',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      'Tu aplicación requiere exactamente 6 vCPU y 40 GB de RAM, una proporción que no coincide con ningún tipo de máquina estándar predefinido de Compute Engine. ¿Qué opción evita pagar recursos ociosos?',
    options: [
      'Crear un Custom Machine Type (Tipo de máquina personalizado) ajustando vCPU y memoria a medida.',
      'Contratar la máquina estándar más grande de 96 vCPU.',
      'Desplegar 6 instancias pequeñas y sumarlas manualmente por SSH.',
      'Cambiar la aplicación a Cloud Storage.',
    ],
    correctIndex: 0,
    explanation:
      'Compute Engine permite crear tipos de máquina personalizados (ej. familias E2 o N2) eligiendo la cantidad exacta de vCPU y RAM que demanda tu carga de trabajo.',
    examTip:
      'Requisitos atípicos de relación CPU/RAM = Custom Machine Types.',
    serviceRef: 'Custom Machine Types',
  },
  {
    id: 'comp-27',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      'Una licencia corporativa heredada de software exige por contrato que tus máquinas virtuales se ejecuten en hardware físico exclusivo sin compartir el servidor anfitrión con otros clientes de Google Cloud. ¿Qué recurso debes contratar?',
    options: [
      'Sole-Tenant Nodes (Nodos de inquilino único).',
      'Cloud Run con concurrencia 1.',
      'App Engine Standard.',
      'Spot VMs en múltiples zonas.',
    ],
    correctIndex: 0,
    explanation:
      'Los Sole-Tenant Nodes reservan servidores físicos dedicados exclusivamente a tu proyecto para cumplir requisitos estrictos de licenciamiento BYOL (Bring Your Own License) o aislamiento normativo.',
    examTip:
      'Palabra clave de examen: "licencias por core físico / BYOL / hardware no compartido" = Sole-Tenant Nodes.',
    serviceRef: 'Sole-Tenant Nodes',
  },
  {
    id: 'comp-28',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      'En Compute Engine, ¿cómo puede un script que corre dentro de una VM consultar sus propios metadatos (como el project-id, zona o tokens temporales de su Service Account) sin almacenar credenciales en disco?',
    options: [
      'Realizando una petición HTTP al servidor interno de metadatos `http://metadata.google.internal/computeMetadata/v1/` con la cabecera `Metadata-Flavor: Google`.',
      'Leyendo el archivo `/etc/shadow` del hipervisor anfitrión.',
      'Consultando una página pública en Internet con la contraseña del proyecto.',
      'Ejecutando `ping 8.8.8.8 --metadata`.',
    ],
    correctIndex: 0,
    explanation:
      'Cada VM tiene acceso local al Metadata Server (`169.254.169.254` / `metadata.google.internal`), que exige la cabecera `Metadata-Flavor: Google` para mitigar ataques SSRF.',
    examTip:
      'Tokens temporales de Service Account y metadatos de instancia se obtienen desde `metadata.google.internal` con cabecera `Metadata-Flavor: Google`.',
    serviceRef: 'Compute Engine Metadata Server',
  },

  // ==================== APP ENGINE & VERCEL (comp-29 a comp-36) ====================
  {
    id: 'comp-29',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      'Tras desplegar la versión `v3` de tu servicio en App Engine, el monitoreo detecta un fallo crítico en el carrito de compras. ¿Cuál es la forma más rápida y segura de restaurar el servicio para los usuarios?',
    options: [
      'Realizar un rollback (migración de tráfico al 100%) hacia la versión estable anterior `v2` que sigue desplegada en App Engine.',
      'Eliminar todo el proyecto de GCP y reconstruir la infraestructura desde cero.',
      'Editar los archivos Python directamente por SSH dentro del sandbox Standard.',
      'Esperar 48 horas a que el caché DNS expire.',
    ],
    correctIndex: 0,
    explanation:
      'App Engine conserva las versiones previas desplegadas, lo que permite revertir (rollback) el 100% del tráfico a la versión anterior en segundos sin recompilar ni volver a desplegar.',
    examTip:
      'Rollback instantáneo en App Engine = redirigir tráfico a una versión previa ya existente.',
    serviceRef: 'App Engine Rollback',
  },
  {
    id: 'comp-30',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      'En App Engine, necesitas dividir el tráfico entre `v1` (80%) y `v2` (20%) garantizando que un mismo usuario autenticado siempre vea la misma versión durante toda su sesión para no romper su experiencia. ¿Qué método de traffic splitting debes configurar?',
    options: [
      'División por Cookie HTTP (`--split-by=cookie`, usando la cookie `GOOGAPPUID`).',
      'División aleatoria (`--split-by=random`).',
      'Reinicio manual de instancias cada minuto.',
      'Cambio de registros MX en Cloud DNS.',
    ],
    correctIndex: 0,
    explanation:
      'App Engine ofrece tres modos de división de tráfico: IP, Cookie (`GOOGAPPUID`, más estable ante cambios de IP/NAT corporativos) y Aleatorio.',
    examTip:
      'Consistencia de sesión por usuario en pruebas A/B de App Engine = `--split-by=cookie`.',
    serviceRef: 'App Engine Traffic Splitting',
  },
  {
    id: 'comp-31',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      'Una empresa traslada su aplicación web desde una VM de Compute Engine (IaaS) hacia App Engine (PaaS). De las capas aplicación, datos, runtime, middleware y sistema operativo, ¿cuáles dejan de estar a cargo del equipo cliente?',
    options: [
      'Runtime, middleware y sistema operativo (pasan a ser administrados por Google Cloud).',
      'Aplicación y datos del negocio.',
      'Únicamente el hardware físico, manteniendo el SO bajo responsabilidad del cliente.',
      'Todas las capas incluyendo el código fuente de la aplicación.',
    ],
    correctIndex: 0,
    explanation:
      'Al pasar de IaaS (Compute Engine) a PaaS (App Engine), el cliente conserva únicamente el control sobre su aplicación y sus datos, delegando runtime, middleware y SO a la plataforma.',
    examTip:
      'Pregunta real de examen: en PaaS (App Engine) el cliente solo gestiona Aplicación y Datos; SO, middleware y runtime pasan al proveedor.',
    serviceRef: 'Responsabilidad PaaS (App Engine)',
  },
  {
    id: 'comp-32',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      'En App Engine, tu aplicación consta de tres microservicios (`default`, `api-pagos` y `admin`) dentro del mismo proyecto y necesitas enrutar las URLs `/api/*` al servicio `api-pagos` y `/admin/*` a `admin`. ¿Qué archivo de configuración define estas reglas de enrutamiento?',
    options: [
      '`dispatch.yaml`',
      '`Dockerfile`',
      '`cron.yaml`',
      '`netplan.yaml`',
    ],
    correctIndex: 0,
    explanation:
      '`dispatch.yaml` permite sobreescribir las reglas de enrutamiento por defecto en App Engine para dirigir patrones de URL o dominios hacia servicios específicos.',
    examTip:
      'Archivos clave de App Engine: `app.yaml` (runtime/escalado), `dispatch.yaml` (rutas entre servicios), `cron.yaml` (tareas programadas).',
    serviceRef: 'App Engine dispatch.yaml',
  },
  {
    id: 'comp-33',
    topicId: 'compute',
    difficulty: 'Esencial',
    prompt:
      'En App Engine Standard, ¿qué modo de escalado crea y destruye instancias dinámicamente según la tasa de solicitudes y latencia, permitiendo escalar hasta 0 instancias cuando no hay tráfico?',
    options: [
      'Automatic scaling (Escalado automático).',
      'Manual scaling con número fijo de instancias.',
      'Escalado estático por cron mensual.',
      'Vertical scaling manual por consola SSH.',
    ],
    correctIndex: 0,
    explanation:
      'Automatic scaling ajusta el número de instancias en respuesta a la demanda en tiempo real y es el modo recomendado para aplicaciones web interactivas y ahorro de costos en reposo.',
    examTip:
      'Automatic scaling = apps web con tráfico variable (escala a 0). Basic scaling = tareas en segundo plano ad-hoc. Manual scaling = instancias residentes continuas.',
    serviceRef: 'App Engine Scaling',
  },
  {
    id: 'comp-34',
    topicId: 'compute',
    difficulty: 'Esencial',
    prompt:
      'En un flujo de trabajo moderno con Vercel conectado a un repositorio de GitHub, ¿qué ocurre automáticamente cada vez que un desarrollador abre un Pull Request en una rama secundaria?',
    options: [
      'Vercel construye y publica un Preview Deployment con una URL única e independiente para validar los cambios sin afectar el entorno de producción.',
      'Vercel sobrescribe inmediatamente la versión de producción sin revisión.',
      'Vercel detiene el sitio de producción hasta que se cierre el Pull Request.',
      'Vercel exige conectarse por FTP para subir los archivos compilados manualmente.',
    ],
    correctIndex: 0,
    explanation:
      'La integración Git-driven de Vercel genera un despliegue de vista previa (Preview Deployment) aislado por cada rama/PR, mientras que solo la rama principal actualiza Producción.',
    examTip:
      'Rama secundaria/PR en Vercel = Preview Deployment (URL de prueba). Merge a rama principal (`main`) = Production Deployment.',
    serviceRef: 'Vercel Git Deployments',
  },
  {
    id: 'comp-35',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      'En App Engine, la versión `v1` tiene una tasa de error del 2 % y la versión `v2` del 12 %. Si el servicio registra un 4 % de error global con el tráfico repartido entre ambas, ¿qué porcentaje de tráfico está recibiendo `v2`?',
    options: [
      '20 %',
      '40 %',
      '10 %',
      '50 %',
    ],
    correctIndex: 0,
    explanation:
      'Planteando el promedio ponderado: `0.02(1 - p) + 0.12p = 0.04` → `0.02 + 0.10p = 0.04` → `p = 0.02 / 0.10 = 0.20` (20 % del tráfico).',
    examTip:
      'Fórmula rápida de traffic splitting: `p_v2 = (E_global - E_v1) / (E_v2 - E_v1)` = `(4 - 2) / (12 - 2) = 2 / 10 = 20%`.',
    serviceRef: 'App Engine Traffic Math',
  },
  {
    id: 'comp-36',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      'Una aplicación web requiere ejecutar un binario compilado personalizado en Rust y conectarse a paquetes del sistema operativo no soportados por el sandbox de App Engine Standard. Si deseas permanecer en App Engine, ¿qué entorno debes elegir?',
    options: [
      'App Engine Flexible (que ejecuta tu contenedor Docker personalizado sobre VMs gestionadas).',
      'App Engine Standard con `runtime: static`.',
      'Cloud DNS con registros TXT.',
      'Cloud Storage Static Hosting.',
    ],
    correctIndex: 0,
    explanation:
      'App Engine Flexible permite definir un `Dockerfile` personalizado con cualquier lenguaje o librería nativa del SO, corriendo sobre instancias de Compute Engine gestionadas.',
    examTip:
      'Runtime personalizado en App Engine = Flexible (aunque hoy en día para contenedores modernos sin estado también se suele preferir Cloud Run).',
    serviceRef: 'App Engine Flexible',
  },

  // ==================== CLOUD RUN & CLOUD FUNCTIONS (comp-37 a comp-44) ====================
  {
    id: 'comp-37',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      'Un servicio de Cloud Run tiene un máximo de 5 instancias y admite 40 solicitudes simultáneas por instancia. Si cada solicitud tarda 0.25 segundos en completarse, ¿cuál es la capacidad máxima teórica del servicio en solicitudes por segundo (RPS)?',
    options: [
      '800 solicitudes por segundo.',
      '200 solicitudes por segundo.',
      '50 solicitudes por segundo.',
      '400 solicitudes por segundo.',
    ],
    correctIndex: 0,
    explanation:
      'Capacidad simultánea total = `5 × 40 = 200` solicitudes en vuelo. Como cada una tarda `0.25 s` (4 ciclos por segundo), la tasa máxima es `200 / 0.25 = 800 req/s`.',
    examTip:
      'Fórmula de capacidad en Cloud Run: `RPS_max = (max_instancias × concurrencia) / tiempo_por_solicitud(s)`.',
    serviceRef: 'Cloud Run Capacity Math',
  },
  {
    id: 'comp-38',
    topicId: 'compute',
    difficulty: 'Esencial',
    prompt:
      'Necesitas ejecutar un script contenedorizado de migración de base de datos que corre durante 15 minutos hasta terminar y luego se detiene, sin escuchar peticiones HTTP en ningún puerto. ¿Qué recurso serverless de Google Cloud es el más adecuado?',
    options: [
      'Cloud Run Jobs.',
      'Cloud Run Service (HTTP continuo).',
      'Cloud CDN.',
      'App Engine Standard (límite 60s HTTP).',
    ],
    correctIndex: 0,
    explanation:
      'Cloud Run Jobs ejecuta contenedores orientados a tareas batch/scripts hasta completarse (run-to-completion), sin necesidad de exponer un servidor HTTP.',
    examTip:
      'Contenedor que escucha peticiones HTTP = Cloud Run Service. Contenedor batch que hace un trabajo y termina = Cloud Run Job.',
    serviceRef: 'Cloud Run Jobs',
  },
  {
    id: 'comp-39',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      '¿Qué sucede con los archivos que una aplicación en Cloud Run escribe en el sistema de archivos local del contenedor (por ejemplo en `/tmp/reporte.pdf`) cuando la instancia escala a cero o se recicla?',
    options: [
      'Los archivos se pierden porque el sistema de archivos del contenedor en Cloud Run es efímero y respaldado en memoria; los datos persistentes deben guardarse en Cloud Storage o una base de datos externa.',
      'Se replican automáticamente en todas las regiones del mundo.',
      'Se convierten en un disco Persistent Disk SSD permanente sin costo.',
      'Se respaldan automáticamente en GitHub.',
    ],
    correctIndex: 0,
    explanation:
      'Cloud Run está diseñado para contenedores sin estado (stateless). Cualquier escritura en disco local vive en memoria RAM y desaparece al terminar la instancia.',
    examTip:
      'Regla de oro serverless: los contenedores de Cloud Run son stateless; persiste archivos en Cloud Storage y estado en Cloud SQL/Firestore.',
    serviceRef: 'Cloud Run Stateless Design',
  },
  {
    id: 'comp-40',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      'En Cloud Run, cuando tu servicio se redujo a 0 instancias por inactividad y llega una nueva petición, ocurre un retraso adicional mientras se inicializa el contenedor y arranca la app. ¿Cómo se denomina este fenómeno?',
    options: [
      'Cold start (Arranque en frío).',
      'Deadlock de red.',
      'Traffic splitting.',
      'Live Migration.',
    ],
    correctIndex: 0,
    explanation:
      'El cold start es la latencia adicional al iniciar una nueva instancia desde cero. Se mitiga configurando `--min-instances=1`, usando imágenes ligeras y reduciendo código de inicialización.',
    examTip:
      'Escala a cero -> retraso en la primera petición = Cold Start. Solución directa = `--min-instances >= 1`.',
    serviceRef: 'Cloud Run Cold Start',
  },
  {
    id: 'comp-41',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      'Has desplegado un microservicio interno privado en Cloud Run (desactivando el acceso no autenticado). ¿Qué rol IAM debes otorgar a la Service Account de otro servicio que necesite invocarlo por HTTPS?',
    options: [
      'Cloud Run Invoker (`roles/run.invoker`).',
      'Compute Admin (`roles/compute.admin`).',
      'Storage Object Creator (`roles/storage.objectCreator`).',
      'Project Viewer (`roles/viewer`).',
    ],
    correctIndex: 0,
    explanation:
      'Para invocar servicios privados de Cloud Run con tokens OIDC gestionados por IAM se requiere únicamente el permiso de mínimo privilegio `roles/run.invoker`.',
    examTip:
      'Invocar Cloud Run privado entre microservicios = `roles/run.invoker` (y para público sin login se asigna a `allUsers`).',
    serviceRef: 'Cloud Run IAM',
  },
  {
    id: 'comp-42',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      'Tu servicio en Cloud Run ejecuta tareas ligeras en segundo plano después de haber devuelto la respuesta HTTP al cliente. Sin embargo, observas que esas tareas se congelan casi de inmediato. ¿Qué ajuste de Cloud Run resuelve esto?',
    options: [
      'Cambiar la asignación de CPU a "CPU is always allocated" (CPU siempre asignada) o delegar el trabajo asíncrono a Cloud Tasks / Pub/Sub.',
      'Reducir la concurrencia a 0.',
      'Desactivar HTTPS en el servicio.',
      'Cambiar la región a multi-regional.',
    ],
    correctIndex: 0,
    explanation:
      'Por defecto Cloud Run usa "CPU allocated only during request processing", estrangulando la CPU apenas finaliza la respuesta HTTP. Para tareas en background se requiere CPU siempre asignada o colas asíncronas.',
    examTip:
      'CPU solo durante requests (default) = más barato pero detiene procesos tras responder. Background work = CPU always allocated o Cloud Tasks.',
    serviceRef: 'Cloud Run CPU Allocation',
  },
  {
    id: 'comp-43',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      '¿Qué mejora clave introdujo Cloud Functions 2nd Gen (actualmente Cloud Run functions) frente a la 1ra generación?',
    options: [
      'Se ejecuta sobre la infraestructura de Cloud Run y Eventarc, soportando concurrencia por instancia, tiempos de ejecución más largos (hasta 60 min en HTTP) y más de 90 fuentes de eventos.',
      'Eliminó el soporte para Node.js y Python.',
      'Obliga a aprovisionar servidores físicos propios on-premises.',
      'Solo admite una solicitud por hora.',
    ],
    correctIndex: 0,
    explanation:
      'Cloud Functions 2nd Gen unifica el modelo de funciones con Cloud Run y Eventarc, habilitando concurrencia (hasta 1000 requests por instancia), división de tráfico y mayor duración.',
    examTip:
      'Cloud Functions 2nd Gen = construida sobre Cloud Run + Eventarc (concurrencia + traffic splitting + 90+ triggers).',
    serviceRef: 'Cloud Run Functions (2nd Gen)',
  },
  {
    id: 'comp-44',
    topicId: 'compute',
    difficulty: 'Esencial',
    prompt:
      'En Cloud Run, ¿cuál es el requisito principal que debe cumplir cualquier contenedor Docker para ejecutarse correctamente como un servicio HTTP?',
    options: [
      'Escuchar peticiones HTTP en el puerto definido por la variable de entorno `PORT` (por defecto `8080`) y ser sin estado.',
      'Ejecutar obligatoriamente el servidor Apache en el puerto 22.',
      'Incluir el kernel completo de Windows Server dentro de la imagen.',
      'Conectarse directamente a una base de datos SQLite almacenada en el escritorio local.',
    ],
    correctIndex: 0,
    explanation:
      'El contrato de ejecución de Cloud Run exige que el contenedor escuche en `0.0.0.0:$PORT` (8080 por defecto) para recibir tráfico HTTP/HTTPS gestionado por la plataforma.',
    examTip:
      'Contrato Cloud Run: contenedor Linux x86_64/ARM, sin estado, escuchando en la variable de entorno `PORT` (8080).',
    serviceRef: 'Cloud Run Container Contract',
  },

  // ==================== DOCKER & CONTENEDORES (comp-45 a comp-52) ====================
  {
    id: 'comp-45',
    topicId: 'compute',
    difficulty: 'Esencial',
    prompt:
      '¿Por qué en un host de 64 GB de RAM (reservando 4 GB para el anfitrión) caben muchos más contenedores que máquinas virtuales si cada aplicación requiere 1 GB propio y cada VM añade 3 GB de sistema operativo invitado?',
    options: [
      'Porque los contenedores comparten el kernel del sistema operativo anfitrión y solo consumen la memoria de la app (60/1 = 60 contenedores), mientras cada VM carga su propio SO invitado completo (60/4 = 15 VMs).',
      'Porque los contenedores no utilizan memoria RAM en absoluto.',
      'Porque las máquinas virtuales siempre consumen exactamente 60 GB cada una.',
      'Porque Docker comprime el procesador físico multiplicando los núcleos por 10.',
    ],
    correctIndex: 0,
    explanation:
      'Los contenedores aíslan procesos sobre el mismo kernel Linux usando namespaces y cgroups sin duplicar el sistema operativo invitado, logrando mayor densidad y arranque en milisegundos.',
    examTip:
      'RAM útil = `64 - 4 = 60 GB`. VMs = `60 / (1 + 3) = 15`. Contenedores = `60 / 1 = 60`.',
    serviceRef: 'Densidad VMs vs Contenedores',
  },
  {
    id: 'comp-46',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      '¿Qué dos mecanismos nativos del kernel de Linux hacen posible el aislamiento de procesos y el límite de recursos (CPU/RAM) que utilizan los contenedores Docker?',
    options: [
      'Namespaces (aislamiento de PID, red, montaje, usuarios) y cgroups (control y cuotas de CPU, RAM y E/S).',
      'GRUB y BIOS Legacy.',
      'Cron y Swapfile.',
      'HTML5 y DNS.',
    ],
    correctIndex: 0,
    explanation:
      'Los Linux namespaces hacen que cada contenedor vea su propio árbol de procesos, red y sistema de archivos; los cgroups (control groups) limitan cuánta CPU y RAM puede consumir.',
    examTip:
      'Namespaces = "qué puede ver el contenedor". cgroups = "cuántos recursos puede usar el contenedor".',
    serviceRef: 'Linux Namespaces & cgroups',
  },
  {
    id: 'comp-47',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      'En un `Dockerfile` para una aplicación Node.js, ¿por qué se recomienda copiar primero `package*.json` y ejecutar `npm ci` ANTES de ejecutar `COPY . .` con todo el código fuente?',
    codeSnippet:
      'WORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY . .\nCMD ["node", "server.js"]',
    options: [
      'Para aprovechar la caché de capas de Docker: cuando solo cambia tu código fuente y no las dependencias, Docker reutiliza la capa pesada de `npm ci` y acelera enormemente la compilación.',
      'Porque Docker prohíbe ejecutar `COPY` después de `RUN`.',
      'Para borrar las dependencias antes de iniciar el servidor.',
      'Porque `npm ci` solo funciona si el código fuente no existe en el servidor.',
    ],
    correctIndex: 0,
    explanation:
      'Docker invalida la caché de una capa y de todas las posteriores en cuanto cambia un archivo copiado. Colocar las capas menos cambiantes arriba maximiza el reuso de caché.',
    examTip:
      'Regla de oro del Dockerfile: ordena las instrucciones de la menos cambiante (SO/dependencias) a la más cambiante (código fuente).',
    serviceRef: 'Docker Layer Caching',
  },
  {
    id: 'comp-48',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      '¿Qué técnica en un `Dockerfile` permite compilar una aplicación Go o TypeScript en una imagen completa con SDK y luego copiar únicamente el binario o artefacto compilado a una imagen final mínima (`alpine` o `distroless`)?',
    options: [
      'Multi-stage builds (Compilación multietapa con múltiples instrucciones `FROM`).',
      'Docker Swarm Overlay.',
      'Bind Mount recursivo.',
      'Hot Reload en producción.',
    ],
    correctIndex: 0,
    explanation:
      'Los multi-stage builds eliminan compiladores, código fuente y herramientas de desarrollo de la imagen final, reduciendo drásticamente su tamaño, tiempo de cold start y superficie de ataque.',
    examTip:
      'Imagen pequeña + sin compiladores en producción + menor superficie de vulnerabilidades = Multi-stage build + imagen distroless/alpine.',
    serviceRef: 'Docker Multi-stage Builds',
  },
  {
    id: 'comp-49',
    topicId: 'compute',
    difficulty: 'Esencial',
    prompt:
      'En la arquitectura cliente-servidor de Docker, ¿cuál es el componente de fondo (`dockerd`) que escucha las peticiones de la API de Docker y gestiona imágenes, contenedores, redes y volúmenes?',
    options: [
      'Docker Daemon.',
      'Kubernetes Ingress.',
      'Docker Hub Registry.',
      'Cloud Scheduler.',
    ],
    correctIndex: 0,
    explanation:
      'El Docker Client (`docker`) envía comandos a la REST API del Docker Daemon (`dockerd`), que es el motor residente encargado de construir imágenes y administrar contenedores, redes y volúmenes.',
    examTip:
      'Pregunta real de examen: cliente CLI (`docker`) envía órdenes -> **Docker Daemon** (`dockerd`) administra imágenes, contenedores, redes y volúmenes.',
    serviceRef: 'Docker Daemon',
  },
  {
    id: 'comp-50',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      '¿Qué archivo debes crear en la raíz de tu proyecto para evitar que `node_modules`, `.git` o archivos `.env` locales se envíen al contexto de compilación durante `docker build`?',
    options: [
      '`.dockerignore`',
      '`package.lock`',
      '`docker-compose.override`',
      '`/etc/fstab`',
    ],
    correctIndex: 0,
    explanation:
      '`.dockerignore` excluye archivos y directorios innecesarios o sensibles del build context antes de enviarlo al Docker Daemon, acelerando builds y evitando filtrar secretos dentro de la imagen.',
    examTip:
      'Excluir `.git`, `node_modules` y `.env` del build context = `.dockerignore`.',
    serviceRef: 'Docker Build Context',
  },
  {
    id: 'comp-51',
    topicId: 'compute',
    difficulty: 'Esencial',
    prompt:
      '¿Qué comando de Docker te permite abrir una sesión de terminal interactiva (`/bin/sh`) dentro de un contenedor que ya se encuentra en ejecución llamado `api-gcp` para depurarlo?',
    options: [
      '`docker exec -it api-gcp /bin/sh`',
      '`docker build -it api-gcp`',
      '`docker rm -f api-gcp`',
      '`docker pull api-gcp /bin/sh`',
    ],
    correctIndex: 0,
    explanation:
      '`docker exec -it` ejecuta un proceso nuevo dentro de un contenedor ya activo; `-i` mantiene la entrada estándar abierta y `-t` asigna una pseudo-terminal interactiva.',
    examTip:
      '`docker run` crea un contenedor nuevo. `docker exec -it` entra a un contenedor que YA está corriendo. `docker logs -f` sigue sus logs.',
    serviceRef: 'Docker CLI',
  },
  {
    id: 'comp-52',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      'En Docker, ¿cuál es la diferencia principal entre las instrucciones `ENTRYPOINT` y `CMD` en un `Dockerfile`?',
    options: [
      '`ENTRYPOINT` define el ejecutable principal fijo del contenedor, mientras `CMD` suministra argumentos por defecto (o un comando por defecto) que pueden sobreescribirse fácilmente al ejecutar `docker run`.',
      '`CMD` se ejecuta únicamente durante `docker build` y `ENTRYPOINT` nunca se ejecuta.',
      'Ambos borran el contenedor inmediatamente después de compilar la imagen.',
      '`ENTRYPOINT` solo sirve para abrir puertos TCP.',
    ],
    correctIndex: 0,
    explanation:
      'Combinar `ENTRYPOINT` (comando base) con `CMD` (parámetros predeterminados) permite que un contenedor se comporte como un ejecutable reutilizable aceptando banderas personalizadas en `docker run`.',
    examTip:
      '`RUN` se ejecuta al construir la imagen (build time). `ENTRYPOINT`/`CMD` se ejecutan al arrancar el contenedor (runtime).',
    serviceRef: 'Dockerfile ENTRYPOINT vs CMD',
  },

  // ==================== KUBERNETES & GKE (comp-53 a comp-60) ====================
  {
    id: 'comp-53',
    topicId: 'compute',
    difficulty: 'Esencial',
    prompt:
      'En Kubernetes / GKE, ¿cuál es la unidad desplegable más pequeña que puedes crear y gestionar, la cual encapsula uno o más contenedores que comparten la misma dirección IP y almacenamiento local?',
    options: [
      'Pod.',
      'Namespace.',
      'Ingress.',
      'Node Pool.',
    ],
    correctIndex: 0,
    explanation:
      'Kubernetes no despliega contenedores sueltos directamente, sino Pods. Todos los contenedores dentro de un Pod comparten red (`localhost`), puertos y volúmenes.',
    examTip:
      'Unidad mínima desplegable en Kubernetes = Pod (un contenedor principal y opcionalmente sidecars compartiendo IP).',
    serviceRef: 'Kubernetes Pods',
  },
  {
    id: 'comp-54',
    topicId: 'compute',
    difficulty: 'Esencial',
    prompt:
      'Dado que las direcciones IP de los Pods en Kubernetes son efímeras y cambian cada vez que un Pod se reinicia o reemplaza, ¿qué recurso proporciona un punto de acceso de red estable (IP/DNS) y balancea el tráfico hacia los Pods correspondientes?',
    options: [
      'Service (Servicio de Kubernetes).',
      'ConfigMap.',
      'Dockerfile.',
      'CronJob.',
    ],
    correctIndex: 0,
    explanation:
      'Un Kubernetes Service usa selectores de etiquetas (`selector`) para descubrir dinámicamente los Pods saludables y ofrecerles un endpoint IP/DNS constante.',
    examTip:
      'Pregunta real de examen: IP estable frente a Pods con IPs dinámicas = **Service** de Kubernetes.',
    serviceRef: 'Kubernetes Service',
  },
  {
    id: 'comp-55',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      'En el plano de control (Control Plane) de Kubernetes, ¿qué componente decide en qué nodo trabajador se despliega cada Pod recién creado evaluando CPU, RAM disponible, afinidades y políticas?',
    options: [
      '`kube-scheduler`',
      '`kube-proxy`',
      '`etcd`',
      'Docker Client',
    ],
    correctIndex: 0,
    explanation:
      '`kube-scheduler` observa los Pods sin nodo asignado y selecciona el nodo óptimo según solicitudes de recursos, taints/tolerations y reglas de afinidad.',
    examTip:
      'Plano de control K8s: `kube-apiserver` (puerta API), `etcd` (BD estado), `kube-scheduler` (elige nodo), `kube-controller-manager` (mantiene estado deseado).',
    serviceRef: 'Kubernetes Control Plane',
  },
  {
    id: 'comp-56',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      'En un clúster de GKE, necesitas escalar automáticamente el número de réplicas de tus Pods de 3 hasta 20 cuando el uso promedio de CPU supere el 70 %. ¿Qué objeto de Kubernetes debes configurar?',
    options: [
      'HorizontalPodAutoscaler (HPA).',
      'PersistentVolumeClaim (PVC).',
      'NetworkPolicy.',
      'DaemonSet.',
    ],
    correctIndex: 0,
    explanation:
      'El HPA ajusta el número de réplicas en un Deployment/ReplicaSet según métricas como CPU, memoria o métricas personalizadas; si faltan nodos para alojarlos, el Cluster Autoscaler añade más VMs.',
    examTip:
      'Más réplicas de Pods = HPA. Más CPU/RAM al mismo Pod = VPA. Más nodos VM al clúster = Cluster Autoscaler.',
    serviceRef: 'GKE Autoscaling (HPA)',
  },
  {
    id: 'comp-57',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      '¿Qué componente agente corre en cada nodo trabajador (Worker Node) de Kubernetes para comunicarse con el plano de control y asegurar que los contenedores definidos en los PodSpecs estén ejecutándose y saludables?',
    options: [
      '`kubelet`',
      '`etcd`',
      '`kube-scheduler`',
      '`gcloud`',
    ],
    correctIndex: 0,
    explanation:
      '`kubelet` es el agente principal en cada nodo: recibe las especificaciones de Pods del API Server, interactúa con el container runtime (`containerd`) y reporta el estado del nodo y los Pods.',
    examTip:
      'En cada Worker Node corren: `kubelet` (vigila los Pods), `kube-proxy` (reglas de red de Services) y el container runtime (`containerd`).',
    serviceRef: 'Kubernetes Worker Node',
  },
  {
    id: 'comp-58',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      'En GKE, quieres exponer varios servicios HTTP internos (`/pagos`, `/catalogo`) bajo un único dominio HTTPS público usando un Google Cloud Application Load Balancer con certificados SSL gestionados. ¿Qué recurso de Kubernetes debes declarar?',
    options: [
      'Ingress (o Gateway API).',
      'Service tipo ClusterIP únicamente.',
      'ConfigMap.',
      'ReplicaSet.',
    ],
    correctIndex: 0,
    explanation:
      'Ingress (y su evolución moderna Gateway API) gestiona el acceso externo HTTP/HTTPS capa 7 hacia los Services internos del clúster con enrutamiento basado en host/ruta y terminación TLS.',
    examTip:
      'Enrutamiento HTTP/HTTPS por ruta/dominio en GKE con 1 solo Load Balancer = Ingress / Gateway API.',
    serviceRef: 'GKE Ingress / Gateway API',
  },
  {
    id: 'comp-59',
    topicId: 'compute',
    difficulty: 'Avanzado',
    prompt:
      'Un Pod en GKE necesita leer mensajes de Pub/Sub y guardar archivos en Cloud Storage sin montar archivos JSON estáticos de claves privadas. ¿Qué funcionalidad recomendada de GKE vincula una Kubernetes Service Account (KSA) con una Google Service Account (GSA)?',
    options: [
      'Workload Identity Federation for GKE.',
      'Cloud NAT.',
      'HostNetwork mode.',
      'Basic Auth en el API Server.',
    ],
    correctIndex: 0,
    explanation:
      'Workload Identity permite que los Pods en GKE asuman identidades IAM de Google Cloud de forma nativa usando tokens efímeros, eliminando el riesgo de claves JSON descargadas.',
    examTip:
      'Pods en GKE accediendo de forma segura a APIs de GCP sin llaves JSON = **Workload Identity**.',
    serviceRef: 'GKE Workload Identity',
  },
  {
    id: 'comp-60',
    topicId: 'compute',
    difficulty: 'Esencial',
    prompt:
      'En Kubernetes, ¿qué objeto declara el estado deseado de réplicas de una aplicación sin estado y gestiona actualizaciones progresivas (rolling updates) y rollbacks controlados?',
    options: [
      'Deployment.',
      'ConfigMap.',
      'PersistentVolume.',
      'ServiceAccount.',
    ],
    correctIndex: 0,
    explanation:
      'Un Deployment administra ReplicaSets subyacentes para garantizar que siempre haya N Pods saludables, permitiendo actualizaciones sin caída y reversiones con `kubectl rollout undo`.',
    examTip:
      'Apps stateless con rolling updates = Deployment. Apps con identidad/disco estable por réplica (ej. BD) = StatefulSet. Un Pod por cada nodo = DaemonSet.',
    serviceRef: 'Kubernetes Deployment',
  },

  // ==================== SRE, 6R MIGRATION & LINUX SERVER OPS (comp-61 a comp-68) ====================
  {
    id: 'comp-61',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      'Una empresa mantiene un sistema antiguo de facturación en su servidor local durante un año más mientras negocia contratar un servicio SaaS equivalente en la nube, tras lo cual descartará el programa actual. ¿Qué dos estrategias de migración 6R describen la acción actual y la del próximo año?',
    options: [
      'Retain (Retener/Conservar) ahora y Repurchase (Recomprar/Reemplazar por SaaS) el próximo año.',
      'Rehost ahora y Refactor el próximo año.',
      'Retire ahora y Replatform el próximo año.',
      'Refactor ahora y Retain el próximo año.',
    ],
    correctIndex: 0,
    explanation:
      'Mantener temporalmente la app on-premises sin migrar corresponde a **Retain**, mientras sustituir el software heredado por una solución SaaS comercial corresponde a **Repurchase**.',
    examTip:
      'Pregunta real de examen sobre las 6R: Lift-and-shift = Rehost; ajustes menores = Replatform; reescribir cloud-native = Refactor; cambiar a SaaS = Repurchase; mantener local = Retain; apagar = Retire.',
    serviceRef: 'Estrategias de Migración 6R',
  },
  {
    id: 'comp-62',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      'En Site Reliability Engineering (SRE), ¿cuál es la relación correcta entre SLI, SLO y SLA?',
    options: [
      'SLI es la métrica medida (ej. % de peticiones exitosas), SLO es el objetivo interno sobre ese SLI (ej. 99.9%) y SLA es el contrato legal externo con compensaciones si se incumple.',
      'SLA es la métrica técnica interna, SLO es el contrato legal y SLI es un servidor de respaldo.',
      'Los tres términos significan exactamente lo mismo y se usan de forma indistinta.',
      'SLI solo mide el precio mensual de la factura de Google Cloud.',
    ],
    correctIndex: 0,
    explanation:
      'SLI (Indicador) mide el comportamiento real; SLO (Objetivo) fija la meta de confiabilidad (y define el Error Budget); SLA (Acuerdo) es el compromiso contractual externo, usualmente menos estricto que el SLO.',
    examTip:
      'Memoriza las iniciales: I = Indicador (métrica), O = Objetivo (meta interna), A = Acuerdo (contrato legal externo).',
    serviceRef: 'SRE (SLI / SLO / SLA)',
  },
  {
    id: 'comp-63',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      'Tu servicio define un SLO de disponibilidad del 99.9 % mensual (Error Budget del 0.1 %). A mitad de mes, una serie de despliegues apresurados consumió el 100 % del presupuesto de error. Según la práctica SRE, ¿qué acción corresponde?',
    options: [
      'Congelar lanzamientos de nuevas funcionalidades no críticas y priorizar estabilidad, pruebas y corrección de deuda técnica hasta recuperar margen.',
      'Desactivar todas las alertas de monitoreo para ocultar los errores.',
      'Aumentar el ritmo de despliegues sin pruebas para terminar más rápido.',
      'Borrar la base de datos de producción.',
    ],
    correctIndex: 0,
    explanation:
      'El Error Budget equilibra innovación y confiabilidad: cuando se agota, los equipos frenan cambios riesgosos y se enfocan en mejorar la resiliencia del servicio.',
    examTip:
      'Error budget disponible = luz verde para lanzar features. Error budget agotado = congelar features y priorizar confiabilidad.',
    serviceRef: 'SRE Error Budget',
  },
  {
    id: 'comp-64',
    topicId: 'compute',
    difficulty: 'Esencial',
    prompt:
      'En una instancia Linux de Compute Engine, ¿qué comando muestra el nombre del kernel, versión exacta, arquitectura de procesador (`x86_64` / `aarch64`) y sistema operativo en una sola línea?',
    options: [
      '`uname -a`',
      '`mkdir -p`',
      '`gcloud billing list`',
      '`cat /etc/resolv.conf`',
    ],
    correctIndex: 0,
    explanation:
      '`uname -a` (all) imprime el nombre del kernel, hostname, release, versión, arquitectura de hardware y sistema operativo de la máquina Linux.',
    examTip:
      'Pregunta real de examen: información de kernel, arquitectura y SO en Linux = `uname -a`.',
    serviceRef: 'Comandos Linux (uname)',
  },
  {
    id: 'comp-65',
    topicId: 'compute',
    difficulty: 'Esencial',
    prompt:
      'En un servidor Linux Ubuntu que ejecuta un servidor web Nginx, ¿qué tubería (pipeline) de comandos lista todos los procesos activos del sistema y filtra únicamente las líneas relacionadas con `nginx`?',
    options: [
      '`ps aux | grep nginx`',
      '`ls -la | tar nginx`',
      '`chmod +x | nginx`',
      '`df -h | ping nginx`',
    ],
    correctIndex: 0,
    explanation:
      '`ps aux` muestra todos los procesos en ejecución de todos los usuarios y `| grep nginx` filtra el texto de salida devolviendo solo las coincidencias con `nginx`.',
    examTip:
      'Pregunta real de examen: listar procesos = `ps aux` (o `ps -ef`); filtrar por texto = `| grep <patron>`.',
    serviceRef: 'Comandos Linux (ps / grep)',
  },
  {
    id: 'comp-66',
    topicId: 'compute',
    difficulty: 'Esencial',
    prompt:
      'Un servidor de aplicaciones Linux devuelve errores de "No space left on device". ¿Qué comando te muestra rápidamente el espacio libre y ocupado en formato legible (GB/MB) de todos los sistemas de archivos montados?',
    options: [
      '`df -h`',
      '`uname -r`',
      '`ssh-keygen`',
      '`crontab -l`',
    ],
    correctIndex: 0,
    explanation:
      '`df -h` (disk free, human-readable) reporta el tamaño total, usado, disponible y punto de montaje de cada partición; luego `du -sh *` ayuda a localizar qué carpeta consume más espacio.',
    examTip:
      '`df -h` = espacio libre por partición montada. `du -sh <dir>` = cuánto pesa un directorio específico.',
    serviceRef: 'Comandos Linux (df / du)',
  },
  {
    id: 'comp-67',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      'Acabas de levantar un servidor backend en tu VM Ubuntu, pero no responde desde el balanceador de carga. ¿Qué comando moderno de Linux te permite verificar qué puertos TCP están escuchando (`LISTEN`) y qué proceso los abrió?',
    options: [
      '`sudo ss -tulnp`',
      '`lsblk -f`',
      '`cat /etc/fstab`',
      '`apt autoremove`',
    ],
    correctIndex: 0,
    explanation:
      '`ss -tulnp` (reemplazo moderno de `netstat`) lista sockets TCP (`-t`), UDP (`-u`), en escucha (`-l`), numéricos (`-n`) y con el PID/proceso dueño (`-p`).',
    examTip:
      'Verificar puertos abiertos localmente en Linux = `ss -tulnp` (si escucha solo en `127.0.0.1` en vez de `0.0.0.0`, no recibirá tráfico externo).',
    serviceRef: 'Diagnóstico de Red Linux (ss)',
  },
  {
    id: 'comp-68',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      'Al diseñar una arquitectura de red en Google Cloud Platform donde un servidor web en una subred pública (`10.0.10.0/24`) consulta una base de datos MySQL alojada en otra subred privada sin cambiar la configuración por defecto, ¿qué puerto TCP debe autorizar la regla de firewall de ingreso hacia la base de datos?',
    options: [
      'TCP 3306',
      'TCP 8080',
      'TCP 22',
      'TCP 5432',
    ],
    correctIndex: 0,
    explanation:
      'El puerto TCP estándar de MySQL es `3306` (mientras PostgreSQL usa `5432`, Redis `6379`, HTTP `80`, HTTPS `443` y SSH `22`).',
    examTip:
      'Puertos de examen imprescindibles: MySQL `3306`, PostgreSQL `5432`, SQL Server `1433`, Redis `6379`, HTTP `80`, HTTPS `443`, SSH `22`.',
    serviceRef: 'Puertos Estándar y Firewall VPC',
  },
];
