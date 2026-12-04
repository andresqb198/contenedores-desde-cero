# Guion de estudio · Contenedores desde cero: Empaquetando ideas.

CNCF Medellín · 5 de diciembre de 2026 · 36 diapositivas · 40 minutos

Este documento es para **estudiar y ensayar**. Las notas del presentador (tecla **S**) te sirven como chuleta *durante* la charla. Este guion sirve para **entender** cada diapositiva tan bien que no necesites leer nada.

---

## Cómo usar este guion (método Feynman)

El método Feynman tiene cuatro pasos. Aplícalos a cada diapositiva:

1. **Explícalo simple.** Di la idea en voz alta como si se la contaras a alguien de 12 años, sin jerga.
2. **Encuentra el hueco.** Donde te trabes, ahí no lo entiendes todavía. Vuelve a la sección "Feynman" de esa diapositiva.
3. **Simplifica y usa una analogía.** Si necesitas más de dos frases, aún no está claro.
4. **Repite sin mirar.** Cuando puedas decirlo de memoria, con tus palabras, ya lo tienes.

Cada diapositiva tiene la misma estructura:

- **En una frase:** la idea que el público debe llevarse.
- **Dilo así:** un guion hablado de ejemplo. No lo memorices palabra por palabra; memoriza la *idea* y el orden.
- **Feynman:** la explicación sencilla de lo difícil, con analogía. Solo aparece donde hay algo difícil.
- **Si te preguntan:** respuestas cortas preparadas.
- **Puente →** la frase para pasar a la siguiente diapositiva.

---

## Lo esencial antes de empezar

### El hilo de la charla en 30 segundos

> Durante siglos, mover mercancía entre camión, barco y tren era lento y caro porque cada bulto se manejaba a mano. Malcolm McLean propuso subir **la caja entera** al barco, y cuando el mundo **estandarizó** esa caja (ISO, 1961), todo el sistema empezó a funcionar con ella. El software tenía el mismo problema: "en mi máquina funciona". Los contenedores de software son la misma idea: empaquetar la aplicación **con su entorno** en una unidad estándar (OCI, 2015) que cualquier "puerto" (laptop, servidor, nube) sabe ejecutar.

### Las 5 frases que no puedes olvidar

1. "El barco podía cruzar el océano más rápido de lo que el puerto podía cargarlo." (diap. 5)
2. "Un contenedor es un **proceso** aislado que usa el kernel del host." (diap. 15)
3. "Namespaces = qué puede **ver** un proceso. Cgroups = cuánto puede **usar**." (diap. 16–17)
4. "Docker no inventó los contenedores: los hizo accesibles." (diap. 14 y 22)
5. "La innovación no estaba solamente en la caja. Estaba en conseguir que todo el sistema pudiera trabajar con ella." (diap. 35)

### Mapa de tiempos

| Bloque | Diapositivas | Termina en |
|---|---|---|
| I · Apertura | 1–3 | 3:00 |
| II · Historia marítima | 4–8 | 9:00 |
| III · Del puerto al software | 9–13 | 14:00 |
| IV · Cómo funcionan | 14–21 | 23:00 |
| V · Docker en práctica (con demo) | 22–29 | 32:00 |
| VI · Más allá de Docker | 30–33 | 36:00 |
| VII · Conclusión y preguntas | 34–36 | 40:00 |

**Regla de control:** si al llegar a la diapositiva 22 vas por encima de 25:00, acorta la 23 y la 27. **No** recortes la demo (28) ni el cierre (35).

### La analogía maestra (úsala cuando te pierdas)

| Puerto | Software |
|---|---|
| Mercancía | Aplicación (código + dependencias) |
| Contenedor de acero | Imagen / contenedor |
| Barco | Servidor |
| Puerto | Runtime de contenedores |
| Grúa / terminal | Orquestador (Kubernetes) |
| Norma ISO | Estándar OCI |

Y la del **edificio**, que explica la parte técnica:

- **Máquina virtual = casa independiente.** Cada una tiene sus propios cimientos, tuberías y electricidad (su propio sistema operativo y kernel). Es muy aislada, pero cara.
- **Contenedor = apartamento en un edificio.** Todos comparten los cimientos y la estructura (el kernel del host), pero cada apartamento tiene su puerta, su llave y su contador de luz (namespaces y cgroups). Es más ligero y rápido de habitar.

---

# Bloque I · Apertura (0:00 → 3:00)

## 1 · Portada · `0:45 · acumulado 0:45`

**En una frase:** vamos a ver por qué una caja de acero de 1956 y un proceso aislado en Linux resuelven el mismo problema.

**Dilo así:**
> "Buenas noches, gracias a CNCF Medellín por el espacio. Esta foto es una terminal de contenedores real, en Alemania. Y esa grúa de la derecha no carga mercancía: carga `nginx`, `postgres`, `my-app`. En los próximos 40 minutos vamos a ver por qué una caja de acero de 1956 y un proceso aislado en Linux resuelven, en el fondo, el mismo problema."

**Tip:** no leas el título. Mira al público y deja que la imagen trabaje.

**Puente →** "Antes de empezar, dos líneas sobre mí."

---

## 2 · ¿Quién está detrás de esta charla? · `0:45 · acumulado 1:30`

**En una frase:** quién soy y por qué me importa este tema.

**Dilo así:**
> "Soy Andrés, Software Engineer y AI Engineer en EPAM. Organizo GDG Medellín y CNCF Medellín, e investigo en IA en la UdeA. Si quieren seguir la conversación, estoy en Instagram como @dres.dev."

Luego cuenta **una anécdota tuya, real y corta (20 segundos)**: la vez que algo funcionaba en tu máquina y falló en el servidor. Esa historia prepara la diapositiva 10.

**Tip:** una frase por fila, como máximo. No leas el currículum.

**Pregunta para calibrar al público:** "¿Quién ha usado Docker? ¿Y quién lo ha usado sin saber muy bien qué pasa por debajo?" Así sabrás si acelerar o frenar en el bloque IV.

**Puente →** "Y justamente de esa frustración nace la pregunta con la que quiero empezar."

---

## 3 · ¿Cómo conseguimos que algo funcione en cualquier lugar? · `1:30 · acumulado 3:00`

**En una frase:** el problema no es mover el código, es mover **todo lo que el código necesita** para ejecutarse.

**Dilo así:**
> (Lee la pregunta y haz una pausa de 3 segundos.)
> "Mi laptop tiene un sistema operativo, el servidor de la empresa otro, AWS otro. Versiones distintas, librerías distintas, configuraciones distintas. Y sin embargo queremos que **la misma** aplicación se comporte igual en los tres. Fíjense en que la caja azul es idéntica en los tres entornos. ¿Qué tiene que viajar con la aplicación para que eso sea posible?"

**Feynman:**
Imagina que horneas un pastel perfecto en tu cocina. Le das la receta a un amigo y le sale mal. Su horno calienta distinto, su harina es de otra marca y vive a otra altura. La receta (el código) no basta: el pastel depende de **toda la cocina**. Los contenedores son como mandar la receta **con tu cocina incluida**.

**Tip:** no des la respuesta todavía. Deja la intriga.

**Puente →** "Este problema no lo inventó el software. La industria naval lo sufrió durante siglos. Vámonos 70 años atrás, a un muelle de Nueva Jersey."

---

# Bloque II · Historia marítima (3:00 → 9:00)

## 4 · Antes de los contenedores · `1:00 · acumulado 4:00`

**En una frase:** antes, cada bulto se cargaba a mano, uno por uno.

**Dilo así:**
> "Estas fotos son reales: el puerto de Seattle en 1906 y en 1925. Cajas, barriles, sacos, fardos, todos con formas y pesos distintos. Esto se llama **carga fraccionada**, *break-bulk*. Cada bulto se descargaba del camión, se apilaba en el muelle, se izaba con redes y se acomodaba a mano en la bodega. Cada viaje era un rompecabezas nuevo."

**Feynman:**
La carga fraccionada es como hacer una mudanza **sin cajas**: cada plato, libro y zapato se lleva suelto al camión. Funciona, pero tardas una eternidad, algo se rompe y algo se pierde.

**Puente →** "Lo interesante es dónde estaba realmente el problema. No era el océano."

---

## 5 · El verdadero cuello de botella estaba en los puertos · `1:15 · acumulado 5:15`

**En una frase:** el coste no estaba en navegar, sino en **cargar, descargar y transferir**.

**Dilo así:**
> "Seis problemas, pero me quedo con dos. **Tiempo:** un barco pasaba días o semanas atracado mientras lo cargaban bulto a bulto. Y **transbordos:** camión, muelle, barco, muelle, tren. Cada cambio de transporte obligaba a manipularlo todo otra vez. Cada *interfaz* entre sistemas era cara."
> (Lee despacio:) "El barco podía cruzar el océano más rápido de lo que el puerto podía cargarlo."

**Feynman:**
Es como un vuelo de una hora en el que pasas tres horas en el aeropuerto entre facturar, seguridad y recoger maletas. El problema no es el avión, son las **transferencias**.

**Si te preguntan por cifras:** el ejemplo clásico es el del *SS Warrior* (1954), que analiza Levinson en *The Box*, cap. 2. ⚠️ **No des cifras exactas de ese viaje si no las verificaste en el libro.** Basta con decir "pasaba más días en puerto que en el mar".

**Pregunta opcional:** "En software, ¿dónde están nuestros 'puertos'? ¿Dónde perdemos más tiempo: escribiendo código o moviéndolo entre entornos?"

**Puente →** "Un camionero de Carolina del Norte vivió este problema en carne propia."

---

## 6 · Una idea: separar la mercancía del vehículo · `1:15 · acumulado 6:30`

**En una frase:** McLean propuso subir **la caja entera** al barco, sin tocar lo que iba dentro.

**Dilo así:**
> "Malcolm McLean no era naviero: era dueño de una empresa de camiones. Veía el puerto desde fuera, como un cliente frustrado. Según su propio relato, en 1937 pasó un día entero en un muelle de Nueva Jersey esperando a que descargaran su camión bulto a bulto. En 1955 compró una naviera para probar una idea muy simple: ¿y si subimos al barco la **caja** del camión, sin tocar lo que va dentro?"

**Feynman:**
En lenguaje de ingeniería, McLean **desacopló** la carga del vehículo. La caja tiene una "interfaz" conocida (medidas, puntos de enganche) y al barco no le importa qué hay dentro. Es como un USB: al computador no le importa si conectas un ratón o una memoria, solo que el conector sea el estándar.

**Matices importantes (para no exagerar):**
- La anécdota de 1937 es **su relato**; Levinson advierte que se volvió casi una leyenda.
- Ya existían cajas y contenedores antes de 1956. Su aporte fue pensar en el **sistema completo**: barcos, grúas, camiones y procesos alrededor de una caja reutilizable.
- No lo presentes como un "genio solitario": fue un emprendedor que asumió un riesgo financiero enorme.

**Puente →** "Y en abril de 1956 decidió probarlo de verdad."

---

## 7 · 26 de abril de 1956: comienza una revolución · `1:15 · acumulado 7:45`

**En una frase:** el *Ideal X* demostró que la mercancía podía viajar sin depender del vehículo.

**Dilo así:**
> "El 26 de abril de 1956, en Port Newark, una grúa subió 58 cajas de aluminio a la cubierta del *Ideal X*, un viejo petrolero de la Segunda Guerra Mundial adaptado. Cinco días después llegó a Houston, donde unos camiones esperaban para llevarse esas mismas cajas sin abrirlas."
> "La mercancía dejó de depender del vehículo que la transportaba."

**Datos que debes saber de memoria:** 58 contenedores · ~35 pies cada uno (la longitud de los remolques de McLean) · Newark → Houston · 5 días.

**Si te preguntan por el ahorro:** según estimaciones de McLean recogidas por Levinson (*The Box*, cap. 3), cargar de forma convencional costaba unos **5,83 USD por tonelada** frente a **menos de 16 centavos** con el *Ideal X*. ⚠️ Preséntalo como "estimación de la época" y verifícalo en el libro antes de la charla. Esta cifra está en las notas, no en pantalla.

**Detalle de la imagen:** es un **dibujo**, no una foto. Las fotos de época suelen tener derechos de Maersk.

**Puente →** "Pero un barco no hace una revolución. Si cada empresa usaba su propia caja, el problema solo cambiaba de forma."

---

## 8 · La verdadera revolución fue la estandarización · `1:15 · acumulado 9:00`

**En una frase:** la caja cambió el mundo cuando **todos acordaron sus medidas**.

**Dilo así:**
> "Después del *Ideal X*, cada naviera tenía sus medidas: McLean usaba 35 pies, otras 24, otras 17. Una caja de una empresa no cabía en las grúas de otra. En 1961 se creó el comité ISO/TC 104, que normalizó dimensiones y las piezas de las esquinas para enganchar y apilar. Las medidas que se impusieron fueron 20 y 40 pies. De ahí sale el **TEU**: un contenedor de 20 pies es 1 TEU, y uno de 40 son 2. Hoy los barcos y los puertos se miden en TEU."

**Feynman:**
- **Estandarizar** es como acordar que todos los enchufes de un país tengan la misma forma. El enchufe no es mejor por sí mismo; lo valioso es que **cualquier** aparato funciona en **cualquier** pared.
- **TEU** es simplemente una unidad de medida, como el "litro" de los contenedores. Un barco de 20.000 TEU puede llevar el equivalente a 20.000 cajas de 20 pies.

**Palabra clave para guardar:** **interoperabilidad**. Cualquier grúa levanta cualquier caja, cualquier barco la lleva. Cada pieza evoluciona por separado mientras respete la interfaz. Esta idea **vuelve en la diapositiva 32 con la OCI**.

**Puente →** "Ahora el salto: ¿y si en lugar de mercancías habláramos de aplicaciones?"

---

# Bloque III · Del puerto al software (9:00 → 14:00)

## 9 · ¿Y si las aplicaciones fueran mercancías? · `1:15 · acumulado 10:15`

**En una frase:** el contenedor, marítimo o de software, crea una **frontera estándar** entre lo que se transporta y quien lo transporta.

**Dilo así (una fila por clic, destaca el verbo):**
> "La mercancía es nuestra aplicación. El contenedor es la imagen. El barco **transporta sin abrir** la caja; el servidor **ejecuta sin conocer** la aplicación. El puerto es el entorno de ejecución. Y la grúa, que decide dónde va cada caja, es el orquestador."

**Feynman, los límites de la analogía (esto te da credibilidad ante un público técnico):**
- Un contenedor de software **no** es una caja sellada de verdad: comparte el kernel con el host (lo veremos en la 15).
- En el puerto, "imagen" y "contenedor" son la misma caja. En software son cosas distintas: la imagen es el molde y el contenedor es lo que sale del molde.
- La grúa no se "auto-repara"; Kubernetes sí corrige el estado por sí solo.

**Pregunta opcional:** "¿Qué fila les parece la más forzada?"

**Puente →** "Pero antes de los contenedores de software, ¿cuál era exactamente nuestro problema? Todos lo hemos dicho alguna vez…"

---

## 10 · En mi máquina funciona · `1:15 · acumulado 11:30`

**En una frase:** el código no siempre basta para reproducir un entorno de ejecución.

**Dilo así:**
> "¿Quién ha dicho alguna vez 'en mi máquina funciona'?" (Espera las risas.)
> "En mi laptop tengo Python 3.12; el servidor tiene 3.10. Mi librería está en la versión A; allá, en la B. Una sola diferencia y todo se rompe."

**Feynman, los cuatro términos en una línea cada uno:**
- **Conflicto de dependencias:** dos apps en el mismo servidor necesitan versiones distintas de la misma librería. Es como dos inquilinos que quieren el termostato a temperaturas distintas.
- **Diferencias de entorno:** librerías del sistema operativo (`glibc`, `libssl`) que tu `requirements.txt` no controla. Es lo que "venía instalado" en la máquina.
- **Deriva de configuración (*drift*):** servidores que empezaron iguales y, a fuerza de cambios manuales, dejaron de serlo. Como dos copias de un documento que cada uno editó por su lado.
- **Builds no reproducibles:** no puedes reconstruir hoy el entorno que funcionaba hace seis meses.

**Conexión con el puerto:** cada servidor es un muelle con su propio método de carga. El código es la mercancía, pero la forma de manejarla cambia en cada sitio.

**Puente →** "La industria probó varias soluciones antes de llegar a los contenedores. La primera fue la más obvia."

---

## 11 · Primera solución: un servidor por aplicación · `0:45 · acumulado 12:15`

**En una frase:** si nadie comparte, nadie se pisa… pero es carísimo.

**Dilo así:**
> "La solución obvia: una aplicación, un servidor. Funciona, pero cada servidor se compra para aguantar el pico de tráfico y pasa casi todo el tiempo ocioso. Además hay que instalar, parchear y vigilar cada máquina por separado. Es como fletar un barco entero para cada cliente."

**Ojo:** los porcentajes de CPU del diagrama son **ilustrativos**; dilo si alguien pregunta.

**Puente →** "La siguiente gran idea fue partir un servidor físico en varios servidores lógicos."

---

## 12 · Segunda solución: virtualización · `1:00 · acumulado 13:15`

**En una frase:** la VM aísla muy bien, pero cada una arrastra un sistema operativo completo.

**Dilo así (de abajo arriba en el diagrama):**
> "Abajo, el hardware físico. Encima, el **hipervisor**, que reparte CPU, memoria y disco. Y encima, varias máquinas virtuales. Lo crucial: **cada VM tiene su propio sistema operativo completo, con su propio kernel**. Para el software de dentro, parece una computadora real. Ventajas: aislamiento fuerte, Windows y Linux en el mismo servidor, mejor aprovechamiento. La nube se construyó sobre esto. El coste: diez apps pequeñas son diez sistemas operativos que arrancar, actualizar y licenciar."

**Feynman:**
- **Hipervisor:** el "casero" que divide un edificio grande en casas independientes y reparte la luz y el agua entre ellas.
- **Kernel:** el núcleo del sistema operativo. Es el único programa que habla directamente con el hardware (CPU, memoria, disco, red). Los demás programas le **piden** las cosas al kernel. Piensa en él como el administrador del edificio: tú no tocas los tubos, le pides agua.
- **VM:** una casa completa con sus propios cimientos, dentro de un terreno compartido. Aísla muy bien, pero cada casa necesita su propia estructura.

**Puente →** "Y aquí aparece la pregunta que lleva directamente a los contenedores."

---

## 13 · ¿Podemos aislar aplicaciones sin virtualizar todo un SO? · `0:45 · acumulado 14:00`

**En una frase:** aislar **procesos**, no máquinas.

**Dilo así:**
> (Lee el título como pregunta.) "A la izquierda, lo que ya conocemos: cada app con su SO invitado. ¿Y si todas usaran **el mismo kernel**, el del host, pero cada una creyera que está sola?" (Revela la derecha.) "Quitamos los sistemas operativos invitados y nos quedamos con la app y sus librerías. Esto se llama **virtualización a nivel de sistema operativo**. Spoiler: no nació con Docker. Tiene más de 40 años."

**Feynman:**
Pasamos de **casas independientes** a **apartamentos en un edificio**. Todos comparten los cimientos (el kernel), pero cada uno tiene su puerta, su llave y su contador. No se virtualiza el hardware: se le da a cada grupo de procesos una **vista** aislada del sistema.

**Puente →** "Veamos de dónde viene."

---

# Bloque IV · Cómo funcionan (14:00 → 23:00)

## 14 · Los antecedentes técnicos · `1:15 · acumulado 15:15`

**En una frase:** Docker no inventó los contenedores; los hizo accesibles.

**Dilo así (un hito por clic):**
> "**1979, chroot**, en Unix V7: le cambia a un proceso la carpeta que ve como raíz. Solo aísla archivos.
> **2000, FreeBSD Jails**: extienden la idea a procesos, red y usuarios.
> **2004–05, Solaris Zones**: entornos aislados sobre un único kernel.
> **2006–08**: Linux incorpora las dos piezas clave, **namespaces** y **cgroups**.
> **2008, LXC**: herramientas que combinan esas piezas.
> **2013, Docker**: lo vuelve fácil de usar y de distribuir."

**Feynman:**
- **chroot** es como decirle a alguien: "esta habitación es todo el mundo que existe". El proceso no puede ver archivos fuera de esa carpeta. Pero no es una frontera de seguridad: es solo una ilusión sobre los archivos.
- Cada hito **añade una pared** más a la ilusión: primero archivos, luego procesos y red, luego límites de recursos.

**Datos por si preguntan:**
- Los cgroups los empezaron ingenieros de Google como "process containers" y entraron en el kernel 2.6.24 a principios de 2008.
- El namespace de montaje existe desde 2002; el de usuarios se completó en 2013.
- Las primeras versiones de Docker usaban **LXC** por debajo.

**Puente →** "Con esta historia en mente, definamos qué es realmente un contenedor."

---

## 15 · Un contenedor es un proceso aislado · `1:15 · acumulado 16:30` ⭐ LA MÁS IMPORTANTE

**En una frase:** un contenedor es **un proceso normal de Linux** con una vista restringida del sistema. No es una mini-VM.

**Dilo así:**
> (Lee la definición despacio.) "La palabra clave es **proceso**. Si ejecutan `ps aux` en el host mientras corre un contenedor, van a **ver su proceso**, como cualquier otro. Desde dentro del contenedor, en cambio, solo se ven sus propios procesos. Cada contenedor tiene su propia vista de procesos, de archivos y de red, y opcionalmente límites de recursos. Todo esto lo da el **kernel**. No hay sistema operativo invitado."

**Feynman:**
Imagina un actor en un set de cine. Cree que está en una calle de París: ve edificios, gente y tráfico. Pero está en un estudio en Hollywood, y el equipo técnico, desde fuera, lo ve todo. El contenedor es el actor: un proceso real, en una máquina real, con una **escenografía** (namespaces) que le hace creer que está solo. Y con un **presupuesto** (cgroups) que limita lo que puede gastar.

**Consecuencia que debes dominar:** como comparten kernel, **un contenedor Linux necesita un kernel Linux**.

**Si te preguntan "¿y en Mac o Windows?":** Docker Desktop ejecuta por debajo una **VM Linux ligera**, y los contenedores corren dentro de ella.

**Puente →** "Las dos piezas del kernel que hacen esto posible son namespaces y cgroups. Empecemos por la que crea la ilusión de estar solo."

---

## 16 · Namespaces: aislamiento · `1:30 · acumulado 18:00`

**En una frase:** namespaces = qué puede **ver** un proceso.

**Dilo así:**
> "Un namespace envuelve un recurso global del sistema para que los procesos de dentro vean su **propia copia**. Tres importantes:
> **PID:** cada contenedor tiene su propio árbol de procesos y su propio PID 1.
> **NET:** cada contenedor tiene su IP y sus puertos. Por eso dos contenedores pueden escuchar los dos en el puerto 8000 sin pelearse.
> **MNT:** cada uno ve su propio sistema de archivos. Es el chroot de 1979, pero bien hecho."
> (Clic en el ejemplo.) "Dos contenedores, los dos creen ser el PID 1, con hostnames distintos. Desde el host son procesos normales con números normales."

**Feynman:**
- **Namespace = unas gafas especiales.** Cada contenedor lleva unas gafas que solo le dejan ver lo suyo: sus procesos, su red, sus archivos. El mundo real sigue ahí; él simplemente no lo ve.
- **El PID 1:** en un edificio, cada apartamento tiene su "habitación 1". Dentro del apartamento A, "la 1" es una; dentro del B, otra. Desde la portería, cada habitación tiene un número único del edificio. Los PIDs funcionan igual: son **relativos** a cada namespace.
- **La tabla, en lenguaje simple:** PID = qué procesos ves · NET = qué red ves · MNT = qué archivos ves · UTS = cómo te llamas (hostname) · IPC = con quién compartes memoria · USER = quién eres (usuarios).

**Dato que vas a usar en la demo:** uvicorn imprime `Started server process [1]`. **Es el PID 1 del namespace.**

**Para curiosos (si preguntan cómo probarlo sin Docker):**
```bash
sudo unshare --uts --pid --fork --mount-proc bash
hostname prueba   # cambia el hostname solo "dentro"
ps                # verás muy pocos procesos, empezando por el 1
```

**Puente →** "Los namespaces controlan qué ve un proceso. Pero no impiden que se coma toda la memoria. Para eso están los cgroups."

---

## 17 · Cgroups: control de recursos · `1:15 · acumulado 19:15`

**En una frase:** cgroups = cuánto puede **usar** un proceso.

**Dilo así:**
> "Los *control groups* agrupan procesos y les ponen límites y contabilidad: CPU, memoria, disco, número de procesos. En el ejemplo, ilustrativo, el contenedor A puede usar hasta 2 cores y 2 GB, y el B, 1 core y 512 MB. Si B intenta pasar de 512 MB, el kernel lo frena, y si insiste, el *OOM killer* termina el proceso. Los flags `--cpus` y `--memory` de Docker son simplemente una forma cómoda de escribir en los cgroups."

**Feynman:**
- **Cgroups = el plan de datos del celular.** Puedes usar lo que quieras *hasta tu límite*. Y la operadora lleva la cuenta de cuánto consumiste: eso es la **contabilidad**, la que usan `docker stats` y Kubernetes para saber cuánto gasta cada contenedor.
- **OOM killer** (*Out Of Memory*): cuando un proceso supera su límite de memoria, el kernel lo termina para proteger a los demás. Es el portero que saca al que no respeta el aforo.
- Sin cgroups, un contenedor aislado podría dejar **sin memoria a todos los vecinos**: con las gafas puestas, pero comiéndose toda la nevera.

**Si te preguntan:** hoy la mayoría de distribuciones usa **cgroups v2**, una jerarquía unificada.

**La dupla, dila mirando al público:** "**Namespaces: qué ves. Cgroups: cuánto usas.**"

**Puente →** "Ya sabemos cómo se aísla un proceso. Ahora, ¿qué metemos dentro de la caja?"

---

## 18 · ¿Qué lleva realmente un contenedor? · `0:45 · acumulado 20:00`

**En una frase:** lleva todo lo que la app necesita… **menos el kernel**.

**Dilo así:**
> "Sí incluye: la app, sus dependencias, las librerías del sistema, un árbol de archivos (`/bin`, `/etc`) y configuración: variables, comando de arranque, puertos. **No** incluye un kernel propio. Una imagen 'ubuntu' no trae el kernel de Ubuntu; trae sus herramientas y librerías."
> (Clic.) "Y una distinción clave: la **imagen** es la plantilla inmutable, como una **clase**. El **contenedor** es la instancia en ejecución, como un **objeto**. De una imagen se lanzan muchos contenedores."

**Feynman:**
- **Imagen vs. contenedor = molde vs. galleta.** Con un molde haces cien galletas; cada galleta puede decorarse distinto (su capa escribible), pero el molde no cambia. Para un público de programadores: **clase y objeto**.
- **"Espacio de usuario"** es todo lo que NO es el kernel: tus programas, librerías y archivos. El contenedor empaqueta el espacio de usuario; el kernel lo pone el host.

**Si te preguntan por gVisor o Kata Containers:** son excepciones que añaden una capa extra de aislamiento (un kernel en espacio de usuario o una micro-VM). No hace falta entrar ahí.

**Puente →** "Si comparten kernel, ¿en qué se diferencian exactamente de una VM? Pongámoslos lado a lado."

---

## 19 · Contenedores vs. máquinas virtuales · `1:15 · acumulado 21:15`

**En una frase:** no son rivales. Cada uno tiene su sitio y, de hecho, se combinan.

**Dilo así (tres filas clave de la tabla):**
> "**Aislamiento:** ojo, los contenedores **no** son 'más seguros'. La frontera de una VM es el hipervisor, que es pequeña y estricta. La de un contenedor es todo el kernel compartido, que es mucho más grande. Por eso el aislamiento de un contenedor es, en general, **más débil**, y se refuerza con otras capas.
> **Arranque:** una VM arranca un sistema operativo; un contenedor arranca un proceso. Suele ser mucho más rápido.
> **Portabilidad:** las imágenes son ligeras, pero un contenedor Linux necesita un kernel Linux y la arquitectura correcta: amd64 o arm64."
> "Y lo más importante: en la nube, **la mayoría de los contenedores corren dentro de VMs**."

**Feynman:**
- **La seguridad, con el edificio:** entre dos casas hay un terreno de por medio (el hipervisor); entre dos apartamentos solo hay una pared (el kernel compartido). Si alguien rompe esa pared, llega al vecino.
- **Las capas de refuerzo que se mencionan** (por si preguntan): *capabilities* (quitarle "superpoderes" a root), *seccomp* (lista de llamadas al kernel permitidas), AppArmor/SELinux (reglas de qué puede tocar) y ejecutar como **usuario no root**.
- **Arquitectura (amd64 vs. arm64):** una imagen compilada para el procesador de un PC no corre directamente en un Mac con chip M. Para eso existen las imágenes **multi-arquitectura**.

**⚠️ No des cifras de arranque** ("milisegundos vs. minutos"): dependen de la imagen y del hardware.

**Pregunta opcional:** "¿Alguien corre contenedores dentro de VMs?" Casi todos los que usan la nube, aunque no lo sepan.

**Puente →** "Hablamos mucho de 'imágenes'. Veamos cómo están construidas por dentro."

---

## 20 · Las imágenes: empaquetando el entorno · `1:00 · acumulado 22:15`

**En una frase:** una imagen es una pila de **capas de solo lectura**, y por eso es eficiente.

**Dilo así (construye la pila de abajo arriba):**
> "Imagen base, Debian slim. Encima, el runtime de Python. Encima, las dependencias. Encima, mi código. Cada capa es un conjunto de cambios en archivos, **de solo lectura**. Al arrancar un contenedor se añade una capa fina **de escritura** encima, la dorada punteada. Si el proceso modifica un archivo, primero lo copia a esa capa: eso es **copy-on-write**. Y al borrar el contenedor, esa capa desaparece."

**Feynman:**
- **Capas = láminas transparentes apiladas** (como los acetatos de un retroproyector). Miras desde arriba y ves la imagen completa, pero cada lámina es independiente.
- **Copy-on-write = escribir en un post-it encima del libro.** No rayas el libro (la imagen): pegas una nota encima (la capa del contenedor). Si tiras las notas, el libro sigue intacto.
- **Caché:** si solo cambiaste tu código, Docker no rehace las láminas de abajo; reutiliza las que ya tenía. Por eso **el orden del Dockerfile importa** (diap. 24).
- **Reutilización:** si diez imágenes usan la misma base, esa lámina se descarga y se guarda **una sola vez**.

**Conexión que debes hacer:** "Si la capa de escritura desaparece al borrar el contenedor, ¿dónde guardo los datos de una base de datos?" → **volúmenes** (diap. 27).

**Puente →** "Con todo esto ya podemos ver el ciclo completo: del código a algo que se ejecuta."

---

## 21 · Del código a la ejecución · `0:45 · acumulado 23:00`

**En una frase:** se construye **una vez** y se ejecuta en cualquier host compatible.

**Dilo así (rápido, una frase por paso; la fila de abajo va de derecha a izquierda):**
> "Código, Dockerfile (la receta), `docker build`, **imagen**. La subo a un **registry** con `docker push`; otro host hace `pull`; `docker run` crea el contenedor, y queda corriendo como procesos aislados sobre el kernel."
> "El artefacto central es la **imagen**: es literalmente la caja que viaja de barco en barco."

**Feynman:**
- **Registry = la biblioteca o tienda de apps de las imágenes**: Docker Hub, GitHub Container Registry, Amazon ECR, Harbor. Es el "puerto de intercambio".
- **"Host compatible"** quiere decir: mismo tipo de kernel (Linux) y misma arquitectura, o una imagen multi-arquitectura.

**Puente →** "Este flujo existía en piezas antes de 2013. Lo que cambió fue que alguien lo hizo trivial de usar."

---

# Bloque V · Docker en práctica (23:00 → 32:00)

## 22 · 2013: Docker democratiza los contenedores · `0:45 · acumulado 23:45`

**En una frase:** Docker aportó **experiencia de desarrollador y distribución**, no el aislamiento.

**Dilo así:**
> "dotCloud era una empresa de plataforma como servicio que ya usaba contenedores por dentro. En marzo de 2013, Solomon Hykes presentó Docker en una charla relámpago de **5 minutos** en PyCon: 'The future of Linux Containers'. El video está en YouTube y dura menos que esta diapositiva. Ese mismo mes se publicó como código abierto, y en octubre la empresa se renombró Docker, Inc."
> "¿Qué aportó? Un **formato de imagen** portable, el **Dockerfile** como receta reproducible, una **CLI** simple y un **registro público** para compartir. Lo que antes requería ser experto en LXC pasó a ser `docker run`."

**Feynman, el paralelo que cierra el círculo:** McLean no inventó la caja; inventó el **sistema** que la hizo práctica. Docker no inventó el aislamiento; inventó el **sistema** que lo hizo práctico.

**Puente →** "¿Y qué hay realmente detrás del comando `docker`?"

---

## 23 · ¿Qué componentes forman Docker? · `1:00 · acumulado 24:45`

**En una frase:** "Docker" no es un programa, es una **pila de piezas**: CLI → dockerd → containerd → runc → kernel.

**Dilo así (de arriba abajo):**
> "El comando `docker` es solo un **cliente**: habla por una API con el **daemon**, `dockerd`, que gestiona imágenes, redes, volúmenes y builds. El daemon delega en **containerd**, que maneja el ciclo de vida de los contenedores. Y containerd llama a **runc**, que habla con el kernel, crea los namespaces y cgroups, arranca el proceso… y se aparta."

**Feynman, la cadena como un restaurante:**
- **CLI** = el cliente que hace el pedido.
- **dockerd** = el mesero que toma el pedido y coordina.
- **containerd** = el jefe de cocina que organiza qué se cocina y cuándo.
- **runc** = el cocinero que prepara el plato y lo entrega. No se queda en la mesa.
- **Kernel** = la cocina misma: los fogones donde todo ocurre de verdad.

**Historia (columna derecha):** 2013, Docker usaba LXC · 2014, Docker 0.9 crea su propia libcontainer · 2015, libcontainer se convierte en runc y se dona a la OCI · 2017, containerd se dona a la CNCF. Docker pasó de bloque monolítico a piezas estándar reutilizables.

**Dato curioso:** los contenedores no son "hijos" de tu terminal. Si la cierras, siguen corriendo.

**Puente →** "Basta de arquitectura. Escribamos nuestra primera receta."

---

## 24 · Una receta para construir nuestra aplicación · `1:00 · acumulado 25:45`

**En una frase:** un Dockerfile es la receta del entorno, y **el orden de las líneas importa**.

**Dilo así (una instrucción por clic):**
> "`FROM python:3.12-slim`: partimos de una imagen oficial con Python. Fijar la versión, `3.12`, es clave para la reproducibilidad; eviten `latest`.
> `WORKDIR /app`: todo ocurre en `/app`.
> Ahora el **truco**: primero copio **solo** `requirements.txt` e instalo dependencias; **después** copio el resto del código. ¿Por qué? Si solo cambio mi código, Docker reutiliza la capa de `pip install`, que es la lenta.
> `EXPOSE 8000`: es **documentación**. No abre ningún puerto; eso lo hace `-p` al ejecutar.
> `CMD`: el proceso principal. Cuando ese proceso termina, el contenedor termina."

**Feynman:**
- **El truco de los dos COPY:** es como hacer la lista del mercado. Los ingredientes básicos (dependencias) cambian poco; el plato del día (tu código) cambia siempre. Si cada vez que cambias el plato del día vuelves a comprar **todo** el mercado, pierdes horas. Separándolos, solo rehaces lo que cambió.
- **`EXPOSE` vs. `-p`:** `EXPOSE` es el cartel de "aquí atendemos por la ventanilla 8000". `-p` es abrir de verdad la ventanilla hacia la calle.
- **`CMD` = el alma del contenedor:** el contenedor vive mientras ese proceso vive.

**Puente →** "Ya tenemos la receta. Ahora, a cocinar."

---

## 25 · Construyendo nuestra imagen · `0:45 · acumulado 26:30`

**En una frase:** `docker build` ejecuta la receta, y en el segundo build verás la caché en acción.

**Dilo así:**
> "`-t my-app:1.0`: nombre y **tag**, que es la versión. El punto final es el **contexto de build**: la carpeta que se envía al builder."
> (Clic en la salida.) "Segundo build, tras cambiar solo el código: los pasos 2, 3 y 4 dicen **CACHED**. Solo se rehace el último `COPY`. Esto es exactamente lo que justificaba el orden del Dockerfile."

**Feynman:**
- **Contexto de build = la caja de ingredientes que le pasas al cocinero.** Todo lo que haya en esa carpeta viaja. Por eso existe `.dockerignore`: para no mandar `.git`, `node_modules` o `.venv`, que son peso muerto.
- **Tag = la versión impresa en la etiqueta de la caja.** Sin tag, Docker pone `latest`, que **no significa "la más nueva"**: es solo el nombre por defecto. Es una trampa común.

**Si alguien nota que su salida se ve distinta:** sin BuildKit/buildx el formato cambia ("Using cache"), pero el comportamiento es el mismo. La salida en pantalla está simplificada.

**Puente →** "Una imagen no hace nada por sí sola. Hay que ejecutarla."

---

## 26 · Ejecutando nuestra aplicación · `0:45 · acumulado 27:15`

**En una frase:** `docker run` crea el contenedor, y `-p` conecta un puerto del host con uno del contenedor.

**Dilo así (línea por línea):**
> "`-d`: en segundo plano; sin esto, la terminal se queda pegada a la salida.
> `--name`: un nombre legible; si no lo das, Docker inventa uno, tipo `quirky_turing`.
> `-p 8000:8000`: **host:contenedor**. Podría poner `-p 9000:8000` y entrar por el 9000.
> Y la imagen."
> "Para operarlo: `docker ps` lista, `docker logs` muestra la salida, `docker stop` lo detiene. Ojo: `stop` **no borra**; para borrar es `docker rm`."

**Feynman:**
**Port mapping = la recepción de un edificio.** El contenedor tiene su propia red (su namespace NET), como un apartamento con su propio teléfono interno. Desde la calle nadie puede marcar ese número. `-p 8000:8000` le dice a la recepción: "las llamadas que lleguen a la línea 8000 del edificio pásalas a la extensión 8000 del apartamento".

**Puente →** "Un contenedor solo es poco útil. Necesita hablar con otros y guardar datos que sobrevivan."

---

## 27 · Los contenedores necesitan comunicarse y persistir datos · `0:45 · acumulado 28:00`

**En una frase:** **volúmenes** para que los datos sobrevivan y **redes** para que los contenedores se encuentren por nombre.

**Dilo así:**
> "¿Se acuerdan de la capa de escritura? Al borrar un contenedor, sus cambios se pierden. Una base de datos no puede vivir así. Por eso existen los **volúmenes**: almacenamiento gestionado por Docker, independiente del contenedor. Borro y recreo `db`, y `pgdata` sigue ahí.
> Los **bind mounts** montan una carpeta concreta de mi máquina: perfectos en desarrollo, porque edito en mi editor y el contenedor lo ve al instante.
> Y las **redes**: en una red definida por el usuario, la API encuentra la base de datos **por su nombre**, `db`, gracias a un DNS interno. Nada de IPs."

**Feynman:**
- **Volumen = un depósito alquilado fuera del apartamento.** Si te mudas (borras el contenedor), tus cosas siguen en el depósito y el próximo inquilino las puede usar.
- **Bind mount = una puerta directa entre tu casa y el apartamento:** lo que cambias en tu casa aparece al instante allá.
- **DNS interno = la guía telefónica del edificio.** No necesitas saber en qué piso vive `db`; preguntas por el nombre y la guía te conecta.

**Puente →** "Suficiente teoría. Vamos a hacerlo de verdad."

---

## 28 · DEMO · De una aplicación local a un contenedor · `3:00 · acumulado 31:00` 🎬

**En una frase:** todo lo que vimos, en vivo y en menos de 3 minutos.

### Antes de la charla (obligatorio, el mismo día)

- [ ] `docker pull python:3.12-slim`, para no depender de la wifi del evento.
- [ ] Ejecutar `demo/run-demo.sh` completo en **esta** máquina y **esta** red.
- [ ] Puerto 8000 libre. Si no: `PORT=8001 ./run-demo.sh` o `-p 8001:8000`.
- [ ] Terminal abierta en `demo/`, con fuente ≥ 20 pt y fondo oscuro.
- [ ] `demo/fallback/demo-transcript.txt` abierto en otra pestaña.

### Guion en vivo

1. **Estructura y `main.py`.** Señala `host="0.0.0.0"`:
   > "Esta línea es el error número uno de quien empieza. Si la app escucha en `127.0.0.1`, solo acepta conexiones desde **dentro** del contenedor, y el `-p` no podrá alcanzarla."
2. **`cat Dockerfile`:** "Es el mismo de la diapositiva 24."
3. **`docker build -t demo-api:1.0 .`:** comenta las capas mientras corre. Si ya estaba construida, señala el CACHED.
4. **`docker run -d --name demo-api -p 8000:8000 demo-api:1.0`** y luego **`docker ps`**.
5. **`curl http://localhost:8000`** → `{"message":"Hello from a container!"}`. Pausa: este es el momento.
6. **Extra si hay tiempo:** `docker logs demo-api` → `Started server process [1]`.
   > "¡PID 1! El namespace de la diapositiva 16, en vivo."
7. **Limpieza:** `docker stop demo-api && docker rm demo-api`.

**Feynman, `0.0.0.0` vs. `127.0.0.1`:**
`127.0.0.1` es hablar **solo dentro de tu habitación**: nadie de fuera te oye. `0.0.0.0` es abrir la puerta y atender a **cualquiera** que llegue por cualquier entrada. Dentro de un contenedor, "tu habitación" es el contenedor, y la recepción del edificio (`-p`) está fuera.

### Si algo falla

No depures en vivo más de **20 segundos**. Di: "Por eso siempre hay un plan B", avanza el fragmento de la diapositiva o abre `demo-transcript.txt`, que es la salida real grabada.

**Puente →** "Nuestra API es muy feliz sola. Pero las aplicaciones reales casi nunca están solas."

---

## 29 · ¿Y cuando nuestra aplicación tiene varios servicios? · `1:00 · acumulado 32:00`

**En una frase:** **Compose** describe toda la aplicación en un archivo y la levanta con un comando.

**Dilo así (por fragmentos del YAML):**
> "Con varios servicios, encadenar `docker run` a mano es frágil. Compose lo describe todo en un archivo y lo levanta con `docker compose up`.
> `api` se construye desde nuestro Dockerfile y publica el 8000. `depends_on` arranca `db` primero. `db` es Postgres 16 configurado con variables. Y un volumen para los datos.
> Y la red sale gratis: desde la API, el servidor de base de datos se llama literalmente `db`."

**Dos advertencias honestas (dilas, te dan credibilidad):**
1. `depends_on` solo garantiza el **orden de arranque**, no que Postgres esté **listo**. Para eso: `healthcheck` en `db` y `condition: service_healthy`.
2. `POSTGRES_PASSWORD: example` vale para una demo, **nunca** en producción. Usa secretos.

**Feynman:**
- **Compose = la partitura de una orquesta.** En vez de darle instrucciones a cada músico por separado, escribes una partitura y todos tocan juntos con un solo gesto (`up`).
- **`depends_on` vs. healthcheck:** `depends_on` es decir "que el baterista entre primero al escenario". El healthcheck es esperar a que el baterista haya **afinado** antes de empezar. Entrar no es estar listo.

**Puente →** "Compose es perfecto para una máquina. ¿Y si necesitamos cien?"

---

# Bloque VI · Más allá de Docker (32:00 → 36:00)

## 30 · Un contenedor es sencillo. Miles son otro problema · `0:45 · acumulado 32:45`

**En una frase:** a escala, alguien tiene que decidir, reparar y repartir **automáticamente**.

**Dilo así:**
> "Un contenedor en mi laptop: trivial. Cientos de servicios con varias réplicas en decenas de servidores: imposible a mano. Miren: el nodo 2 se cae y sus contenedores **reaparecen** en el nodo 3. Nadie lo hizo a mano. Cinco preguntas: ¿**dónde** corre cada uno? ¿**cuántas** copias? ¿**quién** los repara? ¿cómo **crecer**? ¿cómo **repartir** el tráfico?"

**Feynman, las 5 palabras con la terminal portuaria:**
- **Scheduling** = decidir en qué barco va cada caja.
- **Replicación** = asegurar que siempre haya N cajas de cada tipo.
- **Recuperación** = si un barco se hunde, reenviar sus cajas en otro.
- **Escalado** = en temporada alta, más barcos; en temporada baja, menos.
- **Balanceo** = repartir el trabajo entre las grúas para que ninguna se sature.

**Puente →** "La respuesta que se impuso en la industria tiene nombre griego: timonel."

---

## 31 · Kubernetes: orquestando contenedores · `1:15 · acumulado 34:00`

**En una frase:** en Kubernetes no dices *haz esto*; dices *quiero esto*, y el sistema converge.

**Dilo así:**
> "Kubernetes significa 'timonel' en griego. Google lo presentó en junio de 2014, inspirado en sus sistemas internos como Borg; en 2015 llegó la versión 1.0 y se entregó a la recién creada CNCF.
> Un **clúster** es un conjunto de máquinas. El **Control Plane** es el cerebro: guarda el estado deseado, decide dónde va cada cosa y corrige las diferencias. Los **nodos** hacen el trabajo.
> Tres objetos: el **Pod**, la unidad mínima, uno o más contenedores que comparten red. El **Deployment**: 'quiero 3 réplicas de esta imagen', y Kubernetes lo mantiene. Y el **Service**: una dirección estable delante de Pods que van y vienen."

**Feynman:**
- **Declarativo = un termostato.** No le dices al aire acondicionado "enciéndete 10 minutos": le dices "quiero 22 °C", y él solo se enciende y se apaga para mantenerlo. Kubernetes hace lo mismo con "quiero 3 réplicas": si una muere, crea otra.
- **Las piezas del cerebro:**
  - **API server** = la recepción por donde entra todo.
  - **etcd** = la libreta donde se anota el estado deseado.
  - **scheduler** = quien decide en qué nodo va cada Pod.
  - **controllers** = los vigilantes que comparan "lo que hay" con "lo que se pidió" y corrigen.
- **kubelet** = el capataz de cada nodo: recibe órdenes y le pide al runtime que arranque los contenedores.
- **Pod = una vaina con guisantes:** varios contenedores que viajan y viven juntos y comparten red.
- **Service = el número fijo de un call center.** Los agentes (Pods) cambian, pero tú siempre llamas al mismo número.

**Si te preguntan "¿Kubernetes ya no usa Docker?":** desde la 1.24 (2022) se eliminó *dockershim*. Kubernetes habla con runtimes compatibles con **CRI**, como containerd o CRI-O. Las imágenes hechas con `docker build` funcionan igual porque son **OCI**. → Te lleva a la siguiente diapositiva.

**Puente →** "¿Por qué una imagen hecha con una herramienta se ejecuta en otra? Por lo mismo que una caja de una naviera cabe en un tren de otra empresa: un estándar."

---

## 32 · La estandarización del software · `1:00 · acumulado 35:00`

**En una frase:** la OCI es al software lo que la ISO de 1961 fue a la caja de acero.

**Dilo así:**
> "Con el éxito de Docker aparecieron formatos alternativos, y existía el riesgo de repetir la historia naval: cada empresa con su caja. El 22 de junio de 2015 se creó la **Open Container Initiative**, bajo la Linux Foundation, impulsada por Docker, CoreOS y otros. Tres especificaciones:
> **Image Spec:** qué es una imagen.
> **Runtime Spec:** cómo se ejecuta.
> **Distribution Spec:** cómo se sube y se descarga de un registry.
> Gracias a esto, una imagen hecha con Docker corre en Podman, en containerd o en Kubernetes."
> (Clic al paralelo.) "**ISO 1961, OCI 2015.** La caja de McLean cambió el mundo cuando todos acordaron sus medidas. La imagen de Docker cambió la industria cuando todos acordaron su formato."

**Feynman:**
Las tres specs son **las tres preguntas de cualquier caja estándar**:
- **Image** = ¿cómo está construida la caja? (medidas, etiquetas, contenido)
- **Runtime** = ¿cómo se abre y se usa? (qué hace la grúa al recibirla)
- **Distribution** = ¿cómo se envía y se recibe? (las reglas del puerto de intercambio)

Es como el **USB**: da igual la marca del aparato o del computador, porque todos siguen la misma especificación.

**Puente →** "Con el estándar en su sitio, el ecosistema pudo especializarse. Veamos quién hace qué hoy."

---

## 33 · El ecosistema actual · `1:00 · acumulado 36:00`

**En una frase:** son **capas** de la misma pila, no competidores. "Docker vs. Kubernetes" es una comparación mal planteada.

**Dilo así:**
> "Lean la columna izquierda: cada fila es una **responsabilidad**, no una marca. Kubernetes: el kubelet habla por **CRI** con containerd o CRI-O, que delegan en **runc**. Docker: CLI, dockerd, containerd, runc, como vimos en la 23. Podman: sin daemon central, con un pequeño monitor por contenedor y un runtime OCI. Y todo termina en el mismo sitio: el **kernel Linux** con namespaces y cgroups, donde empezamos el bloque IV."

**Feynman:**
- **CRI = el enchufe entre Kubernetes y el runtime.** Kubernetes no quiere casarse con nadie, así que define un enchufe estándar, y cualquier runtime que encaje sirve.
- **Daemon** = un programa que corre siempre en segundo plano, esperando órdenes. Docker tiene uno central (`dockerd`). **Podman no**: cada contenedor tiene su propio monitorcito (`conmon`). Es como tener un conserje central o que cada apartamento tenga su propio timbre.
- **runc / crun** = el cocinero de la diap. 23. Distintos cocineros, la misma receta estándar (OCI).

**Puente →** "Entonces, ¿debemos meterlo todo en contenedores?"

---

# Bloque VII · Conclusión (36:00 → 40:00)

## 34 · ¿Cuándo tiene sentido utilizar contenedores? · `0:45 · acumulado 36:45`

**En una frase:** los contenedores son una herramienta de empaquetado y aislamiento, **no un objetivo en sí mismos**.

**Dilo así:**
> "Seis escenarios donde brillan: desarrollo local (levantar Postgres en segundos sin instalarlo), CI/CD, microservicios, entornos reproducibles, nube y sistemas distribuidos."
> (Añade un ejemplo tuyo si lo tienes: "En mi equipo, el onboarding pasó de un día a un `docker compose up`".)
> (Clic en el recuadro de advertencia; dedícale tiempo:) "Pero no siempre son la mejor opción. Si necesitas otro kernel o módulos de kernel propios: VM. Si ejecutas código no confiable de distintos clientes: el kernel compartido puede no bastar. Y si tienes un script sencillo en un solo servidor, Kubernetes no te va a ganar nada: los contenedores **añaden** capas que hay que operar, monitorizar y asegurar."

**Feynman:** no usas un camión de 18 ruedas para llevar una pizza. El contenedor es buenísimo para mover mucho, muchas veces, entre muchos sitios. Para algo pequeño y quieto, puede ser pura complejidad.

**Pregunta opcional:** "¿Qué no meterían nunca en un contenedor?"

**Puente →** "Volvamos al principio, al muelle de Nueva Jersey, para cerrar el círculo."

---

## 35 · No se trata solamente de empaquetar aplicaciones · `1:15 · acumulado 38:00` ⭐ CIERRE

**En una frase:** abstracción, aislamiento, portabilidad y estandarización, en el puerto y en el software.

**Dilo así (cada principio con su doble lectura):**
> "**Abstracción:** al barco no le importa qué hay en la caja; al servidor no le importa en qué lenguaje está la app.
> **Aislamiento:** la carga va protegida en su caja; los procesos, en sus namespaces y cgroups.
> **Portabilidad:** barco, tren, camión. Laptop, servidor, nube.
> **Estandarización:** ISO para el acero, OCI para el software."
> "¿Se acuerdan de la pregunta del principio: cómo funciona la misma app en mi laptop, en un servidor y en AWS? Porque viaja **con su entorno**, dentro de una unidad estándar que todos los 'puertos' saben manejar."
> (Pausa. Mira al público, no a la pantalla. Despacio:)
> "**La innovación no estaba solamente en la caja. Estaba en conseguir que todo el sistema pudiera trabajar con ella.**"

**Tip:** esta es la frase que la gente se lleva a casa. Ensáyala hasta decirla sin pensar.

**Puente →** "Muchas gracias. Ahora, lo mejor: sus preguntas."

---

## 36 · Preguntas y discusión · `2:00 · acumulado 40:00`

**Dilo así:**
> "Gracias de nuevo a CNCF Medellín. Por cierto, el fondo es una terminal en **Houston**, el puerto al que llegó el *Ideal X* en 1956. Si después quieren seguir hablando, estoy en Instagram como @dres.dev. ¿Preguntas?"

**Si nadie pregunta, lanza una:** "¿Qué otra industria creen que se transformó gracias a un estándar?" (USB, HTTP, los enchufes, el ancho de vía de los trenes…)

---

# Banco de preguntas difíciles (con respuesta corta)

Practícalas en voz alta. La regla es responder en **menos de 30 segundos** y, si no sabes, decirlo: "No lo sé con certeza; te lo confirmo por Instagram".

| Pregunta | Respuesta corta |
|---|---|
| ¿Docker en Mac o Windows? | Docker Desktop corre una VM Linux ligera; los contenedores Linux necesitan un kernel Linux. |
| ¿Son seguros los contenedores? | Aíslan, pero comparten kernel: menos aislamiento que una VM. Usa usuarios no root, imágenes mínimas, escaneo de vulnerabilidades y no metas secretos en la imagen. |
| ¿Docker o Podman? | Ambos construyen y ejecutan imágenes OCI. Podman no usa daemon y su CLI es compatible. Para empezar, cualquiera vale. |
| ¿Necesito Kubernetes? | Probablemente no al principio. Compose y una plataforma gestionada (Cloud Run, ECS…) cubren mucho. |
| ¿Un contenedor es una VM ligera? | No. Es un proceso con una vista restringida del sistema, sobre el kernel del host. No hay SO invitado. |
| ¿Puedo correr un contenedor Windows en Linux? | No directamente: los contenedores comparten el kernel del host, y un contenedor Windows necesita un kernel Windows. |
| ¿Qué es `latest`? | Un tag por defecto, no "la versión más nueva". Usa versiones explícitas. |
| ¿Por qué mi app no responde aunque hice `-p`? | Casi siempre la app escucha en `127.0.0.1` dentro del contenedor. Debe escuchar en `0.0.0.0`. |
| ¿Dónde se guardan los datos si borro el contenedor? | En la capa de escritura, que se borra con él. Por eso los datos van en volúmenes. |
| ¿Kubernetes dejó de soportar Docker? | Quitó *dockershim* (1.24, 2022) y usa runtimes CRI (containerd, CRI-O). Las imágenes de Docker funcionan igual porque son OCI. |
| ¿Qué diferencia hay entre containerd y runc? | containerd gestiona el ciclo de vida (imágenes, crear, parar); runc es el que habla con el kernel y arranca el proceso. |
| ¿Por qué el PID 1 es especial? | Es el primer proceso del namespace: si termina, el contenedor termina. También recibe las señales (`docker stop` le envía SIGTERM). |
| ¿Qué es la CNCF? | La Cloud Native Computing Foundation, parte de la Linux Foundation. Aloja proyectos como Kubernetes y containerd. |

---

# Autoevaluación (Feynman, paso 4)

Responde **sin mirar**, en voz alta y en una o dos frases. Si te trabas, vuelve a esa diapositiva.

1. ¿Por qué el cuello de botella del transporte estaba en los puertos y no en el mar? → diap. 5
2. ¿Cuál fue el verdadero aporte de McLean, si las cajas ya existían? → diap. 6
3. ¿Qué es un TEU y por qué importa la estandarización? → diap. 8
4. ¿En qué se diferencia una VM de un contenedor, usando la analogía del edificio? → diap. 12, 13, 19
5. Define "contenedor" en una frase sin decir "máquina virtual". → diap. 15
6. ¿Qué hace un namespace? Pon el ejemplo del PID 1. → diap. 16
7. ¿Qué hacen los cgroups y qué pasa si se supera el límite de memoria? → diap. 17
8. ¿Qué **no** lleva un contenedor? → diap. 18
9. ¿Por qué un contenedor no es "más seguro" que una VM? → diap. 19
10. Explica copy-on-write con el post-it. → diap. 20
11. ¿Por qué se copia `requirements.txt` antes que el resto del código? → diap. 24
12. ¿Qué hace `EXPOSE` y qué hace `-p`? → diap. 24, 26
13. ¿Por qué la app debe escuchar en `0.0.0.0`? → diap. 28
14. ¿Qué garantiza `depends_on` y qué no? → diap. 29
15. Explica el modelo declarativo de Kubernetes con el termostato. → diap. 31
16. ¿Cuáles son las tres especificaciones de la OCI? → diap. 32
17. Recorre la pila de Docker de la CLI al kernel. → diap. 23, 33
18. Di la frase final de memoria. → diap. 35

---

# Plan de ensayo

| Cuándo | Qué hacer |
|---|---|
| **Ensayo 1** (con este guion abierto) | Recorre las 36 diapositivas en voz alta. Marca dónde te trabas: esos son tus huecos Feynman. |
| **Estudio** | Repasa solo las secciones "Feynman" de tus huecos. Responde la autoevaluación. |
| **Ensayo 2** (solo con las notas, tecla S) | Cronometra. Compara con el mapa de tiempos. Ensaya la demo completa en la terminal. |
| **Ensayo 3** (sin notas) | Ensaya de pie, en voz alta, como si fuera real. Graba el audio y escúchalo una vez. |
| **El día de la charla** | Checklist de la demo (diap. 28), puerto libre, `docker pull` hecho, transcript abierto, pantalla completa (**F**). |

**Cifras pendientes de verificar en *The Box* antes de citarlas:** el viaje del *SS Warrior* (1954) y el coste de 5,83 USD/t frente a 0,16 USD/t. Las dos están solo en las notas, no en pantalla.
