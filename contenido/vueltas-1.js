// Preguntas de las vueltas 2 (Practica) y 3 (Domina) de cada lección, unidades 1 a 7.
// Cuatro por lección: las dos primeras son de la vuelta 2 y las dos últimas de la 3.
// Formato: [pregunta, correcta, equivocada, equivocada, explicación]. La app mezcla las opciones.
const VUELTAS_1 = {
u1l1: [
["Tu abuelo guardó $20,000 en un cajón hace 8 años. ¿Qué pasó?","Compran menos cosas que antes","Compran lo mismo, siguen completos","Valen más por ser guardados","Los billetes son los mismos, pero los precios subieron."],
["El kilo de tortilla subió de $20 a $22. ¿Cuánto subió?","10%","2%","22%","Subió $2 sobre $20: eso es 10%."],
["Tu ahorro crece 4% al año y los precios suben 5%. ¿Cómo vas?","Pierdes un poco de poder de compra","Ganas 4% porque el número creció","Ganas 9%","Creces menos que los precios: pierdes cerca de 1% al año."],
["¿Cuál de estos dineros pierde menos con la inflación?","$10,000 en algo que rinde parecido a la inflación","$10,000 guardados en billetes en mi casa","$10,000 en una cuenta que paga 0%","Solo el que crece se acerca a los precios. Los otros dos se quedan quietos."]],
u1l5: [
["Te pagan hoy. ¿Qué apartas primero?","El ahorro, antes de gastar","Lo de las salidas","Nada: ahorro lo que sobre","Si esperas a que sobre, casi nunca sobra."],
["Ganas $14,000 y lo básico cuesta $9,500. ¿Cuánto queda para ahorro y gustos?","$4,500","$5,500","$3,500","14,000 − 9,500 = 4,500."],
["Tu presupuesto no cuadra: gastas $800 más de lo que ganas. ¿Qué revisas primero?","Los gustos y pagos que no usas","La renta: dejo de pagarla","Pido un préstamo de $800","Lo más fácil de ajustar son los gustos. Un préstamo solo mueve el problema."],
["Un mes te llega $9,000 y otro $13,000. ¿Con qué número haces tu presupuesto?","Con el mes bajo, $9,000","Con el mes alto, $13,000","Con lo que gane mi mejor amigo","Si alcanza en el mes bajo, alcanza siempre. Lo extra se vuelve ahorro."]],
u1l2: [
["Lo básico te cuesta $8,000 al mes. ¿Cuánto son 6 meses de colchón?","$48,000","$24,000","$80,000","8,000 × 6 = 48,000."],
["¿Dónde va tu fondo de emergencia?","En una cuenta segura de la que puedas sacar rápido","En acciones, para que crezca mientras no la uso","Prestado a un conocido","Se necesita completo y a la mano, no creciendo con riesgo."],
["Se descompuso tu carro y usaste $10,000 del colchón. ¿Qué sigue?","Volver a llenarlo antes de invertir más","Seguir invirtiendo igual que antes","Cerrar el fondo, ya cumplió","El colchón se repone: el próximo imprevisto no avisa."],
["Tienes colchón de 1 mes y una tarjeta que cobra 50%. ¿Qué haces con lo que te sobra?","Pagar la tarjeta y seguir juntando poco a poco","Meterlo a cripto","Esperar a tener 6 meses para pagar la tarjeta","Con un colchón chico listo, la deuda cara es lo que más te quita dinero."]],
u1l3: [
["¿Cuál deuda pagas primero?","La tarjeta al 60%","El crédito de la casa al 11%","El préstamo de tu mamá sin intereses","La que cobra más te quita más dinero cada mes."],
["Una app te presta $5,000 y pagas $7,000 en dos meses. ¿Qué es?","Deuda muy cara","Deuda barata","Un regalo","Pagas $2,000 por usar $5,000 dos meses: es carísimo."],
["Tienes $30,000. Debes $30,000 al 45% y te ofrecen una inversión que podría dar 12%. ¿Qué conviene?","Pagar la deuda","Invertir los $30,000","Pagar el mínimo e invertir lo demás","Pagar te ahorra 45% seguro. Lo otro es 12% y sin garantía."],
["¿Cuál deuda puede tener sentido?","Una para herramienta que te deja más de lo que cuesta","Una para una fiesta que pagarás en dos años","Una para pagar otra más cara cada mes","Si lo que compras produce más que los intereses, la deuda se paga sola."]],
u1l6: [
["¿Cuál cantidad pagas para que no te cobren intereses?","El pago para no generar intereses","El pago mínimo que marca el recibo","La mitad de la deuda","El mínimo solo evita la multa. Los intereses siguen."],
["Tu corte es el día 5. ¿Qué día compras para tener más tiempo de pagar?","El día 6","El día 4","El día 5 en la noche","Justo después del corte, la compra entra hasta el siguiente estado de cuenta."],
["Debes $8,000 al 48% anual. ¿Cuánto cobran de intereses en un mes, más o menos?","$320","$48","$3,840","48% entre 12 es 4% al mes. 4% de 8,000 son $320."],
["Te suben el límite de $20,000 a $60,000. ¿Qué cambió?","Puedes deber más, no tienes más dinero","Ahora tienes $40,000 más para gastar","Tu deuda bajó","El límite es dinero prestado, no tuyo."]],
u1l7: [
["Pagas todo a tiempo. ¿Cómo sales en el Buró?","Con buen historial","No apareces, solo salen los que deben","Como deudor","El Buró registra también a quienes pagan bien."],
["Ves en tu reporte un crédito que nunca pediste. ¿Qué haces?","Presento una aclaración","Lo pago para que se quite","Lo ignoro","Puede ser un error o que usaron tus datos. La aclaración es el camino."],
["Te ofrecen borrar tu historial por $3,000. ¿Qué es?","Un engaño: nadie puede borrar una deuda real","Un servicio del Buró para clientes puntuales","Una promoción del banco","Lo correcto se queda y lo equivocado se aclara gratis."],
["Quieres un crédito de casa en un año. ¿Qué ayuda más?","Pagar a tiempo todo lo que ya debo","Pedir cinco tarjetas nuevas a la vez","No revisar mi reporte","Los bancos miran si pagas puntual. Pedir muchos créditos seguidos da mala señal."]],
u1l8: [
["Vendes $5,000 y gastas $3,200 en material. ¿Cuánto ganaste?","$1,800","$5,000","$8,200","Ganancia es lo que queda: 5,000 − 3,200."],
["Vas a pedir aumento. ¿Qué llevas?","Lo que logré y lo que pagan en puestos iguales","La lista de mis deudas y mis gastos del mes","Una amenaza de irme hoy","Los resultados convencen más que la necesidad."],
["Ganas $900 con 15 horas de trabajo. ¿Cuánto es por hora?","$60","$90","$15","900 entre 15 son 60. Así comparas si vale tu tiempo."],
["Vendes 50 gelatinas a $15 y te cuestan $11 cada una. Subes el precio a $17 y vendes 45. ¿Te conviene?","Sí: ganas $270 en vez de $200","No: vendes menos y pierdes dinero","Es igual","50 × 4 = 200. 45 × 6 = 270. Vender menos puede dejar más."]],
u1l4: [
["Tu viaje es en 8 meses. ¿Dónde va ese dinero?","En algo seguro","En acciones de una empresa","En una moneda nueva","Con poca espera no hay tiempo de recuperarse de una baja."],
["¿Cuál meta aguanta más subidas y bajadas?","Retirarte en 28 años","La colegiatura de agosto","El enganche del próximo año","Entre más lejos, más tiempo hay para recuperarse."],
["Tu meta era a 10 años y ya solo faltan 2. ¿Qué haces?","Pasar poco a poco a algo más seguro","Arriesgar más para llegar antes","Nada, el plan nunca cambia","Al acercarse la fecha, importa más no perder que ganar."],
["Tienes $5,000 para la renta del mes y te ofrecen algo que “sube seguro” en una semana. ¿Entras?","No: ese dinero ya tiene fecha","Sí, una semana no cambia nada","Sí, con la mitad","El dinero de la renta no puede bajar ni un día."]],
u2l1: [
["¿Cuál oferta es más creíble?","Puede dar 9% al año o puede perder","30% al mes, garantizado","Duplicas en 90 días sin riesgo","Quien te dice que puedes perder está siendo honesto."],
["Un producto paga mucho más que los CETES. ¿Qué te preguntas?","¿Qué riesgo tiene de más?","¿Cómo meto todo hoy?","¿Quién más ya entró?","Si paga más, es por algo. Hay que saber por qué."],
["Dos fondos dieron 12% el año pasado. Uno llegó a caer 35% y el otro 10%. ¿Cuál tuvo más riesgo?","El que cayó 35%","El que cayó 10%","Son iguales, ganaron lo mismo","El resultado final no cuenta todo: también importa el camino."],
["Tu tía ya cobró dos veces de una inversión “garantizada”. ¿Qué demuestra?","Nada: las pirámides pagan al principio","Que es segura, porque ya pagó una vez","Que está registrada","Pagan a los primeros con dinero de los nuevos, hasta que se acaba."]],
u2l2: [
["Con la regla del 72, ¿en cuánto se duplica tu dinero al 6%?","12 años","6 años","72 años","72 entre 6 son 12."],
["Tienes $1,000 al 10% anual y no sacas nada. ¿Cuánto hay en 2 años?","$1,210","$1,200","$1,100","El segundo año ganas 10% sobre 1,100, no sobre 1,000."],
["¿Qué rompe el interés compuesto?","Sacar las ganancias cada año","Dejarlo quieto muchos años","Aportar cada mes","Si sacas las ganancias, dejan de ganar por ti."],
["Una deuda de $10,000 al 72% anual que no pagas, ¿en cuánto se duplica, más o menos?","En cerca de 1 año","En 7 años","Nunca se duplica","El mismo efecto juega en tu contra: 72 entre 72 es 1."]],
u2l3: [
["¿Cuál está mejor repartido?","Un fondo de 500 empresas y CETES","Tres bancos distintos","Todo en la empresa donde trabajo","Tres bancos caen juntos si le va mal al sector."],
["Tienes 10 acciones, todas de tecnología. ¿Estás diversificado?","Poco: pueden caer juntas","Sí, son 10","Sí, la tecnología siempre sube","No cuenta cuántas son, sino qué tan distintas son."],
["Una de tus 4 inversiones iguales cae 40% y las demás no se mueven. ¿Cuánto baja tu total?","10%","40%","4%","Es la cuarta parte de tu dinero: 40% entre 4."],
["¿Qué NO logra la diversificación?","Evitar que bajes cuando cae todo el mercado","Que una sola empresa no te deje sin dinero","Repartir el riesgo","Reparte el riesgo de cada empresa, pero no borra las caídas generales."]],
u2l4: [
["Tu fondo de 500 empresas bajó 12% y tu meta es a 20 años. ¿Qué haces?","Sigo con mi plan","Vendo antes de que baje más","Meto lo de la renta para aprovechar","Con 20 años por delante, una baja es parte del camino."],
["¿Cuándo una baja se vuelve pérdida de verdad?","Cuando vendes","Cuando lo ves en rojo","Al final del día","Mientras no vendas, el precio puede cambiar para bien o para mal."],
["Tienes acciones de una sola empresa que cayó 60% y está por cerrar. ¿Esperar es paciencia?","No: puede no recuperarse nunca","Sí, todo regresa con el tiempo","Sí, si espero 20 años","Un fondo amplio suele recuperarse. Una sola empresa puede desaparecer."],
["Algo baja 20%: de $100 a $80. ¿Cuánto tiene que subir para volver a $100?","25%","20%","80%","Son $20 sobre $80: 25%. Recuperarse cuesta más que caer."]],
u19l1: [
["Una financiera chica te paga más que tu banco. ¿Qué revisas primero?","Que esté autorizada y cuánto cubre su seguro","Los colores de su app","Cuántos amigos la usan y qué colores tiene","Autorización y seguro te dicen qué pasa si le va mal."],
["Compras CETES. ¿Qué estás haciendo?","Prestarle al gobierno","Acciones de un banco","Un seguro","Le prestas y te regresa tu dinero con intereses."],
["Tienes $400,000 en una SOFIPO que cubre unos $220,000. ¿Qué haces?","Muevo lo que pasa del límite a otro lugar","Lo dejo, a los bancos nunca les pasa nada","Meto más para ganar más","Lo que pasa del límite no está protegido."],
["Una app paga 15% “por 3 meses” y luego 4%. ¿Qué es lo importante?","Lo que paga después de la promoción","Solo el 15%","Que tenga regalo de bienvenida","La promoción se acaba. Compara con la tasa que se queda."]],
u19l2: [
["Te llega un código por mensaje y te llaman para pedírtelo. ¿Qué haces?","No lo doy y cuelgo","Lo doy si saben mi nombre","Lo doy si suena urgente","El código autoriza movimientos. El banco nunca lo pide."],
["¿A qué número llamas para revisar un cargo raro?","Al que viene atrás de mi tarjeta","Al que me mandaron por mensaje","Al que me llamó","El del mensaje puede ser del mismo ladrón."],
["Tu “hijo” escribe desde otro número: chocó y necesita $6,000 ya. ¿Qué haces?","Le marco a su número de siempre","Deposito y luego pregunto","Le pido una foto del choque","La prisa es la trampa. Una llamada lo aclara; una foto se falsifica."],
["Ya diste tu código por error. ¿Qué haces primero?","Llamar al banco para bloquear todo","Esperar a ver si pasa algo raro","Borrar el mensaje","Cada minuto cuenta: bloquea y luego levanta el reporte."]],
u19l3: [
["¿Qué cubres primero?","Una operación cara","La pantalla del celular","Un viaje cancelado","Se asegura lo que te dejaría en la calle, no lo que solo molesta."],
["¿Qué es el deducible?","Lo que pagas tú antes de que pague el seguro","Lo que te regresan cada año si no lo usas","El precio del seguro","Entre más alto el deducible, más barato suele ser el seguro."],
["Cuenta de $100,000, deducible de $20,000 y coaseguro de 10%. ¿Cuánto pagas tú?","$28,000","$20,000","$10,000","20,000 más 10% de los 80,000 que quedan: 28,000."],
["Tienes 24 años, vives con tus papás y nadie depende de ti. ¿Qué seguro puede esperar?","El de vida","El de gastos médicos","El de daños a otros con tu auto","El de vida cuida a quienes dependen de tu sueldo."]],
u19l4: [
["¿Qué logra poner un beneficiario?","Que tu familia cobre más fácil","Que tu cuenta gane más intereses","Que nadie vea tu saldo","Sin beneficiario puede hacer falta un juicio."],
["Abriste tres cuentas en bancos distintos. ¿Dónde pones beneficiario?","En las tres","Solo en la que tiene más","En ninguna, basta con decirlo en casa","Cada cuenta lleva el suyo. Decirlo no cuenta como trámite."],
["Te divorciaste hace dos años. ¿Qué revisas hoy?","Quién aparece como beneficiario en mis cuentas","Mi límite de crédito y mi fecha de corte","El color de mi tarjeta","Si no lo cambiaste, sigue el que pusiste antes."],
["Tu papá no sabe si su Afore tiene beneficiario. ¿Qué le ayudas a hacer?","Preguntar en su Afore y registrarlo","Sacar todo el dinero en efectivo","Esperar a que se jubile","Es gratis, y evita meses de trámite después."]],
u3l1: [
["Necesitas tu dinero en un mes. ¿Qué plazo de CETES eliges?","28 días","182 días","Cerca de un año","El plazo debe terminar antes de que lo necesites."],
["¿Con cuánto puedes empezar en cetesdirecto?","Desde $100","Desde $10,000","Desde $100,000","Puedes empezar con muy poco para conocerlo."],
["$12,000 en CETES al 7% anual por un año. ¿Cuánto ganas, antes de impuestos?","Cerca de $840","Cerca de $84","Cerca de $7,000","7% de 12,000 son 840."],
["Los CETES pagan 7% y los precios suben 4%. ¿Cuánto creces de verdad?","Cerca de 3%","11%","7%","Lo real es lo que le ganas a los precios: 7 menos 4."]],
u3l2: [
["¿Qué compras con un fondo del S&P 500?","Un pedacito de 500 empresas","La mejor empresa del año","Un préstamo al gobierno","Compras toda la canasta de una vez."],
["Una de las 500 empresas de tu fondo quiebra. ¿Qué te pasa?","Baja muy poco","Pierdes todo","Nada puede bajar en un fondo","Es una parte chiquita de la canasta."],
["Todo el mercado cae 25%. ¿Y tu fondo indexado?","También cae cerca de 25%","No se mueve","Sube, porque está repartido","El fondo copia al mercado, para arriba y para abajo."],
["Dos fondos copian lo mismo. ¿Qué comparas para elegir?","Lo que cobran al año","El que tenga mejor nombre","El que subió más ayer","Si tienen lo mismo adentro, la diferencia es lo que te cobran."]],
u3l3: [
["Te encanta una marca de tenis. ¿Basta para comprar sus acciones?","No, hay que ver si la empresa gana dinero","Sí, si a todos mis amigos les gusta","Sí, si está de moda","Un buen producto no siempre es un buen negocio ni un buen precio."],
["Quieres probar con una sola empresa. ¿Cuánto le pones?","Una parte chica","Todo mi ahorro","Lo de mi colchón","Si le va mal, no compromete tu plan."],
["Compraste $4,000 de una acción y baja 30%. ¿Cuánto vale?","$2,800","$3,700","$1,200","30% de 4,000 son 1,200. Quedan 2,800."],
["La acción de una empresa cayó 50%. ¿Está “barata”?","No por eso: puede haber caído con razón","Sí, está a mitad de precio y es una ganga","Sí, siempre rebota","Hay que saber por qué cayó. Puede seguir bajando."]],
u3l6: [
["¿Quién te paga un dividendo?","Una empresa, con parte de su ganancia","El gobierno, por ahorrar en tu cuenta","El banco, por usar la tarjeta","Reparten parte de lo que ganaron entre sus dueños."],
["¿Qué te permite una FIBRA?","Invertir en inmuebles con poco dinero","Comprar un departamento sin enganche","Tener un seguro de casa","Compras una parte chica de plazas, bodegas u oficinas."],
["Tu FIBRA repartió 6% y su precio bajó 9%. ¿Cómo te fue en el año?","Perdiste cerca de 3%","Ganaste cerca de 6%","Ganaste 15%","Se suman las dos cosas: 6 menos 9."],
["Una empresa paga dividendos altísimos. ¿Qué puede estar pasando?","Que su precio se desplomó","Que nunca puede bajar","Que el gobierno la respalda","Si el precio cae, el porcentaje se ve más grande. Puede ser alerta."]],
u3l4: [
["Rentas en $8,000 al mes y gastas $20,000 al año. ¿Cuánto te queda en el año?","$76,000","$96,000","$116,000","96,000 de renta menos 20,000 de gastos."],
["¿Qué es la plusvalía?","Lo que sube de valor la propiedad","La renta que cobras cada mes","El impuesto de la casa","Solo la cobras cuando vendes."],
["Necesitas dinero esta semana. ¿Qué es más difícil de vender?","Un departamento","Un fondo de bolsa","CETES que vencen mañana","Una propiedad puede tardar semanas o meses."],
["Un depa cuesta $1,000,000 y deja $60,000 limpios al año. ¿Cuánto rinde?","6%","60%","16%","60,000 entre 1,000,000. Así lo comparas con otras opciones."]],
u3l7: [
["Te vas a mudar de ciudad en un año. ¿Qué conviene más?","Rentar","Comprar","Comprar y vender en un año","Los gastos de comprar no se recuperan en un año."],
["Ganas $30,000 al mes. ¿Qué pago de casa no pasa del 30%?","$9,000","$12,000","$15,000","30% de 30,000 son 9,000."],
["Casa de $1,000,000: enganche de 20% y 7% de gastos. ¿Cuánto juntas antes?","$270,000","$200,000","$70,000","200,000 más 70,000."],
["¿Qué frase es cierta?","Rentar y comprar tienen costos distintos","Rentar siempre es tirar el dinero","Comprar siempre es negocio","Depende de cuánto te quedas, el precio y los gastos."]],
u3l5: [
["Tienes $50,000 invertidos. ¿Cuánto sería una parte razonable en cripto?","Entre $2,500 y $5,000","$40,000","Los $50,000","Entre 5% y 10%: si cae fuerte, tu plan sigue."],
["¿Qué va antes que cripto?","Tu colchón y tus deudas caras","Nada, entre antes mejor","Un préstamo para empezar","Con la base lista, una baja no te obliga a vender."],
["Tu 5% en cripto subió tanto que ya es 20% de todo. ¿Qué haces?","Vender una parte y volver a mi plan","Meter más, porque va ganando","Nada, ya es ganancia segura","Ahora arriesgas cuatro veces más de lo que decidiste."],
["Tu cripto era 10% de tu dinero y cae a la mitad. ¿Cuánto baja tu total?","5%","50%","10%","La mitad de 10% es 5%. Por eso importa el tamaño."]],
u4l1: [
["¿Dónde buscas gratis si una financiera está autorizada?","En el SIPRES de la CONDUSEF","En los comentarios de su página","En un anuncio","Es el registro oficial y no cuesta."],
["El nombre aparece en el registro, pero el teléfono es otro. ¿Qué piensas?","Pueden estar usando el nombre de una real","Es normal, las empresas cambian seguido","Que es más segura","Los clones copian el nombre. Usa el contacto del registro."],
["Ya comprobaste que está autorizada. ¿Con cuánto empiezas?","Con poco, para probar entrar y salir","Con todo mi ahorro, para que valga la pena","Con un préstamo","Prueba también retirar antes de meter más."],
["Que una casa de bolsa esté autorizada, ¿qué te garantiza?","Que la vigilan, no que vas a ganar","Que nunca vas a perder dinero","Que paga más que otras","La autorización cuida contra fraudes, no contra bajas del mercado."]],
u4l2: [
["Tienes $200,000 y te cobran 2% al año. ¿Cuánto es?","$4,000","$400","$2,000","2% de 200,000, cada año, ganes o pierdas."],
["Dos fondos iguales: uno cobra 0.2% y otro 1.5%. ¿Cuál eliges?","El de 0.2%","El de 1.5%, ha de ser mejor","Da igual","Con lo mismo adentro, lo barato te deja más."],
["Tu fondo ganó 8%, cobra 2% y los precios subieron 4%. ¿Cuánto creciste de verdad?","Cerca de 2%","8%","6%","8 menos 2 menos 4."],
["¿Por qué 1% al año pesa tanto en 30 años?","Porque también pierdes lo que ese 1% habría ganado","Porque el porcentaje va subiendo solo cada año","Porque se cobra solo al final","Es el interés compuesto en tu contra."]],
u4l3: [
["Aportas $1,000 cada mes y este mes bajó el precio. ¿Qué pasa?","Compras más con los mismos $1,000","Compras menos con los mismos $1,000","No deberías aportar","Con el precio bajo te tocan más pedacitos."],
["¿Qué ayuda más a aportar cada mes?","Dejarlo programado el día de pago","Acordarme yo solo cada mes","Esperar buenas noticias","Si es automático, no depende de tus ganas."],
["Compras a $10, $8 y $12, un título cada mes. ¿Cuál es tu costo promedio?","$10","$12","$8","30 entre 3 son 10."],
["¿Qué NO hace aportar cada mes?","Evitar que tu inversión baje","Quitarte la presión de adivinar","Crear el hábito","Suaviza el precio de compra, pero el mercado puede bajar."]],
u4l4: [
["Tu plan es 60% bolsa y 40% CETES. Hoy estás en 75/25. ¿Qué haces?","Vender algo de bolsa y pasar a CETES","Comprar más bolsa, porque va subiendo","Vender todo","Regresas al riesgo que tú decidiste."],
["¿Cada cuánto tiene sentido revisar tu mezcla?","Una o dos veces al año","Cada hora, por si acaso","Nunca","Revisar de más lleva a mover de más y pagar comisiones."],
["La bolsa cayó y ahora estás en 45/55, con plan de 60/40. ¿Qué toca?","Comprar algo de bolsa","Vender la bolsa que queda","Cambiar el plan por miedo","Rebalancear te hace comprar cuando está abajo."],
["No quieres vender y pagar impuestos. ¿De qué otra forma rebalanceas?","Mandando tus nuevas aportaciones a lo que se quedó atrás","Pidiendo prestado para comprar lo que falta","No hay otra forma","Con dinero nuevo puedes corregir sin vender."]],
u5l1: [
["¿Cuál frase es señal de estafa?","“Ganancia garantizada, solo hoy”","“Puedes perder dinero”","“Lee el contrato con calma”","Garantía más prisa es la combinación clásica."],
["Te pagan por meter a más personas. ¿Qué es?","Una pirámide","Un fondo de inversión","Un seguro","El dinero sale de los nuevos, no de un negocio."],
["Quieres retirar y te piden pagar $2,000 “para liberar tu dinero”. ¿Qué haces?","No pago: es parte del fraude","Pago, así recupero todo","Pago la mitad","Nunca hay que pagar para sacar lo tuyo. Pedirán más."],
["$10,000 al 15% mensual por un año serían unos $53,500. ¿Qué te dice?","Que es imposible de sostener","Que es una gran oportunidad","Que hay que entrar pronto","Nadie crece cinco veces al año, todos los años, sin riesgo."]],
u5l2: [
["Una moneda subió 200% y todos hablan de ella. ¿Qué sientes y qué haces?","FOMO: espero y reviso mi plan","Seguridad: meto todo ahora","Miedo: vendo mis CETES","Cuando todos hablan, mucho de la subida ya pasó."],
["Las noticias gritan “crisis”. ¿Qué te ayuda más?","Leer el plan que escribí con calma","Ver el precio cada 5 minutos","Preguntar en el grupo","Decidiste mejor cuando estabas tranquilo."],
["Compraste a $100 por moda, vendiste a $60 por miedo y hoy está en $90. ¿Qué te costó más?","Actuar por emoción dos veces","La comisión","No haber comprado más","Compraste caro y vendiste barato: FOMO y pánico juntos."],
["¿Qué regla frena el FOMO?","Esperar 48 horas antes de comprar algo de moda","Comprar rápido para no pensarlo demasiado","Seguir a más influencers","Si en dos días ya no te convence, era emoción."]],
u5l3: [
["Un video termina siempre en “inscríbete a mi curso”. ¿Qué vende?","Su curso","Buenas inversiones","Nada","Gana cuando tú pagas el curso, no cuando tú inviertes bien."],
["¿Qué prueba más que alguien sabe invertir?","Resultados completos, también los malos","Una foto con un coche muy caro","Un millón de seguidores","El coche puede ser rentado. Las pérdidas nadie las presume."],
["Te enseña una captura con +$50,000. ¿Qué falta?","Cuánto arriesgó y sus otras operaciones","Una foto más grande de esa ganancia","El nombre de su perro","Una ganancia sola no dice nada, y las capturas se falsifican."],
["Le pagan por recomendar una app y no lo dice. ¿Qué cambia?","Que su consejo puede ser un anuncio","Nada","Que la app es mejor que las demás","Si cobra por decirlo, pesa menos lo que opine."]],
u5l4: [
["Compraste a $100 y hoy vale $70. ¿Qué pregunta sirve?","¿Hoy lo compraría a $70?","¿Cuándo regresa a $100?","¿Quién tuvo la culpa?","El mercado no sabe a cuánto compraste."],
["“Antes $2,000, hoy $900”. ¿Qué te hace el $2,000?","Te ancla: hace ver barato el $900","Nada, es un dato sin efecto","Te da información real","Compara con lo que vale para ti, no con el número tachado."],
["Perder $500 te duele más de lo que te alegra ganar $500. ¿Qué error causa?","Aguantar lo que va mal con tal de no perder","Comprar de más en el súper cuando hay ofertas","Ahorrar demasiado","Se llama aversión a la pérdida."],
["Solo lees noticias que dicen que tu inversión va a subir. ¿Qué haces mejor?","Buscar a propósito razones en contra","Leer más opiniones iguales a la mía","Comprar más","Si solo buscas lo que te da la razón, no ves los riesgos."]],
u6l1: [
["Ganas $20,000 y usas 50/30/20. ¿Cuánto va a ahorro e inversión?","$4,000","$6,000","$10,000","20% de 20,000."],
["Debes una tarjeta al 50%. ¿Qué ajustas en tu regla?","Mando más a pagar la deuda","Mando más a gustos","Nada, 50/30/20 es fija","La regla es un punto de partida. La deuda cara va primero."],
["Lo básico se lleva 70% de tu sueldo. ¿Qué regla te sirve?","Una mía, como 70/15/15","Ninguna, no puedo ahorrar","50/30/20 a fuerza","Una regla que puedes cumplir vale más que una perfecta."],
["¿Cuál regla es más fácil de cumplir?","“El día 15 aparto $1,000”","“Voy a ahorrar más”","“Ahorro cuando pueda”","Con fecha y cantidad sabes si lo hiciste."]],
u6l2: [
["Vendes acciones y ganas $20,000. Si el impuesto es 10%, ¿cuánto es?","$2,000","$200","$20,000","Se cobra sobre la ganancia, no sobre todo lo vendido."],
["¿Quién suele descontar el impuesto en una cuenta de ahorro?","El banco, automáticamente","Nadie","Tú, cada semana en el SAT","Retiene una parte. Aun así, puede tocarte declarar."],
["Vendiste en $80,000 algo que compraste en $70,000. ¿Sobre cuánto va el impuesto?","$10,000","$80,000","$70,000","Solo cuenta la ganancia."],
["¿Qué guardas todo el año para no batallar?","Las constancias y comprobantes","Solo las ganancias grandes","Nada, el SAT ya sabe","Con papeles, declarar toma poco. Sin ellos, adivinas."]],
u6l3: [
["Tu Afore no te va a alcanzar. ¿Qué puedes hacer hoy?","Aportar un poco más cada mes","Esperar a los 60 para empezar","Sacarlo todo","Más años creciendo pesan más que aportar mucho al final."],
["¿Qué comparas entre Afores?","Lo que rinden después de comisiones","El color de su logo","La que tenga la oficina más cerca de mi casa","Lo que importa es cuánto te queda a ti."],
["Aportas $500 al mes extra desde los 30 y tu hermana $1,000 desde los 50. A los 65 y 7% anual, ¿quién junta más?","Tú, por el tiempo","Tu hermana, aporta el doble","Igual","Tú juntas cerca de $900,000; ella, unos $320,000."],
["Un desconocido ofrece “liberar” tu Afore rápido por una comisión. ¿Qué haces?","Digo que no y pregunto directo en mi Afore","Le doy mis datos para que lo haga más rápido","Le pago la mitad","Puedes perder dinero y semanas cotizadas. Los trámites son gratis."]],
u6l4: [
["¿Qué va primero?","Saber cuánto entra y cuánto sale","Comprar acciones de una empresa","Elegir una cripto","Sin presupuesto no sabes cuánto puedes apartar."],
["Tienes colchón y cero deudas caras. ¿Qué sigue?","Definir para cuándo quiero el dinero","Buscar lo que más subió","Pedir un préstamo para invertir","El plazo decide cuánto riesgo puedes tomar."],
["¿Cuál plan es mejor?","$1,000 cada mes a un fondo barato, 20 años","Cambiar cada mes a lo que está de moda","Esperar la caída perfecta","Lo aburrido y constante le gana a casi todo."],
["Te llega un bono de $20,000, debes $6,000 al 50% y tu colchón está a la mitad. ¿Qué haces?","Pago la deuda y lo demás al colchón","Todo a la bolsa, para que crezca","Un viaje y luego veo","Primero lo que te quita dinero, luego lo que te protege."]]
};
if (typeof module !== "undefined") module.exports = { VUELTAS_1 };
