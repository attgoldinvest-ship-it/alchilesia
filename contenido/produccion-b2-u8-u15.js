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
      "Ver un número en rojo en tu posición abierta es tu 'PnL no realizado' — la ganancia o pérdida marcada al precio actual, mientras la posición sigue abierta.",
      "Con una posición larga: PnL = (precio actual − tu precio de entrada) × tamaño. Con corta, al revés. Ese número cambia todo el tiempo — solo se vuelve real (PnL 'realizado') cuando cierras."
    ],
    "dato": "Ejemplo: compras 1 ETH a $3,000 y luego 1 ETH más a $3,100 → tu precio de entrada promedio queda en $3,050 para las 2 ETH juntas.",
    "ejemplo": "Ves tu posición marcando −$80 en PnL no realizado. Eso no significa que ya perdiste $80 de forma definitiva — significa que, si cerraras la posición justo en este momento al precio actual, perderías eso. Si el precio se recupera antes de que cierres, ese número también se recupera.",
    "error": "Cerrar una posición en pánico solo por ver un número en rojo, sin evaluar si tu razón original para entrar sigue siendo válida — el PnL no realizado es información del momento, no una sentencia final sobre tu decisión.",
    "contexto": "Este mismo concepto (ganancia/pérdida 'marcada al mercado' mientras no vendes) ya lo viste con acciones en el Bloque 1 — en perpetuos se ve reflejado en tiempo real y con más frecuencia, pero la idea de fondo es la misma.",
    "haz": "Escribe tu límite antes de practicar: 'Salgo si pierdo __%'."
  },
  "tm_u9l1": {
    "titulo": "Spot: comprar y ya",
    "texto": [
      "Comprar en 'spot' es comprar de verdad: pagas y la cripto es tuya hasta que la vendas. No vence y no usas dinero prestado.",
      "Si compras $600 y sube 10%, tienes $660. Si baja 10%, tienes $540. Lo más que puedes perder es lo que pusiste."
    ],
    "dato": "Spot es el punto de partida más simple en cripto — antes de complicarte con perpetuos, apalancamiento o margen.",
    "ejemplo": "Compras $600 de Bitcoin en spot. Baja 30% y te quedan $420. Duele, pero sigue siendo tuyo y nadie te obliga a vender.",
    "error": "Pensar que 'cripto' siempre implica apalancamiento y riesgo de liquidación — spot es exactamente igual de simple que comprar una acción en el Bloque 1, sin ninguna de esas complicaciones adicionales.",
    "contexto": "Empezar por spot antes de tocar perpetuos es un orden lógico, no una regla obligatoria — te deja familiarizarte con cómo se mueve el precio de un activo antes de añadir apalancamiento y margen a la ecuación.",
    "haz": "Abre Portafolio, En vivo, y compra $100 ficticios de Bitcoin. Mira cómo cambian mañana."
  },
  "tm_u9l2": {
    "titulo": "Qué es un perpetuo (perp)",
    "texto": [
      "Un perpetuo es un contrato que sigue el precio de algo, sin que lo compres. No tiene fecha de vencimiento, por eso se llama así.",
      "Casi siempre se usa con dinero prestado. Eso quiere decir que puedes perder todo lo que pusiste en minutos, aunque el precio después regrese."
    ],
    "dato": "En spot tienes la moneda. En un perpetuo tienes una apuesta sobre su precio.",
    "ejemplo": "Crees que un activo va a subir esta semana, pero no quieres pasar por el proceso de comprarlo y custodiarlo de verdad. Un perpetuo largo te da exposición a ese movimiento de precio sin necesidad de poseer el activo — como apostar al resultado sin comprar el producto.",
    "error": "Confundir un perpetuo con 'una versión más del mismo activo' — es un contrato distinto, cuyo precio se mantiene pegado al del activo real gracias al funding rate, no porque sea el mismo instrumento.",
    "contexto": "Para que el contrato no se aleje del precio real existe el funding, un pago entre quienes apuestan a que sube y quienes apuestan a que baja. Lo ves más adelante.",
    "haz": "Di con tus palabras la diferencia entre tener Bitcoin y tener un perpetuo de Bitcoin."
  },
  "tm_u9l3": {
    "titulo": "Long y short: ganar cuando sube o cuando baja",
    "texto": [
      "'Long' es apostar a que el precio sube. 'Short' es apostar a que baja.",
      "Si estás en long y sube, ganas; si baja, pierdes. En short es al revés."
    ],
    "dato": "En un long, el precio no puede bajar de cero. En un short, puede subir sin límite: por eso el short puede salir más caro.",
    "ejemplo": "Alguien piensa que un activo está sobrevalorado y va a caer. Se pone 'short'. Si el precio efectivamente baja 15%, esa persona gana — exactamente lo opuesto de lo que le pasaría a alguien 'long' con la misma caída.",
    "error": "Ponerte 'short' pensando que funciona igual que 'vender' una posición larga — son cosas distintas: cerrar un long es salir de una apuesta al alza, abrir un short es entrar a una apuesta nueva a la baja, con su propio riesgo de liquidación si el precio sube en tu contra.",
    "contexto": "En inversión tradicional (Bloque 1), apostarle a la baja de una acción existe pero es mucho menos accesible para una persona normal (requiere pedir prestadas las acciones, entre otros pasos) — en perpetuos, long y short son igual de directos, es solo un botón distinto.",
    "haz": "Mira un precio en Portafolio, En vivo, y di en voz alta si un long iría ganando hoy."
  },
  "tm_u9l4": {
    "titulo": "Fees: el ladrón silencioso, versión cripto",
    "texto": [
      "Cada operación paga una comisión, casi siempre un porcentaje del total. Suele haber dos tarifas: 'taker', cuando compras o vendes al instante, y 'maker', cuando dejas tu orden esperando. La maker suele ser más barata.",
      "Suena a nada por operación, hasta que operas seguido. Cada plataforma tiene su tabla: revísala antes de empezar."
    ],
    "dato": "0.05% no suena a mucho, hasta que haces 200 operaciones al mes — es exactamente el mismo efecto de las comisiones que viste en el Bloque 1, solo que por operación en vez de por año.",
    "ejemplo": "Una plataforma cobra 0.05% y tú haces 50 operaciones de $10,000 en un mes. Son $5 por operación: $250 al mes solo en comisiones, ganes o pierdas.",
    "error": "Ver solo si la operación ganó. Si ganaste $4 y pagaste $5 al entrar y $5 al salir, en realidad perdiste $6.",
    "contexto": "Además de la comisión puede haber costo de red (gas), diferencia entre el precio de compra y el de venta, y funding en los perpetuos. Súmalos todos.",
    "haz": "Calcula 0.05% de $10,000 y multiplícalo por 40 operaciones."
  },
  "tm_u10l1": {
    "titulo": "Tipos de orden: mercado, límite, stop",
    "texto": [
      "Una orden es la instrucción que le das a la plataforma. 'Mercado' compra ya, al precio que haya. 'Límite' compra solo a tu precio o a uno mejor, aunque tarde o nunca pase.",
      "'Stop' se queda dormida y despierta cuando el precio toca el nivel que elegiste. Se usa sobre todo para salir antes de perder más."
    ],
    "dato": "Una orden límite es como decirle al Uber 'solo lo pido si cuesta menos de $80' — puede que nunca llegue a ese precio, pero si llega, ya tienes tu condición puesta de antemano.",
    "ejemplo": "Quieres comprar un activo solo si baja a $2,800 (hoy está en $2,950). Pones una orden límite en $2,800 y te vas a dormir — si el precio la toca durante la noche, se ejecuta sola; si nunca baja hasta ahí, simplemente no se ejecuta, sin que pierdas nada por no estar pendiente.",
    "error": "Usar una orden de mercado cuando en realidad tenías tiempo de esperar tu precio — la orden de mercado prioriza velocidad, y en momentos de mucho movimiento eso puede significar ejecutarte a un precio peor del que viste en pantalla.",
    "contexto": "Stop no es un tipo de orden que se activa 'siempre a favor tuyo' como TP — se usa tanto para limitar pérdidas (stop-loss) como para entrar a una posición cuando el precio confirma un movimiento (ruptura), dependiendo de cómo la configures.",
    "haz": "Elige un precio de En vivo y escribe a cuánto lo comprarías con una orden límite."
  },
  "tm_u10l2": {
    "titulo": "Take Profit / Stop Loss",
    "texto": [
      "Programar tu salida ANTES de entrar, no cuando ya estás en pánico o en euforia.",
      "'Take Profit' cierra cuando llegas a tu meta de ganancia. 'Stop Loss' cierra cuando llegas a la pérdida máxima que aceptaste."
    ],
    "dato": "Es como ponerte una alarma para irte de la fiesta a las 11pm ANTES de llegar — decidido con la cabeza fría, no a medianoche.",
    "ejemplo": "Antes de abrir una posición, defines: 'cierro con ganancia si sube 8%, cierro con pérdida si baja 4%'. Sea cual sea el resultado, la decisión ya estaba tomada de antemano — no depende de cómo te sientas viendo el precio moverse en tiempo real.",
    "error": "Mover tu Stop Loss más lejos 'para darle más espacio' justo cuando el precio ya se está acercando a él — eso no es ajustar una estrategia, es la misma emoción que el Stop Loss estaba diseñado para evitar, tomando el control de nuevo.",
    "contexto": "Un Stop Loss ayuda, pero no es una garantía: si el precio salta de golpe, puede cerrarse a un precio peor que el que pusiste.",
    "haz": "Escribe tres números para una compra ficticia: entrada, ganancia y pérdida máxima."
  },
  "tm_u10l3": {
    "titulo": "Scale Orders y TWAP: entrar/salir en partes",
    "texto": [
      "'Scale' reparte tu orden en varias órdenes límite a distintos precios, en vez de meter todo a un solo precio.",
      "'TWAP' reparte tu orden en el TIEMPO: compra o vende partes pequeñas cada cierto rato, para no mover el precio si es una orden grande."
    ],
    "dato": "Como comprar despensa poco a poco durante el mes en vez de gastar toda la quincena el primer día — reduces el riesgo de comprar todo justo en el peor momento.",
    "ejemplo": "Quieres comprar un monto grande sin mover el precio de golpe. Con Scale, repartes esa compra en 10 órdenes límite a distintos precios dentro de un rango; con TWAP, repartes la misma compra en pequeñas partes a lo largo de 4 horas. Ambas evitan el impacto de meter todo en un solo instante.",
    "error": "Usar una sola orden de mercado grande cuando el monto es considerable frente a la liquidez disponible — eso puede mover el precio en tu contra mientras se ejecuta, algo que Scale y TWAP están diseñados justamente para evitar.",
    "contexto": "Con montos chicos casi no se nota la diferencia. Estas órdenes ayudan sobre todo cuando tu compra es grande para ese mercado.",
    "haz": "Divide una compra ficticia de $1,000 en cuatro partes y decide a qué precio va cada una."
  },
  "tm_u10l4": {
    "titulo": "Precio de entrada y ganancia real",
    "texto": [
      "Si compras en varias partes, tu precio de entrada es el promedio de lo que pagaste. Compraste 1 en $3,000 y otra en $3,100: tu promedio es $3,050.",
      "Tu ganancia o pérdida se llama PnL. Es lo que ganaste por el precio, menos las comisiones. Solo es definitiva cuando cierras."
    ],
    "dato": "Una app puede mostrarte '+50%' cuando el precio subió 5%. Está contando solo lo que tú pusiste, no lo prestado. Con una baja pasa igual, pero en contra.",
    "ejemplo": "Pones $300 y la plataforma te presta para mover $3,000. El precio sube 5%: ganas $150, que es 50% de tus $300. Si baja 5%, pierdes esos mismos $150.",
    "error": "Comparar ese '+50%' con el 8% anual de un fondo. Uno arriesgó perder todo en una tarde y el otro no.",
    "contexto": "A ese porcentaje sobre lo que pusiste le dicen ROE.",
    "haz": "Calcula el promedio de dos compras: $80 y $100. Te debe dar $90."
  },
  "tm_u11l1": {
    "titulo": "Margen y apalancamiento",
    "texto": [
      "Apalancarte es operar con dinero prestado. Tú pones una parte, que se llama margen, y la plataforma completa el resto. Con 10x, $100 tuyos mueven $1,000.",
      "Las ganancias y las pérdidas se calculan sobre los $1,000, no sobre tus $100. Por eso todo pasa 10 veces más rápido."
    ],
    "dato": "Con apalancamiento 10x, un movimiento de apenas 10% en tu contra puede acercarte mucho a perder el 100% de lo que pusiste de margen.",
    "ejemplo": "Con $500 de margen y 10x de apalancamiento, controlas una posición de $5,000. Si el activo sube 10%, ganas $500 (duplicaste tu margen). Si baja 10%, pierdes esos mismos $500 — el mismo movimiento porcentual, pero amplificado 10 veces sobre tu capital real puesto.",
    "error": "Elegir el apalancamiento máximo disponible 'porque se puede' sin calcular qué movimiento de precio te dejaría sin margen — el apalancamiento no es una opción que siempre convenga maximizar, es una herramienta que amplifica en ambas direcciones.",
    "contexto": "El apalancamiento no es exclusivo de cripto — existe en bienes raíces (una hipoteca es apalancamiento) y en otros instrumentos tradicionales — lo que cambia en perpetuos es qué tan fácil y rápido es ajustarlo, y qué tan rápido se mueve el precio del activo subyacente.",
    "haz": "Divide 100 entre 5, 10 y 20. Son los porcentajes de baja que borran tu dinero."
  },
  "tm_u11l2": {
    "titulo": "Funding Rate",
    "texto": [
      "El funding es un pago periódico entre quienes tienen posiciones abiertas. Mantiene el precio del perpetuo pegado al precio real del activo.",
      "Si el funding es positivo, los 'long' le pagan a los 'short'. Si es negativo, al revés. Solo pagas o recibes si tu posición está abierta cuando se aplica."
    ],
    "dato": "El funding no es la comisión de la plataforma: es otro costo aparte, que pagas o recibes de otros traders.",
    "ejemplo": "Mantienes una posición 'long' abierta durante varios días con funding positivo constante. Cada vez que se aplica el pago, una pequeña parte de tu posición se va en funding a los 'short' — no es una comisión de la plataforma, es el costo de mantener esa posición abierta cuando el mercado está inclinado hacia un lado.",
    "error": "Ignorar el funding rate en una posición que planeas mantener abierta mucho tiempo — en operaciones cortas apenas se nota, pero mantenida por semanas puede acumularse a un costo (o ganancia) considerable, sin que hayas movido el precio de entrada.",
    "contexto": "El funding existe precisamente para mantener el precio del perpetuo pegado al precio real del activo — sin él, el contrato podría alejarse del precio spot sin ningún mecanismo que lo corrija.",
    "haz": "Multiplica $1 por 3 y por 30. Así se acumula un pago que parece nada."
  },
  "tm_u11l3": {
    "titulo": "Liquidación: lo que todo principiante ignora hasta que le pasa",
    "texto": [
      "Si el precio va muy en tu contra, tu margen ya no alcanza y la plataforma cierra tu operación sola. Eso es la liquidación: pierdes casi todo lo que pusiste.",
      "Con margen 'aislado' solo arriesgas lo que pusiste en esa operación. Con margen 'cruzado', la plataforma puede tomar también el resto de tu cuenta."
    ],
    "dato": "Entre más apalancamiento uses, más cerca de tu precio de entrada está tu precio de liquidación — con poco apalancamiento, tienes mucho más margen de maniobra.",
    "ejemplo": "Dos personas abren la misma posición 'long': una con 3x de apalancamiento, otra con 25x. Un mismo movimiento del precio en contra (digamos, −8%) puede no acercar a la primera a liquidación, mientras que a la segunda la liquida por completo — mismo activo, mismo movimiento, resultado totalmente distinto según el apalancamiento elegido.",
    "error": "Operar en margen cruzado sin entender que una liquidación fuerte en una posición puede jalar del resto de tu saldo. Si quieres que el daño quede limitado a una sola posición, usa margen aislado.",
    "contexto": "El margen de mantenimiento, el mínimo que dispara la liquidación, cambia según la plataforma y el mercado. Revisa cuál modo de margen trae activado la tuya y el precio de liquidación antes de confirmar.",
    "haz": "Explícale a alguien por qué con 25x una baja de 4% te saca."
  },
  "tm_u11l4": {
    "titulo": "Simulador de liquidación",
    "texto": [
      "Regla aproximada: con apalancamiento 5x, una caída de alrededor de 20% (1 ÷ 5) en tu contra te deja sin margen. El número exacto cambia un poco según el mercado.",
      "Muchas plataformas muestran el precio estimado de liquidación antes de confirmar la orden. Revisarlo es parte de decidir cuánto meter, no un dato de curiosidad."
    ],
    "dato": "Con $100 de margen y apalancamiento 5x en un mercado cualquiera, una caída de aproximadamente 20% en tu contra te acerca a la liquidación — siempre revisa el precio exacto que te muestra la plataforma antes de confirmar.",
    "ejemplo": "Antes de confirmar una posición con 5x de apalancamiento, la plataforma te muestra un precio de liquidación estimado. Si ese precio está muy cerca de tu precio de entrada (por ejemplo, a solo 18-20% de distancia), sabes de antemano exactamente qué tan poco margen de error tienes — no hace falta calcularlo tú mismo, pero sí entender qué significa.",
    "error": "Confiar en la regla aproximada (1 ÷ apalancamiento) como si fuera el número exacto en todos los casos — es útil para tener una idea rápida, pero el margen de mantenimiento varía por mercado, así que el precio real que muestra la plataforma antes de confirmar es el dato que de verdad importa.",
    "contexto": "Ningún simulador o regla aproximada sustituye revisar el precio de liquidación específico que la plataforma calcula para tu orden exacta, con el mercado, tamaño y apalancamiento que elegiste — ese es el número que se aplica de verdad.",
    "haz": "Escribe el préstamo más alto que aceptarías. Si dudas, la respuesta es cero."
  },
  "tm_u12l1": {
    "titulo": "Grid Bots",
    "texto": [
      "Un grid bot es un programa que compra cuando el precio baja un poco y vende cuando sube un poco, dentro de un rango que tú eliges.",
      "Funciona mientras el precio va y viene dentro del rango. Si se sale hacia arriba, ya vendió todo y deja de ganar. Si se sale hacia abajo, te quedas con lo que compró, ya más barato."
    ],
    "dato": "Un bot no es ganancia garantizada. Con apalancamiento, un precio que se sale del rango puede llevarte a liquidación.",
    "ejemplo": "Configuras un grid bot entre $2,800 y $3,200 para un activo que hoy está en $3,000. Mientras el precio oscile dentro de ese rango, el bot compra bajo y vende alto una y otra vez. Si una noticia hace que el precio se dispare a $3,800, el bot ya vendió todo su inventario en $3,200 y se queda sin poder capturar la subida adicional.",
    "error": "Configurar un grid bot con apalancamiento sin considerar qué tan probable es que el precio se salga del rango que elegiste — un grid sin apalancamiento tiene un riesgo distinto (dejar de ganar) al de un grid apalancado (riesgo de liquidación).",
    "contexto": "Un grid bot funciona mejor en mercados que se mueven de lado (rango lateral) que en mercados con una tendencia fuerte y sostenida en una sola dirección — elegir bien el rango y el activo es tan importante como configurar el bot en sí.",
    "haz": "Elige un rango para Bitcoin y revisa en una semana si el precio se salió."
  },
  "tm_u12l2": {
    "titulo": "Vaults",
    "texto": [
      "Un 'vault' es una alcancía compartida: metes tu cripto a una estrategia que maneja otra persona o un programa.",
      "No es 'sin riesgo' solo porque no la manejas tú: si la estrategia pierde, tu parte baja igual. Quien la maneja puede usar apalancamiento, con riesgo de perder el fondo completo."
    ],
    "dato": "Antes de meter dinero, revisa cuánto tarda el retiro. Muchos vaults tienen plazo de espera, y algunos lo reinician con cada depósito.",
    "ejemplo": "Metes $1,000 a un vault con espera de 1 día para retirar. Dos semanas después agregas $200. Si ese vault reinicia el plazo con cada depósito, esperas otro día por los $1,200 completos.",
    "error": "Meter dinero a un vault pensando que 'no lo manejo yo, entonces no hay riesgo real' — el líder del vault puede usar apalancamiento, y si su estrategia pierde o se liquida, el valor de tu parte baja exactamente igual que si hubieras operado tú mismo.",
    "contexto": "Tres preguntas antes de entrar: quién lo maneja, cuánto ha llegado a perder y cuánto cobra. Que haya ganado antes no asegura que gane después.",
    "haz": "Haz tres preguntas a cualquier vault: quién lo maneja, cuánto ha perdido y cuánto tarda el retiro."
  },
  "tm_u12l3": {
    "titulo": "Staking",
    "texto": [
      "'Staking' es apartar tu cripto para ayudar a que una red funcione, a cambio de una recompensa. La tasa cambia y nadie te la garantiza.",
      "No es lo mismo que un plazo fijo del banco: la recompensa se paga en esa misma cripto, que puede bajar de precio. Y sacar tu dinero puede tardar días o semanas, según la red."
    ],
    "dato": "A diferencia de un banco (que en México tiene el respaldo del IPAB), staking no tiene ese tipo de seguro de depósito si algo sale mal con el protocolo.",
    "ejemplo": "Delegas tokens a un validador y empiezas a recibir recompensas de staking cada cierto tiempo. Si el precio del token cae 30% mientras tu recompensa acumulada sube 5% en cantidad de tokens, tu valor total en dinero puede terminar por debajo de donde empezaste — la recompensa no protege contra la caída del precio del token.",
    "error": "Comparar staking con un plazo fijo bancario tradicional solo porque ambos 'generan un rendimiento con el tiempo' — un plazo fijo no tiene riesgo de que el activo mismo pierda valor; el token que recibes de recompensa en staking sí puede subir o bajar de precio.",
    "contexto": "Antes de hacer staking, pregunta cuánto tarda la salida en esa red. No uses dinero que podrías necesitar pronto.",
    "haz": "Busca cuántos días tarda en salir el staking de una red."
  },
  "tm_u12l4": {
    "titulo": "Copy Trading",
    "texto": [
      "Copiar operaciones es que tu cuenta haga lo mismo que otra persona, en proporción a tu dinero. Si arriesga 10% de lo suyo, tú arriesgas 10% de lo que asignaste.",
      "Tú pones los límites: cuánto dinero asignas, cuánto préstamo aceptas y en qué pérdida se detiene la copia."
    ],
    "dato": "Copiar no te quita el riesgo: puedes perder parte o todo lo que asignaste. Que a alguien le haya ido bien antes no garantiza nada.",
    "ejemplo": "Asignas $2,000 a copiar a un trader que gestiona una posición mucho más grande. Cuando ese trader abre una posición al 10% de su capital, tu copia abre proporcionalmente al 10% de tus $2,000 — no una copia idéntica en dinero, sino proporcional a lo que tú asignaste.",
    "error": "Copiar a un trader basándote solo en su desempeño de los últimos meses, sin fijar tus propios límites (apalancamiento máximo, stop automático) — el desempeño pasado no garantiza nada, y sin tus propios límites, el riesgo que asumes es exactamente el mismo que el del trader original.",
    "contexto": "Tú mantienes el control de tus propios límites de riesgo en todo momento — puedes fijar hasta dónde estás dispuesto a copiar y un stop automático si tu copia pierde cierto porcentaje, sin depender de que el trader original haga lo mismo.",
    "haz": "Escribe en qué pérdida dejarías de copiar a alguien, antes de empezar."
  },
  "tm_u14l1": {
    "titulo": "Los 4 riesgos que sí existen",
    "texto": [
      "De mercado: el precio se mueve en tu contra y pierdes. De protocolo o plataforma: falla el sistema donde están tus fondos.",
      "De la app: la pantalla se cae y no puedes operar por un rato. De tu propia wallet: si pierdes el acceso, pierdes tus fondos, sin 'recuperar contraseña'."
    ],
    "dato": "Cada riesgo se cuida distinto: el de mercado, con montos chicos; el de plataforma, sin poner todo en un lugar; el de tu wallet, con tu frase bien guardada.",
    "ejemplo": "Ana usa mucho apalancamiento y se liquida: riesgo de mercado. A Beto se le pierde su frase semilla: riesgo de su wallet. A Carla se le cae la app una hora: riesgo de la app. Son problemas distintos y cada uno se previene de otra forma.",
    "error": "Pensar 'mi wallet es mía, entonces no hay riesgo'. Eso solo evita que una empresa se quede con tu dinero. El precio puede bajar igual y tú puedes perder tu llave.",
    "contexto": "Hay más riesgos, como cambios en las leyes o monedas que casi nadie compra. Estos 4 son los que conviene entender primero.",
    "haz": "Di cuál de los cuatro riesgos te preocupa más y qué harías hoy para bajarlo."
  },
  "tm_u14l2": {
    "titulo": "Estafas específicas de cripto",
    "texto": [
      "Rug pulls: el proyecto desaparece con el dinero de los inversionistas. Airdrops falsos: te piden conectar tu wallet a un sitio malicioso para 'reclamar' algo gratis. 'Soporte técnico' por DM que pide tu frase semilla o llave privada — ninguna tiene equivalente idéntico en la banca tradicional.",
      "La regla es absoluta y sin excepciones: nadie legítimo — ni una plataforma, ni un banco, ni ningún soporte real — te va a pedir tu frase semilla o llave privada jamás, ni por chat, ni por correo, ni por teléfono."
    ],
    "dato": "Pedir tu frase semilla es, por sí solo, la prueba de que es una estafa — no hace falta ver nada más para saberlo.",
    "ejemplo": "Recibes un DM de 'soporte técnico' pidiéndote tu frase semilla para 'verificar tu cuenta' o 'resolver un problema'. No importa qué tan urgente suene el mensaje, ni qué logo o nombre use — ningún soporte legítimo necesita jamás esa información para ayudarte.",
    "error": "Bajar la guardia con un airdrop o promoción porque 'se ve del sitio oficial' — los sitios maliciosos suelen clonar la apariencia exacta del sitio real; verificar la URL letra por letra y nunca conectar tu wallet a un enlace que llegó por DM o correo no solicitado es el hábito que te protege.",
    "contexto": "Estas estafas (rug pulls, airdrops falsos, soporte falso) no tienen un equivalente idéntico en la banca tradicional porque ahí un banco puede revertir una transacción fraudulenta — en cripto, una transacción confirmada es irreversible, lo que hace la prevención mucho más importante que la reacción después.",
    "haz": "Manda a tu familia esta regla: nadie serio pide tu frase ni tus códigos."
  },
  "tm_u14l4": {
    "titulo": "Leer los términos y el aviso de riesgos",
    "texto": [
      "No es letra chica de adorno. Ahí dice quién guarda tu dinero, qué comisiones hay, qué pasa si la plataforma cierra y a quién puedes reclamarle.",
      "Las leyes sobre cripto cambian según el país y cambian rápido. Cumplir las de tu país te toca a ti, no a la plataforma."
    ],
    "dato": "Leer esto antes de operar es como leer el contrato antes de firmar un crédito, no después de que ya te cobraron algo que no esperabas.",
    "ejemplo": "Antes de aceptar, Lupita dedica 10 minutos a buscar cuatro palabras: 'comisión', 'retiro', 'riesgo' y 'reclamación'. Encuentra que los retiros pueden tardar varios días, y decide no meter ahí el dinero de la renta.",
    "error": "Aceptar los términos como un trámite para llegar rápido a operar. Aquí hay dinero real en juego desde el primer depósito.",
    "contexto": "Que una empresa esté registrada no significa que tenga permiso para dar servicios financieros. Son dos papeles distintos: busca los dos.",
    "haz": "Abre los términos de una app que ya usas y busca la palabra 'retiro'."
  },
  "tm_u15l1": {
    "titulo": "Comparativa final: tradicional vs. cripto",
    "texto": [
      "Las reglas del Bloque 1 siguen igual en cripto: más ganancia posible significa más riesgo, conviene repartir y las comisiones cuentan.",
      "Cambian dos cosas: el precio se mueve mucho más rápido, y si tú guardas tus llaves, nadie puede recuperarlas por ti."
    ],
    "dato": "Las reglas no cambiaron de bloque a bloque — cripto solo las pone a prueba con más volatilidad y menos red de seguridad institucional.",
    "ejemplo": "La misma regla de diversificación del Bloque 1 (no concentrar todo en un solo activo) aplica dentro de cripto: alguien que reparte su porción cripto entre 2-3 activos distintos, en vez de todo en uno, reduce el mismo tipo de riesgo de concentración que ya viste con acciones individuales.",
    "error": "Tratar 'cripto' como una categoría completamente aparte con sus propias reglas desde cero — el riesgo/ganancia pegados, la diversificación, cuidar comisiones, y reconocer una promesa demasiado buena para ser real, son exactamente los mismos principios, solo aplicados a un activo más volátil.",
    "contexto": "La diferencia real entre inversión tradicional y cripto no está en los principios de fondo, sino en dos cosas concretas: cuánto se mueve el precio en menos tiempo (volatilidad), y quién controla las llaves de acceso al activo (custodia).",
    "haz": "Escribe qué parte de tu dinero va a lo tradicional y qué parte a cripto."
  },
  "tm_u15l2": {
    "titulo": "Checklist antes de tu primera operación real",
    "texto": [
      "Antes de operar con dinero de verdad: fondos separados de tu día a día, stop loss puesto desde antes de entrar, entiendes cómo te afecta el apalancamiento que elegiste, verificaste la red del depósito, y leíste los riesgos reales (no solo los aceptaste sin leer).",
      "Cinco minutos de checklist evitan horas de dolor de cabeza después — igual que el checklist de un piloto antes de despegar."
    ],
    "dato": "Si no puedes marcar los 5 puntos con confianza, todavía no es momento de operar con dinero real — no hay urgencia real que valga la pena saltarse esto.",
    "ejemplo": "Antes de su primera operación, alguien recorre la lista en voz alta: '¿Es dinero que puedo perder? Sí. ¿Ya definí mi Stop Loss? Sí. ¿Entiendo mi apalancamiento? Sí. ¿Revisé el token y la red? Sí. ¿Leí los riesgos? Sí.' Cinco preguntas, cinco minutos.",
    "error": "Saltarse el checklist 'porque ya lo hice antes' o 'porque esta vez es solo un monto chico' — el valor del checklist está justamente en hacerlo cada vez, no en la cantidad de dinero en juego en esa operación específica.",
    "contexto": "Este checklist no es exclusivo de cripto — el mismo hábito de revisar antes de comprometer dinero real aplica a cualquier instrumento del Bloque 1, solo que aquí las consecuencias de saltárselo llegan más rápido por la volatilidad.",
    "haz": "Copia la lista de cinco puntos en tus notas. Úsala cada vez."
  },
  "tm_u15l3": {
    "titulo": "Errores de principiante",
    "texto": [
      "FOMO (entrar porque 'todo mundo ya se hizo rico'), apalancamiento excesivo sin entender el riesgo real, ignorar el funding rate en posiciones que mantienes abiertas mucho tiempo, mandar fondos a la red equivocada, y aceptar términos sin leerlos.",
      "Ninguno de estos errores es exclusivo de cripto — son los mismos sesgos y descuidos del Bloque 1, solo que aquí las consecuencias llegan más rápido por la volatilidad y por ser irreversibles (sin contracargo, sin banco al que reclamar)."
    ],
    "dato": "Comprar algo porque 'todo mundo en el grupo ya se hizo rico' es el ejemplo #1 de FOMO, versión cripto — y de los más caros de aprender.",
    "ejemplo": "Alguien entra con 20x de apalancamiento en su primera semana 'porque puede', sin haber calculado antes qué movimiento de precio lo liquida. Un movimiento de apenas 5% en su contra lo saca por completo — el mismo error que evitar un checklist de 5 minutos habría prevenido.",
    "error": "Pensar que estos errores 'ya no me van a pasar a mí porque ya los conozco' — reconocer un sesgo en teoría es distinto a resistirlo en el momento real, con dinero real y adrenalina real. La disciplina de definir reglas ANTES de operar sigue siendo necesaria, conocer el error no lo reemplaza.",
    "contexto": "Ninguno de estos errores es exclusivo de cripto — son los mismos sesgos y descuidos del Bloque 1 (FOMO, apalancamiento excesivo, ignorar costos recurrentes, no leer antes de aceptar) — lo que cambia es la velocidad con la que llegan las consecuencias, y que aquí no hay contracargo ni banco al que reclamar.",
    "haz": "Elige el error que más fácil cometerías tú. Escribe qué harás cuando aparezca."
  },
  "tm_u15l4": {
    "titulo": "Repaso final + certificado",
    "texto": [
      "De 'nunca toqué cripto' a entender cómo funciona la custodia, las comisiones, el margen y los riesgos reales — con un plan para operar con cabeza, no por impulso.",
      "Cierre de los Bloques 1 y 2 completos: mismas reglas de siempre (riesgo y ganancia pegados, diversificar, cuidar comisiones, reconocer una promesa demasiado buena para ser real), aplicadas ahora también dentro de cripto."
    ],
    "dato": "Terminar el curso no te hace experto: te da un plan y te enseña a reconocer cuándo decir que no.",
    "ejemplo": "Alguien que empezó sin saber qué era un perpetuo ahora puede explicar por qué se liquida una posición, quién guarda su dinero y por qué no debe compartir su frase. Lo mismo que ya sabía hacer con CETES y fondos al cerrar el Bloque 1.",
    "error": "Terminar el curso y saltar directo a operar montos grandes 'porque ya entendí la teoría' — entender los conceptos es el primer paso, pero la disciplina real (checklist, stop loss, tamaño de posición prudente) se construye con la práctica, empezando chico.",
    "contexto": "Este es el cierre de ambos bloques, no solo del Bloque 2 — las mismas reglas de fondo (riesgo y ganancia pegados, diversificar, cuidar comisiones, reconocer una promesa demasiado buena) aplicaron igual en inversión tradicional y en cripto a lo largo de todo el curso.",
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
      "q": "¿Cuál de estas opciones usa apalancamiento por default?",
      "opciones": [
        "Comprar en spot",
        "Un contrato perpetuo",
        "Ambas usan apalancamiento por igual",
        "Ninguna usa apalancamiento nunca"
      ],
      "correcta": 1,
      "expl": "Spot no usa apalancamiento por default; los perpetuos sí lo permiten, aunque tú decides cuánto usar."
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
      "q": "Crees que el precio de un activo va a subir mucho esta semana, pero no quieres comprarlo de verdad ni guardarlo. ¿Qué instrumento se ajusta a eso?",
      "ctx": "Buscas exposición al movimiento del precio, nada más.",
      "opciones": [
        "Comprarlo en spot y guardarlo años",
        "Un perpetuo 'long'",
        "Un vault",
        "Staking"
      ],
      "correcta": 1,
      "expl": "Un perpetuo largo (long) te da exposición al movimiento del precio sin necesidad de poseer ni custodiar el activo."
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
      "ctx": "No usaste apalancamiento.",
      "opciones": [
        "Ganaste, porque bajó",
        "Perdiste, porque apostaste a que subiera",
        "No pasa nada, es neutral",
        "Se convierte en short automático"
      ],
      "correcta": 1,
      "expl": "Long gana cuando el precio sube y pierde cuando baja — lo opuesto exacto de short."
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
      "expl": "Una orden límite se queda esperando y solo se ejecuta a tu precio o mejor."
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
      "q": "Quieres que se cierre tu posición sola si el precio cae a cierto nivel, para no tener que estar viendo la pantalla. ¿Qué tipo de orden es esa?",
      "ctx": "No quieres vender ya, solo protegerte de una caída fuerte.",
      "opciones": [
        "Una orden Stop",
        "Una orden Scale",
        "Una orden TWAP",
        "No existe esa función"
      ],
      "correcta": 0,
      "expl": "Una orden Stop se activa sola cuando el precio toca tu nivel de disparo — la base de un stop-loss."
    }
  ],
  "tm_u10l2": [
    {
      "tipo": "mcq",
      "q": "¿Cuándo conviene definir tu Take Profit y Stop Loss?",
      "opciones": [
        "Después de que la posición ya va mal",
        "Antes de entrar a la posición",
        "Nunca, mejor decidir en el momento",
        "Solo si usas apalancamiento"
      ],
      "correcta": 1,
      "expl": "Definirlos antes de entrar evita decisiones tomadas en pánico o euforia, cuando ya es más difícil pensar con calma."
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
      "q": "Entraste a una posición sin poner Stop Loss. El precio empieza a caer fuerte y sientes pánico. ¿Qué tan buena idea es decidir tu salida justo ahora?",
      "ctx": "Estás viendo la pantalla en tiempo real, con el precio en rojo.",
      "opciones": [
        "Excelente momento, se piensa mejor con presión",
        "Mala idea — por eso se define ANTES de entrar, con la cabeza fría",
        "Da igual cuándo se decida",
        "Solo importa si usas apalancamiento"
      ],
      "correcta": 1,
      "expl": "Decidir en pánico es justo lo que Take Profit/Stop Loss buscan evitar, definiendo la salida de antemano."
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
      "q": "Quieres comprar una cantidad grande sin mover mucho el precio de golpe. ¿Qué tipo de orden se ajusta mejor?",
      "ctx": "No tienes prisa por completarla en un solo instante.",
      "opciones": [
        "Mercado, todo de un jalón",
        "Scale o TWAP, repartida en precio o en tiempo",
        "Solo una orden límite gigante",
        "No hay forma de evitar mover el precio"
      ],
      "correcta": 1,
      "expl": "Repartir la orden (Scale en precio, TWAP en tiempo) reduce el impacto que tendría meter todo de golpe."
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
      "q": "Con apalancamiento 20x, ¿cuánto margen necesitas para una posición de $2,000?",
      "min": 20,
      "max": 500,
      "step": 10,
      "unidad": "$",
      "correcta": 100,
      "tolerancia": 10,
      "expl": "$2,000 ÷ 20 = $100 de margen — entre más apalancamiento, menos margen necesitas para el mismo tamaño de posición."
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
      "q": "Si el funding rate es negativo, ¿quién le paga a quién?",
      "opciones": [
        "Los longs a los shorts",
        "Los shorts a los longs",
        "La plataforma a ambos",
        "Nadie paga nada"
      ],
      "correcta": 1,
      "expl": "Negativo significa que los short pagan a los long — el signo indica la dirección del pago."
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
      "q": "Operas en margen cruzado y una posición se liquida fuerte. ¿Qué puede pasar con el resto de tu cuenta?",
      "ctx": "Tenías otras posiciones abiertas al mismo tiempo.",
      "opciones": [
        "Nada, siempre queda aislado",
        "La pérdida puede jalar del resto de tu saldo de cuenta",
        "Se cancelan tus otras posiciones automáticamente",
        "Recuperas el dinero perdido"
      ],
      "correcta": 1,
      "expl": "En margen cruzado, todas tus posiciones comparten el mismo saldo como respaldo — por eso el margen aislado limita el daño a una sola posición."
    },
    {
      "tipo": "tf",
      "q": "Con más apalancamiento, tu precio de liquidación queda más cerca de tu precio de entrada.",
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
      "q": "Con apalancamiento 5x, ¿aproximadamente qué % de caída en tu contra te deja sin margen (1 ÷ apalancamiento)?",
      "min": 5,
      "max": 50,
      "step": 5,
      "unidad": "%",
      "correcta": 20,
      "tolerancia": 5,
      "expl": "1 ÷ 5 = 20%. Es una aproximación — el número exacto varía un poco según el margen de mantenimiento de cada mercado, que siempre puedes ver antes de confirmar tu orden."
    },
    {
      "tipo": "case",
      "ctx": "El precio puede moverse 10% en un día.",
      "q": "¿Con cuál apalancamiento un movimiento así en tu contra casi te deja sin margen?",
      "opciones": [
        "2x",
        "3x",
        "5x",
        "10x"
      ],
      "correcta": 3,
      "expl": "1 ÷ 10 = 10%. Con 2x haría falta una caída de cerca de 50%."
    },
    {
      "tipo": "case",
      "q": "Vas a abrir una posición y ves que el precio de liquidación estimado está muy cerca de tu precio de entrada. ¿Qué te dice eso?",
      "ctx": "Antes de confirmar la orden.",
      "opciones": [
        "Que es una posición muy segura",
        "Que estás usando demasiado apalancamiento para tu comodidad",
        "Que el mercado está manipulado",
        "No significa nada importante"
      ],
      "correcta": 1,
      "expl": "Un precio de liquidación muy cercano es señal de que un movimiento pequeño en tu contra ya te saca — vale la pena bajar el apalancamiento."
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
      "q": "¿Qué le pasa a un grid bot si el precio sube por encima de su rango configurado?",
      "opciones": [
        "Sigue ganando igual",
        "Se queda sin inventario para vender y deja de ganar mientras el precio sigue subiendo",
        "Se cierra automáticamente sin pérdida",
        "Duplica su rango solo"
      ],
      "correcta": 1,
      "expl": "Todos los niveles de venta ya se activaron — el bot no tiene más que vender mientras el precio sigue su camino."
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
        "$15,000, por el rendimiento",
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
        "Subir el apalancamiento"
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
      "ctx": "Aplica la misma lógica de horizonte de tiempo del Bloque 1.",
      "opciones": [
        "Sí, exactamente la misma proporción",
        "No — con menos tiempo por delante, conviene tolerar menos volatilidad, incluyendo menos cripto",
        "Debería meter más cripto que el joven",
        "La edad no tiene relación con esto"
      ],
      "correcta": 1,
      "expl": "Misma lógica del Bloque 1: menos horizonte de tiempo, menos margen para tolerar movimientos fuertes."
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
        "Apalancamiento excesivo",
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
        "Que entiendes cómo funciona el riesgo, la custodia, las comisiones y sabes reconocer una estafa — tradicional y en cripto",
        "Que puedes saltarte el fondo de emergencia",
        "Que el apalancamiento alto siempre es buena idea"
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
        "Con el máximo apalancamiento",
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
