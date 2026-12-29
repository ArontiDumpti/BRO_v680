import { CalculationExercise, UnitId } from '../types/study';

export const UNIT1_EXERCISES: CalculationExercise[] = [
  // ===================== 1–8: EXAMEN REAL 1RA UNIDAD (FOTOS) =====================
  {
    id: 'u1-fill-1',
    unitId: 'unit-1',
    category: 'Fundamentos Cloud y GCP',
    difficulty: 'Esencial',
    segments: [
      'La función de Compute Engine (junto a los Managed Instance Groups) que permite agregar o quitar VMs de una aplicación automáticamente según las métricas de carga se llama ',
      '.',
    ],
    blanks: [
      {
        id: 'u1-autoscale',
        kind: 'text',
        displayAnswer: 'Autoescalado',
        acceptedAnswers: ['autoescalado', 'autoscaling', 'auto scaling', 'escalado automatico', 'escalamiento automatico'],
        unitLabel: 'función Compute Engine',
        placeholder: 'ej. Autoscaling',
        widthClass: 'w-40 sm:w-44',
      },
    ],
    formulaHint:
      'En inglés es "Autoscaling" y en español "Autoescalado": ajusta dinámicamente el número de instancias VM según CPU, solicitudes o métricas personalizadas.',
    steps: [
      'El Autoescalado (Autoscaling) de los Managed Instance Groups agrega VMs en picos de demanda y las reduce cuando baja la carga.',
      'No confundas esta funcionalidad con el comando gcloud compute instances (que solo crea o gestiona instancias manualmente).',
    ],
    examTip: 'Agregar/quitar VMs según carga = Autoescalado (Autoscaling). Reparar VMs caídas = Autohealing.',
  },
  {
    id: 'u1-fill-2',
    unitId: 'unit-1',
    category: 'Virtualización y VPC',
    difficulty: 'Esencial',
    segments: [
      'La conexión directa de redes entre dos VPC que permite direccionar tráfico entre ellas mediante direcciones IPv4 o IPv6 privadas sin pasar por Internet público se denomina ',
      '.',
    ],
    blanks: [
      {
        id: 'u1-peering',
        kind: 'text',
        displayAnswer: 'VPC Network Peering',
        acceptedAnswers: [
          'vpc network peering',
          'vpc peering',
          'peering',
          'peering de vpc',
          'intercambio de trafico entre redes de vpc',
          'intercambio de trafico vpc',
        ],
        unitLabel: 'servicio de conexión VPC',
        placeholder: 'ej. VPC Peering',
        widthClass: 'w-44 sm:w-52',
      },
    ],
    formulaHint:
      'Es el mecanismo nativo de GCP para emparejar ("peering") dos redes VPC usando IPs internas RFC 1918 o IPv6 privadas.',
    steps: [
      'VPC Network Peering conecta dos redes VPC (incluso en distintos proyectos u organizaciones) usando la red interna de Google.',
      'El tráfico nunca sale a Internet público y mantiene baja latencia sin necesidad de VPN ni IPs externas.',
    ],
    examTip: 'Conectar 2 VPC por IPs privadas = VPC Network Peering (NO LAN).',
  },
  {
    id: 'u1-fill-3',
    unitId: 'unit-1',
    category: 'Virtualización y VPC',
    difficulty: 'Esencial',
    segments: [
      'Un ambiente de red virtual, aislado y privado en la nube que se basa en el concepto de red definida por software (SDN) se denomina ',
      '.',
    ],
    blanks: [
      {
        id: 'u1-vpc',
        kind: 'text',
        displayAnswer: 'VPC',
        acceptedAnswers: ['vpc', 'virtual private cloud', 'nube privada virtual', 'red vpc'],
        unitLabel: 'concepto de red',
        placeholder: 'siglas o nombre',
        widthClass: 'w-36 sm:w-44',
      },
    ],
    formulaHint: 'Sus siglas en inglés son 3 letras: Virtual Private Cloud (Nube Privada Virtual).',
    steps: [
      'VPC (Virtual Private Cloud) abstrae switches, routers y firewalls físicos mediante redes definidas por software (SDN).',
      'En Google Cloud, cada VPC es un recurso global con subredes regionales.',
    ],
    examTip: 'Ambiente de red virtual aislado basado en SDN = VPC (Virtual Private Cloud).',
  },
  {
    id: 'u1-fill-4',
    unitId: 'unit-1',
    category: 'Virtualización y VPC',
    difficulty: 'Esencial',
    segments: [
      'La primera capa que se coloca sobre el hardware físico o sobre el sistema operativo host —pudiendo ser software, firmware o hardware— responsable de crear y ejecutar máquinas virtuales es el ',
      '.',
    ],
    blanks: [
      {
        id: 'u1-hypervisor',
        kind: 'text',
        displayAnswer: 'Hipervisor',
        acceptedAnswers: ['hipervisor', 'hypervisor', 'vmm', 'monitor de maquinas virtuales'],
        unitLabel: 'capa de virtualización',
        placeholder: 'término',
        widthClass: 'w-36 sm:w-44',
      },
    ],
    formulaHint:
      'También llamado VMM (Virtual Machine Monitor); ejemplos conocidos son KVM, VMware ESXi, Hyper-V y VirtualBox.',
    steps: [
      'El Hipervisor (Hypervisor) virtualiza CPU, memoria, red y almacenamiento para aislar múltiples VMs sobre un mismo servidor físico.',
      'Puede ser Tipo 1 (bare-metal, como KVM/ESXi) o Tipo 2 (hosted, como VirtualBox).',
    ],
    examTip: 'Capa encargada de crear y ejecutar máquinas virtuales = Hipervisor (Hypervisor).',
  },
  {
    id: 'u1-fill-5',
    unitId: 'unit-1',
    category: 'Fundamentos Cloud y GCP',
    difficulty: 'Esencial',
    segments: [
      'En Google Cloud Platform, los recursos físicos y virtuales se implementan geográficamente en ',
      ' y ',
      '.',
    ],
    blanks: [
      {
        id: 'u1-reg',
        kind: 'text',
        displayAnswer: 'regiones',
        acceptedAnswers: ['regiones', 'region'],
        unitLabel: 'ubicación 1',
        placeholder: 'ej. regiones',
        widthClass: 'w-32 sm:w-36',
      },
      {
        id: 'u1-zon',
        kind: 'text',
        displayAnswer: 'zonas',
        acceptedAnswers: ['zonas', 'zona'],
        unitLabel: 'ubicación 2',
        placeholder: 'ej. zonas',
        widthClass: 'w-32 sm:w-36',
      },
    ],
    unorderedTextBlanks: true,
    formulaHint:
      'Son los dos niveles geográficos de la infraestructura global de GCP (por ejemplo, us-central1 y us-central1-a). Puedes ponerlos en cualquier orden.',
    steps: [
      'Google Cloud organiza su infraestructura global en regiones (áreas geográficas independientes) compuestas por múltiples zonas (dominios de fallo aislados).',
      'No confundir con Cloud Shell, que es únicamente una terminal administrativa en el navegador.',
    ],
    examTip: '¿Dónde se implementan los recursos de GCP? En regiones y zonas (nunca en Cloud Shell).',
  },
  {
    id: 'u1-fill-6',
    unitId: 'unit-1',
    category: 'Fundamentos Cloud y GCP',
    difficulty: 'Esencial',
    segments: [
      'El modelo de servicio en la nube que proporciona capacidades de red, almacenamiento y computación sin procesar, organizadas virtualmente en recursos similares a los centros de datos físicos, es ',
      '.',
    ],
    blanks: [
      {
        id: 'u1-iaas',
        kind: 'text',
        displayAnswer: 'IaaS',
        acceptedAnswers: ['iaas', 'infraestructura como servicio', 'infrastructure as a service'],
        unitLabel: 'modelo de servicio',
        placeholder: 'ej. IaaS',
        widthClass: 'w-36 sm:w-44',
      },
    ],
    formulaHint: 'Es uno de los tres modelos base de la nube (IaaS, PaaS o SaaS).',
    steps: [
      'IaaS (Infraestructura como Servicio) entrega cómputo, almacenamiento y redes virtualizadas bajo demanda.',
      'Compute Engine es un producto concreto de GCP dentro del modelo IaaS, pero la pregunta se refiere al modelo de servicio general: IaaS.',
    ],
    examTip: 'Cómputo, red y almacenamiento sin procesar similares a un datacenter físico = IaaS.',
  },
  {
    id: 'u1-fill-7',
    unitId: 'unit-1',
    category: 'Fundamentos Cloud y GCP',
    difficulty: 'Esencial',
    segments: [
      'En la jerarquía de recursos de Google Cloud (Organización → Carpetas → ... → Recursos), la entidad base obligatoria en la que se organizan, facturan y habilitan APIs para los recursos son los ',
      '.',
    ],
    blanks: [
      {
        id: 'u1-proj',
        kind: 'text',
        displayAnswer: 'proyectos',
        acceptedAnswers: ['proyectos', 'proyecto', 'projects', 'project'],
        unitLabel: 'entidad de jerarquía',
        placeholder: 'ej. proyectos',
        widthClass: 'w-36 sm:w-40',
      },
    ],
    formulaHint:
      'Todo recurso en GCP (una VM, un bucket, una VPC) debe pertenecer obligatoriamente a esta entidad.',
    steps: [
      'Los Proyectos (Projects) son la unidad organizativa base de GCP: agrupan recursos, definen facturación, cuotas, permisos IAM y APIs habilitadas.',
      'Cloud Shell NO es una entidad de la jerarquía de recursos.',
    ],
    examTip: 'Jerarquía GCP: Organización → Carpetas → Proyectos → Recursos.',
  },
  {
    id: 'u1-fill-8',
    unitId: 'unit-1',
    category: 'Fundamentos Cloud y GCP',
    difficulty: 'Intermedio',
    segments: [
      'Las redes VPC en Google Cloud se pueden crear en dos modos principales: modo ',
      ' (crea una subred por cada región automáticamente) y modo ',
      ' (el administrador define manualmente sus subredes y rangos CIDR).',
    ],
    blanks: [
      {
        id: 'u1-auto',
        kind: 'text',
        displayAnswer: 'automático',
        acceptedAnswers: ['automatico', 'auto', 'auto mode'],
        unitLabel: 'modo 1',
        placeholder: 'modo 1',
        widthClass: 'w-36 sm:w-40',
      },
      {
        id: 'u1-custom',
        kind: 'text',
        displayAnswer: 'personalizado',
        acceptedAnswers: ['personalizado', 'custom', 'custom mode'],
        unitLabel: 'modo 2',
        placeholder: 'modo 2',
        widthClass: 'w-36 sm:w-44',
      },
    ],
    formulaHint:
      'En inglés son "Auto mode" y "Custom mode". En producción siempre se recomienda el segundo para evitar solapamiento de IPs.',
    steps: [
      'Modo automático: GCP crea subredes en todas las regiones usando rangos 10.128.0.0/9.',
      'Modo personalizado: brinda control total sobre qué regiones tienen subredes y qué rangos IP privados asignar.',
    ],
    examTip: 'Tipos de VPC en GCP: Automático y Personalizado (nunca "pública y privada").',
  },

  // ===================== 9–15: VIRTUALIZACIÓN Y COMANDOS LINUX UBUNTU IaaS =====================
  {
    id: 'u1-fill-9',
    unitId: 'unit-1',
    category: 'Virtualización y VPC',
    difficulty: 'Esencial',
    segments: [
      'El hipervisor nativo integrado en el kernel de Linux que permite convertir a Ubuntu Server en un anfitrión de virtualización Tipo 1 con aceleración por hardware se llama ',
      '.',
    ],
    blanks: [
      {
        id: 'u1-kvm',
        kind: 'text',
        displayAnswer: 'KVM',
        acceptedAnswers: ['kvm', 'kernel-based virtual machine', 'kernel based virtual machine', 'qemu-kvm', 'qemu/kvm'],
        unitLabel: 'hipervisor Linux',
        placeholder: 'siglas',
        widthClass: 'w-32 sm:w-36',
      },
    ],
    formulaHint: 'Sus siglas en inglés significan Kernel-based Virtual Machine (3 letras).',
    steps: [
      'KVM transforma el kernel de Linux en un hipervisor capaz de ejecutar VMs con rendimiento cercano al nativo usando Intel VT-x o AMD-V.',
      'Se complementa con QEMU para emulación de dispositivos y con libvirt para su gestión.',
    ],
    examTip: 'Hipervisor nativo en Linux/Ubuntu y base de muchas nubes IaaS (como OpenStack y GCP) = KVM.',
  },
  {
    id: 'u1-fill-10',
    unitId: 'unit-1',
    category: 'Comandos Linux Ubuntu IaaS',
    difficulty: 'Esencial',
    segments: [
      'Antes de instalar paquetes en un servidor Ubuntu recién aprovisionado, el comando que sincroniza los índices locales de repositorios de software es sudo ',
      ' update.',
    ],
    blanks: [
      {
        id: 'u1-apt',
        kind: 'text',
        displayAnswer: 'apt',
        acceptedAnswers: ['apt', 'apt-get'],
        unitLabel: 'gestor de paquetes',
        placeholder: 'comando',
        widthClass: 'w-28 sm:w-32',
      },
    ],
    formulaHint: 'Es el gestor de paquetes estándar de Debian y Ubuntu.',
    steps: [
      'sudo apt update descarga la lista actualizada de versiones disponibles desde los repositorios configurados en /etc/apt/sources.list.',
      'Luego suele ejecutarse sudo apt upgrade -y para instalar las actualizaciones.',
    ],
    examTip: 'Primer paso en cualquier laboratorio Ubuntu IaaS: sudo apt update && sudo apt upgrade -y.',
  },
  {
    id: 'u1-fill-11',
    unitId: 'unit-1',
    category: 'Comandos Linux Ubuntu IaaS',
    difficulty: 'Esencial',
    segments: [
      'En un host Ubuntu con KVM y libvirt instalados, el comando que lista todas las máquinas virtuales (tanto encendidas como apagadas) es ',
      '.',
    ],
    blanks: [
      {
        id: 'u1-virsh',
        kind: 'text',
        displayAnswer: 'virsh list --all',
        acceptedAnswers: ['virsh list --all', 'sudo virsh list --all', 'virsh list'],
        unitLabel: 'comando libvirt',
        placeholder: 'ej. virsh ...',
        widthClass: 'w-44 sm:w-48',
      },
    ],
    formulaHint: 'Usa la herramienta CLI de libvirt (virsh) seguida de la suborden list y la bandera --all.',
    steps: [
      'virsh list muestra solo los dominios (VMs) activos en ejecución.',
      'Al añadir --all (virsh list --all), se muestran también las VMs apagadas o pausadas.',
    ],
    examTip: 'Comandos clave de virsh: virsh list --all, virsh start <vm>, virsh shutdown <vm>, virsh autostart <vm>.',
  },
  {
    id: 'u1-fill-12',
    unitId: 'unit-1',
    category: 'Comandos Linux Ubuntu IaaS',
    difficulty: 'Intermedio',
    segments: [
      'Para verificar que el servicio del demonio de virtualización libvirtd está activo y corriendo en Ubuntu Server se ejecuta sudo ',
      ' status libvirtd.',
    ],
    blanks: [
      {
        id: 'u1-systemctl',
        kind: 'text',
        displayAnswer: 'systemctl',
        acceptedAnswers: ['systemctl'],
        unitLabel: 'gestor systemd',
        placeholder: 'comando',
        widthClass: 'w-36 sm:w-40',
      },
    ],
    formulaHint: 'Es la herramienta de control de servicios de systemd en Linux moderno (Ubuntu 16.04+).',
    steps: [
      'sudo systemctl status libvirtd muestra si el servicio está active (running) y sus últimos registros.',
      'Para habilitarlo automáticamente en cada arranque se usa sudo systemctl enable --now libvirtd.',
    ],
    examTip: 'Gestionar demonios en Ubuntu IaaS (libvirtd, nginx, ssh, docker) = systemctl.',
  },
  {
    id: 'u1-fill-13',
    unitId: 'unit-1',
    category: 'Comandos Linux Ubuntu IaaS',
    difficulty: 'Intermedio',
    segments: [
      'Para crear una imagen de disco virtual de 20 GB en formato QCOW2 antes de aprovisionar una VM en KVM se utiliza el comando ',
      ' create -f qcow2 vm1.qcow2 20G.',
    ],
    blanks: [
      {
        id: 'u1-qemuimg',
        kind: 'text',
        displayAnswer: 'qemu-img',
        acceptedAnswers: ['qemu-img'],
        unitLabel: 'herramienta de discos',
        placeholder: 'comando',
        widthClass: 'w-36 sm:w-40',
      },
    ],
    formulaHint: 'Combina el nombre del emulador QEMU con "img" separado por un guion.',
    steps: [
      'qemu-img permite crear, convertir, redimensionar e inspeccionar imágenes de disco virtual (qcow2, raw, vmdk).',
      'La opción -f qcow2 selecciona el formato con aprovisionamiento dinámico y soporte de snapshots.',
    ],
    examTip: 'Discos virtuales KVM = qemu-img create -f qcow2 <archivo> <tamaño>.',
  },
  {
    id: 'u1-fill-14',
    unitId: 'unit-1',
    category: 'Comandos Linux Ubuntu IaaS',
    difficulty: 'Esencial',
    segments: [
      'En Ubuntu Server, la herramienta simplificada de firewall que permite abrir puertos como SSH (sudo ',
      ' allow 22/tcp) y proteger una instancia IaaS se conoce por sus siglas de tres letras.',
    ],
    blanks: [
      {
        id: 'u1-ufw',
        kind: 'text',
        displayAnswer: 'ufw',
        acceptedAnswers: ['ufw'],
        unitLabel: 'firewall Ubuntu',
        placeholder: '3 letras',
        widthClass: 'w-24 sm:w-28',
      },
    ],
    formulaHint: 'Significa Uncomplicated Firewall (cortafuegos sin complicaciones) y envuelve a iptables/nftables en Ubuntu.',
    steps: [
      'UFW facilita definir reglas de entrada y salida en Ubuntu: sudo ufw allow 22/tcp, sudo ufw allow 80/tcp, sudo ufw enable.',
      'Con sudo ufw status verbose verificas las reglas activas.',
    ],
    examTip: 'Firewall por defecto en Ubuntu Server IaaS = UFW.',
  },
  {
    id: 'u1-fill-15',
    unitId: 'unit-1',
    category: 'Comandos Linux Ubuntu IaaS',
    difficulty: 'Intermedio',
    segments: [
      'En una instancia Linux Ubuntu, el comando que muestra en forma de árbol todos los dispositivos de bloque, discos acoplados y sus puntos de montaje es ',
      ', y para aplicar cambios de red YAML en /etc/netplan/ se ejecuta sudo ',
      ' apply.',
    ],
    blanks: [
      {
        id: 'u1-lsblk',
        kind: 'text',
        displayAnswer: 'lsblk',
        acceptedAnswers: ['lsblk', 'lsblk -f'],
        unitLabel: 'comando discos',
        placeholder: 'ej. lsblk',
        widthClass: 'w-28 sm:w-32',
      },
      {
        id: 'u1-netplan',
        kind: 'text',
        displayAnswer: 'netplan',
        acceptedAnswers: ['netplan'],
        unitLabel: 'comando red Ubuntu',
        placeholder: 'ej. netplan',
        widthClass: 'w-32 sm:w-36',
      },
    ],
    formulaHint:
      'El primero abrevia "list block devices" (lsblk); el segundo gestiona los archivos YAML de red en Ubuntu Server.',
    steps: [
      'lsblk lista discos (sda, sdb, vda), particiones, tamaños y puntos de montaje de forma clara.',
      'sudo netplan apply aplica la configuración de IPs estáticas y bridges definida en /etc/netplan/*.yaml.',
    ],
    examTip: 'Discos en árbol = lsblk; espacio libre = df -h; red persistente Ubuntu = sudo netplan apply.',
  },
];

export const UNIT2_CALCULATIONS: CalculationExercise[] = [
  // ===================== 1–5: CÁLCULOS BASE =====================
  {
    id: 'calc-1',
    unitId: 'unit-2',
    category: 'Cálculo (VM, Cloud Run y Traffic)',
    difficulty: 'Esencial',
    segments: [
      'Un host de 128 GB de RAM reserva 8 GB para el sistema operativo anfitrión. Cada aplicación necesita 2 GB de memoria propia y, si corre en VM, suma 4 GB de SO invitado. Según la RAM, el host admite ',
      ' aplicaciones con una VM para cada una y ',
      ' con un contenedor para cada una.',
    ],
    blanks: [
      { id: 'vm-1', kind: 'number', answer: 20, displayAnswer: '20', unitLabel: 'VMs', placeholder: 'número' },
      { id: 'cont-1', kind: 'number', answer: 60, displayAnswer: '60', unitLabel: 'contenedores', placeholder: 'número' },
    ],
    formulaHint:
      'RAM útil = 128 − 8 = 120 GB. Divide entre (2 + 4 = 6 GB) para VMs y entre 2 GB para contenedores.',
    steps: [
      'RAM disponible tras reserva del host: 128 GB − 8 GB = 120 GB.',
      'Memoria por VM: 2 GB (app) + 4 GB (SO invitado) = 6 GB → 120 ÷ 6 = 20 aplicaciones en VM.',
      'Memoria por contenedor (comparten el kernel del host): 2 GB → 120 ÷ 2 = 60 aplicaciones en contenedores.',
    ],
    examTip:
      'Siempre resta primero la reserva del SO anfitrión antes de dividir; los contenedores no suman SO invitado.',
  },
  {
    id: 'calc-2',
    unitId: 'unit-2',
    category: 'Cálculo (VM, Cloud Run y Traffic)',
    difficulty: 'Esencial',
    segments: [
      'Un servicio de Cloud Run tiene un máximo de 6 instancias y admite 40 solicitudes simultáneas por instancia. Si cada solicitud tarda 0.20 s, el servicio puede atender como máximo ',
      ' solicitudes por segundo.',
    ],
    blanks: [
      { id: 'rps-2', kind: 'number', answer: 1200, displayAnswer: '1200', unitLabel: 'req/s', placeholder: 'número' },
    ],
    formulaHint:
      'Capacidad máxima (req/s) = (Instancias máximas × Concurrencia por instancia) ÷ Tiempo por solicitud (s).',
    steps: [
      'Concurrencia total: 6 instancias × 40 solicitudes/instancia = 240 solicitudes simultáneas.',
      'Rendimiento máximo (Ley de Little): 240 ÷ 0.20 s = 1200 solicitudes por segundo.',
    ],
    examTip: 'Dividir entre 0.20 equivale a multiplicar por 5: 240 × 5 = 1200.',
  },
  {
    id: 'calc-3',
    unitId: 'unit-2',
    category: 'Cálculo (VM, Cloud Run y Traffic)',
    difficulty: 'Intermedio',
    segments: [
      'En App Engine, la versión v1 falla en el 2 % de sus solicitudes y la v2 en el 12 %. Si el servicio registra un 4 % de error global con el tráfico repartido entre ambas, el porcentaje de tráfico que recibe v2 es ',
      ' %.',
    ],
    blanks: [
      { id: 'v2-3', kind: 'number', answer: 20, displayAnswer: '20', unitLabel: '%', placeholder: 'número' },
    ],
    formulaHint:
      'Error global = e₁·(1 − p) + e₂·p. Despeja p = (Error global − e₁) ÷ (e₂ − e₁) y multiplícalo por 100.',
    steps: [
      'Planteamos el promedio ponderado: 2·(1 − p) + 12·p = 4.',
      'Simplificamos: 2 + 10p = 4 → 10p = 2 → p = 0.20.',
      'En porcentaje: 0.20 × 100 = 20 % del tráfico hacia v2 (y 80 % hacia v1).',
    ],
    examTip: 'Atajo rápido: (4 − 2) ÷ (12 − 2) = 2 ÷ 10 = 20 %.',
  },
  {
    id: 'calc-4',
    unitId: 'unit-2',
    category: 'Cálculo (VM, Cloud Run y Traffic)',
    difficulty: 'Intermedio',
    segments: [
      'Un nodo de cómputo tiene 32 GB de RAM disponibles tras descontar la reserva del sistema. Si cada VM requiere 6 GB totales (2 GB app + 4 GB SO) y cada contenedor requiere 2 GB, la diferencia máxima de instancias que caben a favor de los contenedores es ',
      ' instancias.',
    ],
    blanks: [
      { id: 'diff-4', kind: 'number', answer: 11, displayAnswer: '11', unitLabel: 'instancias', placeholder: 'número' },
    ],
    formulaHint:
      'Calcula cuántas instancias ENTERAS caben con floor(32 ÷ 6) y floor(32 ÷ 2), luego réstalas.',
    steps: [
      'Máximo de VMs enteras: ⌊32 ÷ 6⌋ = 5 VMs (sobran 2 GB).',
      'Máximo de contenedores enteros: ⌊32 ÷ 2⌋ = 16 contenedores.',
      'Diferencia a favor de los contenedores: 16 − 5 = 11 instancias.',
    ],
    examTip: 'No existen fracciones de VM: al calcular capacidad máxima siempre redondea hacia abajo.',
  },
  {
    id: 'calc-5',
    unitId: 'unit-2',
    category: 'Cálculo (VM, Cloud Run y Traffic)',
    difficulty: 'Intermedio',
    segments: [
      'En Cloud Run, una aplicación tarda 0.50 s por solicitud y se configura con 80 solicitudes simultáneas por instancia para sostener un pico de 480 solicitudes por segundo. El mínimo de instancias necesarias es ',
      ' instancias.',
    ],
    blanks: [
      { id: 'inst-5', kind: 'number', answer: 3, displayAnswer: '3', unitLabel: 'instancias', placeholder: 'número' },
    ],
    formulaHint:
      'Capacidad por instancia = 80 ÷ 0.50. Divide el pico de 480 req/s entre esa capacidad (redondeando hacia arriba si hay decimales).',
    steps: [
      'Capacidad de 1 instancia: 80 ÷ 0.50 s = 160 req/s.',
      'Instancias mínimas necesarias: 480 ÷ 160 = 3 instancias.',
    ],
    examTip: 'Alternativa: concurrencia pico = 480 × 0.50 = 240 solicitudes simultáneas → 240 ÷ 80 = 3 instancias.',
  },

  // ===================== 6–11: EJERCICIOS DEL EXAMEN REAL (TEXTO) =====================
  {
    id: 'calc-6',
    unitId: 'unit-2',
    category: 'Arquitectura GCP y Migración',
    difficulty: 'Intermedio',
    segments: [
      'Una facturación antigua seguirá en el servidor local durante este año hasta ser reemplazada el próximo año por un servicio SaaS equivalente, descartando el programa actual. La estrategia actual es ',
      ' y la prevista para el próximo año es ',
      '.',
    ],
    blanks: [
      {
        id: 'strat-now',
        kind: 'text',
        displayAnswer: 'Retain',
        acceptedAnswers: ['retain', 'retener', 'mantener'],
        unitLabel: 'estrategia actual',
        placeholder: 'ej. Retain',
        widthClass: 'w-36 sm:w-40',
      },
      {
        id: 'strat-next',
        kind: 'text',
        displayAnswer: 'Repurchase',
        acceptedAnswers: ['repurchase', 'recomprar', 'reemplazar por saas', 'recompra'],
        unitLabel: 'estrategia futura',
        placeholder: 'ej. Repurchase',
        widthClass: 'w-36 sm:w-44',
      },
    ],
    formulaHint:
      'Recuerda las estrategias 6R/7R de migración a la nube: mantener temporalmente on-premise (Retain / Retener) vs. sustituir por un producto SaaS (Repurchase / Recomprar).',
    steps: [
      'Mantener la aplicación en el servidor local sin migrarla todavía corresponde a Retain (Retener).',
      'Descartar el software actual y adoptar un servicio SaaS equivalente corresponde a Repurchase (Recomprar).',
    ],
    examTip:
      'Diferencia clave: Rehost = lift-and-shift a VM; Refactor = rediseñar código; Retain = dejar on-premise; Repurchase = cambiar a SaaS; Retire = apagar.',
  },
  {
    id: 'calc-7',
    unitId: 'unit-2',
    category: 'Cálculo (VM, Cloud Run y Traffic)',
    difficulty: 'Esencial',
    segments: [
      'Un host de 64 GB de RAM reserva 4 GB para su propio funcionamiento. Una aplicación requiere 1 GB; si corre en VM, se suman 3 GB del sistema operativo invitado. Según la RAM, el host admite ',
      ' aplicaciones con una VM para cada una y ',
      ' con un contenedor para cada una.',
    ],
    blanks: [
      { id: 'vm-7', kind: 'number', answer: 15, displayAnswer: '15', unitLabel: 'VMs', placeholder: 'número' },
      { id: 'cont-7', kind: 'number', answer: 60, displayAnswer: '60', unitLabel: 'contenedores', placeholder: 'número' },
    ],
    formulaHint:
      'RAM útil = 64 − 4 = 60 GB. Cada VM consume 1 + 3 = 4 GB y cada contenedor consume 1 GB.',
    steps: [
      'RAM disponible en el host: 64 GB − 4 GB = 60 GB.',
      'Con VM (1 GB app + 3 GB SO invitado = 4 GB): 60 ÷ 4 = 15 aplicaciones.',
      'Con contenedores (1 GB por app): 60 ÷ 1 = 60 aplicaciones.',
    ],
    examTip: 'Aquí los contenedores ofrecen 4× mayor densidad de RAM que las VMs (60 frente a 15).',
  },
  {
    id: 'calc-8',
    unitId: 'unit-2',
    category: 'Cálculo (VM, Cloud Run y Traffic)',
    difficulty: 'Esencial',
    segments: [
      'Un servicio de Cloud Run tiene un máximo de 4 instancias y admite 50 solicitudes simultáneas por instancia. Si cada solicitud tarda 0,25 s, el servicio puede atender como máximo ',
      ' solicitudes por segundo.',
    ],
    blanks: [
      { id: 'rps-8', kind: 'number', answer: 800, displayAnswer: '800', unitLabel: 'req/s', placeholder: 'número' },
    ],
    formulaHint:
      'Multiplica instancias × concurrencia y divide entre 0.25 s (o multiplica por 4).',
    steps: [
      'Concurrencia máxima del servicio: 4 instancias × 50 solicitudes = 200 solicitudes simultáneas.',
      'Como cada solicitud dura 0.25 s (4 ciclos por segundo): 200 ÷ 0.25 = 800 solicitudes por segundo.',
    ],
    examTip: 'Dividir entre 0.25 siempre equivale a multiplicar por 4.',
  },
  {
    id: 'calc-9',
    unitId: 'unit-2',
    category: 'Arquitectura GCP y Migración',
    difficulty: 'Intermedio',
    segments: [
      'Una empresa traslada su sistema de una VM de Compute Engine a App Engine. De las capas aplicación, datos, runtime, middleware y sistema operativo, las que dejan de estar a su cargo son ',
      ', ',
      ' y ',
      '.',
    ],
    blanks: [
      {
        id: 'layer-1',
        kind: 'text',
        displayAnswer: 'runtime',
        acceptedAnswers: ['runtime', 'entorno de ejecucion'],
        unitLabel: 'capa 1',
        placeholder: 'capa 1',
        widthClass: 'w-32 sm:w-36',
      },
      {
        id: 'layer-2',
        kind: 'text',
        displayAnswer: 'middleware',
        acceptedAnswers: ['middleware'],
        unitLabel: 'capa 2',
        placeholder: 'capa 2',
        widthClass: 'w-32 sm:w-36',
      },
      {
        id: 'layer-3',
        kind: 'text',
        displayAnswer: 'sistema operativo',
        acceptedAnswers: ['sistema operativo', 'so', 'os'],
        unitLabel: 'capa 3',
        placeholder: 'capa 3',
        widthClass: 'w-40 sm:w-44',
      },
    ],
    unorderedTextBlanks: true,
    formulaHint:
      'Compute Engine es IaaS (gestionas desde SO hacia arriba). App Engine es PaaS (solo gestionas aplicación y datos). Puedes escribir las 3 capas en cualquier orden.',
    steps: [
      'En IaaS (Compute Engine), el cliente administra: sistema operativo, middleware, runtime, datos y aplicación.',
      'En PaaS (App Engine), Google pasa a administrar: sistema operativo, middleware y runtime.',
      'Por tanto, esas 3 capas dejan de estar a cargo de la empresa (solo conserva aplicación y datos).',
    ],
    examTip: 'En PaaS (App Engine) el cliente únicamente controla Código/Aplicación y Datos.',
  },
  {
    id: 'calc-10',
    unitId: 'unit-2',
    category: 'Cálculo (VM, Cloud Run y Traffic)',
    difficulty: 'Intermedio',
    segments: [
      'En App Engine, v1 falla en el 1 % de sus solicitudes y v2 en el 21 % de las suyas. Con el tráfico dividido entre ambas, el servicio registra 3 % de error global. El porcentaje de tráfico que recibe v2 es ',
      ' %.',
    ],
    blanks: [
      { id: 'v2-10', kind: 'number', answer: 10, displayAnswer: '10', unitLabel: '%', placeholder: 'número' },
    ],
    formulaHint:
      'Usa la fórmula de mezcla: 1·(1 − p) + 21·p = 3 y despeja p en porcentaje.',
    steps: [
      'Ecuación ponderada: 1·(1 − p) + 21·p = 3.',
      'Simplificamos: 1 + 20p = 3 → 20p = 2 → p = 0.10.',
      'Resultado: v2 recibe el 10 % del tráfico (y v1 recibe el 90 %).',
    ],
    examTip: 'Atajo directo: (3 − 1) ÷ (21 − 1) = 2 ÷ 20 = 0.10 = 10 %.',
  },
  {
    id: 'calc-11',
    unitId: 'unit-2',
    category: 'Arquitectura GCP y Migración',
    difficulty: 'Intermedio',
    segments: [
      'Un sistema guarda el saldo de cada cuenta en una fila distinta de Bigtable. En una transferencia, se debita la cuenta A y ocurre un fallo antes de acreditar la cuenta B; Bigtable no revierte el débito porque solo garantiza la atomicidad a nivel de ',
      '.',
    ],
    blanks: [
      {
        id: 'bt-atom',
        kind: 'text',
        displayAnswer: 'fila',
        acceptedAnswers: ['fila', 'una fila', 'una sola fila', 'fila individual', 'single row', 'single-row', 'row'],
        unitLabel: 'nivel de atomicidad',
        placeholder: 'ej. fila',
        widthClass: 'w-32 sm:w-40',
      },
    ],
    formulaHint:
      'Bigtable es una base NoSQL de columna ancha sin transacciones ACID multi-fila; su unidad atómica es individual.',
    steps: [
      'Cloud Bigtable garantiza atomicidad únicamente sobre mutaciones dentro de una sola fila (single-row atomicity).',
      'Como la cuenta A y la cuenta B están en filas diferentes, no existe transacción ACID que revierta ambas automáticamente.',
    ],
    examTip:
      'Si necesitas transacciones ACID multi-fila con consistencia fuerte global en GCP, la alternativa correcta es Cloud Spanner (o Cloud SQL a nivel regional).',
  },

  // ===================== 12–20: COMPLETACIÓN DEL EXAMEN REAL (FOTOS) =====================
  {
    id: 'calc-12',
    unitId: 'unit-2',
    category: 'Arquitectura GCP y Migración',
    difficulty: 'Esencial',
    segments: [
      'Al ocurrir un error HTTP 500 en una aplicación desplegada en Google Cloud, el servicio que permite consultar, filtrar y analizar en tiempo real los registros generados por la aplicación y el entorno de ejecución para identificar la causa raíz del fallo es ',
      '.',
    ],
    blanks: [
      {
        id: 'gcp-log',
        kind: 'text',
        displayAnswer: 'Cloud Logging',
        acceptedAnswers: ['cloud logging', 'logging', 'logs explorer', 'google cloud logging'],
        unitLabel: 'servicio GCP',
        placeholder: 'servicio GCP',
        widthClass: 'w-40 sm:w-48',
      },
    ],
    formulaHint:
      'No lo confundas con Cloud Monitoring (métricas/alertas). Piensa en el servicio encargado específicamente de registros (logs).',
    steps: [
      'Cloud Logging recopila, almacena, filtra y analiza registros (logs) en tiempo real mediante Logs Explorer.',
      'Cloud Monitoring se enfoca en métricas numéricas, dashboards y alertas, no en el texto detallado de los registros de error.',
    ],
    examTip: 'Trampa clásica de examen: registros/logs = Cloud Logging; métricas/CPU/SLOs = Cloud Monitoring; latencia distribuida = Cloud Trace.',
  },
  {
    id: 'calc-13',
    unitId: 'unit-2',
    category: 'Docker, Kubernetes y Linux',
    difficulty: 'Esencial',
    segments: [
      'Al diseñar una arquitectura de red en Google Cloud Platform donde un servidor web en una subred (10.0.10.0/24) necesita consultar una base de datos MySQL en otra instancia o subred aislada sin exponer el servicio a Internet, el puerto TCP predeterminado que debe autorizarse en la regla de firewall de VPC de destino es el ',
      '.',
    ],
    blanks: [
      { id: 'mysql-port', kind: 'number', answer: 3306, displayAnswer: '3306', unitLabel: 'puerto TCP', placeholder: 'puerto' },
    ],
    formulaHint:
      'Recuerda los puertos estándar de bases de datos: PostgreSQL usa 5432, SQL Server usa 1433, HTTP alternativo 8080 y MySQL usa...',
    steps: [
      'El puerto TCP estándar de MySQL es 3306.',
      'La regla de firewall de ingreso (ingress) debe permitir tcp:3306 únicamente desde el rango de la subred web (10.0.10.0/24), nunca desde 0.0.0.0/0.',
    ],
    examTip: 'Puertos obligatorios para examen: HTTP 80, HTTPS 443, SSH 22, MySQL 3306, PostgreSQL 5432, Redis 6379.',
  },
  {
    id: 'calc-14',
    unitId: 'unit-2',
    category: 'Docker, Kubernetes y Linux',
    difficulty: 'Esencial',
    segments: [
      'Después de publicar una actualización, el equipo detecta errores funcionales que afectan a los usuarios. Para recuperar el funcionamiento de una versión anterior sin reconstruir toda la aplicación, debe realizar un procedimiento conocido como ',
      '.',
    ],
    blanks: [
      {
        id: 'rollback-14',
        kind: 'text',
        displayAnswer: 'rollback',
        acceptedAnswers: ['rollback', 'roll back', 'reversion'],
        unitLabel: 'procedimiento',
        placeholder: 'término',
        widthClass: 'w-36 sm:w-40',
      },
    ],
    formulaHint:
      'Es el término estándar en DevOps, App Engine, Cloud Run y Kubernetes para volver rápidamente a la revisión estable anterior.',
    steps: [
      'Un rollback redirige el tráfico hacia una revisión o versión estable previa que ya está desplegada/almacenada.',
      'Evita esperar una nueva compilación mientras se investiga la falla en el entorno de desarrollo.',
    ],
    examTip: 'Tanto App Engine como Cloud Run guardan revisiones inmutables que permiten rollback en segundos.',
  },
  {
    id: 'calc-15',
    unitId: 'unit-2',
    category: 'Docker, Kubernetes y Linux',
    difficulty: 'Esencial',
    segments: [
      'En un servidor se ejecutan comandos Docker desde diferentes terminales. El componente en segundo plano encargado de administrar las imágenes, contenedores, redes y volúmenes es el ',
      '.',
    ],
    blanks: [
      {
        id: 'dockerd-15',
        kind: 'text',
        displayAnswer: 'Docker Daemon',
        acceptedAnswers: ['docker daemon', 'dockerd', 'daemon de docker', 'demonio de docker', 'daemon'],
        unitLabel: 'componente Docker',
        placeholder: 'componente',
        widthClass: 'w-40 sm:w-48',
      },
    ],
    formulaHint:
      'Docker usa arquitectura cliente-servidor: la CLI es el Docker Client, y el proceso servidor (dockerd) que escucha la API es...',
    steps: [
      'El Docker Client (comando docker) envía peticiones a la API REST del Docker Daemon (dockerd).',
      'El Docker Daemon es quien construye, ejecuta y administra imágenes, contenedores, redes y volúmenes en el host.',
    ],
    examTip: 'No confundas Docker Daemon (gestor local de contenedores en un host) con Kubernetes (orquestador de múltiples nodos).',
  },
  {
    id: 'calc-16',
    unitId: 'unit-2',
    category: 'Docker, Kubernetes y Linux',
    difficulty: 'Esencial',
    segments: [
      'Dado que las direcciones IP de los Pods son dinámicas y cambiantes, el recurso de Kubernetes que proporciona un punto de acceso de red estable y distribuye el tráfico hacia los Pods correspondientes es el ',
      '.',
    ],
    blanks: [
      {
        id: 'k8s-svc',
        kind: 'text',
        displayAnswer: 'Service',
        acceptedAnswers: ['service', 'servicio', 'kubernetes service', 'k8s service'],
        unitLabel: 'recurso K8s',
        placeholder: 'recurso K8s',
        widthClass: 'w-36 sm:w-40',
      },
    ],
    formulaHint:
      'Es el objeto de Kubernetes (ClusterIP, NodePort o LoadBalancer) que abstrae un conjunto de Pods seleccionados mediante labels.',
    steps: [
      'Los Pods son efímeros: si uno muere y se recrea, recibe una IP distinta.',
      'Un Kubernetes Service mantiene una IP virtual y un nombre DNS estables, balanceando el tráfico hacia los Pods saludables que coincidan con su selector.',
    ],
    examTip: 'IP estable + balanceo hacia Pods en Kubernetes = Service (NO Red VPC).',
  },
  {
    id: 'calc-17',
    unitId: 'unit-2',
    category: 'Arquitectura GCP y Migración',
    difficulty: 'Esencial',
    segments: [
      'Cuando una aplicación en Cloud Run no recibe tráfico y su escala se reduce a 0 instancias, la llegada de una nueva solicitud puede obligar a iniciar una instancia desde cero, generando un retraso inicial de arranque conocido como ',
      '.',
    ],
    blanks: [
      {
        id: 'coldstart-17',
        kind: 'text',
        displayAnswer: 'cold start',
        acceptedAnswers: ['cold start', 'cold-start', 'arranque en frio', 'inicio en frio'],
        unitLabel: 'fenómeno',
        placeholder: 'término',
        widthClass: 'w-36 sm:w-44',
      },
    ],
    formulaHint:
      'Término en inglés (o su traducción directa: arranque en frío) para la latencia de levantar una nueva instancia serverless desde cero.',
    steps: [
      'Al escalar a cero no hay contenedores activos en memoria.',
      'La primera petición sufre el tiempo de arranque del contenedor e inicialización de la app: eso se denomina cold start (arranque en frío).',
      'Se mitiga configurando --min-instances=1 o superior.',
    ],
    examTip: 'Escala a 0 → primera petición lenta = cold start (evita escribir simplemente "delay").',
  },
  {
    id: 'calc-18',
    unitId: 'unit-2',
    category: 'Docker, Kubernetes y Linux',
    difficulty: 'Intermedio',
    segments: [
      'El controlador del plano de control de Kubernetes que decide en qué nodo se despliega cada Pod (asignando los Pods recién creados a un nodo adecuado del clúster según recursos y políticas) es ',
      '.',
    ],
    blanks: [
      {
        id: 'k8s-sched',
        kind: 'text',
        displayAnswer: 'kube-scheduler',
        acceptedAnswers: ['kube-scheduler', 'scheduler', 'kube scheduler', 'programador'],
        unitLabel: 'componente control plane',
        placeholder: 'ej. kube-...',
        widthClass: 'w-40 sm:w-48',
      },
    ],
    formulaHint:
      'Pertenece al Control Plane de Kubernetes junto a kube-apiserver, etcd y kube-controller-manager; su nombre viene de "planificar/programar".',
    steps: [
      'kube-scheduler vigila los Pods recién creados que aún no tienen nodo asignado.',
      'Evalúa CPU, RAM, afinidades, taints/tolerations y selecciona el nodo óptimo donde kubelet iniciará el Pod.',
    ],
    examTip: 'Recuerda el plano de control K8s: kube-apiserver (puerta), etcd (estado), kube-scheduler (elige nodo), kubelet (agente en cada nodo).',
  },
  {
    id: 'calc-19',
    unitId: 'unit-2',
    category: 'Docker, Kubernetes y Linux',
    difficulty: 'Intermedio',
    segments: [
      'En una instancia Linux, el comando ',
      ' muestra todos los procesos activos del sistema y se combina con | ',
      ' para filtrar únicamente las líneas relacionadas con el servidor web.',
    ],
    blanks: [
      {
        id: 'linux-ps',
        kind: 'text',
        displayAnswer: 'ps aux',
        acceptedAnswers: ['ps aux', 'ps -ef', 'ps -aux', 'ps'],
        unitLabel: 'comando procesos',
        placeholder: 'ej. ps aux',
        widthClass: 'w-32 sm:w-36',
      },
      {
        id: 'linux-grep',
        kind: 'text',
        displayAnswer: 'grep',
        acceptedAnswers: ['grep', 'grep nginx', 'grep apache', 'grep apache2', 'grep http'],
        unitLabel: 'filtro de texto',
        placeholder: 'filtro',
        widthClass: 'w-28 sm:w-32',
      },
    ],
    formulaHint:
      'Para listar procesos en Linux NO se usa ls (eso es para archivos), sino ps (con flags aux o -ef), encadenado por pipe al buscador de patrones grep.',
    steps: [
      'ps aux (o ps -ef) lista todos los procesos en ejecución con su usuario, PID, uso de CPU y memoria.',
      'El operador tubería (|) pasa esa salida a grep (por ejemplo: ps aux | grep nginx) para mostrar solo las líneas que coincidan.',
    ],
    examTip: 'Clásico de administración Linux en Compute Engine: ps aux | grep <servicio>.',
  },
  {
    id: 'calc-20',
    unitId: 'unit-2',
    category: 'Docker, Kubernetes y Linux',
    difficulty: 'Esencial',
    segments: [
      'En una máquina virtual Linux de Compute Engine, el comando que muestra información completa del kernel, arquitectura y sistema operativo es ',
      '.',
    ],
    blanks: [
      {
        id: 'linux-uname',
        kind: 'text',
        displayAnswer: 'uname -a',
        acceptedAnswers: ['uname -a', 'uname --all', 'uname'],
        unitLabel: 'comando Linux',
        placeholder: 'comando',
        widthClass: 'w-36 sm:w-40',
      },
    ],
    formulaHint:
      'Es un comando corto de Unix/Linux (unix name) seguido de la bandera -a para imprimir todos los detalles.',
    steps: [
      'uname -a imprime el nombre del kernel (Linux), hostname, versión del kernel, fecha de compilación, arquitectura (x86_64/arm64) y sistema operativo.',
    ],
    examTip: 'No confundas comandos internos de Linux (uname -a, ps aux, ls -l) con comandos de CLI de GCP (gcloud compute instances describe).',
  },
];

export function getFillInBlanksByUnit(unitId: UnitId): CalculationExercise[] {
  if (unitId === 'unit-1') return UNIT1_EXERCISES;
  if (unitId === 'unit-2') return UNIT2_CALCULATIONS;
  return [];
}

