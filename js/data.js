/* Datos centralizados de LexWave Web (v9.4.15) */
export const APP = {
  name: 'LexWave',
  version: '9.4.15',
  releasesUrl: 'https://github.com/AlexisXD87/lexwave/releases/latest',
  changelogUrl: 'https://github.com/AlexisXD87/lexwave/releases/tag/v9.4.15',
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
    id: 'radio',
    label: 'Radio Global 3D',
    windowTitle: 'LexWave v9.4.13 — Radio Global 3D',
    file: 'assets/screenshots/linux/radio-3d.jpg',
    alt: 'Globo interactivo 3D de Radio Global en LexWave con más de 650 emisoras del mundo',
    caption: 'Explora más de 650 emisoras de todo el mundo sobre un globo 3D interactivo con filtro FLAC.',
    specs: ['650+ emisoras', 'Globo 3D', 'FLAC en vivo']
  },
  {
    id: 'letras',
    label: 'Letras',
    windowTitle: 'LexWave v9.4.13 — Reproductor y letras',
    file: 'assets/screenshots/linux/reproductor-letras.jpg',
    alt: 'Reproductor principal de LexWave con letras sincronizadas y detalle de calidad de audio',
    caption: 'Letras sincronizadas en vivo, repetición por segmentos A-B y calidad de audio siempre visible.',
    specs: ['Letras en vivo', 'Bucle A-B', 'Calidad visible']
  },
  {
    id: 'biblioteca',
    label: 'Biblioteca',
    windowTitle: 'LexWave v9.4.13 — Biblioteca y cola',
    file: 'assets/screenshots/linux/biblioteca.jpg',
    alt: 'Vista de biblioteca Tus me gusta en LexWave con filtros por formato, calidad y cola activa',
    caption: 'Filtra tus canciones por favoritas, descargadas o FLAC con calidad y cola siempre visibles.',
    specs: ['Filtros rápidos', 'Cola en vivo', 'Calidad visible']
  },
  {
    id: 'asistente',
    label: 'Asistente IA',
    windowTitle: 'LexWave v9.4.13 — Asistente LexWave IA',
    file: 'assets/screenshots/linux/asistente-ia.jpg',
    alt: 'Asistente LexWave IA para explorar tu biblioteca, crear playlists inteligentes y ajustar ecualización',
    caption: 'Crea playlists, analiza tu música descargada y pide ajustes de ecualización con tu propia clave opcional.',
    specs: ['Opcional', 'Tu propia clave', 'Playlists IA']
  }
];

export const MOBILE_HERO_SCREENS = [
  {
    id: 'reproductor',
    label: 'Reproductor',
    file: 'assets/screenshots/android/reproductor.jpg',
    left: 'assets/screenshots/android/inicio.jpg',
    right: 'assets/screenshots/android/radio.jpg',
    alt: 'Reproductor principal de LexWave en Android',
    caption: 'Fondo dinámico de portada, calidad visible en vivo y controles fluidos para el día a día.',
    specs: ['Sin anuncios', '24.35 MB', 'Audio directo']
  },
  {
    id: 'inicio',
    label: 'Inicio',
    file: 'assets/screenshots/android/inicio.jpg',
    left: 'assets/screenshots/android/biblioteca.jpg',
    right: 'assets/screenshots/android/reproductor.jpg',
    alt: 'Inicio y ambientes de LexWave en Android',
    caption: 'Ambientes, selección rápida y descubrimientos ordenados sin distracciones.',
    specs: ['Ahorro batería', 'Modo Offline', 'Sin cuentas']
  },
  {
    id: 'radio',
    label: 'Radio 3D',
    file: 'assets/screenshots/android/radio.jpg',
    left: 'assets/screenshots/android/reproductor.jpg',
    right: 'assets/screenshots/android/podcasts.jpg',
    alt: 'Radio Global 3D de LexWave en Android',
    caption: 'Globo interactivo 3D con cientos de emisoras por país y filtro de calidad FLAC.',
    specs: ['Globo 3D', 'FLAC en vivo', 'Gratis']
  },
  {
    id: 'eq',
    label: 'Ecualizador',
    file: 'assets/screenshots/android/eq-10bandas.jpg',
    left: 'assets/screenshots/android/eq-capas.jpg',
    right: 'assets/screenshots/android/eq-verificador.jpg',
    alt: 'Ecualizador de 10 bandas de LexWave en Android',
    caption: 'Ecualizador de 10 bandas, Paramétrico Pro, perfiles por audífono y verificador real.',
    specs: ['Audio 64-bit', '125+ perfiles', 'USB-C directo']
  },
  {
    id: 'biblioteca',
    label: 'Biblioteca',
    file: 'assets/screenshots/android/biblioteca.jpg',
    left: 'assets/screenshots/android/playlist.jpg',
    right: 'assets/screenshots/android/inicio.jpg',
    alt: 'Biblioteca y listas inteligentes de LexWave en Android',
    caption: 'Playlists, importación rápida, listas inteligentes y respaldo universal lexwave.backup.',
    specs: ['Listas inteligentes', 'lexwave.backup', 'Local + stream']
  }
];

/* 4 pestañas de descarga por dispositivo para descargas.html */
export const DOWNLOAD_TABS = [
  {
    id: 'android',
    label: 'Android',
    short: 'APK · 24.35 MB',
    icon: 'phone',
    status: 'Disponible',
    statusTone: 'ok',
    title: 'LexWave para Android',
    desc: 'Aplicación nativa rápida y ligera para Android 8.0 o superior. Sin anuncios, con arranque instantáneo, 8 ambientes de 100+ canciones, radio infinita y audio directo por USB-C.',
    page: 'android.html',
    previewType: 'phone',
    previewSrc: 'assets/screenshots/android/reproductor.jpg',
    previewAlt: 'Vista previa de LexWave en Android',
    quickUrl: 'https://github.com/AlexisXD87/lexwave/releases/download/v9.4.15/LexWave-v9.4.15-arm64-v8a.apk',
    files: [
      {
        name: 'Android 64-bit (Recomendado)',
        badge: 'arm64-v8a',
        badgeTone: 'accent',
        sub: 'Para la mayoría de teléfonos Android modernos.',
        size: '24.35 MB',
        url: 'https://github.com/AlexisXD87/lexwave/releases/download/v9.4.15/LexWave-v9.4.15-arm64-v8a.apk',
        sha256: '697252e7f70e35aa82854f2f45a061fba4fa54cd84c44091acb341429c270f32',
        cmd: '',
        primary: true
      },
      {
        name: 'Android 32-bit (Equipos antiguos)',
        badge: 'armeabi-v7a',
        badgeTone: '',
        sub: 'Para teléfonos Android más antiguos o de gama básica.',
        size: '22.77 MB',
        url: 'https://github.com/AlexisXD87/lexwave/releases/download/v9.4.15/LexWave-v9.4.15-armeabi-v7a.apk',
        sha256: '9aec13b085f38f54524f6a6bfbda6d2e0248c92da0daec2258a2147267c96a42',
        cmd: '',
        primary: false
      }
    ],
    steps: [
      'Descarga el archivo APK recomendado (64-bit para teléfonos modernos).',
      'Si Android lo pide, permite instalar aplicaciones desde tu navegador.',
      'Abre el archivo y selecciona tus carpetas de música o respaldo.'
    ]
  },
  {
    id: 'arch',
    label: 'Arch Linux',
    short: '.pkg.tar.zst · 111 MB',
    icon: 'terminal',
    status: 'Disponible',
    statusTone: 'ok',
    title: 'LexWave para Arch Linux',
    desc: 'Paquete nativo listo para Arch Linux, CachyOS, Manjaro y EndeavourOS. Abre en menos de un segundo, sin Electron.',
    page: 'linux.html',
    previewType: 'desktop',
    previewSrc: 'assets/screenshots/linux/inicio.jpg',
    previewAlt: 'Vista previa de LexWave en Arch Linux',
    quickUrl: 'https://github.com/AlexisXD87/lexwave/releases/download/v9.4.13/lexwave-9.4.13-1-x86_64.pkg.tar.zst',
    files: [
      {
        name: 'Paquete nativo Arch x86_64',
        badge: '.pkg.tar.zst',
        badgeTone: 'ok',
        sub: 'Instala y resuelve dependencias automáticamente con pacman.',
        size: '111.29 MB',
        url: 'https://github.com/AlexisXD87/lexwave/releases/download/v9.4.13/lexwave-9.4.13-1-x86_64.pkg.tar.zst',
        sha256: '8dbbd6cec25c60641a31f58b3e1bc3ccb6f5034651344395e8828ec415b93cce',
        cmd: 'sudo pacman -U lexwave-9.4.13-1-x86_64.pkg.tar.zst',
        primary: true
      }
    ],
    steps: [
      'Descarga el archivo lexwave-9.4.13-1-x86_64.pkg.tar.zst.',
      'Ejecuta el comando de pacman en tu terminal.',
      'Abre LexWave desde tu menú de aplicaciones.'
    ]
  },
  {
    id: 'linux',
    label: 'Linux portátil',
    short: '.tar.zst · 116 MB',
    icon: 'layers',
    status: 'Disponible',
    statusTone: 'ok',
    title: 'LexWave para otras distros Linux',
    desc: 'Versión portátil para Ubuntu, Fedora, Debian, Mint y cualquier distribución Linux de 64 bits sin requerir sudo.',
    page: 'linux.html',
    previewType: 'desktop',
    previewSrc: 'assets/screenshots/linux/radio-3d.jpg',
    previewAlt: 'Vista previa de LexWave en Linux PC',
    quickUrl: 'https://github.com/AlexisXD87/lexwave/releases/download/v9.4.13/LexWave-v9.4.13-linux-x64.tar.zst',
    files: [
      {
        name: 'Paquete portátil Linux x64',
        badge: '.tar.zst',
        badgeTone: 'ok',
        sub: 'Incluye instalador rápido ./install.sh sin permisos de administrador.',
        size: '116.21 MB',
        url: 'https://github.com/AlexisXD87/lexwave/releases/download/v9.4.13/LexWave-v9.4.13-linux-x64.tar.zst',
        sha256: '86c1eff69dd036482e3a2e247a26a2a1c103f8604ec1e1885aaba0d4488061ee',
        cmd: 'tar -xf LexWave-v9.4.13-linux-x64.tar.zst && cd lexwave-9.4.13-linux-x64 && ./install.sh',
        primary: true
      }
    ],
    steps: [
      'Descarga el archivo comprimido LexWave-v9.4.13-linux-x64.tar.zst.',
      'Descomprime y ejecuta el comando ./install.sh.',
      'Abre LexWave desde tu menú de aplicaciones.'
    ]
  },
  {
    id: 'windows',
    label: 'Windows PC',
    short: 'Windows 10 / 11',
    icon: 'monitor',
    status: 'Próximamente',
    statusTone: 'warn',
    title: 'LexWave para Windows PC',
    desc: 'Misma interfaz y estudio de sonido que en Linux, optimizada para Windows 10 y Windows 11 de 64 bits.',
    page: 'windows.html',
    previewType: 'soon',
    previewSrc: '',
    previewAlt: '',
    quickUrl: APP.releasesUrl,
    files: [
      {
        name: 'Instalador y versión portátil ZIP',
        badge: 'Próximamente',
        badgeTone: 'warn',
        sub: 'En preparación final para publicarse en GitHub Releases.',
        size: 'Próximamente',
        url: '',
        sha256: '',
        cmd: '',
        primary: true
      }
    ],
    steps: [
      'Tendrá exactamente las mismas funciones que la versión de Linux.',
      'Se publicará como instalador clásico y en versión portátil ZIP.',
      'Puedes seguir el lanzamiento directamente en GitHub Releases.'
    ]
  }
];

/* 6 pantallas interactivas de la sección dedicada al Ecualizador en android.html */
export const ANDROID_EQ_SCREENS = [
  {
    id: 'capas',
    tag: 'Capas y Modo Fácil',
    title: 'Un ajuste para cada dispositivo o canción',
    desc: 'Guarda perfiles automáticos por audífono, bocina o canción individual con protección anti-saturación.',
    file: 'assets/screenshots/android/eq-capas.jpg'
  },
  {
    id: 'bandas',
    tag: '10 Bandas',
    title: 'Control visual de sub-bajos a brillo',
    desc: 'Ajusta cada frecuencia con etiquetas claras (Sub-bajo, Golpe, Voz, Claridad, Brillo) y presets rápidos.',
    file: 'assets/screenshots/android/eq-10bandas.jpg'
  },
  {
    id: 'parametrico',
    tag: 'Paramétrico Pro',
    title: 'Precisión de estudio e importación AutoEQ',
    desc: 'Hasta 32 bandas paramétricas, preamp automático e importación directa de perfiles AutoEQ y Squig.',
    file: 'assets/screenshots/android/eq-parametrico.jpg'
  },
  {
    id: 'dinamica',
    tag: 'Balance y 3D',
    title: 'Compresor por entorno y sonido envolvente',
    desc: 'Balance L/R, audio mono, modos de compresor para coche, gimnasio o noche y sonido envolvente 3D / 5.1.',
    file: 'assets/screenshots/android/eq-dinamica.jpg'
  },
  {
    id: 'morphing',
    tag: 'Perfiles y Morphing',
    title: 'Adapta tus audífonos con un toque',
    desc: 'Carga perfiles .wav / .irs, prueba Headphone Morphing o calibra el sonido a la medida de cada oído.',
    file: 'assets/screenshots/android/eq-morphing.jpg'
  },
  {
    id: 'verificador',
    tag: 'Verificador real',
    title: 'Comprueba la calidad real de tus archivos',
    desc: 'Gráfica visual que muestra hasta qué frecuencia llega realmente cada canción para detectar falsos FLAC.',
    file: 'assets/screenshots/android/eq-verificador.jpg'
  }
];

export const DSP_SPECS = [
  {
    ic: 'sliders',
    code: 'Audio de 64 bits',
    title: 'Sonido limpio y sin saturación',
    desc: 'Procesamiento interno de alta precisión con ajuste automático de volumen para que ninguna canción distorsione.'
  },
  {
    ic: 'activity',
    code: '125+ perfiles',
    title: 'Ecualizador completo y perfiles',
    desc: 'Elige entre modo fácil, 10 o 32 bandas, Paramétrico Pro y perfiles listos para más de 125 audífonos.'
  },
  {
    ic: 'cpu',
    code: 'USB-C directo',
    title: 'Calidad original en audífonos',
    desc: 'Envía el audio directo a adaptadores y DACs USB-C en Android sin que el sistema altere el sonido.'
  },
  {
    ic: 'shield',
    code: 'Verificador real',
    title: 'Detecta archivos FLAC falsos',
    desc: 'Analiza tus canciones para saber si tienen calidad sin pérdida real o si son un MP3 convertido.'
  }
];

export const ARCH_SPECS = [
  {
    ic: 'cpu',
    metric: '24 MB',
    title: 'Ligero y muy rápido',
    desc: 'Ocupa muy poco espacio en tu teléfono y abre en menos de un segundo en computadora.'
  },
  {
    ic: 'shield',
    metric: '0 anuncios',
    title: 'Sin cuentas ni rastreadores',
    desc: 'No te pide iniciar sesión, no muestra publicidad y funciona sin internet con Modo Offline real.'
  },
  {
    ic: 'disc',
    metric: 'FLAC · MP3 · OPUS',
    title: 'Todos tus formatos',
    desc: 'Reproduce FLAC, MP3, OPUS, WAV, AAC, M4A y OGG sin restricciones y con tus portadas HD.'
  },
  {
    ic: 'sliders',
    metric: '64 bits',
    title: 'Estudio de sonido incluido',
    desc: 'Ecualizador avanzado, perfiles por audífono o canción y verificador de calidad gratis.'
  },
  {
    ic: 'globe',
    metric: '650+ radios',
    title: 'Radio Global 3D y mezclas',
    desc: 'Globo interactivo con emisoras de todo el mundo, filtro FLAC y transiciones fluidas tipo DJ.'
  },
  {
    ic: 'layers',
    metric: 'Móvil y PC',
    title: 'Tus listas siempre contigo',
    desc: 'Usa la misma aplicación en Android, Linux y Windows y mueve todo con un archivo de respaldo.'
  }
];

/* Galerías equilibradas (6 capturas = 3×2 limpio en Linux y Android) */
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
      title: 'Radio Global 3D',
      desc: 'Globo interactivo con más de 650 emisoras de todo el mundo y filtro FLAC.',
      file: 'assets/screenshots/linux/radio-3d.jpg',
      windowTitle: 'LexWave · Radio Global 3D'
    },
    {
      title: 'Reproductor y letras',
      desc: 'Letras sincronizadas en pantalla completa, bucle A-B y calidad de audio visible.',
      file: 'assets/screenshots/linux/reproductor-letras.jpg',
      windowTitle: 'LexWave · Reproductor'
    },
    {
      title: 'Explorar',
      desc: 'Géneros musicales, nuevos lanzamientos y tendencias globales sin anuncios.',
      file: 'assets/screenshots/linux/explorar.jpg',
      windowTitle: 'LexWave · Explorar'
    },
    {
      title: 'Asistente LexWave IA',
      desc: 'Explora tu biblioteca descargada, crea playlists y ajusta el sonido usando tu propia clave opcional.',
      file: 'assets/screenshots/linux/asistente-ia.jpg',
      windowTitle: 'LexWave · Asistente IA'
    }
  ],
  android: [
    {
      title: 'Inicio y ambientes',
      desc: 'Accede a tus ambientes, selección rápida y descubrimientos sin anuncios.',
      file: 'assets/screenshots/android/inicio.jpg',
      windowTitle: 'Android · Inicio'
    },
    {
      title: 'Reproductor principal',
      desc: 'Fondo dinámico de portada, ruta de señal visible y acceso rápido a letras.',
      file: 'assets/screenshots/android/reproductor.jpg',
      windowTitle: 'Android · Reproductor'
    },
    {
      title: 'Radio Global 3D',
      desc: 'Globo interactivo 3D en tu teléfono con emisoras por país y calidad FLAC.',
      file: 'assets/screenshots/android/radio.jpg',
      windowTitle: 'Android · Radio 3D'
    },
    {
      title: 'Biblioteca y listas inteligentes',
      desc: 'Tus playlists, importación rápida, filtros de FLAC verificados y asistente.',
      file: 'assets/screenshots/android/biblioteca.jpg',
      windowTitle: 'Android · Biblioteca'
    },
    {
      title: 'Podcasts y libros',
      desc: 'Sección separada para tus podcasts favoritos y audiolibros sin mezclar tu música.',
      file: 'assets/screenshots/android/podcasts.jpg',
      windowTitle: 'Android · Podcasts'
    },
    {
      title: 'Playlists completas',
      desc: 'Importa tus playlists, descárgalas y organiza tu colección fácilmente.',
      file: 'assets/screenshots/android/playlist.jpg',
      windowTitle: 'Android · Playlist'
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

export const CHANGELOG = [
  {
    v: '9.4.15',
    date: 'Actual',
    title: 'Selección rápida infinita, Ambientes de 100+ canciones y clasificación precisa',
    desc: 'Selección rápida y Radio Infinita continua sin repetir tras 10 pistas, 8 ambientes con mínimo 100 canciones sin el bug de 5 pistas, bloqueo estricto de Phonk en Flow urbano, reparación automática de géneros y grafo de recomendaciones de 2 saltos con filtrado anti-ruido de YouTube Music.',
    chips: ['Android', 'Radio Infinita', 'Ambientes 100+']
  },
  {
    v: '9.4.14',
    date: 'Anterior',
    title: 'Arranque instantáneo, 8 ambientes y respaldos universales',
    desc: 'Inicio y carátulas cacheadas al instante en Android, nuevos ambientes Flow urbano y Regional y raíz sin mezcla de géneros incompatibles, acceso a Tus playlists en Inicio, recomendaciones estilo YouTube Music, respaldos universales lexwave.backup, carpetas persistentes al desinstalar y descargas más estables.',
    chips: ['Android', 'Arranque 0 ms', 'lexwave.backup']
  },
  {
    v: '9.4.13',
    date: 'Anterior',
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
