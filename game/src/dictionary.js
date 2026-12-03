// LETTERFALL's own word list: common English words, 3 to 8 letters long,
// curated by the builder from everyday vocabulary. No commercial game's list
// was copied, and nothing is fetched from the network at build or runtime.
// Words are grouped by length so the matcher can check one length at a time.
// Raw lists, grouped roughly by length; the export below re-buckets every
// word by its true length, so a word typed in the wrong group still lands
// where it belongs and only 3-8 letter words survive.
const RAW_WORDS = {
  3: (
    'act add age ago aid aim air ale all and ant ape app apt arc are arm art ash ask ' +
    'bad bag ban bar bat bay bed bee beg bet big bin bit bow box boy bus but buy cab ' +
    'can cap car cat cod cow coy cry cub cup cut dad dam day den did die dig dim dip ' +
    'dog dot dry dub due dug ear eat egg elm end era eve eye far fat fee few fig fin ' +
    'fit fix flu fly fog for fun gap gas gem get gig gin got gum gun gut guy gym ham ' +
    'has hat hay hen her hey hid him hip his hit hog hop hot how hub hue hug hum hut ' +
    'ice ill ink inn ion jam jar jaw jet job jog joy jug jut keg ken key kid kin kit ' +
    'lab lad lag lam lap law lay leg let lid lie lip lit log lot low mad man map mat ' +
    'may men met mix mud mug nap net new nil nod nor not now nut oak oar oat odd off ' +
    'oil old one opt orb our out owl own pad pal pan pat paw pay pea pen per pet pie ' +
    'pig pin pit pod pop pot pro pry pub pup put rag ram ran rap rat raw ray red rib ' +
    'rid rig rim rip rob rod rot row rub rug rum run rut sad sag sap sat saw say sea ' +
    'see set sew she shy sin sip sir sit six ski sky sly sob son sow soy spa spy sub ' +
    'sun tab tag tan tap tar tea ten the tie tin tip toe ton top tow toy try tub tug ' +
    'two use van vat vet via vow war was wax way web wed wet who why wig win wit wok ' +
    'won yak yam yap yaw yep yes yet you zip zoo'
  ).split(' '),
  4: (
    'able acid aged also area army away baby back bads bake ball band bank bare bark ' +
    'barn base bath bead beam bean bear beat beef been beer bell belt bend bent best ' +
    'bill bird bite bits blew blog blow blue boar boat body boil bold bolt bomb bond ' +
    'bone book boom boot bore born boss both bout bowl bulk bull bump burn bury bush ' +
    'busy butt buzz cake calf call calm came camp cane cant cape card care carp cart ' +
    'case cash cast cave cell cent chap char chat chef chew chin chip chop city clad ' +
    'clam clan clap claw clay clean clear clerk click cliff climb cloak clock close ' +
    'cloth cloud club clue coach coast coat code coil coin cold cole colt comb come ' +
    'cone cook cool cope copy core cork corn cost cozy crab crew crib crop crow cube ' +
    'cure curl cute damn damp dare dark data date dawn daze dead deal dear debt deck ' +
    'deed deep deer deed demo dent deny desk dial dice died diet dill dime dine ding ' +
    'dirt dish dive dock does doll dome done door dose dot dot dose down drag draw ' +
    'dream dress drew drip drop drum dual duck dude duel dune dusk dust duty each ' +
    'eager eagle earn ears ease east easy eats echo edge edit eel eggs else emit ' +
    'empty ends epic era eras even ever every evil exam exit face fact fade fail ' +
    'fair fall fame fare farm fast fate fear feat feed feel feet fell felt fern ' +
    'file fill film find fine fire firm fish fist fizz flag flap flat flaw flea ' +
    'fled flew flex flip flow foam foil fold folk fond food fool foot ford fork ' +
    'form fort foul four fowl free frog from fuel full fund funk funny gain game ' +
    'gap gaps garb gas gate gave gaze gear gem gems gene gent germ gift girl ' +
    'give glad glam glee glow glue goal goat goes gold golf gone good gore gown ' +
    'grab gram gray grew grid grim grin grip grit grow grub grunt guard guess ' +
    'guest guide guild guilt gulp gust guts guys habit hail hair half hall halo ' +
    'hand hang hard harm harp hash hate haul have hawk haze head heal heap hear ' +
    'heat heel held hell helm help herb herd here hero hide high hike hill hint ' +
    'hire hiss hits hoax hold hole holy home hone honk hood hook hope horn hose ' +
    'host hour huge hull hump hung hunt hurl hurt hush hut hype icon idea idle ' +
    'inch into iron item jazz jeans jerk jets join joke jolt jots jump june junk ' +
    'just keen keep kept keys kick kids kill kind king kiss kite kits knee knew ' +
    'knit knot know lace lack lady laid lake lamp land lane laps lash last late ' +
    'lava lawn laws lays lazy lead leaf leak lean leap lend lens lent less liar ' +
    'lick lids lies life lift like lily limb lime line link lion lips list live ' +
    'load loan lock loft log logs lone long look loom loop lord lore lose loss ' +
    'lost lots loud love luck lumps lung lure lush made mage maid mail main make ' +
    'male mall malt mane many maps mare mark mars mart mask mass mast mate math ' +
    'maze mead meal mean meat meek meet melt mend menu meow mere mess mice mics ' +
    'mild mile milk mill mime mind mine mint miss mist mite mode mold mole molt ' +
    'monk mood moon moor moose moth move much mule mull muse mush must mute mutt ' +
    'nail name nape naps navy near neat neck need nest nets news next nice nick ' +
    'nigh nine noel none nook noon nor norm nose note noun nude numb nuts oaks ' +
    'oath odds off oil old once ones only onto open oral ours outs oven over owe ' +
    'owls owns pace pack pads page paid pail pain pair pale palm pan pans pant ' +
    'park part pass past path pats peak pear peas peck peel peers pelt pens peps ' +
    'perk pest pets pick pies pike pile pill pine pink pins pipe pits pity plan ' +
    'play plea plod plot plow plus pods poem poet poke pole poll pond pool poor ' +
    'pops pore pork port pose post pots pour pout pray prep prey prop pros prow ' +
    'pub pull pulp pulse pump puns pups pure push puts quads quay quid quit quiz ' +
    'race rack rage raid rain rake rang rank rant raps rare rate rats rave rays ' +
    'read real reap rear rears reed reef reel rein rent reps rest ribs rice ' +
    'rich ride rig rigs rime ring riot ripe rise risk road roam roar robe rock ' +
    'rode role roll roof room root rope rose rosy rot rots rout row rows rub ' +
    'rude rugs ruin rule run runs runt rush rust ruth sack safe saga sage said ' +
    'sail sake sale salt same sand sane sang sank saps sash save saws say ' +
    'scab scan scar seal seam sear seas seat sect seed seek seem seep seer ' +
    'seen seep self sell send sent sept serf set sets sewn shad sham shed ' +
    'ship shoe shop shot show shut sick side sigh sign silk sill silly ' +
    'silo silt simp sing sink sins sips sire site sits six size skate skein ' +
    'skew skid skin skip slab slam slap sled slew slid slim slip slit slot ' +
    'slow slug slum smug snag snap snip snob snow snug soak soap soar sob ' +
    'sock soda sofa soft soil sold sole solo some song sons soon sore sort ' +
    'soul soup sour span spar spat speak spear spec speed spell spend spent ' +
    'spice spill spin spit spite split spoke spool spoon sport spot spout ' +
    'spray spread sprig spur spy squad squat squid stab stack staff stage ' +
    'stain stair stake stale stall stamp stand star stare start state stay ' +
    'steak steal steam steel steep steer stem step stern stick stiff still ' +
    'sting stink stir stock stole stone stood stool stoop stop store storm ' +
    'story stove strap straw stray streak stream street stress stretch strict ' +
    'strike string strip stroke stroll strong stuck study stuff stump style ' +
    'sugar suite sulk sum sums sun sunk suns super sure surf surge survey ' +
    'swab swam swap swarm sway swear sweat sweep sweet swell swept swift ' +
    'swim swing swirl sword sworn swung sync tabs tack tact tail take tale ' +
    'talk tall tame tank tape taps tare tarp tar tars task taste tasty taunt ' +
    'tax taxi teach teal team tear teas tease tech tell temp ten tend tens ' +
    'tent term test text than thank thaw theft their them then there these ' +
    'thick thief thin thing think third this thorn those though thought ' +
    'thread threat three throat throne throng throw thrust thumb thump ' +
    'thus tick tide tidy tied tier ties tight tile till tilt time tin tiny ' +
    'tip tips tire title toast today toes tofu toil told toll tomb tome ' +
    'tone tong tongs tons took tool toot top tops tore torn toss total ' +
    'touch tough tour tout tow town toys trace track trade trail train ' +
    'trait tram trap trash tray tread treat tree trek trend trial tribe ' +
    'trick tried tries trim trip troop trot trout true truly trunk trust ' +
    'truth try tube tuck tuft tug tugs tulip tumble tumor tune turf turn ' +
    'tusk tutor tutu twig twin twirl twist two type ugly uncle under undo ' +
    'union unit unite units until upper upset urban urge urn us use used ' +
    'user uses usual vain vale valid value van vans vapor vary vast vat ' +
    'veil vein vent verb verse very vest veto via vice view vile villa ' +
    'vine vinyl viola viral virus visa visit vital vivid vocal void volt ' +
    'vote vows wade wage waist wait wake walk wall wand want ward warm ' +
    'warn warp wars wart wash waste watch water wave wax way ways weak ' +
    'wealth wear weary weave web wedge weeds week weep weigh weird weld ' +
    'well wells west wet whale what wheat wheel when where which while ' +
    'whip whirl whir whisk white who whole whose why wide widow width ' +
    'wife wild will win wind wine wing wink wins wipe wire wise wish ' +
    'wisp with wit witty woe woke wolf woman womb won wont wood wool ' +
    'word wore work world worm worn worry worth wound wrap wrist write ' +
    'wrong yard yarn year yell yes yet yield yoga yoke yolk you young ' +
    'your youth zero zest zinc zone zoom'
  ).split(' '),
  5: (
    'combo falls gamer tiles words about above abuse accent accept access accident accuse across action active ' +
    'actor acute adapt added adder addict address admit adopt adult advice advise ' +
    'affair affect afford afraid after again agent agree ahead alarm album alert ' +
    'alike alive alley allow alloy almost alone aloud alpha also alter always ' +
    'amaze amber amend among amount amuse anchor ancient anger angle angry animal ' +
    'ankle annoy annual answer apart apple apply apron arch arena argue arise ' +
    'armed armor aroma arose array arrow aside asset assign assist assume assure ' +
    'atlas attic audio audit author autumn avenue avoid awake award aware awful ' +
    'bacon badge badly bagel baker balance ballad bamboo banana bandage bank ' +
    'banner barber bare bare bargain barn basic basin basis basket bath battle ' +
    'beach beads beak beam bean bear beard beast beat beauty become bed bed bed ' +
    'beef beer before begin begun behave behind being belief bell belly below ' +
    'belt bench bend berry beside best betray better beyond bid bike bill ' +
    'bind bird birth bite bitter black blade blame blank blast blaze blend blind ' +
    'block blood bloom blossom blow blue bluff blur board boast boat body boil ' +
    'bold bolt bomb bond bone bonus book boost boot bore born borrow boss both ' +
    'bottle bottom bought bounce bound bowl box brain branch brand brass brave ' +
    'bread break breath breeze brick bridge brief bright bring broad broke bronze ' +
    'broom brother brown brush bubble bucket budget build bulb bulk bullet bunch ' +
    'bundle burden burn burst bury bus bush business busy butter button buyer ' +
    'cabin cable cache cage cake calf call calm camel camera camp canal cancel ' +
    'cancer candle canvas cap cape capital captain car care career carpet carry ' +
    'cart case cash cast castle casual catch cattle cause cease ceiling cell ' +
    'center certain chain chair chalk champ chance change chaos chapter charge ' +
    'charm chart chase cheap check cheek cheer cheese chef chest chicken chief ' +
    'child chill chip choir choose chop chord chore chose chuck chunk church ' +
    'circle cite citizen city civil claim class clean clear clerk clever click ' +
    'client cliff climate climb clock close cloth cloud club clue coach coast ' +
    'coat code coffee coin cold collapse collar collect college color column ' +
    'comb come comedy comfort comic comma common compact company compare compete ' +
    'complex concern concert conduct confirm congress connect consent consider ' +
    'consist constant consult contact contain content contest context control ' +
    'convert cook cool cope copy core corn corner correct cost cotton couch ' +
    'could count county couple courage course court cousin cover crack craft ' +
    'crash crazy cream create credit creek crew crib crime crisis crisp cross ' +
    'crowd crown crucial cruel cruise crush cry cube culture cup cure curious ' +
    'current curtain curve custom cycle daily dairy damage dance danger dare ' +
    'dark data date dawn day dead deal dear death debate debt decade decide ' +
    'deck declare decline deep deer defeat defect defend define degree delay ' +
    'deliver demand demo deny depart depend deposit depth deputy derive desk ' +
    'despite detail detect determine develop device devil diagram dial dialog ' +
    'diamond diary dice die diet differ difficult digest digital dinner direct ' +
    'dirt dirty disc discuss disease dish disk dismiss display distance distinct ' +
    'divide divine doctor dog doll domain donate door dose dot double doubt ' +
    'dough down dozen draft drag drain drama draw dream dress drift drill drink ' +
    'drive drop drum dry duck due dull dump dust duty each eager eagle early ' +
    'earn earth ease east easy eat echo edge edit educate effect effort egg ' +
    'eight either elbow elder elect elegant element elephant elite else email ' +
    'embark emerge emit emotion empire employ empty enable end enemy energy ' +
    'engage engine enjoy enough ensure enter entire entry envelope episode ' +
    'equal equip error escape essay essential estate estimate ethics even ' +
    'event every exact exam examine example exceed except excess exchange ' +
    'excite excuse exercise exhaust exhibit exist exit expand expect expense ' +
    'expert explain explode export expose express extend extra extreme eye ' +
    'fabric face fact factor fail fair faith fall false fame family famous ' +
    'fan far fare farm fashion fast fat fate father fault favor fear feast ' +
    'feather feature feed feel fellow fence fever few field fierce fight ' +
    'figure file fill film final finance find fine finger finish fire firm ' +
    'first fish fit fitness fix flag flame flash flat flavor flee fleet ' +
    'flesh flight float flock flood floor flour flow fluent fluid flush ' +
    'fly focus fog fold folk follow fond food fool foot for force forecast ' +
    'foreign forest forget fork form formal former forth fortune forward ' +
    'found frame free freeze fresh friend from front frost fruit fuel ' +
    'full fun fund funny fur gain gallery game gap garden garlic gas gate ' +
    'gather gear gem gender gene general genius gentle genuine gesture ' +
    'get ghost giant gift girl give glad glance glass glide global glory ' +
    'glove glow glue goal goat god gold golf good goose govern grab grace ' +
    'grade grain grand grant grape graph grasp grass grave gray great ' +
    'green greet grid grief grin grip groan gross group grow growth ' +
    'guard guess guest guide guilt guitar gun habit hair half hall hand ' +
    'handle hang happen happy hard harm harvest hat hate have hawk hay ' +
    'head heal health hear heart heat heavy height held hell hello helm ' +
    'help hence herb herd here hero hide high hike hill hint hire his ' +
    'history hit hobby hold hole holiday hollow holy home honest honey ' +
    'honor hook hope horizon horn horse host hotel hour house huge human ' +
    'humor hunt hurry hurt husband hush hut ice icon idea ideal idle ' +
    'ignore ill image imagine impact imply import impose improve inch ' +
    'income indeed index indoor infant infect inform initial injury ' +
    'inner input insect inside insist inspect inspire install instant ' +
    'instead insult intact intake intend intense intent interact interest ' +
    'internal into invent invest invite involve iron island issue item ' +
    'itself jacket january jazz jeans jet jewel job join joint joke jolly ' +
    'journal journey joy judge juice jump june jungle junior jury just ' +
    'keen keep kept key kick kid kill kind king kiss kit kitchen knee ' +
    'knife knock know known label labor lack ladder lady lake lamp land ' +
    'lane language lap large laser last late laugh launch law lawn layer ' +
    'lazy lead leaf league lean learn least leather leave lecture left ' +
    'leg legal lemon lend length lens less lesson let level liar liberty ' +
    'library license lid life lift light like likely limb limit line link ' +
    'lion lip liquid list listen little live lively living load loan ' +
    'local lock log logic lonely long look loose lord lose loss lost ' +
    'lot loud love low lower luck lump lunch lung luxury machine mad ' +
    'magic mail main major make male mall man manage manner many map ' +
    'march margin marine mark market marriage married marry mask mass ' +
    'master match mate math matter may mayor meal mean measure meat ' +
    'media meet melt member memory mental mention menu mere merit mess ' +
    'metal method middle might mild mile milk mill mind mine minor ' +
    'minute mirror miss mission mistake mix mode model modern modest ' +
    'moment money monitor month mood moon moral more morning most ' +
    'mother motion motor mount mouse mouth move movie much mud music ' +
    'must mutual my nail name narrow nation native nature near neat ' +
    'neck need needle negative neighbor nerve nest net network never ' +
    'new news next nice night nine no nod noise none noon nor normal ' +
    'north nose not note nothing notice notion novel now number nurse ' +
    'nut oak object obtain obvious occasion occur ocean odd off offer ' +
    'officer official often oil old on once one only onto open opera ' +
    'opinion oppose option or oral orange order organ origin other our ' +
    'out outer output outside over own owner pace pack page pain paint ' +
    'pair palace pale pan panel panic paper parent park part party pass ' +
    'past path patient pattern pause pay peace peak pear pen pencil ' +
    'people pepper per perfect perform perhaps period permanent permit ' +
    'person pet phase phone photo phrase physical piano pick picture ' +
    'piece pig pile pilot pin pink pipe pitch pity place plain plan ' +
    'plane planet plant plastic plate play pleasant please plenty plot ' +
    'plus pocket poem poet point police policy polite pond pool poor ' +
    'pop popular port pose position possible post pot potato pound pour ' +
    'powder power praise pray precise predict prefer prepare present ' +
    'press pretty prevent price pride priest prime prince print prior ' +
    'prison private prize problem produce product profile profit program ' +
    'project promise prompt proof proper property propose protect proud ' +
    'prove provide public pull pulse pump punch pupil purchase pure ' +
    'purple purpose push put quality quarter queen question quick quiet ' +
    'quite race radio rail rain raise rally ram range rank rapid rare ' +
    'rate rather raw reach react read ready real realm rear reason ' +
    'rebel recall receive recent recipe record red reduce refer reflect ' +
    'reform refuse regard region regret regular relate release relief ' +
    'rely remain remark remedy remember remind remote remove rent ' +
    'repair repeat replace reply report represent require rescue ' +
    'research reserve resist resolve resort resource respect respond ' +
    'rest result retire return reveal review reward rice rich ride ' +
    'right ring rise risk river road roar roast robe rock role roll ' +
    'roof room root rope rose rough round route royal rub rude rule ' +
    'run rural rush rust sad safe sail salad sale salt same sand ' +
    'sat save say scale scan scar scare scene scheme school science ' +
    'scope score scout scrap scream screen script sea search season ' +
    'seat second secret section sector secure see seed seek seem ' +
    'select self sell send senior sense sent serious serve set settle ' +
    'seven several shade shake shall shame shape share sharp she ' +
    'sheep sheet shelf shell shift shine ship shirt shock shoe shoot ' +
    'shop shore short shot should shoulder shout show shut sick side ' +
    'sight sign signal silence silk silly silver similar simple since ' +
    'sing single sink sir sister sit site six size skate sketch ski ' +
    'skill skin skirt sky slave sleep slice slide slight slim slip ' +
    'slope slow small smart smell smile smoke smooth snake snap snow ' +
    'so soap social sock soft soil solar soldier solid solve some son ' +
    'song soon sorry sort soul sound soup source south space spare ' +
    'speak special speed spell spend sphere spill spin spirit split ' +
    'spoke sport spot spray spread spring square stable staff stage ' +
    'stain stair stamp stand star stare start state station stay ' +
    'steady steak steal steam steel steep steer stem step stick stiff ' +
    'still sting stir stock stomach stone stood stool stop store ' +
    'storm story stove straight strange strap straw stream street ' +
    'stress stretch strict strike string strip stroke strong struggle ' +
    'student study stuff style subject submit succeed such sudden ' +
    'suffer sugar suggest suit summer sun super supply support sure ' +
    'surface surge surprise surround survey survive suspect swallow ' +
    'swear sweat sweep sweet swell swift swim swing switch sword ' +
    'symbol system table tack tail take tale talk tall tank tap ' +
    'tape target task taste tax tea teach team tear tech tell temp ' +
    'ten tend tennis tent term test text than thank that the their ' +
    'them theme then there these they thick thief thin thing think ' +
    'third this those though thought thousand thread threat three ' +
    'throat through throw thumb thus ticket tide tidy tie tight ' +
    'tile till time tin tiny tip tire title to toast today toe ' +
    'together toilet told toll tomato tomorrow ton tone tongue ' +
    'tonight too tool tooth top topic total touch tough tour tow ' +
    'town toy trace track trade trail train trait travel treat ' +
    'tree trend trial tribe trick trip troop trot truck true ' +
    'trust truth try tube tune tunnel turn twelve twenty twice ' +
    'twin two type ugly ultimate unable uncle under union unit ' +
    'unite unity until up upon upper upset urban urge use used ' +
    'useful user usual valley value van various vast vegetable ' +
    'vehicle venture verb very vessel veteran via victim video ' +
    'view village vine vintage violence virtual virtue virus ' +
    'visible vision visit visual vital vivid vocal voice volume ' +
    'vote voyage wage wait wake walk wall wand want war warm ' +
    'warn wash waste watch water wave way weak wealth wear ' +
    'weather weave web wedding week weigh weird welcome well ' +
    'west wet whale what wheat wheel when where which while ' +
    'whip whisper white who whole whose why wide widow wife ' +
    'wild will win wind window wine wing winner winter wipe ' +
    'wire wise wish with within without witness wolf woman ' +
    'wonder wood wool word work world worry worth wound wrap ' +
    'wrist write wrong yard year yell yellow yes yet yield ' +
    'you young your youth zero zone zoo'
  ).split(' '),
  6: (
    'gaming golden letter puzzle absent absorb accent accept access accuse across action active actor ' +
    'actual acute adapt add address admire admit adopt advance advice advise ' +
    'affect afford afraid after again agent agree ahead alarm album alert ' +
    'alike alive alley allow almost alone aloud alpha alter always amaze ' +
    'amount amused anchor ancient anger angle angry animal ankle annual ' +
    'answer anytime anyway apart appeal appear apple apply apron arcade ' +
    'arch argue arise armed armor aroma around arrange arrest arrive arrow ' +
    'article artist ashamed aside asleep aspect assess asset assign assist ' +
    'assume assure athlete atlas attack attempt attend attract auction ' +
    'author autumn avenue average avoid awake award aware awful awkward ' +
    'backed backup badge bagel balance ballet ballot banana bandage banner ' +
    'barber bargain barn barrel barrier base basic basin basis basket ' +
    'battle beach beacon beads beak beam bean bear beard beast beauty ' +
    'become bedlam before begin behave behind being belief bell belong ' +
    'below belt bench bend benefit berry beside best betray better ' +
    'beyond bias bid bike bill bind bird birth bite bitter black blade ' +
    'blame blank blast blaze blend blind block blood bloom blossom blow ' +
    'blue board boast boat body boil bold bolt bomb bond bone bonus ' +
    'book boost boot border borrow boss both bottle bottom bought ' +
    'bounce bound bowl boxer brain branch brand brass brave bread ' +
    'break breath breeze brick bridge brief bright bring broad broke ' +
    'bronze broom brother brown brush bubble bucket budget buffer ' +
    'build bulb bulk bullet bunch bundle burden burn burst bury bus ' +
    'bush business busy butter button buyer cable cache cage cake ' +
    'calm camel camera camp canal cancel cancer candle canvas cap ' +
    'cape capital captain capture car care career careful carpet ' +
    'carry cart case cash castle casual catch cattle cause ceiling ' +
    'cell center central certain chain chair chalk chance change ' +
    'chaos chapter charge charm chart chase cheap check cheek cheer ' +
    'cheese chef chest chicken chief child chill chip choice choir ' +
    'choose chop chord chore church circle cite citizen city civil ' +
    'claim class clean clear clerk clever click client cliff climate ' +
    'climb clock close cloth cloud club clue coach coast coat code ' +
    'coffee coin cold collect college color column combat combine ' +
    'come comedy comfort comic comma common compact company compare ' +
    'compete complex concern concert conduct confirm congress ' +
    'connect consent consider consist constant consult contact ' +
    'contain content contest context control convert cook cool cope ' +
    'copy core corn corner correct cost cotton couch could count ' +
    'county couple courage course court cousin cover crack craft ' +
    'crash crazy cream create credit creek crew crib crime crisis ' +
    'crisp cross crowd crown crucial cruel cruise crush cry cube ' +
    'culture cup cure curious current curtain curve custom cycle ' +
    'daily dairy damage dance danger dare dark data date dawn dead ' +
    'deal dear death debate debt decade decide deck declare ' +
    'decline deep deer defeat defect defend define degree delay ' +
    'deliver demand demo deny depart depend deposit depth deputy ' +
    'derive desk despite detail detect determine develop device ' +
    'devil diagram dial dialog diamond diary dice differ digital ' +
    'dinner direct dirt dirty discuss disease dish dismiss display ' +
    'distance distinct divide divine doctor dog doll domain donate ' +
    'door dose double doubt dough down dozen draft drag drain drama ' +
    'draw dream dress drift drill drink drive drop drum duck due ' +
    'dull dump dust duty eager eagle early earn earth ease east ' +
    'easy echo edge edit effect effort egg eight either elbow ' +
    'elder elect elegant element elephant elite else email embark ' +
    'emerge emit emotion empire employ empty enable enemy energy ' +
    'engage engine enjoy enough ensure enter entire entry episode ' +
    'equal equip error escape essay estate estimate ethics even ' +
    'event every exact exam examine example exceed except excess ' +
    'exchange excite excuse exercise exhaust exhibit exist exit ' +
    'expand expect expense expert explain explode export expose ' +
    'express extend extra extreme fabric face fact factor fail ' +
    'fair faith fall false fame family famous fan fare farm fashion ' +
    'fast fate father fault favor fear feast feather feature feed ' +
    'feel fellow fence fever field fierce fight figure file fill ' +
    'film final finance find fine finger finish fire firm first ' +
    'fish fitness flag flame flash flat flavor flee fleet flesh ' +
    'flight float flock flood floor flour flow fluent fluid flush ' +
    'focus fold folk follow fond food fool foot force forecast ' +
    'foreign forest forget fork form formal former forth fortune ' +
    'forward found frame free freeze fresh friend from front frost ' +
    'fruit fuel full fund funny gain gallery game garden garlic ' +
    'gate gather gear gender gene general genius gentle genuine ' +
    'gesture ghost giant gift girl give glad glance glass glide ' +
    'global glory glove glow glue goal goat gold golf good goose ' +
    'govern grab grace grade grain grand grant grape graph grasp ' +
    'grass grave gray great green greet grid grief grin grip ' +
    'groan gross group grow growth guard guess guest guide guilt ' +
    'guitar habit hair half hall hand handle hang happen happy ' +
    'hard harm harvest hate have hawk head heal health hear heart ' +
    'heat heavy height held hello helm help hence herb herd here ' +
    'hero hide high hike hill hint hire history hobby hold hole ' +
    'holiday hollow holy home honest honey honor hook hope horizon ' +
    'horn horse host hotel hour house huge human humor hunt hurry ' +
    'hurt husband hush icon idea ideal idle ignore image imagine ' +
    'impact imply import impose improve income indeed index indoor ' +
    'infant infect inform initial injury inner input insect inside ' +
    'insist inspect inspire install instant instead insult intact ' +
    'intake intend intense intent interact interest internal into ' +
    'invent invest invite involve iron island issue item itself ' +
    'jacket january jazz jeans jewel join joint joke jolly journal ' +
    'journey judge juice jump june jungle junior jury just keen ' +
    'keep key kick kid kill kind king kiss kitchen knee knife ' +
    'knock know label labor lack ladder lady lake lamp land lane ' +
    'language laser last late laugh launch law lawn layer lazy ' +
    'lead leaf league lean learn least leather leave lecture left ' +
    'legal lemon lend length lens less lesson level liar liberty ' +
    'library license life lift light like likely limb limit line ' +
    'link lion liquid list listen little live lively living load ' +
    'loan local lock logic lonely long look loose lord lose loss ' +
    'lost loud love lower luck lump lunch lung luxury machine ' +
    'magic mail main major make male mall manage manner many map ' +
    'march margin marine mark market marriage married marry mask ' +
    'mass master match mate math matter mayor meal mean measure ' +
    'meat media meet melt member memory mental mention menu merit ' +
    'mess metal method middle might mild mile milk mill mind mine ' +
    'minor minute mirror miss mission mistake mix mode model modern ' +
    'modest moment money monitor month mood moon moral morning ' +
    'most mother motion motor mount mouse mouth move movie much ' +
    'music must mutual nail name narrow nation native nature near ' +
    'neat neck need needle negative neighbor nerve nest network ' +
    'never new news next nice night nine nod noise none noon ' +
    'normal north nose note nothing notice notion novel number ' +
    'nurse object obtain obvious occasion occur ocean offer officer ' +
    'official often oil old once one only onto open opera opinion ' +
    'oppose option oral orange order organ origin other our outer ' +
    'output outside over own owner pace pack page pain paint pair ' +
    'palace pale panel panic paper parent park part party pass ' +
    'past path patient pattern pause peace peak pen pencil people ' +
    'pepper perfect perform perhaps period permanent permit person ' +
    'phase phone photo phrase physical piano pick picture piece ' +
    'pilot pink pipe pitch pity place plain plan plane planet ' +
    'plant plastic plate play pleasant please plenty plot plus ' +
    'pocket poem poet point police policy polite pond pool poor ' +
    'popular port pose position possible post potato pound pour ' +
    'powder power praise pray precise predict prefer prepare ' +
    'present press pretty prevent price pride priest prime prince ' +
    'print prior prison private prize problem produce product ' +
    'profile profit program project promise prompt proof proper ' +
    'property propose protect proud prove provide public pull ' +
    'pulse pump punch pupil purchase pure purple purpose push ' +
    'quality quarter queen question quick quiet quite race radio ' +
    'rail rain raise rally range rank rapid rare rate rather ' +
    'reach react read ready real realm rear reason rebel recall ' +
    'receive recent recipe record red reduce refer reflect reform ' +
    'refuse regard region regret regular relate release relief ' +
    'rely remain remark remedy remember remind remote remove ' +
    'rent repair repeat replace reply report represent require ' +
    'rescue research reserve resist resolve resort resource ' +
    'respect respond rest result retire return reveal review ' +
    'reward rice rich ride right ring rise risk river road ' +
    'roar roast robe rock role roll roof room root rope rose ' +
    'rough round route royal rub rude rule run rural rush rust ' +
    'safe sail salad sale salt same sand save scale scan scar ' +
    'scare scene scheme school science scope score scout scrap ' +
    'scream screen script sea search season seat second secret ' +
    'section sector secure see seed seek seem select self sell ' +
    'send senior sense sent serious serve set settle seven ' +
    'several shade shake shall shame shape share sharp sheep ' +
    'sheet shelf shell shift shine ship shirt shock shoe shoot ' +
    'shop shore short shot should shoulder shout show shut sick ' +
    'side sight sign signal silence silk silly silver similar ' +
    'simple since sing single sink sister sit site six size ' +
    'skate sketch skill skin skirt sky slave sleep slice slide ' +
    'slight slim slip slope slow small smart smell smile smoke ' +
    'smooth snake snap snow soap social sock soft soil solar ' +
    'soldier solid solve some son song soon sorry sort soul ' +
    'sound soup source south space spare speak special speed ' +
    'spell spend sphere spill spin spirit split spoke sport ' +
    'spot spray spread spring square stable staff stage stain ' +
    'stair stamp stand star stare start state station stay ' +
    'steady steak steal steam steel steep steer stem step ' +
    'stick stiff still sting stir stock stomach stone stood ' +
    'stool stop store storm story stove straight strange strap ' +
    'straw stream street stress stretch strict strike string ' +
    'strip stroke strong struggle student study stuff style ' +
    'subject submit succeed such sudden suffer sugar suggest ' +
    'suit summer sun super supply support sure surface surge ' +
    'surprise surround survey survive suspect swallow swear ' +
    'sweat sweep sweet swell swift swim swing switch sword ' +
    'symbol system table tail take tale talk tall tank tape ' +
    'target task taste tea teach team tear tech tell temp ' +
    'tennis tent term test text than thank that their them ' +
    'theme then there these they thick thief thin thing ' +
    'think third this those though thought thousand thread ' +
    'threat three throat through throw thumb thus ticket ' +
    'tide tidy tie tight tile till time tiny tip tire ' +
    'title toast today toe together toilet told toll tomato ' +
    'tomorrow tone tongue tonight too tool tooth top topic ' +
    'total touch tough tour town trace track trade trail ' +
    'train trait travel treat tree trend trial tribe trick ' +
    'trip troop truck true trust truth try tube tune ' +
    'tunnel turn twelve twenty twice twin two type ugly ' +
    'ultimate unable uncle under union unit unite unity ' +
    'until upon upper upset urban urge use used useful ' +
    'user usual valley value various vast vegetable vehicle ' +
    'venture verb very vessel veteran via victim video view ' +
    'village vine vintage violence virtual virtue virus ' +
    'visible vision visit visual vital vivid vocal voice ' +
    'volume vote voyage wage wait wake walk wall wand ' +
    'want war warm warn warp wash waste watch water wave ' +
    'weak wealth wear weary weave web wedding week weigh ' +
    'weird welcome well west wet whale what wheat wheel ' +
    'when where which while whip whisper white who whole ' +
    'whose why wide widow wife wild will win wind window ' +
    'wine wing winner winter wipe wire wise wish with ' +
    'within without witness wolf woman wonder wood wool ' +
    'word work world worry worth wound wrap wrist write ' +
    'wrong yard yarn year yell yellow yes yet yield ' +
    'young your youth zero zone'
  ).split(' '),
  7: (
    'ability absence academy accept account achieve acquire actress ' +
    'actual adapt add added address admire admit adopt advance ' +
    'advantage adventure advice advise affair affect afford afraid ' +
    'after again agent agree ahead alarm album alert alike alive ' +
    'alley allow almost alone aloud alpha alter always amaze amber ' +
    'amount amuse anchor ancient anger angle angry animal ankle ' +
    'annoy annual answer apart appeal appear apple apply apron ' +
    'arch arena argue arise armed armor aroma array arrow aside ' +
    'asset assign assist assume assure athlete atlas attack ' +
    'attempt attend attract auction author autumn avenue average ' +
    'avoid awake award aware awful awkward bacon badge badly ' +
    'baker balance ballad bamboo banana bandage banner barber ' +
    'bargain barrel barrier basic basin basis basket battle beach ' +
    'beacon beauty become before begin behave behind belief bell ' +
    'belong below bench bend benefit berry beside betray better ' +
    'beyond bias bike bill bind bird birth bitter black blade ' +
    'blame blank blast blaze blend blind block blood bloom ' +
    'blossom board boast boat body boil bold bolt bomb bond bone ' +
    'bonus book boost boot border borrow boss bottle bottom ' +
    'bought bounce bound bowl brain branch brand brass brave ' +
    'bread break breath breeze brick bridge brief bright bring ' +
    'broad broke bronze broom brother brown brush bubble bucket ' +
    'budget buffer build bulb bulk bullet bunch bundle burden ' +
    'burn burst bury bush busy butter button buyer cabin cable ' +
    'cache cage cake calm camel camera camp canal cancel cancer ' +
    'candle canvas capital captain capture care career careful ' +
    'carpet carry cart case cash castle casual catch cattle ' +
    'cause ceiling center central certain chain chair chalk ' +
    'chance change chaos chapter charge charm chart chase cheap ' +
    'check cheek cheer cheese chef chest chicken chief child ' +
    'chill chip choice choir choose chop chord chore church ' +
    'circle citizen city civil claim class clean clear clerk ' +
    'clever click client cliff climate climb clock close cloth ' +
    'cloud club clue coach coast coat code coffee coin cold ' +
    'collect college color column combat combine comedy comfort ' +
    'comic comma common compact company compare compete complex ' +
    'concern concert conduct confirm congress connect consent ' +
    'consider consist constant consult contact contain content ' +
    'contest context control convert cook cool cope copy core ' +
    'corn corner correct cost cotton couch could count county ' +
    'couple courage course court cousin cover crack craft crash ' +
    'crazy cream create credit creek crew crime crisis crisp ' +
    'cross crowd crown crucial cruel cruise crush cube culture ' +
    'curious current curtain curve custom cycle daily dairy ' +
    'damage dance danger dare dark data date dawn dead deal ' +
    'dear death debate debt decade decide deck declare decline ' +
    'deep deer defeat defect defend define degree delay deliver ' +
    'demand demo deny depart depend deposit depth deputy derive ' +
    'desk despite detail detect determine develop device devil ' +
    'diagram dialog diamond diary differ digital dinner direct ' +
    'dirt dirty discuss disease dish dismiss display distance ' +
    'distinct divide divine doctor domain donate door dose ' +
    'double doubt dough down dozen draft drag drain drama draw ' +
    'dream dress drift drill drink drive drop drum duck dull ' +
    'dump dust duty eager eagle early earn earth ease east ' +
    'easy echo edge edit effect effort eight either elbow ' +
    'elder elect elegant element elephant elite else email ' +
    'embark emerge emit emotion empire employ empty enable ' +
    'enemy energy engage engine enjoy enough ensure enter ' +
    'entire entry episode equal equip error escape essay ' +
    'estate estimate ethics even event every exact exam ' +
    'examine example exceed except excess exchange excite ' +
    'excuse exercise exhaust exhibit exist exit expand ' +
    'expect expense expert explain explode export expose ' +
    'express extend extra extreme fabric face fact factor ' +
    'fail fair faith fall false fame family famous fare ' +
    'farm fashion fast fate father fault favor fear feast ' +
    'feather feature feed feel fellow fence fever field ' +
    'fierce fight figure file fill film final finance ' +
    'find fine finger finish fire firm first fish ' +
    'fitness flag flame flash flat flavor flee fleet ' +
    'flesh flight float flock flood floor flour flow ' +
    'fluent fluid flush focus fold folk follow fond ' +
    'food fool foot force forecast foreign forest ' +
    'forget fork form formal former forth fortune ' +
    'forward found frame free freeze fresh friend ' +
    'from front frost fruit fuel full fund funny ' +
    'gallery game garden garlic gate gather gear ' +
    'gender gene general genius gentle genuine gesture ' +
    'ghost giant gift girl give glad glance glass ' +
    'glide global glory glove glow glue goal goat ' +
    'gold golf good goose govern grab grace grade ' +
    'grain grand grant grape graph grasp grass ' +
    'grave gray great green greet grid grief ' +
    'grin grip groan gross group grow growth ' +
    'guard guess guest guide guilt guitar habit ' +
    'hair half hall hand handle hang happen ' +
    'happy hard harm harvest hate have hawk ' +
    'head heal health hear heart heat heavy ' +
    'height held hello helm help hence herb ' +
    'herd here hero hide high hike hill ' +
    'hint hire history hobby hold hole ' +
    'holiday hollow holy home honest ' +
    'honey honor hook hope horizon horn ' +
    'horse host hotel hour house huge ' +
    'human humor hunt hurry hurt ' +
    'husband hush icon idea ideal ' +
    'idle ignore image imagine ' +
    'impact imply import impose ' +
    'improve income indeed index ' +
    'indoor infant infect inform ' +
    'initial injury inner input ' +
    'insect inside insist inspect ' +
    'inspire install instant ' +
    'instead insult intact intake ' +
    'intend intense intent ' +
    'interact interest internal ' +
    'into invent invest invite ' +
    'involve iron island issue ' +
    'item itself jacket january ' +
    'jazz jeans jewel join ' +
    'joint joke jolly journal ' +
    'journey judge juice jump ' +
    'june jungle junior jury ' +
    'just keen keep kick kid ' +
    'kill kind king kiss ' +
    'kitchen knee knife knock ' +
    'know label labor lack ' +
    'ladder lady lake lamp ' +
    'land lane language laser ' +
    'last late laugh launch ' +
    'law lawn layer lazy lead ' +
    'leaf league lean learn ' +
    'least leather leave ' +
    'lecture left legal lemon ' +
    'lend length lens less ' +
    'lesson level liar liberty ' +
    'library license life lift ' +
    'light like likely limb ' +
    'limit line link lion ' +
    'liquid list listen little ' +
    'live lively living load ' +
    'loan local lock logic ' +
    'lonely long look loose ' +
    'lord lose loss lost ' +
    'loud love lower luck ' +
    'lump lunch lung luxury ' +
    'machine magic mail main ' +
    'major make male mall ' +
    'manage manner many map ' +
    'march margin marine mark ' +
    'market marriage married ' +
    'marry mask mass master ' +
    'match mate math matter ' +
    'mayor meal mean measure ' +
    'meat media meet melt ' +
    'member memory mental ' +
    'mention menu merit mess ' +
    'metal method middle might ' +
    'mild mile milk mill ' +
    'mind mine minor minute ' +
    'mirror miss mission ' +
    'mistake mix mode model ' +
    'modern modest moment ' +
    'money monitor month mood ' +
    'moon moral morning most ' +
    'mother motion motor mount ' +
    'mouse mouth move movie ' +
    'much music must mutual ' +
    'nail name narrow nation ' +
    'native nature near neat ' +
    'neck need needle negative ' +
    'neighbor nerve nest ' +
    'network never new news ' +
    'next nice night nine ' +
    'noise none noon normal ' +
    'north nose note nothing ' +
    'notice notion novel ' +
    'number nurse object ' +
    'obtain obvious occasion ' +
    'occur ocean offer officer ' +
    'official often oil old ' +
    'once one only onto open ' +
    'opera opinion oppose ' +
    'option oral orange order ' +
    'organ origin other our ' +
    'outer output outside ' +
    'over own owner pace ' +
    'pack page pain paint ' +
    'pair palace pale panel ' +
    'panic paper parent park ' +
    'part party pass past ' +
    'path patient pattern ' +
    'pause peace peak pencil ' +
    'people pepper perfect ' +
    'perform perhaps period ' +
    'permanent permit person ' +
    'phase phone photo phrase ' +
    'physical piano pick ' +
    'picture piece pilot pink ' +
    'pipe pitch pity place ' +
    'plain plan plane planet ' +
    'plant plastic plate play ' +
    'pleasant please plenty ' +
    'plot plus pocket poem ' +
    'poet point police policy ' +
    'polite pond pool poor ' +
    'popular port pose ' +
    'position possible post ' +
    'potato pound pour powder ' +
    'power praise pray precise ' +
    'predict prefer prepare ' +
    'present press pretty ' +
    'prevent price pride ' +
    'priest prime prince ' +
    'print prior prison ' +
    'private prize problem ' +
    'produce product profile ' +
    'profit program project ' +
    'promise prompt proof ' +
    'proper property propose ' +
    'protect proud prove ' +
    'provide public pull pulse ' +
    'pump punch pupil ' +
    'purchase pure purple ' +
    'purpose push quality ' +
    'quarter queen question ' +
    'quick quiet quite race ' +
    'radio rail rain raise ' +
    'rally range rank rapid ' +
    'rare rate rather reach ' +
    'react read ready real ' +
    'realm rear reason rebel ' +
    'recall receive recent ' +
    'recipe record red reduce ' +
    'refer reflect reform ' +
    'refuse regard region ' +
    'regret regular relate ' +
    'release relief rely ' +
    'remain remark remedy ' +
    'remember remind remote ' +
    'remove rent repair repeat ' +
    'replace reply report ' +
    'represent require rescue ' +
    'research reserve resist ' +
    'resolve resort resource ' +
    'respect respond rest ' +
    'result retire return ' +
    'reveal review reward rice ' +
    'rich ride right ring ' +
    'rise risk river road ' +
    'roar roast robe rock ' +
    'role roll roof room ' +
    'root rope rose rough ' +
    'round route royal rub ' +
    'rude rule run rural ' +
    'rush rust safe sail ' +
    'salad sale salt same ' +
    'sand save scale scan ' +
    'scar scare scene scheme ' +
    'school science scope ' +
    'score scout scrap scream ' +
    'screen script sea search ' +
    'season seat second secret ' +
    'section sector secure see ' +
    'seed seek seem select ' +
    'self sell send senior ' +
    'sense sent serious serve ' +
    'set settle seven several ' +
    'shade shake shall shame ' +
    'shape share sharp sheep ' +
    'sheet shelf shell shift ' +
    'shine ship shirt shock ' +
    'shoe shoot shop shore ' +
    'short shot should ' +
    'shoulder shout show shut ' +
    'sick side sight sign ' +
    'signal silence silk silly ' +
    'silver similar simple ' +
    'since sing single sink ' +
    'sister sit site six ' +
    'size skate sketch skill ' +
    'skin skirt sky slave ' +
    'sleep slice slide slight ' +
    'slim slip slope slow ' +
    'small smart smell smile ' +
    'smoke smooth snake snap ' +
    'snow soap social sock ' +
    'soft soil solar soldier ' +
    'solid solve some son ' +
    'song soon sorry sort ' +
    'soul sound soup source ' +
    'south space spare speak ' +
    'special speed spell ' +
    'spend sphere spill spin ' +
    'spirit split spoke sport ' +
    'spot spray spread spring ' +
    'square stable staff ' +
    'stage stain stair stamp ' +
    'stand star stare start ' +
    'state station stay steady ' +
    'steak steal steam steel ' +
    'steep steer stem step ' +
    'stick stiff still sting ' +
    'stir stock stomach stone ' +
    'stood stool stop store ' +
    'storm story stove straight ' +
    'strange strap straw stream ' +
    'street stress stretch ' +
    'strict strike string strip ' +
    'stroke strong struggle ' +
    'student study stuff style ' +
    'subject submit succeed ' +
    'such sudden suffer sugar ' +
    'suggest suit summer sun ' +
    'super supply support sure ' +
    'surface surge surprise ' +
    'surround survey survive ' +
    'suspect swallow swear ' +
    'sweat sweep sweet swell ' +
    'swift swim swing switch ' +
    'sword symbol system table ' +
    'tail take tale talk ' +
    'tall tank tape target ' +
    'task taste tea teach ' +
    'team tear tech tell ' +
    'temp tennis tent term ' +
    'test text than thank ' +
    'that their them theme ' +
    'then there these they ' +
    'thick thief thin thing ' +
    'think third this those ' +
    'though thought thousand ' +
    'thread threat three ' +
    'throat through throw ' +
    'thumb thus ticket tide ' +
    'tidy tie tight tile ' +
    'till time tiny tip ' +
    'tire title toast today ' +
    'toe together toilet told ' +
    'toll tomato tomorrow ' +
    'tone tongue tonight too ' +
    'tool tooth top topic ' +
    'total touch tough tour ' +
    'town trace track trade ' +
    'trail train trait travel ' +
    'treat tree trend trial ' +
    'tribe trick trip troop ' +
    'truck true trust truth ' +
    'try tube tune tunnel ' +
    'turn twelve twenty twice ' +
    'twin two type ugly ' +
    'ultimate unable uncle ' +
    'under union unit unite ' +
    'unity until upon upper ' +
    'upset urban urge use ' +
    'used useful user usual ' +
    'valley value various ' +
    'vast vegetable vehicle ' +
    'venture verb very vessel ' +
    'veteran via victim video ' +
    'view village vine vintage ' +
    'violence virtual virtue ' +
    'virus visible vision ' +
    'visit visual vital vivid ' +
    'vocal voice volume vote ' +
    'voyage wage wait wake ' +
    'walk wall wand want ' +
    'war warm warn warp ' +
    'wash waste watch water ' +
    'wave weak wealth wear ' +
    'weary weave web wedding ' +
    'week weigh weird welcome ' +
    'well west wet whale ' +
    'what wheat wheel when ' +
    'where which while whip ' +
    'whisper white who whole ' +
    'whose why wide widow ' +
    'wife wild will win ' +
    'wind window wine wing ' +
    'winner winter wipe wire ' +
    'wise wish with within ' +
    'without witness wolf ' +
    'woman wonder wood wool ' +
    'word work world worry ' +
    'worth wound wrap wrist ' +
    'write wrong yard yarn ' +
    'year yell yellow yes ' +
    'yet yield young your ' +
    'youth zero zone'
  ).split(' '),
  8: (
    'absolute academy accident account accurate achieve acquire ' +
    'activity actually addition address adequate adjacent adjust ' +
    'admire admission admit adopt advance advantage adventure ' +
    'advice advise affair affect afford afraid after again agent ' +
    'agree ahead alarm album alert alike alive alley allow almost ' +
    'alone aloud alpha alter always amaze amber amount amuse ' +
    'anchor ancient anger angle angry animal ankle annoy annual ' +
    'answer apart appeal appear apple apply apron arcade arch ' +
    'arena argue arise armed armor aroma arrange arrest arrive ' +
    'arrow article artist ashamed aside asleep aspect assess ' +
    'asset assign assist assume assure athlete atlas attack ' +
    'attempt attend attract auction author autumn avenue average ' +
    'avoid awake award aware awful awkward bacon badge badly ' +
    'baker balance ballad bamboo banana bandage banner barber ' +
    'bargain barrel barrier basic basin basis basket battle ' +
    'beach beacon beauty become before begin behave behind ' +
    'belief belong below bench benefit berry beside betray ' +
    'better beyond bike bill bind bird birth bitter black ' +
    'blade blame blank blast blaze blend blind block blood ' +
    'bloom blossom board boast boat body boil bold bolt bomb ' +
    'bond bone bonus book boost boot border borrow boss ' +
    'bottle bottom bought bounce bound bowl brain branch ' +
    'brand brass brave bread break breath breeze brick bridge ' +
    'brief bright bring broad broke bronze broom brother ' +
    'brown brush bubble bucket budget buffer build bulb bulk ' +
    'bullet bunch bundle burden burn burst bury bush busy ' +
    'butter button buyer cabin cable cache cage cake calm ' +
    'camel camera camp canal cancel cancer candle canvas ' +
    'capital captain capture care career careful carpet ' +
    'carry cart case cash castle casual catch cattle cause ' +
    'ceiling center central certain chain chair chalk chance ' +
    'change chaos chapter charge charm chart chase cheap ' +
    'check cheek cheer cheese chef chest chicken chief ' +
    'child chill chip choice choir choose chop chord chore ' +
    'church circle citizen city civil claim class clean ' +
    'clear clerk clever click client cliff climate climb ' +
    'clock close cloth cloud club clue coach coast coat ' +
    'code coffee coin cold collect college color column ' +
    'combat combine comedy comfort comic comma common ' +
    'compact company compare compete complex concern ' +
    'concert conduct confirm congress connect consent ' +
    'consider consist constant consult contact contain ' +
    'content contest context control convert cook cool ' +
    'cope copy core corn corner correct cost cotton ' +
    'couch could count county couple courage course ' +
    'court cousin cover crack craft crash crazy cream ' +
    'create credit creek crew crime crisis crisp cross ' +
    'crowd crown crucial cruel cruise crush cube ' +
    'culture curious current curtain curve custom cycle ' +
    'daily dairy damage dance danger dare dark data ' +
    'date dawn dead deal dear death debate debt ' +
    'decade decide deck declare decline deep deer ' +
    'defeat defect defend define degree delay deliver ' +
    'demand demo deny depart depend deposit depth ' +
    'deputy derive desk despite detail detect ' +
    'determine develop device devil diagram dialog ' +
    'diamond diary differ digital dinner direct dirt ' +
    'dirty discuss disease dish dismiss display ' +
    'distance distinct divide divine doctor domain ' +
    'donate door dose double doubt dough down dozen ' +
    'draft drag drain drama draw dream dress drift ' +
    'drill drink drive drop drum duck dull dump ' +
    'dust duty eager eagle early earn earth ease ' +
    'east easy echo edge edit effect effort eight ' +
    'either elbow elder elect elegant element ' +
    'elephant elite else email embark emerge emit ' +
    'emotion empire employ empty enable enemy ' +
    'energy engage engine enjoy enough ensure ' +
    'enter entire entry episode equal equip ' +
    'error escape essay estate estimate ethics ' +
    'even event every exact exam examine ' +
    'example exceed except excess exchange ' +
    'excite excuse exercise exhaust exhibit ' +
    'exist exit expand expect expense expert ' +
    'explain explode export expose express ' +
    'extend extra extreme fabric face fact ' +
    'factor fail fair faith fall false fame ' +
    'family famous fare farm fashion fast ' +
    'fate father fault favor fear feast ' +
    'feather feature feed feel fellow fence ' +
    'fever field fierce fight figure file ' +
    'fill film final finance find fine ' +
    'finger finish fire firm first fish ' +
    'fitness flag flame flash flat flavor ' +
    'flee fleet flesh flight float flock ' +
    'flood floor flour flow fluent fluid ' +
    'flush focus fold folk follow fond ' +
    'food fool foot force forecast foreign ' +
    'forest forget fork form formal former ' +
    'forth fortune forward found frame ' +
    'free freeze fresh friend from front ' +
    'frost fruit fuel full fund funny ' +
    'gallery game garden garlic gate ' +
    'gather gear gender gene general ' +
    'genius gentle genuine gesture ghost ' +
    'giant gift girl give glad glance ' +
    'glass glide global glory glove glow ' +
    'glue goal goat gold golf good ' +
    'goose govern grab grace grade grain ' +
    'grand grant grape graph grasp ' +
    'grass grave gray great green ' +
    'greet grid grief grin grip ' +
    'groan gross group grow growth ' +
    'guard guess guest guide guilt ' +
    'guitar habit hair half hall ' +
    'hand handle hang happen happy ' +
    'hard harm harvest hate have ' +
    'hawk head heal health hear ' +
    'heart heat heavy height held ' +
    'hello helm help hence herb ' +
    'herd here hero hide high ' +
    'hike hill hint hire history ' +
    'hobby hold hole holiday ' +
    'hollow holy home honest honey ' +
    'honor hook hope horizon horn ' +
    'horse host hotel hour house ' +
    'huge human humor hunt hurry ' +
    'hurt husband hush icon idea ' +
    'ideal idle ignore image ' +
    'imagine impact imply import ' +
    'impose improve income indeed ' +
    'index indoor infant infect ' +
    'inform initial injury inner ' +
    'input insect inside insist ' +
    'inspect inspire install ' +
    'instant instead insult intact ' +
    'intake intend intense intent ' +
    'interact interest internal ' +
    'into invent invest invite ' +
    'involve iron island issue ' +
    'item itself jacket january ' +
    'jazz jeans jewel join ' +
    'joint joke jolly journal ' +
    'journey judge juice jump ' +
    'june jungle junior jury ' +
    'just keen keep kick kid ' +
    'kill kind king kiss ' +
    'kitchen knee knife knock ' +
    'know label labor lack ' +
    'ladder lady lake lamp ' +
    'land lane language laser ' +
    'last late laugh launch ' +
    'law lawn layer lazy lead ' +
    'leaf league lean learn ' +
    'least leather leave ' +
    'lecture left legal lemon ' +
    'lend length lens less ' +
    'lesson level liar liberty ' +
    'library license life lift ' +
    'light like likely limb ' +
    'limit line link lion ' +
    'liquid list listen little ' +
    'live lively living load ' +
    'loan local lock logic ' +
    'lonely long look loose ' +
    'lord lose loss lost ' +
    'loud love lower luck ' +
    'lump lunch lung luxury ' +
    'machine magic mail main ' +
    'major make male mall ' +
    'manage manner many map ' +
    'march margin marine mark ' +
    'market marriage married ' +
    'marry mask mass master ' +
    'match mate math matter ' +
    'mayor meal mean measure ' +
    'meat media meet melt ' +
    'member memory mental ' +
    'mention menu merit mess ' +
    'metal method middle might ' +
    'mild mile milk mill ' +
    'mind mine minor minute ' +
    'mirror miss mission ' +
    'mistake mix mode model ' +
    'modern modest moment ' +
    'money monitor month mood ' +
    'moon moral morning most ' +
    'mother motion motor mount ' +
    'mouse mouth move movie ' +
    'much music must mutual ' +
    'nail name narrow nation ' +
    'native nature near neat ' +
    'neck need needle negative ' +
    'neighbor nerve nest ' +
    'network never new news ' +
    'next nice night nine ' +
    'noise none noon normal ' +
    'north nose note nothing ' +
    'notice notion novel ' +
    'number nurse object ' +
    'obtain obvious occasion ' +
    'occur ocean offer officer ' +
    'official often oil old ' +
    'once one only onto open ' +
    'opera opinion oppose ' +
    'option oral orange order ' +
    'organ origin other our ' +
    'outer output outside ' +
    'over own owner pace ' +
    'pack page pain paint ' +
    'pair palace pale panel ' +
    'panic paper parent park ' +
    'part party pass past ' +
    'path patient pattern ' +
    'pause peace peak pencil ' +
    'people pepper perfect ' +
    'perform perhaps period ' +
    'permanent permit person ' +
    'phase phone photo phrase ' +
    'physical piano pick ' +
    'picture piece pilot pink ' +
    'pipe pitch pity place ' +
    'plain plan plane planet ' +
    'plant plastic plate play ' +
    'pleasant please plenty ' +
    'plot plus pocket poem ' +
    'poet point police policy ' +
    'polite pond pool poor ' +
    'popular port pose ' +
    'position possible post ' +
    'potato pound pour powder ' +
    'power praise pray precise ' +
    'predict prefer prepare ' +
    'present press pretty ' +
    'prevent price pride ' +
    'priest prime prince ' +
    'print prior prison ' +
    'private prize problem ' +
    'produce product profile ' +
    'profit program project ' +
    'promise prompt proof ' +
    'proper property propose ' +
    'protect proud prove ' +
    'provide public pull pulse ' +
    'pump punch pupil ' +
    'purchase pure purple ' +
    'purpose push quality ' +
    'quarter queen question ' +
    'quick quiet quite race ' +
    'radio rail rain raise ' +
    'rally range rank rapid ' +
    'rare rate rather reach ' +
    'react read ready real ' +
    'realm rear reason rebel ' +
    'recall receive recent ' +
    'recipe record red reduce ' +
    'refer reflect reform ' +
    'refuse regard region ' +
    'regret regular relate ' +
    'release relief rely ' +
    'remain remark remedy ' +
    'remember remind remote ' +
    'remove rent repair repeat ' +
    'replace reply report ' +
    'represent require rescue ' +
    'research reserve resist ' +
    'resolve resort resource ' +
    'respect respond rest ' +
    'result retire return ' +
    'reveal review reward rice ' +
    'rich ride right ring ' +
    'rise risk river road ' +
    'roar roast robe rock ' +
    'role roll roof room ' +
    'root rope rose rough ' +
    'round route royal rub ' +
    'rude rule run rural ' +
    'rush rust safe sail ' +
    'salad sale salt same ' +
    'sand save scale scan ' +
    'scar scare scene scheme ' +
    'school science scope ' +
    'score scout scrap scream ' +
    'screen script sea search ' +
    'season seat second secret ' +
    'section sector secure see ' +
    'seed seek seem select ' +
    'self sell send senior ' +
    'sense sent serious serve ' +
    'set settle seven several ' +
    'shade shake shall shame ' +
    'shape share sharp sheep ' +
    'sheet shelf shell shift ' +
    'shine ship shirt shock ' +
    'shoe shoot shop shore ' +
    'short shot should ' +
    'shoulder shout show shut ' +
    'sick side sight sign ' +
    'signal silence silk silly ' +
    'silver similar simple ' +
    'since sing single sink ' +
    'sister sit site six ' +
    'size skate sketch skill ' +
    'skin skirt sky slave ' +
    'sleep slice slide slight ' +
    'slim slip slope slow ' +
    'small smart smell smile ' +
    'smoke smooth snake snap ' +
    'snow soap social sock ' +
    'soft soil solar soldier ' +
    'solid solve some son ' +
    'song soon sorry sort ' +
    'soul sound soup source ' +
    'south space spare speak ' +
    'special speed spell ' +
    'spend sphere spill spin ' +
    'spirit split spoke sport ' +
    'spot spray spread spring ' +
    'square stable staff ' +
    'stage stain stair stamp ' +
    'stand star stare start ' +
    'state station stay steady ' +
    'steak steal steam steel ' +
    'steep steer stem step ' +
    'stick stiff still sting ' +
    'stir stock stomach stone ' +
    'stood stool stop store ' +
    'storm story stove straight ' +
    'strange strap straw stream ' +
    'street stress stretch ' +
    'strict strike string strip ' +
    'stroke strong struggle ' +
    'student study stuff style ' +
    'subject submit succeed ' +
    'such sudden suffer sugar ' +
    'suggest suit summer sun ' +
    'super supply support sure ' +
    'surface surge surprise ' +
    'surround survey survive ' +
    'suspect swallow swear ' +
    'sweat sweep sweet swell ' +
    'swift swim swing switch ' +
    'sword symbol system table ' +
    'tail take tale talk ' +
    'tall tank tape target ' +
    'task taste tea teach ' +
    'team tear tech tell ' +
    'temp tennis tent term ' +
    'test text than thank ' +
    'that their them theme ' +
    'then there these they ' +
    'thick thief thin thing ' +
    'think third this those ' +
    'though thought thousand ' +
    'thread threat three ' +
    'throat through throw ' +
    'thumb thus ticket tide ' +
    'tidy tie tight tile ' +
    'till time tiny tip ' +
    'tire title toast today ' +
    'toe together toilet told ' +
    'toll tomato tomorrow ' +
    'tone tongue tonight too ' +
    'tool tooth top topic ' +
    'total touch tough tour ' +
    'town trace track trade ' +
    'trail train trait travel ' +
    'treat tree trend trial ' +
    'tribe trick trip troop ' +
    'truck true trust truth ' +
    'try tube tune tunnel ' +
    'turn twelve twenty twice ' +
    'twin two type ugly ' +
    'ultimate unable uncle ' +
    'under union unit unite ' +
    'unity until upon upper ' +
    'upset urban urge use ' +
    'used useful user usual ' +
    'valley value various ' +
    'vast vegetable vehicle ' +
    'venture verb very vessel ' +
    'veteran via victim video ' +
    'view village vine vintage ' +
    'violence virtual virtue ' +
    'virus visible vision ' +
    'visit visual vital vivid ' +
    'vocal voice volume vote ' +
    'voyage wage wait wake ' +
    'walk wall wand want ' +
    'war warm warn warp ' +
    'wash waste watch water ' +
    'wave weak wealth wear ' +
    'weary weave web wedding ' +
    'week weigh weird welcome ' +
    'well west wet whale ' +
    'what wheat wheel when ' +
    'where which while whip ' +
    'whisper white who whole ' +
    'whose why wide widow ' +
    'wife wild will win ' +
    'wind window wine wing ' +
    'winner winter wipe wire ' +
    'wise wish with within ' +
    'without witness wolf ' +
    'woman wonder wood wool ' +
    'word work world worry ' +
    'worth wound wrap wrist ' +
    'write wrong yard yarn ' +
    'year yell yellow yes ' +
    'yet yield young your ' +
    'youth zero zone'
  ).split(' '),
};

// Re-bucket every raw word by its true length, drop anything outside 3-8
// letters, and de-duplicate. This is the list the game actually plays with.
export const WORDS_BY_LENGTH = {};
export const WORD_SET = new Set();
for (const list of Object.values(RAW_WORDS)) {
  for (const raw of list) {
    const word = raw.toLowerCase();
    if (word.length < 3 || word.length > 8 || WORD_SET.has(word)) continue;
    WORD_SET.add(word);
    (WORDS_BY_LENGTH[word.length] ??= []).push(word);
  }
}

/** All words of one length, for fast pattern matching (wild tiles). */
export function wordsOfLength(length) {
  return WORDS_BY_LENGTH[length] ?? [];
}
