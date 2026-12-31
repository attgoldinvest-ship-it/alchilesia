// Contenido de PRODUCCIÓN — Bloque 2: dinero digital y wallets.
// Fuentes de los casos reales: CBC News (Canadá 2022), NFCW y Cointelegraph (Nigeria), dlnews.com (e-CNY).
// El id de cada lección es fijo aunque cambie de unidad (ver src/data/temario.js).

const TEORIA_TM_B2_U7 = {
  "tm_u7l1": {
    "titulo": "Tu dinero ya es 90% digital aunque no lo veas",
    "contenedor": "clasico",
    "texto": [
      "Tu sueldo casi nunca llega en billetes. Llega como un número en la computadora de tu banco. Ya usas dinero digital todos los días.",
      "Cuando se cae la app, tu saldo sigue ahí, pero no puedes pagar. Dependes de que el sistema del banco funcione."
    ],
    "dato": "Casi todo tu dinero ya es un número en un sistema que no controlas tú.",
    "ejemplo": "Te depositan el sueldo, pagas la renta por transferencia y el súper con tarjeta. Moviste miles de pesos sin tocar un billete.",
    "error": "Creer que con cripto tu dinero se vuelve digital por primera vez. Ya lo era. Lo que cambia es quién controla ese número.",
    "contexto": "Todo este bloque gira en una pregunta: ¿quién controla tu dinero? El banco, el gobierno, una empresa o tú.",
    "haz": "Aparta en efectivo lo de dos días de gastos, por si se cae el sistema."
  },
  "tm_u7l2": {
    "titulo": "Los 4 tipos de dinero digital",
    "contenedor": "pareja",
    "texto": [
      "Hay cuatro tipos. El del banco: el número en tu app. La stablecoin: cripto que busca valer un dólar. La CBDC: dinero digital hecho por el banco central de un país. Y Bitcoin: no tiene dueño ni empresa detrás.",
      "Los cuatro son números en una pantalla. Lo que cambia es quién los controla y quién puede ponerles reglas."
    ],
    "dato": "Un vale de despensa solo sirve en ciertas tiendas. Algunos tipos de dinero digital también podrían traer reglas así.",
    "ejemplo": "Tienes $1,000 en cada tipo. El banco puede congelarlos si lo ordena un juez. La empresa de la stablecoin puede bloquear una cuenta. El banco central podría poner reglas de uso. En Bitcoin nadie puede hacerlo por sí solo.",
    "error": "Creer que son lo mismo porque todos son un número en la pantalla. Lo que cambia es quién puede detener tu dinero.",
    "contexto": "USDC y USDT son las stablecoins más conocidas. Detrás de cada una hay una empresa.",
    "haz": "Piensa dónde está tu dinero hoy y di cuál de los cuatro tipos es."
  },
  "tm_u7l3": {
    "titulo": "CBDC: cuando el gobierno hace su propia cripto",
    "contenedor": "caso",
    "texto": [
      "Una CBDC es dinero digital hecho por el banco central de un país. Nigeria tiene el eNaira desde 2021 y China usa el yuan digital. En México, Banxico ha hecho pruebas, sin fecha confirmada para lanzarlo.",
      "Lo bueno: pagos al instante. Lo delicado: se le pueden poner reglas, se puede ver en qué gastas y hasta podría caducar."
    ],
    "dato": "A un billete no le puedes poner fecha de caducidad. A un dinero digital del gobierno, sí.",
    "ejemplo": "China repartió yuanes digitales como apoyo y les puso fecha límite. Si no los gastabas a tiempo, dejaban de servir.",
    "error": "Creer que es igual que la app del banco. Aquí el dinero lo controla directamente el banco central, y puede traer reglas de uso.",
    "contexto": "Cada país lo hace distinto. Que China le ponga ciertas reglas no quiere decir que México haría lo mismo.",
    "haz": "Pregúntale a alguien qué haría si su dinero tuviera fecha de caducidad."
  },
  "tm_u7l4": {
    "titulo": "El riesgo de que todo sea digital y rastreable",
    "contenedor": "duelo",
    "altoRiesgo": true,
    "texto": [
      "Si todo tu dinero es digital, alguien puede congelarlo, ver en qué gastas o limitarte. Y sin efectivo no tienes plan B.",
      "Ya pasó. En 2022 Canadá congeló unas 210 cuentas ligadas a protestas, sin pedirle permiso a un juez. Ese año Nigeria limitó cuánto efectivo podías sacar, para empujar su moneda digital."
    ],
    "dato": "En los dos casos el dinero no desapareció. Solo que alguien más decidió que no lo podían usar.",
    "ejemplo": "Imagina tu cuenta congelada un viernes: ves tu saldo completo, pero no puedes pagar la renta ni el súper.",
    "error": "Pensar “a mí no me va a pasar”. También se congelan cuentas por errores o por revisiones del banco.",
    "contexto": "En Nigeria el límite en cajeros fue de unos 225 dólares por semana. En Canadá las cuentas sumaban unos 7.8 millones de dólares.",
    "haz": "Revisa si tienes una segunda forma de pagar si hoy bloquean tu cuenta."
  },
  "tm_u7l5": {
    "titulo": "Cómo no depender de un solo sistema",
    "contenedor": "orden",
    "texto": [
      "No dependas de un solo sistema. Ten algo en efectivo, algo en el banco y, si quieres, algo en una wallet que solo tú controlas. A eso último le dicen autocustodia.",
      "No es tener miedo. Es tener otra opción si una falla."
    ],
    "dato": "Tu frase semilla son las palabras que abren tu wallet. Quien las tiene, tiene el dinero.",
    "ejemplo": "Nora tiene $2,000 en casa, casi todo en su banco y un poquito en su wallet. Un día se cae la app del banco y paga la comida con efectivo.",
    "error": "Creer que repartir es ser desconfiado. Es lo mismo que no poner todos los huevos en una canasta.",
    "contexto": "No guardes mucho efectivo en casa: te lo pueden robar y pierde valor cada año. Con unos días de gastos basta.",
    "haz": "Escribe cuánto tendrías en efectivo, en banco y en tu wallet."
  },
  "tm_u7l6": {
    "titulo": "Wallets: tu wallet vs. tu cuenta en un exchange",
    "contenedor": "pareja",
    "texto": [
      "Un exchange es una empresa donde compras y vendes cripto. Si la dejas ahí, ellos la guardan por ti, como en una caja fuerte ajena.",
      "Una wallet es tuya: solo tú tienes la llave. Si el exchange cierra o te bloquea, lo que tienes en tu wallet no se afecta."
    ],
    "dato": "Tu wallet no guarda monedas adentro. Guarda la llave que prueba que son tuyas.",
    "ejemplo": "Tu cripto está anotada en una lista pública llamada blockchain. Tu llave te deja moverla. Si pierdes la llave, la cripto sigue anotada ahí, pero ya nadie puede usarla.",
    "error": "Creer que con abrir una wallet ya estás a salvo. Si guardas tus palabras en una foto, te la pueden vaciar.",
    "contexto": "En un exchange hay una empresa a la que puedes reclamar. En tu wallet, la única persona responsable eres tú.",
    "haz": "Si ya usas una app de cripto, busca si te dio una frase de 12 palabras. Si no, ellos tienen la llave."
  },
  "tm_u7l7": {
    "titulo": "Si no tienes la llave, no es tuyo",
    "contenedor": "duelo",
    "texto": [
      "La frase quiere decir: si no tienes las llaves, no son tus monedas. En una wallet tuya, tu cripto nunca pasa por las manos de una empresa.",
      "Es como tu coche. En el valet, alguien más tiene la llave. Si lo estacionas tú, la llave sigue en tu bolsa."
    ],
    "dato": "La app puede decir que el dinero es tuyo. Pero manda quien tiene la llave.",
    "ejemplo": "Varios exchanges han detenido los retiros en días de pánico. La gente veía su saldo en la pantalla y no podía sacarlo.",
    "error": "Creer que cualquier app de cripto es 'no custodia'. Muchas sí guardan tus fondos en sus propias cuentas. Antes de depositar, averigua quién tiene la llave.",
    "contexto": "La frase completa en inglés es “not your keys, not your coins”. La vas a ver mucho si lees sobre cripto.",
    "haz": "Explícale a alguien, en una frase, qué quiere decir 'no custodio'."
  },
  "tm_u7l9": {
    "titulo": "Práctica: abre tu propia wallet",
    "contenedor": "interaccion",
    "texto": [
      "Vas a abrir una wallet de verdad: MetaMask, Rabby u OneKey. Descárgala de su página oficial. Te va a dar 12 o 24 palabras: esa es tu frase semilla.",
      "Escríbelas en papel, en orden. Nunca en foto ni en la nube. Es la llave de tu caja fuerte: si la pierdes, ni la empresa que hizo la app puede abrirla."
    ],
    "dato": "Cualquiera que tenga esas palabras puede llevarse todo. Sin excepción.",
    "ejemplo": "Inés anota sus 12 palabras en papel y lo guarda lejos de su celular. Meses después pierde el celular. Instala la wallet en otro, escribe las palabras y recupera todo.",
    "error": "Tomarle captura “porque es más práctico”. Si entran a tu celular o a tu nube, entran a tu dinero.",
    "contexto": "Practica con la wallet vacía. Cuando ya sepas recuperarla con tus palabras, mete una cantidad chica.",
    "haz": "Escribe en papel dónde guardarías tu frase. Que no sea el celular ni la nube."
  },
  "tm_u7l10": {
    "titulo": "Práctica: abre una cuenta en un exchange",
    "contenedor": "interaccion",
    "texto": [
      "Ahora abre una cuenta en un exchange. Te piden correo y una identificación, igual que en un banco. A esa revisión le dicen KYC.",
      "Fíjate en algo: cuando deposites, tu dinero lo guarda la empresa, no tú."
    ],
    "dato": "KYC quiere decir “conoce a tu cliente”. Una wallet tuya nunca te pide identificación.",
    "ejemplo": "Subes tu INE y una foto de tu cara. Te aprueban y depositas $500. Ese dinero ya está en manos de la empresa hasta que lo saques.",
    "error": "Pensar que un exchange siempre es malo. Es más fácil y tiene a quién llamar. A cambio, ellos tienen la llave.",
    "contexto": "Antes de subir tu INE, revisa que la página sea la verdadera. Hay copias que solo quieren robarte tus datos.",
    "haz": "Antes de abrir una cuenta, busca la comisión de retiro. Es la que más se olvida."
  },
  "tm_u7l11": {
    "titulo": "Exchange, wallet o dinero del gobierno",
    "contenedor": "pareja",
    "texto": [
      "Tienes tres opciones. Un exchange, donde una empresa guarda tu cripto. Tu wallet, donde la guardas tú. Y una CBDC, dinero digital del gobierno.",
      "El exchange es como rentar amueblado. Tu wallet es tu propia casa. La CBDC es vivir donde el dueño puede cambiar las reglas."
    ],
    "dato": "No hay una mejor para todo. Exchange: para comprar fácil. Wallet: para guardar. Y tu banco sigue sirviendo para el diario.",
    "ejemplo": "Leo compra cripto en un exchange, pasa a su wallet lo que quiere guardar por años y paga el súper con su tarjeta. Usa cada cosa para lo que sirve.",
    "error": "Buscar una sola ganadora. Casi todos terminan usando dos o tres.",
    "contexto": "A los exchanges de empresas también les dicen CEX. En inglés quiere decir exchange centralizado.",
    "haz": "Decide dónde guardarías lo diario, lo que operas y lo de largo plazo."
  }
};

const PREGUNTAS_TM_B2_U7 = {
  "tm_u7l1": [
    {
      "tipo": "case",
      "ctx": "Es domingo, se cayó la app de tu banco y necesitas gasolina.",
      "q": "¿Qué te habría ayudado?",
      "opciones": [
        "Tener más saldo en esa cuenta",
        "Tener un poco de efectivo",
        "Otra contraseña",
        "Nada, no hay forma"
      ],
      "correcta": 1,
      "expl": "Tu saldo está completo, pero no puedes usarlo. Un respaldo resuelve el rato."
    },
    {
      "tipo": "mcq",
      "q": "Se cae la app de tu banco un rato y no puedes pagar nada, aunque tienes saldo de sobra. ¿Qué significa esto?",
      "opciones": [
        "Perdiste tu dinero",
        "El dinero sigue ahí, pero depende de que el sistema funcione",
        "El banco te lo robó",
        "Nunca deberías tener dinero en un banco"
      ],
      "correcta": 1,
      "expl": "No desapareció. Por eso ayuda traer algo de efectivo."
    },
    {
      "tipo": "case",
      "ctx": "Tienes $20,000 en un solo banco.",
      "q": "¿Qué cambio pequeño te protege de una falla?",
      "opciones": [
        "Pasar todo a efectivo",
        "Sacar un crédito",
        "Dejar algo en efectivo y algo en otro banco",
        "Revisar la app más seguido"
      ],
      "correcta": 2,
      "expl": "No se trata de desconfiar, sino de no depender de un solo sistema."
    }
  ],
  "tm_u7l2": [
    {
      "tipo": "match",
      "q": "Relaciona cada tipo de dinero digital con su definición correcta:",
      "pares": [
        {
          "izq": "Bancario",
          "der": "Número en tu app de BBVA/Santander, controlado por el banco"
        },
        {
          "izq": "Stablecoin",
          "der": "Cripto que busca valer siempre ~$1 dólar (ej. USDT/USDC)"
        },
        {
          "izq": "CBDC",
          "der": "Peso digital emitido directo por el banco central"
        },
        {
          "izq": "Bitcoin",
          "der": "Descentralizado, sin dueño ni emisor único"
        }
      ],
      "opciones": [
        "Bancario→banco, Stablecoin→~$1 dólar, CBDC→banco central, Bitcoin→descentralizado",
        "Bancario y Bitcoin son controlados por el mismo banco central",
        "CBDC es descentralizada, igual que Bitcoin",
        "Los 4 tipos son exactamente lo mismo, solo cambia el nombre"
      ],
      "correcta": 0,
      "expl": "Los cuatro son un número en la pantalla. Cambia quién los controla y si les pueden poner reglas."
    },
    {
      "tipo": "case",
      "ctx": "Tienes un número en la app de tu banco.",
      "q": "Si el banco cierra tu cuenta, ¿quién decide qué pasa con ese dinero?",
      "opciones": [
        "Yo solo, con mi llave",
        "Nadie",
        "Los mineros de Bitcoin",
        "El banco y las autoridades"
      ],
      "correcta": 3,
      "expl": "Es dinero controlado por una institución. Tiene seguros, pero también reglas."
    },
    {
      "tipo": "case",
      "ctx": "Un conocido dice que guarda 'dólares digitales' que no cambian de precio.",
      "q": "¿De qué tipo habla probablemente?",
      "opciones": [
        "De una stablecoin",
        "De Bitcoin",
        "De una CBDC mexicana",
        "De una acción"
      ],
      "correcta": 0,
      "expl": "Busca valer un dólar. Pregunta siempre qué empresa la respalda."
    }
  ],
  "tm_u7l3": [
    {
      "tipo": "case",
      "q": "Un amigo te dice que una CBDC 'es exactamente lo mismo que tener tu dinero en el banco de siempre'. ¿Qué es en realidad una CBDC?",
      "opciones": [
        "Una cripto sin dueño",
        "Una moneda digital emitida y controlada directo por el banco central de un país",
        "Un tipo de stablecoin privada",
        "Un exchange centralizado"
      ],
      "correcta": 1,
      "expl": "La hace y la controla directamente el banco central de un país."
    },
    {
      "tipo": "case",
      "ctx": "Un país reparte ayuda en dinero digital del banco central que solo sirve para comida y vence en 60 días.",
      "q": "¿Qué muestra este caso?",
      "opciones": [
        "Que es igual a los billetes",
        "Que ese dinero puede llevar reglas de uso",
        "Que es Bitcoin",
        "Que nadie lo controla"
      ],
      "correcta": 1,
      "expl": "Tiene ventajas, como llegar rápido, y un costo: alguien decide cómo lo gastas."
    },
    {
      "tipo": "case",
      "q": "Alguien afirma que 'Banxico ya lanzó su peso digital al público, con fecha confirmada'. ¿Qué le respondes con lo que sabes?",
      "opciones": [
        "Es correcto, ya está disponible para todos",
        "Falso — Banxico ha hecho pruebas piloto, sin fecha pública confirmada de lanzamiento",
        "Solo está disponible en el norte del país",
        "Se lanzó hace más de 5 años"
      ],
      "correcta": 1,
      "expl": "Banxico ha hecho pruebas piloto (vía un proyecto del BIS), pero no hay fecha pública confirmada de lanzamiento al público general."
    }
  ],
  "tm_u7l4": [
    {
      "tipo": "duelo",
      "q": "¿Cuál de estos dos casos reales muestra el riesgo de que TODO tu dinero sea digital y rastreable?",
      "opciones": [
        "En 2022, Canadá congeló ~210 cuentas bancarias (~$7.8M USD) ligadas a protestas, sin orden judicial previa",
        "En 2022, un banco mexicano subió sus comisiones por transferencia SPEI"
      ],
      "correcta": 0,
      "expl": "El caso de Canadá 2022 (Ley de Emergencias) es el ejemplo real de congelamiento masivo de cuentas sin ese trámite previo — una comisión más alta no es lo mismo que perder acceso a tu dinero."
    },
    {
      "tipo": "duelo",
      "q": "¿Por qué Nigeria limitó los retiros de efectivo en cajeros a ~$225 USD/semana en 2022?",
      "opciones": [
        "Para forzar la adopción del eNaira (su CBDC)",
        "Para combatir la inflación"
      ],
      "correcta": 0,
      "expl": "Fue una medida explícita del banco central para empujar a la gente a usar el eNaira en lugar de efectivo."
    },
    {
      "tipo": "case",
      "ctx": "Todo tu dinero está en una cuenta y la bloquean por error una semana.",
      "q": "¿Qué tan preparado estás si…?",
      "opciones": [
        "Tengo más dinero en esa misma cuenta",
        "Tengo buena relación con el gerente",
        "Tengo efectivo y otra cuenta para dos semanas",
        "Tengo la app en dos celulares"
      ],
      "correcta": 2,
      "expl": "El respaldo solo sirve si está en otro lugar."
    }
  ],
  "tm_u7l5": [
    {
      "tipo": "order",
      "q": "Ordena de lo más rápido de usar a lo que más control te da:",
      "pasos": [
        "Efectivo a la mano",
        "Dinero en el banco",
        "Autocustodia (wallet propia)"
      ],
      "opciones": [
        "Efectivo → Banco → Autocustodia",
        "Autocustodia → Banco → Efectivo",
        "Banco → Autocustodia → Efectivo",
        "Autocustodia → Efectivo → Banco"
      ],
      "correcta": 0,
      "expl": "El efectivo lo usas ya. El banco es cómodo, pero depende de otros. En tu wallet mandas tú, y también respondes tú."
    },
    {
      "tipo": "case",
      "ctx": "Tienes $30,000 y quieres no depender de un solo sistema.",
      "q": "¿Qué reparto tiene sentido para empezar?",
      "opciones": [
        "Todo en mi wallet nueva",
        "Todo en efectivo en casa",
        "Todo en un exchange",
        "Un poco en efectivo, la mayoría en el banco y una parte chica en mi wallet"
      ],
      "correcta": 3,
      "expl": "Lo que usas diario debe ser fácil de usar. La wallet se empieza con poco, mientras aprendes."
    },
    {
      "tipo": "case",
      "ctx": "Vas a guardar dinero tú mismo en una wallet.",
      "q": "¿Qué responsabilidad nueva tienes?",
      "opciones": [
        "Cuidar mi frase: nadie puede recuperarla",
        "Ninguna, es como el banco",
        "Pagar una mensualidad",
        "Avisarle al banco"
      ],
      "correcta": 0,
      "expl": "Ganas control y pierdes el 'olvidé mi contraseña'."
    }
  ],
  "tm_u7l6": [
    {
      "tipo": "match",
      "q": "¿Quién tiene la llave en cada caso?",
      "pares": [
        {
          "izq": "Tu wallet propia",
          "der": "Tú tienes la llave — nadie más puede moverla sin tu permiso"
        },
        {
          "izq": "Tu cuenta en un exchange",
          "der": "La plataforma tiene la llave — tu dinero depende de que te lo devuelvan"
        },
        {
          "izq": "Exchange que cierra o te bloquea",
          "der": "Tu dinero puede quedar atorado ahí"
        },
        {
          "izq": "Wallet que es tuya de verdad",
          "der": "Nadie más tiene la llave, pase lo que pase con terceros"
        }
      ],
      "opciones": [
        "Wallet=tu llave, Exchange=llave de la plataforma",
        "Ambas dan exactamente el mismo control",
        "El exchange siempre es más seguro que tu wallet",
        "No hay ninguna diferencia real"
      ],
      "correcta": 0,
      "expl": "Tu wallet es tuya de verdad; en un exchange, tu dinero depende de que la plataforma te lo devuelva."
    },
    {
      "tipo": "case",
      "ctx": "El exchange donde tienes $8,000 anuncia que detiene los retiros.",
      "q": "¿Qué puedes hacer en ese momento?",
      "opciones": [
        "Sacarlo con mi frase semilla",
        "Casi nada, porque ellos tienen la llave",
        "Pedirle al IPAB",
        "Mandarlo desde mi wallet"
      ],
      "correcta": 1,
      "expl": "Por eso en un exchange se deja solo lo que vas a usar pronto."
    },
    {
      "tipo": "case",
      "ctx": "Eres nuevo, quieres $500 de Bitcoin y te da miedo perder una frase de 12 palabras.",
      "q": "¿Qué es razonable para empezar?",
      "opciones": [
        "Mandarle los $500 a un amigo",
        "Guardar la frase en una foto",
        "Un exchange autorizado, sabiendo que ellos lo guardan",
        "Comprar y no anotar nada"
      ],
      "correcta": 2,
      "expl": "Con poco dinero, la comodidad puede valer la pena. Si crece, pasas a tu propia wallet."
    }
  ],
  "tm_u7l7": [
    {
      "tipo": "duelo",
      "q": "¿Cuál de estas dos definiciones describe 'no custodio'?",
      "opciones": [
        "Tus fondos nunca pasan por las manos de la plataforma — quedan en tu cuenta todo el tiempo",
        "La plataforma guarda tus fondos en su cuenta y te los presta cuando los pides"
      ],
      "correcta": 0,
      "expl": "Tus fondos están en TU cuenta todo el tiempo — la plataforma nunca los tiene en la suya."
    },
    {
      "tipo": "duelo",
      "q": "¿Cuál de estas dos opciones se parece más a 'no custodio'?",
      "opciones": [
        "Manejar tú mismo tu coche hasta el cajón",
        "Dejar tu coche con un valet"
      ],
      "correcta": 0,
      "expl": "Si lo manejas tú, nadie más tiene la llave. Igual que en tu propia wallet."
    },
    {
      "tipo": "duelo",
      "q": "Una app dice 'tus fondos son tuyos', pero no te da ninguna llave ni frase. ¿Quién controla el dinero?",
      "opciones": [
        "Yo",
        "La app"
      ],
      "correcta": 1,
      "expl": "Lo que cuenta es quién tiene la llave, no lo que dice el anuncio."
    }
  ],
  "tm_u7l9": [
    {
      "tipo": "case",
      "q": "Alguien te pregunta a quién le puede dar su frase semilla. ¿Qué le dices?",
      "opciones": [
        "A nadie, nunca — ni a 'soporte técnico'",
        "Solo a alguien de mucha confianza",
        "A la plataforma, para que la respalde",
        "Depende de cuánto confíe en esa persona"
      ],
      "correcta": 0,
      "expl": "Quien tenga esas palabras puede llevarse todo."
    },
    {
      "tipo": "case",
      "q": "Terminaste de generar tu frase semilla en tu wallet nueva. ¿Dónde la guardas?",
      "opciones": [
        "En una nota en tu celular",
        "En una foto en la nube",
        "Escrita a mano, en un lugar físico seguro",
        "En un mensaje de WhatsApp a ti mismo"
      ],
      "correcta": 2,
      "expl": "Físico y offline. Foto, nube o mensaje la exponen a que alguien más la copie sin que te des cuenta."
    },
    {
      "tipo": "case",
      "q": "Perdiste tu frase semilla y tu celular. ¿Cómo recuperas tu wallet?",
      "opciones": [
        "Me mandan un correo para cambiar la contraseña",
        "No se puede: la frase era la única llave",
        "Soporte técnico me da otra",
        "Con mi contraseña de siempre"
      ],
      "correcta": 1,
      "expl": "No hay “olvidé mi contraseña”. Por eso se guarda en papel, en un lugar seguro."
    }
  ],
  "tm_u7l10": [
    {
      "tipo": "case",
      "q": "Te registras en un exchange y te piden tu identificación. ¿Para qué es?",
      "opciones": [
        "Es un error de la app",
        "Para comprobar quién soy, como en un banco",
        "Para vender mis datos",
        "También me la pide mi propia wallet"
      ],
      "correcta": 1,
      "expl": "Se llama KYC y la ley se lo exige a estas empresas. Una wallet tuya no te la pide."
    },
    {
      "tipo": "case",
      "q": "Ya depositaste en un exchange. ¿Quién guarda tu dinero?",
      "opciones": [
        "Yo, en mi propia wallet",
        "La empresa del exchange",
        "Nadie, hasta que lo saque",
        "Se reparte solo entre varias wallets mías"
      ],
      "correcta": 1,
      "expl": "Lo guarda la empresa. Es la gran diferencia con una wallet tuya."
    },
    {
      "tipo": "case",
      "q": "Tu exchange avisa “pausa de retiros” justo cuando querías sacar tu dinero. ¿Por qué puede pasar?",
      "opciones": [
        "Es imposible, nunca pasa",
        "Porque el dinero lo guardan ellos, no yo",
        "Porque perdí mi wallet",
        "Porque no pagué comisión"
      ],
      "correcta": 1,
      "expl": "Dependes de que la empresa te lo entregue. Ese es el riesgo de que otro lo guarde."
    }
  ],
  "tm_u7l11": [
    {
      "tipo": "match",
      "q": "¿Qué distingue a cada una?",
      "pares": [
        {
          "izq": "CEX (exchange centralizado)",
          "der": "Confías en la empresa; puede congelar o bloquear tu cuenta"
        },
        {
          "izq": "Wallet propia",
          "der": "Tú controlas todo; nadie más puede congelarla sin tu llave"
        },
        {
          "izq": "CBDC",
          "der": "El banco central puede, en teoría, programar y rastrear cómo la gastas"
        }
      ],
      "opciones": [
        "CEX=confías en la empresa, Wallet=controlas tú, CBDC=controla el emisor",
        "Las 3 dan exactamente el mismo control",
        "CBDC da más control a ti que una wallet propia",
        "Ninguna de las 3 tiene control real sobre el dinero"
      ],
      "correcta": 0,
      "expl": "Exchange para comprar fácil. Wallet para guardar. En el dinero del gobierno es donde menos decides tú."
    },
    {
      "tipo": "case",
      "ctx": "Repaso de la unidad. Tienes tres dineros: el del súper, el que operas cada semana y el que guardas a 10 años.",
      "q": "¿Dónde va cada uno?",
      "opciones": [
        "Banco, exchange y wallet propia",
        "Todo en el exchange",
        "Wallet propia, banco y exchange",
        "Todo en efectivo"
      ],
      "correcta": 0,
      "expl": "Lo diario en lo fácil, lo que mueves en el exchange y lo que no quieres que nadie toque en tu wallet."
    }
  ]
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = { TEORIA_TM_B2_U7, PREGUNTAS_TM_B2_U7 };
}
