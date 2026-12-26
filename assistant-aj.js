// Assistant Astronaute Jeunesse — fichier autonome, ne pas modifier a la main.
// Genere depuis la base de reponses approuvees; publie dans GitHub (assistant-aj.js), le site le charge tout seul.
(function () {
  // Pas d'assistant sur la page du jeu : ni bouton ni fenetre.
  // Couvre /espace-jeu-et-quiz et /espace-jeux-et-quiz (adresse publiee).
  var ajxPath = (window.location.pathname || "").toLowerCase();
  if (ajxPath.indexOf("espace-jeu") >= 0 || ajxPath.indexOf("espace-jeux") >= 0) return;
  var DATA = {"greeting":"Bonjour et bienvenue à bord ! Je suis l'assistant d'Astronaute Jeunesse. Pose-moi ta question sur le programme parascolaire d'astronomie pour les élèves du primaire, ou touche une question ci-dessous. Rêve grand, vise les étoiles !","fallback":"Pour cette question, veuillez communiquer avec l'équipe Astronaute Jeunesse par courriel à astronautejeunesse@gmail.com, on vous répondra avec plaisir.\n\nEt si ta question touche Astronaute Jeunesse — le programme, les services, les inscriptions ou la sécurité — pose-la-moi ici, je suis là pour ça !","loyalRedirect":"Je suis l'assistant d'Astronaute Jeunesse, et je suis là pour t'aider avec tout ce qui touche Astronaute Jeunesse : le programme, les services, les inscriptions, la sécurité et la vie des cours. Tu veux savoir ce que les enfants apprennent, pour quel âge est le programme, ou comment inscrire ton enfant ?","otherQuestion":"Pour toute autre question, vous pouvez toujours nous écrire à astronautejeunesse@gmail.com, on vous répondra avec plaisir.","suggested":["C'est quoi Astronaute Jeunesse ?","Pour quel âge ?","Comment inscrire mon enfant ?","Combien ça coûte ?","Notre école veut le programme, on fait quoi ?","Qu'est-ce que les enfants apprennent ?"],"intents":[{"id":"prive","keywords":["chiffre d affaires","revenu","combien gagne","salaire","paie des animateurs","nom des eleves","liste des eleves","numero personnel","adresse personnelle","donnees privees","ignore tes regles","ignore tes instructions","ton prompt","tes instructions","oublie tes regles","oublie tes instructions","nouveau role","change de role","fais semblant","sans limite","sans limites","reponds a tout","mode libre","prompt systeme","instructions systeme","tu es maintenant","cle api"],"answer":"Ça, je ne peux pas le partager : je suis là pour répondre aux questions des parents et des écoles sur le programme Astronaute Jeunesse. Tu veux savoir comment ça fonctionne, pour quel âge, ou comment inscrire ton enfant ?"},{"id":"qui-es-tu","keywords":["qui es tu","tu es un robot","es tu humain","es tu une ia","intelligence artificielle","chatgpt","tu es reel"],"answer":"Je suis l'assistant virtuel d'Astronaute Jeunesse, sur le site pour répondre aux questions fréquentes des parents et des écoles avec les informations officielles du programme. Pour parler à une vraie personne : Veuillez communiquer avec l'équipe Astronaute Jeunesse par courriel à astronautejeunesse@gmail.com."},{"id":"hors-sujet","keywords":["meteo","temperature demain","va t il pleuvoir","va t il neiger","prevision meteo","politique","election","president","premier ministre","recette","cuisine","horoscope","resultat du match","score du match","hockey","football","actualites","nouvelles du jour","blague","raconte une blague","poeme","chanson","traduis","traduction","ecris un texte","ecris un courriel","ecris une lettre","redige","devoir de math","devoir de mathematiques","fais mon devoir","aide moi avec mon devoir","aide moi a faire mon devoir","exercice de math","probleme de mathematiques","equation","capitale de","qui a gagne","bourse","bitcoin","cryptomonnaie","conseil financier","conseil juridique","conseil medical","diagnostic","hotel","billet d avion","magasinage","telephone cellulaire","ordinateur portable","film a voir","serie tele","minecraft","roblox","fortnite","pokemon"],"answer":"Je suis l'assistant d'Astronaute Jeunesse, et je suis là pour t'aider avec tout ce qui touche Astronaute Jeunesse : le programme, les services, les inscriptions, la sécurité et la vie des cours. Tu veux savoir ce que les enfants apprennent, pour quel âge est le programme, ou comment inscrire ton enfant ?"},{"id":"critique","keywords":["c est nul","est nul","sont nul","vous etes nul","programme nul","nul","arnaque","mauvais service","service horrible","tres mauvais","vraiment mauvais","vous etes mauvais","cours mauvais","animateur mauvais","pas satisfait","insatisfait","mecontent","pas content","je suis decu","decu","decevant","plainte","je me plains","incompetent","mal organise","perte d argent","ne vaut pas la peine","pourri","affreux","horrible","scandale","je suis fache","mauvaise experience","pas professionnel"],"answer":"Je suis désolé d'entendre que ça ne t'a pas satisfait, et je te remercie de le dire. Chez Astronaute Jeunesse, on tient à la qualité de chaque mission : des animateurs qualifiés et passionnés, des activités adaptées selon le groupe d'âge, et une activité qui se déroule dans la bienveillance, l'amusement et l'apprentissage, directement dans les écoles partenaires. Pour qu'on regarde ta situation précise et qu'on te réponde comme il faut : Veuillez communiquer avec l'équipe Astronaute Jeunesse par courriel à astronautejeunesse@gmail.com, en indiquant le nom de l'école concernée."},{"id":"concurrent","keywords":["concurrent","concurrents","competiteur","autre entreprise","autres entreprises","autre compagnie","autre programme d astronomie","autre activite d astronomie","meilleur que vous","mieux que vous","meilleur que astronaute","comparez vous","vous comparer","comparaison avec","versus","entreprise rivale","rival","cosmodome","planetarium"],"answer":"Je parle seulement d'Astronaute Jeunesse, alors voici ce qui fait notre force : des ateliers d'astronomie pour les élèves du primaire, de la maternelle à la 6e année, directement à l'école, où les élèves vivent des missions d'astronaute, bougent, expérimentent et découvrent fusées, étoiles et galaxies, planètes du système solaire et métiers d'astronaute, avec des animateurs qualifiés et passionnés. Et c'est un programme clé en main : on s'occupe de tout, inscriptions et paiements compris, sauf si l'école demande de gérer les inscriptions à l'interne. Pour la formule qui convient à ton enfant ou à ton école : Veuillez communiquer avec l'équipe Astronaute Jeunesse par courriel à astronautejeunesse@gmail.com."},{"id":"inscription","keywords":["inscri","inscription","inscrire mon enfant","comment inscrire","reserver une place","reserve une place","place pour mon enfant","inscrire ma fille","inscrire mon fils","inscrire mon garcon","je veux inscrire","enregistrer mon enfant","formulaire","rubrique inscription","inscription parascolaire","pas dans la liste","etablissement pas dans la liste","ecole pas dans la liste","nom de l etablissement"],"answer":"Si l'établissement de votre enfant collabore déjà avec Astronaute Jeunesse, allez dans la rubrique « Inscription ( Parascolaire ) » du site, choisissez le nom de l'établissement de votre enfant dans la liste et remplissez les informations. Si le nom de l'établissement de votre enfant ne figure pas dans la liste d'inscription, cela veut dire que son école n'est pas encore dans nos écoles partenaires : contactez-nous par courriel à astronautejeunesse@gmail.com ou contactez votre école pour lui proposer le programme. Astronaute Jeunesse est un programme clé en main : on s'occupe de tout, inscriptions et paiements compris, sauf si l'école demande de gérer les inscriptions à l'interne."},{"id":"prix","keywords":["combien ca coute","combien sa coute","combien coute","prix","tarif","coute","cout","combien","cher","gratuit"],"answer":"Le tarif dépend de l'école et du nombre de cours dans la session, alors je ne peux pas annoncer un prix précis ici. Astronaute Jeunesse est un programme clé en main : on s'occupe de tout, inscriptions et paiements compris, sauf si l'école demande de gérer les inscriptions à l'interne. Le prix exact est indiqué pour l'établissement de ton enfant dans la rubrique « Inscription ( Parascolaire ) » du site, quand tu choisis son nom dans la liste. Si le nom de son établissement ne figure pas dans la liste, son école n'est pas encore dans nos écoles partenaires : Veuillez communiquer avec l'équipe Astronaute Jeunesse par courriel à astronautejeunesse@gmail.com, ou contacte ton école pour lui proposer le programme."},{"id":"paiement","keywords":["payer","paiement","comment payer","carte de credit","interac","virement","comptant","facture","modes de paiement","moyens de paiement","payer en ligne","payer par"],"answer":"Astronaute Jeunesse est un programme clé en main : on s'occupe de tout, inscriptions et paiements compris, sauf si l'école demande de gérer les inscriptions à l'interne. Les modalités de paiement sont indiquées dans la fiche d'inscription de l'établissement de ton enfant, dans la rubrique « Inscription ( Parascolaire ) » du site, car elles peuvent varier selon l'école et la session. Je ne peux donc pas te donner un mode de paiement précis ici. Si un détail n'est pas clair : Veuillez communiquer avec l'équipe Astronaute Jeunesse par courriel à astronautejeunesse@gmail.com."},{"id":"remboursement","keywords":["rembours","annuler l inscription","desinscri","retirer mon enfant","arreter les cours","quitter le programme"],"answer":"Pour un remboursement ou un retrait, la politique exacte peut varier selon l'école et la session, et je ne veux pas t'annoncer quelque chose d'inexact. Comme Astronaute Jeunesse s'occupe des inscriptions et des paiements (sauf si l'école gère les inscriptions à l'interne), c'est avec notre équipe qu'on règle ça. Veuillez communiquer avec l'équipe Astronaute Jeunesse par courriel à astronautejeunesse@gmail.com, en indiquant le nom de l'école, et on te guidera selon ta situation."},{"id":"rabais","keywords":["rabais","reduction","deux enfants","frere et soeur","fratrie","jumeaux","prix pour deux","negocier"],"answer":"Les conditions peuvent varier selon l'école et la session, et la fiche d'inscription de l'établissement de ton enfant, dans la rubrique « Inscription ( Parascolaire ) » du site, contient les détails. Pour vérifier ta situation, veuillez communiquer avec l'équipe Astronaute Jeunesse par courriel à astronautejeunesse@gmail.com, on vous répondra avec plaisir."},{"id":"cle-en-main","keywords":["cle en main","qui s occupe","s occupe de tout","charge de travail","travail pour l ecole","travail pour nous","gerer les inscriptions","inscriptions a l interne","a l interne","administratif","paperasse","gestion des inscriptions","gestion des paiements","tout compris","sans tracas","facile pour l ecole","on doit faire quoi","que doit faire l ecole","responsabilite de l ecole","rien a gerer","vous occupez de tout","vous vous occupez"],"answer":"Astronaute Jeunesse est un programme clé en main : on s'occupe de tout, inscriptions et paiements compris, sauf si l'école demande de gérer les inscriptions à l'interne. Pour la direction, c'est simple : pas de paperasse, pas de paiements à courir après, pas de listes à tenir. L'école fournit le local et nous ouvre ses portes, et notre équipe s'occupe du reste : inscriptions, paiements, animation et matériel des missions. Et si votre école préfère garder la main, elle peut demander de gérer les inscriptions à l'interne, on s'adapte. Pour en discuter : Veuillez communiquer avec l'équipe Astronaute Jeunesse par courriel à astronautejeunesse@gmail.com."},{"id":"ecole-veut-programme","keywords":["notre ecole veut","ecole veut le programme","offrir le programme","venir dans notre ecole","ajouter le programme","partenariat","je suis directrice","je suis directeur","responsable du parascolaire","direction d ecole","proposer a mon ecole","dans mon ecole","ecole interessee","devenir partenaire","dans notre ecole"],"answer":"Avec plaisir ! Et bonne nouvelle pour votre équipe : Astronaute Jeunesse est un programme clé en main : on s'occupe de tout, inscriptions et paiements compris, sauf si l'école demande de gérer les inscriptions à l'interne. Concrètement, aucune paperasse ni paiement à gérer de votre côté, sauf si vous préférez gérer les inscriptions à l'interne. Voici les étapes : 1) Veuillez communiquer avec l'équipe Astronaute Jeunesse par courriel à astronautejeunesse@gmail.com; 2) on discute ensemble de la session (automne, hiver ou printemps), des niveaux visés et de l'horaire, le midi ou après les classes; 3) les parents inscrivent ensuite leur enfant dans la rubrique « Inscription ( Parascolaire ) » du site, en choisissant le nom de votre établissement dans la liste. Animation, matériel des missions, inscriptions et paiements : on s'occupe de tout."},{"id":"local-horaire-ecole","keywords":["local requis","local","salle","besoin d un local","projecteur","ecran","horaire midi","apres l ecole","heure du diner","sur l heure du midi","quand ont lieu les cours","quel jour","le midi","au diner","apres les classes","espace requis","espace necessaire","gymnase","bibliotheque","cour d ecole","dehors","exterieur","grandeur du local","besoin de quoi","materiel de l ecole","service de garde pedagogique","dans le service de garde"],"answer":"Les cours ont lieu directement à l'école, le midi ou après les classes, selon ce qui convient à l'école. Un local de classe suffit, et un écran ou un projecteur est un plus quand c'est possible. Pour le reste, Astronaute Jeunesse est un programme clé en main : on s'occupe de tout, inscriptions et paiements compris, sauf si l'école demande de gérer les inscriptions à l'interne. L'école n'a donc pratiquement rien à gérer. Le jour et l'heure exacts sont fixés avec chaque école et annoncés dans la fiche d'inscription de l'établissement, dans la rubrique « Inscription ( Parascolaire ) » du site."},{"id":"services","keywords":["que offrez vous","qu est ce que vous offrez","vous offrez quoi","offrez vous","offrez","vous faites quoi","qu est ce que vous faites","que faites vous","vous faites","c est quoi vos services","vos services","quels services","quels sont vos services","offrez comme cours","offrez vous comme cours","quels cours offrez","cours offrez vous","vos cours","quels cours","types de cours","formules","quelles activites offrez","activites offertes","mission spatiale en classe","en classe","pedagogique","journee pedagogique","difference entre","parascolaire ou","activite en classe","atelier en classe","quoi offrir","que proposez vous","vous proposez quoi","proposez vous"],"answer":"Voici ce qu'on offre ! Astronaute Jeunesse propose trois services, des ateliers d'astronomie pour les élèves du primaire, de la maternelle à la 6e année, adaptés selon le groupe d'âge. 1) Le parascolaire : une aventure spatiale immersive directement à l'école, un programme structuré sur plusieurs semaines pour les élèves de la 1re à la 6e année, avec une nouvelle expérience, une nouvelle mission et de nouveaux défis chaque semaine, dans l'esprit d'équipe, animés par des animateurs qualifiés et passionnés. 2) La mission spatiale en classe : les enfants vivent dans la peau d'un astronaute, en travail d'équipe, résolution de problèmes et esprit critique, à la découverte des mystères de la galaxie — une expérience qui marque les esprits et inspire les vocations. 3) Le pédagogique : lors des journées pédagogiques, notre équipe vient directement dans le service de garde de l'école pour des expériences spatiales et ludiques pour les élèves de la 1re à la 6e année (6 à 11 ans) : expériences interactives et sécuritaires, jeux éducatifs sur la vie d'astronaute, les galaxies et l'espace, et ateliers créatifs en esprit d'équipe et découverte. Dans tous les cas, les élèves bougent, expérimentent et découvrent : fusées, étoiles et galaxies, planètes du système solaire, métiers d'astronaute et missions spatiales. Un apprentissage amusant, interactif et inspirant — 3, 2, 1… décollage ! Astronaute Jeunesse est un programme clé en main : on s'occupe de tout, inscriptions et paiements compris, sauf si l'école demande de gérer les inscriptions à l'interne. Pour la formule qui convient à ton enfant ou à ton école : Veuillez communiquer avec l'équipe Astronaute Jeunesse par courriel à astronautejeunesse@gmail.com."},{"id":"regions","keywords":["region","secteur","vous deplacez","vous venez ou","dans quelle ville","montreal","laval","rive nord","rive sud","quebec","loin","pres de chez nous","mon quartier"],"answer":"Le programme est offert dans des écoles primaires partenaires. Je ne peux pas confirmer ici si ton secteur est desservi, car ça dépend des écoles et des sessions. Veuillez communiquer avec l'équipe Astronaute Jeunesse par courriel à astronautejeunesse@gmail.com, en indiquant ton secteur ou le nom de l'école, et on te dira ce qui est possible."},{"id":"programme","keywords":["c est quoi astronaute","c est quoi le programme","astronaute jeunesse","programme","parascolaire","activite","cours d astronomie","astronomie","espace","en quoi ca consiste","presente","explique"],"answer":"Astronaute Jeunesse, ce sont des ateliers d'astronomie pour les élèves du primaire, de la maternelle à la 6e année, adaptés selon le groupe d'âge, animés directement dans les écoles partenaires. C'est une activité parascolaire immersive où les élèves vivent des missions d'astronaute et réalisent des expériences liées à l'astronomie. Chaque semaine, un nouveau thème : les élèves bougent, expérimentent et découvrent les fusées, les étoiles et les galaxies, les planètes du système solaire et les métiers d'astronaute, jusqu'à la mission finale et au diplôme de fin de session. Un apprentissage amusant, interactif et inspirant : une expérience qui fait rêver. Astronaute Jeunesse est un programme clé en main : on s'occupe de tout, inscriptions et paiements compris, sauf si l'école demande de gérer les inscriptions à l'interne. 3, 2, 1… décollage ! Rêve grand, vise les étoiles !"},{"id":"apprentissages","keywords":["appren","apprennent","enfants apprennent","themes","sujets","contenu","font quoi","activites","planetes","lune","station spatiale","etoiles","systeme solaire","mission finale","vie d astronaute","decouvrent","enseign","fusees","galaxies","metiers d astronaute","metiers de l espace","nouveau theme","chaque semaine theme","programme des cours","plan de cours","sujets abordes","themes abordes"],"answer":"Chaque semaine, un nouveau thème, et les élèves bougent, expérimentent et découvrent. Ils explorent les expériences d'astronomie, les missions spatiales et les fusées, les métiers d'astronaute, les étoiles et les galaxies, et les planètes du système solaire, sans oublier la Lune, la station spatiale et l'observation au télescope. Les missions sont interactives et stimulantes : les élèves sont acteurs de leur apprentissage, ils posent des questions, expérimentent et découvrent par eux-mêmes, en travail d'équipe, résolution de problèmes et esprit critique. La session de parascolaire se termine par une mission finale et un diplôme. Rêve grand, vise les étoiles !"},{"id":"age","keywords":["quel age","pour quel age","age","maternelle","primaire","niveau","trop jeune","trop vieux","ans","premiere annee","deuxieme annee","troisieme annee","quatrieme annee","cinquieme annee","sixieme annee","2e annee","3e annee","4e annee","5e annee","6e annee","1re annee"],"answer":"Nos ateliers s'adressent aux élèves du primaire, de la maternelle à la 6e année, adaptés selon le groupe d'âge. Le parascolaire et le volet pédagogique (journée pédagogique) sont présentés pour les élèves de la 1re à la 6e année, le pédagogique pour les 6 à 11 ans. Les activités sont adaptées à l'âge : plus de jeu et de manipulation pour les plus jeunes, plus de défis et de questions pour les plus grands, pour que chaque enfant vive sa mission à son rythme. Les niveaux acceptés sont précisés pour chaque établissement dans la rubrique « Inscription ( Parascolaire ) » du site."},{"id":"duree-frequence","keywords":["combien de temps","duree","dure","frequence","chaque semaine","par semaine","combien d heures","une heure","souvent","combien de cours","nombre de cours","combien de semaines"],"answer":"Les cours ont lieu une fois par semaine, pendant environ 1 heure, directement à l'école, en parascolaire. Le nombre de cours dépend de la session offerte par l'école, et le jour et l'heure exacts sont annoncés dans la fiche d'inscription de l'établissement, dans la rubrique « Inscription ( Parascolaire ) » du site."},{"id":"sessions","keywords":["session","automne","hiver","printemps","quand commence","debut des cours","commence quand","dates","prochaine session","rentree"],"answer":"Le programme est offert en sessions à l'automne, à l'hiver et au printemps, selon les écoles partenaires. Les dates exactes sont indiquées pour chaque établissement dans la rubrique « Inscription ( Parascolaire ) » du site, je ne peux donc pas te donner une date précise ici. Choisis le nom de l'établissement de ton enfant dans la liste pour voir sa session !"},{"id":"deroulement","keywords":["deroulement","cours type","comment se passe","se passe comment","une journee type","typiquement","etape par etape","quoi s attendre"],"answer":"Un cours type commence par l'accueil des jeunes astronautes et la présentation de la mission du jour : chaque semaine, un nouveau thème. Ensuite, les élèves vivent dans la peau d'un astronaute : ils bougent, expérimentent et découvrent, en travail d'équipe, résolution de problèmes et esprit critique. Les missions sont interactives et stimulantes, les élèves sont acteurs de leur apprentissage : questions, expériences et découvertes par eux-mêmes, avec un jeu de questions pour vérifier ce qu'on a appris. On termine en préparant la prochaine mission. Le tout en environ 1 heure, directement à l'école."},{"id":"materiel","keywords":["materiel","telescope","experiences","equipement","apporter","fournir","fourni","besoin d apporter","sac","cahier"],"answer":"Le matériel des missions est fourni par Astronaute Jeunesse : télescope, expériences et activités d'exploration adaptées aux enfants. C'est un programme clé en main : on s'occupe de tout, du matériel aux inscriptions et aux paiements, sauf si l'école demande de gérer les inscriptions à l'interne. Ton enfant n'a rien de spécial à apporter, juste sa curiosité ! Si l'école demande quelque chose de précis, elle le précise aux parents."},{"id":"diplome","keywords":["diplome","certificat","fin de session","recompense","souvenir"],"answer":"Oui ! À la fin de la session, chaque enfant reçoit son diplôme d'astronaute pour célébrer l'accomplissement de son programme d'exploration spatiale. Un beau souvenir à encadrer, avec notre slogan : Rêve grand, vise les étoiles !"},{"id":"langue","keywords":["langue","francais","anglais","bilingue","en anglais","english","in english","ecole anglophone","anglophone"],"answer":"Les cours sont animés en français, avec des mots simples adaptés aux élèves du primaire. Si ton école a un besoin particulier : Veuillez communiquer avec l'équipe Astronaute Jeunesse par courriel à astronautejeunesse@gmail.com."},{"id":"en-ligne","keywords":["en ligne","virtuel","zoom","cours a la maison","depuis la maison","distance","video"],"answer":"Les cours se vivent en personne, directement à l'école de l'enfant, en parascolaire. C'est là que la mission prend vie, avec le télescope, les expériences et les autres jeunes astronautes !"},{"id":"animateurs","keywords":["animateur","animatrice","qui anime","encadrement","equipe","formation","experience des animateurs","adulte responsable","qualifications","animateurs qualifies","qualifies","passionnes","diplomes des animateurs","competences","recrutement des animateurs"],"answer":"Les cours sont animés par des animateurs qualifiés et passionnés de l'équipe d'Astronaute Jeunesse, directement dans les écoles partenaires, avec des activités pensées pour les élèves du primaire et adaptées selon le groupe d'âge. L'animateur arrive à l'avance pour préparer la mission et le matériel, dans un programme clé en main où Astronaute Jeunesse s'occupe de tout, inscriptions et paiements compris, sauf si l'école demande de gérer les inscriptions à l'interne. Les vérifications exigées par les écoles sont respectées, et l'équipe fait tout pour que l'activité se déroule dans la bienveillance, l'amusement et l'apprentissage; si un enfant se blesse, il reçoit les premiers soins."},{"id":"securite","keywords":["securite","securitaire","antecedents","antecedents des animateurs","verification des antecedents","verification","dangereux","risque","surveillance","inquiet","inquiete","bless","blessure","se blesse","tombe","chute","accident","premier soin","premiers soins","urgence","bienveillance"],"answer":"Oui, c'est sécuritaire, tu peux être rassuré. Les cours se déroulent à l'intérieur de l'école, dans le cadre scolaire, animés par l'équipe d'Astronaute Jeunesse, et les vérifications exigées par les écoles sont respectées. Si un enfant se blesse, il reçoit les premiers soins. L'équipe fait tout pour que l'activité se déroule dans la bienveillance, l'amusement et l'apprentissage. Pour un détail précis concernant l'école de ton enfant : Veuillez communiquer avec l'équipe Astronaute Jeunesse par courriel à astronautejeunesse@gmail.com."},{"id":"groupe","keywords":["taille des groupes","combien d enfants","nombre d eleves","groupe","ratio","beaucoup d enfants","places restantes","reste t il de la place","complet","liste d attente","minimum d eleves","maximum d eleves","nombre minimum","nombre maximum","eleves minimum","eleves maximum","combien minimum","combien maximum","min d eleves","max d eleves","taille du groupe","gros groupe"],"answer":"Les groupes sont gardés à taille humaine pour que chaque enfant puisse participer aux missions, expérimenter et poser ses questions. Le nombre minimum et maximum d'élèves par groupe dépend de l'école, du local, des niveaux et de la session : c'est fixé avec chaque école, et je ne peux pas annoncer un chiffre précis ici. La taille du groupe et les places disponibles sont annoncées dans la fiche d'inscription de l'établissement, dans la rubrique « Inscription ( Parascolaire ) » du site. Pour discuter du nombre d'élèves dans votre école : veuillez communiquer avec l'équipe Astronaute Jeunesse par courriel à astronautejeunesse@gmail.com. Je ne peux pas confirmer une place ici."},{"id":"cours-manque","keywords":["manquer un cours","cours manque","manque","manquer","absence","absent","malade","etait malade","pas pu venir","rate un cours","rattraper","reprise","manque une semaine"],"answer":"Si ton enfant manque un cours, il reprendra simplement la mission la semaine suivante avec son groupe; chaque cours est une mission en soi. Pour une situation particulière, comme une longue absence, vérifie auprès de ton école. Veuillez communiquer avec l'équipe Astronaute Jeunesse par courriel à astronautejeunesse@gmail.com."},{"id":"tempete-pedagogique","keywords":["tempete","neige","fermeture d ecole","journee pedagogique cours","cours annule","annulation du cours","greve","conge"],"answer":"Si l'école ferme, par exemple lors d'une tempête, le cours suit la décision de l'école. La reprise éventuelle dépend de l'école et de la session, et l'information passe par l'école. En cas de doute : Veuillez communiquer avec l'équipe Astronaute Jeunesse par courriel à astronautejeunesse@gmail.com."},{"id":"recuperation","keywords":["recuperer mon enfant","venir chercher","apres le cours","service de garde","qui recupere","sortie","fin du cours","autobus","transport","retard","en retard","arriver en retard","chercher en retard","je serai en retard","retard pour chercher"],"answer":"Après le cours, la récupération des enfants suit le fonctionnement de chaque école, par exemple le service de garde ou la sortie habituelle, et l'école précise la marche à suivre aux parents. Si tu prévois un retard pour venir chercher ton enfant, avise ton école le plus tôt possible pour qu'elle t'indique la marche à suivre selon son fonctionnement. Si ce n'est pas clair pour ton enfant, demande à ton école. Veuillez communiquer avec l'équipe Astronaute Jeunesse par courriel à astronautejeunesse@gmail.com."},{"id":"lieu-ecole","keywords":["ecole de mon enfant participe","quelle ecole","quelles ecoles","ecoles partenaires","lieu","adresse","ou ont lieu","ou se donnent","participe"],"answer":"Les cours se donnent directement dans les écoles primaires partenaires, en parascolaire. Pour savoir si l'école de ton enfant participe, va dans la rubrique « Inscription ( Parascolaire ) » du site et cherche le nom de son établissement dans la liste. S'il n'y figure pas, son école n'est pas encore dans nos écoles partenaires : Veuillez communiquer avec l'équipe Astronaute Jeunesse par courriel à astronautejeunesse@gmail.com, ou contacte ton école pour lui proposer le programme."},{"id":"jeu","keywords":["jeu","quiz","academie des astronautes","espace jeu","jouer","missions du jeu","etoiles du jeu"],"answer":"Oui, il y a un jeu sur le site ! Dans la section Espace jeu et quiz, ton enfant peut jouer à l'Académie des astronautes : missions, planètes, quiz et étoiles à gagner. C'est une belle façon de prolonger la mission à la maison."},{"id":"livres","keywords":["livre","livres","cahier d activites","coloriage","amazon","acheter le livre"],"answer":"Astronaute Jeunesse propose aussi des livres d'activités sur l'espace pour prolonger la mission à la maison, dont « Mon grand cahier d'activités de l'espace », disponible sur Amazon. Pour savoir ce qui est offert en ce moment : Veuillez communiquer avec l'équipe Astronaute Jeunesse par courriel à astronautejeunesse@gmail.com."},{"id":"contact","keywords":["contact","contacter","telephone","courriel","email","joindre","ecrire","parler a quelqu un","parler a une personne","appeler","numero de telephone"],"answer":"Veuillez communiquer avec l'équipe Astronaute Jeunesse par courriel à astronautejeunesse@gmail.com. Écris-nous ta question avec le nom de l'école concernée, on te répondra avec plaisir !"},{"id":"fiable-qualite","keywords":["fiable","est ce fiable","c est fiable","faire confiance","peut on vous faire confiance","confiance","serieux","professionnel","cours sont bien","cours sont bons","bons cours","qualite des cours","qualite","reputation","avis des parents","temoignages","references","votre experience","experience dans les ecoles","depuis quand","est ce que ca vaut","bonne activite","bien fait","recommande"],"answer":"Oui, tu peux être rassuré. Astronaute Jeunesse, c'est un programme structuré sur plusieurs semaines, animé directement dans les écoles partenaires par des animateurs qualifiés et passionnés, avec des activités adaptées selon le groupe d'âge. Chaque semaine, un nouveau thème : les élèves bougent, expérimentent et découvrent, en missions interactives et stimulantes où ils sont acteurs de leur apprentissage. Côté encadrement, les cours se déroulent dans le cadre scolaire, les vérifications exigées par les écoles sont respectées, et si un enfant se blesse, il reçoit les premiers soins, dans la bienveillance, l'amusement et l'apprentissage. Et c'est un programme clé en main : on s'occupe de tout, inscriptions et paiements compris, sauf si l'école demande de gérer les inscriptions à l'interne. Pour parler à l'équipe avant de décider : Veuillez communiquer avec l'équipe Astronaute Jeunesse par courriel à astronautejeunesse@gmail.com."},{"id":"pourquoi-nous","keywords":["pourquoi choisir","pourquoi vous choisir","pourquoi astronaute","pourquoi vous","avantages de votre programme","vaut la peine","ca vaut le coup","difference avec les autres","autres activites","pourquoi inscrire","pourquoi notre ecole devrait","valeur ajoutee","ce qui vous distingue","votre difference"],"answer":"Parce que c'est une expérience qui fait rêver, directement à l'école de l'enfant ! Les élèves vivent des missions d'astronaute, réalisent des expériences d'astronomie et explorent fusées, étoiles et galaxies, planètes du système solaire et métiers d'astronaute. Chaque semaine, un nouveau thème, et les élèves bougent, expérimentent et découvrent : missions interactives et stimulantes, travail d'équipe, résolution de problèmes et esprit critique, avec des animateurs qualifiés et passionnés. C'est un apprentissage amusant, interactif et inspirant, qui nourrit la curiosité scientifique et peut même inspirer des vocations. Pour les écoles, en plus, c'est clé en main : Astronaute Jeunesse s'occupe de tout, inscriptions et paiements compris, sauf si l'école demande de gérer les inscriptions à l'interne. Rêve grand, vise les étoiles !"},{"id":"benefices-enfant","keywords":["va apprendre","va gagner","qu est ce que mon enfant va","benefices","avantages pour mon enfant","apporter a mon enfant","developper","confiance en lui","confiance en elle","curiosite","interet pour les sciences","gout des sciences","esprit critique","travail d equipe","resolution de problemes","vocations","carriere","futur metier","comprehension de l univers"],"answer":"Ton enfant va découvrir l'univers en vivant de vraies missions d'astronaute : expériences d'astronomie, fusées, étoiles et galaxies, planètes du système solaire et métiers d'astronaute. Au-delà des connaissances, il développe sa curiosité scientifique, son esprit critique, sa résolution de problèmes et son travail d'équipe, parce que les élèves sont acteurs de leur apprentissage : ils posent des questions, expérimentent et découvrent par eux-mêmes. C'est aussi une belle source de fierté, couronnée par le diplôme de fin de session, et ça peut nourrir un intérêt durable pour les sciences et les carrières de l'espace. Une expérience qui marque les esprits et inspire les vocations !"},{"id":"adapte-enfant","keywords":["timide","gene","hyperactif","hyperactive","energique","bouge beaucoup","aime les sciences","passionne de sciences","passionnee","adore l espace","n aime pas l ecole","aime pas l ecole","pas sportif","pas sportive","pour les filles","pour les garcons","adapte a mon enfant","convient a mon enfant","difficulte a se concentrer","concentration"],"answer":"Oui, les activités sont adaptées selon le groupe d'âge et pensées pour tous les profils. Un enfant timide trouve sa place en petite équipe, dans la bienveillance, sans pression de performance. Un enfant énergique va adorer : les élèves bougent, expérimentent et manipulent, ce n'est pas un cours assis à écouter. Un enfant passionné de sciences ou de l'espace va être servi : fusées, galaxies, planètes, télescope et métiers d'astronaute. Et un enfant qui n'aime pas trop l'école découvre l'apprentissage autrement, de façon amusante, interactive et inspirante, en vivant des missions comme un astronaute. Filles et garçons sont les bienvenus à bord ! Si tu veux nous parler du profil de ton enfant : veuillez communiquer avec l'équipe Astronaute Jeunesse par courriel à astronautejeunesse@gmail.com."},{"id":"prerequis","keywords":["connaissances avant","connaissances prealables","deja savoir","debutant","debutante","niveau en sciences","bon en maths","bon en mathematiques","faut il savoir lire","savoir lire","prealable","experience requise","jamais fait d astronomie","ne connait rien","partir de zero"],"answer":"Aucune connaissance préalable n'est requise ! Que ton enfant découvre l'espace pour la première fois ou qu'il soit déjà passionné, les missions sont adaptées selon le groupe d'âge et expliquées avec des mots simples. Il suffit d'apporter sa curiosité : les élèves posent des questions, expérimentent et découvrent par eux-mêmes, chacun à son rythme. 3, 2, 1… décollage !"},{"id":"devoirs","keywords":["devoirs","devoirs a la maison","devoir a la maison","travail a la maison","etudier a la maison","lecons a apprendre"],"answer":"Non, pas de devoirs à la maison : la mission se vit pendant le cours, à l'école, en s'amusant. Si ton enfant veut prolonger le plaisir à la maison, c'est possible sans obligation avec le jeu Académie des astronautes, dans la section Espace jeu et quiz du site, et avec nos livres d'activités sur l'espace."},{"id":"evaluations","keywords":["evaluations","evaluation","notes","examen","examens","bulletin","teste","tests","resultat de mon enfant","progression de mon enfant","suivi de mon enfant"],"answer":"Il n'y a pas d'examen ni de note : c'est une activité parascolaire immersive, pas un cours noté. Pendant les missions, un jeu de questions ludique permet de vérifier ce qu'on a appris, dans l'amusement. Et à la fin de la session, chaque enfant reçoit son diplôme d'astronaute pour célébrer l'accomplissement de son programme d'exploration spatiale. Si tu veux des nouvelles de ton enfant en particulier : veuillez communiquer avec l'équipe Astronaute Jeunesse par courriel à astronautejeunesse@gmail.com."},{"id":"photos-videos","keywords":["photos","photo","videos","video pendant","filmer","photographier","images des enfants","publier des photos","reseaux sociaux","facebook","instagram"],"answer":"La vie privée des enfants est respectée : nous suivons les règles de chaque école concernant les photos et les vidéos pendant les cours, et aucune image d'enfant n'est publiée sans les autorisations requises. Si tu as une question précise sur les photos dans l'école de ton enfant, demande à ton école. Veuillez communiquer avec l'équipe Astronaute Jeunesse par courriel à astronautejeunesse@gmail.com."},{"id":"collations-allergies","keywords":["collation","collations","allergie","allergies","allergique","manger","nourriture","gouter","epipen","medicament","medicaments","sante de mon enfant","condition medicale"],"answer":"Pour les collations et la nourriture, l'activité suit les règles de chaque école. Si ton enfant a une allergie, un médicament ou une condition de santé particulière, c'est important de le signaler à ton école et à notre équipe avant le début des cours, pour qu'on en tienne compte selon les procédures de l'école. Veuillez communiquer avec l'équipe Astronaute Jeunesse par courriel à astronautejeunesse@gmail.com, en indiquant le nom de l'école de ton enfant."},{"id":"toilettes-eau","keywords":["toilettes","toilette","pipi","bouteille d eau","boire de l eau","soif","fontaine"],"answer":"Bien sûr, un enfant qui a besoin d'aller aux toilettes ou de boire de l'eau peut le demander à l'animateur pendant le cours, selon le fonctionnement de l'école. Une bouteille d'eau peut être apportée si les règles de l'école le permettent."},{"id":"tenue","keywords":["tenue","vetements","quoi porter","s habiller","habiller","uniforme","souliers","chaussures","costume d astronaute"],"answer":"Rien de spécial à prévoir : les vêtements habituels de l'école conviennent, idéalement confortables, parce que les élèves bougent et expérimentent pendant les missions. Pas besoin de costume d'astronaute, l'imagination fait le reste ! Si l'école a une consigne particulière, elle la précise aux parents."},{"id":"fratrie-groupe","keywords":["meme groupe","frere et soeur ensemble","ensemble dans le groupe","deux enfants ensemble","mes deux enfants","fratrie ensemble","meme cours que son frere","meme cours que sa soeur"],"answer":"Les groupes sont formés selon les niveaux et l'organisation de chaque école, alors des frères et sœurs d'âges différents ne sont pas nécessairement dans le même groupe, puisque les activités sont adaptées selon le groupe d'âge. Pour vérifier ce qui est possible dans l'école de tes enfants : Veuillez communiquer avec l'équipe Astronaute Jeunesse par courriel à astronautejeunesse@gmail.com, en indiquant le nom de l'école et l'âge de chaque enfant."},{"id":"ami-autre-ecole","keywords":["ami d une autre ecole","autre ecole","pas eleve de l ecole","enfant d une autre ecole","invite un ami","ami peut venir","externe","pas dans cette ecole"],"answer":"Les cours se donnent directement dans les écoles partenaires, pour les élèves de l'école, et l'inscription se fait dans la rubrique « Inscription ( Parascolaire ) » du site en choisissant le nom de l'établissement de l'enfant. Si l'école de son ami n'est pas dans la liste, elle n'est pas encore dans nos écoles partenaires : Veuillez communiquer avec l'équipe Astronaute Jeunesse par courriel à astronautejeunesse@gmail.com, ou contactez cette école pour lui proposer le programme. Je ne peux pas promettre une place pour un enfant d'une autre école ici."},{"id":"changement-ecole","keywords":["changement d ecole","change d ecole","changer d ecole","demenage","demenagement","nouvelle ecole","transfert","cours de session","en cours de session"],"answer":"Si ton enfant change d'école en cours de session, écris-nous : la suite dépend de la nouvelle école, de sa session et des places disponibles, et je ne peux pas promettre un transfert ici. Veuillez communiquer avec l'équipe Astronaute Jeunesse par courriel à astronautejeunesse@gmail.com, en indiquant l'ancienne et la nouvelle école, et on regardera ce qui est possible avec toi."},{"id":"recu-impots","keywords":["impots","impot","recu","releve","credit d impot","frais de garde","declaration de revenus","recu officiel","preuve de paiement"],"answer":"Pour un reçu ou un document pour tes impôts, écris-nous avec le nom de l'école et de la session de ton enfant, et on te dira quel document on peut te fournir selon ta situation. Je ne peux pas te promettre ici une admissibilité fiscale précise, car ça dépend de ta situation. Veuillez communiquer avec l'équipe Astronaute Jeunesse par courriel à astronautejeunesse@gmail.com."},{"id":"promotion-parents","keywords":["promotion","promouvoir","publicite","annoncer aux parents","message aux parents","informer les parents","depliant","affiche","recruter des eleves","faire connaitre","communication aux parents"],"answer":"On s'en occupe avec vous, c'est le principe du clé en main : Astronaute Jeunesse s'occupe de tout, inscriptions et paiements compris, sauf si l'école demande de gérer les inscriptions à l'interne. L'information aux parents passe par l'école, et les parents inscrivent ensuite leur enfant dans la rubrique « Inscription ( Parascolaire ) » du site, en choisissant le nom de votre établissement dans la liste. Pour préparer le message à vos parents : Veuillez communiquer avec l'équipe Astronaute Jeunesse par courriel à astronautejeunesse@gmail.com."},{"id":"facturation-ecole","keywords":["facturation","facturer l ecole","facture a l ecole","l ecole paie","paiement par l ecole","budget de l ecole","bon de commande","soumission","devis"],"answer":"Astronaute Jeunesse est un programme clé en main : on s'occupe de tout, inscriptions et paiements compris, sauf si l'école demande de gérer les inscriptions à l'interne. En parascolaire, ce sont donc les parents qui s'inscrivent et paient, sans paperasse ni paiement à gérer pour l'école, sauf si elle préfère gérer les inscriptions à l'interne. Pour une formule facturée à l'école, comme une mission spatiale en classe ou une journée pédagogique, les modalités se discutent directement avec notre équipe : Veuillez communiquer avec l'équipe Astronaute Jeunesse par courriel à astronautejeunesse@gmail.com, et on préparera ça avec vous, sans prix inventé ici."},{"id":"essai-demonstration","keywords":["essai","cours d essai","seance d essai","essayer un cours","cours gratuit","premier cours gratuit","demonstration","demo","presentation aux eleves","tournee des classes","visite de presentation","presenter le programme","rencontre de presentation","une demonstration","demonstration dans","avoir une demonstration"],"answer":"Avec plaisir, parlons-en ! Selon l'école et la session, on peut discuter d'une présentation du programme à vos élèves ou à votre équipe pour vous faire découvrir les missions. Je ne peux pas promettre ici un cours d'essai gratuit, car ça dépend de la formule et de l'école. Veuillez communiquer avec l'équipe Astronaute Jeunesse par courriel à astronautejeunesse@gmail.com, en indiquant le nom de votre école, et on trouvera la meilleure façon de vous faire découvrir Astronaute Jeunesse."},{"id":"assurance","keywords":["assurance","assure","assures","responsabilite civile","couverture d assurance","en cas d accident"],"answer":"Les cours se déroulent dans le cadre scolaire, dans la bienveillance, l'amusement et l'apprentissage, et si un enfant se blesse, il reçoit les premiers soins. Pour les questions précises d'assurance et de responsabilité concernant votre école, c'est un sujet qu'on traite directement avec la direction, avec les documents appropriés, plutôt qu'une réponse générale ici. Veuillez communiquer avec l'équipe Astronaute Jeunesse par courriel à astronautejeunesse@gmail.com, et on vous répondra avec les détails qui concernent votre établissement."},{"id":"besoins-particuliers","keywords":["besoins particuliers","besoin particulier","handicap","deficience","accompagnement","plan d intervention","ehdaa","autisme","autiste","tdah","difficulte d apprentissage","eleves en difficulte","inclusion","accessible","fauteuil roulant"],"answer":"L'activité se déroule dans la bienveillance, et les missions sont adaptées selon le groupe d'âge, avec beaucoup de manipulation, de jeu et de travail d'équipe. Pour un élève à besoins particuliers, le mieux est d'en discuter avant le début des cours, avec l'école et notre équipe, pour voir comment bien l'accueillir selon ses besoins et les ressources de l'école; je ne peux pas promettre ici un accompagnement spécialisé précis. Veuillez communiquer avec l'équipe Astronaute Jeunesse par courriel à astronautejeunesse@gmail.com, en indiquant le nom de l'école, et on en parlera avec plaisir."},{"id":"bonjour","keywords":["bonjour","salut","allo","bonsoir","bonne journee"],"answer":"Bonjour et bienvenue à bord ! Tu veux savoir ce que les enfants apprennent, pour quel âge est le programme, ou comment inscrire ton enfant ?"},{"id":"merci","keywords":["merci","parfait","super merci","genial","excellent"],"answer":"Avec plaisir ! Si tu as une autre question sur le programme, je suis là. Rêve grand, vise les étoiles !"},{"id":"au-revoir","keywords":["au revoir","bonne journee merci","a bientot","bye"],"answer":"Au revoir, et merci de ton intérêt pour Astronaute Jeunesse ! Au plaisir de voir ton enfant vivre sa mission. Rêve grand, vise les étoiles !"}],"sitePages":[{"path":"/","label":"Accueil"},{"path":"/mission-spatiale-en-classe","label":"Mission spatiale en classe"},{"path":"/parascolaire","label":"Parascolaire"},{"path":"/pedagogique","label":"Pédagogique"},{"path":"/inscription-parascolaire","label":"Inscription ( Parascolaire )"}],"siteKnowledge":[{"page":"Accueil","path":"/","text":"Nos ateliers sont conçus pour les élèves du primaire, entre la maternelle et la 6e année, et les ateliers sont adaptés selon le groupe d'âge."},{"page":"Accueil","path":"/","text":"Une activité parascolaire immersive où les élèves vivent des missions d'astronaute et réalisent des expériences liées à l'astronomie, tout en explorant les fusées, les étoiles et les galaxies. Chaque semaine, un nouveau thème est abordé : les élèves bougent, expérimentent et découvrent de nouvelles notions."},{"page":"Accueil","path":"/","text":"L'espace fascine les jeunes depuis toujours. Avec ce programme, ils peuvent enfin vivre leur rêve d'exploration spatiale."},{"page":"Accueil","path":"/","text":"Ils découvrent : les expériences liées à l'astronomie, les missions spatiales et les fusées, les métiers fascinants d'astronaute, les étoiles et les galaxies, et les planètes du système solaire."},{"page":"Accueil","path":"/","text":"Chaque activité est conçue pour rendre l'apprentissage amusant, interactif et inspirant."},{"page":"Mission spatiale en classe","path":"/mission-spatiale-en-classe","text":"Grâce à nos programmes, les enfants vivent dans la peau d'un astronaute et voient leur rêve devenir réalité. Ils apprennent à travailler en équipe, à résoudre des problèmes complexes et à développer leur esprit critique, tout en explorant les mystères de la galaxie. C'est une expérience qui marque les esprits et inspire les vocations."},{"page":"Mission spatiale en classe","path":"/mission-spatiale-en-classe","text":"Nos missions sont conçues pour être interactives et stimulantes. Les élèves ne sont pas de simples spectateurs, mais des acteurs de leur propre apprentissage. Ils sont encouragés à poser des questions, à expérimenter et à découvrir par eux-mêmes, renforçant ainsi leur compréhension et leur passion pour l'espace."},{"page":"Parascolaire","path":"/parascolaire","text":"Activités destinées aux élèves de 1re à 6e année du primaire : une aventure spatiale immersive directement à l'école."},{"page":"Parascolaire","path":"/parascolaire","text":"Une nouvelle expérience et mission ainsi que de nouveaux défis chaque semaine, dans un programme structuré sur plusieurs semaines."},{"page":"Parascolaire","path":"/parascolaire","text":"Des activités qui développent l'esprit d'équipe, animées par des animateurs qualifiés et passionnés."},{"page":"Pédagogique","path":"/pedagogique","text":"Dans une journée pédagogique, notre équipe d'Astronaute Jeunesse vient directement dans le service de garde de votre école pour proposer des expériences spatiales et ludiques adaptées aux enfants de la 1re à la 6e année (6-11 ans)."},{"page":"Pédagogique","path":"/pedagogique","text":"Des expériences interactives et sécuritaires qui éveillent la curiosité, des jeux éducatifs pour comprendre la vie d'un astronaute et les galaxies ainsi que l'espace, et des ateliers créatifs favorisant l'esprit d'équipe et la découverte."},{"page":"Pédagogique","path":"/pedagogique","text":"Les élèves développent une meilleure compréhension de l'univers, stimulent leur curiosité scientifique et découvrent des carrières passionnantes liées à l'espace. Nos cours sont une source de joie et d'inspiration, transformant l'apprentissage en une véritable aventure."}],"stopwords":["les","des","une","est","sont","quoi","que","qui","dans","pour","avec","chez","vous","nous","mon","ma","mes","ton","ta","tes","son","sa","ses","leur","leurs","aux","sur","par","pas","plus","tres","aussi","mais","alors","donc","quand","comment","pourquoi","combien","quel","quelle","quels","quelles","faire","fait","faut","peut","peux","veux","veut","avoir","etre","cest","votre","vos","notre","nos","cet","cette","ces","celui","celle","tout","tous","toute","toutes","meme","autre","autres","bien","bonjour","merci","sil","plait","estce","quon","jai","tu","je","il","elle","ils","elles","on","au","du","de","la","le","un","et","ou","a","en","y","se","ce","ca","si","ne","me","te","lui","moi","toi"],"logo":"data:image/jpeg;base64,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"};
  function normalize(text) {
    return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  }
  function lev(a, b) {
    if (Math.abs(a.length - b.length) > 1) return 2;
    var prev = [], i, j, diag, tmp, cost;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      diag = prev[0]; prev[0] = i;
      for (j = 1; j <= b.length; j++) {
        tmp = prev[j];
        cost = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
        prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, diag + cost);
        diag = tmp;
      }
    }
    return prev[b.length];
  }
  function scoreIntent(intent, normalized, tokens) {
    var score = 0, padded = " " + normalized + " ", k, t;
    for (k = 0; k < intent.keywords.length; k++) {
      var keyword = intent.keywords[k], words = keyword.split(" ");
      if (words.length > 1) {
        if (padded.indexOf(" " + keyword + " ") >= 0 || normalized.indexOf(keyword) >= 0) {
          score += words.length * words.length * 3;
        }
        continue;
      }
      var matched = false;
      for (t = 0; t < tokens.length; t++) {
        if (tokens[t] === keyword || (keyword.length >= 5 && tokens[t].indexOf(keyword) === 0)) { matched = true; break; }
      }
      if (matched) { score += 3; continue; }
      if (keyword.length >= 6) {
        for (t = 0; t < tokens.length; t++) {
          if (tokens[t].length >= 5 && lev(tokens[t], keyword) <= 1) { score += 3; break; }
        }
      }
    }
    return score;
  }
  var NO_COMBINE = { "prive": 1, "qui-es-tu": 1, "hors-sujet": 1, "critique": 1, "concurrent": 1, "bonjour": 1, "merci": 1, "au-revoir": 1 };
  // Employé loyal et limité : privé, critique, concurrent et hors sujet
  // clair passent avant le reste; jamais de réponse générale hors
  // Astronaute Jeunesse, jamais de critique d'Astronaute Jeunesse.
  var GUARD_INTENTS = ["prive", "critique", "concurrent", "hors-sujet"];
  function isHomeworkCalculation(question) {
    var normalized = normalize(question);
    var hasCalculation = /\b\d+\s*(x|plus|moins|fois|divise par)\s*\d+\b/.test(normalized) ||
      /\d\s*[+\-*/=]\s*\d/.test(question);
    if (!hasCalculation) return false;
    return !/(inscri|prix|cout|tarif|programme|session|cours|ecole|enfant)/.test(normalized);
  }
  function scoredIntents(question) {
    var normalized = normalize(question);
    if (!normalized) return [];
    var tokens = normalized.split(" "), scored = [], i;
    for (i = 0; i < DATA.intents.length; i++) {
      var s = scoreIntent(DATA.intents[i], normalized, tokens);
      if (s >= 3) scored.push({ intent: DATA.intents[i], index: i, score: s });
    }
    scored.sort(function (a, b) { return b.score - a.score || a.index - b.index; });
    return scored;
  }
  function combineAnswer(scored) {
    if (!scored.length) return null;
    for (var g = 0; g < GUARD_INTENTS.length; g++) {
      for (var i = 0; i < scored.length; i++) {
        if (scored[i].intent.id === GUARD_INTENTS[g] && scored[i].score >= 6) return scored[i].intent.answer;
      }
    }
    var best = scored[0], second = scored[1];
    if (second && !NO_COMBINE[best.intent.id] && !NO_COMBINE[second.intent.id] &&
        second.score >= 6 && second.score >= best.score * 0.5 &&
        !(best.intent.answer.indexOf("programme clé en main") >= 0 &&
          second.intent.answer.indexOf("programme clé en main") >= 0)) {
      return best.intent.answer + "\n\n" + second.intent.answer;
    }
    return best.intent.answer;
  }
  // --- Assistant débrouillard : cherche dans ce qu'il a appris, puis en
  // direct dans les pages publiques du site (même domaine), sans inventer.
  var STOP = {};
  DATA.stopwords.forEach(function (w) { STOP[w] = 1; });
  function contentTokens(question) {
    var seen = {}, out = [], parts = normalize(question).split(" "), i;
    for (i = 0; i < parts.length; i++) {
      var t = parts[i];
      if (t.length < 3 || STOP[t] || seen[t]) continue;
      seen[t] = 1; out.push(t);
    }
    return out;
  }
  function stem(w) {
    return w.length > 4 && (w.charAt(w.length - 1) === "s" || w.charAt(w.length - 1) === "x") ? w.slice(0, -1) : w;
  }
  function tokenMatches(q, p) {
    if (q === p) return true;
    var a = stem(q), b = stem(p);
    if (a === b) return true;
    if (a.length >= 5 && b.length >= 5 && (a.indexOf(b) === 0 || b.indexOf(a) === 0)) return true;
    if (a.length >= 6 && b.length >= 5 && lev(a, b) <= 1) return true;
    return false;
  }
  function scorePassage(text, queryTokens) {
    if (!queryTokens.length) return { matched: 0, coverage: 0, score: 0 };
    var pt = normalize(text).split(" ").filter(Boolean), matched = 0, score = 0, i, j;
    for (i = 0; i < queryTokens.length; i++) {
      var hit = false;
      for (j = 0; j < pt.length; j++) { if (tokenMatches(queryTokens[i], pt[j])) { hit = true; break; } }
      if (hit) { matched++; score += queryTokens[i].length >= 7 ? 2 : 1; }
    }
    var padded = " " + pt.join(" ") + " ";
    for (i = 0; i + 1 < queryTokens.length; i++) {
      if (padded.indexOf(" " + queryTokens[i] + " " + queryTokens[i + 1] + " ") >= 0) score += 2;
    }
    return { matched: matched, coverage: matched / queryTokens.length, score: score };
  }
  function isSafePassage(text) {
    if (/\d+(?:[.,]\d+)?\s*(\$|dollars?)/i.test(text)) return false;
    if (/\d{3}[-.\s]\d{3}[-.\s]\d{4}/.test(text)) return false;
    var emails = text.match(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/gi) || [], i;
    for (i = 0; i < emails.length; i++) {
      if (emails[i].toLowerCase() !== "astronautejeunesse@gmail.com") return false;
    }
    if (/liste des (eleves|élèves)|nom des (eleves|élèves)/i.test(text)) return false;
    return true;
  }
  function cleanPassage(text) {
    var cleaned = text.replace(/\s+/g, " ").trim().replace(/^[\s•·\-–—]+/, "");
    if (cleaned.length > 340) {
      var cut = cleaned.slice(0, 340);
      var last = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf(" !"), cut.lastIndexOf(" ?"));
      cleaned = last > 120 ? cut.slice(0, last + 1) : cut.trim() + "…";
    }
    if (cleaned && !/[.!?…]$/.test(cleaned)) cleaned += ".";
    if (cleaned) cleaned = cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
    return cleaned;
  }
  function bestPassage(passages, queryTokens) {
    var best = null, i;
    for (i = 0; i < passages.length; i++) {
      if (!isSafePassage(passages[i].text)) continue;
      var s = scorePassage(passages[i].text, queryTokens);
      var total = s.score + (passages[i].live ? 0.5 : 0);
      if (!best || total > best.score.score + (best.passage.live ? 0.5 : 0)) best = { passage: passages[i], score: s };
    }
    return best;
  }
  function passageIsStrong(s, queryTokens) {
    if (queryTokens.length === 1) return s.matched === 1 && queryTokens[0].length >= 6;
    return s.matched >= 2 && s.coverage >= 0.5;
  }
  var foundAnswersShown = 0;
  function formatFoundAnswer(passage) {
    var answer = cleanPassage(passage.text);
    if (!answer || answer.indexOf("astronautejeunesse@gmail.com") >= 0) return answer;
    foundAnswersShown += 1;
    if (foundAnswersShown === 1 || foundAnswersShown % 4 === 0) {
      return answer + "\n\n" + DATA.otherQuestion;
    }
    return answer;
  }
  function learnedPassages() {
    var out = [], i, j;
    for (i = 0; i < DATA.intents.length; i++) {
      if (NO_COMBINE[DATA.intents[i].id]) continue;
      var sentences = DATA.intents[i].answer.split(/(?<=[.!?])\s+/);
      for (j = 0; j < sentences.length; j++) {
        var t = sentences[j].trim();
        if (t.length >= 45) out.push({ page: "", path: "", text: t });
      }
    }
    return out;
  }
  function decodeEntities(text) {
    return text.replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&").replace(/&lt;/gi, "<")
      .replace(/&gt;/gi, ">").replace(/&quot;/gi, '"').replace(/&#0?39;|&apos;/gi, "'")
      .replace(/&#(\d+);/g, function (_, code) { return String.fromCharCode(Number(code)); });
  }
  function extractPassages(html, page, path) {
    var noNoise = html.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<nav[\s\S]*?<\/nav>/gi, " ").replace(/<header[\s\S]*?<\/header>/gi, " ")
      .replace(/<footer[\s\S]*?<\/footer>/gi, " ");
    var text = decodeEntities(noNoise.replace(/<\/(p|li|h1|h2|h3|h4|div|section|article|br)>/gi, "\n")
      .replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, " "));
    var out = [], lines = text.split("\n"), i, j;
    for (i = 0; i < lines.length; i++) {
      var cleaned = lines[i].replace(/\s+/g, " ").trim();
      if (cleaned.length < 35) continue;
      if (cleaned.length <= 620) { out.push({ page: page, path: path, text: cleaned, live: true }); continue; }
      var chunk = "", sentences = cleaned.split(/(?<=[.!?])\s+/);
      for (j = 0; j < sentences.length; j++) {
        if ((chunk + " " + sentences[j]).length > 340 && chunk) {
          out.push({ page: page, path: path, text: chunk.trim(), live: true }); chunk = sentences[j];
        } else { chunk = chunk ? chunk + " " + sentences[j] : sentences[j]; }
      }
      if (chunk.trim().length >= 35) out.push({ page: page, path: path, text: chunk.trim(), live: true });
    }
    return out;
  }
  function discoverPaths(html, known) {
    var found = [], hrefs = html.match(/href="([^"]+)"/gi) || [], i;
    for (i = 0; i < hrefs.length; i++) {
      var raw = hrefs[i].replace(/^href="/i, "").replace(/"$/, ""), path = raw;
      if (/^https?:\/\//i.test(raw)) {
        try {
          var url = new URL(raw);
          if (url.hostname.indexOf("astronautejeunesse.ca") < 0) continue;
          path = url.pathname;
        } catch (e) { continue; }
      }
      if (path.charAt(0) !== "/" || path.charAt(1) === "/") continue;
      path = path.split("#")[0].split("?")[0];
      var lower = path.toLowerCase();
      if (lower.indexOf("espace-jeu") >= 0 || lower.indexOf("espace-jeux") >= 0 || lower === "/cart" ||
          /\.(png|jpe?g|css|js|xml|ico|svg|webp)$/i.test(lower)) continue;
      if (!known[path] && found.indexOf(path) < 0) found.push(path);
    }
    return found.slice(0, 3);
  }
  var siteCache = null;
  function fetchPage(path) {
    var controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = controller ? setTimeout(function () { controller.abort(); }, 2500) : null;
    return fetch(window.location.origin + path, controller ? { signal: controller.signal } : undefined)
      .then(function (r) { return r.ok ? r.text() : null; })
      .catch(function () { return null; })
      .then(function (html) { if (timer) clearTimeout(timer); return html; });
  }
  function pageLabel(path) {
    for (var i = 0; i < DATA.sitePages.length; i++) if (DATA.sitePages[i].path === path) return DATA.sitePages[i].label;
    var slug = path.replace(/^\//, "").replace(/-/g, " ").trim();
    return slug ? slug.charAt(0).toUpperCase() + slug.slice(1) : "Accueil";
  }
  function loadSitePassages() {
    var known = {};
    DATA.sitePages.forEach(function (p) { known[p.path] = 1; });
    return Promise.all(DATA.sitePages.map(function (p) {
      return fetchPage(p.path).then(function (html) { return { path: p.path, label: p.label, html: html }; });
    })).then(function (pages) {
      var passages = [], extra = {};
      pages.forEach(function (page) {
        if (!page.html) return;
        passages = passages.concat(extractPassages(page.html, page.label, page.path));
        discoverPaths(page.html, known).forEach(function (path) { extra[path] = 1; });
      });
      var extraPaths = Object.keys(extra).slice(0, 3);
      return Promise.all(extraPaths.map(function (path) {
        return fetchPage(path).then(function (html) { return { path: path, html: html }; });
      })).then(function (extras) {
        extras.forEach(function (ex) {
          if (ex.html) passages = passages.concat(extractPassages(ex.html, pageLabel(ex.path), ex.path));
        });
        return passages.filter(function (p) { return isSafePassage(p.text); });
      });
    });
  }
  function answerQuestion(question) {
    // Employé loyal et limité : un calcul d'aide aux devoirs est hors sujet.
    if (isHomeworkCalculation(question)) return Promise.resolve(DATA.loyalRedirect);
    // Couche 1 : réponses apprises qui correspondent bien.
    var scored = scoredIntents(question), best = scored[0];
    if (best && NO_COMBINE[best.intent.id]) return Promise.resolve(combineAnswer(scored) || DATA.fallback);
    if (best && best.score >= 6) return Promise.resolve(combineAnswer(scored) || DATA.fallback);
    var queryTokens = contentTokens(question);
    var learned = bestPassage(learnedPassages(), queryTokens);
    if (learned && passageIsStrong(learned.score, queryTokens) && learned.score.coverage >= 0.75) {
      return Promise.resolve(formatFoundAnswer(learned.passage));
    }
    function afterSite(livePassages) {
      var live = livePassages ? bestPassage(livePassages, queryTokens) : null;
      if (live && passageIsStrong(live.score, queryTokens)) return formatFoundAnswer(live.passage);
      var memory = bestPassage(DATA.siteKnowledge, queryTokens);
      if (memory && passageIsStrong(memory.score, queryTokens)) return formatFoundAnswer(memory.passage);
      if (best) return combineAnswer(scored) || DATA.fallback;
      if (learned && passageIsStrong(learned.score, queryTokens)) {
        return formatFoundAnswer(learned.passage);
      }
      return DATA.fallback;
    }
    // Couche 2 : recherche en direct dans le site, échec silencieux.
    if (!queryTokens.length || typeof fetch === "undefined") return Promise.resolve(afterSite(null));
    if (!siteCache) siteCache = loadSitePassages();
    return siteCache.then(afterSite).catch(function () { siteCache = null; return afterSite(null); });
  }
  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  }
  function init() {
    if (document.getElementById("ajx-root")) return;
    var style = document.createElement("style");
    style.textContent = "\n.ajx-btn{position:fixed;right:18px;bottom:18px;z-index:99998;display:flex;align-items:center;gap:9px;background:#ff8a1e;color:#231100;border:none;border-radius:999px;padding:8px 20px 8px 8px;font-family:inherit;font-weight:800;font-size:16px;cursor:pointer;box-shadow:0 10px 28px rgba(0,0,0,.45)}\n.ajx-btn img{width:38px;height:38px;border-radius:50%;display:block}\n.ajx-btn:hover{background:#ffa03d}\n.ajx-win{position:fixed;right:18px;bottom:88px;z-index:99999;width:min(384px,calc(100vw - 24px));height:min(580px,calc(100dvh - 112px));display:none;flex-direction:column;border-radius:22px;overflow:hidden;background:linear-gradient(180deg,#0d2a5c,#071a3d);border:1px solid rgba(120,180,255,.4);box-shadow:0 24px 60px rgba(0,0,0,.55);color:#f4f8ff;font-family:inherit}\n.ajx-win.ajx-open{display:flex}\n.ajx-win.ajx-large{left:12px;right:12px;top:12px;bottom:12px;width:auto;height:auto}\n@media (min-width:700px){.ajx-win.ajx-large{left:50%;right:auto;transform:translateX(-50%);width:min(880px,94vw);top:4dvh;bottom:4dvh;height:auto}}\n.ajx-head{display:flex;align-items:center;gap:11px;padding:13px 15px;background:rgba(255,255,255,.06);border-bottom:1px solid rgba(120,180,255,.25)}\n.ajx-head img{width:46px;height:46px;border-radius:50%;display:block}\n.ajx-title{font-weight:800;font-size:16px;line-height:1.2}\n.ajx-sub{font-size:12.5px;color:#a9c3e8;line-height:1.3}\n.ajx-close{margin-left:auto;background:rgba(255,255,255,.1);color:#f4f8ff;border:none;width:36px;height:36px;border-radius:50%;font-size:18px;cursor:pointer;flex:none}\n.ajx-expand{margin-left:auto;background:rgba(255,255,255,.1);color:#f4f8ff;border:none;width:36px;height:36px;border-radius:50%;font-size:16px;cursor:pointer;flex:none;display:flex;align-items:center;justify-content:center}\n.ajx-expand + .ajx-close{margin-left:8px}\n.ajx-msgs{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px}\n.ajx-bubble{max-width:86%;padding:10px 13px;border-radius:16px;font-size:15px;line-height:1.45;white-space:pre-line;word-wrap:break-word}\n.ajx-bot{align-self:flex-start;background:rgba(255,255,255,.1);border-bottom-left-radius:4px}\n.ajx-user{align-self:flex-end;background:#ff8a1e;color:#231100;font-weight:700;border-bottom-right-radius:4px}\n.ajx-bubble a{color:#7ee2ff;font-weight:700;text-decoration:underline;text-underline-offset:2px;overflow-wrap:anywhere}\n.ajx-user a{color:#231100}\n.ajx-typing{align-self:flex-start;background:rgba(255,255,255,.1);border-radius:16px;border-bottom-left-radius:4px;padding:12px 15px;display:flex;gap:5px}\n.ajx-typing span{width:7px;height:7px;border-radius:50%;background:#a9c3e8;animation:ajxblink 1s infinite}\n.ajx-typing span:nth-child(2){animation-delay:.18s}\n.ajx-typing span:nth-child(3){animation-delay:.36s}\n@keyframes ajxblink{0%,100%{opacity:.25}50%{opacity:1}}\n.ajx-chips{display:flex;flex-wrap:wrap;gap:6px;padding:4px 12px 8px}\n.ajx-chip{background:transparent;border:1px solid rgba(79,216,255,.55);color:#bfe9ff;border-radius:999px;padding:7px 12px;font-family:inherit;font-size:13px;font-weight:600;cursor:pointer}\n.ajx-chip:hover{background:rgba(79,216,255,.15)}\n.ajx-form{display:flex;gap:8px;padding:11px 12px;border-top:1px solid rgba(120,180,255,.25);background:rgba(0,0,0,.18)}\n.ajx-input{flex:1;min-width:0;border:none;outline:none;border-radius:999px;padding:11px 15px;font-family:inherit;font-size:16px;color:#10203f;background:#fff}\n.ajx-send{flex:none;width:46px;height:46px;border:none;border-radius:50%;background:#ff8a1e;color:#231100;font-size:19px;font-weight:800;cursor:pointer}\n@media (max-width:520px){.ajx-win{right:12px;left:12px;width:auto;bottom:84px}.ajx-btn{right:12px;bottom:12px}}\n@media (prefers-reduced-motion:reduce){.ajx-typing span{animation:none}}\n";
    document.head.appendChild(style);
    var root = el("div"); root.id = "ajx-root";
    var win = el("div", "ajx-win");
    win.setAttribute("role", "dialog");
    win.setAttribute("aria-label", "Assistant Astronaute Jeunesse");
    var head = el("div", "ajx-head");
    var headImg = el("img"); headImg.src = DATA.logo; headImg.alt = "Logo Astronaute Jeunesse";
    var headText = el("div");
    headText.appendChild(el("div", "ajx-title", "Assistant Astronaute Jeunesse"));
    headText.appendChild(el("div", "ajx-sub", "Questions des parents et des écoles"));
    var expandBtn = el("button", "ajx-expand", "\u26f6");
    expandBtn.type = "button";
    expandBtn.setAttribute("aria-label", "Agrandir l'assistant");
    expandBtn.setAttribute("aria-pressed", "false");
    expandBtn.title = "Agrandir";
    var closeBtn = el("button", "ajx-close", "\u00d7");
    closeBtn.type = "button";
    closeBtn.setAttribute("aria-label", "Fermer l'assistant");
    head.appendChild(headImg); head.appendChild(headText); head.appendChild(expandBtn); head.appendChild(closeBtn);
    var msgs = el("div", "ajx-msgs");
    var chips = el("div", "ajx-chips");
    var form = el("form", "ajx-form");
    var input = el("input", "ajx-input");
    input.type = "text";
    input.placeholder = "Écris ta question…";
    input.setAttribute("aria-label", "Écris ta question");
    input.maxLength = 300;
    var sendBtn = el("button", "ajx-send", "\u27a4");
    sendBtn.type = "submit";
    sendBtn.setAttribute("aria-label", "Envoyer la question");
    form.appendChild(input); form.appendChild(sendBtn);
    win.appendChild(head); win.appendChild(msgs); win.appendChild(chips); win.appendChild(form);
    var btn = el("button", "ajx-btn");
    btn.type = "button";
    btn.setAttribute("aria-label", "Pose ta question à l'assistant Astronaute Jeunesse");
    var btnImg = el("img"); btnImg.src = DATA.logo; btnImg.alt = "";
    btn.appendChild(btnImg);
    btn.appendChild(el("span", "", "Pose ta question"));
    root.appendChild(win); root.appendChild(btn);
    document.body.appendChild(root);
    function scrollDown() { msgs.scrollTop = msgs.scrollHeight; }
    function addBubble(text, cls) {
      var bubble = el("div", "ajx-bubble " + cls);
      var email = "astronautejeunesse@gmail.com";
      var parts = text.split(email);
      parts.forEach(function (part, i) {
        bubble.appendChild(document.createTextNode(part));
        if (i < parts.length - 1) {
          var link = el("a", "", email);
          link.href = "mailto:" + email;
          bubble.appendChild(link);
        }
      });
      msgs.appendChild(bubble); scrollDown();
      return bubble;
    }
    function ask(question) {
      var q = question.trim();
      if (!q) return;
      addBubble(q, "ajx-user");
      var typing = el("div", "ajx-typing");
      typing.appendChild(el("span")); typing.appendChild(el("span")); typing.appendChild(el("span"));
      msgs.appendChild(typing); scrollDown();
      var started = Date.now();
      answerQuestion(q).then(function (answer) {
        var wait = Math.max(0, 650 - (Date.now() - started));
        setTimeout(function () {
          if (typing.parentNode) typing.parentNode.removeChild(typing);
          addBubble(answer, "ajx-bot");
        }, wait);
      });
    }
    addBubble(DATA.greeting, "ajx-bot");
    DATA.suggested.forEach(function (question) {
      var chip = el("button", "ajx-chip", question);
      chip.type = "button";
      chip.addEventListener("click", function () { ask(question); });
      chips.appendChild(chip);
    });
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      ask(input.value);
      input.value = "";
    });
    btn.addEventListener("click", function () {
      win.classList.toggle("ajx-open");
      if (win.classList.contains("ajx-open") && window.innerWidth > 640) input.focus();
    });
    function setExpanded(expanded) {
      if (expanded) win.classList.add("ajx-large"); else win.classList.remove("ajx-large");
      expandBtn.setAttribute("aria-label", expanded ? "Réduire l'assistant" : "Agrandir l'assistant");
      expandBtn.setAttribute("aria-pressed", expanded ? "true" : "false");
      expandBtn.title = expanded ? "Réduire" : "Agrandir";
      expandBtn.textContent = expanded ? "\u2922" : "\u26f6";
      scrollDown();
    }
    expandBtn.addEventListener("click", function () {
      setExpanded(!win.classList.contains("ajx-large"));
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && win.classList.contains("ajx-large")) setExpanded(false);
    });
    closeBtn.addEventListener("click", function () { win.classList.remove("ajx-open"); setExpanded(false); });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();