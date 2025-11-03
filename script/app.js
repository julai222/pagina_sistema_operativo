// Theme Toggle
const themeToggle = document.getElementById("themeToggle")
const body = document.body

// Load theme preference
const savedTheme = localStorage.getItem("theme") || "dark-mode"
if (savedTheme === "light-mode") {
  body.classList.add("light-mode")
  themeToggle.textContent = "☀️"
}

themeToggle.addEventListener("click", () => {
  body.classList.toggle("light-mode")
  const isLightMode = body.classList.contains("light-mode")
  localStorage.setItem("theme", isLightMode ? "light-mode" : "dark-mode")
  themeToggle.textContent = isLightMode ? "☀️" : "🌙"
})

// Navigation
const navLinks = document.querySelectorAll(".nav-link")
const sections = document.querySelectorAll(".section")

navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault()

    // Remove active class from all links
    navLinks.forEach((l) => l.classList.remove("active"))

    // Remove active class from all sections
    sections.forEach((s) => s.classList.remove("active"))

    // Add active class to clicked link
    link.classList.add("active")

    // Get section index and show corresponding section
    const sectionIndex = Number.parseInt(link.getAttribute("data-section"))
    if (sections[sectionIndex]) {
      sections[sectionIndex].classList.add("active")
    }
  })
})

// Keyboard navigation
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") {
    const activeLink = document.querySelector(".nav-link.active")
    const currentIndex = Number.parseInt(activeLink.getAttribute("data-section"))
    const nextIndex = (currentIndex + 1) % navLinks.length
    navLinks[nextIndex].click()
  } else if (e.key === "ArrowLeft") {
    const activeLink = document.querySelector(".nav-link.active")
    const currentIndex = Number.parseInt(activeLink.getAttribute("data-section"))
    const prevIndex = (currentIndex - 1 + navLinks.length) % navLinks.length
    navLinks[prevIndex].click()
  }
})

// Toggle Services
function toggleService(header) {
  const card = header.closest(".service-card")
  card.classList.toggle("expanded")
}

function openOSModal(osType) {
  const modal = document.getElementById("osModal")
  const body = document.getElementById("osModalBody")

  const osData = {
    windows: {
      title: "Windows",
      icon: "🪟",
      description:
        "Sistema operativo propietario desarrollado por Microsoft. Es el más utilizado en computadoras personales a nivel mundial.",
      type: "Propietario",
      basedon: "Propio",
      features: [
        "Interfaz gráfica intuitiva",
        "Amplio software disponible",
        "Compatible con muchos periféricos",
        "Fácil de usar para principiantes",
      ],
      kernel: "Híbrido (Windows NT)",
      examples: "Windows 11, Windows 10, Windows Server 2022",
      market: "~75% del mercado de desktop",
    },
    macos: {
      title: "macOS",
      icon: "🍎",
      description:
        "Sistema operativo exclusivo de computadoras Apple. Basado en Unix con diseño premium y estabilidad.",
      type: "Propietario",
      basedon: "Unix",
      features: [
        "Diseño elegante y minimalist",
        "Integración perfecta con ecosistema Apple",
        "Altamente estable",
        "Optimizado para tareas creativas",
      ],
      kernel: "Híbrido (XNU)",
      examples: "macOS Sonoma, macOS Ventura",
      market: "~15% del mercado de desktop",
    },
    linux: {
      title: "Linux",
      icon: "🐧",
      description:
        "Sistema operativo de código abierto basado en Unix. Dominante en servidores y dispositivos embebidos.",
      type: "Open Source",
      basedon: "Unix",
      features: [
        "Código abierto y libre",
        "Altamente personalizable",
        "Muy estable y seguro",
        "Amplio soporte comunitario",
      ],
      kernel: "Monolítico",
      examples: "Ubuntu, Debian, Fedora, CentOS, Red Hat",
      market: "~3% desktop, ~96% servidores",
    },
    android: {
      title: "Android",
      icon: "🤖",
      description:
        "Sistema operativo móvil desarrollado por Google basado en Linux. Muy popular en smartphones y tablets.",
      type: "Open Source",
      basedon: "Linux",
      features: [
        "Software libre y abierto",
        "Altamente personalizable",
        "Google Play Store con millones de apps",
        "Flexible para diferentes dispositivos",
      ],
      kernel: "Linux (modificado)",
      examples: "Android 14, Android 13, Android 12",
      market: "~70% del mercado móvil",
    },
    ios: {
      title: "iOS",
      icon: "📱",
      description:
        "Sistema operativo exclusivo de dispositivos Apple. Conocido por su seguridad y rendimiento optimizado.",
      type: "Propietario",
      basedon: "Unix",
      features: [
        "Seguridad avanzada",
        "Rendimiento muy fluido",
        "Integración perfecta con servicios Apple",
        "App Store controlado y curado",
      ],
      kernel: "Híbrido (XNU)",
      examples: "iOS 17, iOS 16, iOS 15",
      market: "~27% del mercado móvil",
    },
    unix: {
      title: "UNIX",
      icon: "🖲️",
      description:
        "Sistema operativo clásico que inspiró a Linux. Usado en servidores y sistemas empresariales de misión crítica.",
      type: "Propietario",
      basedon: "Propio",
      features: [
        "Extremadamente estable",
        "Robusto para servidores",
        "Excelente manejo de múltiples usuarios",
        "Años de confiabilidad probada",
      ],
      kernel: "Monolítico",
      examples: "Solaris, HP-UX, AIX, BSD",
      market: "Especializado en servidores enterprise",
    },
  }

  const data = osData[osType]

  body.innerHTML = `
    <div style="text-align: center; margin-bottom: 1rem;">
      <div style="font-size: 3rem; margin-bottom: 0.5rem;">${data.icon}</div>
      <h3>${data.title}</h3>
    </div>
    <p style="margin-bottom: 1.5rem;">${data.description}</p>
    
    <h4>Características Generales</h4>
    <ul>
      <li><strong>Tipo:</strong> ${data.type}</li>
      <li><strong>Basado en:</strong> ${data.basedon}</li>
      <li><strong>Kernel:</strong> ${data.kernel}</li>
      <li><strong>Cuota de mercado:</strong> ${data.market}</li>
    </ul>
    
    <h4>Características Principales</h4>
    <ul>
      ${data.features.map((f) => `<li>✓ ${f}</li>`).join("")}
    </ul>
    
    <h4>Ejemplos/Versiones</h4>
    <p>${data.examples}</p>
  `

  modal.classList.add("show")
}

function openLayerModal(layer) {
  const modal = document.getElementById("layerModal")
  const body = document.getElementById("layerModalBody")

  const layerData = {
    applications: {
      title: "Aplicaciones y Usuarios",
      icon: "👥",
      description:
        "Capa superior donde interactúan los usuarios con programas específicos. Aquí se ejecutan navegadores, editores, videojuegos, etc.",
      components: [
        "Aplicaciones de usuario (navegadores, editores, etc.)",
        "Interfaces gráficas",
        "Línea de comandos del usuario",
      ],
      responsibility: ["Solicitar servicios del SO", "Procesar datos del usuario", "Mostrar resultados en pantalla"],
    },
    shell: {
      title: "Shell (GUI/CLI)",
      icon: "🖥️",
      description:
        "Capa intermediaria que proporciona la interfaz entre usuario y sistema. Puede ser gráfica (GUI) o de línea de comandos (CLI).",
      components: [
        "Interfaz Gráfica de Usuario (GUI) - escritorio, ventanas",
        "Interfaz de Línea de Comandos (CLI) - terminal, shell bash",
        "Gestos táctiles en dispositivos móviles",
      ],
      responsibility: [
        "Interpretar comandos del usuario",
        "Traducir acciones a instrucciones del SO",
        "Mostrar información del sistema",
      ],
    },
    services: {
      title: "Servicios del Sistema Operativo",
      icon: "⚙️",
      description:
        "Capa de servicios que proporciona funcionalidades clave: gestión de procesos, memoria, archivos, dispositivos, seguridad, etc.",
      components: [
        "Gestión de Procesos",
        "Gestión de Memoria",
        "Sistema de Archivos",
        "Gestión de Dispositivos E/S",
        "Gestión de Seguridad",
        "Comunicaciones entre procesos",
      ],
      responsibility: [
        "Asignar recursos a aplicaciones",
        "Proteger datos y acceso",
        "Coordinar múltiples procesos",
        "Gestionar dispositivos periféricos",
      ],
    },
    kernel: {
      title: "Kernel (Núcleo)",
      icon: "💾",
      description:
        "Corazón del sistema operativo. Es el software que corre en modo privilegiado y controla directamente hardware y recursos.",
      components: [
        "Gestor de procesos/hilos",
        "Gestor de memoria virtual",
        "Gestor de interrupciones",
        "Driver de dispositivos",
        "Sistema de archivos",
      ],
      responsibility: [
        "Ejecutarse en modo kernel (privilegiado)",
        "Controlar interrupciones del hardware",
        "Gestionar cambio de contexto entre procesos",
        "Proteger memoria de cada proceso",
      ],
    },
    hardware: {
      title: "Hardware",
      icon: "🔌",
      description:
        "Capa física: CPU, memoria RAM, disco duro, dispositivos periféricos. Todo lo físico que permite la ejecución del software.",
      components: [
        "CPU - Procesador central",
        "RAM - Memoria principal",
        "Disco Duro - Almacenamiento secundario",
        "Periféricos - Teclado, ratón, impresora, etc.",
        "Buses de comunicación - PCI, USB, etc.",
      ],
      responsibility: [
        "Proporcionar capacidad de procesamiento",
        "Almacenar datos en memoria",
        "Ejecutar instrucciones de máquina",
        "Comunicar con dispositivos externos",
      ],
    },
  }

  const data = layerData[layer]

  body.innerHTML = `
    <div style="text-align: center; margin-bottom: 1rem;">
      <div style="font-size: 2.5rem; margin-bottom: 0.5rem;">${data.icon}</div>
      <h3>${data.title}</h3>
    </div>
    <p style="margin-bottom: 1.5rem; line-height: 1.7;">${data.description}</p>
    
    <h4>Componentes</h4>
    <ul>
      ${data.components.map((c) => `<li>${c}</li>`).join("")}
    </ul>
    
    <h4>Responsabilidades</h4>
    <ul>
      ${data.responsibility.map((r) => `<li>• ${r}</li>`).join("")}
    </ul>
  `

  modal.classList.add("show")
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId)
  modal.classList.remove("show")
}

document.addEventListener("click", (e) => {
  const osModal = document.getElementById("osModal")
  const layerModal = document.getElementById("layerModal")

  if (e.target === osModal) {
    osModal.classList.remove("show")
  }
  if (e.target === layerModal) {
    layerModal.classList.remove("show")
  }
})

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.getElementById("osModal").classList.remove("show")
    document.getElementById("layerModal").classList.remove("show")
  }
})

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  // Set first section as active
  if (sections.length > 0) {
    sections[0].classList.add("active")
  }
})
