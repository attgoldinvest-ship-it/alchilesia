// Preguntas de las vueltas 2 y 3, unidades 8 a 15. Mismo formato que vueltas-1.js.
const VUELTAS_2 = {
u7l1: [
["¿Cuál de estos ya es dinero digital?","El saldo de tu cuenta de nómina","Las monedas de tu alcancía","Un billete de $500","Es un número en la computadora del banco."],
["Se fue la luz en tu colonia y las terminales no sirven. ¿Qué te ayuda?","Tener algo de efectivo","Otra tarjeta del mismo banco","Subir mi límite","Sin sistema ni internet, el billete sigue funcionando."],
["Tienes $8,000 en la app y el sistema falla dos horas. ¿Qué perdiste?","El uso por un rato, no el dinero","Los $8,000 que tenías ahí","Los intereses del año","Tu saldo sigue ahí. Lo que falla es el acceso."],
["¿Qué te da más opciones ante una falla?","Dos bancos distintos y algo de efectivo","Dos tarjetas distintas del mismo banco","Todo en una sola app","Si uno falla, el otro sigue. Dos tarjetas del mismo banco fallan juntas."]],
u7l2: [
["¿Cuál busca valer siempre un dólar?","Una stablecoin","Bitcoin","Una moneda meme","Ese es su propósito, aunque puede fallar."],
["¿Cuál no tiene empresa ni gobierno detrás?","Bitcoin","USDC","Una CBDC","USDC lo emite una empresa y la CBDC un banco central."],
["Una empresa puede bloquear ciertas direcciones de su moneda. ¿De cuál hablamos?","De una stablecoin como USDC","De Bitcoin","De los billetes de $500","Quien la emite conserva ese control."],
["Quieres recibir dólares digitales de un primo sin que el precio cambie mucho. ¿Qué se acomoda?","Una stablecoin conocida","Bitcoin","Una moneda nueva y barata","Se mueve poco frente al dólar. Bitcoin puede cambiar en horas."]],
u7l12: [
["¿Por qué es tan difícil cambiar un movimiento viejo?","Hay miles de copias que lo desmienten","Un banco lo cuida en una bóveda","Está escrito en papel","Tendrías que cambiar la mayoría de las copias a la vez."],
["Mandaste cripto y tu amigo dice que no llegó. ¿Dónde lo revisas?","En un explorador de la blockchain","En tu estado de cuenta del banco","No se puede saber","Con el número de la transacción se ve si salió y a dónde."],
["¿La blockchain es anónima?","No: se ven direcciones y pueden ligarse a ti","Sí, nadie puede ver nada de lo que haces","Solo de noche","Si alguien sabe tu dirección, puede ver tus movimientos."],
["Una empresa controla las únicas 3 computadoras de su “blockchain”. ¿Qué pierde?","La protección de tener muchas copias independientes","Nada, tres computadoras son más que suficientes","Velocidad","Si una sola empresa las controla, puede cambiar el registro."]],
u7l13: [
["¿Qué moneda se usa en la red Ethereum?","ETH","BTC","Pesos digitales","Con ETH se pagan las comisiones de esa red."],
["Una moneda cuesta $0.002. ¿Está barata?","No se sabe: depende de cuántas existen","Sí, cuesta mucho menos de un peso","Sí, puede llegar a $100","El precio por unidad no dice si vale la pena."],
["Una moneda meme pasa de $0.01 a $0.002. ¿Cuánto cayó?","80%","20%","8%","Perdió 0.008 de 0.01: ocho décimas partes."],
["Una stablecoin baja a $0.90 y todos quieren salir. ¿Qué muestra?","Que “estable” no significa garantizado","Que es buen momento de pedir prestado","Que ganaste 10%","Depende de sus reservas. Algunas han perdido su valor por completo."]],
u7l3: [
["¿Quién emite una CBDC?","Un banco central","Un grupo de programadores","Cualquier tienda","Es dinero del gobierno en forma digital."],
["¿Qué puede hacer una CBDC que un billete no?","Traer fecha de caducidad","Pagar en una tienda","Guardarse en casa","Se puede programar. El billete no obedece órdenes."],
["¿Cuál es una ventaja real de una CBDC?","Pagos rápidos sin intermediarios","Que nadie puede ver tus pagos","Que sube de precio","Es rápida, pero también más fácil de rastrear."],
["Te piden $500 para “apartar tu lugar en el peso digital”. ¿Qué es?","Un fraude","Un trámite de Banxico","Una inversión","Banxico no cobra por apartar nada ni ha confirmado una fecha."]],
u7l4: [
["En Canadá, en 2022, ¿qué pasó con las cuentas congeladas?","El saldo seguía ahí, pero no se podía usar","El dinero desapareció por completo ese día","Pagaron más intereses","Bastó con quitar el acceso."],
["¿Qué te da el efectivo que una app no?","Un plan B si el sistema falla o te bloquean","Más intereses que una cuenta de ahorro","Protección contra robo","No depende de nadie. Pero cuidado: se puede perder o robar."],
["¿Cuál es una postura equilibrada?","Usar lo digital y tener respaldo","Guardar todo en billetes","Confiar todo a una sola app","Cada opción tiene un riesgo. Repartir te cubre."],
["Alguien decide que tu dinero no sirve para comprar cierto producto. ¿Cómo se llama?","Dinero programable","Inflación","Interés compuesto","Se le ponen reglas a en qué lo puedes gastar."]],
u7l5: [
["¿Qué es autocustodia?","Guardar tú mismo las llaves de tu cripto","Que el banco cuide tu cripto por ti","Un seguro contra robo","Tú tienes el control y también la responsabilidad."],
["¿Cuánto efectivo en casa tiene sentido?","Lo de unos días de gastos","Todo mi ahorro del año","Nada nunca","Sirve para una emergencia. De más, puede robarse y pierde valor."],
["Guardas tu frase semilla y tu celular en la misma mochila. ¿Cuál es el riesgo?","Perder los dos al mismo tiempo","Ninguno","Que se descargue la batería","El respaldo debe estar en otro lugar."],
["Pasas todo tu ahorro a una wallet propia sin haber probado nunca. ¿Qué falló?","Empezar con poco para aprender","Usar una wallet","Salir del banco un lunes","En autocustodia un error no tiene reversa."]],
u7l6: [
["¿Qué guarda tu wallet?","Las llaves que prueban que es tuyo","Las monedas guardadas adentro","Tu contraseña del banco","La cripto vive en la blockchain."],
["El exchange congela los retiros. ¿A quién le afecta?","A quien dejó su cripto ahí","A quien la tiene en su wallet","A nadie","En tu wallet nadie más tiene la llave."],
["Compras $300 de cripto para aprender. ¿Qué es razonable?","Dejarla en un exchange autorizado mientras practicas","Comprar tres aparatos distintos para guardarla mejor","Darle mi frase a un amigo","Con poco dinero, primero se aprende. Con más, conviene tu wallet."],
["Cambias de celular y tienes tu frase semilla. ¿Qué haces?","Instalo la wallet y la recupero con la frase","Doy por perdido todo lo que tenía ahí","Llamo al banco","La frase abre tu wallet en cualquier aparato."]],
u7l7: [
["“No custodio” quiere decir que…","la plataforma no tiene tus fondos","la plataforma los cuida por ti","no puedes usarlos","Las llaves las tienes tú."],
["¿Cuál es más parecido a dejar tu cripto en un exchange?","Darle las llaves del coche al valet","Manejar tú mismo todo el tiempo","Guardar el coche en tu casa","Confías en que te lo regrese."],
["Una app “no custodia” te pide tu frase semilla por chat. ¿Qué haces?","No la doy: ninguna la necesita","La doy, porque es no custodia","Le doy la mitad","Quien tenga la frase tiene tu dinero."],
["¿Qué pierdes al ser tú quien guarda la llave?","Que alguien te ayude a recuperarla","El control","El derecho a vender cuando quieras","Ganas control, pero nadie puede rescatarte si la pierdes."]],
u7l11: [
["¿Quién puede congelar tu saldo en un exchange?","La empresa del exchange","Nadie, es imposible","Solo tú","Mientras esté ahí, ellos tienen la custodia."],
["¿En cuál tienes más control?","En tu wallet propia","En una CBDC","En un exchange","Tú tienes las llaves, y también toda la responsabilidad."],
["Compras y vendes cada semana montos chicos y guardas lo grande por años. ¿Cómo lo repartes?","Lo chico en el exchange y lo grande en mi wallet","Todo en el exchange","Lo grande en el exchange y lo chico en mi wallet","Cada lugar sirve para algo distinto."],
["¿Qué tienen en común una CBDC y un exchange?","Alguien más puede limitar tu saldo","Nadie puede ver tus movimientos","Tú guardas la llave","En los dos dependes de un tercero."]],
u7l9: [
["¿Dónde escribes tu frase semilla?","En papel, en un lugar seguro","En una foto de mi celular","En un correo para mí","Una foto o un correo pueden ser robados desde lejos."],
["Un “asesor” dice que necesita tus 12 palabras para ayudarte. ¿Qué es?","Una estafa, siempre","Un trámite normal","Algo que se hace una vez","No hay ninguna razón válida para darlas."],
["Anotaste las 12 palabras, pero en desorden. ¿Sirve?","No: el orden importa","Sí, con que estén todas","Sí, la wallet las acomoda","Son esas palabras en ese orden."],
["¿Cómo compruebas que tu respaldo sirve?","Recuperando la wallet con poco dinero adentro","Viendo que el papel esté limpio y completo","Mandándosela a un amigo","Se prueba antes de guardar cantidades grandes."]],
u7l10: [
["¿Para qué te piden identificación en un exchange?","Para comprobar quién eres","Para darte un premio","Para guardar tu frase semilla","Se llama KYC: conoce a tu cliente."],
["¿Qué activas primero al abrir tu cuenta?","La verificación en dos pasos","El préstamo","Las notificaciones de precios","Aunque roben tu contraseña, les falta el segundo paso."],
["Entras al exchange desde un anuncio y la dirección se ve rara. ¿Qué haces?","Cierro y escribo yo la dirección","Entro, se ve igual","Pongo mi contraseña para probar","Copian la página para robar tu cuenta."],
["Un exchange no te pide identificación y promete retiros sin límite. ¿Qué piensas?","Reviso si está autorizado antes de meter algo","Es mejor, porque es más rápido y sin papeleo","Meto todo antes de que cambie","Saltarse las reglas puede dejarte sin a quién reclamarle."]],
u8l3: [
["¿Qué dos datos revisas al mandar cripto?","La dirección y la red","Mi saldo y la hora","El nombre y el banco","Si uno está mal, puede perderse."],
["¿Qué es un swap?","Cambiar una cripto por otra","Mandar cripto a un amigo","Pedir un préstamo","Como cambiar dólares por euros."],
["Vas a mandar $8,000. ¿Cuál es el plan seguro?","Mando $200, espero que llegue y mando lo demás","Mando todo junto para pagar una sola comisión","Todo de noche","La comisión extra es barata comparada con perderlo todo."],
["Tienes USDC en tu wallet, pero nada de la moneda de esa red. ¿Qué pasa?","No puedes pagar el gas para enviar","Se envía gratis","El USDC paga el gas por sí solo","Cada red cobra el gas casi siempre en su propia moneda."]],
u8l4: [
["La plataforma dice “solo red Solana”. ¿Por dónde mandas?","Por Solana","Por la más barata","Por Ethereum, es más conocida","Quien recibe manda: tiene que ser la misma red."],
["Copiaste una dirección. ¿Qué revisas?","Los primeros y últimos caracteres, y algunos de en medio","Solo que sea larga y que tenga números y letras","Que empiece con mi nombre","Hay programas que cambian la dirección al pegarla."],
["Alguien te manda 1 centavo desde una dirección casi igual a la que usas. ¿Para qué?","Para que la copies por error","Para regalarte un poco de dinero","Para pagar tu comisión","Copia siempre la dirección de quien recibe, no de tu historial."],
["Mandaste a la red equivocada, a una wallet tuya. ¿Qué puede pasar?","A veces se recupera usando esa red en mi wallet","El banco lo cancela si llamo el mismo día","Se devuelve solo en 24 horas","Si la llave es tuya puede haber forma. Si era un exchange, quizá no."]],
u8l8: [
["¿Cuál es el camino para volver a pesos?","Mandar al exchange, vender y retirar al banco","Llevar la wallet al banco para que la cambien","Esperar a que se convierta sola","Es el mismo camino, al revés."],
["Vendes $3,000, cobran 1% y $25 por retirar. ¿Cuánto llega?","$2,945","$2,970","$2,975","3,000 menos 30 menos 25."],
["Un desconocido te paga tu cripto desde la cuenta de otra persona. ¿Cuál es el riesgo?","Que el dinero sea robado y congelen mi cuenta","Ninguno, porque ya me llegó el pago","Pagar más comisión","El nombre de quien paga debe coincidir."],
["¿Cuándo pruebas retirar?","Antes de meter una cantidad grande","Cuando ya necesite el dinero","Nunca, siempre funciona","Mejor descubrir un problema con $100 que con $10,000."]],
u8l9: [
["¿Qué anotas en cada movimiento?","Fecha, cuánto pagué, cuánto recibí y comisión","Solo si gané","El nombre de la moneda y el día que la vendí","Con eso puedes calcular tu ganancia."],
["Compraste en $5,000, vendiste en $7,000 y pagaste $100 de comisión. ¿Cuánto ganaste?","$1,900","$2,000","$7,000","7,000 − 5,000 − 100."],
["Cambiaste Bitcoin por ETH y no tocaste pesos. ¿Lo anotas?","Sí: puede contar como venta","No, porque no saqué pesos","Solo si perdí","Cambiar una por otra también puede generar impuesto."],
["Tu exchange cierra y ahí estaba tu historial. ¿Qué te habría salvado?","Descargarlo cada mes","Tener más saldo","Una contraseña más larga","Nadie guarda tus registros por ti."]],
u9l1: [
["Compras $1,000 en spot y sube 12%. ¿Cuánto tienes?","$1,120","$1,012","$2,200","12% de 1,000 son 120."],
["¿Qué es lo más que puedes perder en spot?","Lo que pusiste","El doble de lo que pusiste","Todo lo que hay en mi banco","No hay dinero prestado de por medio."],
["En spot baja 40% y después sube 40%. ¿Con cuánto terminas si pusiste $1,000?","$840","$1,000","$1,040","Baja a 600 y sube 240: quedas en 840."],
["¿Por qué spot es buen lugar para empezar?","Nadie te cierra la operación si baja","Nunca baja más de lo que pusiste","No cobra comisión","Puedes esperar. Con dinero prestado, no siempre."]],
u9l2: [
["En un perpetuo, ¿eres dueño de la moneda?","No, es un contrato sobre su precio","Sí, completa","Sí, desde el momento en que la abres","Sigues el precio, pero no tienes la moneda."],
["¿Por qué se llama perpetuo?","Porque no tiene fecha de vencimiento","Porque la comisión se paga para siempre","Porque se paga para siempre","Puede seguir abierto mientras tengas margen."],
["Tu perpetuo se cerró con pérdida y al día siguiente el precio volvió a subir. ¿Recuperas?","No: ya estaba cerrado","Sí, automáticamente","Sí, la mitad","Tener razón tarde no sirve si te cerraron antes."],
["Quieres mandarle Bitcoin a tu hermano. ¿Te sirve un perpetuo?","No, necesito comprar en spot","Sí, es lo mismo","Sí, si está en ganancia","No puedes enviar una apuesta."]],
u9l3: [
["Estás en short y el precio baja 6%. ¿Cómo vas?","Ganando","Perdiendo","Igual","En short ganas cuando baja."],
["¿Qué es estar long?","Apostar a que sube","Dejarla abierta mucho tiempo","Apostar a que baja","No tiene que ver con cuánto dura."],
["Abres un short de $1,000 sin préstamo y sube 15%. ¿Cómo vas?","Pierdes $150","Ganas $150","Pierdes $15","En short, cada subida te cuesta."],
["¿Por qué un short puede perder más de lo que pusiste al inicio?","El precio puede subir sin límite","El precio puede bajar de cero","Cobran doble comisión","En un long lo peor es cero. Hacia arriba no hay tope."]],
u8l5: [
["Tu posición marca −$120 y sigue abierta. ¿Qué es?","Una pérdida no realizada","Una pérdida definitiva","Una comisión","Se vuelve definitiva cuando cierras."],
["Compras 1 a $200 y 1 a $240. ¿Cuál es tu precio promedio?","$220","$240","$440","440 entre 2."],
["Compraste 3 unidades a $50 y hoy valen $46. ¿Cuál es tu PnL, sin comisiones?","−$12","−$4","−$46","Pierdes 4 en cada una, por 3."],
["Ves rojo y quieres comprar más “para bajar el promedio”. ¿Qué te preguntas?","¿Estaba en mi plan o es por no aceptar la pérdida?","¿Cuánto dinero me puede prestar la plataforma?","¿Qué diría mi vecino?","Promediar sin plan hace más grande un error."]],
u9l4: [
["Comisión de 0.1% en una operación de $5,000. ¿Cuánto es?","$5","$50","$0.50","0.1% es uno de cada mil."],
["¿Cuál suele pagar menos?","Maker, la orden que espera","Taker, la que entra al instante","Las dos igual siempre","Esperar suele tener descuento."],
["Haces 40 operaciones de $2,000 con 0.1%. ¿Cuánto pagaste?","$80","$8","$800","$2 por operación, 40 veces."],
["Ganas $6 por operación y pagas $4 al entrar y $4 al salir. ¿Cómo vas?","Pierdes $2 cada vez","Ganas $6","Ganas $2","La comisión se paga dos veces: al entrar y al salir."]],
u10l1: [
["Quieres comprar ya, al precio que haya. ¿Qué orden usas?","Mercado","Límite","Stop","Entra de inmediato."],
["Está en $100 y solo comprarías a $92. ¿Qué orden usas?","Límite en $92","Mercado","Stop en $110","Espera tu precio o no compra."],
["Pusiste una orden límite y nunca se cumplió. ¿Qué pasó?","El precio no llegó a mi nivel","La plataforma falló ese día","Perdí el dinero","Es el costo de pedir tu precio: a veces no pasa."],
["Una moneda con poca gente comprando y vendiendo. ¿Qué riesgo tiene la orden de mercado?","Que entre a un precio mucho peor","Que no se cumpla nunca la orden","Que sea gratis","Si hay pocas ofertas, tu compra va tomando precios más caros."]],
u10l5: [
["¿Qué revisas primero en una gráfica?","De cuánto tiempo es","De qué color es","Quién la publicó","Un día y cinco años cuentan historias distintas."],
["¿Qué te dice una vela?","Dónde abrió, cerró, y su punto más alto y más bajo","Hacia dónde irá el precio mañana y a qué hora","Cuánta gente ganó","Resume lo que ya pasó."],
["Una gráfica empieza en $95 y no en $0. ¿Qué efecto tiene?","Hace ver enormes cambios chicos","Ninguno","Esconde las subidas grandes","Fíjate siempre en los números de la orilla."],
["Algo cae 50% y luego sube 50%. ¿Cómo quedas?","25% abajo","Igual que al inicio","25% arriba","De 100 a 50, y de 50 a 75."]],
u10l2: [
["¿Cuándo decides tu Stop Loss?","Antes de entrar","Cuando ya voy perdiendo","Al día siguiente","Con la cabeza fría."],
["¿Qué hace el Take Profit?","Cierra al llegar a tu meta","Cierra al llegar a tu pérdida máxima","Compra más","Guarda la ganancia que ya planeaste."],
["Arriesgas $100 para ganar $200. Aciertas 4 de cada 10. ¿Cómo te va?","Ganas: 4×200 menos 6×100","Pierdes: fallas más veces","Quedas igual","800 menos 600 son +200, antes de comisiones."],
["El precio cae de golpe y salta tu stop. ¿A qué precio puede cerrar?","A uno peor del que puse","Siempre exacto al mío","A uno mejor","En caídas fuertes se cierra al siguiente precio que haya."]],
u10l3: [
["¿Qué reparte una orden Scale?","Tu compra en varios precios","Tu compra en varias horas","Tu dinero entre amigos","Varias órdenes límite a distintos precios."],
["¿Qué reparte un TWAP?","Tu orden en el tiempo","Tu orden en precios","Las comisiones","Partes chicas cada cierto rato."],
["Vas a comprar $300. ¿Necesitas un TWAP?","No, es muy poco para mover el precio","Sí, siempre es mejor usarlo","Sí, para no pagar","Sirve para órdenes grandes."],
["Pones un Scale entre $80 y $100, y el precio no baja de $95. ¿Qué pasa?","Solo se compra una parte","Se compra todo a $95","Se cancela todo","Solo se cumplen las que el precio tocó."]],
u10l4: [
["Compras 1 a $10 y 3 a $14. ¿Cuál es tu precio promedio?","$13","$12","$14","10 + 42 = 52, entre 4."],
["¿Qué descuentas para saber tu ganancia real?","Las comisiones","El precio de entrada dos veces","Nada","Lo que ganaste por precio, menos lo que pagaste."],
["Pones $200 y mueves $2,000. El precio sube 3%. ¿Cuánto ganas?","$60","$6","$600","3% de 2,000. Es 30% de lo que pusiste."],
["La app presume +80%, pero pusiste $100 de tus $10,000. ¿Cuánto creció tu cuenta?","0.8%","80%","8%","Ganaste $80 sobre $10,000."]],
u10l6: [
["Tu cuenta es de $5,000 y arriesgas 1%. ¿Cuánto aceptas perder?","$50","$500","$5","1% de 5,000."],
["Perdiste tres seguidas. ¿Qué haces con el tamaño?","Lo mantengo o lo bajo","Lo duplico para recuperar","Meto todo","Subir después de perder vacía cuentas."],
["Aceptas perder $100 y tu stop está 4% abajo. ¿Cuánto compras?","$2,500","$400","$10,000","100 entre 0.04."],
["Pones tu stop más lejos, del 5% al 10%. ¿Qué pasa con tu compra si arriesgas lo mismo?","Es la mitad de grande","Es el doble de grande","Queda igual","A más distancia, menos cantidad."]],
u11l1: [
["Con 10x y $200 tuyos, ¿cuánto mueves?","$2,000","$210","$20,000","200 por 10."],
["¿Qué es el margen?","Lo que pones tú","Lo que te prestan","Lo que ganas","Es tu parte, y lo primero que se pierde."],
["Con 5x, el precio baja 6%. ¿Cuánto baja lo que pusiste?","30%","6%","5%","6 por 5."],
["¿Cuánto margen necesitas para mover $3,000 con 3x?","$1,000","$300","$9,000","3,000 entre 3."]],
u11l2: [
["El funding es positivo y estás long. ¿Qué pasa?","Pagas","Recibes","Nada","Con funding positivo, los long pagan a los short."],
["¿A quién le pagas el funding?","A otros traders","A la plataforma","Al gobierno","No es la comisión de la plataforma."],
["Posición de $5,000 y 0.02% cada 8 horas. ¿Cuánto en un día?","$3","$1","$30","$1 cada vez, tres veces al día."],
["Mantienes un long 30 días pagando $3 diarios y ganas $70 por precio. ¿Cómo te fue?","Perdiste $20","Ganaste $70","Ganaste $160","70 menos 90 de funding."]],
u11l3: [
["¿Qué es una liquidación?","La plataforma cierra tu operación porque ya no alcanza tu margen","La plataforma te presta más dinero para que sigas abierto","Un descuento","Pierdes casi todo lo que pusiste."],
["¿Qué margen protege el resto de tu cuenta?","Aislado","Cruzado","Los dos igual","Solo arriesga lo que pusiste en esa operación."],
["¿Quién está más cerca de liquidarse?","Quien usa 25x","Quien usa 3x","Quien compró en spot","Con 25x basta un movimiento de cerca de 4%."],
["Vas a ser liquidado y piensas meter más margen. ¿Qué te preguntas primero?","¿Entraría hoy en esta operación?","¿Cuánto me falta para recuperar?","¿Tengo dinero de la renta?","Meter más a una mala operación la hace más cara."]],
u11l4: [
["Con 10x, ¿qué caída te deja sin margen, más o menos?","10%","1%","50%","1 entre 10."],
["Quieres aguantar una baja de 25%. ¿Qué apalancamiento es el máximo, más o menos?","4x","10x","25x","1 entre 0.25 es 4. Mejor usar menos."],
["Entraste a $2,000 con 5x en long. ¿Cerca de qué precio te liquidan?","$1,600","$1,990","$1,000","20% abajo de 2,000. El número exacto lo da la plataforma."],
["El activo se mueve 8% en un día normal. ¿Qué apalancamiento es una locura?","20x","2x","1x","Con 20x basta 5%: te liquidan en un día cualquiera."]],
u12l1: [
["¿Cuándo le va bien a un grid bot?","Cuando el precio va y viene en su rango","Cuando se desploma sin parar","Cuando sube sin parar","Compra abajo y vende arriba, una y otra vez."],
["El precio cae por debajo del rango. ¿Con qué te quedas?","Con lo que compró, ya más barato","Con la ganancia asegurada","Con pesos","Sigue siendo tuyo, pero vale menos."],
["El precio se duplicó y tu bot ganó 6%. ¿Qué habría sido mejor?","Solo tener la moneda","Un bot con más órdenes","Nada, 6% fue lo máximo","El bot vendió temprano. En subidas fuertes se queda corto."],
["Te venden un bot que “nunca pierde”. ¿Qué piensas?","Que mienten: todo bot tiene un mercado que le gana","Que es una tecnología nueva que ya venció al mercado","Que hay que probar con todo","Sin riesgo y con ganancia fija es señal de estafa."]],
u12l2: [
["¿Quién mueve el dinero de un vault?","Quien maneja la estrategia o un programa","Tú, cada día desde tu celular","El banco","Por eso importa saber quién es y qué hace."],
["¿Qué revisas antes de meter dinero?","Cuánto tarda el retiro y cuánto ha llegado a caer","Cuántas personas hay y si tiene chat de ayuda","Si tiene chat","Saber salir y conocer su peor momento."],
["Un vault ganó 40% y luego perdió 50%. Metiste $1,000 al inicio. ¿Cuánto tienes?","$700","$900","$1,400","1,000 → 1,400 → 700."],
["Un vault cobra 10% de la ganancia. Ganaste $500. ¿Cuánto te queda?","$450","$500","$50","Quien maneja se lleva 50."]],
u12l3: [
["¿Con qué te pagan en staking?","Con la misma cripto","Con pesos a tu banco","Con acciones","Si baja de precio, tu premio también vale menos."],
["¿El staking tiene seguro como un banco?","No","Sí, del IPAB","Sí, si es más de $1,000","No hay seguro de depósito."],
["50 monedas de $20 ganan 10% en monedas y el precio baja a $16. ¿Cuánto tienes?","$880","$1,100","$1,000","55 monedas por 16."],
["Necesitas ese dinero en tres días. ¿Qué revisas antes de hacer staking?","Cuánto tarda en liberarse","La recompensa más alta","Cuántas personas hay","Sacarlo puede tardar días o semanas."]],
u12l4: [
["¿Qué defines antes de copiar a alguien?","Cuánto asigno y en qué pérdida me detengo","Su foto de perfil y cuántos seguidores tiene","Nada, él sabe","Los límites los pones tú."],
["El trader arriesga 5% y tú asignaste $1,000. ¿Cuánto arriesgas?","$50","$5","$1,000","La copia es en proporción."],
["Un trader lleva 3 semanas ganando y otro 2 años con altas y bajas. ¿Quién te dice más?","El de 2 años","El de 3 semanas","Los dos igual","Tres semanas pueden ser suerte."],
["Copias a tres traders y los tres están long en Bitcoin. ¿Estás repartido?","No: es la misma apuesta tres veces","Sí, son tres personas distintas","Sí, si ganan","Revisa qué hacen, no cuántos son."]],
u14l1: [
["El precio cae 30%. ¿Qué riesgo es?","De mercado","De la app","De tu wallet","El precio se movió en tu contra."],
["Pierdes tu frase semilla. ¿Qué riesgo es?","De tu wallet","De mercado","De plataforma","Nadie puede recuperarla por ti."],
["Repartes tu cripto en dos plataformas. ¿Qué riesgo baja?","El de plataforma","El de mercado","Todos","Si una falla, no pierdes todo. El precio se mueve igual en las dos."],
["¿Cuál riesgo NO baja aunque tengas tu propia wallet?","El de mercado","El de que el exchange te congele","El de que quiebre el exchange","Guardar bien tu cripto no evita que baje de precio."]],
u14l2: [
["¿Qué es un rug pull?","Los creadores se van con el dinero","Una baja normal del mercado","Un error de red","El proyecto desaparece y la moneda queda en casi nada."],
["Te piden tu frase para “validar” tu wallet. ¿Qué es?","Una estafa","Seguridad","Un trámite anual","Nadie legítimo la pide jamás."],
["Una moneda nueva sube 900% y no deja vender. ¿Qué pasó?","Es una trampa: solo entra dinero","Hay demasiada gente comprando","Falta gas","Algunos contratos bloquean la venta a propósito."],
["Ya firmaste en un sitio falso. ¿Qué haces primero?","Paso lo que queda a una wallet nueva","Espero a que el sitio me contacte","Cambio mi foto de perfil","Actúa rápido. Luego quita los permisos que diste."]],
u14l4: [
["¿Qué buscas en los términos?","Comisión, retiro, riesgo y reclamación","El número de páginas y la fecha","Los dibujos","Con esas cuatro palabras llegas a lo importante."],
["Dice “podemos suspender los retiros sin aviso”. ¿Qué haces?","Decido si acepto ese riesgo y con cuánto","Nada, porque todas las empresas dicen eso","Meto más","Ya sabes que puede pasar: no metas dinero que necesites."],
["La empresa está en otro país y algo sale mal. ¿Qué dicen los términos que te importe?","Dónde y ante quién reclamas","Su horario de atención","Su historia","Reclamar en otro país puede ser casi imposible."],
["Cambiaron los términos y te mandan un correo. ¿Qué haces?","Reviso qué cambió, sobre todo comisiones y retiros","Lo borro","Acepto sin ver, porque ya soy cliente de años","Las reglas que aceptaste pueden ya no ser las mismas."]],
u15l1: [
["¿Qué regla es igual en bolsa y en cripto?","A más ganancia posible, más riesgo","Siempre se recupera lo perdido","No hay comisiones","Las reglas no cambian, solo la velocidad."],
["¿Qué cambia más en cripto?","Se mueve más rápido y nadie recupera tus llaves","Se vuelve ganancia segura si esperas un poco","No hay que repartir","Hay menos red de seguridad."],
["Olvidas la contraseña de tu banco y pierdes tu frase semilla el mismo día. ¿Qué recuperas?","El acceso al banco","Las dos cosas, con mi INE","Ninguna","El banco comprueba quién eres. La wallet no puede."],
["Tienes 60 años y 10 de ahorro para el retiro. ¿Cuánto a cripto?","Muy poco o nada","La mitad","Todo, para recuperar tiempo","Con poco tiempo, una caída fuerte no se recupera."]],
u15l2: [
["Vas a operar con el dinero de la renta. ¿Qué punto falla?","Fondos separados","El token","La red","Solo dinero que puedas perder."],
["Tienes 4 de 5 puntos de la lista. ¿Qué haces?","Espero hasta tener los 5","Entro, casi está completa","Entro con el doble","No hay prisa real. El punto que falta suele ser el que duele."],
["¿Cuál prueba hace falta antes de tu primer depósito grande?","Uno chico, ida y vuelta","Una captura de pantalla","Ninguna","Así revisas red, dirección y retiro de una vez."],
["Hiciste todo bien y aun así perdiste. ¿Qué significa?","Que decidir bien no asegura ganar cada vez","Que la lista no sirve y hay que cambiarla","Que hay que arriesgar más","Juzga tu decisión, no solo el resultado."]],
u15l3: [
["Entras porque tu grupo ya ganó. ¿Qué error es?","FOMO","Red equivocada","No leer","Compras por miedo a quedarte fuera."],
["Primera semana y ya usas 20x. ¿Qué error es?","Demasiado apalancamiento","Muy poca información del precio","Diversificar de más","Un 5% en contra te saca."],
["Dejas un perpetuo abierto dos meses y no entiendes por qué ganas menos. ¿Qué olvidaste?","El funding","La red","El beneficiario","Se cobra varias veces al día."],
["¿Qué hábito evita más errores?","Escribir por qué entro antes de entrar","Ver el precio cada minuto del día","Copiar al que más grita","Si no puedes explicarlo en dos líneas, no entres."]],
u15l4: [
["¿Qué te llevas del curso?","Un plan y saber cuándo decir que no","La garantía de ganar cada mes","La moneda ganadora","Nadie puede garantizar ganancias."],
["Quieres empezar en cripto. ¿Cuál es el primer paso?","Poco dinero, en spot","20x para aprender rápido","Pedir prestado","Se aprende con poco y sin deuda."],
["Tienes colchón, sin deudas caras y tu inversión de siempre. ¿Cuánto a cripto?","Una parte chica que aguante perder","Todo lo nuevo que vaya ahorrando","Lo del colchón","Si se va a cero, tu plan debe seguir de pie."],
["Tu primo quiere entrar mañana. ¿Qué le enseñas primero?","A tener colchón y reconocer estafas","A usar apalancamiento","A comprar lo que más subió este mes","Primero se protege, luego se crece."]]
};
if (typeof module !== "undefined") module.exports = { VUELTAS_2 };
