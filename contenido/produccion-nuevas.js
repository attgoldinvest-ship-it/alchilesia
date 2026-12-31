// Contenido de PRODUCCIÓN — Lecciones agregadas el 31 dic. 2026 (repartidas en varias unidades: ver src/data/temario.js).
// Fuentes: CONDUSEF, Buró de Crédito, IPAB, PROSOFIPO, CONSAR, SAT (LISR) y cetesdirecto.com.
// Los montos en pesos de los seguros de depósito son aproximados: están fijados en UDIS.
// El id de cada lección es fijo aunque cambie de unidad (ver src/data/temario.js).

const TEORIA_TM_NUEVAS = {
  "tm_u1l5": {
    "titulo": "Haz tu presupuesto en 10 minutos",
    "texto": [
      "Un presupuesto es decidir a dónde va tu dinero antes de gastarlo. Bastan tres montones: lo que pagas sí o sí, lo que guardas y lo que te gusta.",
      "Hazlo así: 1) anota lo que te llega al mes, 2) suma renta, comida, transporte y deudas, 3) aparta tu ahorro el día que te pagan, 4) lo que queda es para tus gustos."
    ],
    "dato": "Un gasto de $50 diarios son $1,500 al mes: más de $18,000 al año. No tienes que quitarlo, pero sí saber que existe.",
    "ejemplo": "Rosa gana $12,000 al mes. Paga $7,800 de lo básico y aparta $1,200 el día que cobra. Le quedan $3,000 para gustos, y los gasta sin culpa porque lo importante ya está cubierto.",
    "error": "Ahorrar 'lo que sobre' a fin de mes. Casi nunca sobra. Primero aparta y después gasta.",
    "contexto": "Si cada mes ganas distinto, haz el presupuesto con tu mes más bajo. En los meses buenos, lo extra va a tu ahorro.",
    "haz": "Anota tres números: lo que ganas, lo que pagas sí o sí y lo que vas a apartar. Programa ese ahorro para tu día de pago."
  },
  "tm_u1l6": {
    "titulo": "Tarjeta de crédito: úsala sin pagar intereses",
    "texto": [
      "Tu tarjeta tiene dos fechas. La de corte es el día que el banco suma tus compras. La fecha límite de pago llega unos 20 días después.",
      "Tu estado de cuenta trae el 'pago para no generar intereses'. Si lo pagas completo antes de la fecha límite, no pagas intereses por tus compras normales. Si pagas solo el mínimo, la deuda casi no baja."
    ],
    "dato": "El límite de tu tarjeta no es dinero tuyo. Es un préstamo que el banco ya te aprobó.",
    "ejemplo": "Debes $10,000 con una tasa de 45% al año. El interés del mes es de unos $375. Si pagas $500, tu deuda baja solo unos $125.",
    "error": "Pagar el mínimo cada mes creyendo que vas al corriente. No te marcan como atrasado, pero puedes tardar años en terminar.",
    "contexto": "Para comparar tarjetas mira el CAT: junta intereses, comisiones y anualidad en un solo número. Mientras más bajo, menos cuesta.",
    "haz": "Abre tu app del banco y anota tu fecha de corte, tu fecha límite y tu pago para no generar intereses."
  },
  "tm_u1l7": {
    "titulo": "Buró de Crédito: cómo cuidar tu historial",
    "texto": [
      "El Buró no es una lista negra. Es un registro de cómo has pagado tus créditos. Si alguna vez tuviste una tarjeta, un plan de celular o un préstamo, es probable que ya estés ahí.",
      "Los bancos lo revisan antes de prestarte. Si pagas a tiempo, es más fácil que te presten y que te cobren menos."
    ],
    "dato": "Puedes pedir tu reporte especial gratis una vez cada 12 meses en el sitio oficial de Buró de Crédito.",
    "ejemplo": "Beto quiere un crédito para su moto. Antes pide su reporte gratis y ve una deuda de $3,000 que no reconoce. Presenta la reclamación, la corrigen y entonces solicita el crédito.",
    "error": "Pagarle a alguien que promete 'borrarte del Buró'. Nadie puede hacerlo por dinero: es un fraude.",
    "contexto": "Las deudas atrasadas se borran del registro después de cierto tiempo, según el monto: las más chicas en 1 año y otras en 2, 4 o más. Que se borre del registro no significa que ya no la debas.",
    "haz": "Pide tu reporte gratis en el sitio oficial de Buró de Crédito y revisa que reconozcas todo."
  },
  "tm_u1l8": {
    "titulo": "Gana más: pide, vende o aprende",
    "texto": [
      "Recortar gastos tiene un límite: de algo hay que vivir. Ganar más no lo tiene. Hay tres caminos: pedir aumento, vender algo o aprender algo que se pague mejor.",
      "Antes de emprender, calcula tu ganancia real: lo que vendes, menos lo que gastas. Después divídela entre las horas que trabajaste."
    ],
    "dato": "Vender mucho no es ganar mucho. Lo que cuenta es lo que queda después de los gastos.",
    "ejemplo": "Ana vende $4,000 de postres al mes. Gasta $2,400 en ingredientes y $400 en envíos. Le quedan $1,200. Si trabajó 20 horas, ganó $60 por hora.",
    "error": "Gastarte todo lo que entra porque 'ya vendí'. Parte de ese dinero es para comprar los ingredientes de la próxima semana.",
    "contexto": "Si es un ingreso constante, pregunta en el SAT o a un contador cómo registrarlo. Hacerlo desde el inicio evita problemas.",
    "haz": "Escribe una cosa que ya sabes hacer y que alguien pagaría. Ofrécela hoy a tres personas."
  },
  "tm_u19l1": {
    "titulo": "Dónde guardar tu ahorro sin perderlo",
    "texto": [
      "Tu ahorro puede estar en un banco, en una SOFIPO (una financiera más chica y autorizada) o en CETES, que es prestarle al gobierno. Las SOFIPO suelen pagar más, pero tu dinero está menos protegido.",
      "Si un banco quiebra, el IPAB te regresa hasta unos $3.5 millones. Si quiebra una SOFIPO, el PROSOFIPO cubre hasta unos $220,000. Es por persona y por institución."
    ],
    "dato": "Que una app pague más no es un regalo: casi siempre es porque tiene más riesgo o porque la tasa solo dura unos meses.",
    "ejemplo": "Memo tiene $300,000 en una sola SOFIPO. El seguro cubre unos $220,000, así que $80,000 quedan sin protección. Pasa $100,000 a CETES y ya duerme tranquilo.",
    "error": "Elegir solo por la tasa más alta sin buscar si la empresa está autorizada ni leer hasta qué cantidad paga esa tasa.",
    "contexto": "Los límites exactos están en UDIS, una unidad que sube con la inflación: 400,000 UDIS en bancos y 25,000 en SOFIPO. Por eso en pesos cambian un poco cada día.",
    "haz": "Busca tu banco o tu app en el SIPRES de la CONDUSEF. Tarda dos minutos."
  },
  "tm_u19l2": {
    "titulo": "La llamada del 'banco' y otros fraudes",
    "texto": [
      "Los fraudes funcionan con prisa y miedo: 'hay un cargo de $8,000, necesito tu código para cancelarlo'. El código que te llega por mensaje sirve para autorizar, no para cancelar.",
      "Ningún banco te pide tu NIP, tu contraseña ni tus códigos. Si te llaman, cuelga y marca tú al número que viene atrás de tu tarjeta."
    ],
    "dato": "Si algo es urgente y secreto al mismo tiempo, es fraude hasta que demuestres lo contrario.",
    "ejemplo": "A Tere le llaman 'del banco' por un cargo raro. Cuelga, marca al número de su tarjeta y le confirman que no hay ningún cargo. Le tomó 5 minutos y salvó $14,000.",
    "error": "Creer que es el banco porque saben tu nombre y tu tarjeta. Esos datos se roban y se venden. Que los tengan no prueba nada.",
    "contexto": "Si ya caíste: bloquea la tarjeta desde tu app, llama al banco, pide un número de reporte y cambia tus contraseñas. Si el banco no te responde bien, acude a la CONDUSEF.",
    "haz": "Guarda en tus contactos el teléfono que viene atrás de tu tarjeta, con el nombre 'Banco real'."
  },
  "tm_u19l3": {
    "titulo": "Seguros: cuál te hace falta",
    "texto": [
      "Un seguro es pagar poco cada año para no pagar muchísimo de golpe. No es para ganar dinero, es para que un accidente no acabe con todo lo que ahorraste.",
      "Primero cubre lo que te dejaría en la calle: una hospitalización, chocar a alguien, o faltarle a quien depende de tu sueldo. Un celular roto molesta, pero no te arruina."
    ],
    "dato": "Si nadie depende de tu ingreso, el seguro de vida puede esperar. El de gastos médicos y el de daños a otros con tu auto, no.",
    "ejemplo": "Una operación cuesta $500,000. Tu seguro tiene $40,000 de deducible (lo que pagas primero) y 15% de coaseguro (tu parte del resto). Pagas $40,000 más $69,000: $109,000. El seguro paga $391,000.",
    "error": "Comprar el más barato sin preguntar cuánto te toca pagar a ti. Un deducible de $100,000 no sirve si no tienes esos $100,000.",
    "contexto": "Si trabajas con seguridad social, ya tienes atención médica y algunas protecciones. Pregunta en tu trabajo qué incluye antes de comprar otro.",
    "haz": "Pregunta en tu trabajo qué seguros ya tienes y por cuánto."
  },
  "tm_u19l4": {
    "titulo": "Beneficiarios: que tu familia no batalle",
    "texto": [
      "Un beneficiario es la persona que recibe tu dinero si faltas. Lo eliges tú en cada cuenta: banco, Afore, seguro e inversiones.",
      "Si no lo pones, tu familia puede tener que ir a un juicio para cobrarlo. Eso tarda meses y cuesta dinero."
    ],
    "dato": "Ponerlo es gratis y tarda unos minutos. Muchas apps de banco lo tienen en 'Beneficiarios' o 'Datos de la cuenta'.",
    "ejemplo": "Don Luis tenía $90,000 en el banco y puso a su hija como beneficiaria. Ella llevó el acta de defunción y su INE, y cobró sin juicio. Su Afore no tenía a nadie, y ese trámite tardó mucho más.",
    "error": "Dejar a tu ex como beneficiario. Lo que vale es lo que dice el contrato, no lo que toda la familia ya sabe.",
    "contexto": "Si un familiar murió y no sabes en qué banco tenía dinero, la CONDUSEF ayuda a buscar si eras beneficiario. El trámite es gratis.",
    "haz": "Entra a la app de tu banco, busca 'Beneficiarios' y pon a alguien."
  },
  "tm_u3l6": {
    "titulo": "Bonos, dividendos y FIBRAS: que te paguen seguido",
    "texto": [
      "Un bono es un préstamo que haces a un gobierno o a una empresa: te pagan intereses. Un dividendo es la parte de la ganancia que algunas empresas reparten a sus dueños.",
      "Una FIBRA junta dinero de muchas personas para comprar plazas, bodegas u oficinas, y reparte las rentas. Así inviertes en inmuebles con poco dinero."
    ],
    "dato": "Que te paguen cada tres meses no quiere decir que no puedas perder. El precio también baja.",
    "ejemplo": "Inviertes $20,000 en una FIBRA que reparte 7% al año: recibes unos $1,400. Pero si su precio baja 10%, tu inversión vale $18,000. Ese año perdiste $600 en total.",
    "error": "Escoger la que paga más porcentaje. A veces ese número es alto porque su precio se desplomó y la empresa anda mal.",
    "contexto": "Los pagos pueden subir, bajar o cancelarse. Para que uno solo no te afecte, se compran por medio de fondos que juntan muchos.",
    "haz": "Busca una FIBRA mexicana y averigua qué tipo de edificios tiene."
  },
  "tm_u3l7": {
    "titulo": "¿Rentar o comprar casa?",
    "texto": [
      "Rentar no es tirar el dinero: pagas por vivir ahí y por poder mudarte. Comprar tampoco es siempre negocio: pagas intereses, predial, arreglos y gastos de compra.",
      "Conviene comprar si piensas quedarte varios años, tienes el enganche y el pago mensual no pasa del 30% de lo que ganas."
    ],
    "dato": "Además del enganche, aparta entre 6% y 8% del precio para notario, impuestos y avalúo.",
    "ejemplo": "Una casa cuesta $1,500,000. Con 20% de enganche ($300,000) y 7% de gastos ($105,000), necesitas $405,000 antes de mudarte.",
    "error": "Usar todo tu fondo de emergencia para el enganche. La primera fuga de agua o un despido te deja sin con qué responder.",
    "contexto": "Compara al menos tres créditos por su CAT y por el total que pagarás. Si cotizas en el Infonavit, revisa también esa opción.",
    "haz": "Saca el 30% de lo que ganas al mes. Ese es tu tope para pagar casa."
  },
  "tm_u7l12": {
    "titulo": "Blockchain: una libreta que todos pueden ver",
    "texto": [
      "Una blockchain (cadena de bloques) es una libreta de movimientos copiada en miles de computadoras. Cuando mandas cripto, todas anotan lo mismo.",
      "Como hay miles de copias, nadie puede borrar o cambiar un movimiento viejo sin que las demás lo noten. Por eso funciona sin un banco en medio."
    ],
    "dato": "Los movimientos se ven, pero con direcciones en vez de nombres. No es anónimo: si alguien sabe cuál es tu dirección, puede ver lo que mueves.",
    "ejemplo": "Es como la libreta de una tanda, pero cada integrante tiene su copia. Si alguien escribe que ya pagó y no es cierto, las otras 19 copias lo desmienten.",
    "error": "Creer que por estar en blockchain algo es bueno o seguro. La libreta guarda igual de bien una compra real que una estafa.",
    "contexto": "Los movimientos se agrupan en 'bloques' y cada bloque apunta al anterior. De ahí viene el nombre.",
    "haz": "Busca un explorador de bloques de Bitcoin y mira un movimiento. Verás cantidades, no nombres."
  },
  "tm_u7l13": {
    "titulo": "Bitcoin, Ethereum, stablecoins y monedas meme",
    "texto": [
      "No todas las criptos son lo mismo. Bitcoin nació para guardar y mover valor. Ethereum es una red donde funcionan otras aplicaciones, y su moneda es ETH.",
      "Una stablecoin busca valer siempre un dólar. Una moneda meme nace de un chiste: vale lo que la gente quiera pagar hoy, y puede llegar a casi cero."
    ],
    "dato": "Más barata por unidad no quiere decir más oportunidad. Una moneda de $0.001 puede bajar a $0.0001 y habrías perdido 90%.",
    "ejemplo": "Metes $1,000 en cada una y viene un mal mes. La stablecoin sigue cerca de $1,000, Bitcoin queda en $700 y la moneda meme en $100. Mismo mes, resultados muy distintos.",
    "error": "Pensar que una stablecoin no tiene riesgo. Alguna ya perdió su valor, y la empresa que la emite puede congelar fondos.",
    "contexto": "Antes de comprar cualquiera, contesta: ¿para qué sirve?, ¿quién la emite?, ¿puedo venderla cuando quiera? Si no puedes contestar, no la compres.",
    "haz": "Elige una cripto de la que hayas oído y contesta: ¿para qué sirve y quién la emite?"
  },
  "tm_u8l8": {
    "titulo": "De cripto a pesos: cómo sacar tu dinero",
    "texto": [
      "Para volver a pesos haces el camino al revés: mandas la cripto a tu cuenta en un exchange que trabaje con pesos, la vendes y retiras a tu cuenta de banco.",
      "Pruébalo con poco antes de necesitarlo. Saber salir es tan importante como saber entrar."
    ],
    "dato": "La cuenta de banco debe estar a tu nombre. Si no coincide con la del exchange, el retiro puede rechazarse o quedar detenido.",
    "ejemplo": "Tienes $2,000 en USDC. El exchange cobra 1% por vender ($20) y $20 por retirar. A tu banco llegan $1,960.",
    "error": "Venderle a un desconocido por redes sociales 'para ahorrar la comisión'. Puede no pagarte, o pagarte con dinero robado y que congelen tu cuenta.",
    "contexto": "Los retiros no siempre son al instante: puede haber límites por día o revisiones. Por eso el dinero de la renta no va en cripto.",
    "haz": "Busca qué exchanges autorizados trabajan con pesos y cuánto cobran por retirar."
  },
  "tm_u8l9": {
    "titulo": "Impuestos en cripto: guarda tus registros",
    "texto": [
      "En México, si vendes cripto con ganancia, esa ganancia puede pagar impuesto. Cambiar una cripto por otra también puede contar como venta.",
      "Nadie lleva la cuenta por ti. Anota en cada movimiento: fecha, cuánto pagaste, cuánto recibiste y la comisión."
    ],
    "dato": "Lo que importa es la ganancia, no todo lo que vendiste.",
    "ejemplo": "Compraste $10,000 y vendiste en $15,000, con $200 de comisiones. Tu ganancia es de $4,800, no de $15,000.",
    "error": "Esperar a abril para juntar todo. Los exchanges cierran, cambian o borran historiales. Descarga tus movimientos cada mes.",
    "contexto": "Las reglas para cripto en México todavía se interpretan de distintas formas. Esto es una guía general: para declarar, consulta a un contador.",
    "haz": "Haz una hoja con cuatro columnas: fecha, pagué, recibí, comisión."
  },
  "tm_u10l5": {
    "titulo": "Leer una gráfica sin adivinar",
    "texto": [
      "Una gráfica cuenta lo que ya pasó con el precio. Abajo va el tiempo y a un lado el precio. Antes de verla, revisa el periodo: no es lo mismo un día que cinco años.",
      "Muchas usan 'velas'. Cada vela resume un rato: dónde abrió el precio, dónde cerró, y lo más alto y lo más bajo que tocó."
    ],
    "dato": "Ninguna gráfica dice lo que va a pasar mañana. Quien asegure lo contrario te quiere vender algo.",
    "ejemplo": "Algo vale $100, sube 10% y luego baja 10%. No regresa a $100: queda en $99. Las bajas pesan más de lo que parecen.",
    "error": "Ver solo la última semana. Algo puede subir 20% en siete días y seguir 60% abajo de lo que valía hace un año.",
    "contexto": "A tu portafolio de práctica a veces llegan oportunidades con el precio real del día. Fíjate cuánto cambian de un día a otro.",
    "haz": "Mira la gráfica de Bitcoin de un día y luego la de cinco años. ¿Cuentan lo mismo?"
  },
  "tm_u10l6": {
    "titulo": "Cuánto arriesgar en cada operación",
    "texto": [
      "La pregunta no es cuánto puedes ganar, sino cuánto pierdes si te equivocas. Quien opera con cabeza arriesga 1% o 2% de su cuenta en cada operación.",
      "La cuenta es: lo que aceptas perder, dividido entre el porcentaje donde pones tu Stop Loss. El resultado es cuánto comprar."
    ],
    "dato": "Con 1% por operación, diez errores seguidos te quitan cerca de 10%. Con 10% por operación, te quitan 65%.",
    "ejemplo": "Tienes $10,000 y aceptas perder 1%: $100. Tu Stop Loss está 5% abajo. $100 entre 0.05 son $2,000. Eso compras, no los $10,000.",
    "error": "Subir la cantidad después de perder para 'recuperarte'. Así una mala racha normal vacía la cuenta.",
    "contexto": "Antes de usar dinero real, practica con las oportunidades que llegan a tu portafolio. Si no ganas con dinero ficticio, tampoco con el tuyo.",
    "haz": "Calcula 1% de lo que tendrías para operar. Eso es lo más que perderías cada vez."
  }
};

const PREGUNTAS_TM_NUEVAS = {
  "tm_u1l5": [
    {
      "tipo": "slider",
      "q": "Ganas $10,000 al mes. Lo básico cuesta $6,500 y apartas $1,000. ¿Cuánto te queda para gustos?",
      "min": 0,
      "max": 5000,
      "step": 250,
      "unidad": "$",
      "correcta": 2500,
      "tolerancia": 0,
      "expl": "$10,000 − $6,500 − $1,000 = $2,500."
    },
    {
      "tipo": "case",
      "ctx": "Vendes comida y un mes ganas $9,000 y otro $15,000.",
      "q": "¿Con qué cantidad haces tu presupuesto?",
      "opciones": [
        "Con $15,000, para motivarme",
        "Con $12,000, el promedio",
        "Con $9,000, y guardo lo extra de los meses buenos",
        "Sin presupuesto, porque mi ingreso cambia"
      ],
      "correcta": 2,
      "expl": "Si alcanza con el mes bajo, alcanza siempre. Con el promedio, los meses malos te quedarías corto."
    },
    {
      "tipo": "case",
      "ctx": "Te acaban de depositar la quincena.",
      "q": "Quieres ahorrar $600. ¿Cuándo los apartas?",
      "opciones": [
        "A fin de mes, con lo que sobre",
        "Cuando termine de pagar mis gustos",
        "Cuando gane más",
        "Hoy mismo, antes de gastar"
      ],
      "correcta": 3,
      "expl": "Lo que se aparta primero, se ahorra. Puedes programar la transferencia para que sea automática."
    }
  ],
  "tm_u1l6": [
    {
      "tipo": "case",
      "ctx": "Tu fecha de corte es el día 5 y tu fecha límite es el 25.",
      "q": "Vas a comprar una lavadora con la tarjeta. ¿Qué día te da más tiempo para pagarla sin intereses?",
      "opciones": [
        "El día 6, justo después del corte",
        "El día 4, justo antes del corte",
        "El día 25, la fecha límite",
        "Es igual cualquier día"
      ],
      "correcta": 0,
      "expl": "Lo que compras el 6 entra en el corte del mes siguiente. Tienes casi 50 días para pagarlo."
    },
    {
      "tipo": "slider",
      "q": "Debes $20,000 en una tarjeta que cobra 60% al año. ¿Cuánto es, más o menos, el interés de un mes?",
      "min": 0,
      "max": 12000,
      "step": 200,
      "unidad": "$",
      "correcta": 1000,
      "tolerancia": 200,
      "expl": "60% entre 12 meses = 5% al mes. El 5% de $20,000 es $1,000."
    },
    {
      "tipo": "case",
      "ctx": "Tu estado de cuenta dice: pago mínimo $450, pago para no generar intereses $4,200. Tienes $4,500 disponibles.",
      "q": "¿Cuánto pagas?",
      "opciones": [
        "$450",
        "$4,200",
        "$2,000",
        "$450 y gasto el resto"
      ],
      "correcta": 1,
      "expl": "Pagar los $4,200 completos evita los intereses. Con menos, el banco te cobra por lo que quede."
    }
  ],
  "tm_u1l7": [
    {
      "tipo": "case",
      "ctx": "Te llega un mensaje: 'Limpiamos tu Buró en 24 horas por $1,500'.",
      "q": "¿Qué haces?",
      "opciones": [
        "Pago, sale más barato que la deuda",
        "Pago la mitad ahora y la mitad al terminar",
        "No pago: nadie puede borrarme por dinero",
        "Les mando mi INE para que revisen"
      ],
      "correcta": 2,
      "expl": "Es un fraude, y además se quedan con tus datos. Lo que mejora tu historial es pagar o negociar directo con el banco."
    },
    {
      "tipo": "case",
      "ctx": "Vas a pedir un crédito de auto dentro de tres meses.",
      "q": "¿Qué te conviene hacer primero?",
      "opciones": [
        "Pedir varios créditos hoy para tener historial",
        "Cancelar todas mis tarjetas",
        "Nada, el Buró solo importa si debo",
        "Pedir mi reporte gratis y revisar que todo sea correcto"
      ],
      "correcta": 3,
      "expl": "Tienes tiempo de corregir errores. Pedir muchos créditos seguidos puede verse como urgencia de dinero."
    },
    {
      "tipo": "tf",
      "q": "Estar en el Buró de Crédito significa que tienes deudas atrasadas.",
      "opciones": [
        "Verdadero",
        "Falso"
      ],
      "correcta": 1,
      "expl": "Falso. Ahí también aparecen quienes pagan a tiempo. Eso es bueno para ti."
    }
  ],
  "tm_u1l8": [
    {
      "tipo": "slider",
      "q": "Vendes $3,000 de comida a la semana. Gastas $1,500 en ingredientes y $300 en gas. ¿Cuánto ganaste?",
      "min": 0,
      "max": 3000,
      "step": 100,
      "unidad": "$",
      "correcta": 1200,
      "tolerancia": 0,
      "expl": "$3,000 − $1,500 − $300 = $1,200."
    },
    {
      "tipo": "case",
      "ctx": "Llevas dos años en tu trabajo y quieres pedir aumento.",
      "q": "¿Con qué llegas a la plática?",
      "opciones": [
        "Con ejemplos de lo que logré y cuánto pagan por ese puesto",
        "Con la lista de mis deudas",
        "Con la amenaza de irme hoy",
        "Sin nada, que mi jefe proponga"
      ],
      "correcta": 0,
      "expl": "Tu jefe puede defender un aumento con resultados. Tus deudas son reales, pero no son su razón para pagarte más."
    },
    {
      "tipo": "case",
      "ctx": "Tienes $2,000 y dos ideas: un curso de $2,000 'para hacerte rico' o hacer 20 pedidos de prueba con vecinos.",
      "q": "¿Cuál te enseña más sobre si tu negocio funciona?",
      "opciones": [
        "El curso",
        "Los pedidos de prueba",
        "Ninguno, falta más dinero",
        "Pedir un préstamo y hacer 500 pedidos"
      ],
      "correcta": 1,
      "expl": "Vender poquito te dice si la gente paga y cuánto te queda, antes de arriesgar más."
    }
  ],
  "tm_u19l1": [
    {
      "tipo": "slider",
      "q": "Tienes $300,000 en una sola SOFIPO y el seguro cubre $220,000. ¿Cuánto queda sin protección?",
      "min": 0,
      "max": 300000,
      "step": 10000,
      "unidad": "$",
      "correcta": 80000,
      "tolerancia": 0,
      "expl": "$300,000 − $220,000 = $80,000. Repartir en dos instituciones lo resuelve."
    },
    {
      "tipo": "case",
      "ctx": "Una app que no aparece en el registro de la CONDUSEF ofrece 18% al año. Tu banco ofrece 7%.",
      "q": "¿Dónde pones tu fondo de emergencia?",
      "opciones": [
        "Todo en la app, paga más del doble",
        "La mitad en cada una",
        "En el banco o en CETES",
        "En la app, pero solo un mes"
      ],
      "correcta": 2,
      "expl": "Sin autorización no hay seguro que te regrese el dinero. Y el fondo de emergencia no se arriesga."
    },
    {
      "tipo": "case",
      "ctx": "Tienes $150,000 ahorrados y quieres ganar un poco más que en tu banco.",
      "q": "¿Qué opción es más prudente?",
      "opciones": [
        "Un conocido que paga 5% mensual",
        "Dejarlos en efectivo en casa",
        "Una app sin nombre de empresa",
        "Una SOFIPO autorizada, sin pasar de lo que cubre el seguro"
      ],
      "correcta": 3,
      "expl": "$150,000 está debajo de los $220,000 que cubre el PROSOFIPO."
    }
  ],
  "tm_u19l2": [
    {
      "tipo": "case",
      "ctx": "Te llaman: 'Soy del banco. Para cancelar un cargo de $8,000, dígame el código que le acaba de llegar'.",
      "q": "¿Qué haces?",
      "opciones": [
        "Cuelgo y marco al número de mi tarjeta",
        "Le doy el código rápido, para cancelar el cargo",
        "Le doy solo la mitad del código",
        "Le pido que me diga mi nombre para comprobar"
      ],
      "correcta": 0,
      "expl": "Ese código autoriza la compra del ladrón. Tu nombre no comprueba nada: ya lo tenían."
    },
    {
      "tipo": "case",
      "ctx": "Tu primo te escribe por WhatsApp desde un número nuevo: 'Me robaron, deposítame $3,000 urgente'.",
      "q": "¿Qué haces primero?",
      "opciones": [
        "Deposito, es familia",
        "Le llamo a su número de siempre",
        "Deposito $1,500 por si acaso",
        "Le mando foto de mi tarjeta"
      ],
      "correcta": 1,
      "expl": "Una llamada de un minuto descubre casi todos estos fraudes."
    },
    {
      "tipo": "case",
      "ctx": "Ya diste el código y ves un cargo que no hiciste.",
      "q": "¿Cuál es el mejor orden?",
      "opciones": [
        "Esperar a ver si se cancela solo",
        "Borrar la app del banco",
        "Bloquear la tarjeta, llamar al banco y pedir número de reporte",
        "Volver a llamar a quien me marcó"
      ],
      "correcta": 2,
      "expl": "Cada minuto cuenta. El número de reporte prueba a qué hora avisaste."
    }
  ],
  "tm_u19l3": [
    {
      "tipo": "slider",
      "q": "La cuenta del hospital es de $240,000. Tu deducible es $40,000 y tu coaseguro es 10% del resto. ¿Cuánto pagas tú?",
      "min": 0,
      "max": 240000,
      "step": 5000,
      "unidad": "$",
      "correcta": 60000,
      "tolerancia": 5000,
      "expl": "$40,000 + 10% de $200,000 ($20,000) = $60,000. El seguro paga $180,000."
    },
    {
      "tipo": "case",
      "ctx": "Tienes 24 años, sin hijos, manejas todos los días y tienes $6,000 al año para seguros.",
      "q": "¿Qué cubres primero?",
      "opciones": [
        "Un seguro de vida grande",
        "Un seguro para mi celular",
        "Nada, manejo bien",
        "Los daños que cause a otros con mi auto"
      ],
      "correcta": 3,
      "expl": "Chocar a alguien puede costarte cientos de miles. El auto además debe tener un seguro así para circular en muchas vías."
    },
    {
      "tipo": "case",
      "ctx": "Eres mamá de dos niños y tu sueldo paga la casa.",
      "q": "¿Qué seguro cambia más la vida de tu familia si tú faltas?",
      "opciones": [
        "El seguro de vida",
        "El del celular",
        "El de la televisión",
        "Ninguno, mejor invertir en cripto"
      ],
      "correcta": 0,
      "expl": "Reemplaza tu ingreso mientras se acomodan. Revisa si tu trabajo ya te da uno y por cuánto."
    }
  ],
  "tm_u19l4": [
    {
      "tipo": "case",
      "ctx": "Te divorciaste hace un año y tienes tres cuentas y un seguro de vida.",
      "q": "¿Qué revisas?",
      "opciones": [
        "Solo la cuenta con más dinero",
        "Quién aparece como beneficiario en cada una",
        "Nada, el divorcio lo cambia solo",
        "Solo mi testamento"
      ],
      "correcta": 1,
      "expl": "Cada contrato tiene su propio beneficiario y no se cambia solo."
    },
    {
      "tipo": "case",
      "ctx": "Tu mamá maneja todo su dinero y nadie más sabe dónde está.",
      "q": "¿Cuál es una buena forma de ayudarla?",
      "opciones": [
        "Pedirle sus contraseñas",
        "Pasar todo su dinero a mi cuenta",
        "Hacer juntos una lista de cuentas y revisar sus beneficiarios",
        "Esperar a que se enferme para hablarlo"
      ],
      "correcta": 2,
      "expl": "La lista no necesita contraseñas ni saldos: basta con saber en qué instituciones buscar."
    },
    {
      "tipo": "case",
      "ctx": "Repaso de la unidad. Tienes $20,000 en efectivo en casa, ningún seguro médico y ninguna cuenta con beneficiario.",
      "q": "¿Qué puedes resolver hoy mismo y gratis?",
      "opciones": [
        "Comprar el seguro más caro",
        "Meter todo a cripto",
        "Contarle a un desconocido por teléfono cuánto tengo",
        "Llevar el dinero a una cuenta protegida y poner beneficiario"
      ],
      "correcta": 3,
      "expl": "Con eso ya proteges tu dinero de robos, de una quiebra y de un juicio. El seguro médico es el siguiente paso."
    }
  ],
  "tm_u3l6": [
    {
      "tipo": "slider",
      "q": "Inviertes $50,000 en una FIBRA que reparte 6% al año. ¿Cuánto recibes en un año, más o menos?",
      "min": 0,
      "max": 10000,
      "step": 250,
      "unidad": "$",
      "correcta": 3000,
      "tolerancia": 250,
      "expl": "6% de $50,000 = $3,000, antes de impuestos."
    },
    {
      "tipo": "case",
      "ctx": "Una empresa reparte 25% al año y sus parecidas reparten 5%.",
      "q": "¿Qué piensas?",
      "opciones": [
        "Que algo puede andar mal; reviso por qué",
        "Que es la mejor oportunidad",
        "Que las otras son malas",
        "Que está garantizado"
      ],
      "correcta": 0,
      "expl": "Muchas veces su precio cayó y por eso el porcentaje se ve enorme. Suele venir un recorte."
    },
    {
      "tipo": "case",
      "ctx": "Quieres invertir en inmuebles, tienes $5,000 y no quieres lidiar con inquilinos.",
      "q": "¿Qué se acomoda mejor?",
      "opciones": [
        "Un crédito para comprar un depa",
        "Una FIBRA",
        "Prestarle a un conocido que construye",
        "Un terreno en preventa sin papeles"
      ],
      "correcta": 1,
      "expl": "Entras con poco y puedes vender cuando la bolsa está abierta, aunque el precio cambie."
    }
  ],
  "tm_u3l7": [
    {
      "tipo": "slider",
      "q": "Ganas $20,000 al mes. ¿Cuál es el pago mensual más alto si no quieres pasar del 30%?",
      "min": 2000,
      "max": 16000,
      "step": 500,
      "unidad": "$",
      "correcta": 6000,
      "tolerancia": 0,
      "expl": "30% de $20,000 = $6,000."
    },
    {
      "tipo": "case",
      "ctx": "Tu trabajo puede cambiarte de ciudad en un año y tienes $200,000.",
      "q": "¿Qué te conviene más?",
      "opciones": [
        "Comprar hoy, rentar es tirar el dinero",
        "Comprar con el fondo de emergencia",
        "Rentar y seguir ahorrando",
        "Pedir dos créditos"
      ],
      "correcta": 2,
      "expl": "Vender al año casi siempre pierde: los gastos de compra no se recuperan tan rápido."
    },
    {
      "tipo": "case",
      "ctx": "Tienes $300,000 y la casa que quieres pide justo $300,000 de enganche.",
      "q": "¿Qué te falta tomar en cuenta?",
      "opciones": [
        "Nada, ya me alcanza",
        "El color de la casa",
        "Pedir un crédito de tarjeta para muebles",
        "Los gastos de compra y mi fondo de emergencia"
      ],
      "correcta": 3,
      "expl": "Faltan alrededor de $105,000 de gastos en una casa de $1,500,000, y todavía necesitas un colchón."
    }
  ],
  "tm_u7l12": [
    {
      "tipo": "case",
      "ctx": "Le mandaste cripto a un amigo y dice que no le llegó.",
      "q": "¿Cómo lo compruebas?",
      "opciones": [
        "Buscando el movimiento en la libreta pública de esa red",
        "Llamando al banco central",
        "Mandándolo otra vez",
        "No hay forma de saberlo"
      ],
      "correcta": 0,
      "expl": "Con el identificador del envío puedes ver si se confirmó y a qué dirección llegó."
    },
    {
      "tipo": "case",
      "ctx": "Un vendedor dice: 'Este proyecto está en blockchain, así que no puede ser fraude'.",
      "q": "¿Qué respondes?",
      "opciones": [
        "Tiene razón, le entro",
        "La blockchain guarda movimientos, no revisa si el negocio es honesto",
        "Solo le entro si usa Bitcoin",
        "Le creo si tiene página web"
      ],
      "correcta": 1,
      "expl": "Muchos fraudes de cripto quedaron guardados en blockchain. Eso no los hizo legítimos."
    },
    {
      "tipo": "tf",
      "q": "Si publicas tu dirección de wallet con tu nombre, otras personas pueden ver tus movimientos.",
      "opciones": [
        "Verdadero",
        "Falso"
      ],
      "correcta": 0,
      "expl": "Verdadero. La libreta es pública. Por eso no conviene publicarla junto a tu nombre."
    }
  ],
  "tm_u7l13": [
    {
      "tipo": "case",
      "ctx": "Vas a mandar dinero a tu hermano en otro país y no quieres que su valor cambie en el camino.",
      "q": "¿Qué tipo se acomoda mejor?",
      "opciones": [
        "Una moneda meme",
        "Bitcoin con apalancamiento",
        "Una stablecoin",
        "Cualquiera es igual"
      ],
      "correcta": 2,
      "expl": "Su precio busca quedarse en un dólar. Aun así, no conviene guardar ahí todos tus ahorros."
    },
    {
      "tipo": "case",
      "ctx": "Una moneda nueva subió 900% esta semana y nadie sabe explicarte para qué sirve.",
      "q": "¿Qué es lo más probable?",
      "opciones": [
        "Que siga subiendo por años",
        "Que esté garantizada",
        "Que sea una stablecoin",
        "Que sea una moneda meme y pueda caer igual de rápido"
      ],
      "correcta": 3,
      "expl": "Su precio depende de que llegue gente nueva. Cuando deja de llegar, se desploma."
    },
    {
      "tipo": "case",
      "ctx": "Tu amigo dice: 'Compra esta, cuesta centavos; Bitcoin ya está muy cara'.",
      "q": "¿Qué está confundiendo?",
      "opciones": [
        "El precio de una unidad con qué tanto puede crecer",
        "Nada, tiene razón",
        "Dólares con pesos",
        "Una wallet con un exchange"
      ],
      "correcta": 0,
      "expl": "Puedes comprar $100 de Bitcoin. Lo que importa es el porcentaje que sube o baja, no cuántas monedas recibes."
    }
  ],
  "tm_u8l8": [
    {
      "tipo": "slider",
      "q": "Vendes $5,000 de cripto. Te cobran 1% por vender y $30 por retirar. ¿Cuánto llega a tu banco?",
      "min": 4000,
      "max": 5000,
      "step": 10,
      "unidad": "$",
      "correcta": 4920,
      "tolerancia": 10,
      "expl": "$5,000 − $50 − $30 = $4,920."
    },
    {
      "tipo": "case",
      "ctx": "Alguien en Facebook te ofrece pagarte 5% más por tu cripto, por transferencia.",
      "q": "¿Qué haces?",
      "opciones": [
        "Le vendo, gano más",
        "No le vendo: uso un exchange",
        "Le mando la cripto primero, para dar confianza",
        "Le presto mi cuenta de banco"
      ],
      "correcta": 1,
      "expl": "Pagar de más es el gancho. El dinero puede ser robado y el problema termina en tu cuenta."
    },
    {
      "tipo": "case",
      "ctx": "Vas a meter $10,000 a un exchange por primera vez.",
      "q": "¿Qué pruebas antes de meter todo?",
      "opciones": [
        "Solo que la app se vea bien",
        "Que tenga muchos seguidores",
        "Entrar con poco, vender y retirar a mi banco",
        "Nada, después veo cómo salir"
      ],
      "correcta": 2,
      "expl": "Si el retiro chico funciona, ya sabes cuánto tarda y cuánto cuesta."
    }
  ],
  "tm_u8l9": [
    {
      "tipo": "slider",
      "q": "Compraste cripto por $8,000, la vendiste en $11,000 y pagaste $150 de comisiones. ¿Cuál fue tu ganancia?",
      "min": 0,
      "max": 11000,
      "step": 50,
      "unidad": "$",
      "correcta": 2850,
      "tolerancia": 50,
      "expl": "$11,000 − $8,000 − $150 = $2,850."
    },
    {
      "tipo": "case",
      "ctx": "Este año hiciste 40 movimientos en dos exchanges.",
      "q": "¿Qué te ahorra más problemas?",
      "opciones": [
        "Confiar en mi memoria",
        "Guardar solo los que ganaron",
        "Borrar la app al terminar el año",
        "Descargar el historial de los dos cada mes"
      ],
      "correcta": 3,
      "expl": "Las pérdidas también se anotan: tu contador puede necesitarlas."
    },
    {
      "tipo": "case",
      "ctx": "Cambiaste Bitcoin por Ethereum y no tocaste pesos.",
      "q": "¿Qué haces con ese movimiento?",
      "opciones": [
        "Lo anoto y le pregunto a un contador",
        "Nada, no hubo pesos",
        "Lo escondo",
        "Lo deshago para no pagar"
      ],
      "correcta": 0,
      "expl": "Un cambio entre criptos puede contar como venta. Si tienes el registro, la duda se resuelve fácil."
    },
    {
      "tipo": "case",
      "ctx": "Repaso de la unidad. Compras $2,000 de cripto para guardarla en tu wallet.",
      "q": "¿Cuál es el orden más seguro?",
      "opciones": [
        "Mandar todo y después anotar la frase",
        "Anotar mi frase, mandar $100 de prueba, mandar el resto y guardar el registro",
        "Mandar todo a la dirección que me dio 'soporte'",
        "Guardar la frase en una foto y mandar todo"
      ],
      "correcta": 1,
      "expl": "Primero la llave, luego la prueba, luego el resto. El registro te sirve para impuestos."
    }
  ],
  "tm_u10l5": [
    {
      "tipo": "slider",
      "q": "Algo cae de $100 a $50. ¿Qué porcentaje tiene que subir para volver a $100?",
      "min": 0,
      "max": 200,
      "step": 10,
      "unidad": "%",
      "correcta": 100,
      "tolerancia": 0,
      "expl": "De $50 a $100 es el doble: 100%. Perder la mitad obliga a duplicar."
    },
    {
      "tipo": "case",
      "ctx": "Un anuncio muestra una gráfica que solo sube. Abajo dice 'últimas 24 horas'.",
      "q": "¿Qué haces antes de opinar?",
      "opciones": [
        "Comprar antes de que suba más",
        "Preguntar en el grupo si ya compraron",
        "Ver uno y cinco años",
        "Ver la última hora"
      ],
      "correcta": 2,
      "expl": "Un periodo corto escogido a propósito puede hacer que casi cualquier cosa se vea bien."
    },
    {
      "tipo": "case",
      "ctx": "Tu amigo dice: 'Ya bajó tres días, hoy le toca subir'.",
      "q": "¿Tiene razón?",
      "opciones": [
        "Sí, siempre se compensa",
        "Sí, si es Bitcoin",
        "Sí, si la vela es verde",
        "No, el precio no tiene turnos"
      ],
      "correcta": 3,
      "expl": "Que haya bajado no obliga a que suba. Puede seguir bajando."
    }
  ],
  "tm_u10l6": [
    {
      "tipo": "slider",
      "q": "Tienes $10,000 y aceptas perder 2% ($200). Tu Stop Loss está 10% abajo. ¿Cuánto compras?",
      "min": 0,
      "max": 10000,
      "step": 500,
      "unidad": "$",
      "correcta": 2000,
      "tolerancia": 0,
      "expl": "$200 entre 0.10 = $2,000. Si baja 10%, pierdes $200."
    },
    {
      "tipo": "case",
      "ctx": "Perdiste tres operaciones seguidas de $100 cada una.",
      "q": "¿Qué haces en la siguiente?",
      "opciones": [
        "Arriesgo lo mismo, o descanso",
        "Arriesgo $600 para recuperarme",
        "Quito el Stop Loss",
        "Pido prestado para seguir"
      ],
      "correcta": 0,
      "expl": "Tres pérdidas seguidas son normales. Lo que vacía cuentas es querer recuperar todo de una vez."
    },
    {
      "tipo": "case",
      "ctx": "Repaso de la unidad. Quieres comprar algo que hoy vale $100, solo si baja a $95, y no perder más de 1% de tus $10,000.",
      "q": "¿Cuál es el plan completo?",
      "opciones": [
        "Orden de mercado con los $10,000",
        "Orden límite en $95, Stop Loss puesto y la cantidad calculada",
        "Orden límite en $95 y luego veo",
        "Esperar y decidir con la emoción del momento"
      ],
      "correcta": 1,
      "expl": "Precio de entrada, salida y cantidad: los tres se deciden antes."
    }
  ]
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = { TEORIA_TM_NUEVAS, PREGUNTAS_TM_NUEVAS };
}
