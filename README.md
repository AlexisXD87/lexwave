# LexWave — Reproductor Audiófilo Offline-First para Android (`v9.4.2`)

**LexWave** *(anteriormente AuraMusic)* es un reproductor de música, radio FLAC, podcasts y audiolibros de arquitectura **Offline-First** escrito en **Kotlin + Jetpack Compose + C++17 NEON**, optimizado para Android moderno (`arm64-v8a` y `armeabi-v7a`, `AMOLED 120 Hz`, **Android 15 / SDK 35**, `minSdk 26`).

Cuenta con motor **DSP de 64 bits zero-allocation** + núcleo nativo **C++17 NEON (`libauraconv.so`)** con **Convolver FIR de 2 etapas (`pffft`)**, **Headphone Morphing (`±12 dB`)**, **Signalsmith Stretch (`±12 st`)**, **Aura Earprint L/R** con monitor orientativo **SPL**, ecualizador **Paramétrico Pro de hasta 32 bandas** con importador **AutoEQ / Squig.link**, catálogo offline de **125+ perfiles Harman**, cascada **USB-C Bit-Perfect de 3 niveles** (`CS43131`, `ES9281`, `CX31993`, `Apple USB-C`), **Súper DJ v2 Armónico (Rueda de Camelot) Ping-Pong de 0 ms**, **Forense Masivo FFT 4096 + Duplicados Acústicos 64-bit**, **Rockola LAN / Party Queue vía QR + `lexwave.local`**, **Asistente LexWave BYO API Key opcional con permisos granulares**, **Radio global FLAC con Globo 3D**, módulo aislado de **Podcasts y Audiolibros abiertos (LibriVox + Internet Archive + YouTube Modo Voz)** con AdBlock multicapa, **Android Auto (`MediaLibraryService`)** y **Widgets AMOLED `4×1` / `4×2`**.

* **Versión estable:** **[`v9.4.2` — Ver en GitHub Releases](https://github.com/AlexisXD87/lexwave/releases/latest)** (`versionCode = 99`)
* **Landing web interactiva:** [`index.html`](./index.html)
* **Changelogs por versión:** **[`releases/changelogs/`](./releases/changelogs/README.md)**
* **Calidad verificada:** **155/155 pruebas unitarias JVM**, base de datos **Room `v13`** (`v1 → v13`) y **0 anuncios / 0 rastreadores / sin cuenta obligatoria**.

---

## Descargas (`v9.4.2` estable)

| Arquitectura | Dispositivos | Descarga | Tamaño |
| :--- | :--- | :---: | :---: |
| **AArch64 (`arm64-v8a`)** *(Recomendado)* | Android 64-bit modernos | **[Descargar `v9.4.2` (`arm64-v8a`)](https://github.com/AlexisXD87/lexwave/releases/download/v9.4.2/LexWave-v9.4.2-arm64-v8a.apk)** · [`LexWave.apk`](./LexWave.apk) | `24.25 MB` |
| **ARMv7 (`armeabi-v7a`)** | Android 32-bit / gama de entrada | **[Descargar `v9.4.2` (`armeabi-v7a`)](https://github.com/AlexisXD87/lexwave/releases/download/v9.4.2/LexWave-v9.4.2-armeabi-v7a.apk)** | `22.67 MB` |

---

## Novedades de `v9.4.2`

* **Algoritmo de Recomendación v2 (post-auditoría) + Room `v13`:** Descomposición `baseAffinity` + enfriamiento temporal exponencial continuo sin acantilado (`lastSkippedAt` + `partialSkipCount`), medición de escucha activa real inmune a pausas/búfer, 4 cubetas anti-monotonía (`demotedBucket` al final + soporte *Cold Start*), PMI bidireccional suavizado Bayesiano (`k = 6`), Lift horario circular empírico (`alpha = 8`) y construcción de cola inteligente fuera del hilo principal (`Dispatchers.Default`).
* **Taxonomía musical ampliada, Súper DJ Armónico unificado y Radio `RDAMVM` paginada:** Separación real de `Metal`, `R&B / Soul`, `Clásica / Soundtrack`, `Afrobeats / Amapiano`, `Reggae / Ska` y `Country / Folk`; reglas léxicas seguras contra falsos positivos en títulos; colaboraciones multi-artista sin contaminación `Otros`; deduplicación canónica (`ISRC` + huella 64-bit Hamming `<= 10`); Súper DJ conectado a `skipNext()` con pesos adaptativos por género; y paginación real `continuation` + prior efímero en memoria para `RDAMVM`.
* **Notificaciones activas en segundo plano:** Aviso inmediato (`FOREGROUND_SERVICE_IMMEDIATE`) con barra de progreso real para descargas de música, análisis/importación de playlists (en vivo y por lotes) y análisis acústico local (`BPM`, `LUFS`, `Camelot`), más confirmación al completar.
* **Fluidez, carpetas unificadas y portadas:** Botón *Fluir cola* en segundo plano sin bloqueos, análisis acústico local sin bucles repetitivos, jerarquía unificada en `Download/LexWave/` (`Portadas/`, `Carpetas/`, `Backups/` a nombre de LexWave) y recuperación de portadas con respaldo en cascada + decodificador embebido.

> Ver historial completo fragmentado por versión en **[`releases/changelogs/README.md`](./releases/changelogs/README.md)** (`v5.1` → `v9.4.2`).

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
│   ├── v9.4.2.md                          # Notas y tabla de descarga de v9.4.2
│   ├── latest/LexWave-armeabi-v7a.apk     # Split ARMv7 vigente (v9.4.2, 22.67 MB)
│   └── changelogs/                        # Historial público fragmentado por versión
├── LexWave.apk                            # Split arm64-v8a estable vigente (v9.4.2, 24.25 MB)
├── index.html                             # Landing web interactiva
├── favicon.png                            # Ícono web
└── README.md                              # Documentación pública principal
```
