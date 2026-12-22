/* Datos centralizados de LexWave Web (v9.4.13) */
export const APP = {
  name: 'LexWave',
  version: '9.4.13',
  channel: 'Multiplataforma',
  privacy: '0 anuncios · 0 rastreadores · Sin cuenta',
  releasesUrl: 'https://github.com/AlexisXD87/lexwave/releases/latest',
  repoUrl: 'https://github.com/AlexisXD87/lexwave',
  contactEmail: 'mercalexapp@gmail.com'
};

export const PLATFORMS = [
  {
    id: 'android',
    label: 'Android',
    short: 'Android 8.0+',
    page: 'android.html',
    icon: 'phone',
    arch: 'arm64-v8a / armeabi-v7a',
    size: '24.34 MB',
    req: 'Android 8.0 o superior (64-bit recomendado)',
    status: 'Disponible',
    statusTone: 'ok',
    url: 'https://github.com/AlexisXD87/lexwave/releases/download/v9.4.13/LexWave-v9.4.13-arm64-v8a.apk',
    altLabel: 'Descargar APK 32-bit (armeabi-v7a · 22.76 MB)',
    altUrl: 'https://github.com/AlexisXD87/lexwave/releases/download/v9.4.13/LexWave-v9.4.13-armeabi-v7a.apk',
    sha256: 'b0fcab64223b6fcf61d2e3cea2d8676e8db48a50bcd6e75e58b01b163df0b776',
    cmd: '',
    summary: 'Jetpack Compose + Material 3 AMOLED 120 Hz, USB-C Bit-Perfect, Android Auto y Widgets.',
    steps: [
      'Descarga el APK para tu arquitectura (arm64-v8a recomendado para telefonos modernos).',
      'Si Android lo solicita, permite instalar desde tu navegador.',
      'Abre el archivo descargado e instala LexWave.',
      'Elige tu carpeta de musica local o importa tu respaldo .aurabackup.'
    ]
  },
  {
    id: 'arch',
    label: 'Arch Linux',
    short: 'Arch / CachyOS',
    page: 'linux.html',
    icon: 'terminal',
    arch: 'x86_64 · .pkg.tar.zst',
    size: '111.29 MB',
    req: 'Arch Linux, CachyOS, Manjaro, EndeavourOS',
    status: 'Disponible',
    statusTone: 'ok',
    url: 'https://github.com/AlexisXD87/lexwave/releases/download/v9.4.13/lexwave-9.4.13-1-x86_64.pkg.tar.zst',
    sha256: '8dbbd6cec25c60641a31f58b3e1bc3ccb6f5034651344395e8828ec415b93cce',
    cmd: 'sudo pacman -U lexwave-9.4.13-1-x86_64.pkg.tar.zst',
    summary: 'Paquete nativo con motor C++17 (libauraaudio), MPRIS2 D-Bus, CAVA FFT y Skia GPU.',
    steps: [
      'Descarga el paquete nativo lexwave-9.4.13-1-x86_64.pkg.tar.zst.',
      'Instala con pacman (resuelve ffmpeg, taglib, dbus y alsa-lib automaticamente).',
      'Ejecuta lexwave desde tu lanzador de aplicaciones o terminal.'
    ]
  },
  {
    id: 'linux',
    label: 'Linux PC',
    short: 'Distros 64-bit',
    page: 'linux.html',
    icon: 'terminal',
    arch: 'x64 portatil · .tar.zst',
    size: '116.21 MB',
    req: 'Cualquier distro Linux 64-bit (sin Electron)',
    status: 'Disponible',
    statusTone: 'ok',
    url: 'https://github.com/AlexisXD87/lexwave/releases/download/v9.4.13/LexWave-v9.4.13-linux-x64.tar.zst',
    sha256: '86c1eff69dd036482e3a2e247a26a2a1c103f8604ec1e1885aaba0d4488061ee',
    cmd: 'tar -xf LexWave-v9.4.13-linux-x64.tar.zst && cd lexwave-9.4.13-linux-x64 && ./install.sh',
    summary: 'Instalacion portatil sin sudo para Ubuntu, Fedora, Debian y derivadas.',
    steps: [
      'Descarga el paquete portatil LexWave-v9.4.13-linux-x64.tar.zst.',
      'Descomprime y ejecuta ./install.sh (no requiere permisos de administrador).',
      'Verifica tener instalados ffmpeg, taglib, dbus y alsa-lib en tu distro.'
    ]
  },
  {
    id: 'windows',
    label: 'Windows PC',
    short: 'Windows 10 / 11',
    page: 'windows.html',
    icon: 'monitor',
    arch: 'x64 · Nativo C++17',
    size: 'Proximamente',
    req: 'Windows 10 / 11 (64-bit, WASAPI)',
    status: 'Proximamente',
    statusTone: 'warn',
    url: '',
    sha256: '',
    cmd: '',
    summary: 'Motor nativo WASAPI, teclas multimedia SMTC, Discord RPC por Named Pipes e instalador MSI/ZIP.',
    steps: [
      'El codigo nativo C++17 (auraconv.dll / auraaudio.dll) y la interfaz Compose Desktop ya estan listos.',
      'El instalador .msi y el paquete portable .zip se publicaran en GitHub Releases.',
      'Puedes revisar el estado del lanzamiento en la pagina de Windows o en GitHub Releases.'
    ]
  }
];

/* Slots de capturas reales: coloca tus imagenes en assets/screenshots/<entorno>/<archivo> */
export const SCREENSHOTS = {
  android: [
    {
      title: 'Reproductor principal',
      desc: 'Colores dinamicos de portada, ruta de senal en vivo y controles de reproduccion.',
      file: 'assets/screenshots/android/reproductor.png',
      windowTitle: 'Android · Reproductor'
    },
    {
      title: 'Ecualizador y AutoEQ',
      desc: 'Modo Facil, 10 bandas y Parametrico Pro con mas de 125 perfiles de audifonos.',
      file: 'assets/screenshots/android/ecualizador.png',
      windowTitle: 'Android · DSP 64-bit'
    },
    {
      title: 'Inicio y Mixes',
      desc: 'Modos de energia o calma, mixes diarios y seleccion rapida sin anuncios.',
      file: 'assets/screenshots/android/inicio.png',
      windowTitle: 'Android · Inicio'
    },
    {
      title: 'Radio Global 3D',
      desc: 'Globo interactivo con mas de 650 emisoras de todo el mundo en tiempo real.',
      file: 'assets/screenshots/android/radio.png',
      windowTitle: 'Android · Radio 3D'
    }
  ],
  linux: [
    {
      title: 'Vista principal y barra lateral',
      desc: 'Compose Multiplatform sobre Skia GPU con panel lateral de reproduccion e inspector.',
      file: 'assets/screenshots/linux/escritorio-inicio.png',
      windowTitle: 'LexWave · Arch Linux / KDE'
    },
    {
      title: 'Estudio DSP y Verificador Forense',
      desc: 'Ecualizador 64-bit, AutoEQ Harman, analizador FFT 4096 e historial LUFS / DR.',
      file: 'assets/screenshots/linux/dsp-forense.png',
      windowTitle: 'LexWave · Estudio DSP'
    },
    {
      title: 'Radio Global 3D y Biblioteca',
      desc: 'Globo 3D con 650+ emisoras, biblioteca local unificada y portadas HD.',
      file: 'assets/screenshots/linux/radio-biblioteca.png',
      windowTitle: 'LexWave · Radio & Biblioteca'
    }
  ],
  windows: [
    {
      title: 'LexWave en Windows 11',
      desc: 'Paridad 1:1 con Linux sobre Skia GPU, WASAPI nativo y soporte SMTC.',
      file: 'assets/screenshots/windows/windows-principal.png',
      windowTitle: 'LexWave · Windows 11 x64'
    },
    {
      title: 'Estudio DSP y Cola DJ',
      desc: 'Crossfade inteligente, AutoEQ y visualizador espectral en tiempo real.',
      file: 'assets/screenshots/windows/windows-dsp.png',
      windowTitle: 'LexWave · Windows DSP'
    }
  ]
};

export const METRICS = [
  { to: 24, suf: ' MB', label: 'Ligera en Android' },
  { to: 0, suf: '', label: 'Anuncios o rastreo' },
  { to: 125, suf: '+', label: 'Perfiles de audifonos' },
  { to: 650, suf: '+', label: 'Emisoras en Radio 3D' }
];

export const FEATURES = [
  {
    ic: 'cpu',
    title: 'Motor DSP de 64 bits y USB-C Bit-Perfect',
    desc: 'Modo Facil, 10 bandas y Parametrico Pro con AutoEQ (curva Harman), ISO 226:2023, limitador True-Peak (-0.50 dBTP) y salida Bit-Perfect.',
    chips: ['AutoEQ / Squig', '125+ perfiles', 'ISO 226:2023', 'EBU R128', 'Bit-Perfect']
  },
  {
    ic: 'disc',
    title: 'DJ Automix real con 0 ms de pausa',
    desc: 'Doble reproductor ping-pong con detector RMS en vivo para mezclar por energia real de la pista, gapless inteligente en albumes y Sleep Timer.',
    chips: ['Deck0 / Deck1', 'Gapless', 'Radio Infinita']
  },
  {
    ic: 'layers',
    title: 'Biblioteca hibrida bajo tu control',
    desc: 'Musica local, streaming, servidor propio (Navidrome), podcasts y audiolibros en la misma interfaz, con respaldo universal .aurabackup.',
    chips: ['Local + Stream', 'Navidrome', 'TagLib', 'Respaldos .aurabackup']
  },
  {
    ic: 'activity',
    title: 'Verificador Forense FFT 4096',
    desc: 'Detecta archivos MP3 inflados disfrazados de FLAC, mide sonoridad ITU-R BS.1770-4 / EBU R128, Dynamic Range (DR) y pendiente espectral.',
    chips: ['FFT 4096', 'EBU R128', 'TT Dynamic Range']
  },
  {
    ic: 'mic',
    title: 'Karaoke 120 Hz, QR Rockola e IA BYO',
    desc: 'Letras sincronizadas palabra por palabra (.lrc locales y LRCLIB), Rockola grupal por Wi-Fi con QR y asistente con tu propia clave de Gemini, OpenAI o Claude.',
    chips: ['Karaoke 120 Hz', 'Rockola QR', 'Asistente BYO']
  },
  {
    ic: 'globe',
    title: 'Multiplataforma real sin Electron',
    desc: 'Nativo en Android (Compose Material 3), Linux (Skia + C++17 ALSA/MPRIS2) y Windows (Skia + C++17 WASAPI/SMTC).',
    chips: ['Android', 'Linux x64', 'Windows x64']
  }
];

export const COMPARE_COLS = ['LexWave', 'Spotify', 'YT Music', 'Deezer', 'Apple/Tidal', 'Poweramp'];

export const COMPARE_ROWS = [
  ['Sin suscripcion ni anuncios', 'y', 'n', 'n', 'n', 'n', 'p'],
  ['Archivos locales + streaming juntos', 'y', 'p', 'p', 'p', 'p', 'p'],
  ['DSP 64-bit, AutoEQ y EQ por cancion', 'y', 'p', 'n', 'p', 'n', 'y'],
  ['USB-C Bit-Perfect confirmado', 'y', 'n', 'n', 'n', 'p', 'y'],
  ['Detector forense de FLAC real (FFT)', 'y', 'n', 'n', 'n', 'n', 'n'],
  ['DJ Automix con analisis RMS en vivo', 'y', 'p', 'n', 'n', 'p', 'p'],
  ['Multiplataforma nativo (Android + PC)', 'y', 'y', 'y', 'y', 'y', 'n'],
  ['Servidor propio (Navidrome)', 'y', 'n', 'n', 'n', 'n', 'n'],
  ['Descargas tuyas, sin DRM', 'y', 'n', 'n', 'n', 'n', 'y']
];

export const ECOSYSTEM = [
  {
    name: 'LexWave',
    tag: 'Proyecto principal',
    kind: 'Audio multiplataforma',
    icon: 'music',
    desc: 'Reproductor de musica nativo para Android, Linux y Windows: sin anuncios, sin cuentas y con motor DSP de 64 bits.',
    chips: ['Android', 'Linux PC', 'Windows PC'],
    url: 'descargas.html'
  },
  {
    name: 'Mercalex',
    tag: 'Marketplace',
    kind: 'Web',
    icon: 'store',
    desc: 'Marketplace web para comprar y vender por estado, ciudad y tienda local.',
    chips: ['Compras', 'Tiendas locales'],
    url: 'https://mercalexapp.com',
    external: true
  },
  {
    name: 'LexCore Utilities',
    tag: 'En construccion',
    kind: 'Utilidades web',
    icon: 'wrench',
    desc: 'Herramientas web simples para tareas cotidianas: convertir archivos y trabajar con PDFs sin anuncios.',
    chips: ['Archivos', 'PDFs', 'Sin anuncios']
  },
  {
    name: 'LexMind',
    tag: 'EdTech',
    kind: 'Web',
    icon: 'cap',
    desc: 'Guias de estudio interactivas: tarjetas, mapas visuales y simuladores de examen.',
    chips: ['Tarjetas', 'Simuladores'],
    url: 'https://lexmind-guias.vercel.app',
    external: true
  }
];

export const CHANGELOG = [
  {
    v: '9.4.13',
    title: 'Estabilidad, bateria en Android y paridad Desktop',
    desc: 'Unificacion canonica sin duplicados al importar respaldos .aurabackup, cero despertares de CPU en pausa, verificador forense ITU-R BS.1770-4 / TT DR, arranque instantaneo en Linux (< 1 s), Radio 3D con 650+ emisoras y portadas HD.',
    chips: ['Android', 'Arch Linux', 'Linux PC', 'Sin duplicados']
  },
  {
    v: '9.4',
    title: 'Ecualizador por cancion y asistente BYO mejorado',
    desc: 'Perfiles distintos por cancion o audifono, deteccion de repetidas y soporte para Gemini, OpenAI o Claude con tu propia clave.',
    chips: ['EQ por cancion', 'Asistente IA']
  },
  {
    v: '9.3',
    title: 'Audiolibros gratis y playlists en un paso',
    desc: 'Seccion aislada para audiolibros gratuitos sin conexion y armado rapido de playlists grandes.',
    chips: ['Audiolibros', 'Playlists']
  },
  {
    v: '9.1',
    title: 'Rockola grupal por Wi-Fi (QR)',
    desc: 'Comparte un codigo QR local para buscar y votar canciones desde el navegador sin instalar nada.',
    chips: ['Rockola QR', 'Red local']
  }
];
