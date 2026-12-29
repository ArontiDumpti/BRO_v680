import { Question } from '../types/study';
import { UNIT1_EXTRA_QUESTIONS } from './questionBankUnit1';
import { UNIT2_EXTRA_QUESTIONS } from './questionBankUnit2';
import { UNIT3_EXTRA_QUESTIONS } from './questionBankUnit3';

const BASE_GCP_QUESTIONS: Question[] = [
  // ======================== 01A. FUNDAMENTOS CLOUD Y JERARQUÍA GCP (EXAMEN REAL 1RA UNIDAD) ========================
  {
    id: 'fund-1',
    topicId: 'fundamentos',
    difficulty: 'Esencial',
    prompt: '¿Qué identificador de proyecto en Google Cloud Platform NO necesita ser globalmente único?',
    options: [
      'ID de proyecto (Project ID)',
      'Número de proyecto (Project Number)',
      'Nombre del proyecto (Project Name)',
      'Credencial del proyecto',
    ],
    correctIndex: 2,
    explanation:
      'El Nombre del proyecto es una etiqueta legible definida por el usuario que puede repetirse y modificarse en cualquier momento. En cambio, el Project ID y el Project Number deben ser globalmente únicos en todo Google Cloud.',
    examTip:
      'Únicos globalmente e inmutables: Project ID y Project Number. Repetible y editable: Nombre del proyecto.',
    serviceRef: 'Jerarquía de Proyectos GCP',
  },
  {
    id: 'fund-2',
    topicId: 'fundamentos',
    difficulty: 'Esencial',
    prompt: 'Selecciona el comentario INCORRECTO respecto al modelo de Cloud Computing:',
    options: [
      'El modelo Cloud propone que el prestador es responsable de construir, ejecutar y entregar el servicio.',
      'El modelo Cloud propone que el consumidor acepta un modelo de relación y unas condiciones de uso que marcan sus responsabilidades.',
      'El modelo Cloud no se ve fortalecido por el uso de contratos que especifican condiciones de servicio, roles y responsabilidades.',
      'El modelo Cloud establece una responsabilidad compartida entre proveedor y cliente según el modelo de servicio.',
    ],
    correctIndex: 2,
    explanation:
      'El enunciado C es incorrecto porque el modelo Cloud precisamente SÍ se fortalece mediante acuerdos de nivel de servicio (SLA) y contratos claros que definen disponibilidad, roles y responsabilidades.',
    examTip: 'Lee con atención las negaciones ("incorrecto", "no se ve fortalecido"). En Cloud, los contratos/SLA son fundamentales.',
    serviceRef: 'Modelo Cloud Computing',
  },
  {
    id: 'fund-3',
    topicId: 'fundamentos',
    difficulty: 'Esencial',
    prompt: 'En Cloud Computing, ¿cómo se reparten las responsabilidades entre usuario y prestador?',
    options: [
      'El usuario debe responsabilizarse de implementar y ejecutar todas las actividades relacionadas con la prestación del servicio.',
      'El usuario cede todo el control al prestador.',
      'El usuario es responsable del uso y consumo que hace del servicio prestado, siendo el prestador el responsable de implementarlo, ejecutarlo y entregarlo.',
      'El prestador cede todo el control al usuario.',
    ],
    correctIndex: 2,
    explanation:
      'El modelo de responsabilidad compartida establece que el proveedor implementa, opera y entrega el servicio subyacente, mientras que el usuario es responsable de su consumo, datos y configuración.',
    examTip: 'Descarta extremos ("todo el control"). La clave siempre es el balance entre consumo del usuario y entrega del proveedor.',
    serviceRef: 'Responsabilidad Compartida',
  },
  {
    id: 'fund-4',
    topicId: 'fundamentos',
    difficulty: 'Esencial',
    prompt: '¿Qué herramienta podemos considerar estándar para acceder a múltiples servicios Cloud?',
    options: [
      'A través de una única API propietaria podemos acceder a todos.',
      'Un navegador web.',
      'A través de aplicaciones de escritorio compiladas para cada servicio.',
      'Ninguna de las anteriores.',
    ],
    correctIndex: 1,
    explanation:
      'Una de las características esenciales de Cloud Computing (NIST: Broad Network Access) es el acceso ubicuo desde clientes ligeros estándar, siendo el navegador web la herramienta universal para consolas y servicios SaaS/PaaS/IaaS.',
    examTip: 'Herramienta estándar universal de acceso a la nube = un navegador web.',
    serviceRef: 'Características NIST Cloud',
  },
  {
    id: 'fund-5',
    topicId: 'fundamentos',
    difficulty: 'Esencial',
    prompt: '¿Cuál es el propósito principal de las API que ofrecen los servicios de Google Cloud?',
    options: [
      'Las API ofrecen descuentos de precios mensuales.',
      'Las API permiten escribir código para controlar y automatizar los servicios de Google Cloud.',
      'Las API brindan acceso a Cloud Console a través de una interfaz gráfica web.',
      'Las API permiten el acceso físico a los centros de datos.',
    ],
    correctIndex: 1,
    explanation:
      'Cada servicio de Google Cloud expone APIs REST/gRPC que permiten interactuar programáticamente desde código (SDKs, Terraform, CLI gcloud) para aprovisionar, consultar y automatizar recursos.',
    examTip: 'API = interfaz programática para controlar servicios mediante código.',
    serviceRef: 'Google Cloud APIs',
  },
  {
    id: 'fund-6',
    topicId: 'fundamentos',
    difficulty: 'Esencial',
    prompt: '¿Cuáles son los tipos de red VPC disponibles al crear una red en Google Cloud Platform?',
    options: [
      'Red pública y red privada',
      'Modo automático (Auto mode) y Modo personalizado (Custom mode)',
      'Red LAN y red WAN',
      'Modo local y modo híbrido',
    ],
    correctIndex: 1,
    explanation:
      'En GCP las redes VPC se crean en Modo automático (crea automáticamente una subred por cada región con rangos predefinidos) o Modo personalizado (el administrador define manualmente regiones y rangos CIDR).',
    examTip: 'En exámenes de GCP no respondas "pública y privada": los tipos de VPC son Modo automático (Auto) y Modo personalizado (Custom).',
    serviceRef: 'VPC Network',
  },
  {
    id: 'fund-7',
    topicId: 'fundamentos',
    difficulty: 'Intermedio',
    prompt: '¿Cuáles son las 4 capacidades fundamentales que proporciona una red VPC en Google Cloud?',
    options: [
      'Almacenamiento de objetos, memoria RAM, procesadores y tarjetas gráficas',
      'Subredes regionales, enrutamiento (tablas de rutas), reglas de firewall e interconexión privada (Peering/VPN/NAT)',
      'Compilación de contenedores, correo electrónico, DNS público y facturación',
      'Solo direccionamiento MAC y conmutación física de cables',
    ],
    correctIndex: 1,
    explanation:
      'Una VPC definida por software ofrece segmentación mediante subredes regionales, enrutamiento dinámico/estático, seguridad perimetral con reglas de firewall e interconexión privada entre redes.',
    examTip: 'No confundas capacidades de red VPC con hardware de una VM (CPU/RAM/disco).',
    serviceRef: 'VPC Network',
  },
  {
    id: 'fund-8',
    topicId: 'fundamentos',
    difficulty: 'Esencial',
    prompt: '¿Cuáles son las principales familias de máquinas virtuales en Google Compute Engine?',
    options: [
      'Solo E2 y N1',
      'Uso general (E2, N2, C3), Optimizadas para cómputo (C2, H3), Optimizadas para memoria (M2, M3) y Optimizadas para aceleradores/GPU (A2, G2)',
      'Estándar, Nearline, Coldline y Archive',
      'Básicas, Predefinidas y Personalizadas',
    ],
    correctIndex: 1,
    explanation:
      'Compute Engine agrupa las VMs en familias según la carga de trabajo: Uso general (equilibrio precio/rendimiento), Optimizadas para cómputo (alto CPU), Optimizadas para memoria (SAP HANA, grandes cachés) y Aceleradores (IA/ML con GPUs).',
    examTip: 'E2 es solo una serie dentro de "Uso general", no todas las familias. Standard/Nearline/Coldline/Archive son clases de Cloud Storage.',
    serviceRef: 'Compute Engine Familias VM',
  },
  {
    id: 'fund-9',
    topicId: 'fundamentos',
    difficulty: 'Esencial',
    prompt: '¿Cuáles son los componentes fundamentales de una arquitectura de Cloud Computing?',
    options: [
      'Únicamente dos centros de datos replicados físicamente',
      'Frontend (cliente/interfaz), Backend (infraestructura, almacenamiento, servicios, gestión y seguridad) y la Red (Internet/conectividad) que los conecta',
      'Solo el navegador web y el disco duro local',
      'Exclusivamente contenedores Docker sin red',
    ],
    correctIndex: 1,
    explanation:
      'Toda arquitectura de nube se divide en Frontend (dispositivos y navegador del cliente), Backend (servidores, almacenamiento, aplicaciones, capa de gestión y seguridad del proveedor) unidos mediante la Red.',
    examTip: 'Arquitectura de Nube = Frontend + Backend (servicios, almacenamiento, gestión, seguridad) + Red.',
    serviceRef: 'Arquitectura Cloud',
  },
  {
    id: 'fund-10',
    topicId: 'fundamentos',
    difficulty: 'Esencial',
    prompt: '¿Qué aporta principalmente Cloud Computing a los procesos de transformación digital empresarial y cuál suele ser una barrera clave de adopción?',
    options: [
      'Aumenta la inversión inicial en hardware (CAPEX) y elimina la necesidad de Internet.',
      'Aporta agilidad, escalabilidad elástica y pago por uso (OPEX); una barrera común es la resistencia cultural y la preocupación por seguridad/cumplimiento de datos sensibles.',
      'Obliga a comprar servidores físicos propios cada 6 meses.',
      'Elimina por completo la responsabilidad del cliente sobre sus propios datos.',
    ],
    correctIndex: 1,
    explanation:
      'La nube acelera la transformación digital al reducir el tiempo de salida al mercado y convertir CAPEX en OPEX, mientras que las principales barreras son el temor por privacidad de datos sensibles, resistencia cultural y brecha de habilidades.',
    examTip: 'Transformación digital Cloud = agilidad + escalabilidad + OPEX. Barreras = seguridad percibida, cultura organizacional y vendor lock-in.',
    serviceRef: 'Transformación Digital',
  },

  // ======================== 01B. VIRTUALIZACIÓN Y COMANDOS LINUX UBUNTU IaaS ========================
  {
    id: 'virt-1',
    topicId: 'virtualizacion',
    difficulty: 'Esencial',
    prompt: '¿Cuál es la diferencia fundamental entre un Hipervisor Tipo 1 (Bare-Metal) y un Hipervisor Tipo 2 (Hosted)?',
    options: [
      'El Tipo 1 se ejecuta directamente sobre el hardware físico sin un SO intermedio completo (ej. KVM/ESXi/Hyper-V), mientras que el Tipo 2 corre como una aplicación sobre un SO anfitrión (ej. VirtualBox).',
      'El Tipo 2 ofrece mayor rendimiento en centros de datos que el Tipo 1.',
      'El Tipo 1 solo puede ejecutar sistemas operativos Windows.',
      'El Tipo 2 no permite crear más de una máquina virtual.',
    ],
    correctIndex: 0,
    explanation:
      'Los hipervisores Tipo 1 (bare-metal) acceden directamente al hardware físico ofreciendo baja latencia y alta eficiencia en nubes IaaS; los Tipo 2 (hosted) dependen de un SO host como Ubuntu Desktop o Windows y se usan sobre todo en desarrollo/laboratorios.',
    examTip: 'Tipo 1 = directo sobre el hierro (producción / nube IaaS). Tipo 2 = aplicación sobre SO host (laboratorio / PC personal).',
    serviceRef: 'Hipervisores',
  },
  {
    id: 'virt-2',
    topicId: 'virtualizacion',
    difficulty: 'Esencial',
    prompt: 'Antes de instalar KVM en Ubuntu Server para crear una nube IaaS, necesitas comprobar si el procesador soporta virtualización asistida por hardware (Intel VT-x o AMD-V). ¿Qué comando debes ejecutar?',
    codeSnippet: `egrep -c '(vmx|svm)' /proc/cpuinfo`,
    options: [
      'Si devuelve 0, el CPU soporta KVM; si devuelve mayor a 0, está deshabilitado.',
      'Si devuelve un número mayor a 0, el procesador soporta virtualización por hardware (vmx para Intel, svm para AMD).',
      'El comando crea automáticamente una máquina virtual Ubuntu.',
      'El comando formatea el disco principal en ext4.',
    ],
    correctIndex: 1,
    explanation:
      'El archivo /proc/cpuinfo lista las banderas del CPU: "vmx" indica Intel VT-x y "svm" indica AMD-V. Un conteo mayor a 0 confirma soporte de virtualización por hardware (también verificable con kvm-ok o lscpu).',
    examTip: 'Recuerda: vmx = Intel VT-x, svm = AMD-V. Resultado > 0 en /proc/cpuinfo significa que puedes correr KVM.',
    serviceRef: 'KVM en Ubuntu',
  },
  {
    id: 'virt-3',
    topicId: 'virtualizacion',
    difficulty: 'Esencial',
    prompt: 'En Ubuntu Server, ¿qué comando instala el conjunto esencial de paquetes para desplegar virtualización KVM/QEMU y gestionar VMs mediante libvirt y virt-install?',
    options: [
      'sudo apt install qemu-kvm libvirt-daemon-system libvirt-clients bridge-utils virtinst',
      'sudo apt remove linux-image-generic',
      'sudo systemctl stop systemd-networkd',
      'gcloud compute disks create ubuntu-kvm',
    ],
    correctIndex: 0,
    explanation:
      'Para montar un host IaaS con KVM en Ubuntu se instalan qemu-kvm (hipervisor/emulador), libvirt-daemon-system y libvirt-clients (demonio y CLI virsh), bridge-utils (redes puente) y virtinst (herramienta virt-install).',
    examTip: 'Paquetes base KVM en Ubuntu: qemu-kvm + libvirt-daemon-system + libvirt-clients + bridge-utils + virtinst.',
    serviceRef: 'Ubuntu IaaS / KVM',
  },
  {
    id: 'virt-4',
    topicId: 'virtualizacion',
    difficulty: 'Intermedio',
    prompt: 'Tras instalar KVM en Ubuntu, quieres que tu usuario normal pueda administrar máquinas virtuales con virsh sin anteponer sudo cada vez. ¿Qué comando debes ejecutar?',
    options: [
      'sudo usermod -aG libvirt,kvm $USER',
      'chmod 777 /etc/passwd',
      'sudo deluser $USER kvm',
      'sudo apt purge libvirt-clients',
    ],
    correctIndex: 0,
    explanation:
      'usermod -aG agrega (append) al usuario actual a los grupos del sistema libvirt y kvm sin quitarlo de sus grupos existentes; luego de reiniciar sesión, podrá gestionar VMs directamente.',
    examTip: 'Siempre usa -aG (append Groups) con usermod; usar solo -G sobrescribiría los demás grupos (incluso sudo).',
    serviceRef: 'Permisos KVM Ubuntu',
  },
  {
    id: 'virt-5',
    topicId: 'virtualizacion',
    difficulty: 'Intermedio',
    prompt: 'Al crear discos virtuales para máquinas invitadas en QEMU/KVM dentro de tu IaaS Ubuntu, ¿qué ventaja ofrece el formato QCOW2 frente a RAW al usar qemu-img create?',
    codeSnippet: `qemu-img create -f qcow2 /var/lib/libvirt/images/vm-web.qcow2 20G`,
    options: [
      'QCOW2 asigna dinámicamente el espacio conforme crece el disco (thin provisioning), soporta snapshots internos y compresión.',
      'QCOW2 reserva inmediatamente los 20 GB completos aunque esté vacío y no soporta snapshots.',
      'QCOW2 solo funciona en sistemas Windows Server.',
      'QCOW2 reemplaza al hipervisor KVM por completo.',
    ],
    correctIndex: 0,
    explanation:
      'QCOW2 (QEMU Copy-On-Write v2) es el formato estándar en KVM/OpenStack porque crece bajo demanda (thin provisioning), soporta snapshots de VM, backing files y cifrado.',
    examTip: 'QCOW2 = Copy-On-Write, aprovisionamiento ligero (thin provisioning) y soporte de snapshots.',
    serviceRef: 'QEMU / Almacenamiento Virtual',
  },
  {
    id: 'virt-6',
    topicId: 'virtualizacion',
    difficulty: 'Intermedio',
    prompt: 'En un servidor Ubuntu con KVM/libvirt, quieres configurar un puente de red (bridge br0) persistente para que tus máquinas virtuales IaaS obtengan direcciones IP en la misma red física LAN. ¿Qué herramienta estándar gestiona la configuración de red en Ubuntu Server moderno?',
    options: [
      'Netplan (/etc/netplan/*.yaml) aplicado con sudo netplan apply',
      'El archivo app.yaml de App Engine',
      'El comando ps aux',
      'El panel de control de Windows',
    ],
    correctIndex: 0,
    explanation:
      'Ubuntu Server (desde 18.04 en adelante) declara interfaces Ethernet, IPs estáticas y bridges (br0) en archivos YAML dentro de /etc/netplan/, validándolos con sudo netplan try y aplicándolos con sudo netplan apply.',
    examTip: 'Redes y bridges persistentes en Ubuntu Server = Netplan (/etc/netplan/*.yaml + sudo netplan apply).',
    serviceRef: 'Redes Ubuntu IaaS',
  },
  {
    id: 'virt-7',
    topicId: 'virtualizacion',
    difficulty: 'Esencial',
    prompt: 'En tu servidor Ubuntu que aloja servicios IaaS, deseas habilitar el firewall UFW permitiendo únicamente tráfico SSH (puerto 22) y HTTPS (puerto 443) antes de activarlo para no perder tu conexión remota. ¿Qué secuencia es correcta?',
    codeSnippet: `sudo ufw allow 22/tcp
sudo ufw allow 443/tcp
sudo ufw enable`,
    options: [
      'Permitir primero 22/tcp (SSH) y 443/tcp y luego ejecutar sudo ufw enable.',
      'Ejecutar sudo ufw deny 22/tcp y después sudo ufw enable.',
      'Ejecutar sudo ufw disable para bloquear todos los puertos entrantes.',
      'UFW bloquea solo conexiones salientes y deja abiertas todas las entrantes por defecto.',
    ],
    correctIndex: 0,
    explanation:
      'Por defecto UFW deniega todo tráfico entrante al habilitarse; autorizar primero SSH (22/tcp) evita quedarte bloqueado fuera del servidor remoto cuando ejecutas sudo ufw enable.',
    examTip: 'Regla de oro en servidores Linux remotos: abre el puerto 22/tcp ANTES de activar ufw enable.',
    serviceRef: 'Seguridad Ubuntu / UFW',
  },
  {
    id: 'virt-8',
    topicId: 'virtualizacion',
    difficulty: 'Intermedio',
    prompt: '¿Qué diferencia existe entre el modo de red NAT (virbr0) y el modo Puente (Bridge br0) para las VMs creadas en KVM sobre Ubuntu?',
    options: [
      'En NAT las VMs salen a Internet compartiendo la IP del host pero quedan ocultas desde la LAN externa; en Bridge reciben una IP directa de la LAN como si fueran equipos físicos independientes.',
      'En NAT las VMs no pueden conectarse nunca a Internet.',
      'En Bridge las VMs no pueden comunicarse con otros equipos de la misma red local.',
      'Ambos modos asignan exactamente la misma dirección MAC al host y a todas las VMs.',
    ],
    correctIndex: 0,
    explanation:
      'La red NAT por defecto (virbr0) aísla las VMs en una subred privada interna con traducción de direcciones; el modo Bridge (br0) conecta la interfaz virtual directamente a la NIC física para exponer servicios IaaS en la red.',
    examTip: 'NAT (virbr0) = red privada saliente tras el host. Bridge (br0) = VM visible con IP propia en la red física.',
    serviceRef: 'Redes Virtuales KVM',
  },
  {
    id: 'virt-9',
    topicId: 'virtualizacion',
    difficulty: 'Esencial',
    prompt: 'Para que un disco adicional formateado y montado en /mnt/datos en tu instancia Ubuntu IaaS vuelva a montarse automáticamente tras cada reinicio del servidor, ¿en qué archivo debes registrar su UUID?',
    options: [
      '/etc/fstab',
      '/etc/hostname',
      '/proc/cpuinfo',
      '/var/log/syslog',
    ],
    correctIndex: 0,
    explanation:
      'El archivo /etc/fstab (File Systems Table) almacena la configuración de montaje persistente por UUID (obtenido con blkid) para que Linux monte los volúmenes automáticamente al arrancar.',
    examTip: 'Montaje temporal = sudo mount. Montaje persistente tras reinicio = /etc/fstab (probado con sudo mount -a).',
    serviceRef: 'Almacenamiento Linux Ubuntu',
  },

  // ======================== 02. CÓMPUTO Y SERVERLESS ========================
  {
    id: 'comp-1',
    topicId: 'compute',
    difficulty: 'Esencial',
    prompt:
      'Tu equipo desarrolló una API REST en Go empaquetada en un contenedor Docker. El tráfico tiene picos al mediodía y cae a cero por la noche. Quieren pagar solo cuando haya solicitudes y evitar gestionar nodos o clústeres. ¿Qué servicio de GCP es el más adecuado?',
    options: [
      'Cloud Run',
      'Google Kubernetes Engine (modo Standard)',
      'Compute Engine con Managed Instance Group',
      'App Engine Flexible',
    ],
    correctIndex: 0,
    explanation:
      'Cloud Run ejecuta contenedores sin estado de forma totalmente gestionada, escala automáticamente hasta cero instancias cuando no hay tráfico y cobra únicamente por CPU/memoria durante el procesamiento de solicitudes.',
    examTip:
      'Cuando el enunciado mencione "contenedor Docker + escala a cero + sin gestionar infraestructura", la respuesta casi siempre es Cloud Run.',
    serviceRef: 'Cloud Run',
  },
  {
    id: 'comp-2',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      '¿Cuál es una diferencia clave entre App Engine Standard y App Engine Flexible al desplegar una aplicación web en Google Cloud?',
    options: [
      'App Engine Flexible escala a cero instancias más rápido que Standard.',
      'App Engine Standard ejecuta la app en un sandbox y puede escalar a cero; Flexible corre en contenedores sobre Compute Engine y mantiene al menos una instancia activa.',
      'App Engine Standard permite acceso SSH a las instancias por defecto, mientras que Flexible no.',
      'App Engine Flexible no soporta división de tráfico (traffic splitting) entre versiones.',
    ],
    correctIndex: 1,
    explanation:
      'App Engine Standard utiliza runtimes en sandbox con arranques en milisegundos y escalado a cero. App Engine Flexible permite runtimes personalizados con Dockerfile sobre VMs de Compute Engine, pero requiere al menos una instancia ejecutándose.',
    examTip:
      'Recuerda: Standard = sandbox + escala a cero; Flexible = contenedores sobre VMs + mínimo 1 instancia.',
    serviceRef: 'App Engine',
  },
  {
    id: 'comp-3',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      'Al desplegar una nueva revisión de un servicio en Cloud Run, deseas enviar solo el 10% del tráfico de producción a la versión canary antes de migrar el 100%. ¿Qué comando o estrategia debes aplicar?',
    codeSnippet: `gcloud run deploy pagos-api \\
  --image us-central1-docker.pkg.dev/mi-proy/repo/pagos:v2 \\
  --no-traffic`,
    options: [
      'Desplegar con --no-traffic y luego usar gcloud run services update-traffic para asignar 10% a la nueva revisión.',
      'Crear un segundo proyecto de GCP y redirigir el DNS manualmente.',
      'Modificar el Dockerfile para rechazar el 90% de las peticiones entrantes.',
      'Migrar obligatoriamente a Compute Engine porque Cloud Run no soporta despliegues canary.',
    ],
    correctIndex: 0,
    explanation:
      'Cloud Run crea revisiones inmutables. Desplegar con --no-traffic permite validar la nueva revisión y luego usar update-traffic --to-revisions para enrutar un porcentaje exacto (como 10%) de forma segura.',
    examTip:
      'Cloud Run y App Engine incluyen traffic splitting nativo por revisión o versión para lanzamientos canary y rollback instantáneo.',
    serviceRef: 'Cloud Run',
  },
  {
    id: 'comp-4',
    topicId: 'compute',
    difficulty: 'Esencial',
    prompt:
      'Necesitas ejecutar una pequeña función en Node.js cada vez que un usuario sube una imagen a un bucket de Cloud Storage para generar miniaturas automáticamente. ¿Cuál es la opción más directa y orientada a eventos?',
    options: [
      'Compute Engine con un script cron cada minuto',
      'Cloud Run Functions (2ª generación) con disparador de Eventarc para Cloud Storage',
      'Cloud Spanner con triggers SQL',
      'Cloud Armor con reglas de inspección de carga útil',
    ],
    correctIndex: 1,
    explanation:
      'Cloud Run Functions (antes Cloud Functions 2nd gen) está diseñada para ejecutar fragmentos de código impulsados por eventos mediante Eventarc, como la creación de objetos en Cloud Storage, sin aprovisionar servidores.',
    examTip:
      'Función ligera reactiva a un evento de bucket o Pub/Sub = Cloud Run Functions + Eventarc.',
    serviceRef: 'Cloud Run Functions',
  },
  {
    id: 'comp-5',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      'Tu organización quiere adoptar Kubernetes en GCP, pero el equipo es pequeño y desea que Google gestione el aprovisionamiento, actualización y seguridad de los nodos, pagando únicamente por los recursos solicitados por los pods. ¿Qué modo de GKE debes recomendar?',
    options: [
      'GKE Autopilot',
      'GKE Standard con grupos de nodos manuales',
      'Compute Engine con instancias Spot',
      'Cloud Build Workers',
    ],
    correctIndex: 0,
    explanation:
      'GKE Autopilot gestiona completamente la infraestructura de nodos, aplica mejores prácticas de seguridad por defecto y factura según CPU, memoria y almacenamiento efímero solicitados por los pods.',
    examTip:
      'GKE Autopilot = menor sobrecarga operativa y cobro por pod; GKE Standard = control total sobre nodos y configuraciones de kernel.',
    serviceRef: 'GKE Autopilot',
  },
  {
    id: 'comp-6',
    topicId: 'compute',
    difficulty: 'Avanzado',
    prompt:
      'Un trabajo batch de procesamiento de video es completamente tolerante a interrupciones y guarda checkpoints cada 2 minutos en Cloud Storage. Quieres reducir el costo de Compute Engine hasta en un 60-91%. ¿Qué tipo de VM debes usar?',
    options: [
      'Instancias con Sole-Tenant Nodes',
      'Spot VMs (máquinas virtuales Spot)',
      'Instancias con Committed Use Discounts de 3 años únicamente',
      'Instancias protegidas (Shielded VMs) de clase M2',
    ],
    correctIndex: 1,
    explanation:
      'Las Spot VMs ofrecen descuentos muy altos (60-91%) sobre capacidad excedente de Compute Engine. Pueden ser detenidas por GCP si necesita la capacidad, por lo que son ideales para cargas batch tolerantes a fallos con checkpoints.',
    examTip:
      'Batch + tolerante a interrupciones + ahorro máximo = Spot VMs (sucesoras de Preemptible VMs).',
    serviceRef: 'Compute Engine',
  },
  {
    id: 'comp-7',
    topicId: 'compute',
    difficulty: 'Avanzado',
    prompt:
      'Tu servicio en Cloud Run experimenta latencia alta en la primera solicitud tras varios minutos de inactividad ("cold start"), afectando el SLA de un endpoint de pagos. ¿Cómo solucionas esto manteniendo Cloud Run?',
    options: [
      'Configurar --min-instances=1 (o mayor) en el servicio de Cloud Run.',
      'Aumentar el tiempo de espera (timeout) a 60 minutos.',
      'Cambiar la concurrencia máxima a 1 solicitud por instancia.',
      'Desactivar HTTPS en el balanceador de carga.',
    ],
    correctIndex: 0,
    explanation:
      'Establecer instancias mínimas (--min-instances) mantiene contenedores tibios listos para responder de inmediato, eliminando los arranques en frío a cambio de un costo base reducido por la instancia en espera.',
    examTip:
      'Latencia por cold start en Cloud Run o Cloud Functions se resuelve configurando instancias mínimas (min-instances).',
    serviceRef: 'Cloud Run',
  },
  {
    id: 'comp-8',
    topicId: 'compute',
    difficulty: 'Esencial',
    prompt:
      '¿Qué recurso de Compute Engine garantiza que una aplicación se recupere automáticamente si una VM falla y escale agregando más réplicas según el uso de CPU?',
    options: [
      'Managed Instance Group (MIG) con Autohealing y Autoscaling',
      'Unmanaged Instance Group estático',
      'Cloud DNS con política de enrutamiento ponderado',
      'Snapshot programado de disco persistente',
    ],
    correctIndex: 0,
    explanation:
      'Un Managed Instance Group (MIG) administra VMs idénticas a partir de una plantilla (Instance Template), ofreciendo autoescalado basado en métricas, autorreparación con health checks y actualizaciones continuas.',
    examTip:
      'MIG = plantilla única + autoscaling + autohealing + despliegues sin tiempo de inactividad.',
    serviceRef: 'Compute Engine MIG',
  },
  {
    id: 'comp-9',
    topicId: 'compute',
    difficulty: 'Esencial',
    prompt:
      'Una aplicación desplegada en App Engine requiere ejecutar una tecnología compatible con los entornos de ejecución ofrecidos por la plataforma. El equipo pretende seleccionar un runtime y declarar la configuración correspondiente antes de desplegar. ¿Qué relación entre elementos es técnicamente coherente?',
    options: [
      'El runtime define la configuración y app.yaml declara el entorno de ejecución.',
      'El runtime administra el despliegue y app.yaml declara las versiones activas.',
      'El runtime define el entorno de ejecución y app.yaml declara su configuración.',
      'El runtime controla las versiones y app.yaml administra el entorno de ejecución.',
      'El runtime configura el repositorio y app.yaml establece el mecanismo de integración continua.',
    ],
    correctIndex: 2,
    explanation:
      'En Google App Engine, el runtime corresponde al entorno de ejecución (por ejemplo, python312 o nodejs20) y el archivo app.yaml declara la configuración del servicio, incluyendo qué runtime usar, el escalado y los handlers.',
    examTip: 'Runtime = entorno de ejecución; app.yaml = archivo declarativo de configuración.',
    serviceRef: 'App Engine',
  },
  {
    id: 'comp-10',
    topicId: 'compute',
    difficulty: 'Esencial',
    prompt:
      'Un equipo desarrolla una aplicación en Vercel y necesita revisar una modificación antes de incorporarla al entorno utilizado por los usuarios finales. ¿Qué mecanismo responde mejor a esta necesidad?',
    options: [
      'Generar un despliegue de vista previa asociado a los cambios realizados.',
      'Publicar directamente la modificación en el entorno de producción.',
      'Mantener la modificación únicamente en el repositorio sin desplegarla.',
      'Crear una nueva versión en App Engine para validar la modificación.',
      'Configurar un servicio independiente para sustituir temporalmente producción.',
    ],
    correctIndex: 0,
    explanation:
      'Vercel crea automáticamente Preview Deployments (despliegues de vista previa) con URLs únicas para cada rama o Pull Request, permitiendo probar cambios antes de fusionarlos a producción.',
    examTip: 'Vercel + revisar cambios antes de producción = Preview Deployment (despliegue de vista previa).',
    serviceRef: 'Vercel',
  },
  {
    id: 'comp-11',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      'Una institución mantiene una aplicación en App Engine y otra en Vercel. Durante una actualización, el equipo observa que App Engine requiere ejecutar un procedimiento explícito de despliegue, mientras que Vercel puede iniciar el proceso a partir de cambios en el repositorio. ¿Cuál es la diferencia fundamental entre ambos flujos?',
    options: [
      'App Engine exige un procedimiento explícito mediante sus herramientas y Vercel exige cambios en el repositorio para desplegar.',
      'App Engine centraliza el despliegue en sus herramientas y Vercel dispara el despliegue únicamente de forma manual.',
      'App Engine automatiza el despliegue desde el repositorio y Vercel ejecuta el despliegue únicamente desde entorno local.',
      'App Engine aplica un procedimiento explícito con sus herramientas y Vercel integra el despliegue con el flujo del repositorio.',
      'App Engine depende de eventos del repositorio y Vercel depende de un procedimiento explícito con herramientas.',
    ],
    correctIndex: 3,
    explanation:
      'App Engine se despliega de forma explícita mediante herramientas como gcloud app deploy, mientras que Vercel integra de forma nativa el despliegue continuo con el flujo Git del repositorio (commits y pull requests), sin impedir despliegues por CLI.',
    examTip: 'Cuidado con la palabra "exige": Vercel integra el flujo Git pero NO exige exclusivamente commits (también tiene Vercel CLI). Por eso la opción D es la más precisa.',
    serviceRef: 'App Engine vs. Vercel',
  },
  {
    id: 'comp-12',
    topicId: 'compute',
    difficulty: 'Esencial',
    prompt:
      'Al construir una imagen Docker, cada instrucción relevante del Dockerfile puede generar una capa. Si el código de la aplicación cambia, pero las instrucciones anteriores y sus contenidos permanecen iguales, ¿qué beneficio se obtiene?',
    options: [
      'Se eliminan las capas anteriores y se reconstruye toda la imagen.',
      'Se reutilizan las capas que no han cambiado.',
      'Se convierte la imagen en un volumen persistente.',
      'Se reemplaza el Docker Daemon por el Docker Client.',
      'Se evita ejecutar el proceso de construcción.',
    ],
    correctIndex: 1,
    explanation:
      'Docker utiliza caché de capas (layer cache): todas las capas previas al primer cambio se reutilizan directamente, acelerando drásticamente las reconstrucciones cuando primero se copian dependencias (package.json) y al final el código fuente.',
    examTip: 'Caché de capas en Dockerfile = se reutilizan las capas que no han cambiado.',
    serviceRef: 'Docker',
  },
  {
    id: 'comp-13',
    topicId: 'compute',
    difficulty: 'Esencial',
    prompt: 'Un SLO es un ______ de nivel de servicio.',
    options: [
      'Compromiso.',
      'Estándar.',
      'Indicador.',
      'Acuerdo.',
      'Objetivo.',
    ],
    correctIndex: 4,
    explanation:
      'SLO significa Service Level Objective (Objetivo de Nivel de Servicio): es la meta numérica interna (por ejemplo, 99.9% de disponibilidad) definida sobre un SLI (Indicador) para cumplir un SLA (Acuerdo).',
    examTip: 'SLI = Indicador (métrica), SLO = Objetivo (meta), SLA = Acuerdo (contrato con el cliente).',
    serviceRef: 'SRE / Cloud Monitoring',
  },
  {
    id: 'comp-14',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      '¿Qué componente de arquitectura te ayuda a construir servicios resilientes con despliegues seguros y failover zonal o regional en Kubernetes / Google Cloud?',
    options: [
      'Clúster.',
      'Malla de servicios.',
      'Pods.',
      'Nodos.',
      'Controlador de Ingress multizonal.',
    ],
    correctIndex: 1,
    explanation:
      'Una Malla de servicios (Service Mesh, como Cloud Service Mesh / Istio) gestiona la comunicación servicio-a-servicio con mTLS, despliegues canary seguros, reintentos y conmutación por error (failover) zonal o regional automática.',
    examTip: 'Resiliencia entre microservicios + despliegues seguros + failover zonal/regional = Malla de servicios (Service Mesh).',
    serviceRef: 'Cloud Service Mesh',
  },
  {
    id: 'comp-15',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      '¿Por qué otorgar permisos de vista (solo lectura) al equipo de desarrollo en un ambiente productivo mejora la gestión del aplicativo?',
    options: [
      'Habilita a los desarrolladores para modificar el estado ideal en el plano de control.',
      'Transfiere responsabilidades de administrar los nodos al equipo de desarrollo.',
      'Evita el uso de interfaces gráficas al forzar la interacción por el Kubernetes API.',
      'Permite a los desarrolladores observar las cargas de trabajo y agilizar las mejoras.',
      'Permite que el equipo de desarrollo ajuste en tiempo real la configuración de las cargas para estabilizar el servicio durante incidentes.',
    ],
    correctIndex: 3,
    explanation:
      'Los permisos de solo lectura (vista) respetan el principio de mínimo privilegio: impiden cambios manuales riesgosos en producción, pero permiten a los desarrolladores observar cargas, logs y métricas para diagnosticar problemas y agilizar mejoras.',
    examTip: 'Permiso de vista = observar sin modificar. Descarta cualquier opción que diga "modificar" o "ajustar configuración en producción".',
    serviceRef: 'IAM / GKE RBAC',
  },
  {
    id: 'comp-16',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      'Ordena cronológicamente las etapas de evolución de los contenedores:\n1) Servidores dedicados por aplicación\n2) Máquinas físicas compartidas entre apps\n3) Despliegue con contenedores\n4) Virtualización con máquinas virtuales\n5) Cambios en el kernel por Google',
    options: [
      '1, 3, 5, 4, 2',
      '4, 1, 5, 2, 3',
      '2, 1, 4, 5, 3',
      '3, 2, 1, 5, 4',
      '1, 4, 5, 3, 2',
    ],
    correctIndex: 2,
    explanation:
      'La evolución histórica comenzó con máquinas físicas compartidas entre apps (2), pasó a servidores dedicados por aplicación para aislarlas (1), luego virtualización con VMs (4), posteriormente aportes de Google al kernel de Linux como cgroups (5) y finalmente el despliegue con contenedores (3).',
    examTip: 'Memoriza el orden: 2 (físicas compartidas) → 1 (dedicados) → 4 (VMs) → 5 (kernel/cgroups) → 3 (contenedores).',
    serviceRef: 'Contenedores y Linux',
  },
  {
    id: 'comp-17',
    topicId: 'compute',
    difficulty: 'Esencial',
    prompt:
      '¿Qué comando en Linux permite listar de forma detallada los enlaces persistentes de discos y particiones identificados por su ID para verificar a qué dispositivo de bloque apuntan antes de formatearlos o montarlos en Compute Engine?',
    options: [
      'ls -l /dev/disk/by-id/',
      'cd /etc/fstab/disks',
      'ps aux /dev/sda',
      'mkdir /dev/disk/by-id/',
      'uname -a /dev/disk',
    ],
    correctIndex: 0,
    explanation:
      'El comando ls -l /dev/disk/by-id/ muestra los enlaces simbólicos persistentes que asigna Compute Engine (por ejemplo, google-mi-disco -> ../../sdb) para asegurarte de formatear el disco correcto.',
    examTip: 'Antes de ejecutar mkfs o mount en una VM de GCP, siempre verifica el ID persistente con ls -l /dev/disk/by-id/.',
    serviceRef: 'Compute Engine Linux',
  },
  {
    id: 'comp-18',
    topicId: 'compute',
    difficulty: 'Esencial',
    prompt:
      'En el contexto de IaaS y montaje de discos persistentes en una instancia Linux, ¿qué comando permite crear con privilegios de administrador el directorio que servirá como punto de montaje?',
    options: [
      'sudo mount -l /mnt/disks/datos',
      'sudo mkdir -p /mnt/disks/datos',
      'sudo touch /mnt/disks/datos',
      'sudo rm -rf /mnt/disks/datos',
      'ls -la /mnt/disks/datos',
    ],
    correctIndex: 1,
    explanation:
      'mkdir (Make Directory) precedido de sudo crea el directorio con permisos de superusuario en /mnt/disks/... para luego montar allí el sistema de archivos con sudo mount.',
    examTip: 'Secuencia de disco en Linux GCP: 1) ls -l /dev/disk/by-id/ → 2) sudo mkfs.ext4 → 3) sudo mkdir -p → 4) sudo mount.',
    serviceRef: 'Compute Engine Linux',
  },
  {
    id: 'comp-19',
    topicId: 'compute',
    difficulty: 'Esencial',
    prompt:
      'En una instancia Linux de Compute Engine con Apache o Nginx instalado, ¿qué comando permite editar desde la terminal con privilegios de administrador la página web principal (/var/www/html/index.html)?',
    options: [
      'sudo edit webpage',
      'sudo nano /var/www/html/index.html',
      'sudo ls /var/www/html/index.html',
      'gcloud web edit index.html',
      'ps aux /var/www/html/index.html',
    ],
    correctIndex: 1,
    explanation:
      'Para editar archivos del servidor web propiedad de root se utiliza un editor de terminal real como nano (o vim) junto con sudo, por ejemplo: sudo nano /var/www/html/index.html.',
    examTip: 'No existe un comando "sudo edit webpage"; en Linux se usa sudo nano (o sudo vi/vim) seguido de la ruta del archivo.',
    serviceRef: 'Compute Engine Linux',
  },
  {
    id: 'comp-20',
    topicId: 'compute',
    difficulty: 'Intermedio',
    prompt:
      'Una empresa migra una aplicación monolítica que corría en su centro de datos directamente hacia máquinas virtuales de Compute Engine casi sin modificar el código ("lift-and-shift"). ¿Qué estrategia de migración de las 6R/7R está aplicando?',
    options: [
      'Retain (Retener)',
      'Repurchase (Recomprar)',
      'Rehost (Realojamiento / Lift-and-Shift)',
      'Retire (Retirar)',
      'Refactor (Refactorizar a microservicios)',
    ],
    correctIndex: 2,
    explanation:
      'Rehost ("lift-and-shift") consiste en mover la carga tal como está hacia infraestructura IaaS en la nube (Compute Engine) para acelerar la salida del centro de datos local con cambios mínimos.',
    examTip: 'Lift-and-shift sin cambiar código = Rehost. Cambiar a SaaS = Repurchase. Dejar local = Retain. Reescribir nativo cloud = Refactor.',
    serviceRef: 'Estrategias de Migración',
  },

  // ======================== 02. ALMACENAMIENTO Y BASES DE DATOS ========================
  {
    id: 'stor-1',
    topicId: 'storage',
    difficulty: 'Esencial',
    prompt:
      'Tu empresa debe conservar facturas PDF durante 7 años por regulación legal. Se espera acceder a ellas menos de una vez al año, pero cuando ocurra una auditoría deben descargarse en milisegundos. ¿Qué clase de Cloud Storage minimiza el costo?',
    options: [
      'Standard',
      'Nearline',
      'Coldline',
      'Archive',
    ],
    correctIndex: 3,
    explanation:
      'La clase Archive ofrece el menor costo de almacenamiento para datos consultados menos de una vez al año (duración mínima de 365 días), manteniendo la misma latencia de acceso en milisegundos que Standard.',
    examTip:
      'En Cloud Storage TODAS las clases (incluso Archive) tienen acceso inmediato en milisegundos; cambian el precio por GB, el costo de recuperación y el periodo mínimo (30/90/365 días).',
    serviceRef: 'Cloud Storage',
  },
  {
    id: 'stor-2',
    topicId: 'storage',
    difficulty: 'Intermedio',
    prompt:
      'Una aplicación global de banca necesita una base de datos relacional compatible con SQL, transacciones ACID con consistencia externa fuerte y escalado horizontal en múltiples continentes con 99.999% de disponibilidad. ¿Qué servicio eliges?',
    options: [
      'Cloud SQL para PostgreSQL',
      'Cloud Spanner',
      'Cloud Firestore',
      'Memorystore para Redis',
    ],
    correctIndex: 1,
    explanation:
      'Cloud Spanner es la única base de datos relacional de GCP que combina SQL, consistencia fuerte global (mediante TrueTime) y escalado horizontal ilimitado con SLA de 99.999% en configuraciones multi-región.',
    examTip:
      'SQL + consistencia fuerte + escala horizontal global = Cloud Spanner. Si es regional con PostgreSQL/MySQL estándar = Cloud SQL.',
    serviceRef: 'Cloud Spanner',
  },
  {
    id: 'stor-3',
    topicId: 'storage',
    difficulty: 'Esencial',
    prompt:
      'Estás desarrollando una aplicación web y móvil de notas colaborativas que requiere sincronización en tiempo real entre dispositivos, soporte offline automático y esquema flexible basado en colecciones y documentos. ¿Qué base de datos debes usar?',
    options: [
      'Cloud Bigtable',
      'Cloud Firestore',
      'BigQuery',
      'Cloud SQL',
    ],
    correctIndex: 1,
    explanation:
      'Cloud Firestore es una base de datos NoSQL documental serverless con SDKs nativos para web y móvil, listeners en tiempo real y caché offline integrada.',
    examTip:
      'Sincronización móvil/web en tiempo real + documentos JSON + modo offline = Firestore.',
    serviceRef: 'Cloud Firestore',
  },
  {
    id: 'stor-4',
    topicId: 'storage',
    difficulty: 'Intermedio',
    prompt:
      'Una plataforma IoT ingiere 500,000 lecturas por segundo de sensores industriales y requiere lecturas/escrituras clave-valor de menos de 10 ms sobre más de 40 TB de series temporales. ¿Qué servicio de base de datos es ideal?',
    options: [
      'Cloud Bigtable',
      'Cloud Firestore',
      'Cloud SQL con réplicas de lectura',
      'Cloud Storage Nearline',
    ],
    correctIndex: 0,
    explanation:
      'Cloud Bigtable es una base de datos NoSQL de columna ancha optimizada para altísimo rendimiento (millones de operaciones/s), latencia de un solo dígito en milisegundos y volúmenes de terabytes o petabytes.',
    examTip:
      'IoT + series temporales + >1 TB + baja latencia (<10 ms) + compatible con HBase = Cloud Bigtable.',
    serviceRef: 'Cloud Bigtable',
  },
  {
    id: 'stor-5',
    topicId: 'storage',
    difficulty: 'Intermedio',
    prompt:
      'Tu tienda en línea guarda el catálogo en Cloud SQL, pero el 85% de las consultas son lecturas repetidas de los mismos productos populares, saturando la CPU de la base de datos. ¿Qué servicio reduce la latencia a sub-milisegundos y descarga a Cloud SQL?',
    options: [
      'Memorystore (Redis o Valkey)',
      'Cloud Storage Coldline',
      'BigQuery',
      'Filestore',
    ],
    correctIndex: 0,
    explanation:
      'Memorystore ofrece almacenes en memoria totalmente gestionados compatibles con Redis/Valkey o Memcached, ideales para caché de aplicaciones, sesiones de usuario y reducción drástica de carga en bases de datos relacionales.',
    examTip:
      'Caché en memoria, sesiones de usuario o rankings en tiempo real con latencia sub-milisegundo = Memorystore.',
    serviceRef: 'Memorystore',
  },
  {
    id: 'stor-6',
    topicId: 'storage',
    difficulty: 'Esencial',
    prompt:
      'Quieres que los archivos de logs almacenados en un bucket de Cloud Storage pasen automáticamente a Coldline después de 60 días y se eliminen a los 365 días sin escribir scripts. ¿Qué funcionalidad debes configurar?',
    options: [
      'Object Lifecycle Management (Reglas de ciclo de vida del bucket)',
      'Cloud Scheduler invocando Compute Engine',
      'Retention Policy con Bucket Lock',
      'Autoclass desactivado con IAM personalizado',
    ],
    correctIndex: 0,
    explanation:
      'Object Lifecycle Management permite definir reglas declarativas en JSON/YAML sobre un bucket para cambiar la clase de almacenamiento o eliminar objetos según su edad, fecha o versión.',
    examTip:
      'Transición automática de clases o borrado por antigüedad en buckets = Object Lifecycle Management.',
    serviceRef: 'Cloud Storage',
  },
  {
    id: 'stor-7',
    topicId: 'storage',
    difficulty: 'Avanzado',
    prompt:
      'Un usuario externo sin cuenta de Google necesita subir un archivo grande de forma segura y temporal (válido por 15 minutos) directamente a un bucket privado de Cloud Storage sin pasar por tu servidor backend. ¿Qué mecanismo usas?',
    options: [
      'Hacer el bucket público con allUsers temporalmente',
      'Generar una Signed URL (URL firmada) con vencimiento de 15 minutos',
      'Compartir la clave JSON de la Service Account con el frontend',
      'Configurar Cloud CDN sobre el bucket privado',
    ],
    correctIndex: 1,
    explanation:
      'Las Signed URLs conceden permiso acotado en tiempo y operación (GET o PUT) sobre un objeto específico mediante una firma criptográfica, evitando exponer credenciales o hacer público el bucket.',
    examTip:
      'Acceso temporal y seguro a un objeto privado sin cuenta de Google = Signed URL.',
    serviceRef: 'Cloud Storage',
  },
  {
    id: 'stor-8',
    topicId: 'storage',
    difficulty: 'Intermedio',
    prompt:
      'Al habilitar Alta Disponibilidad (HA) en una instancia de Cloud SQL para PostgreSQL, ¿cómo garantiza Google Cloud la continuidad ante la caída de una zona?',
    options: [
      'Replicación síncrona hacia una instancia en espera (standby) en otra zona de la misma región con conmutación por error automática.',
      'Creando una réplica asíncrona en otro continente únicamente.',
      'Ejecutando backups nocturnos en Cloud Storage Archive.',
      'Duplicando los datos en Firestore automáticamente.',
    ],
    correctIndex: 0,
    explanation:
      'Cloud SQL HA configura una instancia primaria y una instancia standby en dos zonas distintas de la misma región con replicación síncrona a nivel de disco regional; ante un fallo, realiza failover automático manteniendo la misma IP.',
    examTip:
      'Cloud SQL HA = replicación síncrona entre zonas dentro de la misma región (failover automático). Las Read Replicas sirven para escalar lecturas o DR interregional.',
    serviceRef: 'Cloud SQL',
  },

  // ======================== 03. REDES Y ENTREGA GLOBAL ========================
  {
    id: 'net-1',
    topicId: 'networking',
    difficulty: 'Esencial',
    prompt:
      '¿Cuál es el alcance (scope) de una red VPC y de sus subredes en Google Cloud Platform?',
    options: [
      'La VPC es zonal y las subredes son globales.',
      'Tanto la VPC como las subredes son estrictamente zonales.',
      'La VPC es un recurso global y cada subred es un recurso regional (abarca todas las zonas de esa región).',
      'La VPC es regional y cada subred pertenece a una sola zona.',
    ],
    correctIndex: 2,
    explanation:
      'A diferencia de otras nubes, en GCP una red VPC es global y sus subredes son regionales, lo que permite que VMs en distintas zonas de una misma región compartan subred e IPs internas sin routers adicionales.',
    examTip:
      'Regla de oro en GCP: VPC = Global, Subred = Regional, Instancia VM = Zonal.',
    serviceRef: 'VPC Network',
  },
  {
    id: 'net-2',
    topicId: 'networking',
    difficulty: 'Intermedio',
    prompt:
      'Tu aplicación web sirve usuarios en América, Europa y Asia desde backends desplegados en múltiples regiones. Quieres una única dirección IP Anycast global que enrute a cada usuario al backend más cercano con terminación TLS. ¿Qué servicio eliges?',
    options: [
      'Global External Application Load Balancer (HTTP/HTTPS)',
      'Regional Internal Passthrough Network Load Balancer',
      'Cloud NAT',
      'Cloud VPN',
    ],
    correctIndex: 0,
    explanation:
      'El Global External Application Load Balancer (L7 HTTP/S) expone una única IP Anycast global en el borde de la red de Google, terminando TLS cerca del usuario y dirigiendo el tráfico al backend saludable más próximo.',
    examTip:
      'Una sola IP global Anycast + tráfico HTTP(S) multi-región = Global External Application Load Balancer.',
    serviceRef: 'Cloud Load Balancing',
  },
  {
    id: 'net-3',
    topicId: 'networking',
    difficulty: 'Esencial',
    prompt:
      'Deseas proteger tu aplicación detrás del Application Load Balancer contra ataques DDoS volumétricos, inyección SQL (SQLi), Cross-Site Scripting (XSS) y bloquear tráfico de ciertos países. ¿Qué servicio activas?',
    options: [
      'Cloud Armor',
      'Cloud DNS',
      'Cloud Interconnect',
      'VPC Flow Logs',
    ],
    correctIndex: 0,
    explanation:
      'Google Cloud Armor proporciona protección DDoS en el borde y capacidades de WAF (Web Application Firewall) con reglas preconfiguradas OWASP ModSecurity y políticas geográficas integradas con Cloud Load Balancing.',
    examTip:
      'WAF + protección DDoS + reglas OWASP/geobloqueo en el Load Balancer = Cloud Armor.',
    serviceRef: 'Cloud Armor',
  },
  {
    id: 'net-4',
    topicId: 'networking',
    difficulty: 'Intermedio',
    prompt:
      'Tus VMs en una subred privada no tienen direcciones IP públicas externas por seguridad, pero necesitan descargar actualizaciones de paquetes desde Internet. ¿Qué servicio debes implementar?',
    options: [
      'Cloud NAT',
      'Cloud CDN',
      'Cloud Load Balancing externo',
      'Private Google Access solamente',
    ],
    correctIndex: 0,
    explanation:
      'Cloud NAT permite que instancias sin IP pública realicen conexiones salientes hacia Internet (egress) mientras impide conexiones entrantes no solicitadas desde el exterior.',
    examTip:
      'Salida a Internet desde VMs sin IP externa = Cloud NAT. Acceso privado solo a APIs de Google sin Internet = Private Google Access.',
    serviceRef: 'Cloud NAT',
  },
  {
    id: 'net-5',
    topicId: 'networking',
    difficulty: 'Avanzado',
    prompt:
      'Un servicio en Cloud Run necesita conectarse mediante IP privada a una instancia de Memorystore para Redis ubicada dentro de tu red VPC. ¿Qué debes configurar?',
    options: [
      'Direct VPC Egress o un Serverless VPC Access Connector en la misma región.',
      'Asignar una IP pública estática a Memorystore.',
      'Abrir el puerto 6379 hacia 0.0.0.0/0 en el firewall.',
      'Crear una zona pública en Cloud DNS.',
    ],
    correctIndex: 0,
    explanation:
      'Cloud Run se ejecuta en infraestructura serverless fuera de tu VPC por defecto. Para alcanzar recursos con IP privada (como Memorystore o Cloud SQL privado), se usa Direct VPC Egress o un Serverless VPC Access Connector.',
    examTip:
      'Conectar Cloud Run / App Engine / Functions a IPs privadas de tu VPC = Direct VPC Egress o Serverless VPC Access.',
    serviceRef: 'Direct VPC Egress',
  },
  {
    id: 'net-6',
    topicId: 'networking',
    difficulty: 'Esencial',
    prompt:
      'Tu sitio de e-commerce sirve imágenes de catálogo y archivos JavaScript desde Cloud Storage detrás de un Application Load Balancer y quieres reducir latencia global y costos de salida cacheando contenido en el borde de Google. ¿Qué habilitas?',
    options: [
      'Cloud CDN',
      'Cloud Router',
      'VPC Peering',
      'Cloud Trace',
    ],
    correctIndex: 0,
    explanation:
      'Cloud CDN utiliza la red global de puntos de presencia (edge) de Google para cachear contenido estático y dinámico cacheable cerca del usuario final, integrándose con un clic en el External Application Load Balancer.',
    examTip:
      'Cacheo en el borde (edge) para bajar latencia y costos de egress en HTTP(S) = Cloud CDN.',
    serviceRef: 'Cloud CDN',
  },
  {
    id: 'net-7',
    topicId: 'networking',
    difficulty: 'Intermedio',
    prompt:
      'Tienes dos proyectos de GCP distintos dentro de la misma organización: el equipo de redes gestiona una VPC central con firewalls estrictos y varios equipos de aplicaciones despliegan sus servicios usando esas subredes. ¿Qué arquitectura de red es la recomendada?',
    options: [
      'Shared VPC (VPC compartida) con un proyecto Host y múltiples proyectos Service',
      'Exponer todos los servicios por Internet público con contraseñas',
      'Duplicar manualmente las reglas de firewall en cada proyecto',
      'Usar Cloud NAT entre los dos proyectos',
    ],
    correctIndex: 0,
    explanation:
      'Shared VPC permite centralizar el control de redes, subredes y firewalls en un proyecto Host gestionado por el equipo de seguridad/redes, mientras los equipos de producto despliegan recursos en sus propios proyectos Service.',
    examTip:
      'Control centralizado de red entre múltiples proyectos de la misma organización = Shared VPC. Conectar dos VPC independientes de forma descentralizada = VPC Network Peering.',
    serviceRef: 'Shared VPC',
  },
  {
    id: 'net-8',
    topicId: 'networking',
    difficulty: 'Intermedio',
    prompt:
      '¿Qué sucede si dos reglas de firewall de VPC en GCP coinciden con el mismo tráfico entrante: una regla ALLOW con prioridad 1000 y una regla DENY con prioridad 500?',
    options: [
      'Se aplica la regla DENY porque un número de prioridad menor tiene mayor precedencia.',
      'Se aplica la regla ALLOW porque ALLOW siempre vence a DENY.',
      'GCP promedia ambas reglas y rechaza el 50% de los paquetes.',
      'Se aplica la regla creada más recientemente sin importar el número.',
    ],
    correctIndex: 0,
    explanation:
      'En las reglas de firewall de VPC, los números de prioridad van de 0 a 65535 y un número MÁS BAJO indica MAYOR prioridad (500 gana a 1000). Si empatan en prioridad, DENY gana a ALLOW.',
    examTip:
      'Firewall VPC: menor número = mayor prioridad (0 es la más alta). En empate, DENY prevalece.',
    serviceRef: 'VPC Firewall',
  },

  // ======================== 04. SEGURIDAD, IAM E IDENTIDAD ========================
  {
    id: 'sec-1',
    topicId: 'security',
    difficulty: 'Esencial',
    prompt:
      'Siguiendo el principio de mínimo privilegio en Google Cloud IAM, ¿qué tipo de roles debes evitar asignar en entornos de producción?',
    options: [
      'Roles predefinidos (Predefined roles) granulares por servicio',
      'Roles básicos (Basic roles: Owner, Editor, Viewer)',
      'Roles personalizados (Custom roles) acotados a permisos exactos',
      'Roles con IAM Conditions temporales',
    ],
    correctIndex: 1,
    explanation:
      'Los roles básicos (Owner, Editor, Viewer) otorgan miles de permisos amplios sobre todos los servicios del proyecto. En producción se deben usar roles predefinidos o personalizados según el principio de mínimo privilegio.',
    examTip:
      'Nunca elijas Owner o Editor en preguntas de examen cuando te pidan seguir "principio de mínimo privilegio".',
    serviceRef: 'Cloud IAM',
  },
  {
    id: 'sec-2',
    topicId: 'security',
    difficulty: 'Esencial',
    prompt:
      'Tu servicio en Cloud Run necesita leer objetos de un bucket de Cloud Storage. ¿Cuál es la forma más segura y recomendada por Google para autenticarse?',
    options: [
      'Descargar una clave JSON de Service Account e incluirla dentro de la imagen Docker.',
      'Asignar una Service Account dedicada al servicio de Cloud Run con el rol roles/storage.objectViewer sobre ese bucket específico.',
      'Guardar las credenciales de un usuario administrador en variables de entorno en texto plano.',
      'Dar el rol roles/storage.admin a la Service Account por defecto de Compute Engine.',
    ],
    correctIndex: 1,
    explanation:
      'Adjuntar una Service Account dedicada directamente al servicio de Cloud Run permite que las librerías cliente obtengan tokens temporales vía Metadata Server (ADC) sin gestionar ni filtrar claves JSON estáticas.',
    examTip:
      'Regla clave de seguridad GCP: evita claves JSON descargadas siempre que puedas; usa Service Accounts dedicadas adjuntas al recurso (Application Default Credentials).',
    serviceRef: 'Service Accounts',
  },
  {
    id: 'sec-3',
    topicId: 'security',
    difficulty: 'Esencial',
    prompt:
      'Tu aplicación necesita conectarse a una API externa de pagos usando una API Key y un token webhook que deben rotarse periódicamente y auditarse. ¿Dónde debes almacenarlos?',
    options: [
      'En el archivo app.yaml o Dockerfile dentro del repositorio Git',
      'En Secret Manager con versionado y permisos IAM granulares',
      'En un bucket público de Cloud Storage',
      'En los comentarios del código fuente',
    ],
    correctIndex: 1,
    explanation:
      'Secret Manager almacena contraseñas, API keys y certificados cifrados de forma centralizada, con control de versiones, registro de auditoría en Cloud Logging e integración nativa con Cloud Run y GKE.',
    examTip:
      'API keys, contraseñas de BD y certificados = Secret Manager. Claves criptográficas para cifrar datos = Cloud KMS.',
    serviceRef: 'Secret Manager',
  },
  {
    id: 'sec-4',
    topicId: 'security',
    difficulty: 'Intermedio',
    prompt:
      'En la jerarquía de recursos de GCP (Organización → Carpetas → Proyectos → Recursos), ¿cómo se evalúan las políticas de permisos IAM heredadas?',
    options: [
      'Una política en un Proyecto puede revocar un rol ALLOW otorgado a nivel de Organización.',
      'Las políticas IAM ALLOW son estrictamente aditivas hacia abajo; los permisos otorgados en un nivel superior no pueden ser revocados por un nivel inferior (salvo usando IAM Deny Policies).',
      'Solo aplican los permisos definidos directamente en el recurso final.',
      'Las Carpetas no soportan políticas de IAM.',
    ],
    correctIndex: 1,
    explanation:
      'Las políticas Allow de IAM se heredan de padres a hijos de forma aditiva (unión de permisos). Un proyecto hijo no puede quitar un Allow dado en la Organización, por lo que conviene otorgar roles en el nivel más específico posible.',
    examTip:
      'Herencia IAM Allow = siempre hacia abajo y aditiva (menos restrictiva gana). Para bloquear explícitamente se usan IAM Deny Policies.',
    serviceRef: 'Resource Hierarchy',
  },
  {
    id: 'sec-5',
    topicId: 'security',
    difficulty: 'Intermedio',
    prompt:
      'Tu empresa tiene una aplicación web interna en App Engine/Cloud Run y quiere restringir su acceso únicamente a empleados autenticados con Google Workspace según su identidad y contexto de dispositivo, sin requerir una VPN tradicional. ¿Qué servicio utilizas?',
    options: [
      'Identity-Aware Proxy (IAP)',
      'Cloud NAT',
      'Cloud Armor con listas IP manuales solamente',
      'Cloud Interconnect',
    ],
    correctIndex: 0,
    explanation:
      'Identity-Aware Proxy (IAP) implementa un modelo Zero Trust (BeyondCorp) verificando identidad del usuario y contexto del dispositivo antes de reenviar solicitudes HTTPS o túneles SSH/RDP a la aplicación.',
    examTip:
      'Acceso seguro a apps internas sin VPN (Zero Trust / BeyondCorp) = Identity-Aware Proxy (IAP).',
    serviceRef: 'Identity-Aware Proxy',
  },
  {
    id: 'sec-6',
    topicId: 'security',
    difficulty: 'Avanzado',
    prompt:
      'Un requisito de cumplimiento bancario exige que tu empresa controle el ciclo de vida, rotación y revocación de las claves de cifrado usadas por Cloud Storage y Cloud SQL dentro de GCP. ¿Qué opción de cifrado debes implementar?',
    options: [
      'Cifrado por defecto gestionado por Google (GMEK)',
      'Customer-Managed Encryption Keys (CMEK) mediante Cloud KMS',
      'Secret Manager sin cifrado',
      'Certificados TLS públicos en Cloud DNS',
    ],
    correctIndex: 1,
    explanation:
      'CMEK (Customer-Managed Encryption Keys) integra Cloud KMS con servicios como Cloud Storage, Cloud SQL y BigQuery para que el cliente genere, rote o deshabilite sus propias claves de cifrado.',
    examTip:
      'Controlar/rotar tus propias claves de cifrado en GCP = CMEK con Cloud KMS. Si el cliente provee la clave en cada llamada HTTP sin guardarla en GCP = CSEK.',
    serviceRef: 'Cloud KMS',
  },
  {
    id: 'sec-7',
    topicId: 'security',
    difficulty: 'Avanzado',
    prompt:
      'Una aplicación desplegada en GitHub Actions necesita desplegar contenedores en Cloud Run dentro de tu proyecto de GCP sin almacenar ninguna clave JSON de larga duración en GitHub Secrets. ¿Qué mecanismo moderno de GCP debes configurar?',
    options: [
      'Workload Identity Federation',
      'Crear una cuenta de Gmail compartida para CI/CD',
      'Desactivar IAM en el proyecto durante el despliegue',
      'Usar una clave API pública sin restricciones',
    ],
    correctIndex: 0,
    explanation:
      'Workload Identity Federation permite que cargas externas (GitHub Actions, AWS, Azure, OIDC) intercambien tokens de identidad por credenciales temporales de GCP sin crear ni rotar claves JSON estáticas.',
    examTip:
      'Autenticar CI/CD externo (GitHub Actions/AWS) hacia GCP sin claves JSON = Workload Identity Federation.',
    serviceRef: 'Workload Identity Federation',
  },
  {
    id: 'sec-8',
    topicId: 'security',
    difficulty: 'Intermedio',
    prompt:
      '¿Qué funcionalidad de IAM permite conceder a un contratista acceso al rol Storage Object Admin únicamente hasta el viernes a las 18:00 y solo sobre archivos cuyo nombre comience con "reportes/"?',
    options: [
      'IAM Conditions (Condiciones de IAM)',
      'Roles básicos temporales',
      'Cloud Logging sinks',
      'VPC Service Controls únicamente',
    ],
    correctIndex: 0,
    explanation:
      'IAM Conditions permite añadir expresiones lógicas (CEL) basadas en fecha/hora, prefijo de recurso o tipo de recurso para que un permiso solo sea válido cuando se cumpla la condición.',
    examTip:
      'Acceso temporal con fecha de expiración o filtrado por prefijo de nombre = IAM Conditions.',
    serviceRef: 'IAM Conditions',
  },

  // ======================== 05. MENSAJERÍA, EVENTOS Y MICROSERVICIOS ========================
  {
    id: 'msg-1',
    topicId: 'messaging',
    difficulty: 'Esencial',
    prompt:
      'Cuando un cliente completa una compra en tu tienda, tres microservicios independientes (Facturación, Inventario y Notificaciones) deben recibir el mismo evento sin que el servicio de Checkout conozca a ninguno de ellos. ¿Qué servicio y patrón usas?',
    options: [
      'Un tema (Topic) en Pub/Sub con tres suscripciones independientes (patrón fan-out)',
      'Una sola suscripción en Pub/Sub compartida por los tres microservicios',
      'Llamadas HTTP síncronas encadenadas desde Checkout',
      'Guardar un archivo CSV compartido en Filestore',
    ],
    correctIndex: 0,
    explanation:
      'En Pub/Sub, cada suscripción conectada a un mismo Topic recibe una copia completa de todos los mensajes publicados (patrón fan-out). Si los tres compartieran una sola suscripción, competirían y cada mensaje llegaría solo a uno.',
    examTip:
      'Múltiples servicios necesitan la MISMA copia del evento = 1 Topic + N Suscripciones (fan-out). Balancear trabajo entre réplicas del mismo servicio = 1 Suscripción compartida.',
    serviceRef: 'Pub/Sub',
  },
  {
    id: 'msg-2',
    topicId: 'messaging',
    difficulty: 'Intermedio',
    prompt:
      'Tu servicio procesa mensajes desde Pub/Sub. ¿Qué garantía de entrega ofrece Pub/Sub por defecto y qué implica para el código de tus microservicios?',
    options: [
      'Entrega exactamente una vez garantizada sin configuración adicional; el código no necesita validaciones.',
      'Entrega al menos una vez (at-least-once); tus consumidores deben ser idempotentes para tolerar posibles mensajes duplicados.',
      'Entrega como máximo una vez (best-effort) descartando mensajes ante cualquier error.',
      'Entrega estrictamente síncrona bloqueando al publicador.',
    ],
    correctIndex: 1,
    explanation:
      'Pub/Sub garantiza entrega at-least-once por defecto (si no recibe ACK a tiempo, reenvía el mensaje). Por ello, la arquitectura recomendada exige diseñar consumidores idempotentes (aunque existe opción de exactly-once en suscripciones pull con límites).',
    examTip:
      'En preguntas de arquitectura distribuida en GCP: Pub/Sub = at-least-once → diseña consumidores idempotentes.',
    serviceRef: 'Pub/Sub',
  },
  {
    id: 'msg-3',
    topicId: 'messaging',
    difficulty: 'Intermedio',
    prompt:
      'Tu aplicación debe llamar a una API externa de envío de SMS que impone un límite estricto de máximo 10 solicitudes por segundo. Necesitas encolar las peticiones, controlar la tasa de despacho y reintentar automáticamente si falla. ¿Qué servicio es el indicado?',
    options: [
      'Cloud Tasks',
      'BigQuery',
      'Cloud CDN',
      'Cloud Spanner',
    ],
    correctIndex: 0,
    explanation:
      'Cloud Tasks permite ejecutar tareas asíncronas de forma explícita con control granular de velocidad (rate limiting), concurrencia máxima, programación diferida y políticas de reintento hacia endpoints HTTP o App Engine.',
    examTip:
      'Controlar la velocidad de llamadas a un destino específico (rate limiting) o programar tareas individuales = Cloud Tasks. Desacoplar publicadores sin saber quién escucha = Pub/Sub.',
    serviceRef: 'Cloud Tasks',
  },
  {
    id: 'msg-4',
    topicId: 'messaging',
    difficulty: 'Esencial',
    prompt:
      'Necesitas disparar un endpoint protegido en Cloud Run todos los días a las 02:00 AM para generar un reporte de conciliación financiera, sin mantener una máquina virtual encendida con cron. ¿Qué servicio utilizas?',
    options: [
      'Cloud Scheduler',
      'Cloud Trace',
      'Cloud Armor',
      'Artifact Registry',
    ],
    correctIndex: 0,
    explanation:
      'Cloud Scheduler es un servicio cron totalmente gestionado que dispara objetivos HTTP (con autenticación OIDC/OAuth), Pub/Sub o App Engine según expresiones cron estándar.',
    examTip:
      'Cron gestionado en la nube (cada hora, cada noche, cada lunes) = Cloud Scheduler.',
    serviceRef: 'Cloud Scheduler',
  },
  {
    id: 'msg-5',
    topicId: 'messaging',
    difficulty: 'Intermedio',
    prompt:
      'Un proceso de alta de clientes requiere ejecutar 5 pasos secuenciales: validar identidad vía API externa, crear registro en Cloud Run, esperar confirmación, enviar correo y revertir pasos si alguno falla. ¿Qué servicio orquesta este flujo sin servidores?',
    options: [
      'Cloud Workflows',
      'Cloud Load Balancing',
      'Cloud NAT',
      'Memorystore',
    ],
    correctIndex: 0,
    explanation:
      'Cloud Workflows orquesta servicios de Google Cloud y APIs HTTP externas mediante definiciones YAML/JSON, gestionando estado, ramificaciones condicionales, reintentos y manejo de errores.',
    examTip:
      'Orquestación paso a paso con estado y condicionales entre APIs/servicios = Workflows. Coreografía puramente reactiva por eventos = Pub/Sub + Eventarc.',
    serviceRef: 'Cloud Workflows',
  },
  {
    id: 'msg-6',
    topicId: 'messaging',
    difficulty: 'Avanzado',
    prompt:
      'En una suscripción de Pub/Sub, algunos mensajes malformados provocan errores repetidos en el consumidor y bloquean el procesamiento normal al reintentarse infinitamente. ¿Qué característica debes configurar?',
    options: [
      'Un Dead-Letter Topic (tema de mensajes fallidos) con un número máximo de intentos de entrega.',
      'Aumentar el periodo de retención del tema a 31 días.',
      'Eliminar la suscripción y crear una nueva cada hora.',
      'Cambiar el consumidor a Compute Engine.',
    ],
    correctIndex: 0,
    explanation:
      'Al configurar un Dead-Letter Topic (DLQ) con max-delivery-attempts, Pub/Sub desvía automáticamente los mensajes problemáticos tras superar los reintentos para inspeccionarlos después sin frenar el flujo principal.',
    examTip:
      'Mensajes envenenados ("poison pills") en Pub/Sub → configurar Dead-Letter Topic.',
    serviceRef: 'Pub/Sub DLQ',
  },
  {
    id: 'msg-7',
    topicId: 'messaging',
    difficulty: 'Intermedio',
    prompt:
      'Quieres activar automáticamente un servicio de Cloud Run cada vez que ocurre un evento de auditoría de BigQuery o se crea un documento en Firestore, usando el formato estándar CloudEvents. ¿Qué servicio actúa como enrutador de eventos?',
    options: [
      'Eventarc',
      'Cloud DNS',
      'Cloud Deploy',
      'VPC Peering',
    ],
    correctIndex: 0,
    explanation:
      'Eventarc entrega de forma estandarizada (CloudEvents) eventos procedentes de más de 100 fuentes de Google Cloud (Cloud Audit Logs, Storage, Firestore, Pub/Sub) hacia destinos como Cloud Run, Workflows y GKE.',
    examTip:
      'Enrutar eventos de servicios GCP (incluyendo Cloud Audit Logs) en formato CloudEvents hacia Cloud Run = Eventarc.',
    serviceRef: 'Eventarc',
  },
  {
    id: 'msg-8',
    topicId: 'messaging',
    difficulty: 'Esencial',
    prompt:
      'Tienes varios microservicios backend desplegados en Cloud Run y Cloud Functions y necesitas exponerlos bajo una fachada REST unificada con autenticación por API Key/JWT y especificación OpenAPI de forma serverless y ligera. ¿Qué servicio eliges?',
    options: [
      'API Gateway',
      'Cloud Interconnect',
      'Cloud Spanner',
      'Compute Engine',
    ],
    correctIndex: 0,
    explanation:
      'API Gateway proporciona acceso seguro, autenticación (API keys, Firebase Auth, JWT) y monitoreo sobre backends serverless (Cloud Run, Functions, App Engine) usando definiciones OpenAPI sin gestionar servidores.',
    examTip:
      'Fachada API serverless y sencilla = API Gateway. Gestión empresarial completa de APIs, monetización y portal de desarrolladores = Apigee.',
    serviceRef: 'API Gateway',
  },

  // ======================== 06. CI/CD, CONTENEDORES Y OBSERVABILIDAD ========================
  {
    id: 'dev-1',
    topicId: 'devops',
    difficulty: 'Esencial',
    prompt:
      '¿Qué servicio serverless de GCP permite ejecutar pipelines de integración continua (compilar código, correr pruebas unitarias y construir imágenes Docker) definidos en un archivo cloudbuild.yaml?',
    options: [
      'Cloud Build',
      'Cloud Scheduler',
      'Cloud Logging',
      'Cloud Armor',
    ],
    correctIndex: 0,
    explanation:
      'Cloud Build ejecuta compilaciones, pruebas y despliegues en entornos aislados totalmente gestionados mediante triggers conectados a GitHub, GitLab o Cloud Source Repositories.',
    examTip:
      'CI serverless con cloudbuild.yaml y pasos en contenedores = Cloud Build.',
    serviceRef: 'Cloud Build',
  },
  {
    id: 'dev-2',
    topicId: 'devops',
    difficulty: 'Esencial',
    prompt:
      '¿Cuál es el servicio recomendado actualmente en Google Cloud para almacenar de forma privada imágenes de contenedores Docker, paquetes npm, Maven y Python con análisis de vulnerabilidades?',
    options: [
      'Artifact Registry',
      'Cloud Storage público',
      'Filestore',
      'Cloud SQL',
    ],
    correctIndex: 0,
    explanation:
      'Artifact Registry es el sucesor moderno de Container Registry; soporta imágenes Docker, Helm charts y paquetes de lenguajes (npm, PyPI, Maven, apt) con control IAM fino y escaneo de vulnerabilidades.',
    examTip:
      'Container Registry (gcr.io) está deprecado; en los exámenes actuales la respuesta correcta para imágenes y paquetes es Artifact Registry.',
    serviceRef: 'Artifact Registry',
  },
  {
    id: 'dev-3',
    topicId: 'devops',
    difficulty: 'Intermedio',
    prompt:
      'Tu equipo quiere gestionar promociones continuas controladas (Dev → Staging → Producción) con aprobaciones manuales y capacidad de rollback declarativo hacia Cloud Run y GKE usando Skaffold. ¿Qué servicio de entrega continua debes usar?',
    options: [
      'Cloud Deploy',
      'Cloud Tasks',
      'Cloud NAT',
      'Memorystore',
    ],
    correctIndex: 0,
    explanation:
      'Google Cloud Deploy automatiza la entrega continua (CD) de aplicaciones a GKE y Cloud Run a través de una secuencia de entornos (delivery pipeline) con aprobaciones, métricas de despliegue y rollbacks con un clic.',
    examTip:
      'CI (construir/probar) = Cloud Build. Almacenar artefactos = Artifact Registry. CD (promover entre entornos Dev/QA/Prod) = Cloud Deploy.',
    serviceRef: 'Cloud Deploy',
  },
  {
    id: 'dev-4',
    topicId: 'devops',
    difficulty: 'Intermedio',
    prompt:
      'Un endpoint de microservicios en Cloud Run tarda 3.2 segundos en responder, pero no sabes si el cuello de botella está en la consulta a Cloud SQL, en una llamada a otro microservicio o en tu código. ¿Qué herramienta de Cloud Observability te muestra el desglose de latencia por cada tramo (span)?',
    options: [
      'Cloud Trace',
      'Cloud Armor',
      'Cloud Billing',
      'Secret Manager',
    ],
    correctIndex: 0,
    explanation:
      'Cloud Trace es un sistema de rastreo distribuido que recopila datos de latencia y muestra cascadas de spans entre microservicios, bases de datos y APIs externas para localizar cuellos de botella exactos.',
    examTip:
      'Latencia distribuida entre microservicios (spans) = Cloud Trace. Uso continuo de CPU/memoria por función en producción = Cloud Profiler.',
    serviceRef: 'Cloud Trace',
  },
  {
    id: 'dev-5',
    topicId: 'devops',
    difficulty: 'Esencial',
    prompt:
      'Al desarrollar una aplicación en Cloud Run, ¿cómo debes emitir los registros (logs) para que Cloud Logging los ingiera automáticamente con niveles de severidad y campos buscables?',
    codeSnippet: `console.log(JSON.stringify({
  severity: "ERROR",
  message: "Fallo al validar pago",
  orderId: "ORD-9421"
}));`,
    options: [
      'Escribir logs estructurados en formato JSON hacia stdout / stderr.',
      'Guardar archivos .txt locales en el disco temporal /tmp del contenedor.',
      'Enviar los logs por correo electrónico en cada petición.',
      'Instalar el agente Ops Agent manualmente dentro de cada contenedor de Cloud Run.',
    ],
    correctIndex: 0,
    explanation:
      'Cloud Run captura automáticamente stdout y stderr y los envía a Cloud Logging. Al escribir JSON estructurado con el campo "severity", Cloud Logging indexa los campos y permite filtros y alertas precisas.',
    examTip:
      'En Cloud Run y GKE: escribe JSON estructurado a stdout/stderr. En Compute Engine VMs: instala el Ops Agent.',
    serviceRef: 'Cloud Logging',
  },
  {
    id: 'dev-6',
    topicId: 'devops',
    difficulty: 'Intermedio',
    prompt:
      'Necesitas archivar todos los logs de auditoría de tu proyecto durante 5 años a bajo costo para cumplimiento legal y, al mismo tiempo, consultar logs recientes con SQL analítico. ¿Qué mecanismo de Cloud Logging debes configurar?',
    options: [
      'Log Sinks (enrutadores) que exporten los logs hacia Cloud Storage (archivo) y BigQuery (análisis SQL).',
      'Aumentar la memoria RAM de las instancias de Cloud Run.',
      'Activar Cloud Trace con muestreo al 100%.',
      'Copiar manualmente los registros desde Logs Explorer cada semana.',
    ],
    correctIndex: 0,
    explanation:
      'Cloud Logging Log Router permite crear Sinks con filtros de inclusión/exclusión para enrutar logs automáticamente a Cloud Storage (archivo económico), BigQuery (análisis SQL) o Pub/Sub (streaming a SIEM externos).',
    examTip:
      'Exportar logs a largo plazo o a BigQuery/SIEM = Log Sinks en Log Router.',
    serviceRef: 'Cloud Logging Sinks',
  },
  {
    id: 'dev-7',
    topicId: 'devops',
    difficulty: 'Esencial',
    prompt:
      'Quieres recibir una alerta inmediata en Slack o correo cuando las excepciones no controladas en tu aplicación de producción aumenten bruscamente y ver los stack traces agrupados por causa raíz. ¿Qué servicio de observabilidad cumple esta función?',
    options: [
      'Error Reporting',
      'Cloud DNS',
      'Cloud Scheduler',
      'VPC Flow Logs',
    ],
    correctIndex: 0,
    explanation:
      'Cloud Error Reporting analiza continuamente los registros de fallos de aplicaciones en Cloud Run, GKE, App Engine y Compute Engine, agrupa stack traces idénticos y notifica cuando aparece un error nuevo o recurrente.',
    examTip:
      'Agrupación automática de stack traces y alertas de excepciones de app = Error Reporting.',
    serviceRef: 'Error Reporting',
  },
  {
    id: 'dev-8',
    topicId: 'devops',
    difficulty: 'Avanzado',
    prompt:
      'En una arquitectura de microservicios con SRE en GCP, quieres definir un Objetivo de Nivel de Servicio (SLO) de 99.9% de disponibilidad y recibir alertas cuando el presupuesto de error (error budget) se consuma demasiado rápido. ¿Dónde lo configuras?',
    options: [
      'Cloud Monitoring (Service Monitoring / SLOs y Alerting Policies)',
      'Artifact Registry',
      'Cloud Armor',
      'Cloud Deployment Manager',
    ],
    correctIndex: 0,
    explanation:
      'Cloud Monitoring incluye Service Monitoring nativo para definir SLIs, SLOs y alertas basadas en tasa de consumo del presupuesto de error (burn rate), integrándose con Cloud Run, GKE y App Engine.',
    examTip:
      'Métricas, dashboards, Uptime Checks, SLOs y alertas por burn rate = Cloud Monitoring.',
    serviceRef: 'Cloud Monitoring',
  },
];

/**
 * Banco maestro de 200 preguntas de opción múltiple de Google Cloud Platform:
 * - 1ra Unidad: 68 preguntas (fundamentos, virtualizacion, networking, security)
 * - 2da Unidad: 68 preguntas (compute, contenedores, serverless, K8s, Docker, Linux)
 * - 3ra Unidad: 64 preguntas (storage, messaging, devops)
 */
export const GCP_QUESTIONS: Question[] = [
  ...BASE_GCP_QUESTIONS,
  ...UNIT1_EXTRA_QUESTIONS,
  ...UNIT2_EXTRA_QUESTIONS,
  ...UNIT3_EXTRA_QUESTIONS,
];

