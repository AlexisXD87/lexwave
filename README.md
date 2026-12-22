# LexWave — Reproductor Audiófilo Offline-First para Android y Linux PC (`v9.4.13`)

**LexWave** *(anteriormente AuraMusic)* es un reproductor de música, radio FLAC, podcasts y audiolibros de arquitectura **Offline-First** escrito en **Kotlin + Jetpack Compose / Compose Multiplatform Desktop + C++17**, disponible de forma nativa para **Android** (`arm64-v8a` y `armeabi-v7a`, `AMOLED 120 Hz`, **Android 15 / SDK 35**, `minSdk 26`) y **PC Linux (`x86_64`, sin Electron ni WebView)**.

Cuenta con motor **DSP de 64 bits zero-allocation** + núcleo nativo **C++17 (`libauraconv`)** con **Convolver FIR de 2 etapas (`pffft`)**, **Headphone Morphing (`±12 dB`)**, **Signalsmith Stretch (`±12 st`)**, **Aura Earprint L/R** con monitor orientativo **SPL**, ecualizador **Paramétrico Pro de hasta 32 bandas** con importador **AutoEQ / Squig.link**, catálogo offline de **125+ perfiles Harman**, cascada **USB-C Bit-Perfect de 3 niveles** (`CS43131`, `ES9281`, `CX31993`, `Apple USB-C`), **Súper DJ v2 Armónico (Rueda de Camelot) Ping-Pong de 0 ms**, **Forense FFT 4096 + Duplicados Acústicos 64-bit**, **Asistente LexWave BYO API Key opcional con permisos granulares**, **Radio global FLAC**, módulo aislado de **Podcasts y Audiolibros abiertos (LibriVox + Internet Archive + YouTube Modo Voz)** con AdBlock multicapa, **Android Auto (`MediaLibraryService`)**, **MPRIS2 D-Bus en Linux** y **Widgets AMOLED `4×1` / `4×2`**.

* **Versión estable:** **[`v9.4.13` — Ver en GitHub Releases](https://github.com/AlexisXD87/lexwave/releases/latest)** (`versionCode = 110`)
* **Landing web interactiva:** [`index.html`](./index.html)
* **Changelogs por versión:** **[`releases/changelogs/`](./releases/changelogs/README.md)**
* **Calidad verificada:** **Pruebas unitarias JVM**, base de datos **Room `v13`** (`v1 → v13`) + SQLite parametrizado en escritorio, y **0 anuncios / 0 rastreadores / sin cuenta obligatoria**.

---

## Descargas (`v9.4.13` estable)

| Plataforma / Arquitectura | Dispositivos | Descarga | Tamaño |
| :--- | :--- | :---: | :---: |
| **Android `arm64-v8a`** *(Recomendado)* | Android 64-bit modernos | **[Descargar `v9.4.13` (`arm64-v8a`)](https://github.com/AlexisXD87/lexwave/releases/download/v9.4.13/LexWave-v9.4.13-arm64-v8a.apk)** · [`LexWave.apk`](./LexWave.apk) | `24.34 MB` |
| **Android `armeabi-v7a`** | Android 32-bit / gama de entrada | **[Descargar `v9.4.13` (`armeabi-v7a`)](https://github.com/AlexisXD87/lexwave/releases/download/v9.4.13/LexWave-v9.4.13-armeabi-v7a.apk)** | `22.76 MB` |
| **Arch Linux (`x86_64`)** *(Nativo)* | Arch, CachyOS, Manjaro, EndeavourOS | **[Descargar `.pkg.tar.zst`](https://github.com/AlexisXD87/lexwave/releases/download/v9.4.13/lexwave-9.4.13-1-x86_64.pkg.tar.zst)** | `111.26 MB` |
| **Linux PC portátil (`x64`)** *(Nativo)* | Cualquier distro Linux 64-bit | **[Descargar `.tar.zst`](https://github.com/AlexisXD87/lexwave/releases/download/v9.4.13/LexWave-v9.4.13-linux-x64.tar.zst)** | `116.26 MB` |
| **Windows PC (`x64`)** | Nativo C++17 + Compose Desktop | Próximamente en Releases | — |

---

## Novedades de `v9.4.13`

* **Deduplicación canónica en respaldos y descargas (Android y Linux):** unificación automática por `videoId`, archivo local y título+artista normalizado (respetando variantes reales como `(burnt)`, `(remix)` o `(live)`), eliminando copias repetidas al restaurar `.aurabackup`, escanear carpetas o descargar playlists.
* **Corrección de fugas de batería (Android):** cero despertares CPU en pausa (`MusicService`), liberación inmediata de `WifiLock` en reproducción local (`C.WAKE_MODE_LOCAL`), chequeo de actualizaciones cada `12 h` respetando batería baja y pausa de polling SPL cuando el audio está detenido.
* **Énfasis blanco y neutros en Android:** *Blanco puro*, *Perla*, *Plata neutra* y *Grafito claro* en Apariencia con contraste WCAG automático.
* **Verificador Forense FFT 4096 corregido:** cálculo estéreo **ITU-R BS.1770-4 / EBU R128** y **TT Dynamic Range (DR)** sobre pista completa pre-volumen/pre-DSP, **Pendiente espectral**, huella 64-bit determinista y gráfica sin meseta plana en graves.
* **Paridad Linux Desktop:** traducción instantánea al **Inglés** (`ES/EN`), **DJ Automix / Crossfade / Gapless / Radio Infinita**, **Daily Mixes** en Inicio, **Radio Global 3D con 650+ emisoras**, **portadas HD `1000×1000`** sin pixelación e **ícono vectorial** en barra superior.

> Ver historial completo fragmentado por versión en **[`releases/changelogs/README.md`](./releases/changelogs/README.md)** (`v5.1` → `v9.4.13`).

---

## Aspectos Destacados

1. **Motor de Audio Audiófilo 64-Bit + C++17:** Pipeline en `Double` sin asignaciones en la ruta caliente, Convolver FIR 2 etapas, Headphone Morphing, Signalsmith Stretch, Aura Earprint L/R, EQ Fácil / 10 Bandas / Paramétrico Pro 32 bandas, 125+ perfiles AutoEQ offline, `ISO 226:2023`, Auto-Preamp EBU R128, True-Peak Limiter `-0.50 dBTP`, Compresor Dinámico, Cine 3D y salida **Bit-Perfect** (USB-C en Android / PipeWire-ALSA en Linux).
2. **Súper DJ v2 Armónico Ping-Pong de `0 ms`:** Doble deck simétrico (`deck0 ↔ deck1`) con detector RMS adaptativo al `DR`, compatibilidad armónica Camelot, *Bass-Swap Beatmatch*, *Echo-Out Drop* y *Puente Creativo*, sincronizado con Sleep Timer y Repetir.
3. **Híbrido Real y Local-First:** Unifica archivos locales (`FLAC`, `ALAC`, `MP3`, `WAV`, `Opus`, `.cue`), streaming `Opus 160 kbps`, **Navidrome / OpenSubsonic**, **Internet Archive FLAC**, **Radio Global FLAC** y descargas persistentes.
4. **Podcasts y Audiolibros Aislados:** Pestaña dedicada con capítulos `.m4b`/`.mp3`, transcripciones a `120 Hz`, *Skip Silence* sin clics, *Voice Boost* y **AdBlock multicapa + SponsorBlock**.
5. **Transparencia y Privacidad:** Verificador forense **FFT 4096** (`FLAC • Real`), Duplicados Acústicos 64-bit, Karaoke `120 Hz` con compensación Bluetooth, Wrapped mensual en 6 *Stories* PNG, **0 anuncios, 0 telemetría y sin cuentas**.

---

## Instalación

### Android
1. Abre la sección **[Releases](https://github.com/AlexisXD87/lexwave/releases/latest)** y descarga el APK para tu arquitectura (`arm64-v8a` para la mayoría de teléfonos modernos).
2. Si Android lo solicita, habilita la instalación desde orígenes desconocidos para tu navegador o gestor de archivos.
3. Instala el APK y otorga acceso a tus carpetas locales de música.

### Arch Linux / CachyOS / Manjaro
```bash
sudo pacman -U lexwave-9.4.13-1-x86_64.pkg.tar.zst
```

### Linux PC portátil (cualquier distribución x64)
```bash
tar -xf LexWave-v9.4.13-linux-x64.tar.zst
cd lexwave-9.4.13-linux-x64 && ./install.sh
```
Dependencias del sistema en Linux: `ffmpeg`, `taglib`, `dbus`, `alsa-lib`.

---

## Estructura del Repositorio Público

```text
lexwave/
├── .github/workflows/publish-release.yml  # Publicación automática de GitHub Releases por tag v*
├── releases/
│   ├── README.md                          # Índice público de releases
│   ├── v9.4.13.md                         # Notas y tabla de descarga de v9.4.13 (Android + Linux PC)
│   ├── latest/LexWave-armeabi-v7a.apk     # Split ARMv7 vigente (v9.4.13, 22.76 MB)
│   └── changelogs/                        # Historial público fragmentado por versión
├── LexWave.apk                            # Split arm64-v8a estable vigente (v9.4.13, 24.34 MB)
├── index.html                             # Landing web interactiva (https://lexwave.vercel.app)
├── sitemap.xml                            # Mapa XML del sitio para indexacion SEO
├── robots.txt                             # Directivas de rastreo y referencia a sitemap.xml
├── favicon.png                            # Ícono web
└── README.md                              # Documentación pública principal
```
