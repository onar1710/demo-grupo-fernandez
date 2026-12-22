(function () {
  "use strict";

  const products = {
    rotulas: {
      name: "Rótulas",
      description: "En la suspensión, la rótula articula las piezas que acompañan el movimiento de la rueda al girar y superar irregularidades. Como fabricantes, atendemos consultas de distribuidores que buscan referencias adecuadas para sus mercados.",
      types: ["Rótulas superiores", "Rótulas inferiores", "Rótulas de montaje atornillado o a presión"],
    },
    "barras-estabilizadoras": {
      name: "Barras estabilizadoras",
      description: "La barra estabilizadora une ambos lados de la suspensión y ayuda a controlar la inclinación del vehículo en las curvas. Para elegir una referencia es importante conocer su posición y la aplicación vehicular.",
      types: ["Barras delanteras", "Barras traseras", "Barras para distintas aplicaciones vehiculares"],
    },
    amortiguadores: {
      name: "Amortiguadores",
      description: "El amortiguador controla las oscilaciones de la suspensión después de cada irregularidad del camino. Desde fábrica acompañamos la selección según el eje y el tipo de vehículo que atiende tu negocio.",
      types: ["Amortiguadores delanteros", "Amortiguadores traseros", "Amortiguadores hidráulicos o de gas"],
    },
    muelles: {
      name: "Muelles",
      description: "Ya sean helicoidales o de láminas, los muelles soportan carga y permiten el recorrido de la suspensión. Su elección depende del diseño del vehículo y de la aplicación para la que fue concebido.",
      types: ["Muelles helicoidales", "Muelles de láminas", "Muelles delanteros o traseros"],
    },
    "extremos-barra-direccion": {
      name: "Extremos de la barra de dirección",
      description: "El extremo de la barra de dirección transmite el movimiento hacia la rueda mediante una articulación. Nuestro equipo puede ayudarte a identificar la posición y la referencia que necesita tu cliente.",
      types: ["Extremos de dirección", "Referencias para lado izquierdo", "Referencias para lado derecho"],
    },
    terminales: {
      name: "Terminales",
      description: "Los terminales forman parte de las conexiones de la dirección y permiten que sus componentes se articulen durante el recorrido. Consultar medidas y compatibilidad resulta esencial antes de seleccionar una pieza.",
      types: ["Terminales interiores", "Terminales exteriores", "Terminales para distintas aplicaciones vehiculares"],
    },
    "barras-acoplamiento": {
      name: "Barras de acoplamiento",
      description: "Dentro del conjunto de dirección, las barras de acoplamiento transmiten el movimiento entre sus componentes. Trabajamos con clientes comerciales que necesitan identificar aplicaciones y referencias específicas.",
      types: ["Barras axiales", "Barras de acoplamiento de dirección", "Barras para distintas aplicaciones vehiculares"],
    },
    "barras-torsion": {
      name: "Barras de torsión",
      description: "Una barra de torsión se deforma al recibir carga y actúa como elemento elástico de la suspensión. La posición, las dimensiones y la aplicación son datos importantes para seleccionar la referencia.",
      types: ["Barras de torsión delanteras", "Barras de torsión traseras", "Barras para distintas aplicaciones vehiculares"],
    },
    "palanca-intermedia-direccion": {
      name: "Palanca intermedia de dirección",
      description: "En los sistemas de dirección que la incorporan, la palanca intermedia sostiene y guía la conexión entre sus elementos. Consulta con nuestro equipo las aplicaciones correspondientes a tu línea de vehículos.",
      types: ["Palancas intermedias de dirección", "Conjuntos con soporte", "Opciones para distintas aplicaciones vehiculares"],
    },
    "brazo-controlador": {
      name: "Brazo controlador / control ARM",
      description: "El brazo controlador vincula la rueda con el chasis y guía su recorrido junto con las demás piezas de suspensión. Como fabricantes, brindamos atención comercial para identificar la posición y aplicación requeridas.",
      types: ["Brazos superiores", "Brazos inferiores", "Brazos para lado izquierdo o derecho"],
    },
    bujes: {
      name: "Bujes", category: "Sistemas de suspensión",
      description: "Los bujes se instalan en puntos de unión de la suspensión, donde permiten movimiento y ayudan a aislar vibraciones. Desde fábrica orientamos la consulta según la medida y el componente de montaje.",
      types: ["Bujes de brazo de suspensión", "Bujes de barra estabilizadora", "Bujes para distintas aplicaciones"],
    },
    "01_valvula_rotativa": {
      name: "Válvula rotativa", category: "Sistemas de dirección",
      description: "La válvula rotativa dirige el flujo hidráulico en determinados sistemas de dirección asistida. Su configuración debe corresponder al conjunto de dirección y al vehículo.",
      types: ["Válvulas para dirección hidráulica", "Componentes de válvula", "Referencias según aplicación"],
    },
    "02_columna_direccion": {
      name: "Columna de dirección", category: "Sistemas de dirección",
      description: "La columna conecta el volante con el mecanismo de dirección y transmite el giro del conductor. Podemos orientar la búsqueda de referencias para diferentes configuraciones vehiculares.",
      types: ["Columnas de dirección", "Componentes de columna", "Referencias según vehículo"],
    },
    "04_brazo_mando": {
      name: "Brazo de mando", category: "Sistemas de dirección",
      description: "El brazo de mando participa en la transmisión del movimiento dentro de determinados conjuntos de dirección. Antes de solicitarlo conviene identificar el sistema y sus puntos de montaje.",
      types: ["Brazos de mando de dirección", "Referencias según sistema", "Aplicaciones por vehículo"],
    },
    "05_cremalleras_flechas": {
      name: "Cremalleras / flechas", category: "Sistemas de dirección",
      description: "Las cremalleras y flechas forman parte de mecanismos que transmiten el giro de la dirección. Nuestro equipo comercial ayuda a identificar la pieza adecuada según el conjunto y la aplicación.",
      types: ["Cremalleras de dirección", "Flechas de dirección", "Componentes según sistema"],
    },
    "06_bomba_hidraulica": {
      name: "Bomba hidráulica", category: "Sistemas de dirección",
      description: "La bomba hidráulica proporciona presión al fluido de los sistemas de dirección asistida que la utilizan. Como fabricantes, ayudamos a revisar conexiones, montaje y aplicación al consultar una referencia.",
      types: ["Bombas de dirección hidráulica", "Bombas con distintas conexiones", "Referencias según vehículo"],
    },
    "07_pitman_bieleta": {
      name: "Brazo pitman / bieleta de dirección", category: "Sistemas de dirección",
      description: "El brazo pitman y las bieletas intervienen en el enlace que transmite el movimiento de la dirección. Cada componente debe seleccionarse según su posición y el diseño del vehículo.",
      types: ["Brazos pitman", "Bieletas de dirección", "Referencias según posición"],
    },
    "08_paliers_semiejes": {
      name: "Paliers / semi-ejes", category: "Sistemas de dirección",
      description: "Los paliers o semi-ejes transmiten el giro desde la transmisión hacia las ruedas motrices. Su longitud, estriado y lado de montaje son datos importantes al consultar una referencia.",
      types: ["Semi-ejes izquierdos", "Semi-ejes derechos", "Paliers para distintas aplicaciones"],
    },
    "10_junta_tripode": {
      name: "Junta trípode", category: "Sistemas de dirección",
      description: "La junta trípode permite transmitir el giro en ciertos semi-ejes mientras acompaña los cambios de longitud y ángulo del conjunto. Consulta su compatibilidad con el vehículo y la transmisión.",
      types: ["Juntas trípode interiores", "Trípodes de semi-eje", "Referencias por estriado y medida"],
    },
    guardapolvos: {
      name: "Guardapolvos", category: "Sistemas de dirección",
      description: "El guardapolvo protege articulaciones y componentes móviles frente a suciedad y humedad. Su forma y dimensiones deben coincidir con la pieza donde se instala.",
      types: ["Guardapolvos de dirección", "Guardapolvos de junta homocinética", "Referencias según montaje"],
    },
    "01_engranaje_de_leva": {
      name: "Engranajes de leva", category: "Sistemas de motor",
      description: "El engranaje de leva interviene en la sincronización del árbol de levas con el mecanismo de distribución. Consulta con fábrica las referencias apropiadas para cada motor.",
      types: ["Engranajes de árbol de levas", "Engranajes de distribución", "Referencias según motor"],
    },
    "02_cuerpo_de_aceleracion": {
      name: "Cuerpos de aceleración", category: "Sistemas de motor",
      description: "El cuerpo de aceleración regula el paso de aire hacia el motor. Su compatibilidad depende de elementos como el sistema de control, las conexiones y la aplicación.",
      types: ["Cuerpos de aceleración mecánicos", "Cuerpos de aceleración electrónicos", "Referencias según motor"],
    },
    "03_culata": {
      name: "Culatas", category: "Sistemas de motor",
      description: "La culata cierra la parte superior de los cilindros y aloja conductos y componentes del motor. Para una selección correcta es fundamental identificar el código y la configuración del motor.",
      types: ["Culatas para motores a gasolina", "Culatas para motores diésel", "Componentes según motor"],
    },
    "04_junta_empacadura": {
      name: "Juntas / empacaduras", category: "Sistemas de motor",
      description: "Las juntas y empacaduras sellan superficies de unión del motor para separar fluidos y gases. Ofrecemos atención comercial para consultar medidas y aplicaciones.",
      types: ["Juntas de culata", "Juntas de tapa de válvulas", "Empacaduras para otras uniones"],
    },
    "05_kit_cadena_distribucion": {
      name: "Kit cadena de distribución", category: "Sistemas de motor",
      description: "La cadena de distribución sincroniza el movimiento de componentes internos del motor. Un kit puede reunir diferentes piezas del sistema; consulta con fábrica la composición de cada referencia.",
      types: ["Cadenas de distribución", "Guías y tensores", "Kits según motor"],
    },
    "06_sellos_estoperas_retenes": {
      name: "Sellos / estoperas / retenes", category: "Sistemas de motor",
      description: "Estos elementos sellan puntos de paso entre piezas del motor y ayudan a contener lubricantes. La posición, las medidas y el material son datos relevantes para consultar una pieza.",
      types: ["Retenes de cigüeñal", "Retenes de árbol de levas", "Sellos para otras posiciones"],
    },
    "07_camisas_bielas_pistones": {
      name: "Camisas / bielas / pistones", category: "Sistemas de motor",
      description: "Camisas, bielas y pistones trabajan en el interior del motor y cumplen funciones distintas durante su funcionamiento. La selección requiere conocer el modelo y las medidas correspondientes.",
      types: ["Camisas de cilindro", "Bielas", "Pistones"],
    },
    poleas: {
      name: "Poleas", category: "Sistemas de motor",
      description: "Las poleas transmiten movimiento mediante correas a distintos componentes del motor. Su diámetro, número de canales y posición ayudan a identificar la referencia necesaria.",
      types: ["Poleas de cigüeñal", "Poleas de accesorios", "Poleas tensoras"],
    },
    bobinas_ignicion: {
      name: "Bobinas de Ignición", category: "Sistema eléctrico",
      description: "La bobina de ignición transforma la tensión eléctrica para producir la chispa que necesita un motor de encendido por chispa. Nuestro equipo de fábrica puede orientar la consulta de conectores y compatibilidad.",
      types: ["Bobinas individuales", "Bobinas tipo riel", "Bobinas para distintas aplicaciones"],
    },
    cables_bujia: {
      name: "Cables de bujía", category: "Sistema eléctrico",
      description: "Los cables de bujía conducen la alta tensión del sistema de encendido hacia las bujías en los motores que los utilizan. Se seleccionan por motor, longitud y conexiones.",
      types: ["Juegos de cables de bujía", "Cables para distintas longitudes", "Referencias según motor"],
    },
    alternador: {
      name: "Alternador", category: "Sistema eléctrico",
      description: "El alternador genera energía eléctrica mientras el motor funciona y contribuye a cargar la batería. Desde fábrica atendemos consultas sobre conexiones, capacidad y montaje.",
      types: ["Alternadores para vehículos livianos", "Alternadores para vehículos comerciales", "Referencias según aplicación"],
    },
    arranque: {
      name: "Arranque", category: "Sistema eléctrico",
      description: "El motor de arranque hace girar inicialmente el motor para ponerlo en marcha. El voltaje, el piñón y los puntos de montaje son importantes al identificar una unidad.",
      types: ["Motores de arranque", "Componentes de arranque", "Referencias por voltaje y aplicación"],
    },
    sensores_automotrices: {
      name: "Sensores", category: "Sistema eléctrico",
      description: "Los sensores recogen información de diferentes sistemas del vehículo para su control y supervisión. Cada tipo mide una variable concreta y requiere conexiones compatibles.",
      types: ["Sensores de temperatura", "Sensores de presión", "Sensores de posición"],
    },
    interruptores_switches: {
      name: "Interruptores (switches)", category: "Sistema eléctrico",
      description: "Los interruptores abren o cierran circuitos para accionar funciones del vehículo. Su selección depende de la función, el conector y la aplicación específica.",
      types: ["Interruptores de encendido", "Interruptores de luces", "Interruptores para otras funciones"],
    },
    caja_de_cambio: {
      name: "Cajas de cambio / cajas de velocidades", category: "Sistema de transmisión",
      description: "La caja de cambios modifica la relación entre el motor y las ruedas para adaptarse a diferentes condiciones de marcha. Consulta el tipo de transmisión y la aplicación que necesita tu mercado.",
      types: ["Cajas manuales", "Cajas automáticas", "Componentes de transmisión"],
    },
    caja_transfer: {
      name: "Cajas transfer", category: "Sistema de transmisión",
      description: "La caja transfer distribuye el movimiento hacia los ejes en vehículos que cuentan con tracción en varias ruedas. La compatibilidad depende de la transmisión y de la configuración del vehículo.",
      types: ["Cajas transfer para doble tracción", "Componentes de caja transfer", "Referencias según vehículo"],
    },
    juntas_de_cardan: {
      name: "Juntas de cardán", category: "Sistema de transmisión",
      description: "La junta de cardán permite transmitir el giro entre ejes que trabajan con cierto ángulo. Para atender tu consulta desde fábrica, necesitamos conocer las medidas y el diseño de sus extremos.",
      types: ["Crucetas de cardán", "Juntas para árbol de transmisión", "Referencias por medida"],
    },
    arbol_de_transmision: {
      name: "Árbol de transmisión", category: "Sistema de transmisión",
      description: "El árbol de transmisión lleva el movimiento entre componentes de la transmisión y el eje motriz. Sus dimensiones y conexiones varían según el vehículo.",
      types: ["Árboles de transmisión", "Componentes de árbol", "Aplicaciones según configuración"],
    },
    auxiliary_brake_cylinder: {
      name: "Cilindros de freno auxiliar", category: "Sistema de frenos",
      description: "El cilindro auxiliar de freno transforma la presión hidráulica en movimiento dentro del conjunto de frenado correspondiente. Para identificarlo se revisan montaje, diámetro y conexiones.",
      types: ["Cilindros auxiliares de rueda", "Cilindros para frenos de tambor", "Referencias según aplicación"],
    },
    brake_master_cylinder: {
      name: "Bombas de freno principal", category: "Sistema de frenos",
      description: "La bomba principal convierte la fuerza aplicada al pedal en presión hidráulica para el sistema de frenos. Nuestro equipo puede orientar la consulta por vehículo y configuración del circuito.",
      types: ["Bombas principales de freno", "Cilindros maestros", "Referencias según sistema"],
    },
    brake_booster: {
      name: "Servofrenos", category: "Sistema de frenos",
      description: "El servofreno asiste la fuerza que el conductor aplica al pedal de freno. Su selección requiere comprobar las conexiones y la compatibilidad con la bomba y el vehículo.",
      types: ["Servofrenos de vacío", "Conjuntos de asistencia de freno", "Referencias según vehículo"],
    },
    brake_rotor: {
      name: "Discos de freno", category: "Sistema de frenos",
      description: "El disco de freno gira junto a la rueda y trabaja con las pastillas para reducir la velocidad. Como fabricantes, atendemos consultas por diámetro, espesor y patrón de montaje.",
      types: ["Discos sólidos", "Discos ventilados", "Discos delanteros o traseros"],
    },
    brake_drum: {
      name: "Tambores de disco", category: "Sistema de frenos",
      description: "El tambor de freno es la superficie interior sobre la que actúan las zapatas en un sistema de tambor. Consulta medidas y aplicación para identificar la referencia correspondiente.",
      types: ["Tambores de freno", "Tambores traseros", "Referencias según diámetro y montaje"],
    },
    hydraulic_clutch_release_bearing: {
      name: "Cojinetes de liberación del embrague hidráulico", category: "Sistema de frenos",
      description: "Este cojinete acciona el embrague mediante presión hidráulica para separar el motor de la transmisión al cambiar de marcha. Su montaje y conexiones deben coincidir con el vehículo.",
      types: ["Cojinetes hidráulicos de embrague", "Collarines hidráulicos", "Referencias según transmisión"],
    },
    brake_dust_shield: {
      name: "Protector contra polvo de freno", category: "Sistema de frenos",
      description: "El protector se sitúa junto al conjunto de freno y ayuda a resguardarlo de suciedad y residuos del camino. Para seleccionarlo es necesario revisar el lado y los puntos de fijación.",
      types: ["Protectores delanteros", "Protectores traseros", "Referencias para lado izquierdo o derecho"],
    },
    brake_cylinder_rebuild_kit: {
      name: "Kits repasadores de cilindros de freno", category: "Sistema de frenos",
      description: "Los kits repasadores agrupan elementos para el mantenimiento de determinados cilindros de freno. El contenido y las medidas deben verificarse frente al cilindro correspondiente.",
      types: ["Kits de sellos", "Componentes para cilindro maestro", "Componentes para cilindro de rueda"],
    },
    radiador_640: {
      name: "Radiadores", category: "Refrigeración automotriz",
      description: "El radiador disipa calor del refrigerante que circula por el motor. Nuestro equipo comercial puede ayudarte a consultar dimensiones, conexiones y aplicaciones.",
      types: ["Radiadores para vehículos livianos", "Radiadores para vehículos comerciales", "Referencias según motor"],
    },
    intercooler_640: {
      name: "Intercoolers", category: "Refrigeración automotriz",
      description: "El intercooler enfría el aire comprimido de admisión en motores sobrealimentados. Su forma, conexiones y espacio de instalación dependen del diseño del vehículo.",
      types: ["Intercoolers aire-aire", "Intercoolers aire-líquido", "Referencias según aplicación"],
    },
    condensador_640: {
      name: "Condensadores", category: "Refrigeración automotriz",
      description: "El condensador del aire acondicionado ayuda a disipar el calor del refrigerante del sistema de climatización. Es importante comprobar medidas y conexiones antes de seleccionarlo.",
      types: ["Condensadores de aire acondicionado", "Condensadores para distintas aplicaciones", "Referencias por medidas"],
    },
    enfriador_aceite_640: {
      name: "Enfriador de aceite", category: "Refrigeración automotriz",
      description: "El enfriador ayuda a disipar calor del aceite en los sistemas que lo incorporan. Consulta si la aplicación corresponde al motor, la transmisión u otro conjunto.",
      types: ["Enfriadores de aceite de motor", "Enfriadores de transmisión", "Referencias según montaje"],
    },
    bomba_agua_640: {
      name: "Bomba de agua", category: "Refrigeración automotriz",
      description: "La bomba de agua impulsa el refrigerante a través del motor y su circuito de enfriamiento. Consulta con nuestro equipo de fábrica indicando el motor y la configuración de montaje.",
      types: ["Bombas de agua mecánicas", "Bombas de agua eléctricas", "Referencias según motor"],
    },
    compresor_640: {
      name: "Compresores", category: "Refrigeración automotriz",
      description: "El compresor hace circular el refrigerante del aire acondicionado mediante su compresión. La polea, las conexiones y el sistema del vehículo son referencias importantes para la consulta.",
      types: ["Compresores de aire acondicionado", "Compresores con distintas poleas", "Referencias según vehículo"],
    },
    tanque_agua_640: {
      name: "Tanques de agua", category: "Refrigeración automotriz",
      description: "El tanque de expansión recibe el refrigerante del circuito y permite controlar su nivel. La forma, las salidas y los puntos de fijación deben corresponder al vehículo.",
      types: ["Tanques de expansión", "Depósitos de refrigerante", "Referencias según montaje"],
    },
    filtro_cabina_640: {
      name: "Filtros de cabina", category: "Refrigeración automotriz",
      description: "El filtro de cabina retiene partículas del aire que entra al habitáculo por el sistema de ventilación. Sus dimensiones y diseño varían según el vehículo.",
      types: ["Filtros de partículas", "Filtros de carbón activado", "Referencias según vehículo"],
    },
    filtros_automotrices: {
      name: "Filtros (aire, aceite, combustible y cabina)", category: "Filtros, faros y carrocería",
      description: "Cada filtro cumple una función distinta: proteger circuitos del motor o limpiar el aire del habitáculo. Desde fábrica atendemos consultas para identificar la aplicación y la referencia.",
      types: ["Filtros de aire", "Filtros de aceite y combustible", "Filtros de cabina"],
    },
    "sensores-carroceria": {
      name: "Sensores", category: "Filtros, faros y carrocería", image: "sensores_automotrices.png",
      description: "Los sensores permiten registrar variables del vehículo y enviar información a sus sistemas de control. La función y el conector ayudan a identificar la pieza requerida.",
      types: ["Sensores de temperatura", "Sensores de presión", "Sensores de posición"],
    },
    "interruptores-carroceria": {
      name: "Interruptores (switches)", category: "Filtros, faros y carrocería", image: "interruptores_switches.png",
      description: "Un interruptor permite activar o interrumpir una función eléctrica del vehículo. Para elegirlo conviene revisar su posición, conexión y aplicación.",
      types: ["Interruptores de luces", "Interruptores de puertas", "Interruptores para otras funciones"],
    },
    amortiguadores_baul: {
      name: "Amortiguadores de baúl", category: "Filtros, faros y carrocería",
      description: "Los amortiguadores de baúl ayudan a levantar y sostener la tapa en los vehículos que los incorporan. Se identifican por longitud, fuerza y tipo de anclaje.",
      types: ["Amortiguadores de baúl", "Resortes de gas para portón", "Referencias según medidas"],
    },
    luces_led_laterales: {
      name: "Luces Led Laterales", category: "Accesorios LED",
      description: "Las luces laterales contribuyen a señalizar el contorno del vehículo. Para tu compra directa con fábrica, consulta las medidas, el voltaje y los requisitos aplicables a tu mercado.",
      types: ["Luces laterales LED", "Marcadores laterales", "Opciones según voltaje y montaje"],
    },
    luces_led_trabajo: {
      name: "Luces Led de Trabajo", category: "Accesorios LED",
      description: "Las luces de trabajo se utilizan para iluminar áreas alrededor de vehículos y equipos. La elección depende del tipo de montaje, la alimentación y el uso previsto.",
      types: ["Faros LED de trabajo", "Luces para equipos", "Opciones según montaje"],
    },
    luces_led_motocicletas: {
      name: "Luces Led para Motocicletas", category: "Accesorios LED",
      description: "La iluminación LED para motocicletas comprende soluciones para distintas posiciones y funciones. Verifica conexiones y normativa local antes de seleccionar una referencia.",
      types: ["Luces delanteras", "Luces traseras", "Luces direccionales"],
    },
    loderas: {
      name: "Loderas", category: "Loderas",
      description: "Las loderas ayudan a reducir la proyección de agua, barro y residuos desde las ruedas. Su tamaño y sistema de fijación deben adecuarse al vehículo.",
      types: ["Loderas delanteras", "Loderas traseras", "Opciones para vehículos comerciales"],
    },
    "lubricantes-gas": {
      name: "Lubricantes para equipos a gas", category: "Lubricantes, refrigerantes y grasas",
      description: "Los lubricantes para equipos a gas se seleccionan según las exigencias del motor y las recomendaciones de su fabricante. Nuestro equipo comercial puede consultar desde fábrica las especificaciones de cada referencia.",
      types: ["Lubricantes para motores a gas", "Aplicaciones estacionarias", "Referencias según especificación"],
    },
    "lubricantes-motos": {
      name: "Lubricantes para motos", category: "Lubricantes, refrigerantes y grasas",
      description: "El lubricante de motocicleta ayuda a reducir la fricción entre las piezas del motor. La viscosidad y la especificación deben corresponder a las indicaciones del fabricante de la moto.",
      types: ["Lubricantes para motores de cuatro tiempos", "Lubricantes para motores de dos tiempos", "Opciones según viscosidad"],
    },
    "lubricantes-marina": {
      name: "Lubricantes para línea marina", category: "Lubricantes, refrigerantes y grasas",
      description: "La línea marina atiende necesidades de lubricación de motores y equipos utilizados en embarcaciones. Cada aplicación requiere comprobar las especificaciones recomendadas.",
      types: ["Lubricantes para motores marinos", "Lubricantes para transmisión marina", "Referencias según aplicación"],
    },
    "lubricantes-transmisiones": {
      name: "Lubricantes para transmisiones", category: "Lubricantes, refrigerantes y grasas",
      description: "Las transmisiones necesitan fluidos compatibles con sus materiales y diseño. Consulta las especificaciones requeridas para cajas manuales o automáticas antes de elegir.",
      types: ["Fluidos para transmisión automática", "Lubricantes para transmisión manual", "Opciones según especificación"],
    },
    "lubricantes-diferenciales": {
      name: "Lubricantes para diferenciales", category: "Lubricantes, refrigerantes y grasas",
      description: "El lubricante del diferencial ayuda a reducir la fricción de sus engranajes durante el funcionamiento. La viscosidad y el nivel de desempeño deben ajustarse a las indicaciones del vehículo.",
      types: ["Aceites para engranajes", "Lubricantes para diferenciales", "Opciones según viscosidad"],
    },
    refrigerantes: {
      name: "Refrigerantes", category: "Lubricantes, refrigerantes y grasas",
      description: "El refrigerante circula por el motor y el radiador para ayudar a controlar la temperatura. Antes de utilizarlo se deben revisar su formulación, concentración y compatibilidad.",
      types: ["Refrigerantes concentrados", "Refrigerantes listos para usar", "Formulaciones según aplicación"],
    },
    "brake-fluid": {
      name: "Líquidos para frenos", category: "Lubricantes, refrigerantes y grasas",
      description: "El líquido de frenos transmite presión en los circuitos hidráulicos de frenado. Es indispensable utilizar únicamente la especificación indicada para cada vehículo.",
      types: ["Líquidos DOT 3", "Líquidos DOT 4", "Otras especificaciones según vehículo"],
    },
    "automotive-grease": {
      name: "Grasas", category: "Lubricantes, refrigerantes y grasas",
      description: "Las grasas lubrican puntos donde se requiere un producto de consistencia semisólida. La selección depende de la carga, temperatura y compatibilidad con el componente.",
      types: ["Grasas para rodamientos", "Grasas multipropósito", "Grasas para aplicaciones específicas"],
    },
    "foaming-engine-cleaner": {
      name: "Limpiador de motor espumoso", category: "Limpiadores del vehículo",
      description: "Este tipo de limpiador se aplica en superficies exteriores del motor para ayudar a retirar suciedad. Consulta las instrucciones de uso y la compatibilidad con cada superficie.",
      types: ["Limpiadores espumosos", "Limpieza exterior de motor", "Presentaciones según aplicación"],
    },
    "brake-parts-cleaner": {
      name: "Limpiador de frenos y partes", category: "Limpiadores del vehículo",
      description: "El limpiador de frenos y partes está destinado a retirar residuos de componentes durante tareas de mantenimiento. Consulta la presentación con nuestro equipo de fábrica y sigue las instrucciones del envase.",
      types: ["Limpiadores de componentes de freno", "Limpiadores de piezas", "Presentaciones según aplicación"],
    },
    "multipurpose-foam-cleaner": {
      name: "Limpiador de espuma multiusos", category: "Limpiadores del vehículo",
      description: "La espuma multiusos se emplea para la limpieza de diferentes superficies del vehículo. Antes de aplicarla, verifica las indicaciones de la etiqueta y prueba su compatibilidad.",
      types: ["Limpiadores para interiores", "Limpiadores espumosos multiusos", "Presentaciones según superficie"],
    },
    "heavy-duty-engine-degreaser": {
      name: "Desengrasante para motores de servicio pesado", category: "Limpiadores del vehículo",
      description: "Un desengrasante para servicio pesado ayuda a retirar acumulaciones de grasa en superficies exteriores. Consulta el modo de aplicación y las precauciones del producto.",
      types: ["Desengrasantes para motor", "Limpieza de equipos de trabajo", "Presentaciones según aplicación"],
    },
    "carb-cleaner": {
      name: "Limpia carburador", category: "Limpiadores del vehículo",
      description: "El limpiador de carburador está destinado a retirar depósitos de componentes del sistema de alimentación. Úsalo siguiendo las instrucciones y precauciones del fabricante.",
      types: ["Limpiadores de carburador", "Limpieza de componentes de admisión", "Presentaciones según aplicación"],
    },
    "throttle-body-intake-cleaner": {
      name: "Limpiador del cuerpo del acelerador y de la entrada de aire", category: "Limpiadores del vehículo",
      description: "Este limpiador se utiliza para remover depósitos en el cuerpo de aceleración y la entrada de aire. Revisa las indicaciones del producto y del fabricante del vehículo antes de aplicarlo.",
      types: ["Limpiadores de cuerpo de aceleración", "Limpiadores de admisión", "Presentaciones según aplicación"],
    },
  };

  const root = document.querySelector("[data-product-detail]");
  const key = new URLSearchParams(window.location.search).get("producto");
  const product = Object.prototype.hasOwnProperty.call(products, key) ? products[key] : null;
  const error = document.querySelector("[data-product-error]");

  if (!product) {
    error.hidden = false;
    return;
  }

  document.title = product.name + " | Grupo Fernández";
  document.querySelector("[data-product-heading]").textContent = product.name;
  root.querySelector("[data-product-category]").textContent = product.category || "Sistemas de suspensión";
  root.querySelector("[data-product-name]").textContent = product.name;
  root.querySelector("[data-product-description]").textContent = product.description;
  const image = root.querySelector("[data-product-image]");
  image.src = "assets/images/imagenes-productos/" + (product.image || key + ".png");
  image.alt = product.name;
  const types = root.querySelector("[data-product-types]");
  product.types.forEach(function (type) {
    const item = document.createElement("li");
    item.textContent = type;
    types.appendChild(item);
  });
  root.hidden = false;
})();
