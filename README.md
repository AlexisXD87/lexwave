# LexWave — Reproductor Audiófilo Offline-First para Android (v8.3.0)

**LexWave** *(anteriormente AuraMusic)* es un reproductor de música, radio FLAC, podcasts y audiolibros de arquitectura **Offline-First** escrito en **Kotlin + Jetpack Compose**, optimizado para Android moderno (`arm64-v8a` y `armeabi-v7a` en splits separados, `AMOLED 120 Hz`, **Android 15 / SDK 35**, `minSdk 26`).

Cuenta con motor **DSP de 64 bits zero-allocation**, ecualizador **Paramétrico Pro de hasta 32 bandas** con importador **AutoEQ / Squig.link**, catálogo offline de **125+ perfiles Harman**, cascada **USB-C Bit-Perfect de 3 niveles** (`CS43131`, `ES9281`, `CX31993`, `Apple USB-C`), **DJ Automix Ping-Pong de 0 ms**, **Radio global FLAC**, módulo aislado de **Podcasts y Audiolibros con AdBlock multicapa**, **Android Auto (`MediaLibraryService`)** y **Widgets AMOLED `4×1` / `4×2`**.

* **Versión pública actual:** **`v8.3.0`** (`versionCode = 83`, Beta pública)
* **Descarga directa (Android `arm64-v8a`):** **[`LexWave.apk`](./LexWave.apk)** (`23.18 MB`, optimizado con R8)
* **Landing web interactiva:** [`index.html`](./index.html)
* **Calidad verificada:** **65/65 pruebas unitarias JVM**, base de datos **Room `v10`** con migraciones verificadas (`v1 → v10`) y **0 anuncios / 0 rastreadores / sin cuenta obligatoria**.

---

## Historial de Cambios (GitHub & Evolución)

### `v8.3.0` — Rebrand a LexWave, Estabilidad de Audio y Descargas Persistentes *(2026-12-01 – 2026-12-02)*
Cambios publicados en el historial del repositorio (`8939d11`, `64f9bb9`, `41e4671`, `24dff5c`):
* **Descargas persistentes en `Descargas/LexWave` (`24dff5c`):** Las canciones descargadas se almacenan en la carpeta pública **`Download/LexWave`** (vía `PublicDownloadStorage`), manteniéndose accesibles en el dispositivo incluso tras reinstalar, sin duplicarse como archivos externos locales y conservando la semántica de descarga administrada.
* **Corrección en Explorar (`24dff5c`):** Arreglado el clic y navegación en las tarjetas de **Géneros y Estados de ánimo**.
* **Cero frenados ni estancamientos en local y streaming (`41e4671`):** Blindaje completo de `DefaultAudioSink`, pipeline DSP y relevo Ping-Pong (incluyendo manejo seguro de residuos parciales de bytes, flush/seek concurrente y limpieza de avisos falsos de red lenta en reposo o con pantalla apagada).
* **Eliminación de micro-cortes de 200 ms (`64f9bb9`):** Ruta caliente *zero-barrier* con instantáneas por bloque en `TenBandEqualizerProcessor` para procesamiento continuo sin dropouts ni clics entre bloques.
* **Rebrand oficial a LexWave + AdBlock Podcasts + Guardián Offline (`8939d11`):**
  * Identidad unificada **LexWave** en APK (`LexWave.apk`), landing web (`index.html`) y almacenamiento.
  * **Guardián Anti-Fugas Offline (`AuraNetworkGuard`):** Bloquea peticiones HTTP antes de resolver DNS o abrir sockets cuando el Modo Offline está activo.
  * **AdBlock Multicapa para Podcasts y SponsorBlock (`PodcastAdBlocker`):** Limpia redirecciones de rastreo/DAI preservando firmas CDN, detecta capítulos y segmentos patrocinados en notas del episodio, capítulos Podcasting 2.0, transcripciones bilingües y API de SponsorBlock.
  * **Prioridad Local-First (`LocalFirstTrackMatcher`) y Descargas por Lote:** Prioriza automáticamente copias locales de mayor calidad (ej. FLAC) evitando falsos positivos entre versiones (Studio vs. Remix/Acoustic) y serializa colas masivas de descarga sin pérdidas.
  * **Validación:** Suite ampliada a **`65/65` pruebas JVM** (`LexwaveV83FixesTest.kt`).

### `v8.2.0` — Módulo Aislado de Podcasts y Audiolibros + Modo Voz 64-Bit *(2026-11-30 · `c640412`)*
* **Cortafuegos de Dominio Dual (`AudioDomain.SPOKEN`, `Room v10`):** Nueva 4.ª pestaña inferior dedicada (**Podcasts / Hablado**) completamente aislada de la biblioteca musical, Daily Mixes, Ritmos y Wrapped, con doble instantánea de sesión para retomar música o episodios exactamente donde quedaron.
* **Capítulos Nativos `.m4b` / `.mp3` y Podcasting 2.0:** Extractor en Kotlin puro de capítulos QuickTime/Nero MP4 y tramas ID3v2 `CHAP`/`CTOC`, soporte para capítulos JSON y transcripciones sincronizadas a `120 Hz`, buscador iTunes/RSS + importación/exportación OPML 2.0.
* **`VoiceDspStage` 64-Bit:** *Skip Silence* adaptativo con crossfade Hann de `10 ms` (0 clics) + *Voice Boost* (HPF `90 Hz`, presencia vocal, de-esser y compresor) y velocidad hablada `0.5×–3.0×` con saltos `-15 s / +30 s`.
* **Seguridad XML y Red:** Bloqueo estricto contra ataques **XXE** en RSS y protección **SSRF / DNS Rebinding** contra IPs locales/privadas.

### `v8.1.0` — Radio Global FLAC, Cue Sheets, Smart Playlists y Scrobbling
* **Radio en Vivo Lossless en Explorar:** Directorio global (Radio Browser) con filtro destacado **FLAC**, metadatos en vivo (`IcyInfo` / Vorbis / Radio Paradise) y botón para guardar pistas descubiertas (reemplazando Reels).
* **Cue Sheets Nativos (`.cue` y FLAC embebido):** Reproducción gapless pista por pista de álbumes de archivo único con detección automática de codificación (`UTF-8`, `Shift-JIS`, `Windows-1252`).
* **Smart Playlists SQLite (`Room v9`):** Listas dinámicas por reglas seguras con lista blanca de campos (`isVerifiedLossless`, `bpm`, `dynamicRangeDr`, género, formato, etc.) inmunes a inyección SQL.
* **Scrobbling Offline-First:** Cola local sincronizada en lotes hacia **ListenBrainz**, **OpenSubsonic / Navidrome** y **Last.fm** en modo **BYO Key** cifrada en Android Keystore.
* **Backups Programados e Internacionalización:** Respaldo semanal `.aurabackup` vía SAF (listo para Syncthing) o WebDAV con política TLS estricta, más soporte ES / EN.

### `v8.0.0` — DSP Pro, Paramétrico 32 Bandas, Varispeed y Compresor Dinámico
* **Varispeed Audiófilo `0.50×–2.00×` y Presets Creativos:** Remuestreador Catmull-Rom 64-bit con filtro anti-aliasing Butterworth, FDN creativa independiente (*Slowed + Reverb*, *Ultra-Slow*, *Nightcore*) y contador exacto de frames con `0 ms` de deriva en Karaoke `120 Hz`.
* **Editor Paramétrico Pro (hasta 32 bandas) + Importador AutoEQ / Squig.link:** Soporte para `ParametricEQ.txt`, `Filters.txt` (incluyendo canales `L`/`R` independientes) y `GraphicEQ.txt`.
* **Balance L/R Puro, Downmix Mono y Loop A–B con Marcadores (`Room v8`):** Atenuación pura sin clipping, marcadores visuales en la barra de progreso y bucle `A–B` con micro-fade de `15 ms`.
* **Compresor Dinámico 64-Bit:** Perfiles *Coche*, *Gimnasio* y *Noche* con rodilla suave, sidechain HPF `120 Hz` y adaptación al rango dinámico (`DR`), más persistencia en Room de `isVerifiedLossless`.

### `v7.6.0` — Estabilización Crítica, Repetir Real y Cascada USB 3 Niveles
* **Súper DJ RMS Adaptativo a `DR`:** Umbral de fade-out escalado al rango dinámico real (`-4.5 dB` a `-11.5 dB`) con detector de pendiente sostenida (`≥ 2.5 s`) e histéresis de recuperación.
* **Cascada USB-C de 3 Niveles + Escudo de Volumen Hardware:** `BIT_PERFECT_CONFIRMED` (con aviso preventivo de volumen) → `NATIVE_RATE_MIXER` (evita remuestreo a `48 kHz` en Android 14+) → `STANDARD_ANDROID_MIXER`.
* **Botón de Repetir Real (`OFF → ALL → ONE`):** Persistido en DataStore, sincronizado con Android Auto y widgets, inhibiendo automáticamente Súper DJ y Radio Infinita bajo `REPEAT_ONE`.
* **InnerTube 2026 y Multi-Dispositivo:** Prioridad `ANDROID_VR → WEB_SAFARI → VISIONOS → IOS`, interfaz `PoTokenProvider`, detección dinámica `Build.MODEL` y compilación en splits `arm64-v8a` / `armeabi-v7a`.

### Hitos Anteriores (`v5.1` – `v7.5`)
* **`v7.5`:** Modo Súper DJ (`CREATIVE_BRIDGE_MIX` con detector RMS en vivo), sección *Apariencia y colores* con aura dinámica por portada/énfasis, enfriamiento de 12 pistas, Dislike atómico y filtro anti-audios largos (`>12 min`).
* **`v7.4`:** Navbars fijas con auto-scroll al inicio, historial de navegación atrás entre menús, directorio de artistas, colas estrictas en álbumes/comunidad y sincronía Sleep Timer ↔ Automix.
* **`v7.3`:** Motor **DJ Automix Ping-Pong `0 ms`** (`deck0` ↔ `deck1`) con `BASS_SWAP_BEATMATCH`, `ECHO_OUT_DROP` y detección real de cue points.
* **`v7.2`:** Importación universal de playlists (YouTube Music, Spotify, Deezer, Apple Music, `.m3u`/`.pls`/`.csv`), Sleep Timer 64-bit, gestos Drag & Drop / Swipe, Panel de Descargas Activas y escaneo incremental.
* **`v7.1`:** Pestaña unificada *Almacenamiento y archivos locales* (12 secciones, acciones por lote) y borrado físico real compatible con Scoped Storage Android 11–15.
* **`v7.0`:** Rediseño visual completo, Ecualizador en 3 pestañas, Perfil de Artista inmersivo, playlists de comunidad y **Wrapped** mensual en 6 Stories exportables a PNG.
* **`v6.0`:** Modularización UI, perfiles Multi-DAC USB-C, gráfica combinada en vivo, Android Auto (`MediaLibraryService`) y widgets AMOLED `4×1` / `4×2`.
* **`v5.1`:** Auditoría integral de seguridad y audio (`F-01`–`F-16`): Auto-Preamp con descuento EBU R128, `ISO 226:2023`, True-Peak Limiter `O(1)` (`-0.50 dBTP`, `THD+N < 0.15%`), Exciter `2×`, Cine 3D sin *comb filtering* vocal, Karaoke `120 Hz` (SAF `.lrc` / `SYLT` / LRCLIB), Detector Forense FFT `4096` (`FLAC • Real`), cifrado Keystore `AES-256-GCM` y protección anti-*Zip Slip* / *GZIP bomb*.

---

## Aspectos Destacados

1. **Motor de Audio Audiófilo 64-Bit:** Pipeline completo en `Double` sin asignaciones en la ruta caliente, EQ Fácil / 10 Bandas / Paramétrico Pro 32 bandas, 125+ perfiles AutoEQ offline, `ISO 226:2023`, Auto-Preamp EBU R128, True-Peak Limiter `-0.50 dBTP`, Varispeed `0.50×–2.00×`, Compresor Dinámico, Cine 3D y cascada **USB-C Bit-Perfect** visible en **Ruta de Señal**.
2. **DJ Automix Ping-Pong de `0 ms`:** Doble deck simétrico (`deck0` ↔ `deck1`) con detector RMS adaptativo al `DR`, *Bass-Swap Beatmatch*, *Echo-Out Drop* y *Puente Creativo Súper DJ*, sincronizado con Sleep Timer y Repetir.
3. **Híbrido Real y Local-First:** Unifica archivos locales (`FLAC`, `ALAC`, `MP3`, `WAV`, `Opus`, `.cue`), streaming resiliente `Opus 160 kbps`, servidor propio (**Navidrome / OpenSubsonic** con Keystore `AES-256-GCM`), **Internet Archive FLAC**, **Radio Global FLAC** y descargas persistentes en **`Descargas/LexWave`**.
4. **Podcasts y Audiolibros Aislados:** Pestaña dedicada con capítulos `.m4b`/`.mp3`, transcripciones a `120 Hz`, *Skip Silence* sin clics, *Voice Boost* y **AdBlock multicapa + SponsorBlock**.
5. **Transparencia y Privacidad:** Verificador forense **FFT 4096 Blackman-Harris** para detectar FLAC falsos, Karaoke a `120 Hz` con compensación Bluetooth, Wrapped mensual offline en 6 Stories PNG, **0 anuncios, 0 telemetría y sin cuentas**.

---

## Stack Tecnológico

| Componente | Tecnología / Versión | Propósito |
| :--- | :--- | :--- |
| **Lenguaje y UI** | Kotlin `2.0.20` · Jetpack Compose BOM `2024.09.03` · Material 3 | Interfaz reactiva AMOLED `#000000` a `120 Hz` |
| **Build & Compilador** | AGP `8.5.2` · KSP `2.0.20-1.0.25` · Gradle `8.9` · JDK 17 · R8 | ABI Splits `arm64-v8a` / `armeabi-v7a`, `compileSdk/targetSdk = 35`, `minSdk = 26`, `v8.3.0` (`83`) |
| **Motor de Audio** | AndroidX Media3 `1.9.4` · `media3-ffmpeg-decoder:1.9.0+1` | ExoPlayer, HLS/DASH, FLAC/ALAC/Opus/TrueHD/DTS, `MediaLibraryService` (Android Auto) |
| **DSP Audiófilo** | `TenBandEqualizerProcessor` (64-bit `Double`, Zero-Alloc) | PEQ 32 bandas, Auto-Preamp R128, `ISO 226:2023`, Limiter `O(1)`, Varispeed, DRC, Voice DSP, LR4, FDN |
| **Persistencia** | Room `2.6.1` (`version = 10`, `exportSchema = true`) · DataStore `1.1.1` | Catálogo offline, Smart Playlists, Radio, Podcasts/Audiolibros aislados, Auto-EQ, esquemas `1.json`–`10.json` |
| **Metadatos y Descargas** | `io.github.kyant0:taglib:1.0.6` · `youtubedl-android:library:0.18.1` | Edición ID3v2/Vorbis/FLAC/MP4, ReplayGain, `MediaMuxer` nativo y almacenamiento en `Descargas/LexWave` |
| **Red e Imágenes** | OkHttp `4.12.0` · Coil `2.7.0` · Palette `1.0.0` · WorkManager `2.9.1` | InnerTube, Deezer/iTunes, LRCLIB, Radio Browser, OpenSubsonic, `AuraNetworkGuard` offline |
| **Seguridad** | Android Keystore (`AES-256-GCM`) · Anti-XXE / SSRF / Zip Slip | Credenciales cifradas en reposo, TLS estricto fuera de LAN y bloqueo de ataques XML/SSRF |
| **Pruebas Automatizadas** | JUnit `4.13.2` · `room-testing:2.6.1` · `org.json:20240303` | **`65/65` tests JVM** + pruebas instrumentadas de migración Room (`v1 → v10`) |

---

## Instalación (Android `arm64-v8a`)

1. Descarga **[`LexWave.apk`](./LexWave.apk)** (`v8.3.0`, `23.18 MB`) desde este repositorio o desde la landing web ([`index.html`](./index.html)).
2. Si Android lo solicita, habilita la instalación desde orígenes desconocidos para tu navegador o gestor de archivos.
3. Instala el APK y otorga acceso a tus carpetas locales de música.

---

## Contenido de Este Repositorio Público

```text
lexwave/
├── LexWave.apk     # APK release optimizado con R8 (v8.3.0, arm64-v8a, 23.18 MB)
├── index.html      # Sitio web oficial e interactivo de LexWave (changelog, simuladores y descarga)
└── README.md       # Documentación pública y registro de cambios (este archivo)
```
