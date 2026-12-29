import { Question } from '../types/study';

export const UNIT1_EXTRA_QUESTIONS: Question[] = [
  // ==================== FUNDAMENTOS (8 nuevas -> 18 total) ====================
  {
    id: 'fund-11',
    topicId: 'fundamentos',
    difficulty: 'Esencial',
    prompt:
      'Según la definición estándar del NIST, ¿cuáles son las 5 características esenciales que debe cumplir un servicio para considerarse Cloud Computing?',
    options: [
      'Autoservicio bajo demanda, acceso amplio a la red, agrupación de recursos (resource pooling), elasticidad rápida y servicio medido.',
      'Servidores físicos dedicados, pago anual fijo, conexión VPN obligatoria, software propietario y respaldo en cinta.',
      'Contenedores Docker obligatorios, código abierto, almacenamiento local NVMe, IP estática global y cifrado manual.',
      'Virtualización Tipo 2, consolas gráficas exclusivas, facturación por licencia perpetua, ancho de banda limitado y alta latencia.',
    ],
    correctIndex: 0,
    explanation:
      'El NIST define exactamente cinco características esenciales del cómputo en la nube: On-demand self-service, Broad network access, Resource pooling, Rapid elasticity y Measured service.',
    examTip:
      'Si una alternativa menciona licencias perpetuas o aprovisionamiento manual por ticket de soporte, no corresponde a Cloud Computing.',
    serviceRef: 'Fundamentos NIST Cloud',
  },
  {
    id: 'fund-12',
    topicId: 'fundamentos',
    difficulty: 'Esencial',
    prompt:
      'En el cambio financiero que habilita la nube pública, ¿qué representa pasar de un modelo CapEx a un modelo OpEx?',
    options: [
      'Cambiar grandes inversiones iniciales en hardware propio por gastos operativos variables según el consumo real.',
      'Comprar centros de datos propios para amortizarlos en 10 años en lugar de pagar electricidad mensual.',
      'Eliminar completamente cualquier gasto de infraestructura porque Google Cloud es gratuito en producción.',
      'Sustituir contratos por hora por licencias de software perpetuas no reembolsables.',
    ],
    correctIndex: 0,
    explanation:
      'CapEx (Capital Expenditure) implica comprar servidores físicos por adelantado; OpEx (Operational Expenditure) permite pagar únicamente por los recursos consumidos mes a mes o por segundo.',
    examTip:
      'CapEx = inversión fija por adelantado (hardware propio). OpEx = gasto operativo flexible (pago por uso en la nube).',
    serviceRef: 'Economía Cloud (CapEx vs OpEx)',
  },
  {
    id: 'fund-13',
    topicId: 'fundamentos',
    difficulty: 'Esencial',
    prompt:
      '¿Qué diferencia principal existe entre una Región y una Zona dentro de la infraestructura global de Google Cloud Platform?',
    options: [
      'Una región es un área geográfica independiente compuesta por varias zonas, y cada zona representa un dominio de fallo aislado dentro de esa región.',
      'Una zona agrupa varios continentes y una región representa un único rack físico dentro de un centro de datos.',
      'Las regiones solo existen para almacenamiento y las zonas únicamente para máquinas virtuales.',
      'No existe diferencia técnica; ambos términos son sinónimos para un centro de datos individual.',
    ],
    correctIndex: 0,
    explanation:
      'En GCP, una región (como us-central1) contiene normalmente 3 o más zonas (us-central1-a, b, c) con alimentación, red y refrigeración independientes para aislar fallos.',
    examTip:
      'Para tolerar la caída de un centro de datos sin perder disponibilidad, distribuye tus instancias en múltiples zonas de una misma región.',
    serviceRef: 'Infraestructura Global GCP',
  },
  {
    id: 'fund-14',
    topicId: 'fundamentos',
    difficulty: 'Intermedio',
    prompt:
      'Una organización mantiene datos médicos confidenciales en su propio centro de datos local por normativa legal, pero usa Google Cloud para ejecutar análisis de picos estacionales conectados por VPN privada. ¿Qué modelo de despliegue utiliza?',
    options: [
      'Nube Híbrida (Hybrid Cloud).',
      'Nube Pública exclusiva.',
      'Nube Comunitaria desconectada.',
      'Modelo SaaS puro sin infraestructura.',
    ],
    correctIndex: 0,
    explanation:
      'La nube híbrida combina infraestructura local (on-premises / nube privada) con recursos de nube pública interconectados de forma segura para repartir cargas de trabajo.',
    examTip:
      'On-premises + Nube Pública conectados = Híbrida. Dos o más proveedores públicos distintos (ej. GCP + AWS) = Multicloud.',
    serviceRef: 'Modelos de Despliegue Cloud',
  },
  {
    id: 'fund-15',
    topicId: 'fundamentos',
    difficulty: 'Esencial',
    prompt:
      'En el modelo de responsabilidad compartida de la nube, ¿en cuál de las siguientes categorías el cliente tiene MAYOR control (y mayor carga de mantenimiento sobre el sistema operativo y parches)?',
    options: [
      'IaaS (Infraestructura como Servicio), como Compute Engine.',
      'PaaS (Plataforma como Servicio), como App Engine.',
      'SaaS (Software como Servicio), como Google Workspace.',
      'FaaS (Funciones como Servicio), como Cloud Functions.',
    ],
    correctIndex: 0,
    explanation:
      'En IaaS el proveedor gestiona hardware, red física y virtualización, mientras el cliente administra el sistema operativo invitado, parches, middleware, runtime y la aplicación.',
    examTip:
      'Orden de menor a mayor gestión por Google: On-Premises < IaaS < CaaS/PaaS < Serverless/FaaS < SaaS.',
    serviceRef: 'Responsabilidad Compartida',
  },
  {
    id: 'fund-16',
    topicId: 'fundamentos',
    difficulty: 'Intermedio',
    prompt:
      '¿Cuál es la relación correcta entre los recursos de GCP, los proyectos y las cuentas de facturación (Cloud Billing Accounts)?',
    options: [
      'Todo recurso pertenece a un único proyecto y cada proyecto puede vincularse a una sola cuenta de facturación a la vez, aunque una cuenta de facturación puede pagar múltiples proyectos.',
      'Un recurso puede existir sin proyecto y vincularse directamente a una tarjeta de crédito personal.',
      'Cada proyecto debe tener al menos dos cuentas de facturación activas simultáneamente para alta disponibilidad.',
      'Las carpetas (Folders) reemplazan a los proyectos como contenedor obligatorio de facturación.',
    ],
    correctIndex: 0,
    explanation:
      'En GCP los proyectos son la unidad básica de aislamiento y facturación: un proyecto se asocia a 1 cuenta de facturación, y 1 cuenta de facturación puede respaldar muchos proyectos.',
    examTip:
      'Relación clásica de examen: 1 Cuenta de Facturación -> N Proyectos; 1 Proyecto -> 1 Cuenta de Facturación.',
    serviceRef: 'Cloud Billing y Proyectos',
  },
  {
    id: 'fund-17',
    topicId: 'fundamentos',
    difficulty: 'Esencial',
    prompt:
      'Necesitas ejecutar comandos gcloud, kubectl y terraform desde el navegador sin instalar nada en tu laptop, con un disco persistente de 5 GB para tu directorio $HOME. ¿Qué herramienta de GCP debes usar?',
    options: [
      'Cloud Shell.',
      'Cloud Scheduler.',
      'Cloud Run Jobs.',
      'Cloud Profiler.',
    ],
    correctIndex: 0,
    explanation:
      'Cloud Shell aprovisiona en segundos una máquina virtual efímera con Debian, SDK preinstalado (gcloud, gsutil, bq, kubectl) y 5 GB de almacenamiento persistente en $HOME.',
    examTip:
      'Recuerda: Cloud Shell es una consola administrativa para operar GCP, NO el lugar donde se alojan tus recursos productivos.',
    serviceRef: 'Cloud Shell y Cloud SDK',
  },
  {
    id: 'fund-18',
    topicId: 'fundamentos',
    difficulty: 'Intermedio',
    prompt:
      '¿Qué diferencia clave existe entre un límite de cuota de tasa (rate quota) y una cuota de asignación (allocation quota) en Google Cloud?',
    options: [
      'La cuota de tasa se reinicia automáticamente tras un intervalo corto (ej. peticiones API por minuto), mientras la de asignación limita el total simultáneo de recursos activos (ej. número de vCPU o VPCs).',
      'La cuota de asignación solo aplica a cuentas gratuitas y la de tasa solo a cuentas empresariales.',
      'Ambas cuotas eliminan automáticamente las máquinas virtuales al llegar al 50% de uso.',
      'La cuota de tasa mide espacio en disco duro y la de asignación mide la latencia de red en milisegundos.',
    ],
    correctIndex: 0,
    explanation:
      'Las cuotas protegen contra picos inesperados o errores de código: las de tasa (rate) se restablecen por minuto/día y las de asignación (allocation) topan cuántos recursos coexisten.',
    examTip:
      'Las cuotas se pueden aumentar solicitando un incremento en IAM & Admin > Quotas, a diferencia de los límites fijos del sistema.',
    serviceRef: 'Cuotas y Límites GCP',
  },

  // ==================== VIRTUALIZACIÓN Y UBUNTU IaaS (9 nuevas -> 18 total) ====================
  {
    id: 'virt-10',
    topicId: 'virtualizacion',
    difficulty: 'Intermedio',
    prompt:
      'En virtualización de servidores, ¿qué ventaja principal ofrece la virtualización asistida por hardware (Intel VT-x / AMD-V) combinada con drivers paravirtualizados (VirtIO) en KVM?',
    options: [
      'Permite ejecutar sistemas operativos invitados sin modificar su kernel y acelera drásticamente el rendimiento de disco y red evitando emulación completa por software.',
      'Elimina la necesidad de tener memoria RAM física en el servidor anfitrión.',
      'Convierte automáticamente cualquier aplicación monolítica en una función serverless.',
      'Impide que dos máquinas virtuales compartan la misma tarjeta de red física.',
    ],
    correctIndex: 0,
    explanation:
      'VT-x/AMD-V delega la ejecución privilegiada directamente al procesador, y VirtIO ofrece canales directos de E/S entre el SO invitado y el hipervisor KVM con sobrecarga mínima.',
    examTip:
      'VirtIO en KVM/QEMU es el estándar de alto rendimiento para interfaces de red y discos virtuales en Linux IaaS.',
    serviceRef: 'KVM y VirtIO',
  },
  {
    id: 'virt-11',
    topicId: 'virtualizacion',
    difficulty: 'Esencial',
    prompt:
      'En un servidor anfitrión Ubuntu Server con libvirt/KVM, ¿qué comando muestra todas las máquinas virtuales registradas, incluyendo tanto las encendidas como las apagadas?',
    options: [
      'virsh list --all',
      'virsh show --running',
      'kvm ps -ef',
      'systemctl list-vms',
    ],
    correctIndex: 0,
    explanation:
      'Por defecto `virsh list` solo lista los dominios (VMs) en ejecución. Al añadir la bandera `--all` se muestran también las máquinas virtuales detenidas (shut off).',
    examTip:
      'Comandos clave de virsh: `list --all`, `start`, `shutdown` (apagado limpio ACPI), `destroy` (apagado forzado) y `autostart`.',
    serviceRef: 'CLI libvirt / virsh',
  },
  {
    id: 'virt-12',
    topicId: 'virtualizacion',
    difficulty: 'Intermedio',
    prompt:
      '¿Qué diferencia práctica existe entre ejecutar `virsh shutdown vm-web` y `virsh destroy vm-web` en un host KVM Ubuntu?',
    options: [
      '`shutdown` envía una señal ACPI de apagado ordenado al SO invitado, mientras `destroy` corta inmediatamente la energía virtual sin borrar el disco ni la definición de la VM.',
      '`destroy` formatea el disco físico del servidor anfitrión y elimina Ubuntu.',
      '`shutdown` borra permanentemente el archivo XML y el disco QCOW2 de la máquina virtual.',
      'Ambos comandos son idénticos y únicamente pausan la memoria RAM en disco.',
    ],
    correctIndex: 0,
    explanation:
      'Pese a su nombre, `virsh destroy` equivale a desconectar el cable eléctrico de la VM (apagado forzado inmediato), conservando su configuración. Para eliminar la definición se usa `virsh undefine`.',
    examTip:
      'Trampa frecuente en exámenes de Linux KVM: `virsh destroy` NO borra la VM; solo la apaga bruscamente.',
    serviceRef: 'Ciclo de vida KVM',
  },
  {
    id: 'virt-13',
    topicId: 'virtualizacion',
    difficulty: 'Intermedio',
    prompt:
      'Quieres desplegar de forma desatendida una nueva VM Ubuntu Server en tu host KVM desde la terminal especificando 2 vCPU, 2048 MB de RAM y un disco QCOW2 de 20 GB. ¿Qué herramienta CLI de libvirt utilizas?',
    codeSnippet:
      'sudo virt-install --name web-iaas-01 --ram 2048 --vcpus 2 \\\n  --disk path=/var/lib/libvirt/images/web-iaas-01.qcow2,size=20 \\\n  --os-variant ubuntu22.04 --network bridge=br0 --cdrom ubuntu.iso',
    options: [
      'virt-install (del paquete virtinst).',
      'docker-compose up --vm.',
      'ufw create-vm.',
      'netplan install-guest.',
    ],
    correctIndex: 0,
    explanation:
      '`virt-install` automatiza la creación del dominio XML en libvirt, reserva el disco virtual, conecta la interfaz de red puente o NAT e inicia la instalación del sistema operativo invitado.',
    examTip:
      'Asocia `qemu-img` con gestión de discos virtuales y `virt-install` con creación de máquinas virtuales desde CLI.',
    serviceRef: 'Aprovisionamiento KVM Ubuntu',
  },
  {
    id: 'virt-14',
    topicId: 'virtualizacion',
    difficulty: 'Intermedio',
    prompt:
      'Al construir una plataforma IaaS en Ubuntu con imágenes cloud (Cloud Images), ¿qué herramienta permite inyectar automáticamente usuarios, llaves SSH, hostname y paquetes al primer arranque de cada VM?',
    options: [
      'cloud-init (mediante archivos user-data y meta-data).',
      'crontab -e en el bootloader GRUB.',
      'fdisk --inject-ssh.',
      'iptables-restore.',
    ],
    correctIndex: 0,
    explanation:
      '`cloud-init` es el estándar de la industria en Ubuntu, GCP, AWS y OpenStack para personalizar instancias recién aprovisionadas durante su primer inicio usando metadatos declarativos.',
    examTip:
      'Tanto las imágenes Ubuntu Cloud en KVM local como Compute Engine en GCP utilizan `cloud-init` / startup scripts para inicialización.',
    serviceRef: 'Ubuntu Cloud-Init IaaS',
  },
  {
    id: 'virt-15',
    topicId: 'virtualizacion',
    difficulty: 'Intermedio',
    prompt:
      'Has creado un volumen lógico con LVM en Ubuntu Server para almacenar discos de máquinas virtuales de tu IaaS. ¿Cuál es el orden jerárquico correcto de creación de objetos en LVM?',
    options: [
      'Physical Volume (pvcreate) → Volume Group (vgcreate) → Logical Volume (lvcreate).',
      'Logical Volume (lvcreate) → Physical Volume (pvcreate) → Volume Group (vgcreate).',
      'Volume Group (vgcreate) → Mount Point (mkdir) → Physical Volume (pvcreate).',
      'Filesystem (mkfs) → Partition Table (parted) → Volume Group (vgcreate).',
    ],
    correctIndex: 0,
    explanation:
      'LVM abstrae el almacenamiento físico en tres capas sucesivas: primero inicializa discos/particiones como PV, los agrupa en un VG y finalmente recorta volúmenes lógicos (LV) redimensionables.',
    examTip:
      'Regla mnemotécnica LVM: P → V → L (`pvcreate` → `vgcreate` → `lvcreate`).',
    serviceRef: 'Almacenamiento LVM Ubuntu',
  },
  {
    id: 'virt-16',
    topicId: 'virtualizacion',
    difficulty: 'Esencial',
    prompt:
      'Al administrar una infraestructura IaaS en Ubuntu Server por SSH, ¿qué práctica de seguridad es estándar para evitar ataques de fuerza bruta contra la cuenta root?',
    options: [
      'Usar autenticación mediante llaves SSH (par público/privado) y configurar `PermitRootLogin no` junto con `PasswordAuthentication no` en `/etc/ssh/sshd_config`.',
      'Abrir el puerto 22 a todo Internet sin contraseña para agilizar el mantenimiento.',
      'Desinstalar el demonio `sshd` y administrar el servidor por Telnet en texto plano.',
      'Asignar permisos `chmod 777` a la carpeta `/root/.ssh`.',
    ],
    correctIndex: 0,
    explanation:
      'Deshabilitar el acceso directo como root y la autenticación por contraseña en favor de llaves criptográficas SSH (ED25519/RSA) elimina el principal vector de intrusión en servidores Linux.',
    examTip:
      'Tras editar `/etc/ssh/sshd_config`, valida la sintaxis con `sudo sshd -t` antes de recargar el servicio con `sudo systemctl reload ssh`.',
    serviceRef: 'Hardening SSH Ubuntu IaaS',
  },
  {
    id: 'virt-17',
    topicId: 'virtualizacion',
    difficulty: 'Esencial',
    prompt:
      '¿Qué componente de software en una nube privada IaaS (como OpenStack o Proxmox sobre Linux) se encarga de gestionar de forma centralizada el catálogo de cómputo, redes virtuales, almacenamiento e imágenes para múltiples inquilinos?',
    options: [
      'La plataforma de gestión y orquestación de nube (Cloud Management Platform / plano de control IaaS).',
      'El controlador de impresoras CUPS del sistema anfitrión.',
      'Un navegador web sin conexión al hipervisor.',
      'El archivo `/etc/hosts` de cada máquina invitada.',
    ],
    correctIndex: 0,
    explanation:
      'Un hipervisor como KVM virtualiza un único host, mientras que una plataforma de gestión IaaS (como OpenStack Nova/Neutron/Cinder o el plano de control de GCP) orquesta múltiples hosts como una nube elástica.',
    examTip:
      'Virtualización (un host con hipervisor) ≠ Cloud Computing completo (requiere plano de control, autoservicio, pooling y medición).',
    serviceRef: 'Arquitectura IaaS',
  },
  {
    id: 'virt-18',
    topicId: 'virtualizacion',
    difficulty: 'Intermedio',
    prompt:
      'El servicio de virtualización `libvirtd` en tu host Ubuntu no responde tras reiniciar. ¿Qué par de comandos te permite comprobar su estado actual y consultar los últimos mensajes de error registrados por systemd?',
    options: [
      '`systemctl status libvirtd` y `journalctl -u libvirtd -n 50`',
      '`apt update` y `ls -la /tmp`',
      '`ping libvirtd` y `ifconfig -a`',
      '`mkdir /var/log/libvirtd` y `chmod +x libvirtd`',
    ],
    correctIndex: 0,
    explanation:
      '`systemctl status` muestra si el demonio está activo o fallido y sus últimas líneas, mientras `journalctl -u <unidad>` filtra el diario completo de systemd para ese servicio.',
    examTip:
      'En Ubuntu moderno (systemd), `systemctl` controla servicios y `journalctl -u <servicio>` inspecciona sus logs.',
    serviceRef: 'Diagnóstico systemd Ubuntu',
  },

  // ==================== NETWORKING (8 nuevas -> 16 total) ====================
  {
    id: 'net-9',
    topicId: 'networking',
    difficulty: 'Esencial',
    prompt:
      'Al crear una red VPC nueva en Google Cloud Platform sin configurar reglas manuales adicionales, ¿cuáles son las dos reglas de firewall implícitas (con prioridad más baja 65535) que existen por defecto?',
    options: [
      'Denegar todo el tráfico entrante (implied deny ingress) y permitir todo el tráfico saliente (implied allow egress).',
      'Permitir todo el tráfico entrante desde Internet y bloquear todo el tráfico saliente.',
      'Permitir únicamente HTTP (80) y bloquear SSH (22) y HTTPS (443).',
      'Bloquear tanto el tráfico entrante como el saliente dentro y fuera de la VPC.',
    ],
    correctIndex: 0,
    explanation:
      'Toda red VPC en GCP incluye dos reglas implícitas imposibles de borrar (prioridad 65535): bloquea todo ingreso no autorizado explícitamente y permite toda salida salvo que una regla superior la deniegue.',
    examTip:
      'Memoriza: prioridad 65535 = deny ingress + allow egress. Reglas personalizadas con número menor (ej. 1000) sobreescriben este comportamiento.',
    serviceRef: 'VPC Firewall Implícito',
  },
  {
    id: 'net-10',
    topicId: 'networking',
    difficulty: 'Intermedio',
    prompt:
      'Tienes tres redes VPC: VPC-A tiene VPC Network Peering con VPC-B, y VPC-B tiene VPC Network Peering con VPC-C. ¿Puede una VM en VPC-A comunicarse directamente por IP privada con una VM en VPC-C?',
    options: [
      'No, porque VPC Network Peering en GCP NO es transitivo; se requiere un emparejamiento directo entre VPC-A y VPC-C (o una topología hub-and-spoke con NCC).',
      'Sí, el enrutamiento transitivo se habilita automáticamente entre todas las VPC emparejadas.',
      'Sí, pero únicamente para tráfico UDP en el puerto 53.',
      'Solo si las tres VPC están en la misma zona física.',
    ],
    correctIndex: 0,
    explanation:
      'VPC Network Peering solo intercambia rutas entre redes conectadas directamente. Para conectividad transitiva entre muchas VPC se usan peering malla completa o Network Connectivity Center.',
    examTip:
      'Regla de oro de examen: VPC Peering = tráfico privado interno, baja latencia, sin solapamiento de rangos IP y NO transitivo.',
    serviceRef: 'VPC Network Peering',
  },
  {
    id: 'net-11',
    topicId: 'networking',
    difficulty: 'Intermedio',
    prompt:
      'Tu centro de datos corporativo necesita un enlace dedicado y privado hacia Google Cloud con ancho de banda garantizado de 10 Gbps sin pasar por la Internet pública. ¿Qué servicio de conectividad híbrida debes elegir?',
    options: [
      'Cloud Interconnect (Dedicated Interconnect).',
      'Cloud NAT con IPs efímeras.',
      'Cloud CDN con caché global.',
      'HA VPN estándar sobre banda ancha doméstica.',
    ],
    correctIndex: 0,
    explanation:
      'Dedicated Interconnect proporciona conexiones físicas directas de 10 Gbps o 100 Gbps entre tu red corporativa y la red de Google en instalaciones de coubicación, evitando la Internet pública.',
    examTip:
      'Tráfico < 3 Gbps sobre Internet cifrado = HA VPN. Enlace privado 50 Mbps–50 Gbps mediante proveedor = Partner Interconnect. Enlace físico directo >= 10 Gbps = Dedicated Interconnect.',
    serviceRef: 'Cloud Interconnect',
  },
  {
    id: 'net-12',
    topicId: 'networking',
    difficulty: 'Intermedio',
    prompt:
      'Tus instancias de Compute Engine en una subred privada NO tienen IP pública externa, pero necesitan acceder a las APIs de Cloud Storage y BigQuery sin salir a Internet ni pasar por Cloud NAT. ¿Qué funcionalidad debes habilitar en la subred?',
    options: [
      'Private Google Access (Acceso privado de Google).',
      'Cloud Armor con política de bloqueo por país.',
      'Reenvío de puertos en un servidor bastión público.',
      'IP Forwarding hacia 0.0.0.0/0.',
    ],
    correctIndex: 0,
    explanation:
      'Private Google Access permite que VMs con únicamente IP interna alcancen las APIs y servicios administrados de Google usando rutas internas de la red de Google.',
    examTip:
      'VMs sin IP pública -> servicios de Google (GCS/BigQuery) = Private Google Access. VMs sin IP pública -> repositorios externos de Internet (apt/npm) = Cloud NAT.',
    serviceRef: 'Private Google Access',
  },
  {
    id: 'net-13',
    topicId: 'networking',
    difficulty: 'Intermedio',
    prompt:
      'Una subred VPC (`10.10.0.0/24`) se está quedando sin direcciones IP privadas para nuevos pods y VMs en producción. ¿Qué sucede si amplías su rango CIDR a `10.10.0.0/22` en Google Cloud?',
    options: [
      'La subred se expande en caliente sin tiempo de inactividad y sin afectar a las VMs existentes, siempre que el nuevo rango no se solape con otra subred.',
      'Todas las máquinas virtuales de la subred se reinician y pierden sus discos persistentes.',
      'Google Cloud prohíbe expandir subredes; es obligatorio destruir la VPC y recrearla.',
      'Las direcciones IP actuales cambian automáticamente a IPv6.',
    ],
    correctIndex: 0,
    explanation:
      'En GCP las subredes VPC se pueden expandir (hacer más grande el rango CIDR, ej. /24 a /22) sin downtime. Lo que no se permite es reducir (encoger) un rango existente.',
    examTip:
      'Recuerda: las subredes VPC en GCP se pueden EXPANDIR sin caída, pero nunca encoger.',
    serviceRef: 'Subredes VPC',
  },
  {
    id: 'net-14',
    topicId: 'networking',
    difficulty: 'Intermedio',
    prompt:
      'Necesitas balancear tráfico TCP/UDP de juegos multijugador en una sola región preservando la dirección IP original del cliente sin terminar la conexión en un proxy. ¿Qué tipo de Cloud Load Balancer corresponde?',
    options: [
      'External Passthrough Network Load Balancer (regional, capa 4).',
      'Global External Application Load Balancer (capa 7 HTTP/HTTPS).',
      'Cloud DNS con registros CNAME.',
      'Cloud CDN.',
    ],
    correctIndex: 0,
    explanation:
      'El Passthrough Network Load Balancer opera en capa 4 (TCP/UDP) de forma regional, distribuye paquetes directamente a los backends sin actuar como proxy y conserva la IP origen del cliente.',
    examTip:
      'HTTP/HTTPS global con enrutamiento por URL y SSL = Application LB (L7). TCP/UDP ultra baja latencia preservando IP origen = Passthrough Network LB (L4).',
    serviceRef: 'Cloud Load Balancing',
  },
  {
    id: 'net-15',
    topicId: 'networking',
    difficulty: 'Avanzado',
    prompt:
      'Para restringir qué VMs pueden recibir tráfico hacia una base de datos interna mediante reglas de firewall de VPC, ¿por qué se recomienda usar Service Accounts como destino/origen en lugar de Network Tags?',
    options: [
      'Porque los Service Accounts se controlan mediante permisos IAM estrictos, mientras cualquier usuario con permiso de editar instancias puede agregar o cambiar Network Tags libremente.',
      'Porque los Network Tags solo funcionan en tráfico IPv6.',
      'Porque las reglas de firewall con Network Tags cuestan el doble por gigabyte.',
      'Porque los Service Accounts cifran automáticamente el protocolo TCP en capa 2.',
    ],
    correctIndex: 0,
    explanation:
      'Una regla basada en Service Accounts garantiza que solo cargas de trabajo con una identidad IAM autorizada coincidan con la regla, evitando escalamiento lateral por etiquetado arbitrario.',
    examTip:
      'En preguntas de seguridad de red GCP, elegir Service Accounts en lugar de Network Tags en reglas de firewall suele ser la mejor práctica.',
    serviceRef: 'Firewall por Service Account',
  },
  {
    id: 'net-16',
    topicId: 'networking',
    difficulty: 'Esencial',
    prompt:
      '¿Qué servicio gestionado de Google Cloud permite resolver nombres de dominio internos privados (ej. `db.interno.empresa`) visibles únicamente desde tus redes VPC autorizadas?',
    options: [
      'Cloud DNS con una zona privada (Private Zone).',
      'Cloud Armor.',
      'Cloud Scheduler.',
      'Artifact Registry.',
    ],
    correctIndex: 0,
    explanation:
      'Cloud DNS ofrece zonas públicas (resueltas en Internet con 100% SLA) y zonas privadas vinculadas a una o más redes VPC para resolución interna segura.',
    examTip:
      'Resolución de nombres internos solo para tus VPCs = Cloud DNS Private Zone.',
    serviceRef: 'Cloud DNS',
  },

  // ==================== SEGURIDAD E IAM (8 nuevas -> 16 total) ====================
  {
    id: 'sec-9',
    topicId: 'security',
    difficulty: 'Esencial',
    prompt:
      '¿Por qué Google Cloud desaconseja asignar los roles básicos (Basic Roles: Owner, Editor, Viewer) en entornos de producción?',
    options: [
      'Porque contienen miles de permisos demasiado amplios sobre todos los servicios del proyecto, violando el principio de mínimo privilegio.',
      'Porque caducan automáticamente cada 24 horas y detienen las máquinas virtuales.',
      'Porque no permiten acceder a Cloud Storage ni a Compute Engine.',
      'Porque requieren pagar una licencia adicional por cada usuario asignado.',
    ],
    correctIndex: 0,
    explanation:
      'Los roles básicos fueron los roles originales de GCP y otorgan permisos excesivos (por ejemplo, Editor puede modificar casi cualquier recurso del proyecto). Siempre deben preferirse roles predefinidos o personalizados.',
    examTip:
      'Jerarquía de recomendación IAM: Roles Predefinidos > Roles Personalizados (Custom) >>> Roles Básicos (evitar en producción).',
    serviceRef: 'Cloud IAM Roles',
  },
  {
    id: 'sec-10',
    topicId: 'security',
    difficulty: 'Intermedio',
    prompt:
      'Un auditor de seguridad necesita revisar quién modificó una regla de firewall o cambió permisos de IAM hace 15 días en un proyecto de GCP. ¿Qué tipo de Cloud Audit Log registra estos eventos y está habilitado por defecto sin costo adicional?',
    options: [
      'Admin Activity Audit Logs (Registros de actividad de administrador).',
      'Data Access Audit Logs (habilitados por defecto para todo Cloud Storage).',
      'Logs de consola del navegador del desarrollador.',
      'Registros de Cloud Trace.',
    ],
    correctIndex: 0,
    explanation:
      'Los Admin Activity Audit Logs registran operaciones administrativas que modifican configuración o metadatos (crear VMs, cambiar IAM/firewall), siempre están activos, no se pueden desactivar y se retienen 400 días.',
    examTip:
      'Admin Activity Logs = siempre activos (400 días). Data Access Logs (lecturas de datos) = desactivados por defecto (excepto BigQuery) por su alto volumen.',
    serviceRef: 'Cloud Audit Logs',
  },
  {
    id: 'sec-11',
    topicId: 'security',
    difficulty: 'Avanzado',
    prompt:
      'Tu organización maneja información financiera regulada en BigQuery y Cloud Storage y necesita impedir que incluso un usuario con credenciales robadas o un empleado interno copie esos datos hacia un proyecto externo no autorizado. ¿Qué servicio crea un perímetro de seguridad para evitar la exfiltración de datos?',
    options: [
      'VPC Service Controls.',
      'Cloud CDN.',
      'Cloud NAT.',
      'Cloud Scheduler.',
    ],
    correctIndex: 0,
    explanation:
      'VPC Service Controls establece un perímetro de servicio alrededor de APIs gestionadas de Google (Cloud Storage, BigQuery, Spanner, etc.) que bloquea la transferencia de datos fuera de los proyectos y redes confiables.',
    examTip:
      'Palabra clave de examen: "prevenir exfiltración de datos en APIs gestionadas (BigQuery/GCS)" = VPC Service Controls.',
    serviceRef: 'VPC Service Controls',
  },
  {
    id: 'sec-12',
    topicId: 'security',
    difficulty: 'Intermedio',
    prompt:
      'El equipo de gobierno corporativo quiere imponer de forma centralizada que NINGÚN proyecto dentro de la carpeta "Producción" pueda crear máquinas virtuales con IP pública externa ni descargar llaves JSON de Service Accounts. ¿Qué servicio de GCP aplica estas restricciones?',
    options: [
      'Organization Policy Service (Políticas de la organización / restricciones booleanas y de lista).',
      'Cloud Monitoring Alerting Policies.',
      'App Engine `app.yaml`.',
      'Cloud Build Triggers.',
    ],
    correctIndex: 0,
    explanation:
      'Organization Policy Service define restricciones (constraints) sobre recursos en toda la organización, carpeta o proyecto, por ejemplo `constraints/compute.vmExternalIpAccess` o `constraints/iam.disableServiceAccountKeyCreation`.',
    examTip:
      'IAM responde "¿QUIÉN puede hacer QUÉ?". Organization Policies responde "¿QUÉ configuraciones están PERMITIDAS o PROHIBIDAS en los recursos?".',
    serviceRef: 'Organization Policy Service',
  },
  {
    id: 'sec-13',
    topicId: 'security',
    difficulty: 'Intermedio',
    prompt:
      'En Google Cloud, ¿cómo se gestionan los permisos de forma más limpia y escalable cuando un equipo tiene 40 ingenieros con las mismas responsabilidades sobre múltiples proyectos?',
    options: [
      'Añadir a los ingenieros a un Google Group (Cloud Identity) y asignar los roles IAM predefinidos al grupo, no a usuarios individuales.',
      'Compartir una única cuenta de Gmail con la contraseña escrita en un documento interno.',
      'Asignar el rol Owner individualmente a los 40 correos en cada recurso.',
      'Descargar 40 llaves privadas JSON de una misma Service Account.',
    ],
    correctIndex: 0,
    explanation:
      'Asignar roles IAM a grupos de Google / Cloud Identity simplifica altas, bajas y auditorías: al cambiar de equipo un ingeniero, basta moverlo de grupo sin editar decenas de políticas IAM.',
    examTip:
      'Buena práctica IAM clásica: otorga permisos a Grupos, nunca usuario por usuario.',
    serviceRef: 'Cloud Identity y Grupos IAM',
  },
  {
    id: 'sec-14',
    topicId: 'security',
    difficulty: 'Intermedio',
    prompt:
      '¿Qué servicio centralizado de GCP analiza continuamente vulnerabilidades, configuraciones inseguras (como buckets públicos o puertos SSH abiertos a 0.0.0.0/0) y detección de amenazas en toda tu organización?',
    options: [
      'Security Command Center (SCC).',
      'Cloud Deployment Manager.',
      'Cloud Filestore.',
      'Cloud Tasks.',
    ],
    correctIndex: 0,
    explanation:
      'Security Command Center es la plataforma nativa de gestión de postura de seguridad y riesgo (CSPM) en GCP que descubre activos, detecta misconfiguraciones y alerta sobre amenazas activas.',
    examTip:
      'Postura de seguridad, hallazgos de misconfiguración y detección de amenazas en GCP = Security Command Center.',
    serviceRef: 'Security Command Center',
  },
  {
    id: 'sec-15',
    topicId: 'security',
    difficulty: 'Intermedio',
    prompt:
      'Un desarrollador necesita desplegar una VM de Compute Engine que ejecute procesos usando la identidad de una Service Account dedicada (`app-sa@proyecto.iam.gserviceaccount.com`). ¿Qué rol IAM necesita el desarrollador sobre esa Service Account para poder adjuntarla a la VM?',
    options: [
      'Service Account User (`roles/iam.serviceAccountUser`).',
      'Billing Account Administrator (`roles/billing.admin`).',
      'Cloud Storage Object Viewer (`roles/storage.objectViewer`).',
      'Logging Viewer (`roles/logging.viewer`).',
    ],
    correctIndex: 0,
    explanation:
      'El rol `roles/iam.serviceAccountUser` otorga el permiso `iam.serviceAccounts.actAs`, necesario para vincular una Service Account a un recurso de cómputo (VM, Cloud Run, App Engine).',
    examTip:
      'Para "actuar como" o adjuntar una Service Account a un servicio = `roles/iam.serviceAccountUser`.',
    serviceRef: 'IAM Service Account User',
  },
  {
    id: 'sec-16',
    topicId: 'security',
    difficulty: 'Intermedio',
    prompt:
      'En relación con el cifrado de datos en reposo (encryption at rest) en Google Cloud Platform, ¿cuál de las siguientes afirmaciones es correcta?',
    options: [
      'Todos los datos almacenados en GCP se cifran automáticamente por defecto (con claves gestionadas por Google), y el cliente puede optar por CMEK (Cloud KMS) o CSEK si requiere mayor control de claves.',
      'Los datos en Cloud Storage y discos persistentes se guardan en texto plano salvo que el cliente instale OpenSSL manualmente.',
      'El cifrado en reposo únicamente está disponible para clientes que pagan Cloud Spanner.',
      'Google Cloud solo cifra datos en tránsito, nunca en disco.',
    ],
    correctIndex: 0,
    explanation:
      'GCP cifra por defecto todos los datos de cliente en reposo (AES-256) y en tránsito. Si la regulación exige gestionar la rotación o revocación de claves, se habilita CMEK con Cloud KMS o CSEK.',
    examTip:
      'Por defecto en GCP todo está cifrado (Google-managed). CMEK = claves en Cloud KMS. CSEK = el cliente suministra su propia clave en cada petición.',
    serviceRef: 'Cifrado en GCP (Default / CMEK / CSEK)',
  },
];
