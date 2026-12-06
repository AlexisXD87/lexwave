# LexWave — Reproductor Audiófilo Offline-First para Android (`v8.3.0`)

**LexWave** *(anteriormente AuraMusic)* es un reproductor de música, radio FLAC, podcasts y audiolibros de arquitectura **Offline-First** escrito en **Kotlin + Jetpack Compose**, optimizado para Android moderno (`arm64-v8a` y `armeabi-v7a`, `AMOLED 120 Hz`, **Android 15 / SDK 35**, `minSdk 26`).

Cuenta con motor **DSP de 64 bits zero-allocation**, ecualizador **Paramétrico Pro de hasta 32 bandas** con importador **AutoEQ / Squig.link**, catálogo offline de **125+ perfiles Harman**, cascada **USB-C Bit-Perfect de 3 niveles** (`CS43131`, `ES9281`, `CX31993`, `Apple USB-C`), **DJ Automix Ping-Pong de 0 ms**, **Radio global FLAC con Globo 3D**, módulo aislado de **Podcasts y Audiolibros con AdBlock multicapa**, **Android Auto (`MediaLibraryService`)** y **Widgets AMOLED `4×1` / `4×2`**.

* **Versión actual:** **[`v8.3.0` — Ver en GitHub Releases](https://github.com/AlexisXD87/lexwave/releases/latest)** (`versionCode = 83`)
* **Landing web interactiva:** [`index.html`](./index.html)
* **Changelogs por versión:** **[`releases/changelogs/`](./releases/changelogs/README.md)**
* **Calidad verificada:** **65/65 pruebas unitarias JVM**, base de datos **Room `v11`** (`v1 → v11`) y **0 anuncios / 0 rastreadores / sin cuenta obligatoria**.

---

## Descargas (`v8.3.0`)

| Arquitectura | Dispositivos | Descarga | Tamaño |
| :--- | :--- | :---: | :---: |
| **AArch64 (`arm64-v8a`)** *(Recomendado)* | Android 64-bit modernos | **[Descargar en Releases](https://github.com/AlexisXD87/lexwave/releases/download/v8.3.0/LexWave-v8.3.0-arm64-v8a.apk)** · [`LexWave.apk`](./LexWave.apk) | `23.18 MB` |
| **ARMv7 (`armeabi-v7a`)** | Android 32-bit / gama de entrada | **[Descargar en Releases](https://github.com/AlexisXD87/lexwave/releases/download/v8.3.0/LexWave-v8.3.0-armeabi-v7a.apk)** | `21.62 MB` |

---

## Novedades de `v8.3.0`

* **Descargas persistentes en `Descargas/LexWave`:** Almacenamiento público vía `MediaStore.Downloads` que sobrevive reinstalaciones sin duplicarse como archivos externos.
* **Cero frenados y cero micro-cortes de 200 ms:** Ruta caliente *zero-barrier* con instantáneas por bloque en el DSP 64-bit y blindaje de `AudioSink` / relevo Ping-Pong.
* **Guardián Anti-Fugas Offline:** Bloqueo inmediato de tráfico HTTP antes de DNS/sockets en Modo Offline y eliminación de alertas falsas de red lenta en reposo.
* **AdBlock Multicapa para Podcasts + SponsorBlock:** Limpieza de redirecciones DAI/tracking, detección en capítulos/notas/transcripciones bilingües y soporte SponsorBlock.
* **Historial Universal de Podcasts (`Room v11`):** Seguimiento de temporadas, episodios y reanudación en shows suscritos y descubiertos.
* **Prioridad Local-First y Explorar:** Priorización inteligente de copias FLAC locales sin falsos positivos entre versiones y corrección en tarjetas de *Géneros y Estados de ánimo*.

> Ver historial completo fragmentado por versión en **[`releases/changelogs/README.md`](./releases/changelogs/README.md)** (`v5.1` → `v8.3`).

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
│   ├── v8.3.0.md                          # Notas y tabla de descarga de v8.3.0
│   ├── latest/LexWave-armeabi-v7a.apk     # Split ARMv7 vigente
│   └── changelogs/                        # Historial público fragmentado por versión
├── LexWave.apk                            # Split arm64-v8a vigente (23.18 MB)
├── index.html                             # Landing web interactiva
├── favicon.png                            # Ícono web
└── README.md                              # Documentación pública principal
```
