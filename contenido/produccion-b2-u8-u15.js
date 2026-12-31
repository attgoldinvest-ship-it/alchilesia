// Contenido de PRODUCCIÓN — Bloque 2: mover, operar y cuidar cripto, sin plataforma específica.
// Las comisiones y plazos son ejemplos, no tarifas de ninguna empresa.
// El id de cada lección es fijo aunque cambie de unidad (ver src/data/temario.js).

const TEORIA_TM_B2_U8_U15 = {
  "tm_u8l3": {
    "titulo": "Comprar cripto y mandarla a tu wallet",
    "texto": [
      "El camino más común: compras en un exchange con pesos, y después envías la cripto a tu propia wallet. Para enviarla necesitas dos datos: tu dirección y la red.",
      "Si ya tienes una cripto y quieres otra, puedes hacer un 'swap': cambiar una por otra, como cambiar dólares por euros. Cada movimiento cobra una comisión de red, llamada 'gas'."
    ],
    "dato": "Manda primero una cantidad chica. Si llega bien, mandas el resto. La comisión extra es barata comparada con perderlo todo.",
    "ejemplo": "Compras $2,000 de USDC en un exchange. Copias la dirección de tu wallet, eliges la misma red en los dos lados y mandas primero $100. Cuando los ves llegar, mandas los $1,900 restantes.",
    "error": "Pensar que 'USDC es USDC en cualquier red'. El token se llama igual, pero cada red es un camino distinto, y quien recibe tiene que aceptar esa red.",
    "contexto": "El gas se paga con la moneda propia de cada red. Por ejemplo, en Ethereum y en Arbitrum se paga con ETH. Si te quedas sin nada, no puedes mover lo demás.",
    "haz": "Repite en voz alta: token, red, dirección. Son los tres datos que se revisan siempre."
  },
  "tm_u8l4": {
    "titulo": "Redes y direcciones: el error que no tiene reversa",
    "texto": [
      "Cada red (Ethereum, Arbitrum, Solana y otras) es un camino distinto para mover cripto. Quien recibe tiene que aceptar la misma red desde la que envías.",
      "Mandar a la dirección correcta por la red equivocada puede significar perder el dinero. No hay banco al que llamar para pedir que lo regrese."
    ],
    "dato": "Antes de confirmar, revisa tres cosas: el token, la red y la dirección. Las tres, siempre.",
    "ejemplo": "Una plataforma dice: 'Depósitos: solo USDC en Arbitrum'. Antes de confirmar revisas dos veces en tu wallet: 1) el token dice USDC, 2) la red dice Arbitrum. Ese par de segundos evita el error.",
    "error": "Copiar la dirección y confirmar sin comparar. Hay programas maliciosos que cambian la dirección al pegarla: compara los primeros y los últimos caracteres.",
    "contexto": "Confundir la red es una de las formas más comunes de perder cripto, sin importar qué plataforma uses.",
    "haz": "Practica con cualquier texto largo: cópialo, pégalo y compara los primeros y últimos 4 caracteres."
  },
  "tm_u8l5": {
    "titulo": "Ver números en rojo sin entrar en pánico",
    "texto": [
      "Si compraste algo y hoy vale menos, ves un número en rojo. Es lo que perderías si vendieras en este momento. A esa ganancia o pérdida le dicen PnL.",
      "Mientras no vendas, el número cambia todo el tiempo. Se vuelve definitivo cuando cierras."
    ],
    "dato": "Una pregunta antes de cerrar: ¿cambió la razón por la que entré, o solo me asusté?",
    "ejemplo": "Tu pantalla dice −$80. Si vendes ya, pierdes $80. Si esperas, puede mejorar o empeorar. Lo que ayuda es haber decidido antes hasta dónde aguantas.",
    "error": "Vender solo por ver rojo. O lo contrario: no vender nunca y dejar que la pérdida crezca.",
    "contexto": "Si compras algo a $3,000 y otra vez a $3,100, tu precio promedio es $3,050. Contra ese número se calcula si vas ganando.",
    "haz": "Escribe tu límite antes de practicar: 'Salgo si pierdo __%'."
  },
  "tm_u9l1": {
    "titulo": "Spot: comprar y ya",
    "texto": [
      "Comprar en 'spot' es comprar de verdad: pagas y la cripto es tuya hasta que la vendas. No vence y no usas dinero prestado.",
      "Si compras $600 y sube 10%, tienes $660. Si baja 10%, tienes $540. Lo más que puedes perder es lo que pusiste."
    ],
    "dato": "Spot es lo más simple que hay en cripto. Si vas a empezar, empieza aquí.",
    "ejemplo": "Compras $600 de Bitcoin en spot. Baja 30% y te quedan $420. Duele, pero sigue siendo tuyo y nadie te obliga a vender.",
    "error": "Creer que comprar cripto siempre es con dinero prestado. En spot no debes nada, igual que cuando compras una acción.",
    "contexto": "Practica primero en spot. Así conoces cómo se mueve el precio sin que te puedan sacar de golpe.",
    "haz": "Busca el precio de Bitcoin hoy y anótalo. Míralo otra vez mañana: ¿cuánto cambió?"
  },
  "tm_u9l2": {
    "titulo": "Perpetuos: apostar al precio sin comprar",
    "texto": [
      "Un perpetuo es una apuesta sobre el precio de algo, sin comprarlo. Se llama así porque no tiene fecha para terminar.",
      "Casi siempre se usa con dinero prestado. Eso quiere decir que puedes perder todo lo que pusiste en minutos, aunque el precio después regrese."
    ],
    "dato": "En spot tienes la moneda. En un perpetuo tienes una apuesta sobre su precio.",
    "ejemplo": "Crees que Bitcoin va a subir. Con spot compras un pedacito y es tuyo. Con un perpetuo solo apuestas: si subió ganas, si bajó pierdes, y nunca tuviste Bitcoin.",
    "error": "Creer que es otra forma de comprar la moneda. No es tuya, no la puedes mandar a tu wallet ni guardarla por años.",
    "contexto": "Hay un pago llamado funding entre los que apuestan a que sube y los que apuestan a que baja. Lo ves en el próximo bloque.",
    "haz": "Di con tus palabras la diferencia entre tener Bitcoin y tener un perpetuo de Bitcoin."
  },
  "tm_u9l3": {
    "titulo": "Long y short: ganar cuando sube o cuando baja",
    "texto": [
      "'Long' es apostar a que el precio sube. 'Short' es apostar a que baja.",
      "Si estás en long y sube, ganas; si baja, pierdes. En short es al revés."
    ],
    "dato": "Si apuestas a que sube, lo peor es que llegue a cero. Si apuestas a que baja, el precio puede subir sin límite. Por eso el short puede salir más caro.",
    "ejemplo": "Dani cree que algo está muy caro y abre un short. Baja 15% y gana. Si hubiera subido 15%, habría perdido lo mismo.",
    "error": "Confundir vender con abrir un short. Vender es salirte. Un short es entrar a una apuesta nueva, y también puedes perder.",
    "contexto": "En la bolsa apostar a que algo baja es más complicado. En estas apps es solo otro botón, y por eso mucha gente entra sin entenderlo.",
    "haz": "Busca si Bitcoin subió o bajó hoy. Di en voz alta si un long iría ganando."
  },
  "tm_u9l4": {
    "titulo": "Comisiones: lo que pagas sin notarlo",
    "texto": [
      "Cada vez que compras o vendes pagas comisión. Casi siempre es un porcentaje del total.",
      "Suele haber dos precios. Comprar al instante cuesta más: le dicen taker. Dejar tu orden esperando cuesta menos: le dicen maker."
    ],
    "dato": "0.05% no suena a nada. Con 200 operaciones al mes, sí.",
    "ejemplo": "Una app cobra 0.05%. Haces 50 operaciones de $10,000 en un mes. Son $5 cada una: $250, ganes o pierdas.",
    "error": "Ver solo si la operación ganó. Si ganaste $4 y pagaste $5 al entrar y $5 al salir, en realidad perdiste $6.",
    "contexto": "Suma también el gas, que es lo que cobra la red, y la diferencia entre el precio de compra y el de venta.",
    "haz": "Calcula 0.05% de $10,000 y multiplícalo por 40 operaciones."
  },
  "tm_u10l1": {
    "titulo": "Tipos de orden: mercado, límite, stop",
    "texto": [
      "Una orden es la instrucción que le das a la app. Mercado: compra ya, al precio que haya. Límite: compra solo si llega al precio que yo digo.",
      "Stop: se queda esperando y se activa cuando el precio toca tu número. Sirve sobre todo para salirte antes de perder más."
    ],
    "dato": "Una orden límite es como decir “pido el taxi solo si cuesta menos de $80”. Puede que nunca pase.",
    "ejemplo": "Algo vale $2,950 y tú lo quieres en $2,800. Pones una orden límite y te duermes. Si baja a $2,800, se compra sola. Si no, no pasa nada.",
    "error": "Usar mercado cuando no tienes prisa. Si el precio se está moviendo rápido, pagas más caro de lo que viste.",
    "contexto": "Un stop también se puede usar para comprar cuando algo sube a cierto precio. Para empezar, úsalo solo para cuidarte.",
    "haz": "Busca el precio de Bitcoin y escribe a cuánto lo comprarías con una orden límite."
  },
  "tm_u10l2": {
    "titulo": "Decide tu salida antes de entrar",
    "texto": [
      "Decide cuándo te sales antes de entrar, con la cabeza fría.",
      "Take Profit cierra solo cuando ya ganaste lo que querías. Stop Loss cierra solo cuando perdiste lo máximo que aceptaste."
    ],
    "dato": "Es como poner la alarma para irte de la fiesta a las 11 antes de llegar.",
    "ejemplo": "Compras $1,000 de algo. Decides: si sube 8% me salgo con $80 más, y si baja 4% me salgo con $40 menos. Pase lo que pase, ya no decides con miedo.",
    "error": "Mover tu Stop Loss más lejos cuando el precio se acerca. Lo pusiste justo para ese momento.",
    "contexto": "Un Stop Loss ayuda, pero no es una garantía: si el precio salta de golpe, puede cerrarse a un precio peor que el que pusiste.",
    "haz": "Escribe tres números para una compra ficticia: entrada, ganancia y pérdida máxima."
  },
  "tm_u10l3": {
    "titulo": "Comprar en partes: Scale y TWAP",
    "texto": [
      "Cuando compras mucho de golpe, puedes empujar el precio tú mismo. Para evitarlo, compras en partes.",
      "Scale reparte tu compra en varios precios. TWAP la reparte en el tiempo: un poco cada rato."
    ],
    "dato": "Es como hacer la despensa en varias idas, no toda el primer día.",
    "ejemplo": "Quieres comprar $50,000. Con Scale pones 10 compras de $5,000, cada una a un precio distinto. Con TWAP la app compra un poquito cada rato durante 4 horas.",
    "error": "Meter una compra grande de un jalón en una moneda que casi nadie vende. Terminas pagando cada vez más caro.",
    "contexto": "Con cantidades chicas casi no se nota. Basta con saber que existen.",
    "haz": "Divide una compra ficticia de $1,000 en cuatro partes y decide a qué precio va cada una."
  },
  "tm_u10l4": {
    "titulo": "Precio de entrada y ganancia real",
    "texto": [
      "Si compras en partes, tu precio de entrada es el promedio de lo que pagaste. Compraste uno en $3,000 y otro en $3,100: tu promedio es $3,050.",
      "Tu ganancia real es lo que subió el precio menos las comisiones. Y solo cuenta cuando ya vendiste."
    ],
    "dato": "Una app puede decir +50% cuando el precio subió 5%. Cuenta solo lo que pusiste tú, no lo que te prestaron. Cuando baja, pasa igual en contra.",
    "ejemplo": "Pones $300 y la plataforma te presta para mover $3,000. El precio sube 5%: ganas $150, que es 50% de tus $300. Si baja 5%, pierdes esos mismos $150.",
    "error": "Comparar ese '+50%' con el 8% anual de un fondo. Uno arriesgó perder todo en una tarde y el otro no.",
    "contexto": "A ese porcentaje sobre lo que pusiste le dicen ROE.",
    "haz": "Calcula el promedio de dos compras: $80 y $100. Te debe dar $90."
  },
  "tm_u11l1": {
    "titulo": "Operar con dinero prestado",
    "texto": [
      "Apalancarte es operar con dinero prestado. Tú pones una parte, que se llama margen, y la app pone el resto. Con 10x, tus $100 mueven $1,000.",
      "Ganas o pierdes sobre los $1,000, no sobre tus $100. Todo pasa 10 veces más rápido."
    ],
    "dato": "Con 10x, basta que el precio baje 10% para que pierdas casi todo lo que pusiste.",
    "ejemplo": "Pones $500 con 10x y mueves $5,000. Si sube 10%, ganas $500. Si baja 10%, pierdes tus $500 completos.",
    "error": "Usar el máximo “porque la app me deja”. Que te presten mucho no quiere decir que te convenga.",
    "contexto": "Un crédito para comprar casa también es dinero prestado. La diferencia es que nadie te quita la casa porque el precio bajó un martes.",
    "haz": "Divide 100 entre 5, 10 y 20. Son los porcentajes de baja que borran tu dinero."
  },
  "tm_u11l2": {
    "titulo": "Funding: el pago que casi nadie ve",
    "texto": [
      "El funding es un pago que se hacen entre sí las personas con perpetuos abiertos. Sirve para que el precio del perpetuo no se aleje del precio real.",
      "Si es positivo, los que apuestan a que sube (long) les pagan a los que apuestan a que baja (short). Si es negativo, es al revés."
    ],
    "dato": "El funding no es la comisión de la plataforma: es otro costo aparte, que pagas o recibes de otros traders.",
    "ejemplo": "Dejas un long de $10,000 abierto un mes, con funding de 0.01% cada 8 horas. Pagas $1 tres veces al día. Al mes son $90, aunque el precio no se mueva.",
    "error": "Olvidarlo cuando dejas algo abierto por semanas. En un rato casi no se nota. En un mes puede comerse tu ganancia.",
    "contexto": "Solo pagas o recibes si tu operación está abierta a la hora del cobro. La app te muestra cuánto falta.",
    "haz": "Multiplica $1 por 3 y por 30. Así se acumula un pago que parece nada."
  },
  "tm_u11l3": {
    "titulo": "Liquidación: cuando te sacan de la operación",
    "texto": [
      "Si el precio va muy en tu contra, lo que pusiste ya no alcanza y la app cierra tu operación sola. Eso es la liquidación: pierdes casi todo lo que pusiste.",
      "Con margen aislado solo arriesgas lo que pusiste en esa operación. Con margen cruzado, la app también puede tomar el resto de tu cuenta."
    ],
    "dato": "Mientras más dinero prestado usas, menos tiene que moverse el precio para sacarte.",
    "ejemplo": "Dos personas apuestan a que sube. Una usa 3x y la otra 25x. El precio baja 8%. La primera sigue dentro. La segunda perdió todo hace rato.",
    "error": "Usar margen cruzado sin saberlo. Una sola mala operación puede llevarse también tu demás dinero.",
    "contexto": "Antes de confirmar, revisa dos cosas en la pantalla: si dice aislado o cruzado, y el precio de liquidación.",
    "haz": "Explícale a alguien por qué con 25x una baja de 4% te saca."
  },
  "tm_u11l4": {
    "titulo": "¿Cuánto tiene que bajar para sacarte?",
    "texto": [
      "Una cuenta rápida: divide 100 entre lo que te prestan. Con 5x, 100 entre 5 son 20. Una baja de casi 20% te saca.",
      "El número exacto cambia un poco. Muchas apps te lo muestran antes de confirmar. Míralo siempre."
    ],
    "dato": "2x: 50%. 5x: 20%. 10x: 10%. 20x: 5%. Eso es lo que tiene que moverse en tu contra para sacarte.",
    "ejemplo": "Algo vale $1,000 y entras con 5x. La app te dice que te liquida cerca de $810. Piensa: ¿puede bajar a $810 esta semana? Si la respuesta es sí, usa menos.",
    "error": "Creer que la cuenta rápida es exacta. La app te saca un poco antes, porque exige que siempre quede algo de tu dinero.",
    "contexto": "Hay días en que una cripto se mueve 10%. Con 10x, un día así te deja sin nada.",
    "haz": "Escribe el préstamo más alto que aceptarías. Si dudas, la respuesta es cero."
  },
  "tm_u12l1": {
    "titulo": "Robots que compran y venden (grid bots)",
    "texto": [
      "Un grid bot es un programa que compra cuando baja un poquito y vende cuando sube un poquito, entre dos precios que tú eliges.",
      "Gana mientras el precio va y viene entre esos dos números. Si sube de más, ya vendió todo y dejas de ganar. Si baja de más, te quedas con algo que vale menos."
    ],
    "dato": "Un robot no asegura ganancias. Y con dinero prestado, puede perder todo.",
    "ejemplo": "Lo pones entre $2,800 y $3,200. Mientras el precio se mueva ahí, compra barato y vende caro. Si se va a $3,800, ya vendió todo en $3,200 y te perdiste lo demás.",
    "error": "Ponerlo con dinero prestado sin pensar qué pasa si el precio se sale. Ahí ya no es dejar de ganar: es perder lo que pusiste.",
    "contexto": "Sirve cuando el precio va y viene sin rumbo. Cuando sube o baja con fuerza, no ayuda.",
    "haz": "Elige un rango para Bitcoin y revisa en una semana si el precio se salió."
  },
  "tm_u12l2": {
    "titulo": "Vaults: la alcancía compartida",
    "texto": [
      "Un vault es una alcancía compartida. Metes tu cripto y otra persona, o un programa, decide qué hacer con ella.",
      "Que no la manejes tú no quita el riesgo. Si le va mal, tu parte baja igual. Y puede estar usando dinero prestado."
    ],
    "dato": "Antes de entrar, pregunta cuánto tarda en salir tu dinero. Algunos te hacen esperar días.",
    "ejemplo": "Metes $1,000 a un vault que pide esperar 1 día para sacar. Luego agregas $200. Si el plazo empieza otra vez con cada depósito, esperas otro día por los $1,200.",
    "error": "Pensar “como no lo muevo yo, no pierdo”. Si quien lo maneja pierde, tú también.",
    "contexto": "Tres preguntas antes de entrar: quién lo maneja, cuánto ha llegado a perder y cuánto cobra. Que haya ganado antes no asegura que gane después.",
    "haz": "Haz tres preguntas a cualquier vault: quién lo maneja, cuánto ha perdido y cuánto tarda el retiro."
  },
  "tm_u12l3": {
    "titulo": "Staking: te pagan por dejarla quieta",
    "texto": [
      "Staking es dejar apartada tu cripto para ayudar a que una red funcione. A cambio te dan más de esa misma cripto. Cuánto te dan cambia, y nadie lo garantiza.",
      "No es como el plazo fijo del banco: te pagan en una moneda que puede bajar de precio. Y sacarla puede tardar días o semanas."
    ],
    "dato": "En un banco, el IPAB protege tus ahorros hasta cierto límite. En staking nadie te los protege.",
    "ejemplo": "Dejas 100 monedas y al año tienes 105. Pero cada una bajó de $10 a $7. Empezaste con $1,000 y terminas con $735.",
    "error": "Escogerlo solo porque dice “12% al año”. Si la moneda baja 30%, ese 12% no te salva.",
    "contexto": "Antes de hacer staking, pregunta cuánto tarda la salida en esa red. No uses dinero que podrías necesitar pronto.",
    "haz": "Busca cuántos días tarda en salir el staking de una red."
  },
  "tm_u12l4": {
    "titulo": "Copiar a otra persona (copy trading)",
    "texto": [
      "Copiar es que tu cuenta haga lo mismo que otra persona, según tu dinero. Si arriesga 10% de lo suyo, tú arriesgas 10% de lo que pusiste.",
      "Tú pones los límites: cuánto dinero, cuánto préstamo y en qué pérdida se detiene."
    ],
    "dato": "Copiar no te quita el riesgo: puedes perder parte o todo lo que asignaste. Que a alguien le haya ido bien antes no garantiza nada.",
    "ejemplo": "Pones $2,000 para copiar a alguien que maneja $200,000. Mete 10%: son $20,000 suyos y $200 tuyos.",
    "error": "Copiar a quien ganó mucho el último mes, sin poner límite de pérdida. Quizá tuvo suerte o arriesgó de más.",
    "contexto": "A quien copias no le duele tu pérdida. A veces hasta cobra parte de lo que ganas.",
    "haz": "Escribe en qué pérdida dejarías de copiar a alguien, antes de empezar."
  },
  "tm_u14l1": {
    "titulo": "Los 4 riesgos que sí existen",
    "texto": [
      "Hay cuatro. Uno: el precio baja. Dos: falla o cierra la empresa o el programa donde tienes tu dinero.",
      "Tres: se cae la app justo cuando la necesitas. Cuatro: pierdes la llave de tu wallet, y no hay botón de “olvidé mi contraseña”."
    ],
    "dato": "Cada riesgo se cuida distinto: el de mercado, con montos chicos; el de plataforma, sin poner todo en un lugar; el de tu wallet, con tu frase bien guardada.",
    "ejemplo": "Ana pidió mucho prestado y perdió todo: el precio. A Beto se le perdió su frase: su llave. A Carla se le cayó la app una hora: la app. Cada uno se previene distinto.",
    "error": "Pensar 'mi wallet es mía, entonces no hay riesgo'. Eso solo evita que una empresa se quede con tu dinero. El precio puede bajar igual y tú puedes perder tu llave.",
    "contexto": "Hay más riesgos, como cambios en las leyes o monedas que casi nadie compra. Estos 4 son los que conviene entender primero.",
    "haz": "Di cuál de los cuatro riesgos te preocupa más y qué harías hoy para bajarlo."
  },
  "tm_u14l2": {
    "titulo": "Estafas específicas de cripto",
    "texto": [
      "Las tres más comunes. Proyectos que desaparecen con el dinero: les dicen rug pull. Regalos falsos que te piden conectar tu wallet. Y “soporte técnico” que te escribe para pedirte tu frase semilla.",
      "La regla no tiene excepciones: nadie de verdad te pide tu frase semilla. Ni por chat, ni por correo, ni por teléfono."
    ],
    "dato": "Si te piden la frase, ya no investigues más. Es estafa.",
    "ejemplo": "Te escribe “Soporte” con todo y logo: “Tu cuenta será bloqueada hoy, mándanos tus 12 palabras”. Bloqueas y sigues con tu día.",
    "error": "Confiar porque la página se ve igual a la original. Las copian completas. Escribe tú la dirección, no entres desde un enlace que te mandaron.",
    "contexto": "En el banco a veces puedes reclamar un cargo. En cripto, lo que se mandó ya no regresa. Aquí todo es cuidarse antes.",
    "haz": "Manda a tu familia esta regla: nadie serio pide tu frase ni tus códigos."
  },
  "tm_u14l4": {
    "titulo": "Leer los términos y el aviso de riesgos",
    "texto": [
      "Ahí dice quién guarda tu dinero, cuánto cobran, qué pasa si la empresa cierra y a quién le reclamas.",
      "Las leyes de cripto cambian en cada país y cambian rápido. Cumplir las de tu país te toca a ti."
    ],
    "dato": "Es como leer el contrato antes de firmar un crédito, no cuando ya te cobraron.",
    "ejemplo": "Antes de aceptar, Lupita dedica 10 minutos a buscar cuatro palabras: 'comisión', 'retiro', 'riesgo' y 'reclamación'. Encuentra que los retiros pueden tardar varios días, y decide no meter ahí el dinero de la renta.",
    "error": "Aceptar todo para entrar rápido. Desde el primer depósito es dinero de verdad.",
    "contexto": "Que una empresa esté registrada no significa que tenga permiso para dar servicios financieros. Son dos papeles distintos: busca los dos.",
    "haz": "Abre los términos de una app que ya usas y busca la palabra 'retiro'."
  },
  "tm_u15l1": {
    "titulo": "Lo que ya sabes también sirve en cripto",
    "texto": [
      "Lo que aprendiste con CETES y fondos sirve igual en cripto: más ganancia posible es más riesgo, conviene repartir y las comisiones cuentan.",
      "Cambian dos cosas: el precio se mueve mucho más rápido, y si tú guardas tus llaves, nadie puede recuperarlas por ti."
    ],
    "dato": "Las reglas son las mismas. En cripto, equivocarte sale más caro y más rápido.",
    "ejemplo": "Con acciones aprendiste a no poner todo en una sola empresa. En cripto es igual: repartir tu parte chica en 2 o 3 monedas conocidas es mejor que apostar todo a una.",
    "error": "Creer que en cripto no aplican las reglas de siempre. “Garantizado y sin riesgo” también es mentira aquí.",
    "contexto": "Si algo sale mal en un banco, hay a quién reclamarle. En tu wallet, no.",
    "haz": "Escribe qué parte de tu dinero va a lo tradicional y qué parte a cripto."
  },
  "tm_u15l2": {
    "titulo": "Tu lista antes de la primera compra",
    "texto": [
      "Antes de tu primera compra revisa cinco cosas: 1) es dinero que puedo perder, 2) ya decidí en qué pérdida me salgo, 3) sé si estoy usando dinero prestado.",
      "4) Revisé la moneda y la red. 5) Leí los riesgos. Son cinco minutos, como el piloto antes de despegar."
    ],
    "dato": "Si no puedes decir que sí a las cinco, todavía no es momento. Nada se va a acabar hoy.",
    "ejemplo": "Pau lee la lista en voz alta y se atora en la 2: no sabía en qué pérdida salirse. La define en $100 y entonces sí compra.",
    "error": "Saltártela “porque ya lo hice antes” o “porque es poquito”. Los errores llegan el día que tienes prisa.",
    "contexto": "Guárdala en tus notas y úsala cada vez.",
    "haz": "Copia la lista de cinco puntos en tus notas. Úsala cada vez."
  },
  "tm_u15l3": {
    "titulo": "Errores de principiante",
    "texto": [
      "Los cinco más comunes: entrar porque todos entraron, pedir mucho prestado, olvidar el funding, mandar por la red equivocada y aceptar sin leer.",
      "Con otras inversiones pasan cosas parecidas. La diferencia es que en cripto pasa rápido y no hay banco que te regrese el dinero."
    ],
    "dato": "Si vas a comprar porque “todos ya ganaron”, espera un día. Si mañana sigue siendo buena idea, no perdiste nada.",
    "ejemplo": "Memo usa 20x en su primera semana. El precio baja 5% mientras come y pierde todo. Con 2x, seguiría dentro.",
    "error": "Pensar “a mí ya no me pasa, porque ya lo leí”. Con dinero de verdad se siente distinto. Por eso las reglas se escriben antes.",
    "contexto": "Haz tu lista de errores. Cada vez que cometas uno, apúntalo con lo que te costó.",
    "haz": "Elige el error que más fácil cometerías tú. Escribe qué harás cuando aparezca."
  },
  "tm_u15l4": {
    "titulo": "Repaso: tu plan completo",
    "texto": [
      "Ya sabes quién guarda tu dinero, cuánto cobran, qué pasa cuando te prestan y cómo te pueden estafar.",
      "Son las mismas reglas de siempre: riesgo y ganancia van juntos, repartir, cuidar comisiones y desconfiar de lo demasiado bueno."
    ],
    "dato": "Terminar el curso no te hace experto: te da un plan y te enseña a reconocer cuándo decir que no.",
    "ejemplo": "Antes Rosa creía que un perpetuo era comprar Bitcoin. Hoy sabe que es una apuesta, que la pueden sacar en minutos y que no le conviene. También aprender a decir que no es ganar.",
    "error": "Terminar el curso y meter mucho “porque ya sé”. Empieza con poco y haz tu lista cada vez.",
    "contexto": "Las reglas que usaste con CETES y fondos te sirven igual en cripto y en trading.",
    "haz": "Escribe tu plan en tres líneas: cuánto ahorro, dónde lo pongo y cuándo lo reviso."
  }
};

const PREGUNTAS_TM_B2_U8_U15 = {
  "tm_u8l3": [
    {
      "tipo": "mcq",
      "q": "Vas a mandar USDC de un exchange a tu wallet. ¿Qué dos datos tienes que revisar?",
      "opciones": [
        "Tu correo y tu contraseña",
        "La dirección y la red",
        "El precio de hoy y el de ayer",
        "La hora y el día del envío"
      ],
      "correcta": 1,
      "expl": "La dirección dice a dónde va y la red dice por qué camino. Si uno está mal, el dinero puede perderse."
    },
    {
      "tipo": "case",
      "ctx": "Es la primera vez que envías a esa wallet.",
      "q": "Quieres mover $5,000 en cripto. ¿Cómo lo haces?",
      "opciones": [
        "Mando los $5,000 de una vez para pagar una sola comisión",
        "Mando una cantidad chica, veo que llegue y luego mando el resto",
        "Le paso mi frase semilla al exchange para que lo haga",
        "Elijo la red más barata aunque mi wallet no la acepte"
      ],
      "correcta": 1,
      "expl": "La prueba chica cuesta una comisión más, pero descubre el error antes de que sea caro."
    },
    {
      "tipo": "case",
      "ctx": "Tienes USDC en una red, pero nada de la moneda propia de esa red.",
      "q": "Quieres enviar tu USDC y la wallet no te deja. ¿Qué falta?",
      "opciones": [
        "Dinero para pagar el gas",
        "Una wallet más cara",
        "Esperar a que suba el precio",
        "Compartir tu frase semilla"
      ],
      "correcta": 0,
      "expl": "El gas se paga con la moneda de la red. Conviene dejar siempre un poco."
    }
  ],
  "tm_u8l4": [
    {
      "tipo": "mcq",
      "q": "Una plataforma solo acepta USDC por la red Arbitrum y tú lo mandas por otra red. ¿Qué puede pasar?",
      "opciones": [
        "Se convierte solo",
        "Puedes perder ese dinero",
        "Llega un día después",
        "Llega con descuento"
      ],
      "correcta": 1,
      "expl": "Si quien recibe no acepta esa red, los fondos pueden no ser recuperables."
    },
    {
      "tipo": "case",
      "ctx": "Es tu primer depósito y sí te importa ese dinero.",
      "q": "¿Qué revisas dos veces antes de confirmar?",
      "opciones": [
        "Solo el monto",
        "El token, la red y la dirección",
        "Solo la hora del día",
        "Nada, la plataforma lo revisa por ti"
      ],
      "correcta": 1,
      "expl": "Son los datos donde un error no tiene reversa."
    },
    {
      "tipo": "tf",
      "q": "Si te equivocas de red, el banco puede cancelar el envío.",
      "opciones": [
        "Verdadero",
        "Falso"
      ],
      "correcta": 1,
      "expl": "Falso. En cripto, un envío confirmado no se cancela."
    },
    {
      "tipo": "case",
      "ctx": "Vas a mandar $4,000. La dirección que copiaste empieza con 0x9A y la que pegaste empieza con 0x3F.",
      "q": "¿Qué haces?",
      "opciones": [
        "La mando, casi es igual",
        "Cancelo: algo cambió la dirección",
        "Mando la mitad",
        "Cambio de red"
      ],
      "correcta": 1,
      "expl": "Hay programas que cambian la dirección al pegar. Compara siempre el inicio y el final."
    }
  ],
  "tm_u8l5": [
    {
      "tipo": "case",
      "ctx": "Tu posición marca −$80 y todavía no la cierras.",
      "q": "¿Qué significa?",
      "opciones": [
        "Ya me cobraron $80",
        "Es un error de la app",
        "Mañana marcará +$80",
        "Si cierro ahora, pierdo $80"
      ],
      "correcta": 3,
      "expl": "Ese número cambia con el precio. Se vuelve definitivo al cerrar."
    },
    {
      "tipo": "slider",
      "q": "Compraste 2 ETH con precio de entrada promedio $3,050. Cierras 1 ETH cuando el precio marca $3,200. ¿Cuánto ganas en esa parte (antes de comisiones)?",
      "min": 0,
      "max": 400,
      "step": 10,
      "unidad": "$",
      "correcta": 150,
      "tolerancia": 10,
      "expl": "($3,200 − $3,050) × 1 ETH = $150, antes de comisiones."
    },
    {
      "tipo": "case",
      "ctx": "Ves −6%. Tu plan decía salir en −5%.",
      "q": "¿Qué haces?",
      "opciones": [
        "Salgo, como decía mi plan",
        "Espero, solo es un número",
        "Pongo más dinero",
        "Cierro la app para no verlo"
      ],
      "correcta": 0,
      "expl": "Un número en rojo no es para entrar en pánico, pero tu límite sí se respeta."
    }
  ],
  "tm_u9l1": [
    {
      "tipo": "case",
      "ctx": "Compraste $1,000 de Bitcoin en spot y bajó 40%.",
      "q": "¿Qué tienes?",
      "opciones": [
        "Una deuda de $400",
        "Nada, me liquidaron",
        "$600 en Bitcoin, y sigue siendo mío",
        "$1,000, porque no he vendido"
      ],
      "correcta": 2,
      "expl": "En spot nadie te cierra ni te cobra la diferencia. Pero hoy vale $600."
    },
    {
      "tipo": "case",
      "ctx": "Quieres guardar cripto cinco años sin estar pendiente.",
      "q": "¿Qué usas?",
      "opciones": [
        "Un perpetuo con 10x",
        "Un short",
        "Un perpetuo sin Stop Loss",
        "Spot"
      ],
      "correcta": 3,
      "expl": "Los perpetuos cobran por mantenerlos abiertos y pueden cerrarse solos. Spot no."
    },
    {
      "tipo": "mcq",
      "q": "¿En cuál casi siempre se usa dinero prestado?",
      "opciones": [
        "En comprar spot",
        "En un perpetuo",
        "En los dos por igual",
        "En ninguno"
      ],
      "correcta": 1,
      "expl": "En spot pagas completo y es tuyo. En los perpetuos la app te presta."
    }
  ],
  "tm_u9l2": [
    {
      "tipo": "case",
      "ctx": "Abres un perpetuo de Bitcoin con $100.",
      "q": "¿Qué puedes hacer con ese Bitcoin?",
      "opciones": [
        "Nada: no lo tengo, solo sigo su precio",
        "Mandarlo a mi wallet",
        "Pagar con él",
        "Guardarlo 10 años sin costo"
      ],
      "correcta": 0,
      "expl": "Es un contrato. Si quieres la moneda, la compras en spot."
    },
    {
      "tipo": "case",
      "q": "Crees que algo va a subir esta semana, pero no quieres comprarlo ni guardarlo. ¿Qué es eso?",
      "ctx": "Solo quieres apostar al precio.",
      "opciones": [
        "Comprar en spot y guardarlo años",
        "Un perpetuo long",
        "Una cuenta de ahorro",
        "Staking"
      ],
      "correcta": 1,
      "expl": "Es una apuesta a que sube. Nunca tienes la moneda, y puedes perder todo lo que pusiste."
    },
    {
      "tipo": "case",
      "ctx": "Un amigo dice: 'El precio bajó y luego regresó, así que en mi perpetuo no perdí'.",
      "q": "¿Qué pudo haber pasado?",
      "opciones": [
        "Nada, siempre se recupera",
        "Que lo cerraran antes de que regresara",
        "Que le pagaran un dividendo",
        "Que se convirtiera en spot"
      ],
      "correcta": 1,
      "expl": "Con dinero prestado, una baja rápida te saca. Aunque el precio regrese, tú ya no estás."
    }
  ],
  "tm_u9l3": [
    {
      "tipo": "case",
      "ctx": "Abres un short en $100 y el precio sube a $110.",
      "q": "¿Cómo vas?",
      "opciones": [
        "Ganando $10",
        "Igual",
        "Perdiendo",
        "Ganando, porque el precio se movió"
      ],
      "correcta": 2,
      "expl": "El short gana cuando baja. Aquí subió."
    },
    {
      "tipo": "slider",
      "q": "Abres un long de $1,000 sin préstamo y el precio sube 7%. ¿Cuánto ganas, antes de comisiones?",
      "min": 0,
      "max": 300,
      "step": 5,
      "unidad": "$",
      "correcta": 70,
      "tolerancia": 0,
      "expl": "7% de $1,000 = $70."
    },
    {
      "tipo": "case",
      "q": "Te pones 'long' y el precio baja. ¿Qué pasó con tu posición?",
      "ctx": "No usaste dinero prestado.",
      "opciones": [
        "Ganaste, porque bajó",
        "Perdiste, porque apostaste a que subiera",
        "No pasa nada, es neutral",
        "Se convierte en short automático"
      ],
      "correcta": 1,
      "expl": "Long gana cuando sube y pierde cuando baja. Short es al revés."
    }
  ],
  "tm_u9l4": [
    {
      "tipo": "mcq",
      "q": "¿Qué diferencia hay entre una orden 'taker' y una 'maker'?",
      "opciones": [
        "Taker se ejecuta al instante; maker queda esperando",
        "Taker es para vender; maker es para comprar",
        "Taker es gratis; maker siempre cobra el doble",
        "No hay ninguna diferencia"
      ],
      "correcta": 0,
      "expl": "La maker espera en la lista de órdenes y por eso suele pagar menos."
    },
    {
      "tipo": "slider",
      "q": "Una plataforma cobra 0.05% por operación. ¿Cuánto pagas en una operación de $10,000?",
      "min": 0,
      "max": 20,
      "step": 1,
      "unidad": "$",
      "correcta": 5,
      "tolerancia": 1,
      "expl": "$10,000 × 0.05% = $5. Suena a poco por operación — hasta que se repite 200 veces al mes."
    },
    {
      "tipo": "case",
      "ctx": "Pagaste $5 de comisión al entrar y $5 al salir.",
      "q": "Tu operación ganó $8 por el precio. ¿Cómo te fue en realidad?",
      "opciones": [
        "Gané $8",
        "Perdí $2",
        "Gané $3",
        "Salí igual"
      ],
      "correcta": 1,
      "expl": "$8 − $10 = −$2. La ganancia real se cuenta después de comisiones."
    },
    {
      "tipo": "case",
      "ctx": "Repaso de la unidad. Quieres aprovechar que crees que algo va a subir, y es tu primera vez.",
      "q": "¿Cómo empiezas?",
      "opciones": [
        "Perpetuo long con 20x",
        "Spot con poco, contando la comisión de entrada y salida",
        "Short, para variar",
        "50 operaciones al día"
      ],
      "correcta": 1,
      "expl": "En spot no te liquidan y las comisiones son pocas. Ya habrá tiempo para lo demás."
    }
  ],
  "tm_u10l1": [
    {
      "tipo": "mcq",
      "q": "Quieres comprar solo si el precio baja a un nivel específico, sin estar pendiente de la pantalla. ¿Qué orden usas?",
      "opciones": [
        "Mercado",
        "Límite",
        "Cualquiera da igual",
        "Ninguna funciona así"
      ],
      "correcta": 1,
      "expl": "La orden límite espera y solo compra a tu precio o a uno mejor."
    },
    {
      "tipo": "case",
      "ctx": "Pones una orden de mercado grande en una moneda que casi nadie compra.",
      "q": "¿Qué puede pasar?",
      "opciones": [
        "Que me den el mejor precio garantizado",
        "Que no se haga nunca",
        "Que pague más caro de lo que vi en pantalla",
        "Que la comisión sea cero"
      ],
      "correcta": 2,
      "expl": "Al comprar mucho, te acabas las ofertas baratas y sigues con las caras. A eso le dicen slippage."
    },
    {
      "tipo": "case",
      "q": "Quieres que se venda solo si el precio cae a cierto número. ¿Qué orden usas?",
      "ctx": "No quieres vender ya, solo protegerte de una caída fuerte.",
      "opciones": [
        "Stop",
        "Mercado",
        "Límite para comprar",
        "No existe esa función"
      ],
      "correcta": 0,
      "expl": "El Stop se queda esperando y se activa cuando el precio toca tu número."
    }
  ],
  "tm_u10l2": [
    {
      "tipo": "mcq",
      "q": "¿Cuándo decides tu Take Profit y tu Stop Loss?",
      "opciones": [
        "Cuando ya voy perdiendo",
        "Antes de entrar",
        "Nunca, mejor en el momento",
        "Solo si uso dinero prestado"
      ],
      "correcta": 1,
      "expl": "Antes piensas con calma. Después decides con miedo o con emoción."
    },
    {
      "tipo": "case",
      "ctx": "Tu Stop Loss está en −4% y el precio ya va en −3%.",
      "q": "Te dan ganas de moverlo a −10% 'para darle espacio'. ¿Qué conviene?",
      "opciones": [
        "Moverlo, seguro regresa",
        "Respetar el que decidiste con calma",
        "Quitarlo por completo",
        "Meter más dinero para compensar"
      ],
      "correcta": 1,
      "expl": "Moverlo por miedo convierte una pérdida chica, ya aceptada, en una grande."
    },
    {
      "tipo": "case",
      "q": "Entraste sin Stop Loss, el precio cae fuerte y te da pánico. ¿Es buen momento para decidir tu salida?",
      "ctx": "Estás viendo la pantalla y todo va en rojo.",
      "opciones": [
        "Sí, con presión se piensa mejor",
        "No, por eso se decide antes de entrar",
        "Da igual cuándo se decida",
        "Solo importa si uso dinero prestado"
      ],
      "correcta": 1,
      "expl": "Con pánico casi siempre se decide mal. Para eso sirve ponerlo desde el principio."
    }
  ],
  "tm_u10l3": [
    {
      "tipo": "case",
      "ctx": "Quieres comprar $50,000 a lo largo de 4 horas sin estar pendiente.",
      "q": "¿Qué orden usas?",
      "opciones": [
        "Mercado: todo ya",
        "Stop Loss",
        "Ninguna sirve",
        "TWAP: parte la compra en el tiempo"
      ],
      "correcta": 3,
      "expl": "Hace compras chicas cada cierto rato."
    },
    {
      "tipo": "case",
      "q": "Quieres comprar mucho sin empujar el precio. ¿Qué haces?",
      "ctx": "No tienes prisa por completarla en un solo instante.",
      "opciones": [
        "Compro todo de un jalón",
        "Lo reparto en partes, con Scale o TWAP",
        "Pongo una sola orden gigante",
        "No se puede evitar"
      ],
      "correcta": 1,
      "expl": "Scale lo reparte en varios precios. TWAP lo reparte en el tiempo."
    },
    {
      "tipo": "tf",
      "q": "Scale reparte la orden en precios; TWAP la reparte en el tiempo.",
      "opciones": [
        "Verdadero",
        "Falso"
      ],
      "correcta": 0,
      "expl": "Verdadero. Las dos evitan meter todo en un solo momento."
    }
  ],
  "tm_u10l4": [
    {
      "tipo": "slider",
      "q": "Pones $500 y mueves $5,000 con préstamo. El precio baja 4%. ¿Cuánto pierdes?",
      "min": 0,
      "max": 1000,
      "step": 20,
      "unidad": "$",
      "correcta": 200,
      "tolerancia": 0,
      "expl": "4% de $5,000 = $200. Es 40% de lo que pusiste."
    },
    {
      "tipo": "case",
      "ctx": "Compraste 1 ETH en $2,000 y otro en $2,400.",
      "q": "El precio está en $2,250. ¿Cómo vas?",
      "opciones": [
        "Ganando, mi promedio es $2,200",
        "Perdiendo, porque la última la pagué más cara",
        "Igual",
        "No se puede saber"
      ],
      "correcta": 0,
      "expl": "Promedio: $2,200. Ganas $50 en cada uno, antes de comisiones."
    },
    {
      "tipo": "slider",
      "q": "Compraste 1 ETH a $3,000 y luego 1 ETH más a $3,100. ¿Cuál es tu precio de entrada promedio para las 2 ETH?",
      "min": 2900,
      "max": 3200,
      "step": 10,
      "unidad": "$",
      "correcta": 3050,
      "tolerancia": 5,
      "expl": "($3,000 + $3,100) ÷ 2 = $3,050 — el promedio de tus dos compras, que fueron del mismo tamaño."
    }
  ],
  "tm_u11l1": [
    {
      "tipo": "case",
      "ctx": "Pones $100 con 10x y el precio baja 10%.",
      "q": "¿Qué te queda?",
      "opciones": [
        "$90",
        "Casi nada",
        "$100",
        "$190"
      ],
      "correcta": 1,
      "expl": "10% de $1,000 son $100: todo lo que pusiste."
    },
    {
      "tipo": "case",
      "ctx": "Tienes $500 y dos opciones: spot, o un perpetuo con 20x.",
      "q": "Si el precio baja 5%, ¿qué pasa en cada una?",
      "opciones": [
        "Pierdo $25 en las dos",
        "Con 20x pierdo menos",
        "En spot pierdo $25; con 20x, casi los $500",
        "En spot me liquidan"
      ],
      "correcta": 2,
      "expl": "5% × 20 = 100%. El mismo movimiento, dos finales."
    },
    {
      "tipo": "slider",
      "q": "Con 20x, ¿cuánto dinero tuyo necesitas para mover $2,000?",
      "min": 20,
      "max": 500,
      "step": 10,
      "unidad": "$",
      "correcta": 100,
      "tolerancia": 10,
      "expl": "$2,000 entre 20 son $100. Suena bien, pero una baja de 5% te los quita."
    }
  ],
  "tm_u11l2": [
    {
      "tipo": "slider",
      "q": "Tu posición es de $10,000 y pagas 0.01% de funding cada 8 horas (3 veces al día). ¿Cuánto pagas en 30 días?",
      "min": 0,
      "max": 300,
      "step": 5,
      "unidad": "$",
      "correcta": 90,
      "tolerancia": 5,
      "expl": "$1 cada vez × 3 × 30 = $90, aunque el precio no se mueva."
    },
    {
      "tipo": "case",
      "ctx": "El funding es positivo y muy alto, y piensas dejar un long abierto un mes.",
      "q": "¿Qué tomas en cuenta?",
      "opciones": [
        "Que me van a pagar",
        "Que no afecta a los long",
        "Que garantiza que sube",
        "Que me va a costar cada día"
      ],
      "correcta": 3,
      "expl": "Con funding positivo, los long pagan. Un mes de eso puede comerse la ganancia."
    },
    {
      "tipo": "mcq",
      "q": "Si el funding es negativo, ¿quién le paga a quién?",
      "opciones": [
        "Los longs a los shorts",
        "Los shorts a los longs",
        "La plataforma a ambos",
        "Nadie paga nada"
      ],
      "correcta": 1,
      "expl": "Con funding negativo pagan los que apostaron a que baja."
    }
  ],
  "tm_u11l3": [
    {
      "tipo": "case",
      "ctx": "Ana usa 3x y Luis 25x en la misma compra. El precio baja 8%.",
      "q": "¿Qué pasa?",
      "opciones": [
        "Ana sigue; a Luis lo liquidan",
        "Los dos siguen igual",
        "Liquidan a Ana",
        "Los dos ganan"
      ],
      "correcta": 0,
      "expl": "Con 25x, una baja de cerca de 4% ya te saca. Con 3x hacen falta más de 30%."
    },
    {
      "tipo": "case",
      "q": "Usas margen cruzado y una operación sale muy mal. ¿Qué puede pasar con el resto de tu cuenta?",
      "ctx": "Tenías otras posiciones abiertas al mismo tiempo.",
      "opciones": [
        "Nada, cada operación va aparte",
        "También puede perder dinero",
        "Se cierran mis otras operaciones sin costo",
        "Recupero lo perdido"
      ],
      "correcta": 1,
      "expl": "En cruzado todo tu saldo respalda a todas tus operaciones. En aislado solo arriesgas lo de esa."
    },
    {
      "tipo": "tf",
      "q": "Mientras más dinero prestado usas, menos tiene que moverse el precio para sacarte.",
      "opciones": [
        "Verdadero",
        "Falso"
      ],
      "correcta": 0,
      "expl": "Verdadero. Por eso un movimiento chico basta para sacarte."
    }
  ],
  "tm_u11l4": [
    {
      "tipo": "slider",
      "q": "Con 5x, ¿qué caída te saca, más o menos?",
      "min": 5,
      "max": 50,
      "step": 5,
      "unidad": "%",
      "correcta": 20,
      "tolerancia": 5,
      "expl": "100 entre 5 son 20%. El número exacto lo ves en la app antes de confirmar."
    },
    {
      "tipo": "case",
      "ctx": "El precio puede moverse 10% en un día.",
      "q": "¿Con cuál un día así en tu contra casi te deja sin nada?",
      "opciones": [
        "2x",
        "3x",
        "5x",
        "10x"
      ],
      "correcta": 3,
      "expl": "100 entre 10 son 10%. Con 2x tendría que caer cerca de 50%."
    },
    {
      "tipo": "case",
      "q": "La app te dice que te liquida muy cerca del precio al que vas a entrar. ¿Qué significa?",
      "ctx": "Antes de confirmar la orden.",
      "opciones": [
        "Que es muy seguro",
        "Que estoy pidiendo demasiado prestado",
        "Que alguien mueve el precio",
        "Nada importante"
      ],
      "correcta": 1,
      "expl": "Con un movimiento chico ya estás fuera. Baja el préstamo."
    },
    {
      "tipo": "case",
      "ctx": "Repaso de la unidad. Tienes $1,000 y quieres operar algo que se mueve 8% en un día normal.",
      "q": "¿Qué es lo más sensato?",
      "opciones": [
        "20x en margen cruzado",
        "Poco o nada de préstamo, margen aislado y Stop Loss",
        "10x sin Stop Loss",
        "Poner los $1,000 con lo máximo que me presten"
      ],
      "correcta": 1,
      "expl": "Con 10x o más, un día normal te saca. Y el margen aislado protege el resto de tu cuenta."
    }
  ],
  "tm_u12l1": [
    {
      "tipo": "mcq",
      "q": "El precio sube más allá del rango de tu grid bot. ¿Qué pasa?",
      "opciones": [
        "Sigue ganando igual",
        "Ya vendió todo y deja de ganar",
        "Te regresa la comisión",
        "Cambia el rango solo"
      ],
      "correcta": 1,
      "expl": "Vendió en el camino. Lo que suba después ya no es tuyo."
    },
    {
      "tipo": "case",
      "ctx": "Tu bot trabaja entre $2,800 y $3,200. El precio cae a $2,300.",
      "q": "¿Qué tienes?",
      "opciones": [
        "Ganancia segura",
        "Todo en efectivo",
        "Monedas que compró más caras de lo que valen",
        "Nada, el bot me regresa la pérdida"
      ],
      "correcta": 2,
      "expl": "Compró en cada bajada. Ahora vale menos, y el bot ya no hace nada."
    },
    {
      "tipo": "case",
      "ctx": "Alguien vende un bot que 'gana 2% diario sin riesgo'.",
      "q": "¿Qué es?",
      "opciones": [
        "Un buen bot",
        "Normal en cripto",
        "Un tipo de CETES",
        "Una señal de estafa"
      ],
      "correcta": 3,
      "expl": "2% diario es más de 1,000 veces tu dinero en un año. Nadie vendería eso."
    }
  ],
  "tm_u12l2": [
    {
      "tipo": "mcq",
      "q": "¿Quién decide en qué se invierte el dinero de un vault?",
      "opciones": [
        "Tú, operación por operación",
        "La persona o programa que maneja la estrategia",
        "El gobierno",
        "Nadie, el dinero queda congelado"
      ],
      "correcta": 1,
      "expl": "Tú eliges entrar o salir; las decisiones las toma quien maneja la estrategia."
    },
    {
      "tipo": "case",
      "q": "Metiste dinero hace 3 días y hace una hora agregaste un poco más. ¿Puedes retirar ya?",
      "ctx": "Ese vault pide esperar 1 día para retirar y reinicia el plazo con cada depósito.",
      "opciones": [
        "Sí, todo de inmediato",
        "No, el depósito nuevo reinició el plazo de todo",
        "Solo lo que metí hace una hora",
        "Nunca se puede retirar"
      ],
      "correcta": 1,
      "expl": "En ese vault cada depósito reinicia la espera sobre el saldo completo. Por eso se leen las reglas antes."
    },
    {
      "tipo": "case",
      "ctx": "Un vault ganó 60% el año pasado. Lo maneja alguien anónimo que usa mucho préstamo.",
      "q": "¿Cuánto metes de tus $20,000?",
      "opciones": [
        "Nada, o muy poco que pueda perder",
        "Los $20,000",
        "$15,000, porque paga mucho",
        "Lo que me presten"
      ],
      "correcta": 0,
      "expl": "Lo ganado ya pasó. El préstamo y el anonimato son riesgo de hoy."
    }
  ],
  "tm_u12l3": [
    {
      "tipo": "slider",
      "q": "Pones 100 monedas en staking y ganas 5% en monedas. Cada moneda pasa de $10 a $7. ¿Cuánto tienes en pesos?",
      "min": 0,
      "max": 1500,
      "step": 5,
      "unidad": "$",
      "correcta": 735,
      "tolerancia": 10,
      "expl": "105 monedas × $7 = $735. Tienes más monedas y menos dinero."
    },
    {
      "tipo": "tf",
      "q": "Siempre puedes sacar tu cripto del staking al instante.",
      "opciones": [
        "Verdadero",
        "Falso"
      ],
      "correcta": 1,
      "expl": "Falso. Muchas redes piden esperar días o semanas."
    },
    {
      "tipo": "case",
      "q": "Haces staking y el precio del token de recompensa cae 15% mientras tu saldo en staking crece. ¿Estás protegido de esa caída de precio?",
      "ctx": "Las recompensas se pagan en el mismo token nativo.",
      "opciones": [
        "Sí, staking protege del precio",
        "No — staking no te protege de que el token baje de precio",
        "Solo si llevas mucho tiempo en staking",
        "La red te paga la diferencia"
      ],
      "correcta": 1,
      "expl": "El staking te da más tokens con el tiempo, pero no te protege de que el precio de esos tokens baje."
    }
  ],
  "tm_u12l4": [
    {
      "tipo": "mcq",
      "q": "En Copy Trading, si el trader que copias arriesga 10% de sus $500,000 y tú asignaste $100, ¿cuánto arriesga tu copia aproximadamente?",
      "opciones": [
        "$100 completos",
        "Alrededor de $10 (proporcional a tu capital)",
        "$500,000",
        "$10,000"
      ],
      "correcta": 1,
      "expl": "El tamaño se escala de forma proporcional a tu capital asignado, no es un espejo idéntico en dinero."
    },
    {
      "tipo": "case",
      "ctx": "Vas a copiar a alguien con $2,000.",
      "q": "¿Qué configuras antes de empezar?",
      "opciones": [
        "Nada, esa persona sabe",
        "Un límite de pérdida y un tope de préstamo",
        "Solo la foto de perfil",
        "Que use todo mi saldo"
      ],
      "correcta": 1,
      "expl": "Si se equivoca, tu límite te saca a ti aunque él siga."
    },
    {
      "tipo": "case",
      "ctx": "Repaso de la unidad. Un bot, un vault, staking y copiar a alguien: los cuatro prometen que tu cripto 'trabaje sola'.",
      "q": "¿Qué tienen en común?",
      "opciones": [
        "Los cuatro son como un plazo fijo",
        "En ninguno hay comisión",
        "En los cuatro puedo perder dinero",
        "Todos tienen seguro del IPAB"
      ],
      "correcta": 2,
      "expl": "Que no hagas nada no quita el riesgo. Empieza con poco y con un límite."
    }
  ],
  "tm_u14l1": [
    {
      "tipo": "case",
      "ctx": "Tu frase semilla estaba en un papel que se mojó y ya no se lee.",
      "q": "Se descompone tu celular y no puedes entrar a tu wallet. ¿Qué riesgo fue?",
      "opciones": [
        "De mercado",
        "De la app",
        "De tu propia wallet",
        "De plataforma"
      ],
      "correcta": 2,
      "expl": "Sin la frase no hay forma de recuperar el acceso. Guarda más de una copia física, en lugares distintos."
    },
    {
      "tipo": "case",
      "ctx": "Tus fondos están en tu propia wallet y la red funciona normal.",
      "q": "La app que usas para verlos se cae unas horas. ¿Perdiste tu dinero?",
      "opciones": [
        "Sí, todo",
        "No, puedes entrar con otra app compatible",
        "Sí, si no regresa hoy",
        "Solo si el precio baja"
      ],
      "correcta": 1,
      "expl": "La app es la pantalla. Con tu frase puedes abrir la wallet en otra app compatible."
    },
    {
      "tipo": "case",
      "ctx": "Tienes todos tus ahorros en cripto en una sola plataforma.",
      "q": "¿Qué cambio baja más el riesgo de plataforma?",
      "opciones": [
        "Usar una contraseña más larga",
        "Repartir el dinero en más de un lugar",
        "Revisar el precio más seguido",
        "Pedir más prestado"
      ],
      "correcta": 1,
      "expl": "Si una falla, no pierdes todo. La contraseña ayuda, pero no evita que falle la plataforma."
    }
  ],
  "tm_u14l2": [
    {
      "tipo": "mcq",
      "q": "Recibes un mensaje de 'soporte técnico' de tu wallet pidiéndote tu frase semilla para 'verificar tu cuenta'. ¿Qué es esto?",
      "opciones": [
        "Un procedimiento normal de seguridad",
        "Una estafa, sin excepción — nadie legítimo la pide nunca",
        "Solo sospechoso si te la piden por teléfono",
        "Depende de si parece oficial"
      ],
      "correcta": 1,
      "expl": "Pedir la frase semilla es, por sí solo, prueba de estafa — sin importar cómo se vea o por qué canal llegue."
    },
    {
      "tipo": "case",
      "ctx": "Un proyecto nuevo paga muchísimo. Sus creadores son anónimos y pueden retirar todo el dinero cuando quieran.",
      "q": "¿Qué riesgo es ese?",
      "opciones": [
        "Que suba demasiado",
        "Que me cobren IVA",
        "Que el banco lo bloquee",
        "Que desaparezcan con el dinero"
      ],
      "correcta": 3,
      "expl": "Le dicen 'rug pull': jalar el tapete. Es de los fraudes más comunes en cripto."
    },
    {
      "tipo": "case",
      "q": "Te llega un mensaje de un 'airdrop gratis' que pide conectar tu wallet a un sitio para reclamarlo. ¿Qué haces?",
      "ctx": "El sitio se ve profesional y menciona un proyecto que sí existe.",
      "opciones": [
        "Conecto de inmediato, es gratis",
        "Desconfío — conectar tu wallet a un sitio desconocido es una forma común de robo",
        "Solo conecto si el proyecto es famoso",
        "Le pido mi frase semilla al sitio para verificar"
      ],
      "correcta": 1,
      "expl": "Los airdrops falsos que piden conectar tu wallet a un sitio malicioso son una de las estafas específicas de cripto más comunes."
    }
  ],
  "tm_u14l4": [
    {
      "tipo": "case",
      "ctx": "Tienes 10 minutos antes de abrir una cuenta.",
      "q": "¿Qué buscas primero en los términos?",
      "opciones": [
        "El diseño de la página",
        "Comisiones, retiros, riesgos y a quién reclamar",
        "Cuántos seguidores tienen",
        "El nombre del dueño y su foto"
      ],
      "correcta": 1,
      "expl": "Son los puntos que afectan tu dinero si algo sale mal."
    },
    {
      "tipo": "case",
      "ctx": "Repaso de la unidad. Vas a usar una plataforma nueva.",
      "q": "¿Qué haces antes de depositar?",
      "opciones": [
        "Busco si está autorizada, leo retiros y riesgos, y pruebo con poco",
        "Deposito y luego leo",
        "Le doy mi frase a soporte para que me ayude",
        "Me fijo en cuántos seguidores tiene"
      ],
      "correcta": 0,
      "expl": "Así cubres los riesgos de plataforma y de estafa antes de que tu dinero esté adentro."
    },
    {
      "tipo": "case",
      "ctx": "Vas a usar un bot, un vault y copiar a otro trader.",
      "q": "¿Con leer una sola sección de riesgos alcanza?",
      "opciones": [
        "Sí, todos los riesgos son iguales",
        "No, cada herramienta tiene los suyos",
        "Sí, si la plataforma es famosa",
        "No hace falta leer nada"
      ],
      "correcta": 1,
      "expl": "Un bot falla cuando el precio se sale del rango; un vault, cuando falla quien lo maneja. Se revisan por separado."
    }
  ],
  "tm_u15l1": [
    {
      "tipo": "case",
      "ctx": "Tu tía tiene CETES y quiere 'algo parecido pero en cripto'.",
      "q": "¿Qué le explicas?",
      "opciones": [
        "Que el staking es igual",
        "Que en cripto nada se parece a CETES: puede perder mucho en días",
        "Que Bitcoin es más seguro",
        "Que una stablecoin tiene IPAB"
      ],
      "correcta": 1,
      "expl": "Ni el staking ni las stablecoins tienen un gobierno o un seguro detrás."
    },
    {
      "tipo": "case",
      "q": "Alguien de 58 años que se retira en 3 pregunta si debería meter la misma proporción de cripto que alguien de 25 años. ¿Qué le dirías?",
      "ctx": "Igual que con cualquier inversión: piensa cuándo usarás el dinero.",
      "opciones": [
        "Sí, exactamente la misma proporción",
        "No: le quedan 3 años, le conviene mucho menos cripto",
        "Debería meter más cripto que el joven",
        "La edad no tiene relación con esto"
      ],
      "correcta": 1,
      "expl": "Si lo usas pronto, no hay tiempo de recuperarse de una baja fuerte."
    },
    {
      "tipo": "case",
      "ctx": "Te robaron la tarjeta del banco y también anotaron tu frase semilla.",
      "q": "¿Cuál de los dos dineros puedes recuperar más fácil?",
      "opciones": [
        "El de la wallet",
        "Los dos igual",
        "El del banco",
        "Ninguno"
      ],
      "correcta": 2,
      "expl": "El banco puede bloquear y revisar. En tu wallet, quien tiene la frase manda. Si pasa, mueve tus fondos a otra wallet de inmediato."
    }
  ],
  "tm_u15l2": [
    {
      "tipo": "case",
      "ctx": "Vas a abrir tu primera operación con el dinero de la renta, que pagas en 10 días.",
      "q": "¿Qué punto de la lista falla?",
      "opciones": [
        "El Stop Loss",
        "La red",
        "Ninguno",
        "Que sea dinero que puedo perder"
      ],
      "correcta": 3,
      "expl": "Con ese punto en 'no', los demás ya no importan. No se opera."
    },
    {
      "tipo": "tf",
      "q": "Si no puedes marcar los puntos del checklist con confianza, es buena señal esperar antes de operar con dinero real.",
      "opciones": [
        "Verdadero",
        "Falso"
      ],
      "correcta": 0,
      "expl": "Verdadero — no hay urgencia real que valga la pena saltarse la preparación básica."
    },
    {
      "tipo": "case",
      "ctx": "Marcaste todo, menos que no sabes en qué precio te liquidan.",
      "q": "¿Qué haces?",
      "opciones": [
        "No abro hasta saberlo",
        "Abro y lo veo después",
        "Bajo el Stop Loss",
        "Abro con menos dinero y sin revisar"
      ],
      "correcta": 0,
      "expl": "La plataforma lo muestra antes de confirmar. Son 10 segundos."
    }
  ],
  "tm_u15l3": [
    {
      "tipo": "mcq",
      "q": "¿Cuál de estos es un error clásico de principiante en cripto?",
      "opciones": [
        "Revisar la red antes de depositar",
        "Comprar por FOMO porque 'todo mundo ya se hizo rico'",
        "Poner stop loss antes de entrar",
        "Leer los términos antes de aceptar"
      ],
      "correcta": 1,
      "expl": "FOMO es de los errores más comunes y más caros — comprar por emoción, justo cuando el precio ya subió mucho."
    },
    {
      "tipo": "case",
      "ctx": "Ganaste tus primeras tres operaciones y piensas subir de 2x a 20x.",
      "q": "¿Qué error es?",
      "opciones": [
        "Ninguno, ya aprendí",
        "Confundir suerte con habilidad",
        "No pagar comisiones",
        "Diversificar de más"
      ],
      "correcta": 1,
      "expl": "Tres aciertos no prueban nada. Con 20x, un movimiento de 5% borra los tres."
    },
    {
      "tipo": "case",
      "q": "Mandaste un depósito a la red equivocada por las prisas. ¿Qué error de principiante fue?",
      "ctx": "No revisaste dos veces antes de confirmar.",
      "opciones": [
        "FOMO",
        "Pedir demasiado prestado",
        "No verificar la red antes de depositar",
        "Ignorar el funding rate"
      ],
      "correcta": 2,
      "expl": "Es el error que no tiene reversa: un envío confirmado no se cancela."
    }
  ],
  "tm_u15l4": [
    {
      "tipo": "case",
      "q": "Terminaste los Bloques 1 y 2 completos. ¿Qué certifica realmente este curso?",
      "ctx": "Repaso final de todo el curso.",
      "opciones": [
        "Que ya eres experto y nunca vas a perder dinero",
        "Que entiendes los riesgos y sabes reconocer una estafa",
        "Que puedes saltarte el fondo de emergencia",
        "Que pedir mucho prestado siempre es buena idea"
      ],
      "correcta": 1,
      "expl": "El certificado marca que entiendes los principios y los riesgos reales — no que estás exento de perder dinero si tomas malas decisiones."
    },
    {
      "tipo": "case",
      "ctx": "Terminaste el curso y tienes $20,000 ahorrados. Todavía no tienes fondo de emergencia.",
      "q": "¿Cuál es tu siguiente paso?",
      "opciones": [
        "Meter todo a cripto porque ya entiendo",
        "Completar primero mi fondo de emergencia",
        "Pedir prestado para invertir más",
        "Buscar a quién copiarle operaciones"
      ],
      "correcta": 1,
      "expl": "El orden no cambió: primero el colchón, luego lo demás."
    },
    {
      "tipo": "case",
      "ctx": "Ya tienes tu fondo de emergencia, cero deudas caras y fondos diversificados.",
      "q": "Quieres probar cripto. ¿Cómo empiezas?",
      "opciones": [
        "Con una parte chica que pueda perder",
        "Con el fondo de emergencia",
        "Con lo máximo que me presten",
        "Con lo de la renta de este mes"
      ],
      "correcta": 0,
      "expl": "Una parte chica, en spot y con tu lista de revisión. Así un error enseña sin arruinarte."
    }
  ]
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = { TEORIA_TM_B2_U8_U15, PREGUNTAS_TM_B2_U8_U15 };
}
