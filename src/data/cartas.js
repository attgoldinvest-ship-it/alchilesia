// Tarjetas del juego. Todo es dinero ficticio.
// bien: califica la DECISIÓN, no la suerte (null = no había nada que decidir).
// costo: efectivo necesario para elegirla. gasto: se paga de donde haya.
// leccion: dónde se aprende; también decide qué caso sale al terminar una lección.
// gastos / sueldo: cambian cada mes de ahí en adelante.
const activo = (tipo, nombre, valor, flujo, debe = 0) => ({ tipo, nombre, valor, flujo, debe });

export const CARTAS = [
  // ── Negocios ──
  { id: "tortas", tipo: "negocio", leccion: "tm_u2l1", titulo: "El puesto de Lupita", texto: "Lupita amplía su puesto de tortas y busca socio. Te enseña sus cuentas de un año. Pide $30,000.", opciones: [
    { t: "Revisar cuentas y entrar con $30,000", bien: true, costo: 30000, azar: [
      { p: 0.75, efecto: { efectivo: -30000, activo: activo("negocio", "Tortas Lupita", 30000, 900) }, msg: "Va bien: te deja $900 al mes sin que trabajes ahí. Eso es ingreso pasivo." },
      { p: 0.25, efecto: { efectivo: -18000 }, msg: "Cerraron la calle por obras y el negocio no aguantó. Recuperaste $12,000. Decidiste bien, pero hubo mala suerte." },
    ]},
    { t: "Entrar con un préstamo de tarjeta", bien: false, efecto: { deuda: 30000, activo: activo("negocio", "Tortas Lupita", 30000, 900) }, msg: "Ganas $900 al mes, pero la tarjeta te cobra $1,125. Cada mes pierdes." },
    { t: "Pasar", bien: true, efecto: {}, msg: "Se vale. No tienes que tomar todas las oportunidades." },
  ]},
  { id: "lavadoras", tipo: "negocio", leccion: "tm_u3l4", titulo: "Lavandería de autoservicio", texto: "Venden dos lavadoras de monedas ya instaladas en $45,000. Dejan dinero, pero hay que darles mantenimiento.", opciones: [
    { t: "Comprar y apartar para reparaciones", bien: true, costo: 45000, efecto: { efectivo: -45000, activo: activo("negocio", "Lavandería", 45000, 1100) }, msg: "Te deja $1,100 al mes ya descontando el mantenimiento. Así se calcula: después de gastos." },
    { t: "Comprar otras usadas más baratas, sin probarlas", bien: false, costo: 25000, efecto: { efectivo: -25000, activo: activo("negocio", "Lavadoras usadas", 8000, 150) }, msg: "Fallan a cada rato: valen $8,000 y dejan $150 al mes. Lo barato salió caro." },
    { t: "Pasar", bien: true, efecto: {}, msg: "Bien si te dejaba sin dinero para emergencias." },
  ]},
  { id: "curso", tipo: "negocio", leccion: "tm_u6l1", titulo: "Aprender un oficio", texto: "Un curso certificado cuesta $12,000 y te permite cobrar más.", opciones: [
    { t: "Tomarlo", bien: true, costo: 12000, efecto: { efectivo: -12000, sueldo: 1200 }, msg: "Ganas $1,200 más cada mes. Invertir en lo que sabes hacer también cuenta." },
    { t: "Ahora no", bien: true, efecto: {}, msg: "Está bien. Ten a la vista que ganar más ayuda tanto como gastar menos." },
  ]},

  // ── Propiedades ──
  { id: "cuarto", tipo: "propiedad", leccion: "tm_u3l4", titulo: "Cuarto para rentar", texto: "Tu tía vende un cuarto con entrada propia en $60,000. Se renta fácil.", opciones: [
    { t: "Comprarlo con papeles revisados", bien: true, costo: 60000, efecto: { efectivo: -60000, activo: activo("propiedad", "Cuarto", 60000, 750) }, msg: "Te deja $750 al mes. Ojo: si necesitas ese dinero, no se vende de un día para otro." },
    { t: "Pagarlo sin ver escrituras, “es familia”", bien: false, costo: 60000, efecto: { efectivo: -60000, activo: activo("propiedad", "Cuarto en pleito", 35000, 0) }, msg: "Había otro heredero. No puedes rentarlo y vale menos. Los papeles se revisan también con la familia." },
    { t: "Pasar", bien: true, efecto: {}, msg: "Bien pensado si te quedabas sin efectivo." },
  ]},
  { id: "depa", tipo: "propiedad", leccion: "tm_u1l3", titulo: "Depa con crédito", texto: "Cuesta $400,000. Das $80,000 y el banco presta lo demás. La renta paga la mensualidad y sobra algo.", opciones: [
    { t: "Hacer cuentas y comprarlo", bien: true, costo: 80000, efecto: { efectivo: -80000, activo: activo("propiedad", "Depa", 400000, 1300, 320000) }, msg: "Después de pagar al banco te quedan $1,300 al mes. Esta deuda la paga el inquilino, no tú." },
    { t: "Pedir también el enganche prestado", bien: false, efecto: { deuda: 80000, activo: activo("propiedad", "Depa", 400000, 1300, 320000) }, msg: "El depa deja $1,300, pero el préstamo del enganche cuesta $3,000 al mes." },
    { t: "Pasar", bien: true, efecto: {}, msg: "Una propiedad grande no es para todos los momentos." },
  ]},
  { id: "fibra", tipo: "propiedad", leccion: "tm_u3l6", titulo: "Un pedacito de plaza comercial", texto: "Con una FIBRA compras una parte chica de plazas y oficinas en la bolsa, y te reparte rentas.", opciones: [
    { t: "Meter $20,000", bien: true, costo: 20000, efecto: { efectivo: -20000, inmuebles: 20000 }, msg: "Recibes unos $125 al mes sin buscar inquilinos. Su precio también sube y baja." },
    { t: "Pasar", bien: true, efecto: {}, msg: "Primero entiende algo y luego inviertes." },
  ]},
  { id: "inquilino", tipo: "propiedad", leccion: "tm_u3l4", si: (e) => e.activos.some((a) => a.tipo === "propiedad"), titulo: "Se fue tu inquilino", texto: "Hay que pintar por $5,000 y buscar a alguien más.", opciones: [
    { t: "Pintar y firmar contrato", bien: true, efecto: { gasto: 5000 }, msg: "Una propiedad también cuesta: arreglos, impuestos y meses vacíos." },
    { t: "Rentar rápido, sin contrato", bien: false, efecto: { gasto: 15000 }, msg: "No pagó y dejó daños por $15,000. El contrato te protege." },
  ]},
  { id: "plaza", tipo: "propiedad", leccion: "tm_u3l4", si: (e) => e.activos.some((a) => a.tipo === "propiedad"), titulo: "Abren el tren cerca", texto: "Tus propiedades suben 15% de valor.", opciones: [
    { t: "Quedármelas y seguir cobrando renta", bien: true, efecto: { propiedadPct: 0.15 }, msg: "Eso es plusvalía. Se vuelve dinero solo cuando vendes, pero la renta sigue llegando." },
    { t: "Celebrar con un viaje a crédito", bien: false, efecto: { propiedadPct: 0.15, deuda: 20000 }, msg: "Subió el valor de tu propiedad, no tu efectivo. Ahora debes $20,000." },
  ]},

  // ── CETES / ahorro ──
  { id: "cetes", tipo: "ahorro", leccion: "tm_u3l1", titulo: "Ventanilla de CETES", texto: "Le prestas al gobierno y te paga intereses. De lo más seguro, pero rinde poco.", opciones: [
    { t: "Meter $10,000", bien: true, costo: 10000, efecto: { efectivo: -10000, cetes: 10000 }, msg: "Ganan unos $58 al mes. Poquito, pero seguro y constante." },
    { t: "Meter $30,000", bien: true, costo: 30000, efecto: { efectivo: -30000, cetes: 30000 }, msg: "Ganan unos $175 al mes, y en un robo no te los pueden quitar de la casa." },
    { t: "Dejar todo en efectivo en casa", bien: false, efecto: {}, msg: "Un poco a la mano está bien. Todo en casa pierde valor con la inflación y te lo pueden robar." },
  ]},
  { id: "comision", tipo: "ahorro", leccion: "tm_u4l2", titulo: "Lees tu estado de cuenta", texto: "Tu banco te cobra $250 al mes por servicios que no usas.", opciones: [
    { t: "Cancelarlos", bien: true, efecto: { gastos: -250 }, msg: "Tus gastos bajan $250 cada mes. Quitar una comisión es ganancia segura." },
    { t: "Qué flojera", bien: false, efecto: { gasto: 3000 }, msg: "$250 al mes son $3,000 al año. Por eso les dicen el ladrón silencioso." },
  ]},
  { id: "hormiga", tipo: "ahorro", leccion: "tm_u1l5", titulo: "Gastos hormiga", texto: "Apps que no usas y antojos suman $400 al mes.", opciones: [
    { t: "Quitar la mitad", bien: true, efecto: { gastos: -200 }, msg: "Bajaste $200 al mes sin dejar de disfrutar. Eso sí se puede sostener." },
    { t: "Yo me lo merezco", bien: false, efecto: { gastos: 200 }, msg: "Y además se te sumó otra suscripción: $200 más al mes." },
  ]},
  { id: "afore", tipo: "ahorro", leccion: "tm_u6l3", titulo: "Tu Afore del futuro", texto: "Ves que tu ahorro para el retiro no va a alcanzar.", opciones: [
    { t: "Apartar $5,000 para el retiro", bien: true, costo: 5000, efecto: { efectivo: -5000, cetes: 5000 }, msg: "Mientras más pronto empiezas, más tiempo tiene para crecer." },
    { t: "Eso lo veo a los 60", bien: false, efecto: {}, msg: "A los 60 ya no queda tiempo para que crezca. El tiempo vale más que el monto." },
  ]},
  { id: "seguro", tipo: "ahorro", leccion: "tm_u19l3", si: (e) => !e.seguro, titulo: "Un seguro", texto: "Cuesta $300 al mes y cubre la mayor parte de robos y accidentes.", opciones: [
    { t: "Contratarlo", bien: true, efecto: { gastos: 300, seguro: true }, msg: "Pagas poco cada mes para que un golpe grande no te tumbe." },
    { t: "A mí no me pasa nada", bien: false, efecto: {}, msg: "Ojalá. Pero en este tablero hay ladrones y accidentes." },
  ]},

  // ── Bolsa ──
  { id: "canasta", tipo: "mercado", leccion: "tm_u3l2", titulo: "500 empresas en una canasta", texto: "Con un fondo compras un pedacito de muchas empresas. Sube y baja.", opciones: [
    { t: "Meter $15,000", bien: true, costo: 15000, efecto: { efectivo: -15000, fondo: 15000 }, msg: "Repartiste el riesgo entre muchas empresas. Eso es diversificar." },
    { t: "$15,000 a una sola empresa de moda", bien: false, costo: 15000, azar: [
      { p: 0.4, efecto: { efectivo: 5000 }, msg: "Ganaste $5,000, pero dependías de una sola empresa." },
      { p: 0.6, efecto: { efectivo: -7000 }, msg: "Tuvo un mal trimestre y perdiste $7,000. Nada amortiguó el golpe." },
    ]},
    { t: "Pasar", bien: true, efecto: {}, msg: "Está bien si todavía armas tu fondo de emergencia." },
  ]},
  { id: "caida", tipo: "mercado", leccion: "tm_u2l4", titulo: "¡La bolsa cayó 20%!", texto: "Las noticias hablan de crisis. ¿Qué haces con tu fondo?", opciones: [
    { t: "No vender y seguir mi plan", bien: true, azar: [
      { p: 0.7, efecto: { fondoPct: -0.05 }, msg: "Se recuperó casi todo: quedó en 5% abajo." },
      { p: 0.3, efecto: { fondoPct: -0.2 }, msg: "Sigue abajo 20%. Puede tardar años; por eso ahí solo va dinero que no necesitas pronto." },
    ]},
    { t: "Vender todo por miedo", bien: false, efecto: { venderFondo: -0.2 }, msg: "Vendiste en la baja. Tu pérdida ya es definitiva." },
  ]},
  { id: "jefe", tipo: "mercado", leccion: "tm_u2l3", titulo: "Acciones de tu empresa", texto: "Tu jefe te ofrece $20,000 en acciones de donde trabajas.", opciones: [
    { t: "Comprar", bien: false, costo: 20000, azar: [
      { p: 0.5, efecto: { efectivo: 3000 }, msg: "Subieron $3,000. Pero si la empresa cae, pierdes sueldo e inversión a la vez." },
      { p: 0.5, efecto: { efectivo: -6000, sueldo: -500 }, msg: "La empresa tuvo un mal año: perdiste $6,000 y te bajaron $500 de sueldo. Las dos cosas dependían de lo mismo." },
    ]},
    { t: "Mejor $20,000 a un fondo variado", bien: true, costo: 20000, efecto: { efectivo: -20000, fondo: 20000 }, msg: "Tu sueldo y tu inversión ya no dependen de la misma empresa." },
    { t: "Pasar", bien: true, efecto: {}, msg: "Ya dependes de esa empresa por tu sueldo." },
  ]},
  { id: "mensual", tipo: "mercado", leccion: "tm_u4l3", titulo: "¿Ahora o después?", texto: "Quieres invertir $12,000, pero te da miedo que baje.", opciones: [
    { t: "Meterlo en partes, sin adivinar", bien: true, costo: 12000, efecto: { efectivo: -12000, fondo: 12200 }, msg: "Compraste a distintos precios y el golpe se suaviza. No necesitas adivinar." },
    { t: "Esperar el momento perfecto", bien: false, efecto: {}, msg: "Pasaron meses y sigues esperando. Nadie sabe cuál es el momento perfecto." },
  ]},

  // ── Cripto ──
  { id: "fomo", tipo: "cripto", leccion: "tm_u5l2", titulo: "Todos hablan de una moneda", texto: "Subió 80% este mes y tus amigos ya entraron.", opciones: [
    { t: "Meter $5,000 que puedo perder", bien: true, costo: 5000, efecto: { efectivo: -5000, cripto: 5000 }, msg: "Pusiste una parte chica. Ahora vas a ver cómo sube y baja." },
    { t: "Meter $40,000 antes de que suba más", bien: false, costo: 40000, efecto: { efectivo: -40000, cripto: 26000 }, msg: "Compraste arriba y cayó 35%. Eso es FOMO: comprar por miedo a quedarte fuera." },
    { t: "Pasar", bien: true, efecto: {}, msg: "Perderte una subida no te quita dinero." },
  ]},
  { id: "red", tipo: "cripto", leccion: "tm_u8l4", titulo: "Vas a mandar USDC", texto: "La app acepta depósitos solo por la red Arbitrum. Tu amigo dice que “cualquier red sirve”.", opciones: [
    { t: "Revisar la red y mandar poquito primero", bien: true, efecto: {}, msg: "Llegó bien. Dos minutos de revisión evitan un error que no tiene reversa." },
    { t: "Mandar $10,000 por la red más barata", bien: false, efecto: { gasto: 10000 }, msg: "Se fueron por la red equivocada y no se pudieron recuperar." },
  ]},
  { id: "perp", tipo: "cripto", leccion: "tm_u9l2", titulo: "Apostar sin comprar", texto: "Un perpetuo te deja apostar al precio sin tener la moneda. Suena fácil.", opciones: [
    { t: "Practicar sin dinero real primero", bien: true, efecto: {}, msg: "Entendiste cómo funciona sin pagar la lección." },
    { t: "Meter $10,000 a ver qué pasa", bien: false, costo: 10000, azar: [
      { p: 0.35, efecto: { efectivo: 4000 }, msg: "Ganaste $4,000, pero no sabes por qué. Eso no se repite a propósito." },
      { p: 0.65, efecto: { efectivo: -7000 }, msg: "Perdiste $7,000 en algo que no entendías." },
    ]},
  ]},
  { id: "stop", tipo: "cripto", leccion: "tm_u10l2", titulo: "Antes de entrar", texto: "Vas a operar $8,000. ¿Decides antes cuánto aceptas perder?", opciones: [
    { t: "Sí, salgo si pierdo $400", bien: true, costo: 8000, azar: [
      { p: 0.5, efecto: { efectivo: 700 }, msg: "Ganaste $700, y sabías desde antes cuánto podías perder." },
      { p: 0.5, efecto: { efectivo: -400 }, msg: "Perdiste $400 y saliste. Dolió poco porque lo decidiste con calma." },
    ]},
    { t: "No, ahí voy viendo", bien: false, costo: 8000, efecto: { efectivo: -4000 }, msg: "Esperaste a que se recuperara y perdiste $4,000. En pánico se decide peor." },
    { t: "Mejor no operar hoy", bien: true, efecto: {}, msg: "No operar también es una decisión." },
  ]},
  { id: "x20", tipo: "cripto", leccion: "tm_u11l1", titulo: "Multiplica por 20", texto: "Con $10,000 puedes mover $200,000. Si baja 5%, lo pierdes todo.", opciones: [
    { t: "Usar 20x", bien: false, costo: 10000, azar: [
      { p: 0.2, efecto: { efectivo: 10000 }, msg: "Esta vez ganaste $10,000. Con el mismo riesgo pudiste perderlo todo en minutos." },
      { p: 0.8, efecto: { efectivo: -10000 }, msg: "Bajó 5% y te liquidaron: la operación se cerró sola y perdiste los $10,000." },
    ]},
    { t: "No usarlo", bien: true, efecto: {}, msg: "El apalancamiento multiplica las pérdidas igual que las ganancias." },
  ]},
  { id: "copiar", tipo: "cripto", leccion: "tm_u12l4", titulo: "Copiar a un experto", texto: "Un trader ganó 300% en dos meses. Puedes copiarlo automáticamente.", opciones: [
    { t: "Copiar con $3,000 y un tope de pérdida", bien: true, costo: 3000, azar: [
      { p: 0.45, efecto: { efectivo: 600 }, msg: "Ganaste $600 con un riesgo que tú fijaste." },
      { p: 0.55, efecto: { efectivo: -600 }, msg: "Se activó tu tope y perdiste solo $600." },
    ]},
    { t: "Meter $25,000, es un experto", bien: false, costo: 25000, efecto: { efectivo: -14000 }, msg: "Perdió la racha y tú $14,000. Lo que ganó antes no garantiza lo que sigue." },
    { t: "Pasar", bien: true, efecto: {}, msg: "Dos meses buenos no prueban mucho." },
  ]},
  { id: "volumen", tipo: "cripto", leccion: "tm_u9l4", titulo: "Operar todo el día", texto: "Haces 60 operaciones al mes. Cada una cobra una comisión chiquita.", opciones: [
    { t: "Operar menos y con plan", bien: true, efecto: {}, msg: "La plataforma cobra cada vez que operas, ganes o pierdas. Menos operaciones, menos comisiones." },
    { t: "Seguir, son centavos", bien: false, efecto: { gasto: 4500 }, msg: "Esos centavos sumaron $4,500." },
  ]},
  { id: "checklist", tipo: "cripto", leccion: "tm_u15l2", titulo: "Tu primera operación real", texto: "Tienes prisa porque “se va a ir el precio”.", opciones: [
    { t: "Revisar mi lista antes", bien: true, efecto: {}, msg: "Notaste que ibas a usar dinero de la renta. Te detuviste a tiempo." },
    { t: "Entrar ya", bien: false, efecto: { gasto: 6000 }, msg: "Era dinero de la renta y perdiste $6,000. La prisa sale cara." },
  ]},

  // ── Inflación ──
  { id: "super", tipo: "inflacion", leccion: "tm_u1l1", titulo: "Subió el súper", texto: "Lo que comprabas con $1,000 ahora cuesta $1,080. Eso es la inflación.", opciones: [
    { t: "Comparar precios y ajustar", bien: true, efecto: { gastos: 100 }, msg: "Tus gastos suben $100 al mes. No la evitaste, pero bajaste el golpe." },
    { t: "Comprar igual", bien: false, efecto: { gastos: 350 }, msg: "Tus gastos suben $350 al mes. Se nota poquito a poquito." },
  ]},
  { id: "renta", tipo: "inflacion", leccion: "tm_u1l1", titulo: "Te suben la renta", texto: "Quieren cobrarte $500 más al mes.", opciones: [
    { t: "Negociar con precios de la zona", bien: true, efecto: { gastos: 200 }, msg: "Quedó en $200. Llegar con datos te dio fuerza." },
    { t: "Aceptar sin preguntar", bien: false, efecto: { gastos: 500 }, msg: "Pagas $500 más cada mes. Preguntar no costaba nada." },
  ]},
  { id: "aumento", tipo: "inflacion", leccion: "tm_u1l8", titulo: "Pides un aumento", texto: "Todo subió, menos tu sueldo.", opciones: [
    { t: "Pedirlo con mis resultados", bien: true, azar: [
      { p: 0.65, efecto: { sueldo: 700 }, msg: "Te dieron $700 más al mes." },
      { p: 0.35, efecto: {}, msg: "Este año no. Pero ya saben lo que vales, y pedirlo no te costó." },
    ]},
    { t: "No decir nada", bien: false, efecto: {}, msg: "Si los precios suben 5% y tu sueldo no, en realidad ganas menos." },
  ]},

  // ── Oportunidades (algunas son engaños y no se avisa) ──
  { id: "bot", tipo: "oportunidad", leccion: "tm_u5l1", titulo: "El grupo de WhatsApp", texto: "“20% al mes garantizado, un robot invierte por ti”. Piden $20,000.", opciones: [
    { t: "Entrar", bien: false, costo: 20000, efecto: { efectivo: -16000 }, msg: "Te pagaron $4,000 el primer mes y borraron el grupo. Las pirámides pagan al principio para que confíes." },
    { t: "Decir que no", bien: true, efecto: {}, msg: "Ganancia alta, garantizada y sin riesgo no existe. Era una estafa." },
  ]},
  { id: "terreno", tipo: "oportunidad", leccion: "tm_u5l1", titulo: "Terreno en preventa", texto: "Se aparta con $25,000. No enseñan escrituras y “hoy es el último día”.", opciones: [
    { t: "Apartarlo", bien: false, costo: 25000, efecto: { efectivo: -25000 }, msg: "Tenía otro dueño. La prisa es una herramienta del que engaña." },
    { t: "Pedir escrituras primero", bien: true, efecto: {}, msg: "Nunca las mandaron. Si no aguanta una pregunta, no era oportunidad." },
  ]},
  { id: "influencer", tipo: "oportunidad", leccion: "tm_u5l3", titulo: "El del Lamborghini", texto: "Vende su “método secreto” por $15,000. Enseña coches, no resultados.", opciones: [
    { t: "Comprarlo", bien: false, costo: 15000, efecto: { efectivo: -15000 }, msg: "Eran videos que ya estaban gratis. Su negocio era venderte el curso." },
    { t: "Pasar de largo", bien: true, efecto: {}, msg: "Un coche de lujo no prueba que el método funcione." },
  ]},
  { id: "app", tipo: "oportunidad", leccion: "tm_u4l1", titulo: "Una app que paga más", texto: "Ofrece mejor rendimiento que tu banco y tiene 5 estrellas.", opciones: [
    { t: "Meter $15,000 hoy", bien: false, costo: 15000, efecto: { efectivo: -15000 }, msg: "No estaba registrada y dejó de responder. Las estrellas se compran." },
    { t: "Buscarla primero en la CNBV", bien: true, efecto: {}, msg: "No aparecía. Dos minutos te ahorraron $15,000." },
  ]},
  { id: "tanda", tipo: "oportunidad", leccion: "tm_u2l1", titulo: "La tanda de la oficina", texto: "Pones $10,000 y cobras al final. No conoces a todos.", opciones: [
    { t: "Entrar", bien: false, costo: 10000, azar: [
      { p: 0.7, efecto: {}, msg: "Todos cumplieron y te regresaron lo mismo. La tanda junta dinero, pero no lo hace crecer." },
      { p: 0.3, efecto: { efectivo: -10000 }, msg: "Alguien dejó de pagar. Nadie respalda una tanda." },
    ]},
    { t: "Hacer mi propia tanda en CETES", bien: true, costo: 10000, efecto: { efectivo: -10000, cetes: 10000 }, msg: "Juntas igual, ganas intereses y no dependes de otros." },
    { t: "Pasar", bien: true, efecto: {}, msg: "El riesgo era que alguien no pagara." },
  ]},

  // ── Trampas ──
  { id: "robo", tipo: "trampa", leccion: "tm_u7l5", titulo: "¡Te robaron!", texto: "Entraron a tu casa y encontraron el efectivo.", opciones: [
    { t: "Ver cuánto se llevaron", bien: null, efecto: { robo: 0.3 }, msg: "Solo se llevaron parte de tu efectivo. Lo que tenías invertido sigue ahí: no guardes todo en un solo lugar." },
  ]},
  { id: "sat", tipo: "trampa", leccion: "tm_u6l2", titulo: "Llegó el SAT", texto: "Hay ganancias del año que no has declarado.", opciones: [
    { t: "Declarar con un contador", bien: true, efecto: { impuesto: 0.03, gasto: 1500 }, msg: "Pagaste impuestos y al contador, y quedaste en paz." },
    { t: "Hacerme el desentendido", bien: false, efecto: { impuesto: 0.07, gasto: 5000 }, msg: "Te llegaron multa y recargos. Salió más del doble." },
  ]},
  { id: "predial", tipo: "trampa", leccion: "tm_u3l4", si: (e) => e.activos.some((a) => a.tipo === "propiedad"), titulo: "Predial y agua atrasados", texto: "Tus propiedades deben $6,000.", opciones: [
    { t: "Pagar ahora con descuento", bien: true, efecto: { gasto: 5000 }, msg: "Pagaste $5,000 por ponerte al corriente." },
    { t: "Dejarlo para después", bien: false, efecto: { gasto: 9500 }, msg: "Con recargos subió a $9,500." },
  ]},
  { id: "choque", tipo: "trampa", leccion: "tm_u19l3", titulo: "Chocaste", texto: "La reparación cuesta $18,000.", opciones: [
    { t: "Pagar con lo que tengo", bien: true, efecto: { accidente: 18000 }, msg: "Para esto sirve el fondo de emergencia: resolver sin endeudarte." },
    { t: "Préstamo rápido por app", bien: false, efecto: { deuda: 27000 }, msg: "Pediste $18,000 y debes $27,000 con cargos." },
  ]},
  { id: "despido", tipo: "trampa", leccion: "tm_u1l2", titulo: "Recorte en tu trabajo", texto: "Te quedas dos meses sin sueldo.", opciones: [
    { t: "Vivir de mis ahorros y buscar trabajo", bien: true, efecto: { mesesSinSueldo: 2 }, msg: "Tu colchón pagó las cuentas. Por eso se arma antes de invertir." },
    { t: "Vivir de la tarjeta", bien: false, efecto: { deuda: 24000 }, msg: "Ahora debes $24,000 y crecen 45% al año." },
  ]},
  { id: "clonada", tipo: "trampa", leccion: "tm_u19l2", titulo: "Llaman “del banco”", texto: "Dicen que hay un cargo raro y te piden el código que te llegó.", opciones: [
    { t: "Colgar y llamar yo al banco", bien: true, efecto: {}, msg: "No había ningún cargo. Querían tu código para vaciar la cuenta." },
    { t: "Darles el código", bien: false, efecto: { robo: 0.4 }, msg: "Vaciaron parte de tu cuenta. Ningún banco te pide ese código." },
  ]},
  { id: "semilla", tipo: "trampa", leccion: "tm_u7l9", si: (e) => e.cripto > 0, titulo: "“Soporte técnico”", texto: "Te piden las 12 palabras de tu cartera digital para “verificarla”.", opciones: [
    { t: "No compartirlas nunca", bien: true, efecto: {}, msg: "Nadie legítimo te las pide. Quien las tiene, controla tu dinero." },
    { t: "Mandarlas, se ve oficial", bien: false, efecto: { criptoPct: -1 }, msg: "Vaciaron tu cartera y no hay forma de recuperarla." },
  ]},
  { id: "bancocaido", tipo: "trampa", leccion: "tm_u7l4", titulo: "La app del banco no abre", texto: "Es quincena, no puedes pagar y no sabes cuándo vuelve.", opciones: [
    { t: "Usar mi efectivo y esperar", bien: true, efecto: {}, msg: "Volvió al día siguiente. Tener algo de efectivo te sacó del apuro." },
    { t: "Entrar a un enlace que me llegó por mensaje", bien: false, efecto: { robo: 0.25 }, msg: "Era una página falsa. Entra solo por la app oficial, nunca por enlaces." },
  ]},
  { id: "todojunto", tipo: "trampa", leccion: "tm_u7l5", titulo: "¿Todo en un solo lugar?", texto: "Una plataforma nueva te da un regalo si guardas ahí todo tu dinero.", opciones: [
    { t: "Repartir en varios lugares", bien: true, efecto: {}, msg: "La plataforma congeló las cuentas un mes. A ti no te afectó." },
    { t: "Pasar todo por el regalo", bien: false, efecto: { gasto: 9000 }, msg: "Congelaron las cuentas un mes. Pagaste $9,000 en recargos por no tener con qué cubrir tus gastos." },
  ]},
  { id: "multa", tipo: "trampa", leccion: "tm_u1l2", titulo: "Multa y corralón", texto: "Te estacionaste mal. No había nada que decidir.", opciones: [
    { t: "Pagar $3,500", bien: null, efecto: { gasto: 3500 }, msg: "Los imprevistos chicos también existen. Por eso conviene tener algo de efectivo." },
  ]},
  { id: "tarjeta", tipo: "trampa", leccion: "tm_u1l6", titulo: "“Meses sin intereses”", texto: "Una pantalla de $18,000. La tuya todavía sirve.", opciones: [
    { t: "No la necesito", bien: true, efecto: {}, msg: "Una oferta de algo que no necesitas sigue siendo un gasto." },
    { t: "Comprarla", bien: false, efecto: { deuda: 18000 }, msg: "Te atrasaste un pago y empezaron los intereses. Debes $18,000." },
  ]},

  // ── Suerte ──
  { id: "aguinaldo", tipo: "suerte", leccion: "tm_u6l1", titulo: "¡Llegó tu aguinaldo!", texto: "Son $15,000 extra.", opciones: [
    { t: "Meterlos a CETES", bien: true, efecto: { cetes: 15000 }, msg: "Primero apartar y luego gastar: ese orden funciona." },
    { t: "Mitad inversión, mitad gusto", bien: true, efecto: { cetes: 7500 }, msg: "Disfrutaste y también avanzaste." },
    { t: "Gastarlo todo", bien: false, efecto: {}, msg: "El dinero extra es la forma menos dolorosa de ahorrar. La próxima." },
  ]},
  { id: "extra", tipo: "suerte", leccion: "tm_u1l8", titulo: "Trabajo extra", texto: "Te ofrecen $8,000 por un proyecto de fines de semana.", opciones: [
    { t: "Aceptar y guardarlo", bien: true, efecto: { efectivo: 8000 }, msg: "Ganar más ayuda tanto como invertir mejor." },
    { t: "Prefiero descansar", bien: true, efecto: {}, msg: "Tu tiempo también vale." },
  ]},
  { id: "devolucion", tipo: "suerte", leccion: "tm_u6l2", titulo: "Te devolvieron impuestos", texto: "Como declaraste, te tocó un saldo a favor.", opciones: [
    { t: "Recibir $6,000", bien: null, efecto: { efectivo: 6000 }, msg: "Hacer tu declaración a veces también te regresa dinero." },
  ]},
  { id: "pagar", tipo: "suerte", leccion: "tm_u1l3", si: (e) => e.deuda > 0, titulo: "Descuento por pagar tu deuda", texto: "Si pagas hoy, te perdonan 20%.", opciones: [
    { t: "Pagar todo lo que pueda", bien: true, efecto: { deudaPct: -0.2, pagarDeuda: true }, msg: "Pagar una deuda de 45% es como ganar 45% seguro." },
    { t: "Seguir con el mínimo", bien: false, efecto: { gasto: 1500 }, msg: "Con el mínimo casi todo se va en intereses." },
  ]},
];
