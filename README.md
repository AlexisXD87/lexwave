# LexWave — Reproductor Audiófilo Offline-First para Android (`v8.3.2`)

**LexWave** *(anteriormente AuraMusic)* es un reproductor de música, radio FLAC, podcasts y audiolibros de arquitectura **Offline-First** escrito en **Kotlin + Jetpack Compose**, optimizado para Android moderno (`arm64-v8a` y `armeabi-v7a`, `AMOLED 120 Hz`, **Android 15 / SDK 35**, `minSdk 26`).

Cuenta con motor **DSP de 64 bits zero-allocation**, ecualizador **Paramétrico Pro de hasta 32 bandas** con importador **AutoEQ / Squig.link**, catálogo offline de **125+ perfiles Harman**, cascada **USB-C Bit-Perfect de 3 niveles** (`CS43131`, `ES9281`, `CX31993`, `Apple USB-C`), **DJ Automix Ping-Pong de 0 ms**, **Radio global FLAC con Globo 3D**, módulo aislado de **Podcasts y Audiolibros con AdBlock multicapa**, **Android Auto (`MediaLibraryService`)** y **Widgets AMOLED `4×1` / `4×2`**.

* **Versión actual:** **[`v8.3.2` — Ver en GitHub Releases](https://github.com/AlexisXD87/lexwave/releases/latest)** (`versionCode = 85`)
* **Landing web interactiva:** [`index.html`](./index.html)
* **Changelogs por versión:** **[`releases/changelogs/`](./releases/changelogs/README.md)**
* **Calidad verificada:** **78/78 pruebas unitarias JVM**, base de datos **Room `v11`** (`v1 → v11`) y **0 anuncios / 0 rastreadores / sin cuenta obligatoria**.

---

## Descargas (`v8.3.2`)

| Arquitectura | Dispositivos | Descarga | Tamaño |
| :--- | :--- | :---: | :---: |
| **AArch64 (`arm64-v8a`)** *(Recomendado)* | Android 64-bit modernos | **[Descargar en Releases](https://github.com/AlexisXD87/lexwave/releases/download/v8.3.2/LexWave-v8.3.2-arm64-v8a.apk)** · [`LexWave.apk`](./LexWave.apk) | `23.23 MB` |
| **ARMv7 (`armeabi-v7a`)** | Android 32-bit / gama de entrada | **[Descargar en Releases](https://github.com/AlexisXD87/lexwave/releases/download/v8.3.2/LexWave-v8.3.2-armeabi-v7a.apk)** | `21.67 MB` |
| **Experimental `v8.5.0` (`arm64-v8a`)** | Pruebas del nuevo motor nativo C++17 NEON | [`LexWave-v8.5.0-experimental.apk`](./LexWave-v8.5.0-experimental.apk) | `23.47 MB` |

> **Nota sobre la compilación experimental (`v8.5.0`):** [`LexWave-v8.5.0-experimental.apk`](./LexWave-v8.5.0-experimental.apk) se publica aparte como versión **experimental** porque estrena el motor de audio nativo en **C++17 NEON (`libauraconv.so`)** con Convolver FIR de 2 etapas (`pffft`, `.wav`/`.irs` Mono/Estéreo/True-Stereo), síntesis FIR de fase mínima (`4,096` taps) para `GraphicEQ.txt`, **Headphone Morphing** (`±12 dB`) y **Signalsmith Stretch** (Modo Estudio desacoplado de velocidad y tono `±12 st`). Si prefieres la compilación estable vigente sin cambios nativos recientes, descarga `v8.3.2` (`LexWave.apk`).

---

## Novedades de `v8.3.2`

* **Actualizador integrado bajo demanda en Ajustes:** Nueva sección *Actualizaciones de la app* que solo consulta GitHub Releases cuando pulsas el botón (0 tráfico automático y bloqueo estricto en Modo Offline).
* **Detección exacta de arquitectura (`arm64-v8a` / `armeabi-v7a`):** Selecciona automáticamente el paquete APK correspondiente a tu dispositivo, muestra las novedades del lanzamiento y ofrece **Descargar e instalar** directo en la app o **Ir a ver en GitHub**.
* **Descarga verificada con `SHA-256`:** Comprueba cabecera ZIP e integridad criptográfica contra `SHA256SUMS.txt` oficial antes de lanzar el instalador del sistema vía `FileProvider`, con asistente en 1 toque para habilitar orígenes desconocidos si hace falta.
* **Base `v8.3.1`:** Búsqueda v2 estilo YouTube Music (Resultado principal, sugerencias en vivo, scroll infinito `continuation`), descargas persistentes en `Download/LexWave`, DSP 64-bit *zero-barrier* y AdBlock Multicapa para Podcasts.

> Ver historial completo fragmentado por versión en **[`releases/changelogs/README.md`](./releases/changelogs/README.md)** (`v5.1` → `v8.3.2`).

---

## Aspectos Destacados

1. **Motor de Audio Audiófilo 64-Bit:** Pipeline en `Double` sin asignaciones en la ruta caliente, EQ Fácil / 10 Bandas / Paramétrico Pro 32 bandas, 125+ perfiles AutoEQ offline, `ISO 226:2023`, Auto-Preamp EBU R128, True-Peak Limiter `-0.50 dBTP`, Varispeed `0.50×–2.00×`, Compresor Dinámico, Cine 3D y cascada **USB-C Bit-Perfect**.
2. **DJ Automix Ping-Pong de `0 ms`:** Doble deck simétrico (`deck0 ↔ deck1`) con detector RMS adaptativo al `DR`, *Bass-Swap Beatmatch*, *Echo-Out Drop* y *Puente Creativo Súper DJ*, sincronizado con Sleep Timer y Repetir.
3. **Híbrido Real y Local-First:** Unifica archivos locales (`FLAC`, `ALAC`, `MP3`, `WAV`, `Opus`, `.cue`), streaming `Opus 160 kbps`, **Navidrome / OpenSubsonic** (`AES-256-GCM`), **Internet Archive FLAC**, **Radio Global FLAC con Globo 3D** y descargas persistentes en `Download/LexWave`.
4. **Podcasts y Audiolibros Aislados:** Pestaña dedicada con capítulos `.m4b`/`.mp3`, transcripciones a `120 Hz`, *Skip Silence* sin clics, *Voice Boost* y **AdBlock multicapa + SponsorBlock**.
5. **Transparencia y Privacidad:** Verificador forense **FFT 4096** (`FLAC • Real`), Karaoke `120 Hz` con compensación Bluetooth, Wrapped mensual en 6 *Stories* PNG, **0 anuncios, 0 telemetría y sin cuentas**.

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
│   ├── v8.3.2.md                          # Notas y tabla de descarga de v8.3.2
│   ├── latest/LexWave-armeabi-v7a.apk     # Split ARMv7 vigente
│   └── changelogs/                        # Historial público fragmentado por versión
├── LexWave.apk                            # Split arm64-v8a estable vigente (v8.3.2, 23.23 MB)
├── LexWave-v8.5.0-experimental.apk        # Compilación experimental arm64-v8a (motor nativo C++17 NEON, 23.47 MB)
├── index.html                             # Landing web interactiva
├── favicon.png                            # Ícono web
└── README.md                              # Documentación pública principal
```
