# Contenedores desde cero: Empaquetando ideas.

Presentación en Reveal.js (36 diapositivas, 16:9, unos 40 minutos) que recorre el camino de los contenedores marítimos a los contenedores de software: historia, namespaces, cgroups, imágenes, Docker, Compose, Kubernetes y OCI.

## Requisitos

- Node.js ≥ 22.12 (lo exige Reveal.js 6)
- Docker con Compose v2, solo para la demo en vivo

## Ejecutar

```bash
npm install
npm run start
```

Se abre `http://localhost:4000/index.html`. No necesita internet: Reveal.js y las fuentes (Inter, Space Grotesk, JetBrains Mono) se cargan desde `node_modules`.

> `slides.md` se carga por HTTP, así que la presentación **no** funciona abriendo `index.html` directamente con `file://`. Usa siempre `npm run start`.

## Atajos de teclado

| Tecla | Acción |
|---|---|
| → / ← / Espacio | Avanzar / retroceder (incluye fragmentos) |
| **S** | Vista del presentador (notas, temporizador, siguiente diapositiva) |
| **T** | Índice de contenidos por bloques (clic para saltar) |
| **O** o **Esc** | Vista general |
| **F** | Pantalla completa |
| **?** | Ayuda con todos los atajos |

Las notas del presentador indican el objetivo, los puntos clave, la transición, el tiempo (individual y acumulado), una pregunta opcional al público y las fuentes de cada diapositiva.

## Estructura

```text
containers-presentation/
├── index.html          # Carga Reveal.js y slides.md
├── slides.md           # TODO el contenido y las notas (Markdown + HTML)
├── css/theme.css       # Tema visual (paleta, tipografía, diagramas)
├── js/presentation.js  # Configuración de Reveal.js + índice (tecla T)
├── assets/
│   ├── images/         # Fotografías históricas y actuales (ver REFERENCES.md)
│   ├── icons/          # Iconos SVG originales
│   └── diagrams/       # (vacío: los diagramas están en HTML/CSS dentro de slides.md)
├── demo/               # Demo en vivo (diapositivas 28 y 29)
│   ├── main.py · requirements.txt · Dockerfile · .dockerignore
│   ├── compose.yaml
│   ├── run-demo.sh     # Ejecuta la demo completa de principio a fin
│   └── fallback/demo-transcript.txt   # Salida real grabada (plan B)
├── GUION.md            # Guion de estudio por diapositiva (método Feynman)
├── REFERENCES.md       # Bibliografía completa y licencias de las imágenes
└── package.json
```

## Personalizar

Los datos del presentador (Andres Quintero Bedoya · EPAM · CNCF Medellín, 5 de diciembre de 2026 · IG @dres.dev) aparecen en las diapositivas 1, 2 y 36 de `slides.md`. La foto de la diapositiva 2 es `assets/images/andres-avatar.jpg`, un recorte de `Andres.jpeg`.

- Tema claro (fondo blanco) con la paleta del logo de CNCF Medellín (`assets/images/cncf.png`). Los rellenos usan los tonos originales: azul `#4B84FA`, celeste `#ACDDF6` y dorado `#ECB62B`. Los textos usan versiones más oscuras para que se lean sobre blanco: `#2F6FEB`, `#0B7BB5` y `#A27200`. Todo se define en las variables al inicio de `css/theme.css`. Los nombres de clase históricos (`.orange`, `.blue`, `.green`) se conservan, pero ahora pintan azul, celeste y dorado respectivamente.
- `js/presentation.js` inserta el logo en la esquina superior derecha de cada diapositiva (clase `.brand-logo`).
- Las diapositivas se separan con una línea `---` entre líneas en blanco.
- Las notas empiezan con `Note:`.
- El primer slide de cada bloque lleva `data-block="…"`. De ahí salen la etiqueta naranja superior y el índice (T).
- Dentro de un bloque HTML no dejes líneas en blanco: el parser de Markdown lo cortaría.

## Demo en vivo

```bash
cd demo
./run-demo.sh              # build → run → ps → curl → logs → limpieza
PORT=8001 ./run-demo.sh    # si el puerto 8000 está ocupado
```

Respuesta esperada:

```json
{"message":"Hello from a container!"}
```

Checklist del día de la charla:

1. `docker pull python:3.12-slim` con antelación, para no depender de la wifi del evento.
2. Ejecuta `./run-demo.sh` una vez en la misma máquina y la misma red.
3. Comprueba que el puerto 8000 está libre.
4. Ten abierto `demo/fallback/demo-transcript.txt` por si algo falla.

Notas:

- `main.py` arranca uvicorn en `0.0.0.0` desde el bloque `__main__`, para que el `CMD ["python", "main.py"]` del Dockerfile de la diapositiva 24 funcione sin cambios.
- La salida de build de la diapositiva 25 está simplificada, en formato BuildKit. Si tu Docker no tiene buildx, verás el formato del builder clásico ("Step 1/7…", "Using cache"), como en la transcripción grabada.
- `compose.yaml` es didáctico: la contraseña en texto plano y `depends_on` sin healthcheck no son aptos para producción (lo dicen la diapositiva y sus notas).

## Publicación (GitHub Pages)

Versión en línea: https://andresqb198.github.io/contenedores-desde-cero/

Cada `git push` a `main` la publica automáticamente con GitHub Actions ([.github/workflows/pages.yml](.github/workflows/pages.yml)). El workflow ejecuta `npm ci` y `scripts/build-site.sh`, que arma `_site/` copiando solo lo necesario de `node_modules`: Reveal.js y las fuentes latinas.

Para comprobar en local lo mismo que se publicará:

```bash
npm run preview   # arma _site/ y lo sirve en http://localhost:4000
```

## Exportar a PDF

Con el servidor en marcha, abre `http://localhost:4000/index.html?print-pdf` en Chrome o Chromium e imprime (Guardar como PDF, horizontal, sin márgenes, con gráficos de fondo).

## Distribución del tiempo

| Bloque | Diapositivas | Tiempo |
|---|---|---|
| I · Apertura | 1–3 | 3 min |
| II · Historia marítima | 4–8 | 6 min |
| III · Del puerto al software | 9–13 | 5 min |
| IV · Cómo funcionan | 14–21 | 9 min |
| V · Docker en práctica (incluye la demo de 3 min) | 22–29 | 9 min |
| VI · Más allá de Docker | 30–33 | 4 min |
| VII · Conclusión y preguntas | 34–36 | 4 min |
| **Total** | **36** | **40 min** |
