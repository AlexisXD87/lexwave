# Historial Público de Cambios — LexWave

Historial fragmentado por versión para consultar novedades rápidamente sin documentos extensos.

| Versión | Resumen | Detalle |
| :---: | :--- | :--- |
| **`v9.4.3`** *(Estable)* | **Asistente LexWave con OpenRouter OAuth PKCE (1 toque) y modelos dinamicos:** vinculacion personal de cuenta OpenRouter (modelos gratuitos `Auto`, `Llama 3.3 70B`, `DeepSeek R1` y modelos frontier `Claude Opus/Sonnet 4`, `Gemini Pro`, `GPT-4.1`), sincronizacion `/models` por cuenta, ID personalizado y traduccion de letras multi-proveedor | [`v9.4.3.md`](./v9.4.3.md) |
| **`v9.4.2`** | **Algoritmo de Recomendación v2 + Room `v13`** (enfriamiento continuo `lastSkippedAt`/`partialSkipCount`, escucha activa inmune a pausas, 4 cubetas anti-monotonía, PMI/Lift Bayesiano, taxonomía ampliada, Súper DJ unificado y `RDAMVM` paginado) y **notificaciones visibles en 2.º plano** (descargas, análisis de playlists y audio local) | [`v9.4.2.md`](./v9.4.2.md) |
| **`v9.4.1`** | **Descargas reales en 2.º plano** (`dataSync` + `10` simultáneas normales y hasta `12` exclusivas en **Reintentar**), fix de duplicados y metadatos **`Artista Local`** (`Download/LexWave/`, TagLib + `Artista - Titulo`), subgéneros en aleatorio, BPM sin doble tiempo y listas IA 150+ | [`v9.4.1.md`](./v9.4.1.md) |
| **`v9.4.0`** *(Estable)* | Jerarquía **EQ (`Canción > Equipo > General`)** + **Preamp persistente** y protección Anti-saturación prioritaria; **Asistente LexWave** hasta **5,000 pistas** con detector real de duplicados/remixes, diagnóstico de archivos/carpetas, propuestas de EQ y soporte **Gemini + OpenAI + Claude** BYO Key | [`v9.4.0.md`](./v9.4.0.md) |
| **`v9.3.1`** *(Estable)* | Fix reproducción y carátulas de **Audiolibros** (CDN directo + rotación en Modo Voz + caché offline), **YouTube Modo Voz abierto** (videos, canales y playlists) y **Asistente LexWave hasta 500 canciones** con prompts naturales, lotes y continuidad tras aprobar | [`v9.3.1.md`](./v9.3.1.md) |
| **`v9.3.0`** *(Estable)* | Menú **Audiolibros estilo Principal** (LibriVox + Internet Archive + YouTube Modo Voz + descarga sin DRM), **Asistente LexWave** con control de puntaje y edición de playlists existentes, y fix de bloqueos y Modo Online | [`v9.3.0.md`](./v9.3.0.md) |
| **`v9.2.1`** *(Estable)* | **Asistente LexWave** con menú unificado (API Key + Permisos), modelos no disponibles automáticos, cero pastillas técnicas ni doble lectura, tarjetas/botones limpios, Karaoke sin jerga técnica, Listas inteligentes aisladas y portadas en playlists | [`v9.2.1.md`](./v9.2.1.md) |
| **`v9.2.1-exp2`** *(Experimental)* | Pulido UI: solo escudo verde de permisos y selector desplegable de modelos en Gemini, y pastilla de Asistente Gemini en la misma fila que el menú de hamburguesa en Biblioteca | [`v9.2.1-exp2.md`](./v9.2.1-exp2.md) |
| **`v9.2.1-exp1`** *(Experimental)* | Selector de permisos en Gemini (red/descargas y borrado siempre con autorización manual), `Gemini 3.5 Flash-Lite`, respuestas/listas sin truncar, hamburguesa de filtros sin texto a la derecha, pastilla grande de Gemini estilo Radio y listas inteligentes desplegadas como playlists | [`v9.2.1-exp1.md`](./v9.2.1-exp1.md) |
| **`v9.2.0`** *(Estable)* | Fase 7: Asistente Gemini BYO Key en Biblioteca > Listas inteligentes + Karaoke bilingüe, menú hamburguesa en Biblioteca sin "Actividad reciente", fix Rockola LAN (`lexwave.local` mDNS + prueba local) e iconos de notificación y Modo Ultra Ahorro | [`v9.2.0.md`](./v9.2.0.md) |
| **`v9.1.0`** | Fase 6: Rockola LAN / Party Queue vía QR, Web App embebida estilo LexWave, enlaces Spotify/Deezer/Apple/YT Local-First, votos y roles Invitado/Co-Host DJ | [`v9.1.0.md`](./v9.1.0.md) |
| **`v8.6.2`** | Globo 3D 20x, botón manual "Ver más" en buscador, submenú unificado "Eliminar canción", avisos push en 2.º plano cada 1 h y pulido visual en Ajustes | [`v8.6.2.md`](./v8.6.2.md) |
| **`v8.6.1`** | Red/búfer sin microcortes + cooldown 30 min, contraste WCAG AA, buscador online ampliado, separación de artistas, Radio Siguiente/Anterior, Globo 12x, actualizador con experimentales + push y UX limpia | [`v8.6.1.md`](./v8.6.1.md) |
| **`v8.6.0`** | Motor C++17 NEON (Convolver FIR, Stretch, Súper DJ v2 Armónico Camelot, Forense Masivo/Duplicados 64-bit, Aura Earprint L/R + SPL), indicador activo en playlists y borrado multi-ámbito en reproductor | [`v8.6.0.md`](./v8.6.0.md) |
| **`v8.3.2`** | Actualizador bajo demanda en Ajustes desde GitHub Releases por ABI con descarga directa y verificación `SHA-256` | [`v8.3.2.md`](./v8.3.2.md) |
| **`v8.3.1`** | Búsqueda v2 estilo YouTube Music, sugerencias en vivo, scroll infinito y fix de texto cortado en Explorar | [`v8.3.1.md`](./v8.3.1.md) |
| **`v8.3.0`** | Rebrand a LexWave, descargas en `Download/LexWave`, AdBlock Podcasts, Guardián Offline, DSP zero-barrier | [`v8.3.md`](./v8.3.md) |
| **`v8.2.0`** | Podcasts y Audiolibros aislados, capítulos `.m4b`/`.mp3`, transcripciones `120 Hz`, Modo Voz 64-bit | [`v8.2.md`](./v8.2.md) |
| **`v8.1.0`** | Radio Global FLAC con Globo 3D, Cue Sheets `.cue`/FLAC, Smart Playlists, Scrobbling, Backups auto, ES/EN | [`v8.1.md`](./v8.1.md) |
| **`v8.0.0`** | Varispeed `0.50×–2.00×`, Paramétrico Pro 32 bandas + AutoEQ/Squig.link, Balance/Mono, Loop `A–B`, DRC | [`v8.0.md`](./v8.0.md) |
| **`v7.6.0`** | Súper DJ adaptativo a `DR`, USB-C 3 niveles, Repetir real (`OFF/ALL/ONE`) y splits `arm64`/`armv7` | [`v7.6.md`](./v7.6.md) |
| **`v7.0 – v7.5`** | Rediseño visual, DJ Automix Ping-Pong `0 ms`, Súper DJ, Apariencia dinámica, Almacenamiento y Playlists | [`v7.0-v7.5.md`](./v7.0-v7.5.md) |
| **`v5.1 – v6.0`** | Motor DSP 64-bit, Limiter `O(1)`, APK Lean, Karaoke `120 Hz`, Multi-DAC USB-C, Android Auto y Widgets | [`v5.1-v6.0.md`](./v5.1-v6.0.md) |
