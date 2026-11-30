[README.md](https://github.com/user-attachments/files/35598594/README.md)
# AuraMusic — Reproductor Audiófilo Offline-First para Android (v7.6)

**AuraMusic** es un reproductor de música de arquitectura **Offline-First** escrito en **Kotlin + Jetpack Compose**, optimizado para dispositivos Android modernos (`arm64-v8a` y `armeabi-v7a` en splits separados, `AMOLED 120 Hz`, **Android 15 / SDK 35**), con soporte para perfiles Auto-EQ Harman (incluyendo **Haylou S40** dual **Con ANC / Sin ANC**), perfiles Multi-DAC USB-C (`CS43131`, `ES9281`, `CX31993`, `Apple USB-C`), **Android Auto (`MediaLibraryService`)** y **Widgets AMOLED `4×1` / `4×2`**.

Tras completar las Fases 1–7, `v7.1`–`v7.5` y la **Fase 0 (`v7.6` — Estabilización Crítica, Repetir Real, Cascada USB 3 Niveles, InnerTube 2026 y ABI Splits Multi-Dispositivo)**, AuraMusic cuenta con **30/30 pruebas unitarias JVM**, pruebas instrumentadas de migración Room (`v1 → v7`) y APKs **Lean** optimizados con R8 de **`22.81 MB`** (`arm64-v8a`) y **`21.25 MB`** (`armeabi-v7a`).

---

## Aspectos Destacados (v7.5)

### 1. Motor de Audio Audiófilo 64-Bit (`TenBandEqualizerProcessor.kt`)
* **Procesamiento 64-Bit Zero-Allocation (`0` asignaciones en `queueInput`):** Pipeline completo en `Double` sobre PCM Float de 32 bits (`enableFloatOutput = true`, desactivado automáticamente para preservar enteros puros en modo USB-C Bit-Perfect).
* **Auto-Preamp Inteligente con Descuento de Headroom EBU R128 (`F-01`):** Evalúa en 128 frecuencias logarítmicas el EQ de 10 bandas + curva dinámica `ISO 226:2023`, descontando el headroom digital ya liberado por ReplayGain / EBU R128 (`Headroom_disp = -20 * log10(peak * G_norm) - 0.5 dB`) para evitar atenuación redundante y preservar toda la ganancia útil.
* **Compensación Dinámica de Volumen `ISO 226:2023` (`F-01`):** Acoplada al volumen físico del sistema con validación defensiva de `AudioManager.getStreamVolumeDb()` (fallback logarítmico calibrado `-45..0 dB` en ROMs con curvas OEM planas).
* **True-Peak Limiter de 3 Etapas `O(1)` (`F-03`):** Tope exacto `-0.50 dBTP` mediante detección de envolvente por *deque* monótono + *release* exponencial de `200 ms` + suavizado de ataque FIR boxcar de `5 ms` (sin modulación de ganancia en subgraves: `THD+N < 0.15%` en senos de `40/60 Hz` a `+2 dBFS`).
* **Sin Filtro Redundante 1× (`F-02`):** El filtro polifásico Kaiser-Sinc `64-tap` queda estrictamente en bypass cuando la relación de muestreo es `1×` (evitando latencia extra y *pre-ringing* innecesario).
* **Restaurador Armónico de Brillo `2×` Real (`F-08`):** Sobremuestreo real `2×` con filtros polifásicos **Half-Band FIR Blackman-Harris de 23 taps** (upsampler + decimator) y alineación de retardo de señal seca, normalización RMS en *sidechain* (`u / (rms + 0.01)`) y **auto-desactivación** en archivos Lossless (`FLAC/WAV/ALAC/PCM`) y **Opus Fullband (`itag 251`)**.
* **Audio Espacial `Cine 3D` Sin *Comb Filtering* Vocal (`F-09`):** Reflexiones tempranas alimentadas exclusivamente por el canal Lateral `S = (L - R) / 2` con difusor *all-pass* Schroeder (`<= -18 dB`, `0.000 dB` de alteración en voz central mono), ITD de `270 µs` escalado dinámicamente al `sampleRate` activo y aviso claro de requisito **LDAC** al activarlo.
* **USB-C Bit-Perfect Real y Confirmado en Vivo (`F-07`):** Empareja `sampleRateHz` y `bitDepth` exactos para `AudioMixerAttributes.MIXER_BEHAVIOR_BIT_PERFECT` en Android 14+, fuerza salida entera (`enableFloatOutput = false`) con copia byte-a-byte exacta en el DSP, verifica la confirmación real vía `OnPreferredMixerAttributesChangedListener` (visible en **Ruta de Señal**) y libera atributos limpiamente al pausar o detener.
* **Doble Perfil Calibrado `Haylou S40` (`Con ANC` / `Sin ANC`) + Asistente A/B "Ajustar a mi oído":** Catálogo offline de 125 perfiles paramétricos (`assets/autoeq_peq.json.gz`, decodificado con `org.json` a prueba de minificación R8), cambio en 1 toque y clave primaria compuesta por dispositivo en Room (`BT:<mac>` o `DEV:<tipo>:<nombre>`).

### 2. Karaoke Sincronizado a `120 Hz`, SAF y Parser `SYLT` Endurecido (`LrcLibClient.kt`, `Phase5Screens.kt`)
* **Capa 0 Local con Scoped Storage SAF (`F-10`):** Permite vincular una carpeta de música con `ACTION_OPEN_DOCUMENT_TREE` (*Ajustes → Almacenamiento y archivos locales*) para leer archivos `.lrc` externos en Android 14/15, además de tags `LYRICS` vía TagLib JNI y tramas binarias ID3v2 **`SYLT`** (soporte v2.3 big-endian / v2.4 syncsafe, *extended header*, *unsynchronization* global y por trama, UTF-16 con doble nulo y límite de seguridad de `512 KB`).
* **Motor Multicriterio `LRCLIB` Calibrado (`F-11`):** Puntuación con tolerancia gaussiana ajustada a $\sigma = 6.0\text{ s}$ ($\exp(-\Delta d^2 / 72)$), limpieza de sufijos *remaster/deluxe*, transliteración ICU (`Any-Latin; Latin-ASCII`) para títulos no latinos y 5 *Hard Gates* ($\ge 78.0\text{ pts}$).
* **Compensación de Latencia Bluetooth Exacta (`F-05`):** Retraso acústico estrictamente positivo (`0..600 ms`) restado a la posición del reloj (`t_letra = t_audio - delayBT + offsetPista`), con chips rápidos **Juego (`80 ms`)**, **LDAC (`180 ms`)** y **SBC (`220 ms`)** más ajuste fino `⏱ -0.1s | +0.1s` por canción.
* **Renderizado a `120 FPS` Sin Recomposición Excesiva (`F-15`):** `Phase5KaraokeLyricsModalSheet` aísla el índice de línea activa con `derivedStateOf`, dibuja el progreso en fase de *draw* (`drawWithContent`) y encapsula el resaltado palabra-por-palabra Enhanced LRC (`<mm:ss.xx>`) en un sub-composable dedicado.

### 3. Motor "DJ Automix" Ping-Pong 0 ms, Streaming Resiliente y 4 Capas Lossless
* **DJ Automix Ping-Pong Dual Deck de `0.0 ms` (`F-06` + `v7.3`):** Dos decks simétricos (`deck0` ↔ `deck1`) con `AudioFocusRequest` centralizado, `SwitchableAuraForwardingPlayer` (`ForwardingSimpleBasePlayer.setPlayer`) y espejo automático de ajustes DSP globales (`mirrorSettingsPeer`), eliminando por completo la micro-pausa de relevo porque el deck entrante nunca se detiene ni vuelve a abrir el archivo.
  * **Pre-carga anticipada (~18 s antes del final):** Resuelve tanto archivos locales como streams online y deja el deck en espera en `STATE_READY` posicionado en su `startCueInMs` con `LoadControl` rápido (`bufferForPlaybackMs = 500 ms`).
  * **Transición adaptativa (`decideDjTransitionPlan`):**
    * **`BASS_SWAP_BEATMATCH` (canciones compatibles, $|\Delta\text{BPM}| \le 6.5\%$):** Cruce de 3 fases con *crossover* `LR4 220 Hz`, *varispeed* Catmull-Rom 64-bit acotado a `±4.5%` (sin desafinación vocal) y retorno completo a `1.0x` antes del relevo.
    * **`ECHO_OUT_DROP` (2 canciones muy distintas en ritmo, género o energía):** Cruce corto de ~3 s donde la canción saliente retira graves y florece en la Reverb FDN Householder de 8 canales mientras la entrante dispara íntegra y limpia en el *drop* (`u = 0.32`), sin choque de ritmos ni pérdida de la intro.
  * **Suavizado DSP sin clics + Cue Points reales (`0:00` y outro real):** Interpolación exponencial por muestra en `automixProgressU`, `trim` sinusoidal continuo (`1.0 → 0.891 → 1.0`) y desenganche suave (`automixEngageBlend` ~25 ms) al soltar el `LR4`. `AudioFeatureExtractor` analiza la intro real desde `0:00` (`cueInMs`/`firstBeatMs`) y el outro real (`cueOutMs` saltando silencios finales y detectando *fade-outs*), con verificación perezosa automática en Room (`updateTrackDjCuePoints`).
* **Streaming InnerTube Resiliente y Prioridad `Opus 160 kbps` (`F-12`):** Prioriza `Opus 160 kbps (itag 251)` por bloques de `512 KB` en Wi-Fi (con fallback HLS `GROUP-ID="234"`), clientes actualizados (`VISIONOS 0.1` → `ANDROID_VR 1.65.10` → `IOS 20.10.4`), auto-renovación transparente ante URLs expiradas (`HTTP 403/410` o `> 5.5 h`) conservando `seekTo(lastPos)` y detección de cambios de interfaz de red.
* **Artistas Online y 4 Capas Lossless (`F-13`):** Discografía oficial por Deezer Public API + fallback iTunes con **caché persistente en disco de 7 días**, limitadores de tasa de ventana deslizante (*Deezer 40/5 s*, *iTunes 18/60 s*) y reintento `HTTP 429`; **OpenSubsonic / Navidrome** (`format=raw`) con contraseña cifrada en reposo mediante **Android Keystore `AES-256-GCM`** y política HTTPS estricta (HTTP permitido solo en LAN/VPN privada); buscador **Conciertos en Vivo y Archivo Público FLAC (Internet Archive)**; y certificación espectral FFT Blackman-Harris (`FLAC • Real`).

### 4. Cumplimiento Android 15, Base de Datos Room v7, Seguridad y APK Lean
* **Android 15 FGS & Media3 Moderno (`F-14`):** `MusicService` migrado a `ForwardingSimpleBasePlayer` con manejo explícito de `onTimeout(startId, fgsType)`. `AudioFeatureExtractorWorker` corre como WorkManager estándar en lotes de 40 pistas con `requiresBatteryNotLow = true` (sin abusar de `ForegroundService`).
* **Base de Datos Room `version = 7` + Esquema Exportado (`F-16`, `v7.2`):** Cadena completa de migraciones `MIGRATION_1_2` → `MIGRATION_6_7` (`firstBeatMs` en `v6`, `sourcePlaylistUrl` en `v7`), `exportSchema = true` con `app/schemas/.../1.json`–`7.json`, lectura nativa de etiquetas `REPLAYGAIN_*` en el escáner, escaneo incremental (`DATE_MODIFIED` + `SIZE`) y notificación `MediaScannerConnection.scanFile()` tras editar metadatos con TagLib JNI.
* **Respaldo `.aurabackup` Seguro (`F-13`):** Protección anti-*Zip Slip* (`resolveSafeZipEntryFile`) y tope anti-*GZIP bomb* de `32 MB` al restaurar copias de seguridad (preservando también `sourcePlaylistUrl`).
* **APK Lean Split (`22.81 MB` `arm64-v8a` / `21.25 MB` `armeabi-v7a`, `F-04` + `v7.6`):** Eliminación del paquete defectuoso `youtubedl-android:ffmpeg:0.18.1`; las descargas y muxing usan `youtubedl-android:library:0.18.1` junto a **`MediaMuxer` nativo de Android + `TagLib JNI`**, compilando splits limpios por ABI (`arm64-v8a` y `armeabi-v7a`) con R8.

### 5. Evolución Fase 6 (v6.0): Mantenimiento, Modularidad y Ecosistema
* **Interfaz Modularizada y `0` Avisos de Compilación:** `AuraMusicScreens.kt` (`224 KB`) se dividió en 7 pantallas dedicadas (`HomeScreen`, `ExploreReelsScreen`, `LibraryScreen`, `PlayerSheet`, `SettingsScreen`, `CommonUiComponents`, `AuraMusicScreens`), eliminando código muerto, corrigiendo el bug incremental de Kotlin 2.0 (`groupingBy`) y resolviendo todas las deprecaciones de Android 15 / Media3 1.9.4.
* **Multi-DAC USB-C y Curva Combinada en Vivo:** Autodetección de DACs portátiles (`CS43131`, `ES9281`, `CX31993`, `Apple USB-C`) y gráfica analítica combinada (`Auto-EQ + ISO 226:2023 + Preamp + Limitador True-Peak`).
* **Android Auto y Widgets AMOLED:** `MusicService` promovido a `MediaLibraryService` con árbol offline-first (`AuraMediaLibraryTree`) y widgets nativos AMOLED `#000000` de `4×1` y `4×2`.
* **Pruebas de Migración Room `v1 → v6`:** Esquemas exportados `1.json`–`6.json`, suite instrumentada `AppDatabaseMigrationTest` (`MigrationTestHelper`) y `Phase6MaintenanceTest` (`15/15` pruebas JVM en CI).

### 6. Evolución Fase 7 (v7.0): Rediseño Visual, UX, Identidad y Descubrimiento
* **Identidad Visual y Logo Neón:** Nuevo ícono de aplicación adaptativo y heredado (`mipmap-anydpi-v26` + densidades `mdpi`–`xxxhdpi` sobre fondo `#000000`) y marca isotipo neón (`ic_aura_logo_mark.png`) integrada en la barra superior de navegación y *Explorar*.
* **Ecualizador en 3 Pestañas + AutoEQ R8-Safe + Sincronía de Perfiles de Sonido:**
  * Dividido en **General**, **Equipos** (con dispositivo activo en *marquee*, buscador real en `ModalBottomSheet` sobre los 125+ perfiles AutoEQ decodificados con `org.json`, perfiles guardados y etiqueta limpia `Perfil Haylou S40`) y **Canciones** (`Esta canción` + catálogo descargado/local con buscador e insignias `EQ`, accesible directo desde el Reproductor).
  * Eliminados botones/ruido redundantes (`LDAC / BT`, `"Toca el número = 0"`, drivers en título); rango de frecuencia separado en su propia línea en *Modo Fácil*; diálogo informativo de **LDAC** al pulsar **Cine 3D**; banner interactivo `"Activar EQ"` cuando `Sonido Original Puro` pausa el EQ, y sincronía bidireccional entre perfiles de sonido y el espacializador.
* **Ajustes Reorganizados, Pre-escucha FLAC y Verificador Ágil:**
  * Se retiró la tarjeta duplicada de perfiles de sonido del Verificador (exclusiva de *Reproducción y audio*).
  * Tres secciones independientes en Ajustes: **Verificador de calidad** (buscador instantáneo sobre toda la biblioteca sin límite de 25 pistas, con *marquee* automático y arrastre horizontal con el dedo), **Fuentes FLAC y mi servidor** (duplicada también en *Descargas*, con botón `Play/Pause` de **pre-escucha en streaming** antes de descargar y texto limpio `+ Conectar mi servidor`), y **Copia de seguridad**.
* **Reproductor, Letras y Archivos Locales Pulidos:** Margen seguro con `statusBarsPadding()` y `navigationBarsPadding()` (sin cortes en la parte superior ni en `"Mix de ..."`), carátula responsiva, botones de acción uniformes de `38 dp` (botón *Like* de ancho fijo sin ensancharse), títulos largos con `basicMarquee()`, opciones de letra (`¿Otra letra?`, sincronía `-0.1s/+0.1s` y latencia BT) agrupadas en menú de **3 puntos**, y botones sin texto recortado (`heightIn(min = 52.dp)`) en *Archivos locales*.
* **Buscador Enriquecido, Ritmos Mejorados y Daily Mixes Más Aleatorios:**
  * Estado vacío del buscador con **"Búsquedas recientes"** persistentes (carrusel de portadas + historial con íconos de reloj y `↖`); al buscar, **filtros rápidos** (`Todo`, `Canciones`, `Artistas`, `Álbumes`, `Alta Calidad`, `Mixes`, `Reverb / Slowed`, `Acústico / Vivo`), **tarjeta oficial de Artista** y **carrusel de Álbumes** listos para reproducir.
  * Separación estricta de energía/vibra en los **Ritmos** (*Energía* prioriza phonk/gym/high-BPM, *Noche* prioriza chill/indie/nocturno) y selección aleatoria ponderada Top-K + memoria de semilla en *Ritmos* y *Daily Mixes*.
* **Rediseños Visuales de Alto Impacto (`Phase7DesignComponents.kt`):**
  * **Perfil de Artista Inmersivo:** Pantalla completa con foto *Hero* desvanecida a negro, seguidores, píldora de biblioteca, Radio, botón Play grande y `"Canciones más populares"` + discografía.
  * **Playlists con Collage `2×2` y "Música que te gustó":** Encabezado centrado con collage automático `2×2` y lápiz flotante, botones circulares de acción, `"+ Agregar una canción"`, y vista dedicada para *Me gusta* con degradado rosa-morado y chips de vibra (`Todo`, `Fiesta`, `Romance`, `Energizante`, `Chill`, `Rock`, `Phonk`, `Indie`).
  * **Explorar Dinámico, Playlists de Comunidad y Biblioteca "Por vibras":** 3 modos en Explorar (**Descubrir** | **Buscar** | **Reels**), cuadrícula de 2 columnas con franja de color para **"Estados de ánimo y géneros"** (`Ver todos` y acceso `Por vibras → Ver más` en Biblioteca), y carrusel **"De la comunidad"** con playlists reales de YouTube Music (vía InnerTube `WEB_REMIX`) listas para reproducir o descargar.
  * **Aura Wrapped en Formato *Stories*:** Visor a pantalla completa estilo Instagram Stories / Spotify Wrapped con 6 historias animadas, barras de progreso superiores, avance automático (`6.5 s`), pausa al mantener pulsado, navegación táctil izquierda/derecha, selector de mes y exportación PNG.

### 7. Centro Unificado de Almacenamiento, Archivos Locales y Borrado Real (v7.1)
* **Borrado Físico Real Compatible con Android 11–15 Scoped Storage (`MusicRepository.kt`, `AuraMusicScreens.kt`):** Eliminación definitiva de canciones sin que reaparezcan al reabrir la app:
  * Usa **`MediaStore.createDeleteRequest()`** (con `StartIntentSenderForResult`) para archivos locales `content://` del dispositivo (y fallback `RecoverableSecurityException` en Android 10), verificando en MediaStore que el archivo haya desaparecido antes de limpiar Room y las playlists.
  * Para descargas propias de la app, cancela trabajos activos de WorkManager (`track_download_<id>`), elimina el archivo físico (`File.delete()`) y la carátula WebP cacheada, y retira automáticamente la pista de la cola/reproducción activa (`AudioPlayerController.removeTracksFromQueue`).
  * `LocalMediaScanner` reconcilia de forma segura (solo con permiso concedido) entradas `local_*` o descargas borradas externamente.
* **Pestaña Unificada "Almacenamiento y archivos locales" (`StorageAndLocalFilesScreen.kt`):** Fusiona las antiguas vistas separadas de *Almacenamiento* y *Archivos locales* en un solo centro de control (accesible desde **Ajustes** y desde **Biblioteca → En este dispositivo**):
  * **Panel unificado:** Espacio total usado, desglose por formato (`FLAC`, `MP3`, `AAC`, `OPUS`), conteo de dispositivo/descargas/omitidos y herramientas directas (**Escanear teléfono**, **Carpeta `.lrc` SAF**, **Motor de descargas**, **Abrir en Biblioteca**).
  * **12 secciones navegables:** `Todo`, `Dispositivo`, `Descargas`, `Playlists`, `Carpetas`, `Más pesadas`, `Menos escuchadas`, `Me gusta`, `No me gusta`, `Omitidos`, `Géneros` y `Meses`.
  * **Control total por lote:** Buscador interno, 5 modos de ordenamiento, selección múltiple con barra flotante (**Eliminar del dispositivo**, **Quitar de playlist**, **Liberar descarga**, **Comprimir**, **Incluir / Omitir**).
* **Gestión Completa de Playlists y Borrado Directo en Toda la App (`LibraryScreen.kt`, `CommonUiComponents.kt`, `HomeScreen.kt`):** Quitar canciones individuales o en lote de cualquier playlist, **Vaciar playlist**, **Liberar descargas de una playlist**, **Eliminar playlist** (eligiendo conservar los archivos o borrar también sus archivos físicos del dispositivo) y acción **Eliminar del dispositivo** en menús de canciones con diálogo de confirmación.

### 8. Pulido UX, Importación Universal de Playlists, Sleep Timer y Resiliencia (v7.2)
* **Búsqueda Persistente y Perfil de Artista Integrado en el `Scaffold` (`AuraMusicScreens.kt`, `Phase5Screens.kt`, `Phase7DesignComponents.kt`):**
  * Tocar una canción, artista o álbum desde el buscador mantiene abierta la consulta actual con el mini-reproductor visible abajo; al pulsar `←` desde el Perfil de Artista o un Álbum se regresa intacto a los resultados de búsqueda.
  * `Phase5OfficialArtistProfileModalSheet` y `CommunityPlaylistDetailDialog` se renderizan dentro del `Scaffold` principal (sin tapar el mini-reproductor ni solaparse con la barra de navegación Android), con único botón `←`, menú `⋮` completo en cada pista oficial (*Guardar en playlist*, *Descargar Alta/Baja*) e indicador visual de pista activa.
* **Nuevo Orden en Principal y Acceso Rápido al Verificador (`HomeScreen.kt`, `Sprint4IntelligenceScreens.kt`, `Sprint3AudioScreens.kt`):**
  * Principal reorganizado en: **1) Elige el ambiente** (`MoodFlowSection`) → **2) Selección rápida** → **3) De la comunidad** (oculto sin hueco en offline) → **4) Tus Daily Mixes** (`DailyMixesCarouselSection`) → resto de secciones.
  * Modal **Estado del sonido en vivo (Ruta de Señal)** incluye botón responsivo **Verificar calidad** junto a **Ecualizador**.
* **Importación, Exportación y Sincronización de Playlists (`PlaylistImportExportManager.kt`, `PolishV72Screens.kt`, Room `v7`):**
  * Importación sin suscripciones ni API keys desde enlaces públicos (**YouTube Music, Spotify, Deezer, Apple Music**) y archivos estándar (`.m3u`, `.m3u8`, `.pls`, `.csv` vía SAF) con vista previa de coincidencias (*En teléfono / Online / Sin hallar*), descarga opcional y exportación a `.m3u8`.
  * Migración **`MIGRATION_6_7`** (`sourcePlaylistUrl` en `playlists`) que habilita **Sincronizar cambios desde enlace** añadiendo solo canciones nuevas sin duplicados.
* **Gestos Táctiles, Sleep Timer, Panel de Descargas y Biblioteca Completa (`PlayerSheet.kt`, `LibraryScreen.kt`, `PolishV72Screens.kt`, `DownloadWorker.kt`):**
  * Swipe horizontal izquierda/derecha en el Mini-Reproductor (siguiente/anterior), **Swipe-to-remove** y **Drag & Drop** en la Cola activa, y modo **Ordenar** con Drag & Drop persistente dentro de Playlists.
  * **Temporizador de apagado (Sleep Timer)** (`15/30/45/60 min`, `Al terminar esta canción` o personalizado) con fade-out cuadrático de 10 s sobre `masterVolumeLinear` del DSP 64-bit.
  * **Panel de Descargas Activas** en vivo (`WorkManager.getWorkInfosByTagFlow`) con indicador en `TopAppNavbar`, barra de progreso por pista, **Cancelar** y **Reintentar**.
  * **Biblioteca mejorada:** renombrar playlist y editar descripción (`EditPlaylistDetailsDialog`), conmutador funcional **Lista / Cuadrícula de 2 columnas**, secciones dedicadas **Álbumes** y **Artistas** locales con vista detalle, y Snackbars con acción **Deshacer** (*Undo*) al quitar de playlist, marcar *No me gusta* u *Omitir del escaneador*.
* **Rendimiento, Carátulas Físicas y Resiliencia InnerTube (`LocalMediaScanner.kt`, `MusicRepository.kt`, `InnerTubeClient.kt`):**
  * Escaneo incremental por `DATE_MODIFIED` + `SIZE` + `DURATION`, incrustación física de carátula JPEG personalizada en archivos editables con `TagLib.savePictures(...)`, y registro centralizado de clientes InnerTube (`CLIENT_VISIONOS`, `CLIENT_ANDROID_VR`, `CLIENT_IOS`, `CLIENT_WEB_REMIX`) con telemetría de salud/fallback.

### 9. Pulido de Navegación, Colas Estrictas y Sincronía Sleep Timer ↔ Automix (v7.4)
* **Navbars Fijas al Scrollear + Auto-Scroll Arriba al Pulsarlas (`HomeScreen.kt`, `LibraryScreen.kt`, `ExploreReelsScreen.kt`, `Phase5Screens.kt`, `Phase7DesignComponents.kt`, `AuraMusicScreens.kt`):** Barra superior siempre fija y con transición oscura al desplazarse en Principal, Biblioteca, Explorar, Perfil de Artista, Detalle de Álbum, Playlist de la Comunidad y Estados de ánimo y géneros (respetando `statusBarsPadding()` sin solapamientos con la barra de estado); al pulsar cualquier navbar la lista vuelve suavemente al inicio (`animateScrollToItem(0)`).
* **Navegación Atrás con Historial entre Menús (`AuraMusicScreens.kt`, `LibraryScreen.kt`):** Historial de pestañas (`tabBackStack`) y `BackHandler` completo en Biblioteca para retroceder por subfiltros, carpetas, playlists y pestañas visitadas previamente antes de salir desde la raíz de Principal.
* **Directorio Dedicado de Artistas (`ArtistsDirectoryOverlayScreen`) y *"Selección rápida"* Fija por Sesión:** La flecha `>` de *Artistas recomendados* / *Tus artistas* abre un menú en cuadrícula de 3 columnas con puros artistas y filtro rápido; *Selección rápida* usa un snapshot congelado por sesión (`quickPicksTracks`) que no se altera ni desaparece al reproducir una pista.
* **Sheet Moderno *"Guardar en playlist"*, Playlists al Frente en Biblioteca y Acciones Limpias en Álbum/Comunidad:** `AddToPlaylistModal` migrado a `ModalBottomSheet` con vista previa de la canción, collage `2×2`, conteo, checkmark háptico multi-selección y creación/guardado en 1 paso; el chip **`Playlists`** y la sección **"Tus playlists"** pasan al primer lugar visible de Biblioteca; en Playlists de la Comunidad y Álbumes Oficiales se retiró la pastilla superior derecha en favor de una fila centrada (**Corazón**, **Aleatorio**, **Play**, **`⋮`**).
* **Colas Estrictas en Álbumes y Playlists de Comunidad + Verificador Directo desde el Reproductor:** `playCommunityPlaylistTracks` y `playOfficialArtistTrack(..., strictAlbumOrder = true)` encolan exclusivamente las pistas de ese álbum/playlist en orden y difieren la Radio Infinita hasta llegar a la última pista (`deferInfiniteRadioUntilLastTrack`); se retiró el snackbar innecesario `"Cargando audio oficial..."`; pulsar **Verificar calidad** desde la Ruta de Señal del reproductor abre directamente `FakeHiResForensicModalSheet` sobre la canción en reproducción.
* **3 Correcciones de Interacción Sleep Timer ↔ Automix Ping-Pong (`MusicService.kt`):** `startSleepTimerEndOfTrack()` invalida el pre-cue (`invalidatePreCuedNextDeck()`) e inhibe `SMART_DJ` y el fade prematuro de `SMOOTH`; el guarda `!isSleepTimerFadingOut` evita que `OFF` / Álbum Gapless sobreescriban `masterVolumeLinear = 1.0` durante los últimos 10 s; y la rama `> 10 s` ya no pisa `masterVolumeLinear` en medio de cruces Automix.

### 10. Modo Súper DJ, Aura Gradiente Dinámica, Cooldown 12 Pistas y Filtro Anti-Audios Largos (v7.5)
* **Modo Súper DJ con Detector RMS en Vivo y Puente Creativo (`TenBandEqualizerProcessor.kt`, `AudioFeatureExtractorWorker.kt`, `MusicService.kt`):**
  * **Detector RMS en tiempo real (0 asignaciones, local y streaming):** Mide continuamente la energía del cuerpo de la canción (`trackBodyRmsLinear`) frente a la envolvente corta (`liveEnvelopeRmsLinear`) y dispara la mezcla en los últimos 30 s en cuanto detecta una bajada natural del propio audio (`< 62%` del cuerpo o casi silencio), con pre-cue anticipado desde los `32 s` antes del cierre y análisis offline de outro ampliado a `24 s`.
  * **Puente Creativo (`CREATIVE_BRIDGE_MIX`, 8–11 s):** Cuando 2 canciones consecutivas tienen BPM/géneros distintos o no tienen BPM (streaming), el deck saliente barre un filtro **High-Pass dinámico (`60 → 1450 Hz`)** + nube espacial **FDN Reverb**, mientras el deck entrante entra temprano a través de un **Low-Pass cálido (`460 Hz → 18 kHz → banda completa`)** con curva de igual potencia; para canciones compatibles usa **`BASS_SWAP_BEATMATCH` (9–14 s)** y deslizador ampliado hasta **`16 s`**.
* **Sección Dedicada "Apariencia y colores" + Aura Gradiente + Doble Interruptor Dinámico (`SettingsScreen.kt`, `PlayerSheet.kt`, `AuraMusicScreens.kt`, `ArtworkProcessor.kt`, `UserPreferencesRepository.kt`):**
  * Nueva sección propia en Ajustes (*Apariencia y colores*) separada de los ajustes de audio, con tarjeta de **vista previa en vivo**.
  * **Origen de colores:** **`Por portada`** (extracción fiel en vivo vía Coil + `Palette` de los 2 colores reales de cada carátula sin caer a morado falso) o **`Por énfasis`** (`AuraColorThemeCatalog`: 10 colores primarios + únicamente colores secundarios armónicos compatibles).
  * **Doble interruptor independiente:** **"Dinámica en el reproductor"** (`dynamicPlayerLightingEnabled`, aura multicapa espectacular alrededor de la portada) y **"Dinámica en toda la app"** (`dynamicAppLightingEnabled`, brillo ambiental sutil y básico en Principal, Explorar, Biblioteca y Mini-Reproductor), combinables libremente con *Por portada* o *Por énfasis*.
  * Textos recortados en *Elige el ambiente* (`MoodFlowSection` / `MoodFlowPreset`) limpiados para mostrarse completos sin `"..."`.
* **Filtro Anti-Audios Largos (`>12 min`) en Aleatorio y Radio (`OfflineMusicIntelligenceEngine.kt`, `MusicRepository.kt`, `MainViewModel.kt`):**
  * Nuevo ajuste **"Evitar audios largos (>12 min) en aleatorio"** (`filterLongRandomTracksEnabled`, activo por defecto): bloquea automáticamente mixes de 20 min, podcasts o pistas de varias horas (`600 min`) en modo aleatorio, *Daily Mixes*, *Ritmos*, *Selección rápida*, *Descubrir*, *Reels* y *Radio Infinita*, **sin bloquear nunca** búsquedas manuales ni pistas elegidas explícitamente.
* **Algoritmo de Puntuación Rebalanceado + Enfriamiento de 12 Reproducciones + Dislike Atómico + Barra de Estado Unificada:**
  * Se redujo el sesgo de Likes/conteo acumulado y se impuso un historial de sesión (`recentPlayHistoryIds`) que prohíbe repetir cualquier pista reproducida en las últimas **12 canciones** mientras existan alternativas.
  * **Dislike (`👎`) atómico (`onTrackDisliked`)**: purga la pista de la cola/respaldo/pre-cue e impide que Room la reinyecte durante el salto.
  * **Barra de estado + Navbar unificadas (`0xFF0A0A10`)** en toda la app y **Perfil de Artista estricto** con álbumes reales (Deezer, iTunes y locales) y canciones principales sin mezclar pistas externas.
  * **Correcciones de auditoría:** `DefaultTrackSelector` fresco por deck en Media3 (evitando reuso tras `.release()`), protección contra NPE en Aura Wrapped con `durationMs == 0L`, `bitmap.recycle()` en exportadores PNG, slider sin *seek spamming* al arrastrar y tope real de `listenedMs` al pausar.

### 11. Fase 0 (`v7.6`) — Fixes de Auditoría, Repetir Real, Cascada USB 3 Niveles y Preparación GitHub Releases
* **Súper DJ RMS Adaptativo a `dynamicRangeDr` + Pendiente Sostenida (`A-01`):** El umbral de detección de fade-out escala dinámicamente de `-4.5 dB` (`DR ≤ 6`) hasta `-11.5 dB` (`DR ≥ 12`) con `LiveFadeOutSlopeDetector` (pendiente negativa `≥ 2.5 s` + histéresis de recuperación `1.18×`) y estimación local de DR en `estimateRealOutroCueOutMs`, eliminando falsos cortes en FLAC de alto rango dinámico.
* **InnerTube 2026 + `PoTokenProvider` (`A-02`):** Prioridad actualizada a `ANDROID_VR → WEB_SAFARI (HLS) → VISIONOS → IOS`, `visitorData` primario en `ANDROID_VR` e interfaz pluggable `PoTokenProvider`.
* **Cascada USB-C de 3 Niveles + Escudo de Volumen Hardware (`A-05`):** `BluetoothEqMonitor` implementa `UsbAudioOutputTier` (`BIT_PERFECT_CONFIRMED` con diálogo de confirmación de volumen hardware → `NATIVE_RATE_MIXER` `MIXER_BEHAVIOR_DEFAULT` emparejando Hz/bits nativos en Android 14+ → `STANDARD_ANDROID_MIXER`), visible en tiempo real en *Ruta de Señal*.
* **Botón de Repetir Real (`OFF → ALL → ONE`) + `shouldInhibitAutomix()` (`A-06`):** Persistido en DataStore, expuesto en `SwitchableAuraForwardingPlayer` (`COMMAND_SET_REPEAT_MODE` para Android Auto y controles externos), e integrado en `PlayerSheet.kt` inhibiendo Súper DJ y Radio Infinita bajo `REPEAT_ONE`.
* **Multi-Dispositivo, Seguridad BD y ABI Splits (`A-09` / `R-09`):** `Build.MODEL` dinámico en altavoz/asistente de batería, tarjeta `Haylou S40` contextual, `.fallbackToDestructiveMigration()` restringido a `BuildConfig.DEBUG`, `splits { abi }` (`arm64-v8a` `22.81 MB` + `armeabi-v7a` `21.25 MB`), firma release por variables de entorno / GitHub Secrets y tarea `generateBuildMetricsManifest` con **`30/30`** tests JVM aprobados.

---

## Stack Tecnológico Exacto

| Componente | Tecnología / Versión Real | Propósito |
| :--- | :--- | :--- |
| **Lenguaje y UI** | Kotlin `2.0.20` · Jetpack Compose BOM `2024.09.03` · Material 3 | Interfaz reactiva AMOLED `#000000` a `120 Hz` |
| **Build & Compilador** | AGP `8.5.2` · KSP `2.0.20-1.0.25` · Gradle `8.9` · JDK 17 · R8 | ABI Splits `arm64-v8a` / `armeabi-v7a`, `compileSdk/targetSdk = 35`, `minSdk = 26`, `v7.6.0` (`76`) |
| **Motor de Audio** | AndroidX Media3 `1.9.4` · `media3-ffmpeg-decoder:1.9.0+1` | ExoPlayer, HLS/DASH, FLAC/ALAC/Opus/TrueHD/DTS, `MediaLibraryService` (Android Auto) |
| **DSP Audiófilo** | `TenBandEqualizerProcessor` (64-bit `Double`, Zero-Alloc) | Auto-Preamp R128, `ISO 226:2023`, Curva Combinada, True-Peak Limiter `O(1)`, Exciter `2×`, Cine 3D, LR4, FDN, Varispeed |
| **Persistencia** | Room `2.6.1` (`version = 7`, `exportSchema = true`) · DataStore `1.1.1` | Catálogo offline, historial, grafo PMI, Auto-EQ por dispositivo, esquemas `1.json`–`7.json` |
| **Metadatos y Enlaces** | `io.github.kyant0:taglib:1.0.6` · `youtubedl-android:library:0.18.1` | Edición ID3v2/Vorbis/FLAC/MP4, lectura ReplayGain, enlaces externos con `MediaMuxer` |
| **Red e Imágenes** | OkHttp `4.12.0` · Coil `2.7.0` · Palette `1.0.0` · WorkManager `2.9.1` | InnerTube, Deezer/iTunes (caché 7d), LRCLIB, OpenSubsonic, carátulas WebP `1:1` |
| **Seguridad** | Android Keystore (`AES-256-GCM`) · Zip Slip / GZIP Bomb Guard | Credenciales Navidrome cifradas en reposo, TLS estricto fuera de LAN, backup seguro |
| **Pruebas Automatizadas** | JUnit `4.13.2` · `room-testing:2.6.1` · `org.json:20240303` | 30 tests JVM (`AuditRegressionTest` 17 + `Phase6MaintenanceTest` 5 + `PolishV72RegressionTest` 8) + tests instrumentados `MigrationTestHelper` |

---

## Estructura del Repositorio

```text
reproductor offline/
├── AuraMusic-POCO-F6-Pro.apk                     # APK releaseLocal compilado con R8 (arm64-v8a, 22.79 MB)
├── README.md                                     # Visión general y guía rápida (este documento)
├── ARQUITECTURA_Y_PLAN_MAESTRO.md                # Especificación técnica completa v7.5 (Fases 1-7 + v7.1–v7.5)
├── avances/
│   ├── README.md                                 # Historial consolidado (Sprints 1-5, v5.1, Fase 6, Fase 7 y v7.1–v7.5)
│   ├── AUDITORIA_Y_REMEDIACION_V5_1.md           # Registro técnico de los 16 hallazgos (F-01 a F-16) y verificación
│   └── PENDIENTES_PULIDO_V7_2.md                 # Checklist v7.2 (puntos 1–13 completados, punto 14 largo plazo)
├── .github/workflows/build-apk.yml               # CI: testDebugUnitTest + compileDebugAndroidTestKotlin + assembleDebug
├── build.gradle.kts / settings.gradle.kts        # Configuración Gradle (AGP 8.5.2, Kotlin 2.0.20, KSP 2.0.20-1.0.25)
└── app/
    ├── build.gradle.kts                          # Dependencias, ABI arm64-v8a, releaseLocal, room.schemaLocation
    ├── proguard-rules.pro                        # Reglas R8 (Media3, Room, Serialization, TagLib, Widgets)
    ├── schemas/.../AppDatabase/1.json..7.json    # Esquemas Room v1-v7 para validación MigrationTestHelper
    └── src/
        ├── main/
        │   ├── assets/autoeq_peq.json.gz         # 125 perfiles Auto-EQ Harman (incl. Haylou S40 Con/Sin ANC)
        │   ├── res/                              # Ícono adaptativo neón (mipmap-*), ic_aura_logo_mark.png, Android Auto y Widgets 4×1 / 4×2
        │   └── java/com/auramusic/player/
        │       ├── AuraMusicApp.kt               # Contenedor DI e inicialización diferida de YoutubeDL
        │       ├── audio/
        │       │   ├── dsp/TenBandEqualizerProcessor.kt   # Pipeline DSP 64-bit + curva combinada EQ/ISO 226 + mirrorSettingsPeer
        │       │   ├── MusicService.kt                    # AudioPlayerController, DJ Automix Ping-Pong, Sleep Timer, USB Bit-Perfect, MediaLibraryService
        │       │   ├── AuraMediaLibraryTree.kt            # Árbol navegable offline-first para Android Auto
        │       │   ├── BluetoothEqMonitor.kt              # Detección DAC/BT/LDAC, PK compuesta, ISO 226, Bit-Perfect listener
        │       │   ├── AudioFeatureExtractorWorker.kt     # Extractor acústico (LUFS, True-Peak, DR, BPM, firstBeatMs, cueIn/cueOut reales)
        │       │   ├── AutoEqCatalogRepository.kt         # Catálogo Auto-EQ (parser org.json R8-safe) + perfiles Multi-DAC USB-C
        │       │   └── FakeHiResAnalyzer.kt               # Analizador forense FFT 4096 Blackman-Harris (FLAC • Real)
        │       ├── data/
        │       │   ├── intelligence/OfflineMusicIntelligenceEngine.kt
        │       │   ├── local/                             # AppDatabase (v7, ALL_MIGRATIONS), Entities, Daos, AuraBackupManager, UserPreferencesRepository
        │       │   ├── network/ConnectivityAndBufferMonitor.kt
        │       │   ├── remote/                            # InnerTubeClient (+ registro clientes y playlists comunidad), PlaylistImportExportManager, ChunkedRangeHttpDataSource, LrcLibClient, ArtistProfileAndLosslessClient, MetadataEnricher
        │       │   ├── repository/MusicRepository.kt
        │       │   └── scanner/LocalMediaScanner.kt       # MediaStore incremental + ReplayGain nativo + SAF .lrc + TagLib
        │       ├── downloader/                            # DownloadWorker (Opus 251 + progreso WorkManager + MediaMuxer/TagLib), ArtworkProcessor, ShareReceiverActivity
        │       ├── widget/AuraMusicWidgets.kt             # Widgets AMOLED 4×1 y 4×2 + receptor de acciones
        │       └── ui/                                    # MainActivity, MainViewModel, AuraMusicScreens, HomeScreen, ExploreReelsScreen, LibraryScreen, PlayerSheet, SettingsScreen, StorageAndLocalFilesScreen, PolishV72Screens, CommonUiComponents, Phase7DesignComponents, Sprint3/4, Phase5
        ├── androidTest/java/com/auramusic/player/data/local/
        │   └── AppDatabaseMigrationTest.kt       # 7 tests instrumentados Room MigrationTestHelper (v1 -> v7)
        └── test/java/com/auramusic/player/
            ├── AuditRegressionTest.kt            # 15 tests JVM (F-01..F-16 + Súper DJ RMS/Puente + Cooldown 12 + Anti-Largos + Paleta Armónica + Wrapped)
            ├── Phase6MaintenanceTest.kt          # 5 tests JVM (esquemas v1-v7, USB-DACs, curva combinada, Android Auto)
            └── PolishV72RegressionTest.kt        # 7 tests JVM (pulido v7.2–v7.4, parsers M3U/PLS/CSV, InnerTube, almacenamiento, Sleep Timer/Automix y Quick Picks)
```

---

## Instalación, Pruebas y Compilación

### 1. Instalación directa en Xiaomi POCO F6 Pro
El binario optimizado con R8 para `arm64-v8a` ya está compilado en la raíz del repositorio:
* **[`AuraMusic-POCO-F6-Pro.apk`](./AuraMusic-POCO-F6-Pro.apk)** (`22.79 MB`, variante `releaseLocal`).

### 2. Ejecutar Pruebas de Regresión (JVM / AndroidTest) y Compilar desde Código Fuente
El proyecto usa **Gradle `8.9`** y **JDK `17`** (el repositorio no incluye script wrapper `gradlew.bat`; en entornos locales con `gradle` en `PATH` o usando la instalación local de Gradle 8.9):

```powershell
# Ejecutar los 27 tests JVM (DSP, Súper DJ, Cooldown 12, Anti-Largos, Apariencia, Karaoke, Seguridad, Fase 6 y v7.2–v7.5) y compilar tests instrumentados Room
gradle testDebugUnitTest compileDebugAndroidTestKotlin --stacktrace

# Compilar APK optimizado con R8 para POCO F6 Pro (arm64-v8a)
gradle assembleReleaseLocal --stacktrace
```

> **En este entorno local Windows:** se compila con `JAVA_HOME=C:\Users\domin\.android-build-tools\jdk17` y `C:\Users\domin\.android-build-tools\gradle-8.9\bin\gradle.bat`. El APK generado se produce en `app/build/outputs/apk/releaseLocal/app-releaseLocal.apk` y se copia a `AuraMusic-POCO-F6-Pro.apk`. En **GitHub Actions**, [`.github/workflows/build-apk.yml`](./.github/workflows/build-apk.yml) ejecuta automáticamente `gradle testDebugUnitTest` antes de `gradle assembleDebug`.

---

## Documentación Técnica

* **[`PLAN_MAESTRO_EVOLUCION_V8_V9.md`](./PLAN_MAESTRO_EVOLUCION_V8_V9.md):** Plan maestro incremental por fases (**Fase 0 `v7.6` ✅ → Fase 8 `v9.2`**), auditoría crítica del código real, decisiones de diseño cerradas, migraciones Room `v7 → v11` y guía de continuación directa en **Fase 1 (`v8.0`)**.
* **[`ARQUITECTURA_Y_PLAN_MAESTRO.md`](./ARQUITECTURA_Y_PLAN_MAESTRO.md):** Especificación completa 1:1 de AuraMusic (arquitectura de capas, ecuaciones del DSP 64-bit, esquema Room v7, Karaoke SAF/SYLT/LRCLIB, Modo Súper DJ, streaming InnerTube, 4 capas Lossless, seguridad y fases 1–7.6).
* **[`avances/README.md`](./avances/README.md):** Resumen cronológico de todos los Sprints (1 a 5), remediación v5.1, Fase 6 (v6.0), Fase 7 (v7.0), actualizaciones v7.1–v7.5 y nota post-mortem de `TrackSelector.init`.
* **[`avances/PENDIENTES_PULIDO_V7_2.md`](./avances/PENDIENTES_PULIDO_V7_2.md):** Registro detallado de los 13 apartados de pulido implementados en v7.2 y el roadmap a largo plazo (punto 14).
* **[`avances/AUDITORIA_Y_REMEDIACION_V5_1.md`](./avances/AUDITORIA_Y_REMEDIACION_V5_1.md):** Matriz técnica detallada de los 16 hallazgos (`F-01`–`F-16`), cambios exactos por archivo y resultados verificados de la suite `AuditRegressionTest`.
