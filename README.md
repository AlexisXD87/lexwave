# LexWave — Reproductor Audiófilo Offline-First para Android (`v8.6.0`)

**LexWave** *(anteriormente AuraMusic)* es un reproductor de música, radio FLAC, podcasts y audiolibros de arquitectura **Offline-First** escrito en **Kotlin + Jetpack Compose + C++17 NEON**, optimizado para Android moderno (`arm64-v8a` y `armeabi-v7a`, `AMOLED 120 Hz`, **Android 15 / SDK 35**, `minSdk 26`).

Cuenta con motor **DSP de 64 bits zero-allocation** + núcleo nativo **C++17 NEON (`libauraconv.so`)** con **Convolver FIR de 2 etapas (`pffft`)**, **Headphone Morphing (`±12 dB`)**, **Signalsmith Stretch (`±12 st`)**, **Aura Earprint L/R** con monitor orientativo **SPL**, ecualizador **Paramétrico Pro de hasta 32 bandas** con importador **AutoEQ / Squig.link**, catálogo offline de **125+ perfiles Harman**, cascada **USB-C Bit-Perfect de 3 niveles** (`CS43131`, `ES9281`, `CX31993`, `Apple USB-C`), **Súper DJ v2 Armónico (Rueda de Camelot) Ping-Pong de 0 ms**, **Forense Masivo FFT 4096 + Duplicados Acústicos 64-bit**, **Radio global FLAC con Globo 3D**, módulo aislado de **Podcasts y Audiolibros con AdBlock multicapa**, **Android Auto (`MediaLibraryService`)** y **Widgets AMOLED `4×1` / `4×2`**.

* **Versión actual:** **[`v8.6.0` — Ver en GitHub Releases](https://github.com/AlexisXD87/lexwave/releases/latest)** (`versionCode = 87`)
* **Landing web interactiva:** [`index.html`](./index.html)
* **Changelogs por versión:** **[`releases/changelogs/`](./releases/changelogs/README.md)**
* **Calidad verificada:** **92/92 pruebas unitarias JVM**, base de datos **Room `v12`** (`v1 → v12`) y **0 anuncios / 0 rastreadores / sin cuenta obligatoria**.

---

## Descargas (`v8.6.0`)

| Arquitectura | Dispositivos | Descarga | Tamaño |
| :--- | :--- | :---: | :---: |
| **AArch64 (`arm64-v8a`)** *(Recomendado)* | Android 64-bit modernos | **[Descargar en Releases](https://github.com/AlexisXD87/lexwave/releases/download/v8.6.0/LexWave-v8.6.0-arm64-v8a.apk)** · [`LexWave.apk`](./LexWave.apk) | `23.53 MB` |
| **ARMv7 (`armeabi-v7a`)** | Android 32-bit / gama de entrada | **[Descargar en Releases](https://github.com/AlexisXD87/lexwave/releases/download/v8.6.0/LexWave-v8.6.0-armeabi-v7a.apk)** | `21.95 MB` |

---

## Novedades de `v8.6.0`

* **Motor Nativo C++17 NEON (`libauraconv.so`):** Convolver FIR de 2 etapas (`256 / 4096`, `.wav`/`.irs` Mono/Estéreo/True-Stereo), síntesis FIR de fase mínima (`4,096` taps) para `GraphicEQ.txt`, **Headphone Morphing** en 1 toque (`±12 dB`) y **Signalsmith Stretch** (velocidad y tono `±12 st` desacoplados).
* **Súper DJ v2 Armónico (Camelot `1A–12B` + Foote):** Motor espectral unificado de 1 pasada que detecta tonalidad y estribillo/drop para mezclas armónicas limpias y selección armónica en modo aleatorio.
* **Forense Masivo y Duplicados Acústicos 64-bit:** Auditoría por lotes en *Verificador de Calidad Real* y detección de duplicados por distancia de Hamming para conservar FLAC auténticos sobre copias lossy o Fake Hi-Res.
* **Aura Earprint L/R y Monitor SPL Orientativo (`Room v12`):** Calibración auditiva recreativa independiente izquierda/derecha (`250 Hz–12 kHz`) acoplada al Auto-Preamp y estimador SPL en vivo.
* **Indicador visual en Playlists y Borrado Multi-Ámbito en Reproductor:** Resaltado animado de la canción que suena en playlists/listas y nuevo botón **Eliminar** en el reproductor para elegir exactamente de dónde quitarla (cola, playlists, *Me gusta* o borrado físico del teléfono).

> Ver historial completo fragmentado por versión en **[`releases/changelogs/README.md`](./releases/changelogs/README.md)** (`v5.1` → `v8.6.0`).

---

## Aspectos Destacados

1. **Motor de Audio Audiófilo 64-Bit + C++17 NEON:** Pipeline en `Double` sin asignaciones en la ruta caliente, Convolver FIR 2 etapas, Headphone Morphing, Signalsmith Stretch, Aura Earprint L/R, EQ Fácil / 10 Bandas / Paramétrico Pro 32 bandas, 125+ perfiles AutoEQ offline, `ISO 226:2023`, Auto-Preamp EBU R128, True-Peak Limiter `-0.50 dBTP`, Compresor Dinámico, Cine 3D y cascada **USB-C Bit-Perfect**.
2. **Súper DJ v2 Armónico Ping-Pong de `0 ms`:** Doble deck simétrico (`deck0 ↔ deck1`) con detector RMS adaptativo al `DR`, compatibilidad armónica Camelot, *Bass-Swap Beatmatch*, *Echo-Out Drop* y *Puente Creativo*, sincronizado con Sleep Timer y Repetir.
3. **Híbrido Real y Local-First:** Unifica archivos locales (`FLAC`, `ALAC`, `MP3`, `WAV`, `Opus`, `.cue`), streaming `Opus 160 kbps`, **Navidrome / OpenSubsonic** (`AES-256-GCM`), **Internet Archive FLAC**, **Radio Global FLAC con Globo 3D** y descargas persistentes en `Download/LexWave`.
4. **Podcasts y Audiolibros Aislados:** Pestaña dedicada con capítulos `.m4b`/`.mp3`, transcripciones a `120 Hz`, *Skip Silence* sin clics, *Voice Boost* y **AdBlock multicapa + SponsorBlock**.
5. **Transparencia y Privacidad:** Verificador forense masivo **FFT 4096** (`FLAC • Real`), Duplicados Acústicos 64-bit, Karaoke `120 Hz` con compensación Bluetooth, Wrapped mensual en 6 *Stories* PNG, **0 anuncios, 0 telemetría y sin cuentas**.

---

## Instalación

1. Abre la sección **[Releases](https://github.com/AlexisXD87/lexwave/releases/latest)** y descarga el APK para tu arquitectura (`arm64-v8a` para la mayoría de teléfonos modernos).
2. Si Android lo solicita, habilita la instalación desde orígenes desconocidos para tu navegador o gestor de archivos.
3. Instala el APK y otorga acceso a tus carpetas locales de música.

---

## Estructura del Repositorio Público

```text
lexwave/
├── .github/workflows/publish-release.yml  # Publicación automática de GitHub Releases por tag v*
├── releases/
│   ├── README.md                          # Índice público de releases
│   ├── v8.6.0.md                          # Notas y tabla de descarga de v8.6.0
│   ├── latest/LexWave-armeabi-v7a.apk     # Split ARMv7 vigente (v8.6.0, 21.95 MB)
│   └── changelogs/                        # Historial público fragmentado por versión
├── LexWave.apk                            # Split arm64-v8a estable vigente (v8.6.0, 23.53 MB)
├── index.html                             # Landing web interactiva
├── favicon.png                            # Ícono web
└── README.md                              # Documentación pública principal
```
