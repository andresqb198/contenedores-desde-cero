<!-- .slide: class="cover no-kicker" data-block="I · Apertura" data-block-title="Apertura e introducción" data-background-image="assets/images/terminal-bremerhaven.jpg" data-background-opacity="0.16" data-background-size="cover" -->

<p class="cover-kicker">Una charla sobre cajas, kernels y estándares</p>

<h1>Contenedores<br>desde cero:<br><span class="accent">Empaquetando ideas.</span></h1>

<p class="subtitle">De los puertos marítimos a la infraestructura moderna de software.</p>

<div class="cover-art" aria-hidden="true">
  <svg width="560" height="597" viewBox="0 0 600 640" style="position:absolute;inset:0" fill="none" stroke-linecap="square">
    <g stroke="#94A3B8" stroke-width="6"><path d="M24 640V54M576 640V54M10 54h580"/></g>
    <g stroke="#CBD5E1" stroke-width="3"><path d="M24 120L80 54M576 120L520 54M24 230h552"/></g>
    <rect x="272" y="44" width="56" height="26" rx="3" fill="#4B84FA" stroke="none"/>
    <path d="M286 70v140M314 70v140" stroke="#94A3B8" stroke-width="2"/>
    <text x="40" y="34" fill="#64748B" font-family="JetBrains Mono" font-size="16" letter-spacing="2">$ docker run my-app:1.0</text>
  </svg>
  <div class="ctr" style="position:absolute;left:195px;top:196px"><span>my-app:1.0</span></div>
  <div class="yard" style="left:19px;right:auto;bottom:3px;align-items:center">
    <div class="tier"><div class="ctr blue"><span>nginx:1.27</span></div></div>
    <div class="tier"><div class="ctr green"><span>postgres:16</span></div><div class="ctr gray"><span>redis:7</span></div></div>
    <div class="tier"><div class="ctr gray"><span>python:3.12</span></div><div class="ctr blue"><span>node:22</span></div><div class="ctr"><span>api:2.3</span></div></div>
  </div>
</div>

<div class="meta">
  <div><b>Presentador</b><span>Andres Quintero Bedoya</span></div>
  <div><b>Evento</b><span>CNCF Medellín</span></div>
  <div><b>Fecha</b><span>5 de diciembre de 2026</span></div>
</div>

<p class="source">Fondo: terminal de contenedores de Bremerhaven. Foto: Carsten Steger, CC BY-SA 4.0, Wikimedia Commons. Ilustración de la grúa: original.</p>

Note:
**Objetivo:** abrir con energía y plantear el viaje de la charla: del puerto al kernel.

**Tiempo:** 0:45 · acumulado 0:45

- Saluda y agradece a la organización. No leas el título: deja que la imagen hable.
- La foto de fondo es una terminal real de hoy (Bremerhaven, Alemania). La grúa con contenedores que llevan nombres de imágenes (`nginx`, `postgres`, `my-app`) es el resumen visual de la charla: dos industrias, una misma idea.
- Promesa: "En 40 minutos vamos a ver por qué una caja de acero de 1956 y un proceso aislado en Linux resuelven, en el fondo, el mismo problema".
- Atajos útiles para ti: **S** notas, **T** índice de bloques, **O** vista general, **F** pantalla completa.

**Transición:** "Antes de empezar, dos líneas sobre mí y por qué me importa este tema".

---

## ¿Quién está detrás de esta charla?

<div class="cols c-40-60 middle" style="margin-top:70px">
  <div class="center">
    <img src="assets/images/andres-avatar.jpg" alt="Andres Quintero Bedoya" style="width:440px;height:440px;margin:0 auto;display:block;border-radius:50%;border:4px solid var(--orange);object-fit:cover">
  </div>
  <div class="legend" style="gap:22px">
    <div style="display:block"><span style="font-family:'Space Grotesk';font-size:56px;font-weight:700;line-height:1.05">Andres Quintero Bedoya</span></div>
    <div><span class="k orange">Rol</span><span style="font-size:28px">Software Engineer / AI Engineer</span></div>
    <div><span class="k orange">Empresa</span><span style="font-size:28px">EPAM</span></div>
    <div><span class="k orange">Organizador</span><span style="font-size:28px">GDG Medellín · CNCF Medellín</span></div>
    <div><span class="k orange">Investigación</span><span style="font-size:28px">AI Researcher · UdeA</span></div>
    <div><span class="k orange">Contacto</span><span class="mono" style="font-size:28px">IG @dres.dev</span></div>
  </div>
</div>

Note:
**Objetivo:** generar confianza y conexión, sin robar tiempo al contenido.

**Tiempo:** 0:45 · acumulado 1:30

- Preséntate en una o dos frases: Software Engineer / AI Engineer en EPAM, organizador de GDG Medellín y CNCF Medellín, e investigador en IA en la Universidad de Antioquia (UdeA). Menciona tu Instagram (@dres.dev) para quien quiera seguir la conversación.
- Lo más valioso aquí es una anécdota breve y real, contada de viva voz (no está en la diapositiva). Por ejemplo, la primera vez que un despliegue falló porque el servidor "no era igual" a tu máquina. Esa historia prepara la diapositiva 10.
- Evita leer el currículum: di una frase por fila como máximo.

**Transición:** "Y justamente de esa frustración nace la pregunta con la que quiero empezar".

**Pregunta opcional al público:** "¿Quién aquí ya ha usado Docker alguna vez? ¿Y quién lo ha usado sin saber muy bien qué pasa por debajo?" (te ayuda a calibrar el nivel).

---

## ¿Cómo conseguimos que algo funcione en cualquier lugar?

<p class="lead">¿Cómo es posible que una aplicación funcione en <strong>mi laptop</strong>, en un <strong>servidor local</strong> y en <strong>AWS</strong> sin tener que configurar todo desde cero?</p>

<div class="grid-3" style="margin-top:56px">
  <div class="card center fragment fade-up" data-fragment-index="1">
    <img class="icon" src="assets/icons/laptop.svg" alt="">
    <h3 style="margin-top:8px">Mi laptop</h3>
    <p class="mono xsmall">macOS · Windows · Linux</p>
    <div class="ctr" style="margin-top:22px"><span>mi-app:1.0</span></div>
  </div>
  <div class="card center fragment fade-up" data-fragment-index="2">
    <img class="icon" src="assets/icons/server.svg" alt="">
    <h3 style="margin-top:8px">Servidor local</h3>
    <p class="mono xsmall">Ubuntu · RHEL · Debian</p>
    <div class="ctr" style="margin-top:22px"><span>mi-app:1.0</span></div>
  </div>
  <div class="card center fragment fade-up" data-fragment-index="3">
    <img class="icon" src="assets/icons/cloud.svg" alt="">
    <h3 style="margin-top:8px">AWS</h3>
    <p class="mono xsmall">EC2 · ECS · EKS</p>
    <div class="ctr" style="margin-top:22px"><span>mi-app:1.0</span></div>
  </div>
</div>

<p class="takeaway blue-bar fragment" data-fragment-index="4">Misma aplicación, tres entornos distintos. ¿Qué tiene que viajar con ella?</p>

Note:
**Objetivo:** plantear el problema central de la charla como una pregunta abierta.

**Tiempo:** 1:30 · acumulado 3:00

- Lee la pregunta en voz alta y haz una pausa de dos o tres segundos. Es la pregunta que guía toda la charla.
- Avanza los tres entornos uno a uno. Cada uno tiene un sistema operativo, versiones de librerías y configuración distintos, y aun así queremos que la **misma** aplicación se comporte igual.
- Fíjate en que el contenedor azul (la aplicación) es idéntico en los tres: esa es la promesa de los contenedores. Pero no lo expliques todavía; deja la intriga.
- Plantea la idea clave: el problema no es solo *mover código*, es mover **todo lo que el código necesita** para ejecutarse.
- Adelanta el giro narrativo: "Para entender la respuesta, vamos a irnos 70 años atrás, a un muelle de Nueva Jersey".

**Transición:** "Este problema, mover algo entre entornos distintos sin rehacer el trabajo cada vez, no lo inventó el software. La industria naval lo sufrió durante siglos".

**Pregunta opcional:** "¿Cuántos han tenido que escribir un documento de 'pasos de instalación' de 20 líneas para que otro equipo pudiera ejecutar su proyecto?"

---

<!-- .slide: data-block="II · Historia marítima" data-block-title="La historia de los contenedores marítimos" -->

## Antes de los contenedores.

<div class="cols c-60-40">
  <div class="grid-2" style="gap:18px">
    <figure>
      <img src="assets/images/longshoremen-1906.jpg" alt="Estibadores moviendo cajas de madera con carretillas junto a un buque, 1906">
      <figcaption>Seattle, 1906: cajas movidas una a una con carretillas. Asahel Curtis / MOHAI, dominio público.</figcaption>
    </figure>
    <figure>
      <img src="assets/images/longshoremen-1925.jpg" alt="Estibadores cargando barriles y fardos en un muelle, hacia 1925">
      <figcaption>Seattle, c. 1925: barriles, fardos y sacos en el muelle. Webster &amp; Stevens / MOHAI, dominio público.</figcaption>
    </figure>
  </div>
  <div>
    <h3 class="orange">Carga fraccionada <span class="muted" style="font-weight:400">(break-bulk)</span></h3>
    <p style="font-size:26px">Cada bulto se manipulaba <strong>individualmente</strong>: se descargaba del camión, se apilaba en el muelle, se izaba con redes y se acomodaba a mano en la bodega.</p>
    <div class="row wrap" style="gap:12px;margin-top:20px">
      <span class="tag">Barriles</span><span class="tag">Cajas de madera</span><span class="tag">Sacos</span><span class="tag">Fardos</span><span class="tag">Carga manual</span><span class="tag orange">Estibadores</span>
    </div>
  </div>
</div>

<p class="source">Fotos: Museum of History and Industry (MOHAI), vía Wikimedia Commons, dominio público.</p>

Note:
**Objetivo:** que el público *vea* cómo era el transporte antes del contenedor.

**Tiempo:** 1:00 · acumulado 4:00

- Describe las fotos: son reales, del puerto de Seattle a principios del siglo XX. Cajas, barriles y fardos de formas distintas, movidos uno por uno.
- Concepto clave: **carga fraccionada** (*break-bulk*). Cada bulto era una unidad de manipulación: tamaño, peso y forma distintos.
- Para cargar un barco había que decidir dónde iba cada pieza, cómo amarrarla, cómo evitar que se aplastara. Era un rompecabezas manual, y se resolvía de nuevo en cada viaje.
- Los estibadores eran mano de obra muy especializada. El sistema funcionaba, pero era lento y caro.
- Paralelo sutil (no lo digas todavía): cada bulto distinto es como cada aplicación con su propio procedimiento de instalación.

**Transición:** "Y lo interesante es dónde estaba realmente el problema: no en el océano".

**Fuentes:**
- https://commons.wikimedia.org/wiki/File:Longshoremen_unloading_cargo_from_a_freighter_by_handtruck,_1906_(MOHAI_7221).jpg
- https://commons.wikimedia.org/wiki/File:Longshoremen_transferring_cargo_at_dockside,_ca_1925_(MOHAI_5529).jpg
- Levinson, M. (2006/2016). *The Box*, cap. 2. Princeton University Press.

---

## El verdadero cuello de botella estaba en los puertos.

<div class="grid-3" style="margin-top:10px">
  <div class="card fragment fade-up"><span class="num">01</span><h3>Tiempo de carga</h3><p>Días o semanas atracado mientras se cargaba bulto a bulto.</p></div>
  <div class="card fragment fade-up"><span class="num">02</span><h3>Mano de obra</h3><p>Cuadrillas grandes para cada barco, cada turno y cada muelle.</p></div>
  <div class="card fragment fade-up"><span class="num">03</span><h3>Daños</h3><p>Cada manipulación era una nueva oportunidad de romper algo.</p></div>
  <div class="card fragment fade-up"><span class="num">04</span><h3>Robos</h3><p>Mercancía expuesta en muelles y almacenes abiertos.</p></div>
  <div class="card fragment fade-up"><span class="num">05</span><h3>Manipulación distinta</h3><p>Cada tipo de bulto exigía su propio método y equipo.</p></div>
  <div class="card fragment fade-up"><span class="num">06</span><h3>Transbordos</h3><p>Camión → muelle → barco → muelle → tren: descargar y recargar en cada paso.</p></div>
</div>

<p class="takeaway fragment">El barco podía cruzar el océano más rápido de lo que el puerto podía cargarlo.</p>

<p class="source">Fuente: Levinson, M. <em>The Box</em> (Princeton University Press, 2.ª ed. 2016), cap. 2.</p>

Note:
**Objetivo:** mostrar que el problema era sistémico y estaba en los puntos de transferencia.

**Tiempo:** 1:15 · acumulado 5:15

- Recorre las seis tarjetas rápido, una frase por cada una. No te detengas en todas por igual: **tiempo** y **transbordos** son las importantes.
- La idea central: el coste no estaba en navegar, estaba en **cargar, descargar y transferir**. Levinson documenta que en la era de la carga fraccionada una parte enorme del coste total de un envío se iba en los puertos, no en el mar.
- Dato para profundizar (verifícalo en *The Box*, cap. 2, antes de citarlo con cifras): Levinson analiza un viaje de 1954 del carguero *SS Warrior* entre Brooklyn y Bremerhaven, con cientos de miles de bultos individuales y más días en puerto que en el mar.
- Cada vez que la carga cambiaba de modo de transporte (camión, barco, tren) había que manipularla de nuevo. Cada **interfaz** entre sistemas era cara.
- Lee la frase final despacio: es la primera "frase para recordar" de la charla.

**Transición:** "Un camionero de Carolina del Norte vivió este problema en carne propia, esperando en un muelle".

**Pregunta opcional:** "¿En software, dónde están nuestros 'puertos'? ¿Dónde perdemos más tiempo: escribiendo código o moviéndolo entre entornos?"

**Fuentes:**
- Levinson, M. *The Box: How the Shipping Container Made the World Smaller and the World Economy Bigger*. Princeton University Press. https://press.princeton.edu/books/paperback/9780691170817/the-box

---

## Una idea: separar la mercancía del vehículo.

<div class="cols c-40-60">
  <figure>
    <img src="assets/images/malcolm-mclean.jpg" alt="Malcolm McLean junto a una barandilla, con contenedores de Sea-Land y grúas al fondo" style="max-height:470px;object-fit:cover">
    <figcaption>Malcolm McLean en una terminal de Sea-Land, Nueva Jersey. Foto: Maersk Line, CC BY-SA 2.0, Wikimedia Commons.</figcaption>
  </figure>
  <div>
    <p style="font-size:26px;margin-bottom:24px">Empresario del <strong>transporte por carretera</strong>, no naviero. Veía el problema desde el camión que esperaba en el muelle.</p>
    <ul class="vtl">
      <li><b>1930s</b> Construye una empresa de camiones en Carolina del Norte.</li>
      <li class="fragment"><b>1937</b> Según su propio relato, pasa un día entero en un muelle de Nueva Jersey esperando que descarguen su camión bulto a bulto.</li>
      <li class="fragment"><b>1955</b> Compra la naviera Pan-Atlantic para probar su idea en el mar.</li>
      <li class="fragment hl"><b>1956</b> Zarpa el <em>Ideal X</em>.</li>
    </ul>
    <p class="fragment" style="font-family:'Space Grotesk';font-size:31px;font-weight:600;margin-top:10px;line-height:1.25">¿Y si se subiera al barco la <span class="orange">caja</span> del camión, sin tocar lo que va dentro?</p>
  </div>
</div>

<p class="source">Fuentes: Levinson, <em>The Box</em>, cap. 3; NC Dept. of Natural and Cultural Resources (2016); Smithsonian Magazine (2017).</p>

Note:
**Objetivo:** presentar a Malcolm McLean y su idea central: desacoplar la carga del vehículo.

**Tiempo:** 1:15 · acumulado 6:30

- McLean (su nombre de nacimiento se escribía *Malcom*) no venía del mundo naval sino del **transporte por carretera**. Eso es clave: veía el puerto como un cliente frustrado, desde fuera.
- La anécdota de 1937 es la que él mismo contaba: un día entero esperando en un muelle de Nueva Jersey a que su carga pasara del camión al barco. Preséntala como *su relato*: Levinson advierte que la historia se volvió casi una leyenda.
- La idea no era "una caja" (ya existían cajas y contenedores de distintos tipos antes de 1956). Su aporte fue pensar en el **sistema completo**: barcos, grúas, camiones y procesos diseñados alrededor de una unidad reutilizable.
- Insight técnico en lenguaje de ingeniería: **desacoplar** la carga del medio de transporte. La caja tiene una interfaz conocida; al barco no le importa qué hay dentro.
- No conviertas a McLean en un "genio solitario"; fue un emprendedor que asumió riesgos financieros enormes para probar el sistema.

**Transición:** "Y en abril de 1956 decidió probarlo de verdad".

**Fuentes:**
- https://commons.wikimedia.org/wiki/File:Malcolm_McLean_at_railing,_Port_Newark,_1957_(7312751706).jpg (Maersk Line, CC BY-SA 2.0)
- https://www.dncr.nc.gov/blog/2016/04/26/malcolm-mclean-containerization-innovator
- https://www.smithsonianmag.com/innovation/shipping-container-idea-before-time-180963730/
- Levinson, *The Box*, cap. 3.

---

## 26 de abril de 1956: comienza una revolución.

<figure style="margin:6px 0 10px">
  <img class="invert" src="assets/images/ideal-x-drawing.jpg" alt="Dibujo de perfil del buque Ideal X con contenedores sobre la cubierta" style="width:100%;opacity:.9">
  <figcaption>Ilustración de perfil del <em>Ideal X</em> (dibujo, no fotografía). Karsten Kunibert, dominio público, Wikimedia Commons.</figcaption>
</figure>

<div class="grid-4" style="margin-top:18px">
  <div class="stat fragment"><b>58</b><span>contenedores (cajas de remolque de aluminio)</span></div>
  <div class="stat fragment"><b>~35 ft</b><span>de largo cada uno</span></div>
  <div class="stat fragment"><b style="font-size:44px;line-height:1.1">Newark → Houston</b><span>Port Newark, Nueva Jersey, a Texas</span></div>
  <div class="stat fragment"><b>5 días</b><span>de travesía</span></div>
</div>

<p class="takeaway fragment">La mercancía dejó de depender del vehículo que la transportaba.</p>

<p class="source">Fuentes: M. Levinson, Smithsonian Magazine (2017); Levinson, <em>The Box</em>, cap. 3.</p>

Note:
**Objetivo:** fijar el hito histórico con datos concretos y verificables.

**Tiempo:** 1:15 · acumulado 7:45

- El 26 de abril de 1956, en Port Newark (Nueva Jersey), una grúa subió **58 cajas de remolque de aluminio** a la cubierta del *Ideal X*, un petrolero de la Segunda Guerra Mundial (tipo T2) adaptado con una cubierta reforzada. Cinco días después llegó a Houston, donde camiones esperaban para llevarse los contenedores.
- La imagen es un **dibujo** de perfil del barco, no una fotografía (las fotos de época suelen tener derechos de Maersk). Fíjate en las cajas sobre la cubierta: el barco seguía siendo un petrolero por debajo.
- Las cajas medían unos 35 pies, la longitud de los remolques de camión que McLean ya usaba. Todavía no eran las medidas estándar de hoy, y esto conecta con la siguiente diapositiva.
- Dato económico (Levinson, *The Box*, cap. 3): según las estimaciones de McLean, cargar un barco mediano de forma convencional costaba unos **5,83 dólares por tonelada** en 1956, frente a menos de **16 centavos** por tonelada con el *Ideal X*. Menciónalo como estimación de la época, no como medición moderna.
- Lee la frase final: es la tesis de la primera mitad de la charla.

**Transición:** "Pero un barco no hace una revolución. Si cada empresa usaba su propia caja, el problema solo cambiaba de forma".

**Fuentes:**
- https://www.smithsonianmag.com/innovation/shipping-container-idea-before-time-180963730/
- https://commons.wikimedia.org/wiki/File:Ideal_X.jpg
- Levinson, *The Box*, cap. 3.

---

## La verdadera revolución fue la estandarización.

<div class="cols c-55-45" style="margin-top:6px">
  <div>
    <div class="row" style="align-items:flex-end;gap:28px">
      <div><div class="ctr ft20" style="font-size:26px"><span>20 ft</span></div></div>
      <div class="stat"><b class="orange" style="font-size:52px">= 1 TEU</b><span>Twenty-foot Equivalent Unit</span></div>
    </div>
    <div class="row" style="align-items:flex-end;gap:28px;margin-top:26px">
      <div><div class="ctr blue ft40" style="font-size:26px"><span>40 ft</span></div></div>
    </div>
    <div class="stat" style="margin-top:12px"><b class="blue" style="font-size:52px">= 2 TEU</b><span>La unidad con la que hoy se mide la capacidad de barcos y puertos.</span></div>
  </div>
  <div>
    <div class="card accent-orange" style="margin-bottom:22px">
      <span class="num">1961 · ISO/TC 104</span>
      <h3>Comité técnico de contenedores de carga</h3>
      <p>Normaliza terminología, clasificación, dimensiones y piezas de esquina para enganche y estiba.</p>
    </div>
    <div class="row" style="justify-content:space-between;padding:0 10px">
      <div class="center"><img class="icon" src="assets/icons/ship.svg" alt=""><div class="small muted">Barco</div></div>
      <div class="orange" style="font-size:30px">⇄</div>
      <div class="center"><img class="icon" src="assets/icons/crane.svg" alt=""><div class="small muted">Grúa</div></div>
      <div class="orange" style="font-size:30px">⇄</div>
      <div class="center"><img class="icon" src="assets/icons/truck.svg" alt=""><div class="small muted">Camión</div></div>
      <div class="orange" style="font-size:30px">⇄</div>
      <div class="center"><img class="icon" src="assets/icons/train.svg" alt=""><div class="small muted">Tren</div></div>
    </div>
  </div>
</div>

<p class="takeaway fragment">Una caja estándar convirtió barcos, grúas, camiones y trenes en un solo sistema interoperable.</p>

<p class="source">Fuentes: ISO/TC 104 Freight containers (iso.org/committee/51156.html); Levinson, <em>The Box</em>, cap. 7.</p>

Note:
**Objetivo:** que quede claro que la estandarización, más que la caja, creó el ecosistema.

**Tiempo:** 1:15 · acumulado 9:00

- Tras el *Ideal X*, cada naviera tenía sus propias medidas (McLean usaba 35 pies, otras empresas 24, 17…). Un contenedor de una compañía no encajaba en las grúas ni en los barcos de otra.
- En **1961** se creó el comité **ISO/TC 104 "Freight containers"**, todavía activo, que normalizó terminología, dimensiones y piezas de esquina (*corner fittings*) para enganchar y apilar. Las negociaciones fueron largas y con fuertes intereses comerciales; Levinson les dedica un capítulo entero.
- Las medidas que se impusieron en el uso: **20 pies y 40 pies** de largo, 8 pies de ancho. De ahí sale la **TEU** (unidad equivalente a veinte pies): un contenedor de 40 pies equivale a 2 TEU. Hoy los barcos y los puertos se miden en TEU.
- Lo importante es la **interoperabilidad**: la misma caja la levanta cualquier grúa, la lleva cualquier barco y la carga cualquier camión o tren con el chasis adecuado. Cada pieza del sistema puede evolucionar por separado mientras respete la interfaz.
- Guarda este concepto: volverá en la diapositiva 32 con la OCI.

**Transición:** "Ahora, el salto: ¿y si en lugar de mercancías habláramos de aplicaciones?"

**Fuentes:**
- https://www.iso.org/committee/51156.html (ISO/TC 104, creado en 1961)
- Levinson, *The Box*, cap. 7.

---

<!-- .slide: data-block="III · Del puerto al software" data-block-title="Del transporte marítimo al software" -->

## ¿Y si las aplicaciones fueran mercancías?

<div class="analogy" style="margin-top:4px">
  <div class="arow"><div class="h orange">Transporte marítimo</div><div></div><div class="h blue">Software</div></div>
  <div class="arow fragment"><div class="l">Mercancía<small>lo que realmente importa</small></div><div class="eq">↔</div><div class="r">Aplicación<small>código + dependencias</small></div></div>
  <div class="arow fragment"><div class="l">Contenedor<small>unidad estándar y sellada</small></div><div class="eq">↔</div><div class="r">Imagen / contenedor<small>paquete estándar y aislado</small></div></div>
  <div class="arow fragment"><div class="l">Barco<small>transporta, no abre la caja</small></div><div class="eq">↔</div><div class="r">Servidor<small>ejecuta, no conoce la app</small></div></div>
  <div class="arow fragment"><div class="l">Puerto<small>infraestructura de manejo</small></div><div class="eq">↔</div><div class="r">Entorno de ejecución<small>runtime de contenedores</small></div></div>
  <div class="arow fragment"><div class="l">Grúa<small>decide dónde va cada caja</small></div><div class="eq">↔</div><div class="r">Orquestador<small>decide dónde corre cada contenedor</small></div></div>
</div>

<div class="note-box warn fragment" style="margin-top:22px"><strong>Ojo:</strong> es una analogía conceptual, no una equivalencia técnica literal. Sirve para entender el <em>porqué</em>; el <em>cómo</em> lo veremos en el kernel.</div>

Note:
**Objetivo:** construir el puente conceptual entre las dos industrias.

**Tiempo:** 1:15 · acumulado 10:15

- Revela las filas una a una. En cada una, enfatiza el **verbo**: el barco *transporta sin abrir*, el servidor *ejecuta sin conocer* la aplicación.
- La idea fuerza: tanto el contenedor marítimo como el de software crean una **frontera estándar** entre lo que se transporta y lo que transporta.
- Matiz honesto, importante para un público técnico: la analogía tiene límites. Un contenedor de software **no** es una caja sellada de verdad; comparte el kernel con el host (lo veremos en la diapositiva 15). Y "imagen" y "contenedor" son cosas distintas en software, mientras que en el puerto son la misma caja. Ten la analogía a mano, pero no la estires.
- Puedes señalar que la grúa ↔ orquestador es la fila más "libre": una grúa no reprograma el puerto, Kubernetes sí reacciona y corrige el estado.

**Transición:** "Pero antes de los contenedores de software, ¿cuál era exactamente nuestro problema? Todos lo hemos dicho alguna vez…"

**Pregunta opcional:** "¿Qué fila les parece la más forzada?" (si hay tiempo, genera buena discusión).

---

## En mi máquina funciona.

<div class="envdiff" style="margin-top:10px">
  <div class="env" style="border-top:4px solid var(--green)">
    <h3 class="green">Desarrollo <span class="muted small" style="font-weight:400">· mi laptop</span></h3>
    <div class="kv"><span>python</span><span>3.12</span></div>
    <div class="kv"><span>librería-x</span><span>versión A</span></div>
    <div class="kv"><span>sistema</span><span>entorno local</span></div>
    <div class="kv"><span>config</span><span>config A</span></div>
  </div>
  <div class="neq"><span>≠</span><span>≠</span></div>
  <div class="env fragment" style="border-top:4px solid var(--red)">
    <h3 class="red">Producción <span class="muted small" style="font-weight:400">· servidor</span></h3>
    <div class="kv"><span>python</span><span class="red">3.10</span></div>
    <div class="kv"><span>librería-x</span><span class="red">versión B</span></div>
    <div class="kv"><span>sistema</span><span class="red">otras libs del SO</span></div>
    <div class="kv"><span>config</span><span class="red">config B</span></div>
  </div>
</div>

<div class="row wrap fragment" style="margin-top:26px;gap:14px">
  <span class="tag orange">Conflictos de dependencias</span>
  <span class="tag orange">Diferencias de entorno</span>
  <span class="tag orange">Deriva de configuración</span>
  <span class="tag orange">Builds no reproducibles</span>
</div>

<p class="takeaway fragment">El código no siempre es suficiente para reproducir un entorno de ejecución.</p>

Note:
**Objetivo:** que el público reconozca su propio dolor; aquí es donde la charla se vuelve personal.

**Tiempo:** 1:15 · acumulado 11:30

- Pregunta retórica para arrancar: "¿Quién ha dicho alguna vez *en mi máquina funciona*?" Espera las risas o las manos levantadas.
- Recorre la comparación: en desarrollo tengo Python 3.12; el servidor tiene 3.10. Una sintaxis o una librería nueva rompe todo.
- Explica los cuatro conceptos brevemente:
  - **Conflictos de dependencias:** dos aplicaciones en el mismo servidor necesitan versiones incompatibles de la misma librería.
  - **Diferencias de entorno:** librerías del sistema operativo (por ejemplo, `libssl` o `glibc`) que no controlamos desde `requirements.txt`.
  - **Deriva de configuración** (*configuration drift*): servidores que empezaron iguales y con el tiempo dejaron de serlo por cambios manuales.
  - **Reproducibilidad:** no poder reconstruir hoy el mismo entorno que funcionaba hace seis meses.
- Conecta con el puerto: cada servidor es como un muelle con su propio método de carga. El código es la mercancía, pero la *manera de manejarla* cambia en cada sitio.

**Transición:** "La industria probó varias soluciones antes de llegar a los contenedores. La primera fue la más obvia".

**Pregunta opcional:** "¿Cuál es el bug de entorno más raro que han tenido que depurar?"

---

## Primera solución: un servidor por aplicación.

<div class="grid-3" style="margin-top:10px">
  <div class="server">
    <div class="srv-head"><span>servidor-01</span><span class="leds">●●</span></div>
    <div class="ctr" style="width:100%"><span>tienda-web</span></div>
    <div class="layer os">Sistema operativo + libs</div>
    <div class="layer hw">Hardware dedicado</div>
    <div class="meter" style="grid-template-columns:70px 1fr 70px"><span class="xsmall muted">CPU</span><div class="bar"><i style="width:15%"></i></div><span class="v">15%</span></div>
  </div>
  <div class="server">
    <div class="srv-head"><span>servidor-02</span><span class="leds">●●</span></div>
    <div class="ctr blue" style="width:100%"><span>facturación</span></div>
    <div class="layer os">Sistema operativo + libs</div>
    <div class="layer hw">Hardware dedicado</div>
    <div class="meter" style="grid-template-columns:70px 1fr 70px"><span class="xsmall muted">CPU</span><div class="bar"><i style="width:8%"></i></div><span class="v">8%</span></div>
  </div>
  <div class="server">
    <div class="srv-head"><span>servidor-03</span><span class="leds">●●</span></div>
    <div class="ctr green" style="width:100%"><span>reportes</span></div>
    <div class="layer os">Sistema operativo + libs</div>
    <div class="layer hw">Hardware dedicado</div>
    <div class="meter" style="grid-template-columns:70px 1fr 70px"><span class="xsmall muted">CPU</span><div class="bar"><i style="width:22%"></i></div><span class="v">22%</span></div>
  </div>
</div>
<p class="xsmall muted" style="margin-top:8px">Porcentajes de uso ilustrativos.</p>

<div class="grid-4" style="margin-top:20px">
  <div class="card fragment"><h3>Desperdicio</h3><p>Capacidad ociosa casi todo el tiempo.</p></div>
  <div class="card fragment"><h3>Coste</h3><p>Más hardware, energía y espacio.</p></div>
  <div class="card fragment"><h3>Baja utilización</h3><p>Se dimensiona para el pico, no para el uso real.</p></div>
  <div class="card fragment"><h3>Complejidad</h3><p>Cada máquina se instala y se parchea por separado.</p></div>
</div>

Note:
**Objetivo:** mostrar la solución "fuerza bruta" y por qué no escala.

**Tiempo:** 0:45 · acumulado 12:15

- La solución obvia para evitar conflictos: una aplicación, un servidor. Si nadie comparte, nadie se pisa.
- Funciona, pero es carísimo: cada servidor se compra para soportar el pico de carga y pasa la mayor parte del tiempo ocioso. Los porcentajes del diagrama son **ilustrativos**; no son una medición.
- Además, multiplica el trabajo operativo: instalar, actualizar y monitorizar decenas de máquinas distintas.
- Analogía rápida: es como fletar un barco entero para cada cliente.

**Transición:** "La siguiente gran idea fue partir un servidor físico en varios servidores lógicos".

---

## Segunda solución: virtualización.

<div class="cols c-55-45" style="margin-top:6px">
  <div class="stack">
    <div class="layer-row">
      <div class="unit"><div class="label">VM 1</div><div class="layer app">App A</div><div class="layer lib">Bins / libs</div><div class="layer os">SO invitado</div></div>
      <div class="unit"><div class="label">VM 2</div><div class="layer app">App B</div><div class="layer lib">Bins / libs</div><div class="layer os">SO invitado</div></div>
      <div class="unit"><div class="label">VM 3</div><div class="layer app">App C</div><div class="layer lib">Bins / libs</div><div class="layer os">SO invitado</div></div>
    </div>
    <div class="layer hyper">Hipervisor <span class="mono">(KVM, Hyper-V, ESXi, Xen…)</span></div>
    <div class="layer hw">Hardware físico</div>
  </div>
  <div>
    <h3 class="green" style="font-size:28px">Ventajas</h3>
    <ul style="font-size:25px">
      <li><strong>Aislamiento</strong> fuerte entre máquinas.</li>
      <li><strong>Flexibilidad:</strong> distintos SO en el mismo hardware.</li>
      <li>Mejor uso del servidor físico.</li>
    </ul>
    <h3 class="orange fragment" style="font-size:28px;margin-top:22px" data-fragment-index="1">Costes</h3>
    <ul class="fragment" data-fragment-index="1" style="font-size:25px">
      <li><strong>Sobrecarga</strong> de memoria, CPU y disco.</li>
      <li>Un <strong>sistema operativo completo</strong> por cada VM: arrancarlo, parchearlo, licenciarlo.</li>
    </ul>
  </div>
</div>

Note:
**Objetivo:** explicar la virtualización como antecesora y fijar su diagrama, que reutilizaremos para comparar.

**Tiempo:** 1:00 · acumulado 13:15

- Recorre el diagrama de abajo arriba: hardware físico, **hipervisor** (la capa que reparte CPU, memoria y dispositivos), y encima varias máquinas virtuales.
- Lo crucial: cada VM lleva **su propio sistema operativo invitado completo**, con su propio kernel. Para el software que corre dentro, parece una computadora real.
- Ventajas reales: aislamiento fuerte (la frontera es el hardware virtualizado), la posibilidad de correr Windows y Linux en el mismo servidor, y consolidar muchos servidores físicos en pocos. La nube pública se construyó sobre esta idea.
- El coste: si tengo diez aplicaciones pequeñas, tengo diez sistemas operativos que arrancar, actualizar y que consumen memoria aunque la aplicación no haga nada.
- Analogía: cada VM es como un barco pequeño completo dentro de un barco grande.

**Transición:** "Y aquí aparece la pregunta que lleva directamente a los contenedores".

**Fuentes:** https://docs.docker.com/get-started/docker-overview/

---

## ¿Podemos aislar aplicaciones sin virtualizar todo un sistema operativo?

<div class="cols" style="margin-top:4px;gap:60px">
  <div>
    <h4>Máquinas virtuales</h4>
    <div class="stack">
      <div class="layer-row">
        <div class="unit"><div class="layer app">App A</div><div class="layer os">SO invitado</div></div>
        <div class="unit"><div class="layer app">App B</div><div class="layer os">SO invitado</div></div>
        <div class="unit"><div class="layer app">App C</div><div class="layer os">SO invitado</div></div>
      </div>
      <div class="layer hyper">Hipervisor</div>
      <div class="layer hw">Hardware</div>
    </div>
  </div>
  <div class="fragment">
    <h4>Aislamiento ligero <span class="blue">(nivel de SO)</span></h4>
    <div class="stack">
      <div class="layer-row">
        <div class="unit"><div class="layer app">App A</div><div class="layer lib">libs</div></div>
        <div class="unit"><div class="layer app">App B</div><div class="layer lib">libs</div></div>
        <div class="unit"><div class="layer app">App C</div><div class="layer lib">libs</div></div>
      </div>
      <div class="layer kernel">Un solo kernel compartido + aislamiento</div>
      <div class="layer hw">Hardware</div>
    </div>
  </div>
</div>

<p class="takeaway blue-bar fragment">Virtualización a nivel de sistema operativo: aislar <em>procesos</em>, no máquinas.</p>

Note:
**Objetivo:** plantear la pregunta que motiva la tecnología de contenedores.

**Tiempo:** 0:45 · acumulado 14:00

- Lee el título como pregunta abierta al público.
- A la izquierda, lo que ya conocemos: cada aplicación arrastra un SO invitado.
- Revela la derecha: ¿y si todas las aplicaciones usaran **el mismo kernel**, el del host, pero cada una creyera que está sola? Eliminamos los SO invitados y nos quedamos con la aplicación y sus librerías.
- Esto se llama **virtualización a nivel de sistema operativo**. No se virtualiza hardware; se le da a cada grupo de procesos una *vista* aislada del sistema.
- Spoiler: esta idea no nació con Docker. Tiene más de 40 años de historia.

**Transición:** "Veamos de dónde viene".

---

<!-- .slide: data-block="IV · Cómo funcionan" data-block-title="Cómo funcionan los contenedores de software" -->

## Los antecedentes técnicos.

<div class="timeline">
  <div class="t-item fragment"><div class="t-year">1979</div><div class="t-dot"></div><h3>chroot</h3><p>Version 7 Unix: cambia el directorio raíz que ve un proceso.</p></div>
  <div class="t-item fragment"><div class="t-year">2000</div><div class="t-dot"></div><h3>FreeBSD Jails</h3><p>FreeBSD 4.0: aísla procesos, red y usuarios en "jaulas".</p></div>
  <div class="t-item fragment"><div class="t-year sm">2004–05</div><div class="t-dot"></div><h3>Solaris Zones</h3><p>Entornos aislados sobre un único kernel Solaris.</p></div>
  <div class="t-item fragment"><div class="t-year sm">2006–08</div><div class="t-dot"></div><h3>Namespaces + cgroups</h3><p>El kernel Linux incorpora las piezas de aislamiento y control de recursos.</p></div>
  <div class="t-item fragment"><div class="t-year">2008</div><div class="t-dot"></div><h3>LXC</h3><p>Herramientas de usuario que combinan esas piezas en Linux.</p></div>
  <div class="t-item fragment hl"><div class="t-year" style="color:var(--orange)">2013</div><div class="t-dot"></div><h3>Docker</h3><p>Hace que todo esto sea fácil de usar y de distribuir.</p></div>
</div>

<p class="takeaway fragment">Docker no inventó los contenedores: los hizo accesibles.</p>

<p class="source">Fuentes: chroot(2) y jail(8), FreeBSD Manual Pages; Price &amp; Tucker, USENIX LISA 2004; namespaces(7) y cgroups(7), Linux man-pages; linuxcontainers.org.</p>

Note:
**Objetivo:** dar perspectiva histórica y desmontar el mito de que "Docker inventó los contenedores".

**Tiempo:** 1:15 · acumulado 15:15

- **1979, chroot:** apareció en Version 7 Unix. Cambia el directorio raíz que ve un proceso. Aísla el sistema de archivos, nada más, y no se diseñó como frontera de seguridad.
- **2000, FreeBSD Jails:** aparecen en FreeBSD 4.0. Extienden la idea a procesos, red y usuarios: el primer "contenedor" completo en un sistema operativo de uso general.
- **2004–2005, Solaris Zones:** Sun las presentó en 2004 (paper en USENIX LISA) y llegaron con Solaris 10 en 2005. Ya muestran entornos aislados y gestionados sobre un único kernel.
- **2006–2008, Linux:** el kernel incorpora poco a poco los *namespaces* (el de montaje ya existía desde 2002; los demás llegaron después, y el de usuarios se completó en 2013) y los *cgroups*, iniciados por ingenieros de Google como "process containers" e integrados en el kernel 2.6.24 a principios de 2008.
- **2008, LXC:** herramientas que combinan namespaces y cgroups para crear contenedores Linux completos.
- **2013, Docker:** su aporte fue la **experiencia de desarrollador** y la **distribución**, no el aislamiento en sí. De hecho, sus primeras versiones usaban LXC por debajo.

**Transición:** "Con esta historia en mente, definamos qué es realmente un contenedor".

**Fuentes:**
- https://man.freebsd.org/cgi/man.cgi?query=chroot&sektion=2 (HISTORY: Version 7 AT&T UNIX)
- https://man.freebsd.org/cgi/man.cgi?query=jail&sektion=8 (HISTORY: FreeBSD 4.0)
- https://www.usenix.org/legacy/event/lisa04/tech/full_papers/price/price.pdf
- https://man7.org/linux/man-pages/man7/namespaces.7.html
- https://man7.org/linux/man-pages/man7/cgroups.7.html
- https://linuxcontainers.org/lxc/introduction/

---

## Un contenedor es un proceso aislado.

<p class="lead" style="margin-bottom:26px">Uno o varios <strong>procesos</strong> ejecutándose en un entorno aislado, utilizando el <strong>kernel del sistema operativo anfitrión</strong>.</p>

<div class="card" style="padding:18px 20px">
  <div class="mono xsmall muted" style="margin-bottom:10px;display:flex;justify-content:space-between"><span>SISTEMA OPERATIVO ANFITRIÓN</span><span style="font-family:var(--font-body)">* cuando se configuran.</span></div>
  <div class="grid-3" style="gap:16px">
    <div class="unit fragment" data-fragment-index="1"><div class="label orange">Contenedor A</div><div class="layer lib">Vista de procesos propia</div><div class="layer lib">Sistema de archivos propio</div><div class="layer lib">Red propia</div><div class="layer lib">Límites de recursos*</div></div>
    <div class="unit fragment" data-fragment-index="1"><div class="label blue">Contenedor B</div><div class="layer lib">Vista de procesos propia</div><div class="layer lib">Sistema de archivos propio</div><div class="layer lib">Red propia</div><div class="layer lib">Límites de recursos*</div></div>
    <div class="unit fragment" data-fragment-index="1"><div class="label green">Contenedor C</div><div class="layer lib">Vista de procesos propia</div><div class="layer lib">Sistema de archivos propio</div><div class="layer lib">Red propia</div><div class="layer lib">Límites de recursos*</div></div>
  </div>
  <div class="layer kernel" style="margin-top:12px">Kernel Linux compartido</div>
</div>

<p class="takeaway fragment" data-fragment-index="2">Los contenedores comparten el kernel; las máquinas virtuales ejecutan sistemas operativos invitados.</p>

Note:
**Objetivo:** dar la definición precisa, la más importante de la charla.

**Tiempo:** 1:15 · acumulado 16:30

- Lee la definición despacio. Palabra clave: **proceso**. Un contenedor no es una mini-máquina virtual; es un proceso normal de Linux con una vista restringida del sistema.
- Prueba mental: si ejecutas `ps aux` en el host mientras corre un contenedor, **verás su proceso**, como cualquier otro. Desde dentro del contenedor, en cambio, solo se ven sus propios procesos.
- Cada contenedor tiene su propia vista de procesos, de sistema de archivos y de red, y opcionalmente límites de recursos. Todo esto lo da el kernel; no hay un SO invitado.
- Implicación importante: como comparten kernel, un contenedor Linux necesita un **kernel Linux**. En macOS o Windows, Docker Desktop ejecuta una VM Linux ligera por debajo. Es una buena respuesta preparada si alguien pregunta.
- Las dos piezas del kernel que hacen esto posible son **namespaces** y **cgroups**: las siguientes dos diapositivas.

**Transición:** "Empecemos por la que crea la ilusión de estar solo: los namespaces".

**Fuentes:** https://docs.docker.com/get-started/docker-overview/ · https://man7.org/linux/man-pages/man7/namespaces.7.html

---

## Namespaces: aislamiento.

<div class="cols c-40-60" style="margin-top:0">
  <table style="font-size:24px">
    <tr><th>Namespace</th><th>Aísla</th></tr>
    <tr><td class="mono">PID</td><td>Números de proceso</td></tr>
    <tr><td class="mono">NET</td><td>Interfaces, IPs, puertos, rutas</td></tr>
    <tr><td class="mono">MNT</td><td>Puntos de montaje (archivos)</td></tr>
    <tr><td class="mono">UTS</td><td>Hostname</td></tr>
    <tr><td class="mono">IPC</td><td>Colas y memoria compartida</td></tr>
    <tr><td class="mono">USER</td><td>UIDs y GIDs</td></tr>
  </table>
  <div>
    <div class="grid-2" style="gap:18px">
      <div class="card accent-orange fragment" data-fragment-index="1">
        <h3 class="orange">Contenedor A</h3>
        <pre class="xs"><code class="plaintext" data-noescape>$ hostname
app-a
$ ps
PID  CMD
  1  python app.py</code></pre>
      </div>
      <div class="card accent-blue fragment" data-fragment-index="1">
        <h3 class="blue">Contenedor B</h3>
        <pre class="xs"><code class="plaintext" data-noescape>$ hostname
app-b
$ ps
PID  CMD
  1  nginx</code></pre>
      </div>
    </div>
    <div class="note-box fragment" data-fragment-index="2" style="margin-top:18px"><strong>Mismo PID 1, procesos distintos.</strong> Los números son relativos a cada namespace; desde el host, esos procesos tienen otros PIDs (p. ej. 4211 y 4876, ilustrativos).</div>
  </div>
</div>

<p class="takeaway fragment" data-fragment-index="3">Namespaces = qué puede <em>ver</em> un proceso.</p>

<p class="source">Fuentes: namespaces(7), pid_namespaces(7), Linux man-pages; Kerrisk, "Namespaces in operation", LWN.net (2013).</p>

Note:
**Objetivo:** explicar los namespaces con un ejemplo concreto y memorable.

**Tiempo:** 1:30 · acumulado 18:00

- Un **namespace** envuelve un recurso global del sistema de modo que los procesos de dentro ven su propia copia aislada.
- Recorre la tabla rápido; destaca tres:
  - **PID:** cada contenedor tiene su propio árbol de procesos y su propio PID 1.
  - **NET:** cada contenedor tiene sus interfaces, IP y puertos. Por eso dos contenedores pueden escuchar ambos en el puerto 8000 sin conflicto.
  - **MNT:** cada contenedor ve su propio sistema de archivos raíz (el chroot de 1979, pero bien hecho).
- Muestra el ejemplo: dos contenedores, ambos con **PID 1**, hostnames distintos. Los PIDs son relativos al namespace; en el host son procesos normales con PIDs normales.
- Dato curioso para la demo: cuando ejecutemos nuestra API, uvicorn imprimirá `Started server process [1]`. Es esto mismo.
- Existen otros namespaces (`cgroup`, `time`); no hace falta mencionarlos salvo que pregunten.
- Para curiosos, sin contenedores: `sudo unshare --uts --pid --fork --mount-proc bash` y luego `hostname prueba` o `ps`. Es un "contenedor" casero en una línea.

**Transición:** "Los namespaces controlan qué ve un proceso. Pero no impiden que se coma toda la memoria. Para eso están los cgroups".

**Fuentes:**
- https://man7.org/linux/man-pages/man7/namespaces.7.html
- https://lwn.net/Articles/531114/

---

## Cgroups: control de recursos.

<div class="cols" style="margin-top:0;gap:40px">
  <div class="card accent-orange">
    <h3 class="orange">Contenedor A</h3>
    <div class="meter"><span>CPU</span><div class="bar"><i style="width:50%"></i></div><span class="v">2 cores</span></div>
    <div class="meter"><span>Memoria</span><div class="bar"><i style="width:50%"></i></div><span class="v">2 GB</span></div>
    <pre class="xs" style="margin-top:12px"><code class="bash">docker run --cpus=2 --memory=2g app-a</code></pre>
  </div>
  <div class="card accent-blue">
    <h3 class="blue">Contenedor B</h3>
    <div class="meter"><span>CPU</span><div class="bar blue"><i style="width:25%"></i></div><span class="v">1 core</span></div>
    <div class="meter"><span>Memoria</span><div class="bar blue"><i style="width:12.5%"></i></div><span class="v">512 MB</span></div>
    <pre class="xs" style="margin-top:12px"><code class="bash">docker run --cpus=1 --memory=512m app-b</code></pre>
  </div>
</div>
<p class="xsmall muted" style="margin-top:6px">Valores ilustrativos sobre un host hipotético de 4 cores y 4 GB.</p>

<div class="row wrap" style="gap:12px;margin-top:14px">
  <span class="tag">Límites de CPU</span><span class="tag">Límites de memoria</span><span class="tag">Control de I/O</span><span class="tag">Contabilidad de recursos</span>
</div>

<div class="grid-2 fragment" style="position:absolute;left:72px;right:72px;bottom:64px">
  <div class="takeaway" style="position:static">Namespaces = <span class="orange">aislamiento</span></div>
  <div class="takeaway blue-bar" style="position:static">Cgroups = <span class="blue">gestión de recursos</span></div>
</div>

Note:
**Objetivo:** distinguir con claridad aislamiento de control de recursos.

**Tiempo:** 1:15 · acumulado 19:15

- **cgroups** (*control groups*) agrupan procesos y les aplican límites y contabilidad: CPU, memoria, I/O de disco, número de procesos.
- Ejemplo (aclara que los valores son **ilustrativos**): el contenedor A puede usar hasta 2 cores y 2 GB; el B, 1 core y 512 MB. Si B intenta pasar de 512 MB, el kernel lo frena (y si insiste, el *OOM killer* termina el proceso).
- Muestra los flags de Docker: `--cpus` y `--memory` son simplemente una forma cómoda de escribir en los cgroups.
- La contabilidad es igual de útil que los límites: así sabe `docker stats` o Kubernetes cuánto consume cada contenedor.
- Hoy la mayoría de distribuciones usa **cgroups v2**, una jerarquía unificada. Si preguntan, esa es la referencia actual.
- Cierra con la dupla: **namespaces = qué ves; cgroups = cuánto usas.** Sin cgroups, un contenedor aislado podría dejar sin memoria a todos los demás.

**Transición:** "Ya sabemos cómo se aísla un proceso. Ahora, ¿qué metemos dentro de la caja?"

**Fuentes:**
- https://man7.org/linux/man-pages/man7/cgroups.7.html
- https://docs.kernel.org/admin-guide/cgroup-v2.html
- https://docs.docker.com/engine/containers/resource_constraints/

---

## ¿Qué lleva realmente un contenedor?

<div class="cols c-55-45" style="margin-top:4px">
  <div>
    <h4 class="green">Sí incluye</h4>
    <div class="stack">
      <div class="layer app">Aplicación <span class="mono">main.py</span></div>
      <div class="layer runtime">Dependencias de ejecución <span class="mono">fastapi, uvicorn</span></div>
      <div class="layer lib">Librerías del sistema <span class="mono">libc, libssl…</span></div>
      <div class="layer lib">Sistema de archivos <span class="mono">/bin /etc /usr…</span></div>
      <div class="layer lib">Configuración <span class="mono">ENV, CMD, puertos</span></div>
    </div>
  </div>
  <div>
    <h4 class="red">No incluye</h4>
    <div class="layer" style="border:2px dashed var(--red);color:var(--red);text-decoration:line-through">Un kernel propio e independiente</div>
    <p class="small muted" style="margin-top:10px">En contenedores Linux normales, el kernel siempre es el del host.</p>
    <div class="grid-2 fragment" style="margin-top:26px;gap:16px">
      <div class="card accent-blue"><h3 class="blue">Imagen</h3><p>Plantilla <strong>inmutable</strong>. Como una clase.</p></div>
      <div class="card accent-green"><h3 class="green">Contenedor</h3><p>Instancia <strong>en ejecución</strong> + capa escribible. Como un objeto.</p></div>
    </div>
  </div>
</div>

Note:
**Objetivo:** aclarar el contenido de un contenedor y la diferencia entre imagen y contenedor.

**Tiempo:** 0:45 · acumulado 20:00

- Dentro va todo lo que la aplicación necesita **en espacio de usuario**: el código, las dependencias, las librerías del sistema, un árbol de archivos (`/bin`, `/etc`…) y metadatos de configuración (variables de entorno, comando de arranque, puertos).
- Lo que **no** va dentro: el kernel. Este es el malentendido más común. Una imagen "ubuntu" no trae el kernel de Ubuntu; trae las herramientas y librerías de Ubuntu.
- Analogía de programación que funciona muy bien: **imagen = clase, contenedor = objeto**. De una imagen puedes lanzar muchos contenedores; cada uno tiene su estado.
- (Excepciones avanzadas como Kata Containers o gVisor añaden una capa extra de aislamiento; no hace falta entrar ahí).

**Transición:** "Si comparten kernel, ¿en qué se diferencian exactamente de una VM? Pongámoslos lado a lado".

---

## Contenedores vs. máquinas virtuales.

<div class="cols" style="gap:40px;margin-top:-6px">
  <div class="stack" style="gap:6px">
    <div class="layer-row" style="gap:6px"><div class="unit" style="padding:5px"><div class="layer app">App</div><div class="layer os">SO invitado</div></div><div class="unit" style="padding:5px"><div class="layer app">App</div><div class="layer os">SO invitado</div></div><div class="unit" style="padding:5px"><div class="layer app">App</div><div class="layer os">SO invitado</div></div></div>
    <div class="layer hyper" style="padding:6px">Hipervisor</div>
    <div class="layer hw" style="padding:6px">Hardware</div>
  </div>
  <div class="stack" style="gap:6px">
    <div class="layer-row" style="gap:6px"><div class="unit" style="padding:5px"><div class="layer app">App</div><div class="layer lib">libs</div></div><div class="unit" style="padding:5px"><div class="layer app">App</div><div class="layer lib">libs</div></div><div class="unit" style="padding:5px"><div class="layer app">App</div><div class="layer lib">libs</div></div></div>
    <div class="layer kernel" style="padding:6px">Kernel del host + runtime</div>
    <div class="layer hw" style="padding:6px">Hardware</div>
  </div>
</div>

<table style="margin-top:14px;font-size:23px">
  <tr><th></th><th>Máquina virtual</th><th>Contenedor</th></tr>
  <tr><td>Kernel</td><td>Propio, en cada VM</td><td>Compartido con el host</td></tr>
  <tr><td>Aislamiento</td><td>Hardware virtualizado (hipervisor)</td><td>Primitivas del kernel (namespaces, cgroups…)</td></tr>
  <tr><td>Sobrecarga</td><td>Mayor: un SO completo por VM</td><td>Menor: solo los procesos de la app</td></tr>
  <tr><td>Arranque</td><td>Arranca un sistema operativo</td><td>Arranca un proceso: suele ser mucho más rápido</td></tr>
  <tr><td>Portabilidad</td><td>Imágenes de disco grandes</td><td>Imágenes ligeras, pero atadas al kernel y la arquitectura</td></tr>
  <tr><td>Usos típicos</td><td>Varios SO, aislamiento fuerte, multi-tenant</td><td>Microservicios, CI/CD, empaquetado de apps</td></tr>
</table>

Note:
**Objetivo:** comparar con honestidad, sin vender los contenedores como "mejores en todo".

**Tiempo:** 1:15 · acumulado 21:15

- Diagramas: a la izquierda, cada app con su SO invitado sobre un hipervisor; a la derecha, apps con sus librerías sobre un único kernel.
- Recorre la tabla por las filas importantes:
  - **Aislamiento:** la frontera de una VM (el hipervisor) es más pequeña y más estricta que la superficie del kernel compartido. Por eso **no** hay que decir que los contenedores son "más seguros"; en general, su aislamiento es **más débil** que el de una VM, y se refuerza con capacidades, seccomp, AppArmor/SELinux y procesos sin root.
  - **Arranque:** un contenedor no arranca un SO, solo un proceso; suele tardar fracciones de segundo frente a los segundos o minutos de una VM. No des cifras exactas: dependen de la imagen y del hardware.
  - **Portabilidad:** las imágenes son ligeras, pero un contenedor Linux necesita un kernel Linux y la arquitectura correcta (amd64 vs. arm64).
- Mensaje clave: **no son excluyentes**. En la nube, la mayoría de los contenedores corren *dentro* de VMs. Se combinan.

**Transición:** "Hablamos mucho de 'imágenes'. Veamos cómo están construidas por dentro".

**Pregunta opcional:** "¿Alguien aquí corre contenedores dentro de VMs?" (casi todos, aunque no lo sepan, si usan la nube).

**Fuentes:** https://docs.docker.com/engine/security/ · https://docs.docker.com/get-started/docker-overview/

---

## Las imágenes: empaquetando el entorno.

<div class="cols c-55-45" style="margin-top:4px">
  <div class="stack">
    <div class="layer rw fragment" data-fragment-index="5">Capa del contenedor · lectura/escritura (copy-on-write)</div>
    <div class="layer app fragment" data-fragment-index="4">Código de la aplicación <span class="mono">COPY . .</span></div>
    <div class="layer runtime fragment" data-fragment-index="3">Dependencias <span class="mono">RUN pip install …</span></div>
    <div class="layer runtime fragment" data-fragment-index="2">Runtime de Python <span class="mono">python:3.12</span></div>
    <div class="layer os fragment" data-fragment-index="1">Imagen base <span class="mono">Debian slim</span></div>
    <p class="xsmall muted center" style="margin:6px 0 0">🔒 Las capas de la imagen son de solo lectura</p>
  </div>
  <div>
    <div class="card" style="margin-bottom:14px"><h3>Capas de solo lectura</h3><p>Cada instrucción del Dockerfile genera una capa inmutable.</p></div>
    <div class="card" style="margin-bottom:14px"><h3>Copy-on-write</h3><p>El contenedor escribe en su propia capa; la imagen no cambia.</p></div>
    <div class="card" style="margin-bottom:14px"><h3>Caché de capas</h3><p>Si una capa no cambió, se reutiliza: builds rápidos.</p></div>
    <div class="card"><h3>Reutilización</h3><p>Diez imágenes con la misma base la descargan y almacenan una sola vez.</p></div>
  </div>
</div>

Note:
**Objetivo:** explicar el modelo de capas, que es la razón práctica por la que las imágenes son eficientes.

**Tiempo:** 1:00 · acumulado 22:15

- Construye la pila de abajo arriba con los fragmentos: imagen base (por ejemplo, Debian slim), runtime de Python, dependencias, código.
- Cada capa es un conjunto de cambios en el sistema de archivos, **de solo lectura** y con su propio identificador (un hash de su contenido).
- Al arrancar un contenedor, se añade una **capa fina de escritura** encima (la dorada punteada). Si el proceso modifica un archivo de la imagen, primero se copia a esa capa: eso es **copy-on-write**. Al borrar el contenedor, esa capa desaparece. Por eso los datos importantes van en volúmenes (diapositiva 27).
- **Caché:** si reconstruyes y solo cambió tu código, Docker reutiliza las capas de base, runtime y dependencias. Por eso el orden del Dockerfile importa (lo veremos en la 24).
- **Reutilización:** si diez imágenes comparten `python:3.12-slim`, esa base se descarga y se guarda una sola vez.

**Transición:** "Con todo esto, ya podemos ver el ciclo de vida completo: del código a algo que se ejecuta".

**Fuentes:** https://docs.docker.com/engine/storage/drivers/ · https://docs.docker.com/build/cache/

---

## Del código a la ejecución.

<div class="flow" style="margin-top:20px">
  <div class="step fragment" data-fragment-index="1"><span class="num">01</span><h3>Código fuente</h3><p>Tu aplicación y sus dependencias declaradas.</p></div>
  <div class="arrow fragment" data-fragment-index="2">→</div>
  <div class="step fragment" data-fragment-index="2"><span class="num">02</span><h3>Dockerfile</h3><p>La receta del entorno.</p></div>
  <div class="arrow fragment" data-fragment-index="3">→</div>
  <div class="step fragment" data-fragment-index="3"><span class="num">03</span><h3>Build</h3><p><code>docker build</code> ejecuta la receta.</p></div>
  <div class="arrow fragment" data-fragment-index="4">→</div>
  <div class="step fragment" data-fragment-index="4" style="border-color:var(--blue)"><span class="num">04</span><h3 class="blue">Imagen</h3><p>Artefacto inmutable y versionado.</p></div>
</div>

<div class="flow" style="margin-top:28px;flex-direction:row-reverse">
  <div class="step fragment" data-fragment-index="5"><span class="num">05</span><h3>Registry</h3><p><code>docker push</code> a Docker Hub, GHCR, ECR…</p></div>
  <div class="arrow fragment" data-fragment-index="6">←</div>
  <div class="step fragment" data-fragment-index="6"><span class="num">06</span><h3>Pull</h3><p>Otro host descarga la imagen.</p></div>
  <div class="arrow fragment" data-fragment-index="7">←</div>
  <div class="step fragment" data-fragment-index="7" style="border-color:var(--green)"><span class="num">07</span><h3 class="green">Contenedor</h3><p><code>docker run</code> crea la instancia.</p></div>
  <div class="arrow fragment" data-fragment-index="8">←</div>
  <div class="step fragment" data-fragment-index="8"><span class="num">08</span><h3>Ejecución</h3><p>Procesos aislados sobre el kernel del host.</p></div>
</div>

<p class="takeaway fragment" data-fragment-index="9">Construir una vez, ejecutar en cualquier host compatible.</p>

Note:
**Objetivo:** dar el mapa mental completo antes de pasar a la práctica.

**Tiempo:** 0:45 · acumulado 23:00

- Avanza a buen ritmo, una frase por paso. La fila de abajo se lee de **derecha a izquierda** (sigue las flechas).
- Lo importante es el **artefacto central**: la imagen. Se construye una vez y se mueve tal cual entre entornos. Es literalmente la caja que viaja de barco en barco.
- El **registry** es el puerto de intercambio: Docker Hub, GitHub Container Registry, Amazon ECR, Harbor…
- Matiz para la frase final: "cualquier host **compatible**" significa mismo tipo de kernel (Linux) y arquitectura (o imágenes multi-arquitectura).

**Transición:** "Este flujo existía en piezas antes de 2013. Lo que cambió fue que alguien lo hizo trivial de usar".

**Fuentes:** https://docs.docker.com/get-started/docker-overview/

---

<!-- .slide: data-block="V · Docker en práctica" data-block-title="Docker en la práctica" -->

## 2013: Docker democratiza los contenedores.

<div class="cols c-40-60 middle" style="margin-top:10px">
  <div>
    <div class="big">2013</div>
    <p class="muted" style="margin-top:16px;font-size:24px">PyCon US · charla relámpago<br><strong style="color:var(--text)">"The future of Linux Containers"</strong><br>Solomon Hykes, dotCloud</p>
  </div>
  <div>
    <ul class="vtl">
      <li><b>dotCloud</b> Empresa de plataforma como servicio (PaaS) que usaba contenedores internamente.</li>
      <li class="fragment"><b>Mar 2013</b> Solomon Hykes presenta Docker en PyCon y el proyecto se publica como código abierto.</li>
      <li class="fragment"><b>Oct 2013</b> dotCloud pasa a llamarse Docker, Inc.</li>
    </ul>
    <div class="row wrap fragment" style="gap:12px;margin-top:6px">
      <span class="tag orange">Dockerfile</span><span class="tag orange">Formato de imagen</span><span class="tag orange">CLI simple</span><span class="tag orange">Registro público</span>
    </div>
  </div>
</div>

<p class="takeaway fragment">Docker no inventó la contenerización: hizo fácil construir, compartir y ejecutar contenedores.</p>

<p class="source">Fuentes: "The future of Linux Containers", PyCon US 2013 (youtube.com/watch?v=wW9CAH9nSLs); Docker blog, "Docker 0.9" (2014).</p>

Note:
**Objetivo:** situar a Docker en la historia con precisión y reconocer su aporte real.

**Tiempo:** 0:45 · acumulado 23:45

- **dotCloud** era una empresa de plataforma como servicio. Usaba contenedores internamente para ejecutar las aplicaciones de sus clientes.
- En marzo de 2013, **Solomon Hykes** presentó Docker en una charla relámpago de 5 minutos en PyCon US: "The future of Linux Containers". El video está en YouTube y dura menos que esta diapositiva.
- El proyecto se publicó como código abierto ese mismo mes. En octubre de 2013, dotCloud se renombró Docker, Inc.
- ¿Qué aportó? No el aislamiento (ya existía): aportó un **formato de imagen portable**, el **Dockerfile** como receta reproducible, una **CLI** muy simple y un **registro público** para compartir imágenes. Lo que antes requería ser experto en LXC, pasó a ser `docker run`.
- Paralelo con McLean: él tampoco inventó la caja; inventó el sistema que la hizo práctica.

**Transición:** "¿Y qué hay realmente detrás del comando `docker`?"

**Fuentes:**
- https://www.youtube.com/watch?v=wW9CAH9nSLs
- https://www.docker.com/blog/docker-0-9-introducing-execution-drivers-and-libcontainer/

---

## ¿Qué componentes forman Docker?

<div class="cols c-60-40" style="margin-top:0">
  <div class="vflow">
    <div class="layer" style="border-color:var(--orange)"><strong>Docker CLI</strong> <span class="mono">docker build · run · push</span></div>
    <div class="arrow-down">↓<span class="mono">API REST</span></div>
    <div class="cols" style="grid-template-columns:1fr 220px;gap:14px;align-items:center">
      <div class="layer" style="border-color:var(--blue)"><strong>Docker Engine</strong> · daemon <span class="mono">dockerd</span><br><span class="mono">imágenes · redes · volúmenes · build</span></div>
      <div class="layer" style="border-style:dashed">⇄ <strong>Registry</strong><br><span class="mono">pull / push</span></div>
    </div>
    <div class="arrow-down fragment" data-fragment-index="1">↓<span class="mono">gRPC</span></div>
    <div class="layer fragment" data-fragment-index="1" style="border-color:var(--blue)"><strong>containerd</strong> <span class="mono">ciclo de vida de contenedores e imágenes</span></div>
    <div class="arrow-down fragment" data-fragment-index="2">↓<span class="mono">spec OCI</span></div>
    <div class="layer fragment" data-fragment-index="2" style="border-color:var(--green)"><strong>runc</strong> <span class="mono">crea el proceso: namespaces + cgroups</span></div>
    <div class="arrow-down fragment" data-fragment-index="3">↓</div>
    <div class="layer kernel fragment" data-fragment-index="3">Contenedores = procesos en el kernel Linux</div>
  </div>
  <div class="fragment" data-fragment-index="4">
    <h4>Arquitectura histórica → moderna</h4>
    <ul class="vtl">
      <li><b>2013</b> Docker ejecuta contenedores vía LXC.</li>
      <li><b>2014</b> Docker 0.9 adopta su propia libcontainer.</li>
      <li><b>2015</b> runc se dona a la OCI.</li>
      <li class="hl"><b>2017</b> containerd se dona a la CNCF.</li>
    </ul>
    <p class="small muted">Docker pasó de ser un bloque monolítico a una pila de componentes reutilizables.</p>
  </div>
</div>

<p class="source">Fuentes: Docker overview (docs.docker.com); Docker blog "Docker 0.9" (2014); opencontainers/runc; cncf.io/projects/containerd.</p>

Note:
**Objetivo:** desmontar "Docker" en sus piezas y distinguir la arquitectura histórica de la actual.

**Tiempo:** 1:00 · acumulado 24:45

- **Docker CLI:** el comando `docker` es solo un cliente. Habla por una API REST con el daemon.
- **Docker Engine / dockerd:** el daemon que gestiona imágenes, redes, volúmenes y builds, y que habla con los registries.
- **containerd:** el gestor del ciclo de vida de los contenedores (descargar imágenes, crear, arrancar, parar). Es un proyecto independiente de la CNCF que usan también otras plataformas.
- **runc:** el runtime de bajo nivel. Recibe una especificación OCI y hace las llamadas al kernel para crear namespaces y cgroups. Luego se aparta y el proceso queda corriendo.
- Historia: al principio Docker usaba **LXC**; en 2014 (Docker 0.9) pasó a su propia **libcontainer**, que luego se convirtió en runc y se donó a la OCI en 2015; containerd se donó a la CNCF en 2017. Docker se dividió en piezas estándar.
- Importante: los contenedores no son "hijos" del CLI. Si cierras la terminal, siguen corriendo.

**Transición:** "Basta de arquitectura. Escribamos nuestra primera receta".

**Fuentes:**
- https://docs.docker.com/get-started/docker-overview/
- https://www.docker.com/blog/docker-0-9-introducing-execution-drivers-and-libcontainer/
- https://github.com/opencontainers/runc
- https://www.cncf.io/projects/containerd/

---

## Una receta para construir nuestra aplicación.

<div class="cols c-55-45" style="margin-top:0">
<div>
<p class="code-label">Dockerfile</p>

```dockerfile [1|3|5|7|9|11|13]
FROM python:3.12-slim

WORKDIR /app

COPY requirements.txt .

RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000

CMD ["python", "main.py"]
```

</div>
<div class="legend" style="gap:16px;margin-top:34px">
  <div><code>FROM</code><span>Imagen base de la que partimos.</span></div>
  <div><code>WORKDIR</code><span>Directorio de trabajo dentro de la imagen.</span></div>
  <div><code>COPY</code><span>Copia archivos del contexto a la imagen.</span></div>
  <div><code>RUN</code><span>Ejecuta un comando durante el <em>build</em>; crea una capa.</span></div>
  <div><code>EXPOSE</code><span>Documenta el puerto que escucha la app. No lo publica.</span></div>
  <div><code>CMD</code><span>Comando por defecto al arrancar el contenedor.</span></div>
</div>
</div>

<p class="source">Fuente: Dockerfile reference, docs.docker.com/reference/dockerfile/</p>

Note:
**Objetivo:** leer un Dockerfile real línea por línea.

**Tiempo:** 1:00 · acumulado 25:45

- Avanza con los fragmentos: cada paso resalta una instrucción.
- `FROM python:3.12-slim`: partimos de una imagen oficial con Python ya instalado sobre Debian reducido. Fijar la versión (`3.12`) es clave para la reproducibilidad; evita `latest`.
- `WORKDIR /app`: todo lo que sigue ocurre en `/app`.
- **El truco de las dos líneas `COPY`:** primero copiamos solo `requirements.txt` e instalamos dependencias; después copiamos el resto del código. Así, si solo cambias el código, Docker reutiliza la capa cacheada de `pip install`. Si copiaras todo primero, cada cambio en una línea de código reinstalaría todas las dependencias.
- `--no-cache-dir`: no guardar la caché de pip dentro de la imagen: imagen más pequeña.
- `EXPOSE`: es **documentación**. No abre ningún puerto; eso lo hace `-p` en `docker run`. Es una confusión muy común.
- `CMD`: el proceso principal del contenedor. Cuando ese proceso termina, el contenedor termina.

**Transición:** "Ya tenemos la receta. Ahora, a cocinar".

**Fuentes:** https://docs.docker.com/reference/dockerfile/

---

## Construyendo nuestra imagen.

<div class="cmd" style="margin-top:4px"><span class="p">$</span>docker build <span class="a1">-t my-app</span><span class="a2">:1.0</span> <span class="a3">.</span></div>

<div class="grid-3" style="margin-top:18px;gap:18px">
  <div class="card accent-orange"><span class="num">-t my-app</span><h3>Nombre</h3><p>Cómo se llamará la imagen.</p></div>
  <div class="card accent-blue"><span class="num" style="color:var(--blue)">:1.0</span><h3>Tag</h3><p>Versión. Sin tag, Docker usa <code>latest</code>.</p></div>
  <div class="card accent-green"><span class="num" style="color:var(--green)">.</span><h3>Contexto</h3><p>Carpeta enviada al builder. Busca el <code>Dockerfile</code> ahí.</p></div>
</div>

<div class="fragment" style="margin-top:22px">
<p class="code-label">Salida simplificada · segundo build tras cambiar solo el código</p>

```text
 => [1/5] FROM python:3.12-slim
 => CACHED [2/5] WORKDIR /app
 => CACHED [3/5] COPY requirements.txt .
 => CACHED [4/5] RUN pip install --no-cache-dir -r requirements.txt
 => [5/5] COPY . .
 => naming to docker.io/library/my-app:1.0
```

</div>

Note:
**Objetivo:** entender las partes del comando y ver la caché de capas en acción.

**Tiempo:** 0:45 · acumulado 26:30

- Desglosa el comando por colores:
  - `-t my-app:1.0` → nombre **y** tag. El tag es la versión; usa versiones explícitas en lugar de `latest`.
  - `.` → el **contexto de build**: la carpeta cuyo contenido se envía al builder. Usa un `.dockerignore` para no enviar `.git`, `node_modules`, `.venv`, etc.
- Muestra la salida (es **simplificada**, estilo BuildKit): en un segundo build, si solo cambió el código, los pasos 2–4 dicen **CACHED**. Solo se rehace `COPY . .`. Esto es lo que justificaba el orden del Dockerfile.
- Si tu Docker no tiene BuildKit/buildx, la salida tiene otro formato ("Using cache"), pero el comportamiento es el mismo.

**Transición:** "Tenemos una imagen. Una imagen no hace nada por sí sola: hay que ejecutarla".

**Fuentes:** https://docs.docker.com/reference/cli/docker/image/build/ · https://docs.docker.com/build/cache/

---

## Ejecutando nuestra aplicación.

<div class="cols c-55-45" style="margin-top:0">
<div>

```bash [1|2|3|4]
docker run -d \
  --name my-app \
  -p 8000:8000 \
  my-app:1.0
```

<div class="legend" style="margin-top:22px;gap:14px">
  <div><code>-d</code><span><em>Detached</em>: corre en segundo plano.</span></div>
  <div><code>--name</code><span>Nombre legible para referirnos a él.</span></div>
  <div><code>-p 8000:8000</code><span><strong>puerto del host : puerto del contenedor</strong>.</span></div>
  <div><code>my-app:1.0</code><span>Imagen (y tag) desde la que se crea.</span></div>
</div>
</div>
<div class="fragment">
<p class="code-label">Operar el contenedor</p>

```bash
docker ps              # ¿qué está corriendo?
docker logs my-app     # salida del proceso
docker stop my-app     # detenerlo
```

<div class="note-box" style="margin-top:18px"><strong>Port mapping:</strong> el contenedor tiene su propia red (namespace NET). <code>-p</code> conecta un puerto del host con uno del contenedor.</div>
</div>
</div>

<p class="source">Fuente: docker container run reference, docs.docker.com</p>

Note:
**Objetivo:** que el público sepa leer y escribir un `docker run` básico.

**Tiempo:** 0:45 · acumulado 27:15

- Recorre el comando línea a línea con los fragmentos:
  - `-d`: sin esto, la terminal queda "pegada" a la salida del contenedor.
  - `--name`: si no lo das, Docker inventa uno (tipo `quirky_turing`).
  - `-p 8000:8000`: **host:contenedor**. Conecta con los namespaces de red: el contenedor tiene su propia interfaz y su propio puerto 8000; `-p` crea el puente. Podrías hacer `-p 9000:8000` y entrar por el 9000.
  - Por último, la imagen.
- Comandos de operación: `docker ps` lista, `docker logs` muestra stdout/stderr del proceso principal, `docker stop` envía una señal para terminar de forma ordenada.
- Recuerda: `docker stop` no borra el contenedor; `docker rm` lo borra.

**Transición:** "Un contenedor solo es poco útil. Necesita hablar con otros y guardar datos que sobrevivan".

**Fuentes:** https://docs.docker.com/reference/cli/docker/container/run/

---

## Los contenedores necesitan comunicarse y persistir datos.

<div class="cols c-55-45" style="margin-top:0">
  <div class="card" style="position:relative;padding-top:44px;border-style:dashed;border-color:var(--blue);background:transparent">
    <span class="mono xsmall blue" style="position:absolute;top:12px;left:20px">red: app-net</span>
    <div class="row" style="justify-content:space-between;align-items:flex-start">
      <div class="center">
        <div class="ctr"><span>api</span></div>
        <div class="mono xsmall muted" style="margin-top:8px">host:8000 → 8000</div>
      </div>
      <div class="center" style="padding-top:12px">
        <div class="mono xsmall muted">db:5432</div>
        <div class="orange" style="font-size:34px;line-height:1">⟷</div>
      </div>
      <div class="center">
        <div class="ctr green"><span>db</span></div>
        <div class="row" style="justify-content:center;margin-top:6px"><span class="green">↓</span></div>
        <div class="cyl" style="margin:16px auto 0"><span>pgdata</span></div>
      </div>
    </div>
    <p class="xsmall muted" style="margin:14px 0 0">La API encuentra la base de datos por su nombre: <code>db</code> (DNS interno de la red).</p>
  </div>
  <div>
    <h3 class="green" style="font-size:28px">Volúmenes</h3>
    <ul class="small"><li>Datos persistentes, gestionados por Docker.</li><li>Sobreviven al ciclo de vida del contenedor.</li></ul>
    <h3 class="blue" style="font-size:28px;margin-top:12px">Redes</h3>
    <ul class="small"><li>Comunicación entre contenedores.</li><li>Descubrimiento de servicios por nombre.</li><li>Aislamiento entre redes distintas.</li></ul>
  </div>
</div>

<div class="grid-2 fragment" style="margin-top:14px;gap:18px">
  <div class="note-box"><strong>Volumen</strong> · <code>-v pgdata:/var/lib/postgresql/data</code><br>Docker decide dónde se guarda. Ideal para datos de la app.</div>
  <div class="note-box"><strong>Bind mount</strong> · <code>-v $(pwd):/app</code><br>Una ruta concreta del host. Ideal para desarrollo local.</div>
</div>

<p class="source">Fuentes: Volumes, Bind mounts y Networking overview, docs.docker.com</p>

Note:
**Objetivo:** resolver las dos preguntas que siempre aparecen: ¿cómo se hablan? ¿dónde quedan mis datos?

**Tiempo:** 0:45 · acumulado 28:00

- Recuerda la capa de escritura de la diapositiva 20: al borrar un contenedor, **sus cambios se pierden**. Una base de datos no puede vivir así.
- **Volúmenes:** almacenamiento gestionado por Docker, independiente del contenedor. Puedes borrar y recrear el contenedor `db`, y `pgdata` sigue ahí.
- **Bind mounts:** montan una carpeta concreta del host. Muy útiles en desarrollo (editas código en tu editor y el contenedor lo ve al instante), menos portables en producción.
- **Redes:** en una red definida por el usuario, los contenedores se encuentran **por nombre** gracias a un DNS interno. La API se conecta a `db:5432`, no a una IP. Además, contenedores en redes distintas no se ven entre sí.

**Transición:** "Suficiente teoría. Vamos a hacerlo de verdad".

**Fuentes:**
- https://docs.docker.com/engine/storage/volumes/
- https://docs.docker.com/engine/storage/bind-mounts/
- https://docs.docker.com/engine/network/

---

## De una aplicación local a un contenedor.

<div class="r-stack" style="margin-top:0;align-items:start;justify-items:stretch">
<div class="panel fragment fade-out" data-fragment-index="1">
<div class="cols c-40-60">
<div>
<p class="code-label">1 · Estructura del proyecto</p>
<div class="tree">demo/
├── <b>main.py</b>
├── <b>requirements.txt</b>
├── <b>Dockerfile</b>
└── .dockerignore</div>
<p class="code-label" style="margin-top:20px">requirements.txt</p>
<div class="tree">fastapi==0.165.1
uvicorn==0.55.0</div>
</div>
<div>
<p class="code-label">main.py</p>

```python [1-7|9-12]
from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def root():
    return {"message": "Hello from a container!"}

if __name__ == "__main__":
    import uvicorn
    # 0.0.0.0: accesible desde fuera del contenedor
    uvicorn.run(app, host="0.0.0.0", port=8000)
```

<p class="xsmall muted" style="margin-top:10px">2 · El Dockerfile es exactamente el de la diapositiva 24.</p>
</div>
</div>
</div>
<div class="panel fragment current-visible" data-fragment-index="1">
<p class="code-label">3 · Build &nbsp;·&nbsp; 4 · Run</p>

```bash
docker build -t demo-api:1.0 .

docker run -d \
  --name demo-api \
  -p 8000:8000 \
  demo-api:1.0

docker ps --filter name=demo-api
```

</div>
<div class="panel fragment" data-fragment-index="2">
<p class="code-label">5 · Petición HTTP</p>

```bash
curl http://localhost:8000
```

<p class="code-label" style="margin-top:22px">6 · Respuesta esperada</p>

```json
{"message":"Hello from a container!"}
```

<div class="note-box warn" style="margin-top:22px"><strong>Plan B:</strong> si falla la red o Docker, usa <code>demo/fallback/demo-transcript.txt</code> (salida real grabada) o ejecuta <code>demo/run-demo.sh</code>.</div>
</div>
</div>

Note:
**Objetivo:** demostrar en vivo todo el flujo visto. Es el momento más memorable de la charla.

**Tiempo:** 3:00 · acumulado 31:00

**Antes de la charla (obligatorio):**
- Ejecuta `demo/run-demo.sh` el mismo día, en la misma máquina y la misma red. Haz `docker pull python:3.12-slim` con antelación para no depender de la wifi del evento.
- Ten una terminal abierta en `demo/`, con fuente grande (≥ 20 pt) y fondo oscuro.
- Comprueba que el puerto 8000 está libre. Si no, usa `PORT=8001 ./run-demo.sh` o `-p 8001:8000`.

**Durante la demo (guion):**
1. Muestra la estructura y `main.py`. Señala la línea `host="0.0.0.0"`: si la app escucha en `127.0.0.1` dentro del contenedor, el `-p` no podrá alcanzarla. Es el error número uno de quien empieza.
2. `cat Dockerfile`: es el mismo de la diapositiva 24.
3. `docker build -t demo-api:1.0 .` y comenta las capas mientras corre. Si ya estaba construida, verás la caché en acción.
4. `docker run -d --name demo-api -p 8000:8000 demo-api:1.0`, y luego `docker ps`.
5. `curl http://localhost:8000` → `{"message":"Hello from a container!"}`.
6. Extra si hay tiempo: `docker logs demo-api` muestra `Started server process [1]`. **¡PID 1!** Conéctalo con los namespaces de la diapositiva 16.
7. Limpieza: `docker stop demo-api && docker rm demo-api`.

**Si algo falla:** no depures en vivo más de 20 segundos. Di "por eso siempre hay un plan B", avanza el fragmento de esta diapositiva o abre `demo/fallback/demo-transcript.txt`, que contiene la salida real de una ejecución completa.

**Transición:** "Nuestra API es muy feliz sola. Pero las aplicaciones reales casi nunca están solas".

**Fuentes:** https://fastapi.tiangolo.com/deployment/docker/

---

## ¿Y cuando nuestra aplicación tiene varios servicios?

<div class="cols c-55-45" style="margin-top:-8px">
<div class="compose">
<p class="code-label">compose.yaml</p>

```yaml [1-6|7-8|10-15|16-17,19-20]
services:
  api:
    build: .
    ports:
      - "8000:8000"
    depends_on:
      - db

  db:
    image: postgres:16
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: example
      POSTGRES_DB: appdb
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

</div>
<div>
  <div class="row" style="gap:14px;margin:30px 0 18px">
    <div class="ctr"><span>api</span></div><span class="orange" style="font-size:30px">→</span><div class="ctr green"><span>postgres</span></div>
  </div>
  <div class="legend" style="gap:12px">
    <div style="grid-template-columns:170px 1fr"><span class="k orange">services</span><span class="small">Cada contenedor, declarado.</span></div>
    <div style="grid-template-columns:170px 1fr"><span class="k orange">red</span><span class="small">Compose crea una red: <code>api</code> llega a <code>db</code> por nombre.</span></div>
    <div style="grid-template-columns:170px 1fr"><span class="k orange">environment</span><span class="small">Configuración por variables.</span></div>
    <div style="grid-template-columns:170px 1fr"><span class="k orange">volumes</span><span class="small">Datos que sobreviven.</span></div>
    <div style="grid-template-columns:170px 1fr"><span class="k orange">depends_on</span><span class="small">Orden de arranque, no "base de datos lista".</span></div>
  </div>
  <div class="note-box warn" style="margin-top:18px"><strong>Producción:</strong> gestión de secretos (nada de contraseñas en el YAML) y <em>healthchecks</em> para la base de datos.</div>
</div>
</div>

<p class="source">Fuentes: Docker Compose docs; "Control startup order"; "Use secrets in Compose", docs.docker.com</p>

Note:
**Objetivo:** presentar Compose como la forma declarativa de describir aplicaciones con varios contenedores.

**Tiempo:** 1:00 · acumulado 32:00

- Problema: con varios servicios, encadenar `docker run` a mano es frágil. **Compose** describe toda la aplicación en un archivo y la levanta con `docker compose up`.
- Recorre los fragmentos del YAML:
  - `api`: se construye desde el Dockerfile local y publica el 8000.
  - `depends_on`: arranca `db` antes que `api`.
  - `db`: imagen oficial de Postgres 16, configurada por variables de entorno.
  - `volumes`: un volumen con nombre para los datos.
- Networking gratis: Compose crea una red para el proyecto; desde `api`, el host de la base de datos es literalmente `db`.
- **Dos advertencias honestas:**
  - `depends_on` simple solo garantiza el **orden de arranque**, no que Postgres esté listo para aceptar conexiones. Para eso: `healthcheck` en `db` y `condition: service_healthy`.
  - `POSTGRES_PASSWORD: example` está bien en una demo, **nunca** en producción. Usa secretos.
- Este archivo está en `demo/compose.yaml` y es válido (`docker compose config`).

**Transición:** "Compose es perfecto para una máquina. ¿Y si necesitamos cien máquinas?"

**Fuentes:**
- https://docs.docker.com/compose/
- https://docs.docker.com/compose/how-tos/startup-order/
- https://docs.docker.com/compose/how-tos/use-secrets/

---

<!-- .slide: data-block="VI · Más allá de Docker" data-block-title="Más allá de Docker" -->

## Un contenedor es sencillo. Miles de contenedores son otro problema.

<div class="row" style="margin-top:10px;gap:30px;align-items:center">
  <div class="center" style="flex:0 0 200px">
    <div class="ctr"><span>api</span></div>
    <p class="xsmall muted" style="margin-top:8px">1 contenedor<br>1 máquina</p>
  </div>
  <div class="orange" style="font-size:44px">→</div>
  <div class="grid-3 fragment" style="flex:1;gap:16px">
    <div class="server"><div class="srv-head"><span>nodo-1</span><span class="leds">●●</span></div><div class="row wrap" style="gap:6px"><div class="ctr xs"></div><div class="ctr xs"></div><div class="ctr xs blue"></div><div class="ctr xs green"></div><div class="ctr xs"></div></div></div>
    <div class="server" style="border-color:var(--red);border-style:dashed"><div class="srv-head"><span class="red">nodo-2 ✕ caído</span><span class="red">●●</span></div><div class="row wrap" style="gap:6px;opacity:.3"><div class="ctr xs"></div><div class="ctr xs blue"></div><div class="ctr xs"></div></div></div>
    <div class="server"><div class="srv-head"><span>nodo-3</span><span class="leds">●●</span></div><div class="row wrap" style="gap:6px"><div class="ctr xs blue"></div><div class="ctr xs green"></div><div class="ctr xs"></div><div class="ctr xs fragment"></div><div class="ctr xs blue fragment"></div><div class="ctr xs fragment"></div></div></div>
  </div>
</div>

<div class="grid-4" style="grid-template-columns:repeat(5,1fr);margin-top:34px;gap:16px">
  <div class="card fragment"><h3>Scheduling</h3><p>¿En qué máquina corre cada contenedor?</p></div>
  <div class="card fragment"><h3>Replicación</h3><p>¿Cuántas copias deben existir?</p></div>
  <div class="card fragment"><h3>Recuperación</h3><p>¿Quién los reinicia si un nodo cae?</p></div>
  <div class="card fragment"><h3>Escalado</h3><p>¿Cómo crecer con la demanda?</p></div>
  <div class="card fragment"><h3>Balanceo</h3><p>¿Cómo repartir el tráfico entre réplicas?</p></div>
</div>

Note:
**Objetivo:** motivar la orquestación a partir de problemas concretos.

**Tiempo:** 0:45 · acumulado 32:45

- Un contenedor en tu laptop: trivial. Una empresa con cientos de servicios, cada uno con varias réplicas, repartidos en decenas de servidores: imposible de gestionar a mano.
- Muestra el diagrama: el nodo 2 cae y sus contenedores **reaparecen** en el nodo 3 (los fragmentos). Nadie lo hizo a mano; alguien tiene que hacerlo de forma automática.
- Recorre las cinco preguntas: dónde (*scheduling*), cuántas (replicación), quién repara (recuperación), cómo crecer (escalado) y cómo repartir el tráfico (balanceo).
- Analogía: es la terminal portuaria moderna. No basta con cajas estándar; necesitas un sistema que decida qué grúa mueve qué caja, a qué barco, en qué orden.

**Transición:** "La respuesta que se impuso en la industria tiene nombre griego: timonel".

---

## Kubernetes: orquestando contenedores.

<div class="cols c-60-40" style="margin-top:-6px">
  <div class="card" style="padding:16px 18px;border-style:dashed">
    <div class="mono xsmall muted" style="margin-bottom:8px">CLÚSTER</div>
    <div class="layer hyper" style="text-align:left;padding:10px 14px"><strong>Control Plane</strong> <span class="mono" style="color:var(--muted)">· API server · scheduler · controllers · etcd</span></div>
    <div class="arrow-down" style="text-align:center;color:var(--orange);height:30px">↓ ↓ ↓</div>
    <div class="grid-3" style="gap:12px">
      <div class="server" style="padding:10px"><div class="srv-head"><span>Nodo 1</span></div><div class="mono xsmall muted">kubelet · runtime</div><div class="card" style="padding:8px;border-style:dashed;border-color:var(--green);background:transparent"><div class="mono xsmall green" style="margin-bottom:4px">Pod</div><div class="ctr xs"></div></div><div class="card" style="padding:8px;border-style:dashed;border-color:var(--green);background:transparent"><div class="mono xsmall green" style="margin-bottom:4px">Pod</div><div class="row" style="gap:4px"><div class="ctr xs blue"></div><div class="ctr xs gray"></div></div></div></div>
      <div class="server" style="padding:10px"><div class="srv-head"><span>Nodo 2</span></div><div class="mono xsmall muted">kubelet · runtime</div><div class="card" style="padding:8px;border-style:dashed;border-color:var(--green);background:transparent"><div class="mono xsmall green" style="margin-bottom:4px">Pod</div><div class="ctr xs"></div></div><div class="card" style="padding:8px;border-style:dashed;border-color:var(--green);background:transparent"><div class="mono xsmall green" style="margin-bottom:4px">Pod</div><div class="ctr xs green"></div></div></div>
      <div class="server" style="padding:10px"><div class="srv-head"><span>Nodo 3</span></div><div class="mono xsmall muted">kubelet · runtime</div><div class="card" style="padding:8px;border-style:dashed;border-color:var(--green);background:transparent"><div class="mono xsmall green" style="margin-bottom:4px">Pod</div><div class="ctr xs"></div></div></div>
    </div>
  </div>
  <div class="legend" style="gap:12px">
    <div style="grid-template-columns:150px 1fr"><span class="k orange">Pod</span><span class="small">La unidad mínima: uno o más contenedores que comparten red.</span></div>
    <div style="grid-template-columns:150px 1fr" class="fragment"><span class="k orange">Deployment</span><span class="small">"Quiero 3 réplicas de esta imagen". Kubernetes lo mantiene.</span></div>
    <div style="grid-template-columns:150px 1fr" class="fragment"><span class="k orange">Service</span><span class="small">Una dirección estable que balancea entre los Pods.</span></div>
    <div class="note-box fragment" style="display:block;font-size:21px"><strong>No requiere Docker Engine.</strong> Usa cualquier runtime compatible con CRI (containerd, CRI-O). Las imágenes construidas con Docker siguen funcionando: son OCI.</div>
  </div>
</div>

<p class="takeaway fragment" style="font-size:29px">Docker hizo accesibles los contenedores; Kubernetes hizo manejable su orquestación a gran escala.</p>

Note:
**Objetivo:** dar un modelo mental mínimo y correcto de Kubernetes, sin profundizar.

**Tiempo:** 1:15 · acumulado 34:00

- Kubernetes (del griego "timonel") lo presentó Google en **junio de 2014**, inspirado en su experiencia con sistemas internos como Borg. En 2015 llegó la versión 1.0 y el proyecto se entregó a la recién creada **CNCF**.
- **Clúster:** un conjunto de máquinas. El **Control Plane** es el cerebro: guarda el estado deseado (en etcd), decide dónde va cada cosa (scheduler) y corrige las diferencias (controllers). Los **nodos** ejecutan el trabajo mediante el **kubelet** y un runtime de contenedores.
- Tres objetos para recordar:
  - **Pod:** uno o más contenedores que se despliegan juntos y comparten red.
  - **Deployment:** describe el estado deseado ("3 réplicas de `api:1.0`") y Kubernetes lo mantiene: si un Pod muere, crea otro.
  - **Service:** una dirección estable delante de Pods que cambian.
- La idea más importante es el modelo **declarativo**: no dices *haz esto*, dices *quiero esto*, y el sistema converge.
- Aclaración frecuente: desde Kubernetes 1.24 (2022) se eliminó *dockershim*; Kubernetes no usa Docker Engine directamente, sino runtimes CRI como containerd o CRI-O. Las imágenes hechas con `docker build` funcionan igual porque son **OCI**. Esto lleva directo a la siguiente diapositiva.

**Transición:** "¿Por qué una imagen construida con una herramienta se ejecuta en otra? Por lo mismo que una caja de Maersk cabe en un tren de otra empresa: un estándar".

**Fuentes:**
- https://kubernetes.io/blog/2018/07/20/the-history-of-kubernetes-the-community-behind-it/
- https://kubernetes.io/docs/concepts/overview/components/
- https://kubernetes.io/docs/concepts/workloads/pods/
- https://kubernetes.io/docs/concepts/workloads/controllers/deployment/
- https://kubernetes.io/docs/concepts/services-networking/service/
- https://kubernetes.io/blog/2022/02/17/dockershim-faq/

---

## La estandarización del software.

<p class="lead" style="margin-bottom:22px"><strong style="color:var(--text)">Open Container Initiative (OCI)</strong> · creada el 22 de junio de 2015 bajo la Linux Foundation, por Docker, CoreOS y otros actores del sector.</p>

<div class="grid-3">
  <div class="card accent-orange fragment"><span class="num">image-spec</span><h3>Image Specification</h3><p>Qué es una imagen: capas, manifiesto y configuración.</p></div>
  <div class="card accent-blue fragment"><span class="num" style="color:var(--blue)">runtime-spec</span><h3>Runtime Specification</h3><p>Cómo se ejecuta un contenedor a partir de un <em>bundle</em> en disco.</p></div>
  <div class="card accent-green fragment"><span class="num" style="color:var(--green)">distribution-spec</span><h3>Distribution Specification</h3><p>Cómo se suben y descargan imágenes de un registry (API).</p></div>
</div>

<div class="row fragment" style="margin-top:34px;gap:24px;justify-content:center">
  <div class="card" style="text-align:center;flex:0 0 400px"><span class="num">1961</span><h3>ISO/TC 104</h3><p>La caja de acero estándar.</p></div>
  <div class="orange" style="font-size:44px">↔</div>
  <div class="card" style="text-align:center;flex:0 0 400px"><span class="num" style="color:var(--blue)">2015</span><h3>OCI</h3><p>La "caja" de software estándar.</p></div>
</div>

<p class="takeaway fragment">La interoperabilidad necesita estándares compartidos.</p>

<p class="source">Fuentes: opencontainers.org/about/overview; github.com/opencontainers (image-spec, runtime-spec, distribution-spec).</p>

Note:
**Objetivo:** cerrar el arco narrativo: la estandarización como verdadera revolución, en los dos mundos.

**Tiempo:** 1:00 · acumulado 35:00

- Con el éxito de Docker aparecieron formatos y runtimes alternativos. Existía el riesgo de repetir la historia naval: cada empresa con su propia "caja".
- En **junio de 2015** se creó la **OCI** bajo la Linux Foundation, impulsada por Docker, CoreOS y otros actores. Docker aportó su formato y su runtime (que se convirtió en runc).
- Tres especificaciones:
  - **Image Spec:** cómo es una imagen (capas, manifiesto, configuración).
  - **Runtime Spec:** cómo un runtime ejecuta un contenedor a partir de un *bundle* en disco.
  - **Distribution Spec:** la API para empujar y descargar imágenes de un registry.
- Gracias a esto, una imagen hecha con Docker se ejecuta con Podman, con containerd o en Kubernetes, y se aloja en cualquier registry compatible.
- El paralelo, explícito: **ISO/TC 104 (1961) ↔ OCI (2015)**. La caja de McLean cambió el mundo cuando todos acordaron sus medidas. La imagen de Docker cambió la industria cuando todos acordaron su formato.

**Transición:** "Con el estándar en su sitio, el ecosistema pudo especializarse. Veamos quién hace qué hoy".

**Fuentes:**
- https://opencontainers.org/about/overview/
- https://github.com/opencontainers/image-spec
- https://github.com/opencontainers/runtime-spec
- https://github.com/opencontainers/distribution-spec

---

## El ecosistema actual.

<div style="display:grid;grid-template-columns:260px 1fr 1fr 1fr;gap:12px 16px;margin-top:0;align-items:stretch">
  <div class="mono xsmall muted" style="align-self:center">ORQUESTACIÓN / ENTRADA</div>
  <div class="layer hyper"><strong>Kubernetes</strong><br><span class="mono">kubelet</span></div>
  <div class="layer" style="border-color:var(--blue)"><strong>Docker</strong><br><span class="mono">CLI + dockerd</span></div>
  <div class="layer" style="border-color:#9333EA"><strong>Podman</strong><br><span class="mono">sin daemon</span></div>
  <div class="mono xsmall muted" style="align-self:center">INTERFAZ</div>
  <div class="layer lib"><strong>CRI</strong><br><span class="mono">Container Runtime Interface</span></div>
  <div class="layer lib"><span class="mono">API de Docker Engine</span></div>
  <div class="layer lib"><span class="mono">libpod</span></div>
  <div class="mono xsmall muted fragment" data-fragment-index="1" style="align-self:center">GESTIÓN DE CONTENEDORES</div>
  <div class="layer runtime fragment" data-fragment-index="1"><strong>containerd</strong> o <strong>CRI-O</strong></div>
  <div class="layer runtime fragment" data-fragment-index="1"><strong>containerd</strong></div>
  <div class="layer runtime fragment" data-fragment-index="1"><span class="mono">conmon</span> (monitor)</div>
  <div class="mono xsmall muted fragment" data-fragment-index="2" style="align-self:center">RUNTIME OCI</div>
  <div class="layer app fragment" data-fragment-index="2" style="grid-column:span 3"><strong>runc</strong> <span class="mono">(u otros runtimes OCI, como crun)</span></div>
  <div class="mono xsmall muted fragment" data-fragment-index="3" style="align-self:center">AISLAMIENTO</div>
  <div class="layer kernel fragment" data-fragment-index="3" style="grid-column:span 3"><strong>Kernel Linux</strong> · namespaces · cgroups</div>
</div>

<p class="takeaway blue-bar fragment" data-fragment-index="4">Herramientas distintas, responsabilidades distintas, el mismo estándar y el mismo kernel.</p>

<p class="source">Fuentes: Kubernetes docs "Container Runtime Interface (CRI)"; cri-o.io; cncf.io/projects/containerd; docs.podman.io; github.com/opencontainers/runc.</p>

Note:
**Objetivo:** ordenar el "zoológico" de nombres por responsabilidades.

**Tiempo:** 1:00 · acumulado 36:00

- Lee la columna izquierda: cada fila es una **responsabilidad**, no una marca.
- Columna Kubernetes: el **kubelet** habla con el runtime mediante la **CRI** (Container Runtime Interface). Del otro lado responde **containerd** o **CRI-O**, que gestionan imágenes y contenedores y delegan la ejecución en un **runtime OCI** como **runc**.
- Columna Docker: CLI → dockerd → containerd → runc. Lo vimos en la diapositiva 23.
- Columna Podman: alternativa de Red Hat **sin daemon** central; cada contenedor tiene un pequeño monitor (conmon) y se ejecuta con un runtime OCI (runc o crun, según la distribución). Su CLI es compatible con la de Docker.
- Todo termina en el mismo sitio: el **kernel Linux** con namespaces y cgroups, que es donde empezamos en el bloque IV.
- Mensaje: no son competidores en todo; muchas veces son **capas** de la misma pila. "Docker vs. Kubernetes" es una comparación mal planteada.

**Transición:** "Entonces, ¿debemos meterlo todo en contenedores?"

**Fuentes:**
- https://kubernetes.io/docs/concepts/architecture/cri/
- https://cri-o.io/
- https://www.cncf.io/projects/containerd/
- https://docs.podman.io/en/latest/
- https://github.com/opencontainers/runc

---

<!-- .slide: data-block="VII · Conclusión" data-block-title="Conclusión" -->

## ¿Cuándo tiene sentido utilizar contenedores?

<div class="grid-3" style="margin-top:4px;gap:18px">
  <div class="card accent-green"><h3>Desarrollo local</h3><p>Levantar Postgres, Redis o Kafka en segundos, sin instalarlos.</p></div>
  <div class="card accent-green"><h3>CI/CD</h3><p>El mismo entorno para compilar, probar y desplegar.</p></div>
  <div class="card accent-green"><h3>Microservicios</h3><p>Servicios independientes, cada uno con sus dependencias.</p></div>
  <div class="card accent-green"><h3>Entornos reproducibles</h3><p>Una imagen versionada = un entorno que se puede reconstruir.</p></div>
  <div class="card accent-green"><h3>Despliegues en la nube</h3><p>Formato común para ECS, Cloud Run, AKS, EKS, GKE…</p></div>
  <div class="card accent-green"><h3>Sistemas distribuidos</h3><p>Escalar y reemplazar piezas con orquestación.</p></div>
</div>

<div class="note-box warn fragment" style="margin-top:22px"><strong>No siempre es la mejor opción.</strong> Piénsalo dos veces si necesitas otro kernel o módulos de kernel propios, aislamiento fuerte entre clientes no confiables, aplicaciones de escritorio con interfaz gráfica, o si tu equipo no puede asumir la complejidad operativa extra.</div>

Note:
**Objetivo:** dar criterio práctico, no fanatismo.

**Tiempo:** 0:45 · acumulado 36:45

- Recorre los seis escenarios rápido, con un ejemplo concreto de tu experiencia si lo tienes: "en mi equipo, el onboarding pasó de un día a un `docker compose up`".
- Dedica tiempo al recuadro de advertencia, que es lo que distingue a un ingeniero de un evangelista:
  - Si necesitas otro kernel, módulos del kernel o un sistema operativo distinto: VM.
  - Multi-tenant con código no confiable: el aislamiento del kernel compartido puede no bastar; considera VMs o sandboxes (por ejemplo, gVisor o Kata Containers).
  - Un script sencillo o un monolito estable en un solo servidor quizá no gane nada con Kubernetes. Los contenedores **añaden** capas que hay que operar, monitorizar y asegurar.
- Frase útil: "Los contenedores son una herramienta de empaquetado y aislamiento, no un objetivo en sí mismos".

**Transición:** "Volvamos al principio, al muelle de Nueva Jersey, para cerrar el círculo".

**Pregunta opcional:** "¿Qué no meterían nunca en un contenedor?"

---

## No se trata solamente de empaquetar aplicaciones.

<div class="grid-4" style="margin-top:4px;gap:18px">
  <div class="card accent-orange fragment"><span class="num">01</span><h3>Abstracción</h3><p>Al barco no le importa qué hay en la caja. Al servidor no le importa en qué lenguaje está la app.</p></div>
  <div class="card accent-blue fragment"><span class="num" style="color:var(--blue)">02</span><h3>Aislamiento</h3><p>La carga va protegida en su caja. Los procesos, en sus namespaces y cgroups.</p></div>
  <div class="card accent-green fragment"><span class="num" style="color:var(--green)">03</span><h3>Portabilidad</h3><p>Barco → tren → camión. Laptop → servidor → nube.</p></div>
  <div class="card fragment" style="border-top:4px solid var(--text)"><span class="num" style="color:var(--text)">04</span><h3>Estandarización</h3><p>ISO/TC 104 para el acero. OCI para el software.</p></div>
</div>

<div class="row fragment" style="justify-content:center;gap:22px;margin-top:34px">
  <img class="icon" src="assets/icons/ship.svg" alt=""><div class="ctr"><span>carga</span></div>
  <span class="muted" style="font-size:34px">≈</span>
  <div class="ctr blue"><span>app:1.0</span></div><img class="icon" src="assets/icons/server.svg" alt="">
</div>

<p class="takeaway fragment" style="font-size:32px">La innovación no estaba solamente en la caja. Estaba en conseguir que todo el sistema pudiera trabajar con ella.</p>

Note:
**Objetivo:** sintetizar la charla en cuatro principios y la frase final.

**Tiempo:** 1:15 · acumulado 38:00

- Recorre los cuatro principios, cada uno con su doble lectura (puerto / software):
  1. **Abstracción:** una interfaz estándar oculta lo que hay dentro.
  2. **Aislamiento:** lo de dentro no afecta a lo de fuera ni a los vecinos.
  3. **Portabilidad:** la misma unidad viaja entre medios distintos sin reempaquetarse.
  4. **Estandarización:** sin acuerdo sobre la interfaz, no hay ecosistema.
- Retoma la pregunta de la diapositiva 3: ¿cómo funciona la misma app en mi laptop, en un servidor y en AWS? Porque viaja **con su entorno** dentro de una unidad estándar que todos los "puertos" saben manejar.
- Pausa. Lee la frase final despacio, mirando al público, no a la pantalla.

**Transición:** "Muchas gracias. Ahora, lo mejor: sus preguntas".

---

<!-- .slide: class="cover no-kicker" data-background-image="assets/images/terminal-bayport-houston.jpg" data-background-opacity="0.22" data-background-size="cover" -->

<p class="cover-kicker">Gracias</p>

<h1 style="font-size:110px">Preguntas<br><span class="accent">y discusión.</span></h1>

<p class="subtitle">Contenedores desde cero: Empaquetando ideas.</p>

<div class="meta">
  <div><b>Presentador</b><span>Andres Quintero Bedoya</span></div>
  <div><b>Instagram</b><span class="mono">@dres.dev</span></div>
  <div><b>Evento</b><span>CNCF Medellín · 5 de diciembre de 2026</span></div>
</div>

<p class="source">Fondo: Bayport Container Terminal, Houston, destino del <em>Ideal X</em> en 1956. Foto: formulanone, CC BY-SA 2.0, Wikimedia Commons.</p>

Note:
**Objetivo:** cerrar con calma y abrir la conversación.

**Tiempo:** 2:00 · acumulado 40:00 (amplía la ronda de preguntas solo si el evento lo permite)

- Agradece de nuevo a la comunidad CNCF Medellín. Invita a escribirte por Instagram (@dres.dev) para preguntas posteriores.
- El fondo es una terminal de contenedores en **Houston**, el puerto al que llegó el *Ideal X* en 1956. Un buen cierre simbólico si te queda un segundo.
- Preguntas que suelen salir, con respuesta corta preparada:
  - *"¿Docker en Mac/Windows?"* → Docker Desktop corre una VM Linux ligera; los contenedores Linux necesitan un kernel Linux.
  - *"¿Son seguros los contenedores?"* → Aíslan, pero comparten kernel: menos aislamiento que una VM. Usa usuarios no root, imágenes mínimas y escaneo de vulnerabilidades.
  - *"¿Docker o Podman?"* → Ambos producen y ejecutan imágenes OCI; Podman no usa daemon. Para empezar, cualquiera vale.
  - *"¿Necesito Kubernetes?"* → Probablemente no al principio. Compose y una plataforma gestionada cubren mucho.
- Si no hay preguntas, lanza una: "¿Qué otra industria creen que se transformó por un estándar?" (USB, HTTP, los enchufes, los rieles de tren…).

**Referencias completas:** ver `REFERENCES.md` en el repositorio.
