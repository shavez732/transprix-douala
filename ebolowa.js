const configEbolowa = {
    nom: "Ebolowa",
    urlCSV: "",
    bareme: function(km) {
        if (km <= 2.5) return { moto: 100, taxi: 100 };
        if (km <= 5.5) return { moto: 200, taxi: 200 };
        if (km <= 8.0) return { moto: 300, taxi: 300 };
        if (km <= 10.5) return { moto: 400, taxi: 400 };
        if (km <= 15.8) return { moto: 500, taxi: 500 };
        if (km <= 18.0) return { moto: 600, taxi: 600 };
        if (km <= 23.0) return { moto: 700, taxi: 750 };
        if (km <= 28.0) return { moto: 850, taxi: 900 };
        if (km <= 34.0) return { moto: 1000, taxi: 1050 };
        if (km <= 40.0) return { moto: 1150, taxi: 1200 };
        if (km <= 45.0) return { moto: 1300, taxi: 1350 };
        return { moto: 1500, taxi: 1500 };
    },
    lieux: {
        // --- BASE D'ORIGINE (1/3) ---
"hotel de ville d'ebolowa": { lat: 2.91777, lon: 11.14523, axe: true },
"prefecture du departement de la mvila": { lat: 2.92342, lon: 11.15976, axe: true },
"elecam antenne communale d'ebolowa": { lat: 2.92138, lon: 11.15974, axe: true },
"esir ebolowa (commissariat)": { lat: 2.92616, lon: 11.16254, axe: true },
"hopital regional d'ebolowa": { lat: 2.92506, lon: 11.15617, axe: true },
"11e bim": { lat: 2.92431, lon: 11.16054, axe: true },
"cathedrale saints-anne-et-joachim d'abang": { lat: 2.93348, lon: 11.13413, axe: false },
"monument martin paul samba": { lat: 2.91042, lon: 11.14858, axe: true },
"services du gouverneur de la region du sud": { lat: 2.91921, lon: 11.14525, axe: true },
        // --- BLOC 2 (2/...) ---
        "campost ebolowa": { lat: 2.92292, lon: 11.14964, axe: true },
        "lycee technique d'ebolowa": { lat: 2.93016, lon: 11.16744, axe: false },
        "cca bank ebolowa": { lat: 2.92051, lon: 11.15130, axe: true },
        "credit foncier du cameroun ebolowa": { lat: 2.91938, lon: 11.15232, axe: true },
        "hotel la sante": { lat: 2.92389, lon: 11.15452, axe: false },
        "tradex ebolowa": { lat: 2.91981, lon: 11.15226, axe: true },
        "la regionale ebolowa": { lat: 2.92083, lon: 11.14996, axe: true },
        "decanat faculte des sciences universite d'ebolowa": { lat: 2.92721, lon: 11.15475, axe: false },
        "ecole publique bilingue d'application groupe a et b": { lat: 2.92749, lon: 11.16402, axe: false },
        // --- BLOC 3 (3/...) ---
        "ecole pere paul": { lat: 2.91170, lon: 11.14759, axe: false },
        "regina therese hotel": { lat: 2.94245, lon: 11.16349, axe: false },
        "hotel de police d'ebolowa": { lat: 2.91953, lon: 11.14814, axe: true },
        "hotels les destinees": { lat: 2.92465, lon: 11.16164, axe: false },
        "bertha hotel jc bar": { lat: 2.91644, lon: 11.16569, axe: false },
        "mission catholique notre dame de fatima saint jean bosco": { lat: 2.91770, lon: 11.15310, axe: false },
        "centre de sante l'emmergence": { lat: 2.92569, lon: 11.16217, axe: false },
        "mvila hotel": { lat: 2.9165366, lon: 11.1500309, axe: false },
        "hotel le relais": { lat: 2.897222, lon: 11.152048, axe: false },
                // --- BLOC 4 (4/...) ---
        "buca voyages": { lat: 2.91031, lon: 11.15605, axe: false },
        "mvila voyages": { lat: 2.91050, lon: 11.15640, axe: false },
        "lycee classique et moderne d'ebolowa": { lat: 2.91799, lon: 11.16535, axe: false },
        "facultes des sciences juridiques et politiques universite d'ebolowa": { lat: 2.91907, lon: 11.16498, axe: false },
        "delegation regionale du ministere des enseignements secondaires du sud": { lat: 2.92005, lon: 11.16488, axe: false },
        "centre medical le bon berger": { lat: 2.92114, lon: 11.16344, axe: false },
        "eglise presbyterienne camerounaise": { lat: 2.90892, lon: 11.15773, axe: false },
        "delegation de la mvila minepn dd": { lat: 2.92307, lon: 11.17033, axe: false },
        "village artisanal regional d'ebolowa": { lat: 2.91184, lon: 11.16001, axe: false },
        "ecole publique garnison militaire mekalat yevol": { lat: 2.92301, lon: 11.17077, axe: false },
                // --- BLOC 5 (5/...) ---
        "pharmacie du bercail": { lat: 2.920650, lon: 11.151131, axe: true },
        "pharmacie de la mvila": { lat: 2.919263, lon: 11.151263, axe: true },
        "scb cameroun ebolowa": { lat: 2.921275, lon: 11.148506, axe: true },
        "afriland first bank ebolowa": { lat: 2.920006, lon: 11.152131, axe: true },
        "societe generale ebolowa": { lat: 2.919144, lon: 11.151125, axe: true },
        "service de district de sante d'ebolowa": { lat: 2.92086, lon: 11.14664, axe: true },
        "ets nyangono du sud": { lat: 2.9188375, lon: 11.1520156, axe: true },
        "administration penitentiaire du sud": { lat: 2.92135, lon: 11.14716, axe: true },
        "ecole privee la grace": { lat: 2.91335, lon: 11.15434, axe: false },
        "ecole maternelle de nko'ovos b": { lat: 2.92026, lon: 11.15356, axe: false },
        "ecole publique martin paul samba": { lat: 2.91148, lon: 11.14841, axe: false },
                // --- BLOC 6 (6/...) ---
        "conseil regional du sud": { lat: 2.9206875, lon: 11.1471875, axe: true },
        "lycee d'ebolowa (lycee blanc)": { lat: 2.9373125, lon: 11.1660625, axe: false },
        "college bonneau": { lat: 2.9363125, lon: 11.1315625, axe: false },
        "ariston hotel": { lat: 2.9418125, lon: 11.1644375, axe: false },
        "hotel belle etoile": { lat: 2.93718, lon: 11.16545, axe: false },
        "hotel 6eme sens": { lat: 2.92338, lon: 11.14643, axe: true },
        "paroisse marie reine des apotres d'angale": { lat: 2.93696, lon: 11.16782, axe: false },
        "centre de sante soins et preventif d'ebolowa": { lat: 2.93579, lon: 11.16229, axe: false },
        "sante sans prix": { lat: 2.93748, lon: 11.16891, axe: false },
        "prison centrale d'ebolowa": { lat: 2.92102, lon: 11.14305, axe: true },
                // --- ADMINISTRATIONS, MAIRIES & DÉLÉGATIONS RÉGIONALES (BLOC 7A - EBOLOWA) ---
        "hôtel de ville d'ebolowa 2e (mairie d'arrondissement - angalé)": { lat: 2.93620, lon: 11.16680, axe: true },
        "sous-préfecture d'ebolowa 2e (angalé - ebolowa)": { lat: 2.93540, lon: 11.16600, axe: true },
        "délégation régionale des forêts et de la faune du sud (minfof - angalé)": { lat: 2.93550, lon: 11.16760, axe: true },
        "délégation régionale de l'agriculture et du développement rural (minader sud)": { lat: 2.92180, lon: 11.15050, axe: true },
        "centre d'information et d'orientation d'ebolowa (minfopra / minefop)": { lat: 2.93281, lon: 11.15653, axe: true },
                // --- ADMINISTRATIONS, TRIBUNAUX, IMPÔTS, CNPS & CONSULAT (BLOC 7B - EBOLOWA) ---
        "palais de justice d'ebolowa / cour d'appel du sud (nko'ovos)": { lat: 2.91954, lon: 11.14632, axe: true },
        "centre régional des impôts du sud / cflp mvila (centre-ville)": { lat: 2.92219, lon: 11.14931, axe: true },
        "cnps ebolowa - centre de prévoyance sociale (secteur administratif)": { lat: 2.91994, lon: 11.16706, axe: true },
        "consulat général de guinée équatoriale à ebolowa (ebolowa-si i)": { lat: 2.91680, lon: 11.14450, axe: true },
        "hôtel de ville d'ebolowa 1er (mairie d'arrondissement - centre-ville)": { lat: 2.91820, lon: 11.14600, axe: true },
        // --- DÉLÉGATIONS RÉGIONALES TECHNIQUES & EMPLOI (BLOC 7C - EBOLOWA) ---
        "délégation régionale des travaux publics du sud (mintp - nko'ovos)": { lat: 2.91880, lon: 11.14560, axe: true },
        "délégation régionale des transports du sud (mintransports - nko'ovos)": { lat: 2.91940, lon: 11.14680, axe: true },
        "délégation régionale de la santé publique du sud (drsp - centre administratif)": { lat: 2.92120, lon: 11.14700, axe: true },
        "délégation régionale de l'eau et de l'énergie du sud (minee - nko'ovos)": { lat: 2.91850, lon: 11.14510, axe: true },
        "délégation régionale des domaines, du cadastre et des affaires foncières (mindcaf sud)": { lat: 2.91910, lon: 11.14620, axe: true },
        "fonds national de l'emploi - agence régionale du sud (fne ebolowa - centre-ville)": { lat: 2.92250, lon: 11.14920, axe: true },
        // --- DÉLÉGATIONS RÉGIONALES & SERVICES PUBLICS SUPPLÉMENTAIRES (BLOC 7D - CLÔTURE ADMINISTRATIONS EBOLOWA) ---
        "délégation régionale de l'éducation de base du sud (minedub - ebolowa)": { lat: 2.93002, lon: 11.15036, axe: true },
        "délégation régionale de la communication du sud (mincom - quartier pascale)": { lat: 2.92190, lon: 11.14890, axe: true },
        "délégation régionale des affaires sociales du sud (minas - quartier pascale)": { lat: 2.92205, lon: 11.14910, axe: true },
        "délégation régionale du commerce du sud (mincommerce - centre administratif)": { lat: 2.92280, lon: 11.15850, axe: true },
        "délégation régionale de l'environnement du sud (minepded - centre administratif)": { lat: 2.92310, lon: 11.15910, axe: true },
        "délégation régionale des sports et de l'éducation physique du sud (minsep - ebolowa)": { lat: 2.92360, lon: 11.15940, axe: true },
        "délégation régionale de la jeunesse et de l'éducation civique (minjec / cmpj ebolowa)": { lat: 2.92380, lon: 11.16010, axe: true },
        "délégation régionale des pme, de l'économie sociale et de l'artisanat (minpmeesa sud)": { lat: 2.91220, lon: 11.15960, axe: true },
        "délégation régionale des mines, de l'industrie et du développement technologique (minmidt sud)": { lat: 2.91960, lon: 11.14740, axe: true },
        "trésorerie générale d'ebolowa (trésor public - centre administratif nko'ovos)": { lat: 2.91900, lon: 11.14580, axe: true },
        "secteur des douanes du sud (administration des douanes - centre-ville ebolowa)": { lat: 2.92040, lon: 11.14860, axe: true },

                // --- MARCHÉS & ESPACES COMMERCIAUX (EBOLOWA) ---
        "marche du lac": { lat: 2.9221125, lon: 11.1534219, axe: true },
        "marche new-bell": { lat: 2.9266875, lon: 11.1448281, axe: true },
                // --- MARCHÉS & ESPACES COMMERCIAUX (EBOLOWA) ---
        "marche oyenga (marche mfoumou)": { lat: 2.92471, lon: 11.15109, axe: true },
        "marche samba": { lat: 2.91086, lon: 11.14912, axe: false },
        // --- MARCHÉS & ESPACES COMMERCIAUX (EBOLOWA) ---
"marche mvila": { lat: 2.90069, lon: 11.15106, axe: false },
"marche (secteur credit foncier)": { lat: 2.92065, lon: 11.15250, axe: true },
"marche rural de vivres d'ebolowa ii": { lat: 2.9225665, lon: 11.1542397, axe: true },
        // --- MARCHÉS DE QUARTIER, SUPERMARCHÉS & BOULANGERIES (BLOC 8A NETTOYÉ - EBOLOWA) ---
        "marché d'angalé (marché de quartier - angalé ebolowa)": { lat: 2.93650, lon: 11.16700, axe: true },
        "marché de mekalat (marché de proximité - mekalat yevol ebolowa)": { lat: 2.92280, lon: 11.16950, axe: false },
        "supermarché / alimentation générale du centre-ville (axe campost - ebolowa)": { lat: 2.92230, lon: 11.14980, axe: true },
        "boulangerie & pâtisserie centrale d'ebolowa (centre commercial)": { lat: 2.92160, lon: 11.15040, axe: true },
        "boulangerie d'angalé (axe principal angalé - ebolowa)": { lat: 2.93580, lon: 11.16650, axe: true },
        // --- MARCHÉS, BOULANGERIES, SUPERMARCHÉS & ESPACES COMMERCIAUX (BLOC 8 COMPLET - EBOLOWA) ---
        "boulangerie pâtisserie alimentation deli (centre-ville - ebolowa)": { lat: 2.91981, lon: 11.15087, axe: true },
        "marché d'angalé (marché de quartier - angalé ebolowa)": { lat: 2.93650, lon: 11.16700, axe: true },
        "marché de mekalat (marché de proximité - mekalat yevol ebolowa)": { lat: 2.92280, lon: 11.16950, axe: false },
        "marché d'abang (marché de proximité - abang ebolowa)": { lat: 2.93250, lon: 11.13550, axe: false },
        "marché d'elat (marché de quartier - elat ebolowa)": { lat: 2.91250, lon: 11.15850, axe: true },
        "marché de la ville - ebolowa 2 (secteur administratif ebolowa ii)": { lat: 2.93480, lon: 11.16520, axe: true },
        "cité du marché des affaires de nko'ovos-mekalat-angalé (rue madignol - ebolowa)": { lat: 2.92450, lon: 11.16350, axe: true },
        "quincaillerie maa bilone (axe angalé / mekalat - ebolowa)": { lat: 2.93656, lon: 11.16731, axe: true },
        "quincaillerie soleil du sud (axe abang / new-bell - ebolowa)": { lat: 2.93544, lon: 11.12919, axe: true },
        "boutique officielle orange cameroun nko'ovos (centre commercial - ebolowa)": { lat: 2.92110, lon: 11.15030, axe: true },
        "agence & boutique mtn cameroon ebolowa (centre-ville - ebolowa)": { lat: 2.92140, lon: 11.15010, axe: true },
                // --- MARCHÉS SPÉCIALISÉS, SUPERMARCHÉS, DISTRIBUTION & COMMERCES VÉRIFIÉS (BLOC 8B - EBOLOWA) ---
        "marché aux poissons d'ebolowa (chambre froide & station aquacole - ebolowa)": { lat: 2.92650, lon: 11.15750, axe: true },
        "abattoir municipal d'ebolowa (boucherie centrale - secteur galaxie)": { lat: 2.90861, lon: 11.15342, axe: false },
        "lily shopp (supermarché & prêt-à-porter - centre-ville ebolowa)": { lat: 2.92374, lon: 11.14867, axe: true },
        "socopat sarl (agence de distribution alimentaire & gros - centre-ville ebolowa)": { lat: 2.91956, lon: 11.14964, axe: true },
        "desfa shop (espace commercial - rue su0004eb2 centre-ville ebolowa)": { lat: 2.92180, lon: 11.15120, axe: true },
        "librairie papeterie wapassi (ancien mille soleil - centre-ville ebolowa)": { lat: 2.92090, lon: 11.15060, axe: true },
        "quincaillerie super solaire (matériaux & équipements - centre-ville ebolowa)": { lat: 2.92290, lon: 11.15010, axe: true },
        "itel electronics store ebolowa (téléphonie & accessoires - centre commercial)": { lat: 2.92220, lon: 11.14950, axe: true },
        "ets foucaud & matériaux de construction (quincaillerie - axe marché mfoumou)": { lat: 2.92340, lon: 11.15180, axe: true },
        "boutique officielle orange cameroun mekalat (axe mekalat - ebolowa)": { lat: 2.92320, lon: 11.16850, axe: true },

        // --- ENSEIGNEMENT SUPÉRIEUR, UNIVERSITÉ D'EBOLOWA & INSTITUTS (BLOC 9A - EBOLOWA) ---
        "rectorat de l'université d'ebolowa (campus principal - rond-point an 2000)": { lat: 2.92631, lon: 11.15606, axe: true },
        "enset d'ebolowa - école normale supérieure d'enseignement technique (université d'ebolowa)": { lat: 2.92780, lon: 11.15520, axe: true },
        "faculté des sciences économiques et de gestion - fseg (université d'ebolowa)": { lat: 2.91960, lon: 11.16450, axe: true },
        "faculté des arts, lettres et sciences humaines - falsh (université d'ebolowa)": { lat: 2.92680, lon: 11.15410, axe: false },
        "isabee - institut supérieur d'agriculture, du bois, de l'eau et de l'environnement (ebolowa)": { lat: 2.92850, lon: 11.15380, axe: false },
        "eniet d'ebolowa - école normale d'instituteurs de l'enseignement technique (afanengong-evelé)": { lat: 2.91450, lon: 11.16200, axe: false },
        "enieg d'ebolowa - école normale d'instituteurs de l'enseignement général (ebolowa)": { lat: 2.92420, lon: 11.16550, axe: true },
        "école des infirmiers et techniciens médico-sanitaires d'ebolowa (minsanthé)": { lat: 2.92550, lon: 11.15680, axe: true },
        // --- LYCÉES PUBLICS, LYCÉES BILINGUES & ÉCOLES TECHNIQUES SPÉCIALISÉES (BLOC 9B - EBOLOWA) ---
        "lycée bilingue d'ebolowa (quartier angalé - ebolowa ii)": { lat: 2.93624, lon: 11.16712, axe: true },
        "école technique d'agriculture - eta d'ebolowa (axe rond-point an 2000)": { lat: 2.92777, lon: 11.15151, axe: true },
        "lycée technique d'ebolowa ii (secteur administratif ebolowa 2 - angalé)": { lat: 2.93450, lon: 11.16580, axe: true },
        "lycée bilingue d'ebolowa ii (angalé / mekalat - ebolowa)": { lat: 2.93520, lon: 11.16820, axe: true },
        "lycée d'ebolowa rural / lycée de biba-yemveng (périphérie est - ebolowa)": { lat: 2.94100, lon: 11.17450, axe: false },
        "lycée technique d'ebolowa-si / lycée technique rural (ebolowa i)": { lat: 2.91350, lon: 11.14200, axe: false },
        "centre linguistique pilote régional d'ebolowa (minedub / minesec)": { lat: 2.92160, lon: 11.14820, axe: true },
        "sarf / sm - section artisanale et rurale et section ménagère d'ebolowa": { lat: 2.92950, lon: 11.16650, axe: false },
        // --- COLLÈGES PRIVÉS, ÉCOLES PRIMAIRES PUBLIQUES, CONFESSIONNELLES & PRIVÉES (BLOC 9C - EBOLOWA) ---
        "collège adventiste d'ebolowa (ebolowa-si / axe ambam - ebolowa)": { lat: 2.91280, lon: 11.14650, axe: true },
        "collège protestant d'ebolowa / collège presbytérien d'elat (elat - ebolowa)": { lat: 2.90820, lon: 11.15820, axe: false },
        "collège privé laïc de la mvila (secteur nko'ovos - ebolowa)": { lat: 2.92150, lon: 11.15480, axe: true },
        "collège privé bilingue les pionniers d'ebolowa (angalé - ebolowa)": { lat: 2.93420, lon: 11.16450, axe: true },
        "école publique d'angalé (groupes i & ii - angalé ebolowa)": { lat: 2.93680, lon: 11.16620, axe: true },
        "école publique d'abang (quartier abang - ebolowa)": { lat: 2.93290, lon: 11.13480, axe: false },
        "école publique de new-bell ebolowa (secteur new-bell - ebolowa)": { lat: 2.92720, lon: 11.14520, axe: true },
        "école publique d'ebolowa-si (groupes i & ii - ebolowa-si)": { lat: 2.91580, lon: 11.14420, axe: true },
        "école catholique saint-joseph d'ebolowa (mission catholique nko'ovos)": { lat: 2.91810, lon: 11.15280, axe: false },
        "école primaire privée bilingue les étoiles d'ebolowa (mekalat - ebolowa)": { lat: 2.92350, lon: 11.16880, axe: false },

        // --- COMPLÉMENT ÉCOLES PRIMAIRES, COLLÈGES & INSTITUTS SUPÉRIEURS RÉPUTÉS (BLOC 9D - CLÔTURE ÉDUCATION EBOLOWA) ---
        "institut supérieur des sciences et technologies d'ebolowa - isste (nko'ovos)": { lat: 2.92240, lon: 11.15580, axe: true },
        "institut universitaire privé de la mvila - iupm (axe angalé - ebolowa)": { lat: 2.93180, lon: 11.16320, axe: true },
        "collège privé laïc de l'espoir d'ebolowa (secteur elat / mekalat)": { lat: 2.91420, lon: 11.16100, axe: false },
        "collège catholique saint-françois-xavier d'abang (abang - ebolowa)": { lat: 2.93410, lon: 11.13320, axe: false },
        "école publique d'elat (groupe i & ii - quartier elat ebolowa)": { lat: 2.90960, lon: 11.15680, axe: false },
        "école publique de mekalat yevol (quartier mekalat - ebolowa)": { lat: 2.92380, lon: 11.17120, axe: false },
        "école publique de nko'ovos (quartier nko'ovos - ebolowa)": { lat: 2.92080, lon: 11.15420, axe: true },
        "école maternelle publique d'ebolowa centre (secteur administratif)": { lat: 2.91890, lon: 11.14780, axe: true },
        "groupe scolaire bilingue privé la référence d'ebolowa (nko'ovos)": { lat: 2.92480, lon: 11.15820, axe: true },
        "groupe scolaire privé les colombes d'ebolowa (angalé - ebolowa)": { lat: 2.93550, lon: 11.16400, axe: true },


        
