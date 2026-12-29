// Готовый банк. Строка темы: термин (ru|kk|en) | описание (ru|kk|en).
// Строка с «?» в начале: открытый вопрос (ru|kk|en) | ответ (ru|kk|en).
// Описания внутри одной темы не должны подходить к двум терминам сразу.
const BANK = [
{subject:"Естествознание",id:"nature",grades:[2,4],name:["Живая и неживая природа","Тірі және өлі табиғат","Living and non-living nature"],rows:`
травоядные|шөпқоректілер|herbivores|животные, которые едят только растения|тек өсімдікпен қоректенетін жануарлар|animals that eat only plants
хищники|жыртқыштар|predators|животные, которые охотятся на других животных|басқа жануарларды аулайтын жануарлар|animals that hunt other animals
корень|тамыр|root|часть растения, которая впитывает воду из почвы|өсімдіктің топырақтан су сіңіретін бөлігі|the part of a plant that takes in water from the soil
стебель|сабақ|stem|часть растения, которая держит листья и цветки|өсімдіктің жапырақтар мен гүлдерді ұстап тұратын бөлігі|the part of a plant that holds up leaves and flowers
семя|тұқым|seed|из него вырастает новое растение|одан жаңа өсімдік өсіп шығады|a new plant grows from it
насекомые|жәндіктер|insects|животные, у которых шесть ног|алты аяғы бар жануарлар|animals that have six legs
рыбы|балықтар|fish|животные, которые живут в воде и дышат жабрами|суда тіршілік ететін және желбезекпен тыныс алатын жануарлар|animals that live in water and breathe with gills
термометр|термометр|thermometer|прибор для измерения температуры|температураны өлшейтін құрал|a device for measuring temperature
?Что нужно растению, чтобы расти?|Өсімдік өсуі үшін не қажет?|What does a plant need to grow?|Свет, вода, воздух и тепло.|Жарық, су, ауа және жылу.|Light, water, air and warmth.
?Чем живая природа отличается от неживой?|Тірі табиғаттың өлі табиғаттан айырмашылығы неде?|How is living nature different from non-living nature?|Живые организмы дышат, питаются, растут и размножаются.|Тірі ағзалар тыныс алады, қоректенеді, өседі және көбейеді.|Living things breathe, feed, grow and reproduce.`},
{subject:"Естествознание",id:"solar",grades:[4,6],name:["Солнечная система","Күн жүйесі","The Solar System"],rows:`
Солнце|Күн|the Sun|звезда в центре нашей планетной системы|біздің планеталар жүйесінің ортасындағы жұлдыз|the star at the centre of our planetary system
Меркурий|Меркурий|Mercury|самая маленькая планета, ближайшая к нашей звезде|жұлдызымызға ең жақын, ең кішкентай планета|the smallest planet, closest to our star
Венера|Шолпан|Venus|самая горячая планета|ең ыстық планета|the hottest planet
Земля|Жер|the Earth|планета, на которой есть жизнь|тіршілік бар планета|the planet that has life
Марс|Марс|Mars|планета, которую называют красной|қызыл деп аталатын планета|the planet called the red one
Юпитер|Юпитер|Jupiter|самая большая планета|ең үлкен планета|the largest planet
Нептун|Нептун|Neptune|самая далёкая от нашей звезды планета|жұлдызымыздан ең алыс планета|the planet farthest from our star
Луна|Ай|the Moon|естественный спутник нашей планеты|планетамыздың табиғи серігі|the natural satellite of our planet
?Почему на Земле день сменяется ночью?|Жерде күн мен түн неліктен алмасады?|Why does day change to night on Earth?|Земля вращается вокруг своей оси и поворачивается к Солнцу то одной, то другой стороной.|Жер өз осінен айналып, Күнге бірде бір жағымен, бірде екінші жағымен бұрылады.|The Earth rotates on its axis, so different sides face the Sun in turn.
?Почему Луна светит, хотя она не звезда?|Ай жұлдыз болмаса да, неліктен жарық көрінеді?|Why does the Moon shine although it is not a star?|Она отражает свет Солнца.|Ол Күн сәулесін шағылыстырады.|It reflects sunlight.`},
{subject:"Биология",id:"cell",grades:[6,9],name:["Строение клетки","Жасушаның құрылысы","Cell structure"],rows:`
ядро|ядро|nucleus|хранит наследственную информацию клетки|жасушаның тұқым қуалау ақпаратын сақтайды|stores the genetic information of the cell
митохондрии|митохондриялар|mitochondria|вырабатывают энергию при клеточном дыхании|жасушалық тыныс алу кезінде энергия өндіреді|produce energy during cellular respiration
рибосомы|рибосомалар|ribosomes|собирают белки|нәруыздарды құрастырады|build proteins
хлоропласты|хлоропластар|chloroplasts|в них проходит фотосинтез|оларда фотосинтез жүреді|photosynthesis takes place in them
клеточная мембрана|жасуша мембранасы|cell membrane|тонкая оболочка, которая регулирует поступление веществ|заттардың өтуін реттейтін жұқа қабықша|a thin layer that controls which substances pass through
цитоплазма|цитоплазма|cytoplasm|полужидкая среда, в которой находятся органоиды|органоидтар орналасқан жартылай сұйық орта|the semi-fluid medium that contains the organelles
клеточная стенка|жасуша қабырғасы|cell wall|у растений плотная наружная оболочка из целлюлозы|өсімдіктердегі целлюлозадан тұратын тығыз сыртқы қабат|in plants, the rigid outer layer made of cellulose
лизосомы|лизосомалар|lysosomes|расщепляют вещества с помощью ферментов|заттарды ферменттердің көмегімен ыдыратады|break down substances using enzymes
?Чем растительная клетка отличается от животной?|Өсімдік жасушасының жануар жасушасынан айырмашылығы неде?|How does a plant cell differ from an animal cell?|У растительной клетки есть клеточная стенка, хлоропласты и крупная вакуоль.|Өсімдік жасушасында жасуша қабырғасы, хлоропластар және ірі вакуоль болады.|A plant cell has a cell wall, chloroplasts and a large vacuole.
?Почему в клетках мышц много митохондрий?|Бұлшықет жасушаларында митохондриялар неге көп?|Why do muscle cells have many mitochondria?|Мышцам нужно много энергии для сокращения.|Бұлшықеттің жиырылуына көп энергия қажет.|Muscles need a lot of energy to contract.`},
{subject:"Биология",id:"photo",grades:[6,8],name:["Фотосинтез","Фотосинтез","Photosynthesis"],rows:`
хлорофилл|хлорофилл|chlorophyll|зелёное вещество, которое поглощает свет|жарықты сіңіретін жасыл зат|the green substance that absorbs light
кислород|оттегі|oxygen|газ, который растение выделяет на свету|өсімдік жарықта бөлетін газ|the gas a plant releases in the light
углекислый газ|көмірқышқыл газы|carbon dioxide|газ, который растение берёт из воздуха для создания сахаров|өсімдік қант түзу үшін ауадан алатын газ|the gas a plant takes from the air to make sugars
вода|су|water|вещество, которое поступает в лист из корней|жапыраққа тамырдан келетін зат|the substance that reaches the leaf from the roots
глюкоза|глюкоза|glucose|сахар, который образуется в листьях|жапырақта түзілетін қант|the sugar that forms in the leaves
устьица|лептесіктер|stomata|мелкие отверстия листа для обмена газов|жапырақтың газ алмасуға арналған ұсақ тесіктері|tiny openings in the leaf for gas exchange
свет|жарық|light|источник энергии для этого процесса|осы үдерістің энергия көзі|the energy source for this process
крахмал|крахмал|starch|запасное вещество, которое синеет от йода|йодтан көгеретін қор заты|a storage substance that turns blue-black with iodine
?Почему листья большинства растений зелёные?|Көптеген өсімдіктердің жапырағы неге жасыл?|Why are the leaves of most plants green?|Хлорофилл отражает зелёный свет, а красный и синий поглощает.|Хлорофилл жасыл сәулені шағылыстырып, қызыл мен көкті сіңіреді.|Chlorophyll reflects green light and absorbs red and blue light.
?Растение неделю стояло в тёмном шкафу и побледнело. Почему?|Өсімдік бір апта қараңғы шкафта тұрып, бозарып кетті. Неліктен?|A plant stood in a dark cupboard for a week and turned pale. Why?|Без света фотосинтез не идёт и хлорофилл не образуется.|Жарықсыз фотосинтез жүрмейді және хлорофилл түзілмейді.|Without light there is no photosynthesis and no chlorophyll forms.`},
{subject:"Биология",id:"body",grades:[7,9],name:["Органы человека","Адам мүшелері","Human organs"],rows:`
сердце|жүрек|heart|перекачивает кровь по сосудам|қанды тамырлар арқылы айдайды|pumps blood through the vessels
лёгкие|өкпе|lungs|в них кровь насыщается кислородом|оларда қан оттегімен қанығады|blood takes up oxygen in them
почки|бүйрек|kidneys|фильтруют кровь и образуют мочу|қанды сүзіп, несеп түзеді|filter the blood and form urine
печень|бауыр|liver|вырабатывает жёлчь и обезвреживает яды|өт бөліп, уларды залалсыздандырады|produces bile and neutralises toxins
желудок|асқазан|stomach|в нём пища смешивается с соляной кислотой|онда ас тұз қышқылымен араласады|food mixes with hydrochloric acid in it
тонкий кишечник|аш ішек|small intestine|в нём всасывается большая часть питательных веществ|онда қоректік заттардың көп бөлігі сіңеді|most nutrients are absorbed in it
головной мозг|ми|brain|главный орган нервной системы|жүйке жүйесінің басты мүшесі|the main organ of the nervous system
кожа|тері|skin|самый большой по площади покров тела, защищающий его снаружи|денені сырттан қорғайтын ең үлкен жабын|the largest outer covering that protects the body
?Почему во время бега сердце бьётся чаще?|Жүгіргенде жүрек неге жиі соғады?|Why does the heart beat faster when you run?|Мышцам нужно больше кислорода и питательных веществ, их приносит кровь.|Бұлшықеттерге қан жеткізетін оттегі мен қоректік заттар көбірек керек.|Muscles need more oxygen and nutrients, which the blood delivers.
?Чем артерии отличаются от вен?|Артериялардың веналардан айырмашылығы неде?|How do arteries differ from veins?|Артерии несут кровь от сердца, а вены - к сердцу.|Артериялар қанды жүректен алып кетеді, ал веналар жүрекке әкеледі.|Arteries carry blood away from the heart, veins carry it to the heart.`},
{subject:"Биология",id:"eco",grades:[6,10],name:["Экосистема","Экожүйе","Ecosystem"],rows:`
продуценты|продуценттер|producers|организмы, которые создают органические вещества из неорганических|бейорганикалық заттардан органикалық зат түзетін ағзалар|organisms that make organic matter from inorganic substances
консументы|консументтер|consumers|организмы, которые питаются другими организмами|басқа ағзалармен қоректенетін ағзалар|organisms that feed on other organisms
редуценты|редуценттер|decomposers|организмы, которые разлагают мёртвые остатки|өлі қалдықтарды ыдырататын ағзалар|organisms that break down dead remains
пищевая цепь|қоректік тізбек|food chain|последовательность, в которой энергия передаётся от одного организма к другому|энергияның бір ағзадан екіншісіне берілу реттілігі|a sequence in which energy passes from one organism to another
популяция|популяция|population|особи одного вида, которые живут на одной территории|бір аумақта тіршілік ететін бір түрдің дарақтары|individuals of one species living in one area
симбиоз|симбиоз|symbiosis|тесное совместное существование организмов разных видов|әртүрлі түр ағзаларының тығыз бірге тіршілік етуі|close living together of organisms of different species
конкуренция|бәсекелестік|competition|борьба организмов за одни и те же ресурсы|ағзалардың бірдей ресурстар үшін күресі|a struggle between organisms for the same resources
абиотические факторы|абиотикалық факторлар|abiotic factors|условия неживой природы: свет, температура, влажность|өлі табиғат жағдайлары: жарық, температура, ылғалдылық|non-living conditions: light, temperature, humidity
?Что случится с травоядными, если исчезнут хищники?|Жыртқыштар жойылса, шөпқоректілерге не болады?|What will happen to herbivores if predators disappear?|Сначала их станет больше, затем им не хватит корма, и численность упадёт.|Алдымен олар көбейеді, кейін азық жетпей, саны азаяды.|Their numbers will first grow, then fall because food runs out.
?Зачем в природе нужны грибы и бактерии?|Табиғатқа саңырауқұлақтар мен бактериялар не үшін қажет?|Why does nature need fungi and bacteria?|Многие из них разлагают остатки и возвращают вещества в почву.|Олардың көбі қалдықтарды ыдыратып, заттарды топыраққа қайтарады.|Many of them decompose remains and return substances to the soil.`},
{subject:"География",id:"continents",grades:[5,7],name:["Материки и океаны","Материктер мен мұхиттар","Continents and oceans"],rows:`
Евразия|Еуразия|Eurasia|самый большой материк|ең үлкен материк|the largest continent
Африка|Африка|Africa|материк, на котором находится пустыня Сахара|Сахара шөлі орналасқан материк|the continent where the Sahara Desert is located
Австралия|Аустралия|Australia|самый маленький материк|ең кіші материк|the smallest continent
Антарктида|Антарктида|Antarctica|самый холодный материк, покрытый льдом|мұз басқан ең суық материк|the coldest continent, covered with ice
Южная Америка|Оңтүстік Америка|South America|материк, где течёт река Амазонка|Амазонка өзені ағатын материк|the continent where the Amazon River flows
Северная Америка|Солтүстік Америка|North America|материк, где находятся Великие озёра|Ұлы көлдер орналасқан материк|the continent where the Great Lakes are located
Тихий океан|Тынық мұхит|the Pacific Ocean|самый большой и глубокий океан|ең үлкен әрі терең мұхит|the largest and deepest ocean
Северный Ледовитый океан|Солтүстік Мұзды мұхит|the Arctic Ocean|самый маленький океан|ең кіші мұхит|the smallest ocean
?Почему в Антарктиде почти нет постоянных жителей?|Антарктидада неліктен тұрақты тұрғындар жоқтың қасы?|Why does Antarctica have almost no permanent residents?|Там очень холодно, почти всё покрыто льдом и ничего нельзя вырастить.|Онда өте суық, жердің бәрін дерлік мұз басқан, егін өспейді.|It is extremely cold, almost all covered with ice, and nothing can be grown there.
?Чем материк отличается от острова?|Материктің аралдан айырмашылығы неде?|How does a continent differ from an island?|Оба окружены водой, но материк намного больше.|Екеуі де сумен қоршалған, бірақ материк әлдеқайда үлкен.|Both are surrounded by water, but a continent is much larger.`},
{subject:"География",id:"earth",grades:[5,8],name:["Оболочки Земли","Жер қабықтары","The Earth's spheres"],rows:`
атмосфера|атмосфера|atmosphere|воздушная оболочка планеты|планетаның ауа қабығы|the layer of air around the planet
гидросфера|гидросфера|hydrosphere|водная оболочка планеты|планетаның су қабығы|all the water of the planet
литосфера|литосфера|lithosphere|твёрдая каменная оболочка планеты|планетаның қатты тас қабығы|the solid rocky shell of the planet
биосфера|биосфера|biosphere|оболочка, населённая живыми организмами|тірі ағзалар мекендейтін қабық|the zone inhabited by living organisms
мантия|мантия|mantle|слой между земной корой и ядром|жер қыртысы мен ядроның арасындағы қабат|the layer between the crust and the core
магма|магма|magma|расплавленное вещество в глубине Земли|Жердің терең қойнауындағы балқыған зат|molten material deep inside the Earth
землетрясение|жер сілкінісі|earthquake|подземные толчки и колебания земной поверхности|жерасты дүмпулері мен жер бетінің тербелісі|underground shocks and shaking of the ground
выветривание|үгілу|weathering|разрушение горных пород под действием температуры, воды и организмов|тау жыныстарының температура, су және ағзалар әсерінен бұзылуы|the breakdown of rocks by temperature, water and organisms
?Как вода совершает круговорот в природе?|Табиғатта су айналымы қалай жүреді?|How does the water cycle work?|Вода испаряется, образует облака, выпадает осадками и возвращается в водоёмы.|Су буланып, бұлт түзеді, жауын-шашын болып түсіп, су қоймаларына қайтады.|Water evaporates, forms clouds, falls as precipitation and returns to water bodies.
?Почему часто происходят землетрясения на границах плит?|Плиталар шекарасында жер сілкінісі неге жиі болады?|Why are earthquakes common at plate boundaries?|Плиты движутся, напряжение накапливается и резко высвобождается.|Плиталар қозғалып, кернеу жиналады да, кенет босайды.|Plates move, stress builds up and is released suddenly.`},
{subject:"География",id:"kzgeo",grades:[7,9],name:["География Казахстана","Қазақстан географиясы","Geography of Kazakhstan"],rows:`
Астана|Астана|Astana|столица Казахстана|Қазақстанның елордасы|the capital of Kazakhstan
Алматы|Алматы|Almaty|самый большой по населению город Казахстана|Қазақстанның халқы ең көп қаласы|the most populous city in Kazakhstan
Балхаш|Балқаш|Lake Balkhash|озеро с пресной водой на западе и солёной на востоке|батысы тұщы, шығысы ащы көл|a lake with fresh water in the west and salty water in the east
Каспийское море|Каспий теңізі|the Caspian Sea|крупнейшее в мире озеро на западе Казахстана|Қазақстанның батысындағы әлемдегі ең үлкен көл|the world's largest lake, in the west of Kazakhstan
Аральское море|Арал теңізі|the Aral Sea|водоём, который сильно высох из-за забора воды из рек|өзен суын алу салдарынан қатты тартылған су айдыны|a water body that shrank badly because river water was diverted
Хан-Тенгри|Хан Тәңірі|Khan Tengri|высочайшая вершина Казахстана|Қазақстанның ең биік шыңы|the highest peak in Kazakhstan
Байконур|Байқоңыр|Baikonur|город рядом с первым в мире космодромом|әлемдегі алғашқы ғарыш айлағының жанындағы қала|the town next to the world's first spaceport
Иртыш|Ертіс|the Irtysh|река, которая впадает в Обь|Об өзеніне құятын өзен|a river that flows into the Ob
?Почему климат Казахстана резко континентальный?|Қазақстан климаты неге шұғыл континенттік?|Why is the climate of Kazakhstan sharply continental?|Страна лежит в глубине материка, далеко от океанов.|Ел материктің ішкі бөлігінде, мұхиттардан алыс орналасқан.|The country lies deep inside the continent, far from the oceans.
?К чему привело высыхание Аральского моря?|Арал теңізінің тартылуы неге әкелді?|What did the drying of the Aral Sea lead to?|К солёным пылевым бурям, гибели рыбы и ухудшению здоровья людей.|Тұзды шаңды дауылдарға, балықтың қырылуына және халық денсаулығының нашарлауына.|To salty dust storms, loss of fish and worse health of local people.`},
{subject:"История",id:"kzdates",grades:[5,11],name:["Даты истории Казахстана","Қазақстан тарихының даталары","Dates in the history of Kazakhstan"],rows:`
1465 год|1465 жыл|1465|традиционная дата образования Казахского ханства|Қазақ хандығының құрылған дәстүрлі датасы|the traditional date of the founding of the Kazakh Khanate
1723 год|1723 жыл|1723|начало «Годов великого бедствия» из-за нашествия джунгар|жоңғар шапқыншылығынан «Ақтабан шұбырынды» басталды|the start of the "Years of Great Disaster" caused by the Dzungar invasion
1731 год|1731 жыл|1731|хан Абулхаир принял российское подданство|Әбілқайыр хан Ресей бодандығын қабылдады|Khan Abulkhair accepted Russian suzerainty
1837 год|1837 жыл|1837|начало восстания Кенесары Касымова|Кенесары Қасымұлы көтерілісінің басталуы|the start of the uprising led by Kenesary Kasymov
1916 год|1916 жыл|1916|восстание против призыва на тыловые работы|тыл жұмыстарына алуға қарсы көтеріліс|the uprising against conscription for labour behind the front
1986 год|1986 жыл|1986|декабрьские выступления молодёжи в Алма-Ате|Алматыдағы жастардың Желтоқсан көтерілісі|the December youth protests in Alma-Ata
1991 год|1991 жыл|1991|провозглашение независимости Казахстана|Қазақстан тәуелсіздігінің жариялануы|the declaration of independence of Kazakhstan
1997 год|1997 жыл|1997|перенос столицы из Алматы в Акмолу|астананың Алматыдан Ақмолаға көшірілуі|the capital was moved from Almaty to Akmola
?Почему образование Казахского ханства было важным событием?|Қазақ хандығының құрылуы неліктен маңызды оқиға болды?|Why was the founding of the Kazakh Khanate important?|Оно объединило казахские племена и помогло сложиться народу и государству.|Ол қазақ тайпаларын біріктіріп, халық пен мемлекеттің қалыптасуына ықпал етті.|It united the Kazakh tribes and helped the nation and the state take shape.
?Назовите причины восстания 1916 года.|1916 жылғы көтерілістің себептерін атаңыз.|Name the causes of the 1916 uprising.|Призыв на тыловые работы, изъятие земель, рост налогов и повинностей.|Тыл жұмыстарына алу, жерді тартып алу, салық пен міндеткерліктің өсуі.|Labour conscription, seizure of land, growing taxes and duties.`},
{subject:"История",id:"kzpeople",grades:[5,11],name:["Личности истории Казахстана","Қазақстан тарихындағы тұлғалар","People in the history of Kazakhstan"],rows:`
Керей и Жанибек|Керей мен Жәнібек|Kerei and Zhanibek|основатели Казахского ханства|Қазақ хандығының негізін қалаушылар|the founders of the Kazakh Khanate
Касым хан|Қасым хан|Kasym Khan|правитель, с которым связан свод законов «Қасқа жол»|«Қасқа жол» заңдар жинағымен байланысты билеуші|the ruler associated with the code of laws "Kaska Zhol"
Тауке хан|Тәуке хан|Tauke Khan|правитель, при котором составлен свод законов «Жеті жарғы»|«Жеті жарғы» заңдар жинағы тұсында жасалған билеуші|the ruler under whom the code "Zhety Zhargy" was compiled
Абылай хан|Абылай хан|Abylai Khan|хан XVIII века, который боролся с джунгарами и вёл переговоры с Россией и Китаем|жоңғарлармен күресіп, Ресеймен және Қытаймен келіссөз жүргізген XVIII ғасыр ханы|an 18th-century khan who fought the Dzungars and negotiated with Russia and China
Абай Кунанбаев|Абай Құнанбайұлы|Abai Kunanbaev|поэт и мыслитель, автор «Слов назидания»|ақын әрі ойшыл, «Қара сөздердің» авторы|the poet and thinker who wrote the "Book of Words"
Чокан Валиханов|Шоқан Уәлиханов|Shokan Walikhanov|учёный и путешественник XIX века, исследователь Кашгарии|XIX ғасырдағы ғалым әрі саяхатшы, Қашқарияны зерттеуші|a 19th-century scholar and traveller who explored Kashgaria
Ахмет Байтурсынов|Ахмет Байтұрсынұлы|Akhmet Baitursynov|языковед, который реформировал казахскую письменность на основе арабской графики|араб графикасы негізінде қазақ жазуын реформалаған тіл маманы|the linguist who reformed Kazakh writing based on the Arabic script
Каныш Сатпаев|Қаныш Сәтбаев|Kanysh Satpayev|геолог, первый президент Академии наук Казахской ССР|геолог, Қазақ КСР Ғылым академиясының тұңғыш президенті|the geologist who was the first president of the Kazakh SSR Academy of Sciences
?Какое значение имел свод законов «Жеті жарғы»?|«Жеті жарғы» заңдар жинағының маңызы қандай болды?|What was the importance of the code "Zhety Zhargy"?|Он закрепил правовые нормы и укрепил единство ханства.|Ол құқықтық нормаларды бекітіп, хандықтың бірлігін нығайтты.|It set down legal norms and strengthened the unity of the khanate.
?Чему учит Абай в «Словах назидания»?|Абай «Қара сөздерінде» неге үйретеді?|What does Abai teach in the "Book of Words"?|Стремиться к знаниям, трудиться и быть честным и человечным.|Білімге ұмтылуға, еңбек етуге, адал әрі адамгершілікті болуға.|To seek knowledge, work hard, and be honest and humane.`},
{subject:"История",id:"ancient",grades:[5,6],name:["Древний мир","Ежелгі дүние","The ancient world"],rows:`
фараон|перғауын|pharaoh|правитель Древнего Египта|Ежелгі Мысырдың билеушісі|the ruler of Ancient Egypt
пирамида|пирамида|pyramid|каменная гробница египетских царей|Мысыр патшаларының тас қабірі|a stone tomb of Egyptian kings
иероглифы|иероглифтер|hieroglyphs|знаки письма древних египтян|ежелгі мысырлықтардың жазу таңбалары|the writing signs of the ancient Egyptians
папирус|папирус|papyrus|материал для письма из нильского тростника|Ніл қамысынан жасалған жазу материалы|a writing material made from a Nile reed
полис|полис|polis|город-государство в Древней Греции|Ежелгі Грекиядағы қала-мемлекет|a city-state in Ancient Greece
демократия|демократия|democracy|форма правления, при которой решения принимают граждане|шешімді азаматтар қабылдайтын басқару түрі|a form of government in which citizens make decisions
гладиатор|гладиатор|gladiator|боец, который сражался на арене в Древнем Риме|Ежелгі Римде аренада шайқасқан жауынгер|a fighter who fought in the arena in Ancient Rome
клинопись|сына жазу|cuneiform|письмо Месопотамии на глиняных табличках|Месопотамияның қыш тақтайшалардағы жазуы|the writing of Mesopotamia on clay tablets
?Почему древние государства возникали у больших рек?|Ежелгі мемлекеттер неге ірі өзендердің бойында пайда болды?|Why did ancient states arise near large rivers?|Реки давали воду и плодородную почву, по ним было удобно перевозить грузы.|Өзендер су мен құнарлы топырақ берді, жүк тасуға қолайлы болды.|Rivers gave water and fertile soil and were convenient for transport.
?Чем Афины отличались от Спарты?|Афинаның Спартадан айырмашылығы неде?|How did Athens differ from Sparta?|В Афинах развивались демократия и искусство, а Спарта была военным государством.|Афинада демократия мен өнер дамыды, ал Спарта әскери мемлекет болды.|Athens developed democracy and the arts, while Sparta was a military state.`},
{subject:"Химия",id:"elements",grades:[7,9],name:["Знаки химических элементов","Химиялық элементтердің таңбалары","Symbols of chemical elements"],rows:`
H|H|H|водород|сутек|hydrogen
O|O|O|кислород|оттек|oxygen
C|C|C|углерод|көміртек|carbon
N|N|N|азот|азот|nitrogen
Na|Na|Na|натрий|натрий|sodium
K|K|K|калий|калий|potassium
Fe|Fe|Fe|железо|темір|iron
Cu|Cu|Cu|медь|мыс|copper
Ag|Ag|Ag|серебро|күміс|silver
Au|Au|Au|золото|алтын|gold
S|S|S|сера|күкірт|sulfur
P|P|P|фосфор|фосфор|phosphorus
?Что показывает порядковый номер элемента?|Элементтің реттік нөмірі нені көрсетеді?|What does the atomic number of an element show?|Число протонов в ядре атома.|Атом ядросындағы протондар санын.|The number of protons in the nucleus.`},
{subject:"Химия",id:"chembasics",grades:[7,9],name:["Основные понятия химии","Химияның негізгі ұғымдары","Basic concepts of chemistry"],rows:`
протон|протон|proton|частица ядра с положительным зарядом|ядроның оң зарядты бөлшегі|a particle of the nucleus with a positive charge
электрон|электрон|electron|частица с отрицательным зарядом|теріс зарядты бөлшек|a particle with a negative charge
нейтрон|нейтрон|neutron|частица ядра без заряда|ядроның зарядсыз бөлшегі|a particle of the nucleus with no charge
катализатор|катализатор|catalyst|вещество, которое ускоряет реакцию, но не расходуется|реакцияны жылдамдататын, бірақ жұмсалмайтын зат|a substance that speeds up a reaction but is not used up
индикатор|индикатор|indicator|вещество, которое меняет цвет в кислоте или щёлочи|қышқылда немесе сілтіде түсін өзгертетін зат|a substance that changes colour in an acid or alkali
раствор|ерітінді|solution|однородная смесь веществ, например солёная вода|заттардың біртекті қоспасы, мысалы тұзды су|a uniform mixture of substances, such as salt water
моль|моль|mole|единица количества вещества|зат мөлшерінің бірлігі|the unit of amount of substance
валентность|валенттілік|valency|способность атома образовывать определённое число связей|атомның белгілі бір байланыс санын түзу қабілеті|the ability of an atom to form a certain number of bonds
?Чем физическое явление отличается от химического?|Физикалық құбылыстың химиялық құбылыстан айырмашылығы неде?|How does a physical change differ from a chemical one?|При химическом образуются новые вещества, при физическом - нет.|Химиялық құбылыста жаңа заттар түзіледі, физикалықта түзілмейді.|A chemical change forms new substances, a physical one does not.
?Почему масса веществ при реакции сохраняется?|Реакция кезінде заттардың массасы неге сақталады?|Why is mass conserved in a chemical reaction?|Атомы не исчезают и не появляются, а только перегруппировываются.|Атомдар жойылмайды да, пайда болмайды да, тек қайта топтасады.|Atoms do not appear or disappear, they only rearrange.`},
{subject:"Физика",id:"units",grades:[7,9],name:["Единицы измерения","Өлшем бірліктері","Units of measurement"],rows:`
ньютон|ньютон|newton|единица силы|күштің бірлігі|the unit of force
джоуль|джоуль|joule|единица энергии и работы|энергия мен жұмыстың бірлігі|the unit of energy and work
ватт|ватт|watt|единица мощности|қуаттың бірлігі|the unit of power
паскаль|паскаль|pascal|единица давления|қысымның бірлігі|the unit of pressure
ампер|ампер|ampere|единица силы электрического тока|электр тогы күшінің бірлігі|the unit of electric current
вольт|вольт|volt|единица электрического напряжения|электр кернеуінің бірлігі|the unit of electric potential difference
ом|ом|ohm|единица электрического сопротивления|электр кедергісінің бірлігі|the unit of electrical resistance
герц|герц|hertz|единица частоты|жиіліктің бірлігі|the unit of frequency
?Почему в разных странах важно использовать одни и те же единицы?|Әртүрлі елдерде бірдей өлшем бірліктерін қолдану неге маңызды?|Why is it important for countries to use the same units?|Так измерения можно сравнивать без ошибок в науке, технике и торговле.|Сонда ғылымда, техникада және саудада өлшемдерді қатесіз салыстыруға болады.|Measurements can then be compared without mistakes in science, engineering and trade.`},
{subject:"Физика",id:"phenomena",grades:[7,8],name:["Физические явления","Физикалық құбылыстар","Physical phenomena"],rows:`
диффузия|диффузия|diffusion|самопроизвольное перемешивание частиц разных веществ|әртүрлі зат бөлшектерінің өздігінен араласуы|spontaneous mixing of particles of different substances
инерция|инерция|inertia|сохранение скорости тела, когда на него не действуют другие тела|басқа денелер әсер етпегенде дене жылдамдығының сақталуы|keeping the same velocity when no other bodies act
испарение|булану|evaporation|переход жидкости в пар с её поверхности|сұйықтықтың бетінен буға айналуы|the change of a liquid into vapour from its surface
конденсация|конденсация|condensation|переход пара в жидкость|будың сұйыққа айналуы|the change of vapour into a liquid
плавление|балқу|melting|переход твёрдого тела в жидкость|қатты дененің сұйыққа айналуы|the change of a solid into a liquid
трение|үйкеліс|friction|взаимодействие, которое мешает движению соприкасающихся тел|жанасқан денелердің қозғалысына кедергі болатын әсерлесу|an interaction that opposes the motion of touching bodies
теплопроводность|жылуөткізгіштік|thermal conduction|передача тепла от частицы к частице без переноса вещества|жылудың зат тасымалынсыз бөлшектен бөлшекке берілуі|heat transfer from particle to particle without moving matter
конвекция|конвекция|convection|перенос тепла потоками жидкости или газа|жылудың сұйық немесе газ ағынымен тасымалдануы|heat transfer by flows of liquid or gas
?Почему пассажира наклоняет вперёд, когда автобус резко тормозит?|Автобус кенет тежегенде жолаушы неге алға еңкейеді?|Why does a passenger lean forward when a bus brakes suddenly?|По инерции тело продолжает двигаться с прежней скоростью.|Инерция бойынша дене бұрынғы жылдамдықпен қозғала береді.|By inertia the body keeps moving at its previous speed.
?Почему запах духов распространяется по комнате?|Иіссу иісі бөлмеге неге тарайды?|Why does the smell of perfume spread through a room?|Молекулы духов движутся и перемешиваются с молекулами воздуха.|Иіссу молекулалары қозғалып, ауа молекулаларымен араласады.|Perfume molecules move and mix with air molecules.`},
{subject:"Информатика",id:"computer",grades:[5,8],name:["Устройство компьютера","Компьютердің құрылғысы","Computer hardware"],rows:`
процессор|процессор|processor|выполняет команды программ и вычисления|бағдарлама командалары мен есептеулерді орындайды|carries out program instructions and calculations
оперативная память|жедел жад|RAM|временно хранит данные работающих программ|жұмыс істеп тұрған бағдарламалардың деректерін уақытша сақтайды|temporarily stores data of running programs
накопитель SSD|SSD жинақтаушы|SSD drive|хранит файлы и после выключения питания|файлдарды қуат өшкеннен кейін де сақтайды|keeps files even after the power is off
видеокарта|бейнекарта|graphics card|создаёт изображение для вывода на экран|экранға шығаратын кескінді жасайды|creates the image shown on the screen
материнская плата|аналық плата|motherboard|соединяет все части компьютера|компьютердің барлық бөлігін біріктіреді|connects all parts of the computer
клавиатура|пернетақта|keyboard|устройство для ввода текста|мәтін енгізуге арналған құрылғы|a device for typing text
принтер|принтер|printer|выводит документы на бумагу|құжаттарды қағазға шығарады|puts documents on paper
микрофон|микрофон|microphone|устройство для ввода звука|дыбыс енгізуге арналған құрылғы|a device for sound input
?Почему важно сохранять файл перед выключением компьютера?|Компьютерді өшірер алдында файлды сақтау неге маңызды?|Why is it important to save a file before turning the computer off?|Несохранённые данные находятся в оперативной памяти и исчезают без питания.|Сақталмаған деректер жедел жадта тұрады да, қуатсыз жойылады.|Unsaved data is in RAM and disappears without power.`},
{subject:"Информатика",id:"internet",grades:[5,9],name:["Интернет и безопасность","Интернет және қауіпсіздік","Internet and safety"],rows:`
браузер|браузер|browser|программа для просмотра сайтов|сайттарды қарауға арналған бағдарлама|a program for viewing websites
пароль|құпиясөз|password|секретный набор символов для входа в аккаунт|аккаунтқа кіруге арналған құпия таңбалар жиыны|a secret set of characters for signing in to an account
вирус|вирус|virus|вредоносная программа, которая может копировать себя|өзін көшіре алатын зиянды бағдарлама|a harmful program that can copy itself
фишинг|фишинг|phishing|обман, при котором данные выманивают через поддельные письма и сайты|жалған хаттар мен сайттар арқылы деректерді алдап алу|a scam that steals data through fake emails and websites
спам|спам|spam|массовая рассылка нежелательных сообщений|қажетсіз хабарламаларды жаппай тарату|mass sending of unwanted messages
резервная копия|сақтық көшірме|backup|запасной экземпляр файлов на случай потери|жоғалған жағдайға арналған файлдардың қосымша данасы|a spare set of files kept in case of loss
роутер|роутер|router|устройство, которое раздаёт сеть нескольким приборам|желіні бірнеше құрылғыға тарататын құрылғы|a device that shares a network between several gadgets
гиперссылка|гиперсілтеме|hyperlink|элемент страницы, который при нажатии открывает другую страницу|басқанда басқа бетті ашатын бет элементі|a page element that opens another page when clicked
?Каким должен быть надёжный пароль?|Сенімді құпиясөз қандай болуы керек?|What makes a password strong?|Длинным, своим для каждого сайта, без имени и даты рождения.|Ұзын, әр сайтқа бөлек, аты-жөнсіз және туған күнсіз.|It is long, different for each site, with no name or birth date.
?Что делать, если незнакомец просит прислать код из СМС?|Бейтаныс адам СМС-тегі кодты жіберуді сұраса, не істеу керек?|What should you do if a stranger asks for a code from an SMS?|Не отправлять код, прекратить разговор и рассказать взрослым.|Кодты жібермеу, әңгімені тоқтату және үлкендерге айту.|Do not send it, stop the conversation and tell an adult.`},
];
