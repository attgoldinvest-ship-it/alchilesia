// Tarjetas del juego. Todo es dinero ficticio.
// bien: califica la DECISIÓN, no la suerte (null = no había nada que decidir).
// costo: efectivo necesario para elegirla. gasto: se paga de donde haya.
// leccion: dónde se aprende; también decide qué caso sale al terminar una lección.
// gastos / sueldo: cambian cada mes de ahí en adelante.
const activo = (tipo, nombre, valor, flujo, debe = 0) => ({ tipo, nombre, valor, flujo, debe });

export const CARTAS = [
  // ── Seguros, retiro, divisas y pirámides ──
  { id: "arreglorapido", tipo: "trampa", leccion: "tm_sg3", titulo: "Te ofrecen arreglo rápido", texto: "Le pegaste a otro auto. El dueño te pide $6,000 en efectivo “para no meter al seguro”.", opciones: [
    { t: "Llamar a la aseguradora", bien: true, efecto: { gasto: 1500 }, msg: "Pagaste $1,500 de tu parte y quedó por escrito. Nadie te puede cobrar otra vez." },
    { t: "Darle los $6,000", bien: false, efecto: { gasto: 9000 }, msg: "A la semana volvió por $3,000 más “de otro golpe”. Sin reporte no tenías cómo defenderte." },
  ]},
  { id: "polizabarata", tipo: "oportunidad", leccion: "tm_sg2", titulo: "Seguro médico muy barato", texto: "Cuesta $3,000 al año. El deducible es de $150,000 y no te lo dijeron hasta que preguntaste.", opciones: [
    { t: "Comparar tres antes de firmar", bien: true, efecto: {}, msg: "Un seguro solo sirve si puedes pagar el deducible. Comparar no cuesta." },
    { t: "Firmarlo, es barato", bien: false, efecto: { gasto: 3000 }, msg: "Si algo pasa, tendrías que poner $150,000 primero. Pagaste por una protección que no puedes usar." },
  ]},
  { id: "pprregalo", tipo: "oportunidad", leccion: "tm_rt3", titulo: "PPR con tablet de regalo", texto: "Te dan una tablet si firmas hoy un plan de 20 años con pagos fijos de $4,000 al mes.", opciones: [
    { t: "Pedir el contrato y leerlo en casa", bien: true, efecto: {}, msg: "Viste que cancelar antes de 10 años te quitaba casi todo. Buscaste uno con aportes flexibles." },
    { t: "Firmar por la tablet", bien: false, efecto: { gasto: 12000 }, msg: "Pagaste tres meses, no pudiste seguir y perdiste $12,000. Fue una tablet muy cara." },
  ]},
  { id: "devolucionsat", tipo: "ahorro", leccion: "tm_rt4", titulo: "Te regresan impuestos", texto: "Declaraste lo que pusiste en tu PPR y el SAT te regresa $4,000.", opciones: [
    { t: "Guardarlos en mi ahorro", bien: true, efecto: { ahorro: 4000 }, msg: "Tu retiro te ayudó también hoy. Y ese dinero ya está apartado." },
    { t: "Gastarlos en una salida", bien: false, efecto: {}, msg: "La pasaste bien, pero tu dinero quedó igual. Con apartar la mitad ya habrías ganado algo." },
  ]},
  { id: "forexamigo", tipo: "trampa", leccion: "tm_tr2", titulo: "Señales de forex", texto: "Un primo te invita a un grupo: “Pones $5,000 con 100x y copias las señales”.", opciones: [
    { t: "No entrar", bien: true, efecto: {}, msg: "Con 100x basta 1% en contra para quedarte en cero. El grupo gana aunque tú pierdas." },
    { t: "Entrar con $5,000", bien: false, efecto: { gasto: 5000 }, msg: "El precio se movió 1% en contra en una noche. Se fueron los $5,000." },
  ]},
  { id: "dolares", tipo: "mercado", leccion: "tm_tr1", titulo: "El dólar subió de golpe", texto: "En las noticias dicen que va a seguir. Tus gastos son en pesos.", opciones: [
    { t: "Seguir con mi plan", bien: true, efecto: {}, msg: "A las dos semanas bajó. Comprar con pánico casi siempre es comprar caro." },
    { t: "Cambiar $20,000 hoy", bien: false, efecto: { gasto: 1600 }, msg: "Bajó y además te cobraron la diferencia entre compra y venta. Perdiste $1,600." },
  ]},
  { id: "binaria", tipo: "trampa", leccion: "tm_tr5", titulo: "Bono de $2,000 gratis", texto: "Una app de binarias te da $2,000 si depositas $4,000.", opciones: [
    { t: "Leer qué piden para retirar", bien: true, efecto: {}, msg: "Pedían operar 40 veces el bono antes de sacar un peso. Cerraste la página." },
    { t: "Depositar los $4,000", bien: false, efecto: { gasto: 4000 }, msg: "El bono te amarró: no pudiste retirar nada. Perdiste los $4,000." },
  ]},
  { id: "mandala", tipo: "trampa", leccion: "tm_es1", titulo: "El círculo de la abundancia", texto: "Tu tía te invita: pones $3,000, traes a dos personas y recibes $24,000.", opciones: [
    { t: "Decirle que no y explicarle", bien: true, efecto: {}, msg: "Le enseñaste la cuenta: en 28 niveles hace falta el doble de gente que en todo México. No metió más." },
    { t: "Entrar para no quedar mal", bien: false, efecto: { gasto: 3000 }, msg: "No conseguiste a las dos personas y se cayó. Perdiste $3,000 y se enojó la familia." },
  ]},
  // ── Primeras lecciones: decisiones de todos los días ──
  { id: "oferta3x2", tipo: "ahorro", leccion: "tm_u1l1", titulo: "3x2 en el súper", texto: "Arroz, frijol y papel de baño están al 3x2. Sabes que el mes que entra costarán más.", opciones: [
    { t: "Llevar solo lo que siempre uso", bien: true, efecto: { efectivo: 350 }, msg: "Te ahorraste $350. Comprar antes lo que sí usas y no caduca le gana un poco a la inflación." },
    { t: "Llenar el carrito, todo está en oferta", bien: false, efecto: { gasto: 1800 }, msg: "Gastaste $1,800 de más y parte se echó a perder. Una oferta de algo que no usas es un gasto." },
    { t: "Comprar como siempre", bien: true, efecto: {}, msg: "Está bien. No todas las ofertas cambian tu mes." },
  ]},
  { id: "internet", tipo: "ahorro", leccion: "tm_u1l1", titulo: "Paga un año y ahorra", texto: "Tu internet cuesta $500 al mes. Si pagas el año completo hoy, te sale en $4,800.", opciones: [
    { t: "Pagar el año con mi efectivo", bien: true, costo: 4800, efecto: { gastos: -100 }, msg: "Te sale $100 más barato al mes y no te suben el precio. Funciona porque ya tenías el dinero." },
    { t: "Pagarlo con la tarjeta y luego veo", bien: false, efecto: { gastos: -100, deuda: 4800 }, msg: "Ahorras $100 al mes, pero la tarjeta te cobra unos $180. El descuento se lo queda el banco." },
    { t: "Seguir pagando cada mes", bien: true, efecto: {}, msg: "Bien si no estás seguro de quedarte un año." },
  ]},
  { id: "viaje", tipo: "oportunidad", leccion: "tm_u1l2", titulo: "Viaje a mitad de precio", texto: "Playa por $9,000, solo este fin de semana. Podrías usar tu dinero para emergencias.", opciones: [
    { t: "Esta vez no, y empiezo a apartar para el próximo", bien: true, efecto: {}, msg: "Habrá otra oferta. El dinero para emergencias es para eso: emergencias." },
    { t: "Ir con mi dinero de emergencias", bien: false, efecto: { gasto: 9000, deuda: 3000 }, msg: "Al volver se descompuso el refri y tuviste que endeudarte con $3,000. Por eso ese dinero no se toca." },
    { t: "Ir a un lugar cerca con $1,500", bien: true, costo: 1500, efecto: { efectivo: -1500 }, msg: "Descansaste sin tocar tu colchón. Disfrutar también va en el plan." },
  ]},
  { id: "apartado", tipo: "ahorro", leccion: "tm_u1l2", titulo: "Ahorro automático", texto: "Tu banco puede apartar dinero solo, el mismo día que te pagan.", opciones: [
    { t: "Activarlo con $3,000", bien: true, costo: 3000, efecto: { efectivo: -3000, ahorro: 3000 }, msg: "Lo que se aparta primero no se gasta. Ya no depende de tus ganas." },
    { t: "Mejor ahorro lo que me sobre", bien: false, efecto: { gasto: 800 }, msg: "No sobró nada: se fueron $800 en antojos. Casi nunca sobra si no lo apartas antes." },
  ]},
  { id: "motoreparto", tipo: "negocio", leccion: "tm_u1l3", titulo: "Moto para repartir", texto: "Con una moto podrías ganar más. Hay una sencilla de $8,000 de entrada y pagos chicos.", opciones: [
    { t: "Hacer cuentas y tomar la sencilla", bien: true, costo: 8000, efecto: { efectivo: -8000, sueldo: 700 }, msg: "Después de pagos y gasolina te quedan $700 más al mes. Esta deuda se paga con lo que produce." },
    { t: "La más bonita, total son pagos", bien: false, costo: 8000, efecto: { efectivo: -8000, gastos: 600 }, msg: "Los pagos cuestan más de lo que ganas: pierdes $600 al mes. El tipo de moto cambió toda la cuenta." },
    { t: "Pasar", bien: true, efecto: {}, msg: "Bien si no tienes tiempo de repartir." },
  ]},
  { id: "prestamoapp", tipo: "oportunidad", leccion: "tm_u1l3", titulo: "$10,000 en cinco minutos", texto: "Una app te presta sin revisar nada. Pagas “solo” $150 al día durante 100 días.", opciones: [
    { t: "Multiplicar antes de aceptar", bien: true, efecto: {}, msg: "$150 por 100 días son $15,000. Pagarías $5,000 de más. Multiplicar te salvó." },
    { t: "Aceptar, $150 no es nada", bien: false, efecto: { efectivo: 10000, deuda: 15000 }, msg: "Recibiste $10,000 y debes $15,000. Los pagos chicos esconden deudas caras." },
  ]},
  { id: "lavadora", tipo: "ahorro", leccion: "tm_u1l6", titulo: "Se descompuso tu lavadora", texto: "Ya no tiene arreglo. Una nueva cuesta $6,000 a 6 meses sin intereses.", opciones: [
    { t: "Comprarla y apartar $1,000 cada mes", bien: true, efecto: { gasto: 6000 }, msg: "Pagaste $6,000 exactos. Sin intereses funciona si pagas completo y a tiempo." },
    { t: "Comprarla y pagar solo el mínimo", bien: false, efecto: { deuda: 7500 }, msg: "Al no completar el pago empezaron los intereses: ya debes $7,500 por una lavadora de $6,000." },
  ]},
  { id: "cashback", tipo: "ahorro", leccion: "tm_u1l6", titulo: "Tarjeta que te regresa 3%", texto: "Cada compra te devuelve 3%. No cobra anualidad.", opciones: [
    { t: "Usarla para el súper y pagar todo cada mes", bien: true, efecto: { gastos: -120 }, msg: "Te regresa unos $120 al mes por lo que ya comprabas. Pagando completo, el banco no te cobra nada." },
    { t: "Comprar más para que me regrese más", bien: false, efecto: { gasto: 4000 }, msg: "Gastaste $4,000 de más para recibir $120. Nadie gana gastando." },
    { t: "No la necesito", bien: true, efecto: {}, msg: "También se vale. Menos tarjetas, menos que cuidar." },
  ]},
  { id: "borraburo", tipo: "oportunidad", leccion: "tm_u1l7", titulo: "“Te borramos del Buró”", texto: "Por $3,500 prometen limpiar tu historial en 24 horas.", opciones: [
    { t: "Revisar yo mi reporte gratis", bien: true, efecto: {}, msg: "Nadie puede borrar una deuda real. Y si hay un error, la aclaración la pides tú." },
    { t: "Pagar los $3,500", bien: false, efecto: { gasto: 3500 }, msg: "Desaparecieron con tu dinero y tus datos. Tu historial sigue igual." },
  ]},
  { id: "aval", tipo: "oportunidad", leccion: "tm_u1l7", titulo: "“Solo es una firma”", texto: "Tu primo pide un préstamo de $20,000 y necesita que firmes como aval.", opciones: [
    { t: "Decir que no y ayudarle de otra forma", bien: true, efecto: {}, msg: "Le ayudaste a hacer su presupuesto. Ser aval es prometer que pagas tú si él no paga." },
    { t: "Firmar, es familia", bien: false, efecto: { deuda: 12000 }, msg: "Dejó de pagar y el banco te cobró a ti. Debes $12,000 y tu historial también se manchó." },
  ]},
  { id: "feria", tipo: "negocio", leccion: "tm_u1l8", titulo: "Un puesto en la feria", texto: "El lugar cuesta $2,500 por un fin de semana. Haces unas aguas frescas buenísimas.", opciones: [
    { t: "Hacer cuentas y poner el puesto", bien: true, costo: 2500, azar: [
      { p: 0.7, efecto: { efectivo: 3500 }, msg: "Ganaste $3,500 después de pagar todo. Probaste una idea en dos días." },
      { p: 0.3, efecto: { efectivo: -2000 }, msg: "Llovió y perdiste $2,000. Fue una prueba chica: por eso no dolió tanto." },
    ]},
    { t: "Comprar equipo de $15,000 antes de probar", bien: false, efecto: { gasto: 11000 }, msg: "Vendiste $4,000 y el equipo quedó guardado. Primero prueba, luego compra equipo." },
    { t: "Pasar", bien: true, efecto: {}, msg: "Descansar un fin de semana también vale." },
  ]},
  { id: "anticipo", tipo: "negocio", leccion: "tm_u1l8", titulo: "Un cliente con prisa", texto: "Te pide un trabajo de $6,000 para el viernes. Dice que te paga “cuando quede”.", opciones: [
    { t: "Pedir la mitad por adelantado", bien: true, efecto: { efectivo: 6000 }, msg: "Aceptó y te pagó completo. Un cliente serio entiende el anticipo." },
    { t: "Empezar ya, se ve buena persona", bien: false, efecto: { gasto: 1200 }, msg: "Pusiste $1,200 de material y nunca pagó. El anticipo te protege." },
  ]},
  { id: "boda", tipo: "ahorro", leccion: "tm_u1l4", si: (e) => e.efectivo >= 10000, titulo: "Dinero con fecha", texto: "Tienes $10,000 para la boda de tu hermana, que es en seis meses. ¿Dónde los guardas?", opciones: [
    { t: "En mi cuenta de ahorro", bien: true, costo: 10000, efecto: { efectivo: -10000, ahorro: 10000 }, msg: "Estarán completos cuando los necesites. Para fechas cercanas, lo seguro." },
    { t: "En algo que suba rápido", bien: false, costo: 10000, efecto: { efectivo: -3000 }, msg: "Bajó 30% justo antes de la boda. Con seis meses no hay tiempo de esperar a que se recupere." },
  ]},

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

  { id: "garaje", tipo: "negocio", leccion: "tm_u1l5", titulo: "Vender lo que no usas", texto: "Tienes una bici y una consola guardadas. Alguien te ofrece $4,000 por las dos.", opciones: [
    { t: "Entregarlas en un lugar público y cobrar ahí", bien: true, efecto: { efectivo: 4000 }, msg: "Ganaste $4,000 con cosas que no usabas. Cobrar al entregar te protege." },
    { t: "Mandarlas con la foto de su transferencia", bien: false, efecto: {}, msg: "La foto era falsa y ya no las recuperaste. Una foto no es un pago: revisa que el dinero esté en tu cuenta." },
    { t: "Quedármelas", bien: true, efecto: {}, msg: "Se vale. Si en un año no las usas, vuelve a pensarlo." },
  ]},
  { id: "clases", tipo: "negocio", leccion: "tm_u1l8", titulo: "Dar clases los sábados", texto: "Dos vecinos quieren que les enseñes algo que sabes hacer. Necesitas $1,500 de material.", opciones: [
    { t: "Probar con esos dos alumnos", bien: true, costo: 1500, efecto: { efectivo: -1500, sueldo: 800 }, msg: "Te quedan $800 más al mes. Empezaste chico y con clientes seguros." },
    { t: "Rentar un salón antes de tener más alumnos", bien: false, efecto: { gasto: 12000, sueldo: 800 }, msg: "Pagaste $12,000 y siguen siendo dos alumnos. Primero los clientes, luego el local." },
    { t: "No tengo tiempo", bien: true, efecto: {}, msg: "Está bien. Tu descanso también cuenta." },
  ]},
  { id: "mayoreo", tipo: "negocio", leccion: "tm_u2l1", titulo: "Mochilas para el regreso a clases", texto: "Puedes comprar mochilas al mayoreo en $8,000 y venderlas en tu colonia.", opciones: [
    { t: "Preguntar precios y comprar $8,000", bien: true, costo: 8000, azar: [
      { p: 0.7, efecto: { efectivo: 3200 }, msg: "Las vendiste todas y ganaste $3,200. Hiciste cuentas antes de comprar." },
      { p: 0.3, efecto: { efectivo: -2400 }, msg: "Sobraron varias y perdiste $2,400. Como metiste poco, no te afectó mucho." },
    ]},
    { t: "Pedir $40,000 prestados para ganar más", bien: false, efecto: { deuda: 40000, efectivo: 26000 }, msg: "Vendiste solo una parte: juntaste $26,000 y debes $40,000. Con deuda, un error se hace más grande." },
    { t: "Pasar", bien: true, efecto: {}, msg: "Bien si no conoces a quién venderle." },
  ]},
  { id: "dulces", tipo: "negocio", leccion: "tm_u2l1", titulo: "Dos máquinas de dulces", texto: "Venden dos máquinas ya colocadas en $18,000. El dueño dice que “se venden solas”.", opciones: [
    { t: "Ver sus ventas de tres meses y comprarlas", bien: true, costo: 18000, efecto: { efectivo: -18000, activo: activo("negocio", "Máquinas de dulces", 18000, 480) }, msg: "Te dejan $480 al mes después de surtirlas. Lo comprobaste antes de pagar." },
    { t: "Creerle y pagar hoy", bien: false, costo: 18000, efecto: { efectivo: -18000, activo: activo("negocio", "Máquinas de dulces", 9000, 120) }, msg: "Estaban en un lugar sin gente: dejan $120 al mes y valen la mitad. Pide pruebas, no promesas." },
    { t: "Pasar", bien: true, efecto: {}, msg: "Decir que no también es una decisión." },
  ]},
  { id: "tiendalinea", tipo: "negocio", leccion: "tm_u5l4", titulo: "Tienda en línea ya armada", texto: "“Vende $80,000 al mes”. La traspasan en $25,000.", opciones: [
    { t: "Preguntar cuánto queda después de gastos", bien: true, efecto: {}, msg: "Vendía $80,000, pero gastaba $81,000. Vender mucho no es lo mismo que ganar." },
    { t: "Comprarla por esas ventas", bien: false, costo: 25000, efecto: { efectivo: -25000, activo: activo("negocio", "Tienda en línea", 6000, 0) }, msg: "Se vende mucho y no queda nada. Siempre pregunta por la ganancia, no por las ventas." },
    { t: "Pasar", bien: true, efecto: {}, msg: "Si no entiendes de dónde sale la ganancia, mejor no." },
  ]},
  { id: "taller", tipo: "negocio", leccion: "tm_u6l1", titulo: "El taller de motos de Beto", texto: "Beto tiene clientes de sobra y le falta herramienta. Busca socio con $50,000.", opciones: [
    { t: "Entrar con contrato y cuentas cada mes", bien: true, costo: 50000, azar: [
      { p: 0.8, efecto: { efectivo: -50000, activo: activo("negocio", "Taller de Beto", 50000, 1350) }, msg: "Te deja $1,350 al mes. El contrato dice cuánto te toca y cuándo." },
      { p: 0.2, efecto: { efectivo: -20000 }, msg: "Beto se cambió de ciudad. Por el contrato recuperaste $30,000. Sin él, habrías perdido todo." },
    ]},
    { t: "Entrar de palabra, Beto es buena gente", bien: false, costo: 50000, efecto: { efectivo: -50000, activo: activo("negocio", "Taller de Beto", 20000, 300) }, msg: "Nunca quedó claro cuánto te tocaba: te da $300 al mes. El contrato también cuida la amistad." },
    { t: "Pasar", bien: true, efecto: {}, msg: "$50,000 en un solo negocio es mucho si apenas empiezas." },
  ]},

  // ── Propiedades ──
  { id: "cuartolibre", tipo: "propiedad", leccion: "tm_u3l7", titulo: "Un cuarto que no usas", texto: "En tu casa sobra un cuarto. Arreglarlo cuesta $6,000 y una estudiante quiere rentarlo.", opciones: [
    { t: "Arreglarlo y firmar un contrato sencillo", bien: true, costo: 6000, efecto: { efectivo: -6000, sueldo: 900 }, msg: "Recibes $900 más al mes, ya descontando luz y agua. Usaste algo que ya tenías." },
    { t: "Rentarlo hoy sin contrato", bien: false, efecto: { gasto: 4000 }, msg: "Se fue sin avisar y dejó $4,000 en recibos. Un contrato de una hoja lo evitaba." },
    { t: "Prefiero mi espacio", bien: true, efecto: {}, msg: "También se vale. No todo se mide en dinero." },
  ]},
  { id: "local", tipo: "propiedad", leccion: "tm_u6l3", titulo: "Local con crédito", texto: "Cuesta $600,000. Das $120,000 y el banco presta lo demás. Ya tiene un inquilino.", opciones: [
    { t: "Revisar escrituras y contrato, y comprar", bien: true, costo: 120000, efecto: { efectivo: -120000, activo: activo("propiedad", "Local", 600000, 2000, 480000) }, msg: "Después de pagarle al banco te quedan $2,000 al mes. La renta paga el crédito." },
    { t: "Contar con que siempre estará rentado", bien: false, costo: 120000, efecto: { efectivo: -132000, activo: activo("propiedad", "Local", 600000, 1400, 480000) }, msg: "Estuvo vacío dos meses y pagaste el crédito tú. Un local también tiene meses malos." },
    { t: "Pasar", bien: true, efecto: {}, msg: "Bien si te quedabas sin dinero para emergencias." },
  ]},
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
  { id: "plan", tipo: "ahorro", leccion: "tm_u1l5", titulo: "Tu plan de celular", texto: "Pagas por 40 GB y usas 8. Hay un plan que cuesta $250 menos.", opciones: [
    { t: "Cambiarme", bien: true, efecto: { gastos: -250 }, msg: "Gastas $250 menos cada mes sin perder nada que usaras." },
    { t: "Cambiarme y estrenar celular a pagos", bien: false, efecto: { gastos: 150 }, msg: "Con el equipo pagas $150 más que antes. El ahorro se fue en la mensualidad." },
    { t: "Dejarlo así", bien: false, efecto: {}, msg: "Son $3,000 al año por gigas que no usas." },
  ]},
  { id: "cuentapaga", tipo: "ahorro", leccion: "tm_u19l1", titulo: "Una cuenta que paga más", texto: "Una financiera ofrece más intereses que tu banco por guardar ahí tu ahorro.", opciones: [
    { t: "Revisar que tenga seguro y pasar $10,000", bien: true, costo: 10000, efecto: { efectivo: -10000, ahorro: 10000 }, msg: "Está registrada y tu ahorro tiene un seguro con límite. Eso se revisa antes que los intereses." },
    { t: "Irme con la que promete 40% al año", bien: false, costo: 10000, efecto: { efectivo: -10000 }, msg: "No estaba registrada y cerró. Si paga demasiado, pregúntate por qué." },
    { t: "Quedarme donde estoy", bien: true, efecto: {}, msg: "Está bien si ya comparaste." },
  ]},
  { id: "solar", tipo: "ahorro", leccion: "tm_u6l1", titulo: "Calentador solar", texto: "Cuesta $9,000 instalado y baja tu gasto de gas $250 al mes.", opciones: [
    { t: "Hacer la cuenta y comprarlo", bien: true, costo: 9000, efecto: { efectivo: -9000, gastos: -250 }, msg: "Se paga solo en 3 años y luego todo es ahorro. Gastar menos también es ganar." },
    { t: "Pagarlo con la tarjeta, poco a poco", bien: false, efecto: { deuda: 9000, gastos: -250 }, msg: "Ahorras $250 de gas, pero la tarjeta te cobra unos $340 al mes de intereses." },
    { t: "Pasar", bien: true, efecto: {}, msg: "Bien si rentas o piensas mudarte pronto." },
  ]},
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
  { id: "dividendo", tipo: "mercado", leccion: "tm_u3l6", titulo: "Una acción que paga 15%", texto: "Reparte 15% al año en dividendos. Las demás pagan 3%.", opciones: [
    { t: "Investigar por qué paga tanto", bien: true, efecto: {}, msg: "Su precio había caído a la mitad: por eso el porcentaje se ve tan alto. Al mes siguiente dejó de pagar." },
    { t: "Meter $20,000 antes de que se acabe", bien: false, costo: 20000, efecto: { efectivo: -20000, fondo: 13000 }, msg: "Bajó 35% y ya no paga. Un porcentaje muy alto suele ser una alerta." },
    { t: "Mejor $20,000 en un fondo con muchas", bien: true, costo: 20000, efecto: { efectivo: -20000, fondo: 20000 }, msg: "Si una deja de pagar, las demás siguen. No dependes de una sola." },
  ]},
  { id: "fondocaro", tipo: "mercado", leccion: "tm_u4l2", si: (e) => e.fondo > 0, titulo: "Dos fondos casi iguales", texto: "Tienen las mismas empresas. Uno cobra 3% al año y el otro 0.3%. Estás en el caro.", opciones: [
    { t: "Pasarme al barato", bien: true, efecto: { fondoPct: 0.027 }, msg: "Por cada $100,000 te ahorras $2,700 al año. Es de lo poco que sí puedes controlar." },
    { t: "Quedarme, por algo es más caro", bien: false, efecto: {}, msg: "Tienen lo mismo adentro. Pagar más no te da más." },
  ]},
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

  { id: "prestamo", tipo: "oportunidad", leccion: "tm_u2l1", titulo: "Tu compadre te pide prestado", texto: "Quiere $15,000 y promete regresarte $18,000 en un mes.", opciones: [
    { t: "Prestarle solo $3,000, por escrito", bien: true, costo: 3000, azar: [
      { p: 0.6, efecto: { efectivo: 300 }, msg: "Te pagó con $300 de más. Prestaste lo que podías perder." },
      { p: 0.4, efecto: { efectivo: -3000 }, msg: "No te pagó. Dolió poco porque fue lo que podías perder." },
    ]},
    { t: "Darle los $15,000 de palabra", bien: false, costo: 15000, efecto: { efectivo: -15000 }, msg: "Pasaron tres meses y ya no contesta. Ganar 20% en un mes es una promesa, no un plan." },
    { t: "Decirle que no puedo", bien: true, efecto: {}, msg: "Decir que no a tiempo también cuida la amistad." },
  ]},
  { id: "regalo", tipo: "cripto", leccion: "tm_u7l9", titulo: "Monedas gratis", texto: "Una página te regala $5,000 en cripto. Solo tienes que conectar tu cartera y firmar.", opciones: [
    { t: "Cerrar la página", bien: true, efecto: {}, msg: "Al firmar le dabas permiso de sacar tus monedas. Regalo que pide tu firma, no es regalo." },
    { t: "Conectarla y firmar", bien: false, efecto: { criptoPct: -0.6 }, msg: "Esa firma les dio permiso de sacar tus monedas. Se llevaron más de la mitad de tu cripto." },
  ]},
  { id: "comprador", tipo: "cripto", leccion: "tm_u8l8", titulo: "Te compran tu cripto más cara", texto: "Una persona por chat te ofrece 8% arriba del precio por tus monedas.", opciones: [
    { t: "Venderla en mi plataforma, al precio normal", bien: true, efecto: {}, msg: "Ganas un poco menos y no corres riesgo. Muchos de esos pagos vienen de cuentas robadas." },
    { t: "Mandársela cuando enseñe su comprobante", bien: false, efecto: { gasto: 8000 }, msg: "El comprobante era falso. Perdiste $8,000 y una transferencia de cripto no se puede cancelar." },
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
