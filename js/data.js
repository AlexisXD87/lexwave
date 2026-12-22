/* Datos centralizados de LexWave Web (v9.4.13) */
export const APP = {
  name: 'LexWave',
  version: '9.4.13',
  releasesUrl: 'https://github.com/AlexisXD87/lexwave/releases/latest',
  changelogUrl: 'https://github.com/AlexisXD87/lexwave/releases/tag/v9.4.13',
  repoUrl: 'https://github.com/AlexisXD87/lexwave',
  contactEmail: 'mercalexapp@gmail.com'
};

export const HERO_SCREENS = [
  {
    id: 'inicio',
    label: 'Inicio',
    windowTitle: 'LexWave v9.4.13 — Inicio',
    file: 'assets/screenshots/linux/inicio.jpg',
    alt: 'Pantalla de Inicio de LexWave con ambientes, selección rápida, mixes y reproductor lateral',
    caption: 'Tu biblioteca local, mixes diarios y acceso rápido por estado de ánimo en una sola pantalla.',
    specs: ['Arranque rápido', 'Sin anuncios', 'Sin cuentas']
  },
  {
    id: 'dsp',
    label: 'Estudio DSP',
    windowTitle: 'LexWave v9.4.13 — Estudio de sonido',
    file: 'assets/screenshots/linux/estudio-dsp.jpg',
    alt: 'Estudio de sonido de LexWave con ecualizador, perfiles para audífonos y control de calidad',
    caption: 'Ecualizador de 5, 10 y 32 bandas, perfiles para audífonos y ajuste automático para evitar saturación.',
    specs: ['Audio 64-bit', '125+ audífonos', 'Bit-Perfect']
  },
  {
    id: 'letras',
    label: 'Letras y reproductor',
    windowTitle: 'LexWave v9.4.13 — Reproductor y letras',
    file: 'assets/screenshots/linux/reproductor-letras.jpg',
    alt: 'Reproductor principal de LexWave con letras sincronizadas y detalle de calidad de audio',
    caption: 'Letras sincronizadas en vivo, repetición por segmentos A-B y calidad de audio siempre visible.',
    specs: ['Letras en vivo', 'Bucle A-B', 'Calidad visible']
  },
  {
    id: 'explorar',
    label: 'Explorar y Radio',
    windowTitle: 'LexWave v9.4.13 — Explorar y Radio',
    file: 'assets/screenshots/linux/explorar.jpg',
    alt: 'Sección Explorar y Radio de LexWave con géneros, lanzamientos y tendencias globales',
    caption: 'Descubre música por género, nuevos lanzamientos y más de 650 emisoras de radio de todo el mundo.',
    specs: ['650+ emisoras', 'Lanzamientos', 'Gratis']
  }
];

export const PACKAGES = [
  {
    id: 'android-arm64',
    platform: 'android',
    modalGroup: 'android',
    name: 'Android (Recomendado)',
    badge: '64-bit',
    badgeTone: 'accent',
    format: 'APK · arm64-v8a',
    fileName: 'LexWave-v9.4.13-arm64-v8a.apk',
    size: '24.34 MB',
    req: 'Para la mayoría de teléfonos Android modernos (Android 8.0 o superior)',
    status: 'Disponible',
    statusTone: 'ok',
    url: 'https://github.com/AlexisXD87/lexwave/releases/download/v9.4.13/LexWave-v9.4.13-arm64-v8a.apk',
    sha256: 'b0fcab64223b6fcf61d2e3cea2d8676e8db48a50bcd6e75e58b01b163df0b776',
    cmd: ''
  },
  {
    id: 'android-armv7',
    platform: 'android',
    modalGroup: 'android',
    name: 'Android (Equipos antiguos)',
    badge: '32-bit',
    badgeTone: '',
    format: 'APK · armeabi-v7a',
    fileName: 'LexWave-v9.4.13-armeabi-v7a.apk',
    size: '22.76 MB',
    req: 'Para teléfonos Android más antiguos o de gama básica',
    status: 'Disponible',
    statusTone: 'ok',
    url: 'https://github.com/AlexisXD87/lexwave/releases/download/v9.4.13/LexWave-v9.4.13-armeabi-v7a.apk',
    sha256: '4a2e0fdc04b54b2887ccd780efaedd8fed79782041a8ad4eeb2ee85c21bf1c82',
    cmd: ''
  },
  {
    id: 'linux-arch',
    platform: 'linux',
    modalGroup: 'arch',
    name: 'Arch Linux',
    badge: 'Nativo',
    badgeTone: 'ok',
    format: '.pkg.tar.zst',
    fileName: 'lexwave-9.4.13-1-x86_64.pkg.tar.zst',
    size: '111.29 MB',
    req: 'Arch Linux, CachyOS, Manjaro y EndeavourOS',
    status: 'Disponible',
    statusTone: 'ok',
    url: 'https://github.com/AlexisXD87/lexwave/releases/download/v9.4.13/lexwave-9.4.13-1-x86_64.pkg.tar.zst',
    sha256: '8dbbd6cec25c60641a31f58b3e1bc3ccb6f5034651344395e8828ec415b93cce',
    cmd: 'sudo pacman -U lexwave-9.4.13-1-x86_64.pkg.tar.zst'
  },
  {
    id: 'linux-portable',
    platform: 'linux',
    modalGroup: 'linux',
    name: 'Linux PC (Otras distros)',
    badge: 'Portátil',
    badgeTone: 'ok',
    format: '.tar.zst',
    fileName: 'LexWave-v9.4.13-linux-x64.tar.zst',
    size: '116.21 MB',
    req: 'Ubuntu, Fedora, Debian, Mint y cualquier Linux de 64 bits',
    status: 'Disponible',
    statusTone: 'ok',
    url: 'https://github.com/AlexisXD87/lexwave/releases/download/v9.4.13/LexWave-v9.4.13-linux-x64.tar.zst',
    sha256: '86c1eff69dd036482e3a2e247a26a2a1c103f8604ec1e1885aaba0d4488061ee',
    cmd: 'tar -xf LexWave-v9.4.13-linux-x64.tar.zst && cd lexwave-9.4.13-linux-x64 && ./install.sh'
  },
  {
    id: 'windows-x64',
    platform: 'windows',
    modalGroup: 'windows',
    name: 'Windows PC',
    badge: 'Próximamente',
    badgeTone: 'warn',
    format: 'Windows 10 / 11',
    fileName: 'Instalador y versión portátil en preparación',
    size: 'Próximamente',
    req: 'Windows 10 y Windows 11 de 64 bits',
    status: 'Próximamente',
    statusTone: 'warn',
    url: '',
    sha256: '',
    cmd: ''
  }
];

export const MODAL_PLATFORMS = [
  {
    id: 'android',
    label: 'Android',
    page: 'android.html',
    arch: 'APK · 64-bit',
    size: '24.34 MB',
    statusTone: 'ok',
    url: PACKAGES[0].url,
    altLabel: 'Versión para teléfonos antiguos (32-bit · 22.76 MB)',
    altUrl: PACKAGES[1].url,
    sha256: PACKAGES[0].sha256,
    cmd: '',
    steps: [
      'Descarga el archivo APK de LexWave.',
      'Si tu teléfono lo pide, permite instalar aplicaciones desde el navegador.',
      'Toca el archivo descargado para instalarlo.',
      'Abre LexWave y elige tus carpetas de música o importa tu respaldo.'
    ]
  },
  {
    id: 'arch',
    label: 'Arch Linux',
    page: 'linux.html',
    arch: '.pkg.tar.zst',
    size: '111.29 MB',
    statusTone: 'ok',
    url: PACKAGES[2].url,
    sha256: PACKAGES[2].sha256,
    cmd: PACKAGES[2].cmd,
    steps: [
      'Descarga el paquete para Arch Linux.',
      'Instálalo con el comando de pacman de abajo.',
      'Abre LexWave desde tu menú de aplicaciones.'
    ]
  },
  {
    id: 'linux',
    label: 'Linux portátil',
    page: 'linux.html',
    arch: '.tar.zst',
    size: '116.21 MB',
    statusTone: 'ok',
    url: PACKAGES[3].url,
    sha256: PACKAGES[3].sha256,
    cmd: PACKAGES[3].cmd,
    steps: [
      'Descarga el paquete para Linux.',
      'Descomprime el archivo y ejecuta ./install.sh (no pide contraseña de administrador).',
      'Abre LexWave desde tu menú de aplicaciones.'
    ]
  },
  {
    id: 'windows',
    label: 'Windows PC',
    page: 'windows.html',
    arch: 'Windows 10 / 11',
    size: 'Próximamente',
    statusTone: 'warn',
    url: '',
    sha256: '',
    cmd: '',
    steps: [
      'La versión de Windows tendrá exactamente las mismas funciones que Linux.',
      'Se publicará como instalador clásico y en versión portátil ZIP.',
      'Puedes revisar el avance en la página de Windows o en GitHub Releases.'
    ]
  }
];

export const DSP_SPECS = [
  {
    code: 'Audio de 64 bits',
    title: 'Sonido limpio y sin saturación',
    desc: 'Procesamiento interno de alta precisión con nivelación automática de volumen para que ninguna canción distorsione al subir los graves.'
  },
  {
    code: 'Ecualizador completo',
    title: '5, 10 o 32 bandas y perfiles de audífonos',
    desc: 'Ajusta el sonido a tu gusto o elige entre más de 125 perfiles listos para audífonos populares, además de modo independiente por oído.'
  },
  {
    code: 'USB-C directo',
    title: 'Calidad original en audífonos y DACs',
    desc: 'En Android envía el audio directo a adaptadores y DACs USB-C sin que el sistema reduzca la calidad.'
  },
  {
    code: 'Verificador de calidad',
    title: 'Detecta archivos FLAC falsos',
    desc: 'Analiza tus archivos de música para saber si realmente tienen calidad sin pérdida o si son un MP3 convertido.'
  }
];

export const ARCH_SPECS = [
  {
    metric: '24 MB',
    title: 'Ligero y muy rápido',
    desc: 'Ocupa muy poco espacio en tu teléfono y abre en menos de un segundo en computadora, sin consumir memoria de más.'
  },
  {
    metric: '0 anuncios',
    title: 'Sin cuentas ni rastreadores',
    desc: 'No te pide iniciar sesión, no muestra publicidad y tiene Modo Offline real para escuchar tu música sin internet.'
  },
  {
    metric: 'Todos los formatos',
    title: 'Reproduce tus archivos sin límites',
    desc: 'Compatible con FLAC, MP3, OPUS, WAV, AAC, M4A y OGG, conservando tus portadas y etiquetas.'
  },
  {
    metric: '64 bits',
    title: 'Estudio de sonido incluido',
    desc: 'Ecualizador avanzado, más de 125 perfiles de audífonos y verificador de calidad disponibles sin pagar suscripciones.'
  },
  {
    metric: 'Sin pausas',
    title: 'Mezcla fluida y Radio Global',
    desc: 'Une tus canciones con transiciones suaves tipo DJ, escucha álbumes sin cortes y explora más de 650 radios del mundo.'
  },
  {
    metric: 'Móvil y PC',
    title: 'Tus listas siempre contigo',
    desc: 'Usa la misma aplicación en Android, Linux y Windows y mueve tus listas y favoritos con un solo archivo de respaldo.'
  }
];

export const SCREENSHOTS = {
  linux: [
    {
      title: 'Inicio y biblioteca',
      desc: 'Ambientes, selección rápida, mixes diarios y reproductor lateral siempre a mano.',
      file: 'assets/screenshots/linux/inicio.jpg',
      windowTitle: 'LexWave · Inicio'
    },
    {
      title: 'Estudio DSP',
      desc: 'Ecualizador visual con curva en vivo, presets rápidos y ajuste fino por frecuencia.',
      file: 'assets/screenshots/linux/estudio-dsp.jpg',
      windowTitle: 'LexWave · Estudio DSP'
    },
    {
      title: 'Reproductor y letras',
      desc: 'Letras sincronizadas en pantalla completa, bucle A-B y calidad de audio visible.',
      file: 'assets/screenshots/linux/reproductor-letras.jpg',
      windowTitle: 'LexWave · Reproductor'
    },
    {
      title: 'Explorar y Radio',
      desc: 'Géneros musicales, nuevos lanzamientos, tendencias y acceso a Radio Global 3D.',
      file: 'assets/screenshots/linux/explorar.jpg',
      windowTitle: 'LexWave · Explorar'
    }
  ],
  android: [
    {
      title: 'Reproductor principal',
      desc: 'Colores que se adaptan a cada portada, letras en vivo y controles fluidos.',
      file: 'assets/screenshots/android/reproductor.png',
      windowTitle: 'Android · Reproductor'
    },
    {
      title: 'Ecualizador y audífonos',
      desc: 'Modo fácil, 10 bandas y más de 125 perfiles listos para audífonos.',
      file: 'assets/screenshots/android/ecualizador.png',
      windowTitle: 'Android · Ecualizador'
    },
    {
      title: 'Inicio y Mixes',
      desc: 'Ambientes, mixes automáticos y acceso directo a tus canciones sin anuncios.',
      file: 'assets/screenshots/android/inicio.png',
      windowTitle: 'Android · Inicio'
    },
    {
      title: 'Radio Global 3D',
      desc: 'Globo interactivo con más de 650 emisoras de todo el mundo.',
      file: 'assets/screenshots/android/radio.png',
      windowTitle: 'Android · Radio 3D'
    }
  ],
  windows: [
    {
      title: 'LexWave en Windows 11',
      desc: 'Misma interfaz limpia y rápida que en Linux, con teclas multimedia de Windows.',
      file: 'assets/screenshots/windows/windows-principal.png',
      windowTitle: 'LexWave · Windows 11'
    },
    {
      title: 'Estudio de sonido y Cola',
      desc: 'Ecualizador de 64 bits, mezcla fluida y visualizador en tiempo real.',
      file: 'assets/screenshots/windows/windows-dsp.png',
      windowTitle: 'LexWave · Windows'
    }
  ]
};

export const ECOSYSTEM = [
  {
    name: 'Mercalex',
    tag: 'Web',
    icon: 'store',
    desc: 'Marketplace web para comprar y vender por estado, ciudad y tienda local.',
    chips: ['Compras', 'Tiendas locales'],
    url: 'https://mercalexapp.com',
    external: true
  },
  {
    name: 'LexCore Utilities',
    tag: 'En construcción',
    icon: 'wrench',
    desc: 'Herramientas web simples para convertir archivos y trabajar con PDFs sin anuncios.',
    chips: ['Archivos', 'PDFs', 'Sin anuncios']
  },
  {
    name: 'LexMind',
    tag: 'Estudio',
    icon: 'cap',
    desc: 'Guías de estudio interactivas con tarjetas, mapas visuales y simuladores de examen.',
    chips: ['Tarjetas', 'Simuladores'],
    url: 'https://lexmind-guias.vercel.app',
    external: true
  }
];

export const CHANGELOG = [
  {
    v: '9.4.13',
    date: 'Actual',
    title: 'Más estabilidad, ahorro de batería y mejoras en PC',
    desc: 'Elimina canciones duplicadas al importar respaldos, ahorra batería cuando la música está en pausa en Android, mejora el verificador de calidad, acelera el inicio en Linux a menos de 1 segundo y suma más de 650 emisoras en Radio Global 3D.',
    chips: ['Android', 'Linux PC', 'Sin duplicados']
  },
  {
    v: '9.4',
    date: 'Anterior',
    title: 'Ecualizador por canción y asistente opcional',
    desc: 'Guarda ajustes de sonido distintos para cada canción o audífono, evita canciones repetidas y permite conectar tu propia clave de IA si lo deseas.',
    chips: ['Ecualizador', 'Asistente opcional']
  },
  {
    v: '9.3',
    date: 'Anterior',
    title: 'Audiolibros sin conexión y playlists rápidas',
    desc: 'Nueva sección separada para audiolibros gratuitos sin internet y armado más rápido de playlists largas.',
    chips: ['Audiolibros', 'Playlists']
  },
  {
    v: '9.1',
    date: 'Anterior',
    title: 'Rockola grupal con código QR',
    desc: 'Comparte un código QR por Wi-Fi para que tus amigos busquen y voten canciones desde su navegador sin instalar nada.',
    chips: ['Rockola QR', 'Wi-Fi local']
  }
];
