var configBafoussam = {
    nom: "Bafoussam",
    urlCSV: "https://docs.google.com/spreadsheets/d/e/2PACX-1vT-MBVdqgowEtazoF95NsqBYs869SUVEZcGFoFSfBM6Wd-ltNwtlShpMbVcu7A2iCdrMR2G-zNHnbw1/pub?output=csv",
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
    classificationEntreprises: {
        "chefferie de bamougoum": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Loisirs, tourisme et attractions"
        },
        "chefferie baleng": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Loisirs, tourisme et attractions"
        },
        "porte (city_gate 5.5105990, 10.4096921)": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Loisirs, tourisme et attractions"
        },
        "porte (city_gate 5.5106497, 10.4113001)": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Loisirs, tourisme et attractions"
        },
        "porte (city_gate 5.5113305, 10.4109460)": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Loisirs, tourisme et attractions"
        },
        "monument du cinquantenaire": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Loisirs, tourisme et attractions"
        },
        "monument wanko": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Loisirs, tourisme et attractions"
        },
        "stade municipal de bamendzi": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Équipements sportifs et terrains de sport"
        },
        "chefferie supérieure de bafoussam": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Loisirs, tourisme et attractions"
        },
        "stade chefferie": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Équipements sportifs et terrains de sport"
        },
        "stade football": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Équipements sportifs et terrains de sport"
        },
        "stade handball": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Équipements sportifs et terrains de sport"
        },
        "stade basket": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Équipements sportifs et terrains de sport"
        },
        "rond-point biao (grass 5.4775463, 10.4176218)": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Loisirs, tourisme et attractions"
        },
        "rond-point du palais de justice (grass 5.4737484, 10.4200741)": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Loisirs, tourisme et attractions"
        },
        "rond-point de l'hôtel de ville (grass 5.4714954, 10.4195936)": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Loisirs, tourisme et attractions"
        },
        "nouveau stade": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Équipements sportifs et terrains de sport"
        },
        "stade de football": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Équipements sportifs et terrains de sport"
        },
        "stade de handball": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Équipements sportifs et terrains de sport"
        },
        "stade omnisports de toket": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Équipements sportifs et terrains de sport"
        },
        "transport to dschang and bamenda": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "bluebird express": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "aéroport de bafoussam": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "avenir du noun": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "avenir du haut-kam": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "bansoa voyage": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "binam voyage": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "confort voyage": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "esperance": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "feric voyage": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "gare routiere de ndiengdam": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Gares routières et transport terrestre"
        },
        "géneral voyage": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "noblesse voyage": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "pacifique voyage": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "super grand mifi voyage": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "tresor voyage": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "tresor voyages": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "visite technique": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "super salamoun": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "mayo-bnyo voyages": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "narral voyages": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "marché oignon": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "boulangerie du peuple": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "avenir de la menoua (bafoussam - dschang - bamenda)": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "\"général voyages (bafoussam - dschang, bafoussam - mbouda)\"": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "la miniature": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "quotidien +": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "groupe maga": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "boulangerie le peuple (bakery 5.4631012, 10.4256853)": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "supermarché yatch center": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "boulangerie la paix": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "ets nziko": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "marché casablanca": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "la paix": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "le point plus": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "saha et cie": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "direction régionale orange": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "le repère": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "sim delice": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "marché b": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "boulangerie hananah": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "boulangerie le peuple (bakery 5.4631100, 10.4256777)": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "centre commercial tchuente": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "boulangerie la conjoncture": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "marche a": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "avenir express voyages": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "la paix-plus": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "camtel ouest": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "douffe": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "dovv": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "marché socada": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "marché de ndiembou-kam": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "petit marché de ndiandam": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "supermarché fokou": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "marché des fruits": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "boulangerie de la mosquée centrale": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Mosquées et lieux de culte musulmans"
        },
        "marché de famleng": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "marché": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "dépôt guiness": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "marché c": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "boulangerie le peuple (bakery 5.4668049, 10.4012302)": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "marché big mop": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "cristal coffee": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Cafés, boulangeries et pâtisseries"
        },
        "groupe passion sarl": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "complexe l'himalaya": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "kings food": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "la baleine": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "tourne dos akwa": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "bar": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Bars et établissements de nuit"
        },
        "le sénat": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "face booke sarl": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "les arcades de l'ouest": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "le piment sucré": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "restaurant le buffet bambou": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "malewa-house": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "hôtel le président": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "aide maman toket": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "mere chaud": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "njunang métè": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "bamesseng": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "batoukop": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "fombé": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "fou'sap": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "la'tsit": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "mbing": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "mbwo": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "mefe": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "megom": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "ndembou menjo": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "ndiangdam": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "ndjinga": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "nkwabang": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "tchouo": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "balengou": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "tchouwong": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "banengo": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "toket": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "nkièt": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "koung": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "njunang la'tsit": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "bassinté": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "famleng": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "famtchuèt": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "fantja": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "langoueng": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "ndenbou-melam": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "njassa": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "njinga i": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "njinga ii": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "toungang ii": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "la'rsit": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "tobang": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "tsewong": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "la'fié": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "tchibé": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "topou": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "ndem'long": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "nkouoké": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "peng": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "ngwang": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "nkwabang i": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "nkwabang ii": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "balaafi": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "kamkop i": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "keuleu": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "wounong iii": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "bametou": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "latsit-djeutsa (locality 5.5079210, 10.3442429)": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "latsit-djeutsa (locality 5.5152679, 10.3403570)": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "chokè": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "mbouo": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "ndenso": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "to' mlem": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "kong-mékè": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "kong-nkeng": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "tesse": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "famla": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "oukaha": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "kouogouo": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "gouache": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "demsiem": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "notable wembe njih": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "mont doumdi": {
            "categorie": "Nature et environnement",
            "sousCategorie": "Montagnes, collines et reliefs naturels"
        },
        "tieuche nki": {
            "categorie": "Nature et environnement",
            "sousCategorie": "Montagnes, collines et reliefs naturels"
        },
        "altitel hôtel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "tatchom gabriel bameka": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hébergements et résidences touristiques"
        },
        "hôtel champion palace": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "hotel_mont_st_pierre": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "hôtel ascot plus": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "teka": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hébergements et résidences touristiques"
        },
        "nefar palace hotel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "centre climatique de bandjoun (hotel 5.4246950, 10.4241719)": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "centre climatique de bandjoun (hotel 5.4240198, 10.4252253)": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "hôtel trésor": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "shy garden": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hébergements et résidences touristiques"
        },
        "hôtel fédéral (hostel 5.4794188, 10.4212388)": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "hôtel potala": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "hôtel fédéral (hotel 5.4794108, 10.4206521)": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "hôtel du centre": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "hôtel mare hebergement": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "frendt palace": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hébergements et résidences touristiques"
        },
        "hôtel le confident": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "maa k hotel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "guins palace hôtel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "hôtel jean et pauline": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "nke hôtel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "sekem": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hébergements et résidences touristiques"
        },
        "ancien hotel jardin de cooperant": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "motel dagne": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "costa de azur": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hébergements et résidences touristiques"
        },
        "mbatkam hôtel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "hôtel la'assi palace": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "hôtel nkoute junior": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "motel romantica": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "hôtel doux séjour": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "hôtel élysée": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "hôtel sekem (hotel 5.4778096, 10.4389441)": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "hôtel golden center": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "hôtel émergence": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "hôtel la retraite new look": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "hôtel nicotel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "hôtel la belle epoque": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "talotel country": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hébergements et résidences touristiques"
        },
        "talotel city": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hébergements et résidences touristiques"
        },
        "hôte aurore": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hébergements et résidences touristiques"
        },
        "hôtel ino": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "impérial hôtel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "hôtel st robert": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "hôtel la confiance": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "manoir hotel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "golden center": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hébergements et résidences touristiques"
        },
        "hôtel riviera": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "si-dze-hotel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "sky garden hotel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "boulevard hôtel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "makabou hôtel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "oasis hôtel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "coeurtis hôtel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "hôtel campia": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "hôtel le caféier": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "immeuble rose": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hébergements et résidences touristiques"
        },
        "nbeotel hôtel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "foben hotel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "hôtel le talvec": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "hôtel de l'unité": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "nacheb hotel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "hôtel le grand lac": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "hôtel jardin des coopérants": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "linda hotel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "hôtel mbe so mbe": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "sota hotel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "magnetoscope hotel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "hôtel sekem (motel 5.4777111, 10.4387338)": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "motel des tuileries": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "hôtel zingana": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "résidence sare hôtel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "mrs (fuel 5.4955121, 10.3991268)": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "petrolex": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "bocom mbouo": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "station petrol": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "total route bamenda": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "olaxx": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "mrs (fuel 5.4875190, 10.4080331)": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "ola energy": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "total unité": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "total centre commercial bfa": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "total chefferie bfa": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "total bamendzi": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "total route foumban": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "tradex kamkop": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "m r s": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "oilibya tamdja": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "total tamdja": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "total (fuel 5.4594556, 10.4276902)": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "total (fuel 5.4788831, 10.4155712)": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "mrs (fuel 5.4772299, 10.4174907)": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "total (fuel 5.4770595, 10.4176464)": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "mrs (fuel 5.4793639, 10.4201769)": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "mrs (fuel 5.4791875, 10.4197795)": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "oilibya (fuel 5.4790575, 10.4193727)": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "camoco (fuel 5.4794781, 10.4495513)": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "camoco (fuel 5.4799517, 10.4553807)": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "oilibya (fuel 5.4830861, 10.4316644)": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "total (fuel 5.4846634, 10.4367788)": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "mrs tankou": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "tradex": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "citizen's oil": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "bandjoun station": {
            "categorie": "Médias, culture et communication",
            "sousCategorie": "Équipements culturels et communautaires"
        },
        "salle de ceremonies fotso victor": {
            "categorie": "Médias, culture et communication",
            "sousCategorie": "Équipements culturels et communautaires"
        },
        "bibliotheque pilote municipale": {
            "categorie": "Médias, culture et communication",
            "sousCategorie": "Bibliothèques et documentation"
        },
        "centre linguistique régional": {
            "categorie": "Médias, culture et communication",
            "sousCategorie": "Équipements culturels et communautaires"
        },
        "foyer communautaire de baham": {
            "categorie": "Médias, culture et communication",
            "sousCategorie": "Équipements culturels et communautaires"
        },
        "foyer social de bamendjou": {
            "categorie": "Médias, culture et communication",
            "sousCategorie": "Équipements culturels et communautaires"
        },
        "office régional du tourisme de l'ouest": {
            "categorie": "Médias, culture et communication",
            "sousCategorie": "Équipements culturels et communautaires"
        },
        "place saint françois": {
            "categorie": "Médias, culture et communication",
            "sousCategorie": "Équipements culturels et communautaires"
        },
        "radio batcham": {
            "categorie": "Médias, culture et communication",
            "sousCategorie": "Équipements culturels et communautaires"
        },
        "poala fm": {
            "categorie": "Médias, culture et communication",
            "sousCategorie": "Équipements culturels et communautaires"
        },
        "dunamis fm": {
            "categorie": "Médias, culture et communication",
            "sousCategorie": "Équipements culturels et communautaires"
        },
        "antenne télé": {
            "categorie": "Médias, culture et communication",
            "sousCategorie": "Équipements culturels et communautaires"
        },
        "campost": {
            "categorie": "Médias, culture et communication",
            "sousCategorie": "Équipements culturels et communautaires"
        },
        "crtv": {
            "categorie": "Médias, culture et communication",
            "sousCategorie": "Équipements culturels et communautaires"
        },
        "crtv télé": {
            "categorie": "Médias, culture et communication",
            "sousCategorie": "Équipements culturels et communautaires"
        },
        "nouvelle pharmacie du bénin": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Pharmacies et distribution de médicaments"
        },
        "hôpital protestant de mbouo": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "hôpital catholique de djunang": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "centre médical binam": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "pharmacie binam": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Pharmacies et distribution de médicaments"
        },
        "hôpital régional de bafoussam": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "centre de sante de l'horizon": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Centres de santé et soins de proximité"
        },
        "pharmacie des martyrs (pharmacy 5.4777978, 10.4167420)": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Pharmacies et distribution de médicaments"
        },
        "pharmacie des martyrs (pharmacy 5.4785929, 10.4152140)": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Pharmacies et distribution de médicaments"
        },
        "pharmacie la grace": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Pharmacies et distribution de médicaments"
        },
        "centre de radiologie et d'imagerie medicale de l'ouest": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "pharmacie la vision": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Pharmacies et distribution de médicaments"
        },
        "pharmacie pierre moyo (pharmacy 5.4781648, 10.4189688)": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Pharmacies et distribution de médicaments"
        },
        "pharmacie du benin": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Pharmacies et distribution de médicaments"
        },
        "nouvele pharmacie du benin": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Pharmacies et distribution de médicaments"
        },
        "centre de santé la prudence": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Centres de santé et soins de proximité"
        },
        "centre de santé humanitaire de batoukop": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Centres de santé et soins de proximité"
        },
        "cabinet de soins les beatitudes": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "centre de santé intégré de bamendzi iii": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Centres de santé et soins de proximité"
        },
        "centre de santé intégré de batoukop": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Centres de santé et soins de proximité"
        },
        "centre de soins palliatifs et de maladies de lafe": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "centre medico chirurgical maetur": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "pharmacie salvia": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Pharmacies et distribution de médicaments"
        },
        "centre medical de tyo-ville": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "pharmacie du marché b": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Pharmacies et distribution de médicaments"
        },
        "hopital king place": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "hopital famla": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "phamarcie du secours": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "pharmacie des montagnes": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Pharmacies et distribution de médicaments"
        },
        "pharmacie noubissi (pharmacy 5.4717794, 10.4212428)": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Pharmacies et distribution de médicaments"
        },
        "cabinet de soin l'etoile": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "pharmacie amienoise": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Pharmacies et distribution de médicaments"
        },
        "pharmacie madelon": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Pharmacies et distribution de médicaments"
        },
        "centre médical de djeleng(grandes endemies)": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "acha annex": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "cabinet de soins agapé": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "cabinet de soins la prudence": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "centre de santé intégré de ndiembou-kam": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Centres de santé et soins de proximité"
        },
        "centre de santé intégré": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Centres de santé et soins de proximité"
        },
        "hôpital de la police": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "pharmacie sainte monique": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Pharmacies et distribution de médicaments"
        },
        "pharmacie noubissi (pharmacy 5.4719666, 10.4215761)": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Pharmacies et distribution de médicaments"
        },
        "pharmacie pierre moyo (pharmacy 5.4782911, 10.4189548)": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Pharmacies et distribution de médicaments"
        },
        "centre de santé ngom passam": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Centres de santé et soins de proximité"
        },
        "hopital protestant petit mbouo": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "pharmacie la grâce": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Pharmacies et distribution de médicaments"
        },
        "polypharma": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "mbingo baptist hospital": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "cabinet de soins belle idée": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "centre de santé islamique": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Centres de santé et soins de proximité"
        },
        "espace pour la santé": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "pharmacie nectar": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Pharmacies et distribution de médicaments"
        },
        "polyclinique bienveillence": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "centre de santé intégré de demgoug": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Centres de santé et soins de proximité"
        },
        "sos santé": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "centre medical d'arrondissement de lafe baleng": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "centre medical la trinite": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "centre de sante islamique": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Centres de santé et soins de proximité"
        },
        "centre de santé intégré de demsiem": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Centres de santé et soins de proximité"
        },
        "lycée bilingue de ngouache": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école maternelle les passereaux": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "english standard school": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "groupe scolaire les supra": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "enseignement secondaire bilingue moyopo": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école publique bilingue de koptchou maetur": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école primaire privée": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "école primaire": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "gsb angra": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "collège evangelique (school 5.4812060, 10.4233155)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "lycee classique de bafoussam": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "groupe scolaire bilingue la cordialité": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "college de la reunification tankou": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "institut catholique de bafoussam": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "lycée technique de bafoussam": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "institut belle idée": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "institut universitaire de l'estuaire": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "école publique de mvoutsa'a": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "claire fontaine": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "college la noblesse": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "cepca plateau bafoussam": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école publique de ndemsiem": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école saint louis": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "college saint-thomas d'aquin": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école maternelle et primaire franco-arabe": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "college d'enseignement technique mara": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "acha school presbyterian": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école st pierre de badiembou": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école maternelle de lafe ii": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "college socrate": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "college bilingue le sagittaire": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école catholique st charles": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école sainte-thérèse de baleng": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "lycée bilingue de baleng": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école publique de baleng": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école publique de l'évêché": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "centre de promotion de la femme": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "college sacre coeur": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école primaire maternelle de djeleng 5 groupe a1/a2/b1/b2": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "école primaire et maternelle de banengo nbc": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "école publique du centre iii b": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école la colombe": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "les roitelets": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "lycée bilingue de bafoussam": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école publique de famla": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école publique du cenre iii a 1": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "c.b.c nursery and primary school": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "école maternelle de ndiengso ii": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "école maternelle et primaire": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "école primaire de ndiengso ii": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "école publique de kouop-fo": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école publique de ndiembou medjo": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "lycée bilingue de ndiengdam": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "(co.bie.baf)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "collége de volontaires du progrés": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "collège evangelique (school 5.4558560, 10.4133264)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "complexe polyvalent bilengue tama copobit": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école maternelle alpha bilingual": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "école publique de banengo": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "cispam": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "collège voltaire": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école maternelle bilingue les princes": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "école maternelle privée laique de banengo": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "école primaire maternelle de banengo ii": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "école publique bilingue la rive": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "institut supérieur de bafoussam": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "collège de l'ethique educative": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "collège de la cité de bafoussam": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école primaire de ndiengdam": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "école publique bilingue le laboureur": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école publique bilingue les bambinos": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école publique de ndiengdam i": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école publique les moineaux du pont": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "saint kisito": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "cobilaco": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école publique de la gendarmerie": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "penap education": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "crèche garderie source vitale": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école maternelle du centre administratif": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "école nationale des eaux et forêts": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école primaire bilingue d'application de bafoussam": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "école publique bilingue la colombe": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école du centre": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "lycee technique de banengo": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "collège martin luther king": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école publique internationale le baobab": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "enieg st marie": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "glory": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "promisse bilingual primary school": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "école publique de bamendzi ii": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école publique de djemoun i": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "enieg les bosons": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école catholique saint-paul (school 5.4772166, 10.4343335)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école maternelle et primaire le prestige": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "école primaire odilias": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "école publique maternelle": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "école privée laïque les bourgeons": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école maternelle": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "école primaire de demgouo": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "école publique groupe 1": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école publique groupe 2": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "complexe scolaire bilengue charles et julliette": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "eniet privée les fermions": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école maternelle st jean baptiste": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "école maternelle mambou": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "école primaire st jean baptiste": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "groupe scolaire laïc mambou": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "l'arche des photons": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école primaire groupe a1/a2/b": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "école maternelle de bamendzi i": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "école maternelle de batoukop": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "école primaire bilengue de batoukop": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "lycée bilengue de batoukop": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école cebec de tayim": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école maternelle de bamendzi iii": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "école primaire de bamendzi iii": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "lycée technique de tayim": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école primaire de vava": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "école primaire de famtchouet": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "lycée bilengue de famtchouet": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école de la cnps de bafoussam": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école catholique saint trinité de toungang": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école primaire eec de toungang": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "école publique de toungang village iii": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école primaire de fadaq": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "groupe scolaire tyo-village": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école maternelle les alouettes": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "college nelson mandela": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école maternelle de toungang ville": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "école publique de toungang ville": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école des infirmiers diplômes d'état et des aides-soignants": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école (school 5.4883863, 10.4108210)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école bilingue lumière": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école st pierre damien": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école publique de djeleng": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école les champs élysées": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "complexe bilingue la volonte": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "groupe scolaire petit ange": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "groupe scolaire fokam": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "college technique calasanz": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école maternelle de tocket ii": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "lycee bolingue la citadelle": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école bilingue kemtsa de toket": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école (kindergarten 5.4595493, 10.3942270)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école publique de kouogouo": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école st cecille de kouogouo": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école martenelle de kouogouo": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "collège la maitrise de kouogouo": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "groupe laic de l'esperance": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "enieg de bafoussam": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "cetic ste famille de baleng": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "lycee bilingue de gouache": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école maternelle tyo-baleng": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "collège privé de l'ouest": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école sainte thérèse de tyo": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école primaire magne wabo": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "école saint pierre damien": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "creche de la goutte d'eau": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école bilingue le petit monde": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école primaire enieg de baleng": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "collège bilingue la reussite maak paulo": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école bilingue les colibris": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "nursery and primary school les oiselets": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "institut moderne tutchouo de ngouache": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école primaire et maternelle la grace": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "ces de toket": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école primaire d'application enieg de toket": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "école publique de toket-village": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école publique de kouogouo-village": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "college mbe so mbe": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école publiqie saint paul batye-lagoueng": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "instiut privee tyo-lagoueng iii": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école publique de toungang i": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "lycee de toungang ii": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école bilingue chedjou kue": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école de formation lafofani foright": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école ecc de tchitchap": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école bilingue la prudence": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école st pierre de kopchou": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école bilingue odilias": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école bilingue cbc": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école maternelle de ndiengdam": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "institut supérieur de gestion d'économie": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "école maternelle la citadelle": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "centre polyvalent de formation de mbouo": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Formation professionnelle et technique"
        },
        "lycée de djunang": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "the genius school": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "collège catholique bilingue": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "lycée technique de tchada": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "inssas": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "issteco": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "institu nanfah": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "institut money keng": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "complexe 3i santé": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "insam": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "enieg saint andre": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "université evangélique du cameroun (uec)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "carrefour ndiengdam (lieu 5.4592476, 10.4278714)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "carrefour madelon": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "carrefour explosif": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "carrefour pmuc": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "carrefour le maire (lieu 5.4632226, 10.4261340)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "3ème carrefour évêché": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "2ème carrefour évêché": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "carrefour sekem": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "carrefour cami toyota": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "carrefour mairie rurale": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "carrefour tambah": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "carrefour feu rouge": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "1er carrefour évêché": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "carrefour scierie": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "carrefour auberge (lieu 5.4806726, 10.4134882)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "carrefour nkam": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "carrefour congelcam": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "carrefour playboy": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "carrefour marché des fruits": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "carrefour tpo": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "carrefour tseusim": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "carrefour ndiengdam (lieu 5.4592482, 10.4279572)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "camp sable": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "carrefour marché b": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "carrefour petit marché du stade": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "carrefour socada": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "carrefour omnisports toket": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "carr bamougoum (axe carr bamougoum-dschang 'provinciale 17')": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "rue motel des tuileries": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "rond-point ds total": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "rond-point biao (trunk 5.4775360, 10.4176150)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "bafoussam-mbouda (trunk 5.4800840, 10.4165138)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "axe ecole publique de ndiendam i (trunk 5.4586280, 10.4278457)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "avenue du 20 mai (secondary 5.4553762, 10.4045540)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "bafoussam-mbouda (trunk 5.5189053, 10.3544279)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "bafoussam-mbouda (trunk 5.5187365, 10.3548727)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "carrefour marie rurale(entree college binlingue la reussite maak paulo)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "avenue de l'hôtel élysée (tertiary 5.4844836, 10.4136421)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "tournant derrière le stade (tertiary 5.4752660, 10.4312979)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "boulevard de l'évêché (primary 5.4716021, 10.4333994)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "boulevard du renouveau (trunk 5.4836353, 10.4112691)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "carrefour auberge (trunk 5.4807631, 10.4134113)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "entree college st thomas": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "rue tennis club de bafoussam (tertiary 5.4736686, 10.4195656)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "route du lycée bilingue de gouache (tertiary 5.4841781, 10.4032653)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "rue du cimetière catholique (tertiary 5.4875976, 10.4090108)": {
            "categorie": "Services funéraires et lieux de mémoire",
            "sousCategorie": "Cimetières et lieux de sépulture"
        },
        "rue ecole de tchitchap (tertiary 5.4844183, 10.4325646)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "bafoussam-foumban (trunk 5.4805396, 10.4234949)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "rue du depot": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "rue de l'espace pour la santé (tertiary 5.4653289, 10.4414448)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "vers le carrefour le maire": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "entrer ecole primaire": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "rue saint-pierre damien (tertiary 5.5057620, 10.3967243)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "rue saint-charles (tertiary 5.5057217, 10.4614581)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "rue mission du plein évangile": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "entrer famleng": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "boulevard de l'évêché (primary 5.4739674, 10.4360639)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "route du lycée bilingue de gouache (tertiary 5.4887200, 10.3980133)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "spc (bafoussam-foumban)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "bafoussam-foumban (trunk 5.4799843, 10.4492797)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "avenue du 20 mai (secondary 5.4602779, 10.4074225)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "axe college mifi (bafoussam-foumba)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "axe famleng(bafoussam-foumba) (trunk 5.4861784, 10.4645472)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "axe sacta (bafoussam-foumban) (trunk 5.4864788, 10.4673690)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "avenue wanko (trunk 5.4748396, 10.4193978)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "avenue du 20 mai (secondary 5.4687036, 10.4136468)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "montée de famla (tertiary 5.4694275, 10.4226465)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "avenue du 20 mai (trunk 5.4725846, 10.4198955)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "avenue du 20 mai (trunk 5.4726256, 10.4197669)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "boulevard pachong adolphe (trunk 5.4698243, 10.4213855)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "rond-point du palais de justice (trunk 5.4737608, 10.4200462)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "entrée du stade": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "rond-point de l'hôtel de ville (trunk 5.4714899, 10.4196039)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "rue complexe multisport de bafoussam": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "axe hotel sekem (nouvelle route eveche)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "route du 1er carrefour évêché (tertiary 5.4758150, 10.4324895)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "tournant derrière le stade (tertiary 5.4760162, 10.4320221)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "montée de famla (tertiary 5.4703047, 10.4227262)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "montée de famla (tertiary 5.4719555, 10.4227725)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "montée de famla (tertiary 5.4713377, 10.4228016)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "montée de famla (tertiary 5.4741495, 10.4220824)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "tournant derrière le stade (tertiary 5.4744707, 10.4285761)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "rue enieg de bafoussam": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "route du lycée bilingue de gouache (tertiary 5.4897219, 10.4003588)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "rue du cimetière catholique (tertiary 5.4898169, 10.4071936)": {
            "categorie": "Services funéraires et lieux de mémoire",
            "sousCategorie": "Cimetières et lieux de sépulture"
        },
        "montée de famla (tertiary 5.4785503, 10.4202516)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "montée de famla (tertiary 5.4769233, 10.4210568)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "route stade omnisport de bafoussam (tertiary 5.4698359, 10.4075444)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "avenue du 20 mai (secondary 5.4667876, 10.4097727)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "avenue du 20 mai (secondary 5.4706222, 10.4180519)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "avenue du 20 mai (secondary 5.4641254, 10.4080886)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "bafoussam-foumban (trunk 5.4806291, 10.4234600)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "boulevard de l'évêché (primary 5.4713946, 10.4333512)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "bafoussam-mbouda (trunk 5.5228607, 10.3417084)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "bafoussam-mbouda (trunk 5.5255025, 10.3399366)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "bafoussam-bamegoum (trunk 5.5172489, 10.3590064)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "bafoussam-mbouda (trunk 5.5202847, 10.3481952)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "axe sacta (bafoussam-foumban) (trunk 5.4841697, 10.4764758)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "entree lycee de batoucop": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "axe encient depot brasserie (bafoussam-foumban) (trunk 5.4825079, 10.4432834)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "carr tpo(bafoussam-foumban) (trunk 5.4820340, 10.4442818)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "bafoussam-foumban (trunk 5.4814906, 10.4454366)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "rue saint-charles (tertiary 5.4882159, 10.4464320)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "rue tougang village": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "sotuocam (bafoussam-foumba)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "laborex (bafoussam-foumban)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "dépot guinesse (bafoussam-foumba)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "axe famleng (bafoussam-foumba)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "axe banefo (bafoussam-foumban)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "axe coptchou (bafoussam-foumban) (trunk 5.4845992, 10.4357625)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "axe bigmop (bafoussam-foumban) (trunk 5.4840698, 10.4333820)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "axe bigmop (bafoussam-foumban) (trunk 5.4837387, 10.4323727)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "rue ecole de tchitchap (tertiary 5.4854602, 10.4325110)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "rue ecole de formation lafofani": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "rue magnetoscope hotel": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "axe oilibya (trunk 5.4832234, 10.4310913)": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "axe total (bafoussam-foumban) (trunk 5.4821886, 10.4285746)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "entree group 3": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "axe qtier haoussa (bafoussam-foumban) (trunk 5.4838422, 10.4394573)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "boulevard de l'évêché (primary 5.4800765, 10.4453263)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "boulevard de l'évêché (primary 5.4774891, 10.4390844)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "boulevard de l'évêché (primary 5.4787507, 10.4412483)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "boulevard de l'évêché (primary 5.4766597, 10.4386907)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "route du 1er carrefour évêché (tertiary 5.4724078, 10.4334297)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "boulevard de l'évêché (primary 5.4707908, 10.4324295)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "boulevard de l'évêché (primary 5.4701420, 10.4309915)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "boulevard de l'évêché (primary 5.4665056, 10.4281756)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "carrefour le maire (trunk 5.4632490, 10.4260084)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "axe gare routiere (trunk 5.4553502, 10.4271899)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "axe (co.bie.baf) (trunk 5.4516333, 10.4261991)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "axe (co.bie.baf) (trunk 5.4491998, 10.4252586)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "axe bansoa voyage (trunk 5.4460705, 10.4224942)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "axe binam voyage (trunk 5.4472256, 10.4240181)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "axe centre climatique de bandjoun": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "axe tradex": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "rue paroisse sacré-coeur ndiengdam": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "rue hôpital de la police": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "rue maison religieuse bethanie": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "rue cabinet de soins agapé": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "rue mairie de bafoussam 1 (tertiary 5.4573399, 10.4368300)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "rue mairie de bafoussam 1 (tertiary 5.4567492, 10.4358497)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "rue ecole primaire de bafoussam 1": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "rue express union ndiengdam": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "nouvelle route eveche": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "route du 1er carrefour évêché (tertiary 5.4745828, 10.4330896)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "expresse union (nouvelle route eveche)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "école catholique saint-paul (tertiary 5.4776756, 10.4334270)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "axe bingo baptist hospital (nouvelle route eveche) (tertiary 5.4781532, 10.4348015)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "axe bingo baptist hospital (nouvelle route eveche) (tertiary 5.4783975, 10.4366301)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "route du 1er carrefour évêché (tertiary 5.4732415, 10.4334665)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "route du 1er carrefour évêché (tertiary 5.4718037, 10.4333270)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "tournant derrière le stade (tertiary 5.4745488, 10.4305254)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "rue ecole primaire groupe a1/a2/b": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "rue andré wouking": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "boulevard du renouveau (trunk 5.4951953, 10.3952079)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "route du collège bilingue la reussite maak paulo (tertiary 5.4962686, 10.3939841)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "entree nouvelle brigade de bamendzi": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "rue de l'espace pour la santé (tertiary 5.4718317, 10.4407065)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "rue de l'école publique maternelle": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "rue de la cathédrale": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "avenue wanko (trunk 5.4773251, 10.4177117)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "route bandjoun - kouekong": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "boulevard de l'évêché (primary 5.4713438, 10.4331932)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "boulevard de l'évêché (primary 5.4740221, 10.4359973)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "boulevard de l'évêché (primary 5.4766944, 10.4386214)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "boulevard de l'évêché (primary 5.4776069, 10.4390886)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "boulevard de l'évêché (primary 5.4788899, 10.4412758)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "boulevard de l'évêché (primary 5.4801390, 10.4452741)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "axe total (bafoussam-foumban) (trunk 5.4822645, 10.4285659)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "axe oilibya (trunk 5.4832904, 10.4310643)": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "axe bigmop (bafoussam-foumban) (trunk 5.4838038, 10.4323530)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "axe bigmop (bafoussam-foumban) (trunk 5.4841397, 10.4333707)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "axe coptchou (bafoussam-foumban) (trunk 5.4846714, 10.4357623)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "axe qtier haoussa (bafoussam-foumban) (trunk 5.4839147, 10.4394705)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "axe encient depot brasserie (bafoussam-foumban) (trunk 5.4825743, 10.4433436)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "carr tpo(bafoussam-foumban) (trunk 5.4821076, 10.4443209)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "bafoussam-foumban (trunk 5.4815685, 10.4454601)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "bafoussam-foumban (trunk 5.4803306, 10.4480023)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "montée de famla (tertiary 5.4690012, 10.4225637)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "montée de famla (tertiary 5.4690430, 10.4225315)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "carrefour le maire (trunk 5.4634607, 10.4256082)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "boulevard pachong adolphe (trunk 5.4697920, 10.4213190)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "route du collège bilingue la reussite maak paulo (tertiary 5.4950735, 10.3928622)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "rue saint-pierre damien (tertiary 5.5073815, 10.3936565)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "rue du marché b (tertiary 5.4863551, 10.4091110)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "avenue de l'hôtel élysée (tertiary 5.4844307, 10.4136944)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "boulevard du renouveau (trunk 5.4918118, 10.3980695)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "rue tennis club de bafoussam (tertiary 5.4737533, 10.4195559)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "route stade omnisport de bafoussam (tertiary 5.4699122, 10.4075142)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "avenue wanko (trunk 5.4757699, 10.4187317)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "avenue wanko (trunk 5.4757780, 10.4187456)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "avenue wanko (trunk 5.4748216, 10.4193540)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "avenue wanko (trunk 5.4764973, 10.4182333)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "avenue du 20 mai (secondary 5.4713766, 10.4193521)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "avenue du 20 mai (secondary 5.4713232, 10.4193843)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "avenue wanko (trunk 5.4773217, 10.4176520)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "axe bansoa voyage (trunk 5.4444466, 10.4206689)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "axe bansoa voyage (trunk 5.4447918, 10.4209140)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "axe famleng(bafoussam-foumba) (trunk 5.4864467, 10.4658582)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "axe famleng(bafoussam-foumba) (trunk 5.4858509, 10.4637016)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "pont pacdu": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Ponts et ouvrages de franchissement"
        },
        "route du lycée bilingue de gouache (tertiary 5.4826596, 10.4097880)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "route du lycée bilingue de gouache (tertiary 5.4824835, 10.4094785)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "carrefour bamougoum": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "axe ecole publique de ndiendam i (trunk 5.4586268, 10.4279350)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "axe gare routiere (trunk 5.4553371, 10.4272650)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "axe (co.bie.baf) (trunk 5.4516071, 10.4262620)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "axe (co.bie.baf) (trunk 5.4491684, 10.4253281)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "axe binam voyage (trunk 5.4471780, 10.4240732)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "axe bansoa voyage (trunk 5.4460396, 10.4225127)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "axe bansoa voyage (trunk 5.4451933, 10.4213101)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "bafoussam-bamegoum (trunk 5.5160064, 10.3634949)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "raccourci vers les carrefour eveche": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "route stade omnisport de bafoussam (tertiary 5.4693385, 10.4043169)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "route stade omnisport de bafoussam (tertiary 5.4692637, 10.4043621)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "rue du marché b (tertiary 5.4864840, 10.4092651)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "avenue du 20 mai (secondary 5.4584653, 10.4074066)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "avenue du 20 mai (secondary 5.4617078, 10.4071501)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "axe centre de visite technique": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "mlem (river 5.4434140, 10.4205803)": {
            "categorie": "Nature et environnement",
            "sousCategorie": "Rivières, cours d’eau et plans d’eau"
        },
        "mifi sud (river 5.4015800, 10.3878009)": {
            "categorie": "Nature et environnement",
            "sousCategorie": "Rivières, cours d’eau et plans d’eau"
        },
        "mifi sud (river 5.4955022, 10.3608916)": {
            "categorie": "Nature et environnement",
            "sousCategorie": "Rivières, cours d’eau et plans d’eau"
        },
        "tchomfé (river 5.4591582, 10.4718884)": {
            "categorie": "Nature et environnement",
            "sousCategorie": "Rivières, cours d’eau et plans d’eau"
        },
        "foumbot": {
            "categorie": "Nature et environnement",
            "sousCategorie": "Rivières, cours d’eau et plans d’eau"
        },
        "mabé": {
            "categorie": "Nature et environnement",
            "sousCategorie": "Rivières, cours d’eau et plans d’eau"
        },
        "tchounkièt": {
            "categorie": "Nature et environnement",
            "sousCategorie": "Rivières, cours d’eau et plans d’eau"
        },
        "meteu": {
            "categorie": "Nature et environnement",
            "sousCategorie": "Rivières, cours d’eau et plans d’eau"
        },
        "sa' kwop": {
            "categorie": "Nature et environnement",
            "sousCategorie": "Rivières, cours d’eau et plans d’eau"
        },
        "toungwèn (river 5.4556810, 10.4663651)": {
            "categorie": "Nature et environnement",
            "sousCategorie": "Rivières, cours d’eau et plans d’eau"
        },
        "che demobinjum": {
            "categorie": "Nature et environnement",
            "sousCategorie": "Rivières, cours d’eau et plans d’eau"
        },
        "lac de baleng": {
            "categorie": "Nature et environnement",
            "sousCategorie": "Rivières, cours d’eau et plans d’eau"
        },
        "toungwèn (river 5.4526029, 10.4806884)": {
            "categorie": "Nature et environnement",
            "sousCategorie": "Rivières, cours d’eau et plans d’eau"
        },
        "toungwèn (river 5.4511701, 10.4786074)": {
            "categorie": "Nature et environnement",
            "sousCategorie": "Rivières, cours d’eau et plans d’eau"
        },
        "tchomfé (river 5.4540882, 10.4823333)": {
            "categorie": "Nature et environnement",
            "sousCategorie": "Rivières, cours d’eau et plans d’eau"
        },
        "tchomfé (river 5.4541919, 10.4821168)": {
            "categorie": "Nature et environnement",
            "sousCategorie": "Rivières, cours d’eau et plans d’eau"
        },
        "toungwèn (river 5.4511673, 10.4787804)": {
            "categorie": "Nature et environnement",
            "sousCategorie": "Rivières, cours d’eau et plans d’eau"
        },
        "mlem (river 5.4162983, 10.4353834)": {
            "categorie": "Nature et environnement",
            "sousCategorie": "Rivières, cours d’eau et plans d’eau"
        },
        "mlem (river 5.4514459, 10.3950764)": {
            "categorie": "Nature et environnement",
            "sousCategorie": "Rivières, cours d’eau et plans d’eau"
        },
        "mifi sud (river 5.4272725, 10.3806035)": {
            "categorie": "Nature et environnement",
            "sousCategorie": "Rivières, cours d’eau et plans d’eau"
        },
        "mifi sud (river 5.4257670, 10.3949745)": {
            "categorie": "Nature et environnement",
            "sousCategorie": "Rivières, cours d’eau et plans d’eau"
        },
        "mifi sud (river 5.4407484, 10.3954477)": {
            "categorie": "Nature et environnement",
            "sousCategorie": "Rivières, cours d’eau et plans d’eau"
        },
        "nouvelle brigade de bamendzi": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Sécurité et protection civile"
        },
        "brigade de djeleng 5": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Sécurité et protection civile"
        },
        "brigarde de ndiengdam": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Sécurité et protection civile"
        },
        "camp militaire": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Sécurité et protection civile"
        },
        "comisariat central aux renseignements généraux de la mifi": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Sécurité et protection civile"
        },
        "commissariat de l'emi-immigration": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Sécurité et protection civile"
        },
        "commissariat du 1er arrondissement": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Sécurité et protection civile"
        },
        "direction générale de la sureté nationale de l'ouest": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Sécurité et protection civile"
        },
        "gendarmerie nationale brigade terre": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Police et gendarmerie"
        },
        "gendarmerie nationale brigade de recherche": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Police et gendarmerie"
        },
        "gendarmerie nationale légion de l'ouest": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Police et gendarmerie"
        },
        "police judiciaire": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Police et gendarmerie"
        },
        "commisariat du 2éme": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Sécurité et protection civile"
        },
        "gmi police": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Police et gendarmerie"
        },
        "prison centrale de bafoussam": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Sécurité et protection civile"
        },
        "camp de gendamerie": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Sécurité et protection civile"
        },
        "commissariat du 3e arrondissement": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Sécurité et protection civile"
        },
        "brigade de lafe": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Sécurité et protection civile"
        },
        "dortoir et garage militaire": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Sécurité et protection civile"
        },
        "commissariat de 2e arrondissement": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Sécurité et protection civile"
        },
        "groupement de sapeurs-pompiers": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Pompiers et services de secours"
        },
        "socam": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "seca secrétariat à l'éducation catholique": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "services évêché": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "aes sonel": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "caisse nationale de prévoyance sociale": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "direction régonale minee": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "camerounaise des eaux": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "centre départemental des impôts": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "recette municipale de bafoussam 1er": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "dd mindaf": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "sous-préfecture de bafoussam ii": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations territoriales et collectivités"
        },
        "mairie de bafoussam ii": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations territoriales et collectivités"
        },
        "dr minsante": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "mairie de bafoussam iii": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations territoriales et collectivités"
        },
        "armp": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "agence departementale d'elecam": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "agence régionale fond national de l'emploi": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "direction régionale minefop": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "direction régionale mintss": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "direction departementale d'elecam": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "direction régionale de l'ouest et du nord-ouest eneo": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "direction regionale du minefop (piassi)": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "direction regionale du minhdu": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "direction régionale du minproff": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "direction régionale du mintour": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "direction régonale minfof": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "driection régionale de la chambre de commerce d'industrie des mines et de l'artisanat": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "délégation régionale de l'enseignement secondaire": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "délégation régionale de l'ouest": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "feicom": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "communauté urbaine de bafoussam": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "minacult": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "minader": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "minepia": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "minjustice": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "minmesa": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "minmidt": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "minsep": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "ministère des finances dgt": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations territoriales et collectivités"
        },
        "palais de justice (courthouse 5.4738718, 10.4206120)": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "services du gouverneur": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "dr elecam": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "bureau de poste de djemoun": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "direction départementale minepdep": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "direction départementale mintransport": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "direction régionale minepdep": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "chefferie de badiembou-medjo": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "mairie de de bafoussam 1": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations territoriales et collectivités"
        },
        "direction générale de la douane secteur ouest": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "direction régionale du ministère de la recherche scientifique et de l'inovation": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations territoriales et collectivités"
        },
        "direction régionale du pndp": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "direction régionale du minfop": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "palais de justice (courthouse 5.4738423, 10.4206098)": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "tribunal administratif": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "dd minader": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "dr mintp": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "bur transport": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "hôtel des finances": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "conseil régional de l'ouest": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "express union (bank 5.4663837, 10.4232968)": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "express union (bank 5.4769828, 10.4338933)": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "scb cameroun": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "sgbc": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "muffa cameroun": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "banque ecobank": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "first trust": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "cofeci": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "express union ndienddam 1": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "cbc banque": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "final house": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "direction régionale fodec": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "direction régoionale acep": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "scecoc": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "rural invest credit": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Microfinance et établissements de crédit"
        },
        "ccpc finance": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "afriland first bank": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "express union haoussa": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "express exchange (bank 5.4587505, 10.4282621)": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "uba": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "express union (bank 5.4789729, 10.4148924)": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "ubc océanic": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "bicec": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "community credit company": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Microfinance et établissements de crédit"
        },
        "banque atlantique": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "express union (bank 5.4699069, 10.4212299)": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "express exchange (bank 5.4749222, 10.4195327)": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "cca": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "express union ndiengso": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "express union socada": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "m c²": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "express union (bank 5.4757037, 10.4189794)": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "beneficial life": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "comeci": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "express union (bank 5.4810606, 10.4257407)": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "expresse union eveché": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "beac agence régional de l'ouest": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "proleg sa": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "bafoussam dépot pétrolier": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "société anonyme des brasseries du cameroun": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Industrie agroalimentaire et transformation"
        },
        "caplami": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "abattoir municipal": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "brasseries du cameroun": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Industrie agroalimentaire et transformation"
        },
        "belgocam": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "camlait": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Industrie agroalimentaire et transformation"
        },
        "camwater (lieu 5.4684455, 10.4220528)": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "complexe avicole mvog-betsi": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "soticam": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "sotuocam": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "sté des provenderies du cameroun": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "uccao": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "mélangeur (lieu 5.4872369, 10.4670905)": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "mélangeur (lieu 5.4860769, 10.4668824)": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "savonerie giraphe": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Industrie agroalimentaire et transformation"
        },
        "mélangeur (lieu 5.4845022, 10.4743412)": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "mélangeur (lieu 5.4838970, 10.4725818)": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "mélangeur (lieu 5.4834976, 10.4752841)": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "sacta": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "soc": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "union centrale des coopératives agricoles de l’ouest": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "matgenie": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "garage mintp": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "savonnerie scs": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Industrie agroalimentaire et transformation"
        },
        "ancienne savonnerie": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Industrie agroalimentaire et transformation"
        },
        "usine eneo": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "ancienne dépôt brasserie": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Industrie agroalimentaire et transformation"
        },
        "décharge de banefo": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "laborex-cameroun": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "camwater (industrial 5.4529273, 10.4029030)": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "centrale thermique de bafoussam": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "cimetière catholique de bafoussam": {
            "categorie": "Services funéraires et lieux de mémoire",
            "sousCategorie": "Cimetières et lieux de sépulture"
        },
        "hitech multiservices": {
            "categorie": "Services professionnels et conseil",
            "sousCategorie": "Entreprises, bureaux et prestations de services"
        },
        "eec ndiengdam": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "petite mosquée (place_of_worship 5.4838287, 10.4395383)": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Mosquées et lieux de culte musulmans"
        },
        "église presbytérienne": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "procure des missions": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "paroisse saint fidèle de tyo": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "paroisse saint albert le grand de tamdja": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "paroisse st damien de lafe": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "presbytère gouache": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "mission catholique st charles de tougang": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "compagnie de jésus (jésuites)": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "chantier cathédrale de bafoussam": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "paroisse christ-roi de mbouo (place_of_worship 5.4242592, 10.4311002)": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "paroisse marie reine des apôtres kamkop": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "église evangélique du cameroun (place_of_worship 5.4669087, 10.4186256)": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "cathedrale st joseph de baleng": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "église évangélique du plateau": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "paroisse st bonifasse de kynengo": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "paroisse saint barnabe": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "église adventiste du 7ème jour": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "église évangelique du cameroun (place_of_worship 5.4745393, 10.4312887)": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "royaume des témoins de jehova": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "la vraie eglise de dieu du cameroun": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "maison du curé": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "paroisse eec de toungang": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "paroisse saint patrick maetur": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "eec paroise de kamkop centre": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "paroisse christ-roi de mbouo (place_of_worship 5.4243137, 10.4311402)": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "paroisse saint philippe de bameka": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "maison religieuse bethanie": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "diosece de bafoussam": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "procure saint trinite de toungang": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "paroisse saint trinite de toungang": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "presbyterian church": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "mosquee de banengo": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Mosquées et lieux de culte musulmans"
        },
        "église evangélique du cameroun (place_of_worship 5.4557716, 10.4133635)": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "église ecc de bamengo": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "église evangelique de toket": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "église evangelique du cameroun": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "église évangelique du cameroun (place_of_worship 5.4384471, 10.4508897)": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "foyer eec": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "paroisse st pierre de badiembou": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "paroisse ecc de tchitchap": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "paroisse jean paul ii des brasseries": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "paroisse mont carmel": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "convention baptiste de cameroun": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "église apostholique du cameroun": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "église de célébration allegresse matinale": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "mission du plein evangile (place_of_worship 5.4713838, 10.4396108)": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "mission du plein evangile (place_of_worship 5.4701490, 10.4314910)": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "mosquée du stade": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Mosquées et lieux de culte musulmans"
        },
        "paroisse saint-paul": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "royaume des temoins de jehovah": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "église apostolique du cameroun": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "église évangelique du cameroun (place_of_worship 5.4835500, 10.4459821)": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "minner's chapel": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "mosquée centrale de bafoussam": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Mosquées et lieux de culte musulmans"
        },
        "paroisse st jean bosco de l'aumonerie": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "petite mosquée (place_of_worship 5.4850284, 10.4369800)": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Mosquées et lieux de culte musulmans"
        },
        "tabernacle de la voix du 7éme ange": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "worldwide mission of cameroon": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "saint françois xavier de koptchou": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "église catholique st jean baptiste": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "église évangelique du cameroun (place_of_worship 5.4740001, 10.4651019)": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "église presbytérienne du cameroun": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "la vrai eglise de dieu du cameroun": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "mission catholique de djingah": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "mission du plein evangile (place_of_worship 5.4838354, 10.4747898)": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "petite mosquée (place_of_worship 5.4814663, 10.4531928)": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Mosquées et lieux de culte musulmans"
        },
        "union des eglises baptistes du cameroun": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "église sacré-cœur de ndiandam": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        }
    },
    lieux: {
        // --- LOISIRS, SPORTS, JARDINS ET LIEUX TOURISTIQUES (20 lieux) ---
        "chefferie de bamougoum": { lat: 5.5090540, lon: 10.3586097 },
        "chefferie baleng": { lat: 5.5125400, lon: 10.4113083 },
        "porte (city_gate 5.5105990, 10.4096921)": { lat: 5.5105990, lon: 10.4096921 },
        "porte (city_gate 5.5106497, 10.4113001)": { lat: 5.5106497, lon: 10.4113001 },
        "porte (city_gate 5.5113305, 10.4109460)": { lat: 5.5113305, lon: 10.4109460 },
        "monument du cinquantenaire": { lat: 5.4719828, lon: 10.4201891 },
        "monument wanko": { lat: 5.4691940, lon: 10.4225051 },
        "stade municipal de bamendzi": { lat: 5.4743358, lon: 10.4278162 },
        "chefferie supérieure de bafoussam": { lat: 5.4679852, lon: 10.4247803 },
        "stade chefferie": { lat: 5.4651871, lon: 10.4246579 },
        "stade football": { lat: 5.4678890, lon: 10.4210106 },
        "stade handball": { lat: 5.4681274, lon: 10.4197437 },
        "stade basket": { lat: 5.4667762, lon: 10.4209128 },
        "rond-point biao (grass 5.4775463, 10.4176218)": { lat: 5.4775463, lon: 10.4176218 },
        "rond-point du palais de justice (grass 5.4737484, 10.4200741)": { lat: 5.4737484, lon: 10.4200741 },
        "rond-point de l'hôtel de ville (grass 5.4714954, 10.4195936)": { lat: 5.4714954, lon: 10.4195936 },
        "nouveau stade": { lat: 5.4726077, lon: 10.4766624 },
        "stade de football": { lat: 5.4584082, lon: 10.4412043 },
        "stade de handball": { lat: 5.4579989, lon: 10.4405456 },
        "stade omnisports de toket": { lat: 5.4683357, lon: 10.4065895 },
        // --- AGENCES DE VOYAGE ET TRANSPORT (21 lieux) ---
        "transport to dschang and bamenda": { lat: 5.5204584, lon: 10.3424158 },
        "bluebird express": { lat: 5.4586626, lon: 10.4380964 },
        "aéroport de bafoussam": { lat: 5.5377347, lon: 10.3542924 },
        "avenir du noun": { lat: 5.4794168, lon: 10.4210737 },
        "avenir du haut-kam": { lat: 5.4550431, lon: 10.4275329 },
        "bansoa voyage": { lat: 5.4464517, lon: 10.4225430 },
        "binam voyage": { lat: 5.4472537, lon: 10.4245750 },
        "confort voyage": { lat: 5.4535250, lon: 10.4270713 },
        "esperance": { lat: 5.4622216, lon: 10.4271966 },
        "feric voyage": { lat: 5.4542668, lon: 10.4266874 },
        "gare routiere de ndiengdam": { lat: 5.4572428, lon: 10.4274739 },
        "géneral voyage": { lat: 5.4540340, lon: 10.4263807 },
        "noblesse voyage": { lat: 5.4527748, lon: 10.4269057 },
        "pacifique voyage": { lat: 5.4539078, lon: 10.4273540 },
        "super grand mifi voyage": { lat: 5.4535707, lon: 10.4273486 },
        "tresor voyage": { lat: 5.4540756, lon: 10.4272947 },
        "tresor voyages": { lat: 5.4629487, lon: 10.4239208 },
        "visite technique": { lat: 5.4496516, lon: 10.4253394 },
        "super salamoun": { lat: 5.4795068, lon: 10.4220351 },
        "mayo-bnyo voyages": { lat: 5.4813713, lon: 10.4263590 },
        "narral voyages": { lat: 5.4808212, lon: 10.4263569 },
        // --- MARCHÉS, COMMERCES, SUPERMARCHÉS ET ESPACES COMMERCIAUX (41 lieux) ---
        "marché oignon": { lat: 5.4804902, lon: 10.4149776 },
        "boulangerie du peuple": { lat: 5.4863017, lon: 10.4051274 },
        "avenir de la menoua (bafoussam - dschang - bamenda)": { lat: 5.4894712, lon: 10.4052788 },
        "\"général voyages (bafoussam - dschang, bafoussam - mbouda)\"": { lat: 5.4897696, lon: 10.4049889 },
        "la miniature": { lat: 5.4820580, lon: 10.4061594 },
        "quotidien +": { lat: 5.4820341, lon: 10.4058002 },
        "groupe maga": { lat: 5.4980403, lon: 10.3934188 },
        "boulangerie le peuple (bakery 5.4631012, 10.4256853)": { lat: 5.4631012, lon: 10.4256853 },
        "supermarché yatch center": { lat: 5.4755872, lon: 10.4187008 },
        "boulangerie la paix": { lat: 5.4610113, lon: 10.4273515 },
        "ets nziko": { lat: 5.4802638, lon: 10.4253928 },
        "marché casablanca": { lat: 5.4922989, lon: 10.3981272 },
        "la paix": { lat: 5.4798253, lon: 10.4202272 },
        "le point plus": { lat: 5.4774571, lon: 10.4172918 },
        "saha et cie": { lat: 5.4799657, lon: 10.4212076 },
        "direction régionale orange": { lat: 5.4795940, lon: 10.4231219 },
        "le repère": { lat: 5.4797439, lon: 10.4237887 },
        "sim delice": { lat: 5.4651267, lon: 10.4242683 },
        "marché b": { lat: 5.4875434, lon: 10.4101018 },
        "boulangerie hananah": { lat: 5.4818908, lon: 10.4285628 },
        "boulangerie le peuple (bakery 5.4631100, 10.4256777)": { lat: 5.4631100, lon: 10.4256777 },
        "centre commercial tchuente": { lat: 5.4785251, lon: 10.4189411 },
        "boulangerie la conjoncture": { lat: 5.4810962, lon: 10.4134469 },
        "marche a": { lat: 5.4790820, lon: 10.4166558 },
        "avenir express voyages": { lat: 5.4895570, lon: 10.4053795 },
        "la paix-plus": { lat: 5.4690369, lon: 10.4219861 },
        "camtel ouest": { lat: 5.4747860, lon: 10.4166228 },
        "douffe": { lat: 5.4632337, lon: 10.4267177 },
        "dovv": { lat: 5.4621049, lon: 10.4237233 },
        "marché socada": { lat: 5.4655407, lon: 10.4076172 },
        "marché de ndiembou-kam": { lat: 5.4385877, lon: 10.4513020 },
        "petit marché de ndiandam": { lat: 5.4596956, lon: 10.4283497 },
        "supermarché fokou": { lat: 5.4639930, lon: 10.4080102 },
        "marché des fruits": { lat: 5.4779969, lon: 10.4192145 },
        "boulangerie de la mosquée centrale": { lat: 5.4840197, lon: 10.4385413 },
        "marché de famleng": { lat: 5.4897591, lon: 10.4675825 },
        "marché": { lat: 5.4725190, lon: 10.4759879 },
        "dépôt guiness": { lat: 5.4806910, lon: 10.4553255 },
        "marché c": { lat: 5.4827132, lon: 10.4187068 },
        "boulangerie le peuple (bakery 5.4668049, 10.4012302)": { lat: 5.4668049, lon: 10.4012302 },
        "marché big mop": { lat: 5.4845671, lon: 10.4326021 },
        // --- RESTAURANTS, BARS, CAFÉS ET RESTAURATION (16 lieux) ---
        "cristal coffee": { lat: 5.4694705, lon: 10.4223250 },
        "groupe passion sarl": { lat: 5.4770933, lon: 10.4159100 },
        "complexe l'himalaya": { lat: 5.4652928, lon: 10.4081364 },
        "kings food": { lat: 5.4813455, lon: 10.4268686 },
        "la baleine": { lat: 5.4773050, lon: 10.4186343 },
        "tourne dos akwa": { lat: 5.4772954, lon: 10.4184393 },
        "bar": { lat: 5.4715809, lon: 10.4331534 },
        "le sénat": { lat: 5.4773005, lon: 10.4180805 },
        "face booke sarl": { lat: 5.4772384, lon: 10.4190642 },
        "les arcades de l'ouest": { lat: 5.4779889, lon: 10.4163836 },
        "le piment sucré": { lat: 5.4789966, lon: 10.4144485 },
        "restaurant le buffet bambou": { lat: 5.4716683, lon: 10.4225088 },
        "malewa-house": { lat: 5.4762339, lon: 10.4197795 },
        "hôtel le président": { lat: 5.4760298, lon: 10.4195327 },
        "aide maman toket": { lat: 5.4664612, lon: 10.3987608 },
        "mere chaud": { lat: 5.4670397, lon: 10.4009506 },
        // --- QUARTIERS, VILLAGES, LOCALITÉS ET SECTEURS HABITÉS (64 lieux) ---
        "njunang métè": { lat: 5.4444948, lon: 10.3810541 },
        "bamesseng": { lat: 5.4245504, lon: 10.3629738 },
        "batoukop": { lat: 5.4730836, lon: 10.4766602 },
        "fombé": { lat: 5.4656358, lon: 10.3465063 },
        "fou'sap": { lat: 5.4723460, lon: 10.4593937 },
        "la'tsit": { lat: 5.4980890, lon: 10.3656986 },
        "mbing": { lat: 5.4216660, lon: 10.4113849 },
        "mbwo": { lat: 5.4331895, lon: 10.4479588 },
        "mefe": { lat: 5.4472572, lon: 10.3731729 },
        "megom": { lat: 5.4428220, lon: 10.4143597 },
        "ndembou menjo": { lat: 5.4452665, lon: 10.4622131 },
        "ndiangdam": { lat: 5.4567540, lon: 10.4339932 },
        "ndjinga": { lat: 5.4738420, lon: 10.4799807 },
        "nkwabang": { lat: 5.4711055, lon: 10.3615096 },
        "tchouo": { lat: 5.4627268, lon: 10.3840234 },
        "balengou": { lat: 5.5245539, lon: 10.4997827 },
        "tchouwong": { lat: 5.4558792, lon: 10.3961282 },
        "banengo": { lat: 5.4643101, lon: 10.4167828 },
        "toket": { lat: 5.4676418, lon: 10.3964678 },
        "nkièt": { lat: 5.4456982, lon: 10.3440343 },
        "koung": { lat: 5.4269738, lon: 10.3906156 },
        "njunang la'tsit": { lat: 5.4346147, lon: 10.3918244 },
        "bassinté": { lat: 5.5189330, lon: 10.4523249 },
        "famleng": { lat: 5.4889371, lon: 10.4701708 },
        "famtchuèt": { lat: 5.5087387, lon: 10.4842337 },
        "fantja": { lat: 5.4991677, lon: 10.4787106 },
        "langoueng": { lat: 5.5093125, lon: 10.4404567 },
        "ndenbou-melam": { lat: 5.4571127, lon: 10.4648089 },
        "njassa": { lat: 5.4936293, lon: 10.4558466 },
        "njinga i": { lat: 5.4869961, lon: 10.4762589 },
        "njinga ii": { lat: 5.4761911, lon: 10.4819627 },
        "toungang ii": { lat: 5.4931631, lon: 10.4466267 },
        "la'rsit": { lat: 5.4362933, lon: 10.3740667 },
        "tobang": { lat: 5.4530744, lon: 10.3874436 },
        "tsewong": { lat: 5.4467761, lon: 10.4002314 },
        "la'fié": { lat: 5.4612080, lon: 10.3690123 },
        "tchibé": { lat: 5.4733152, lon: 10.3521722 },
        "topou": { lat: 5.4370736, lon: 10.3651762 },
        "ndem'long": { lat: 5.4485687, lon: 10.3470856 },
        "nkouoké": { lat: 5.4498309, lon: 10.3745020 },
        "peng": { lat: 5.4295837, lon: 10.3519246 },
        "ngwang": { lat: 5.4404259, lon: 10.3522323 },
        "nkwabang i": { lat: 5.4777731, lon: 10.3609240 },
        "nkwabang ii": { lat: 5.4588166, lon: 10.3473794 },
        "balaafi": { lat: 5.5224778, lon: 10.4023915 },
        "kamkop i": { lat: 5.5096191, lon: 10.3793874 },
        "keuleu": { lat: 5.5301027, lon: 10.3853607 },
        "wounong iii": { lat: 5.5483685, lon: 10.3596589 },
        "bametou": { lat: 5.5384378, lon: 10.3731327 },
        "latsit-djeutsa (locality 5.5079210, 10.3442429)": { lat: 5.5079210, lon: 10.3442429 },
        "latsit-djeutsa (locality 5.5152679, 10.3403570)": { lat: 5.5152679, lon: 10.3403570 },
        "chokè": { lat: 5.4445866, lon: 10.4518639 },
        "mbouo": { lat: 5.4344718, lon: 10.4228591 },
        "ndenso": { lat: 5.4448799, lon: 10.4348300 },
        "to' mlem": { lat: 5.4233634, lon: 10.4361118 },
        "kong-mékè": { lat: 5.4363363, lon: 10.4712545 },
        "kong-nkeng": { lat: 5.4469486, lon: 10.4756123 },
        "tesse": { lat: 5.4352994, lon: 10.4593016 },
        "famla": { lat: 5.4777340, lon: 10.4194794 },
        "oukaha": { lat: 5.4730089, lon: 10.4420800 },
        "kouogouo": { lat: 5.4844707, lon: 10.4037848 },
        "gouache": { lat: 5.4880384, lon: 10.3937889 },
        "demsiem": { lat: 5.4635366, lon: 10.4685759 },
        "notable wembe njih": { lat: 5.4813333, lon: 10.4615152 },
        // --- MONTAGNES, SOMMETS ET RELIEFS NATURELS (2 lieux) ---
        "mont doumdi": { lat: 5.4763914, lon: 10.3755972 },
        "tieuche nki": { lat: 5.5273849, lon: 10.3973546 },
        // --- HÔTELS, AUBERGES ET HÉBERGEMENTS (72 lieux) ---
        "altitel hôtel": { lat: 5.4944961, lon: 10.3992477 },
        "tatchom gabriel bameka": { lat: 5.4309942, lon: 10.3915058 },
        "hôtel champion palace": { lat: 5.4339113, lon: 10.4206955 },
        "hotel_mont_st_pierre": { lat: 5.4377149, lon: 10.4209316 },
        "hôtel ascot plus": { lat: 5.4369161, lon: 10.4208826 },
        "teka": { lat: 5.4819547, lon: 10.4272480 },
        "nefar palace hotel": { lat: 5.4788188, lon: 10.4473048 },
        "centre climatique de bandjoun (hotel 5.4246950, 10.4241719)": { lat: 5.4246950, lon: 10.4241719 },
        "centre climatique de bandjoun (hotel 5.4240198, 10.4252253)": { lat: 5.4240198, lon: 10.4252253 },
        "hôtel trésor": { lat: 5.4799291, lon: 10.4208798 },
        "shy garden": { lat: 5.4787262, lon: 10.4207558 },
        "hôtel fédéral (hostel 5.4794188, 10.4212388)": { lat: 5.4794188, lon: 10.4212388 },
        "hôtel potala": { lat: 5.4800011, lon: 10.4247642 },
        "hôtel fédéral (hotel 5.4794108, 10.4206521)": { lat: 5.4794108, lon: 10.4206521 },
        "hôtel du centre": { lat: 5.4795882, lon: 10.4187846 },
        "hôtel mare hebergement": { lat: 5.4694095, lon: 10.4214047 },
        "frendt palace": { lat: 5.4686374, lon: 10.4228596 },
        "hôtel le confident": { lat: 5.4700684, lon: 10.4340655 },
        "maa k hotel": { lat: 5.4630479, lon: 10.4247702 },
        "guins palace hôtel": { lat: 5.4835024, lon: 10.4207668 },
        "hôtel jean et pauline": { lat: 5.4782971, lon: 10.4144478 },
        "nke hôtel": { lat: 5.4841176, lon: 10.4343746 },
        "sekem": { lat: 5.4777834, lon: 10.4394276 },
        "ancien hotel jardin de cooperant": { lat: 5.4840740, lon: 10.4112584 },
        "motel dagne": { lat: 5.4583273, lon: 10.4314149 },
        "costa de azur": { lat: 5.4782323, lon: 10.4348019 },
        "mbatkam hôtel": { lat: 5.4542851, lon: 10.4273491 },
        "hôtel la'assi palace": { lat: 5.4474720, lon: 10.4252497 },
        "hôtel nkoute junior": { lat: 5.4500050, lon: 10.4251406 },
        "motel romantica": { lat: 5.4805033, lon: 10.4535300 },
        "hôtel doux séjour": { lat: 5.5026332, lon: 10.3990870 },
        "hôtel élysée": { lat: 5.4852270, lon: 10.4145041 },
        "hôtel sekem (hotel 5.4778096, 10.4389441)": { lat: 5.4778096, lon: 10.4389441 },
        "hôtel golden center": { lat: 5.4765203, lon: 10.4195675 },
        "hôtel émergence": { lat: 5.4715555, lon: 10.4211598 },
        "hôtel la retraite new look": { lat: 5.4745962, lon: 10.4211488 },
        "hôtel nicotel": { lat: 5.4716844, lon: 10.4220363 },
        "hôtel la belle epoque": { lat: 5.4696259, lon: 10.4166758 },
        "talotel country": { lat: 5.4764884, lon: 10.4166826 },
        "talotel city": { lat: 5.4767239, lon: 10.4171200 },
        "hôte aurore": { lat: 5.4553595, lon: 10.4278277 },
        "hôtel ino": { lat: 5.4458355, lon: 10.4227141 },
        "impérial hôtel": { lat: 5.4567061, lon: 10.4331397 },
        "hôtel st robert": { lat: 5.4696854, lon: 10.4186670 },
        "hôtel la confiance": { lat: 5.4702414, lon: 10.4073589 },
        "manoir hotel": { lat: 5.4695909, lon: 10.4229030 },
        "golden center": { lat: 5.4765719, lon: 10.4195378 },
        "hôtel riviera": { lat: 5.4774285, lon: 10.4211878 },
        "si-dze-hotel": { lat: 5.4774342, lon: 10.4213440 },
        "sky garden hotel": { lat: 5.4784968, lon: 10.4211458 },
        "boulevard hôtel": { lat: 5.4742278, lon: 10.4356781 },
        "makabou hôtel": { lat: 5.4736399, lon: 10.4363293 },
        "oasis hôtel": { lat: 5.4755710, lon: 10.4339699 },
        "coeurtis hôtel": { lat: 5.4802406, lon: 10.4452117 },
        "hôtel campia": { lat: 5.4790340, lon: 10.4487561 },
        "hôtel le caféier": { lat: 5.4818134, lon: 10.4321034 },
        "immeuble rose": { lat: 5.4818679, lon: 10.4509450 },
        "nbeotel hôtel": { lat: 5.4828874, lon: 10.4513744 },
        "foben hotel": { lat: 5.4629054, lon: 10.4103275 },
        "hôtel le talvec": { lat: 5.4569419, lon: 10.4151093 },
        "hôtel de l'unité": { lat: 5.4929523, lon: 10.4008943 },
        "nacheb hotel": { lat: 5.4936678, lon: 10.4030911 },
        "hôtel le grand lac": { lat: 5.5094840, lon: 10.4024366 },
        "hôtel jardin des coopérants": { lat: 5.5005097, lon: 10.3951355 },
        "linda hotel": { lat: 5.4986711, lon: 10.3952427 },
        "hôtel mbe so mbe": { lat: 5.5052617, lon: 10.3793240 },
        "sota hotel": { lat: 5.4879757, lon: 10.4323729 },
        "magnetoscope hotel": { lat: 5.4869344, lon: 10.4321960 },
        "hôtel sekem (motel 5.4777111, 10.4387338)": { lat: 5.4777111, lon: 10.4387338 },
        "motel des tuileries": { lat: 5.4588048, lon: 10.4283161 },
        "hôtel zingana": { lat: 5.4707117, lon: 10.4224811 },
        "résidence sare hôtel": { lat: 5.4971613, lon: 10.3917479 },
        // --- STATIONS-SERVICE ET CARBURANT (31 lieux) ---
        "mrs (fuel 5.4955121, 10.3991268)": { lat: 5.4955121, lon: 10.3991268 },
        "petrolex": { lat: 5.4325299, lon: 10.4199957 },
        "bocom mbouo": { lat: 5.4394108, lon: 10.4197261 },
        "station petrol": { lat: 5.4803861, lon: 10.4139275 },
        "total route bamenda": { lat: 5.4984473, lon: 10.3935763 },
        "olaxx": { lat: 5.4646452, lon: 10.4079567 },
        "mrs (fuel 5.4875190, 10.4080331)": { lat: 5.4875190, lon: 10.4080331 },
        "ola energy": { lat: 5.4468132, lon: 10.4234162 },
        "total unité": { lat: 5.4770980, lon: 10.4176539 },
        "total centre commercial bfa": { lat: 5.4788830, lon: 10.4156166 },
        "total chefferie bfa": { lat: 5.4688117, lon: 10.4222359 },
        "total bamendzi": { lat: 5.4595052, lon: 10.4276743 },
        "total route foumban": { lat: 5.4846897, lon: 10.4367340 },
        "tradex kamkop": { lat: 5.5016861, lon: 10.3859132 },
        "m r s": { lat: 5.4500597, lon: 10.4255447 },
        "oilibya tamdja": { lat: 5.4667898, lon: 10.4230170 },
        "total tamdja": { lat: 5.4688536, lon: 10.4223041 },
        "total (fuel 5.4594556, 10.4276902)": { lat: 5.4594556, lon: 10.4276902 },
        "total (fuel 5.4788831, 10.4155712)": { lat: 5.4788831, lon: 10.4155712 },
        "mrs (fuel 5.4772299, 10.4174907)": { lat: 5.4772299, lon: 10.4174907 },
        "total (fuel 5.4770595, 10.4176464)": { lat: 5.4770595, lon: 10.4176464 },
        "mrs (fuel 5.4793639, 10.4201769)": { lat: 5.4793639, lon: 10.4201769 },
        "mrs (fuel 5.4791875, 10.4197795)": { lat: 5.4791875, lon: 10.4197795 },
        "oilibya (fuel 5.4790575, 10.4193727)": { lat: 5.4790575, lon: 10.4193727 },
        "camoco (fuel 5.4794781, 10.4495513)": { lat: 5.4794781, lon: 10.4495513 },
        "camoco (fuel 5.4799517, 10.4553807)": { lat: 5.4799517, lon: 10.4553807 },
        "oilibya (fuel 5.4830861, 10.4316644)": { lat: 5.4830861, lon: 10.4316644 },
        "total (fuel 5.4846634, 10.4367788)": { lat: 5.4846634, lon: 10.4367788 },
        "mrs tankou": { lat: 5.4955934, lon: 10.3992103 },
        "tradex": { lat: 5.4260424, lon: 10.4226102 },
        "citizen's oil": { lat: 5.5109844, lon: 10.3702121 },
        // --- BIBLIOTHÈQUES, CULTURE ET ÉQUIPEMENTS COMMUNAUTAIRES (8 lieux) ---
        "bandjoun station": { lat: 5.4228517, lon: 10.4269011 },
        "salle de ceremonies fotso victor": { lat: 5.4244727, lon: 10.4316112 },
        "bibliotheque pilote municipale": { lat: 5.4703556, lon: 10.4194369 },
        "centre linguistique régional": { lat: 5.4729622, lon: 10.4182966 },
        "foyer communautaire de baham": { lat: 5.4762596, lon: 10.4134606 },
        "foyer social de bamendjou": { lat: 5.4757917, lon: 10.4129022 },
        "office régional du tourisme de l'ouest": { lat: 5.4705786, lon: 10.4183703 },
        "place saint françois": { lat: 5.4799366, lon: 10.4546510 },
        // --- POSTES ET SERVICES DE COMMUNICATION (7 lieux) ---
        "radio batcham": { lat: 5.4663312, lon: 10.4233224 },
        "poala fm": { lat: 5.4631634, lon: 10.4067409 },
        "dunamis fm": { lat: 5.4640103, lon: 10.4248612 },
        "antenne télé": { lat: 5.4561468, lon: 10.4215325 },
        "campost": { lat: 5.4713032, lon: 10.4203814 },
        "crtv": { lat: 5.4721756, lon: 10.4164812 },
        "crtv télé": { lat: 5.4572621, lon: 10.4220238 },
        // --- SANTÉ, HÔPITAUX, CLINIQUES, PHARMACIES ET SERVICES MÉDICO-SOCIAUX (59 lieux) ---
        "nouvelle pharmacie du bénin": { lat: 5.4808768, lon: 10.4130095 },
        "hôpital protestant de mbouo": { lat: 5.4347125, lon: 10.4190031 },
        "hôpital catholique de djunang": { lat: 5.4444678, lon: 10.3886389 },
        "centre médical binam": { lat: 5.4828071, lon: 10.4291724 },
        "pharmacie binam": { lat: 5.4827335, lon: 10.4291904 },
        "hôpital régional de bafoussam": { lat: 5.4898280, lon: 10.4078902 },
        "centre de sante de l'horizon": { lat: 5.4558536, lon: 10.4434263 },
        "pharmacie des martyrs (pharmacy 5.4777978, 10.4167420)": { lat: 5.4777978, lon: 10.4167420 },
        "pharmacie des martyrs (pharmacy 5.4785929, 10.4152140)": { lat: 5.4785929, lon: 10.4152140 },
        "pharmacie la grace": { lat: 5.4801771, lon: 10.4228954 },
        "centre de radiologie et d'imagerie medicale de l'ouest": { lat: 5.4556672, lon: 10.4297803 },
        "pharmacie la vision": { lat: 5.4800769, lon: 10.4161428 },
        "pharmacie pierre moyo (pharmacy 5.4781648, 10.4189688)": { lat: 5.4781648, lon: 10.4189688 },
        "pharmacie du benin": { lat: 5.4800181, lon: 10.4135681 },
        "nouvele pharmacie du benin": { lat: 5.4798952, lon: 10.4136871 },
        "centre de santé la prudence": { lat: 5.4579663, lon: 10.4381250 },
        "centre de santé humanitaire de batoukop": { lat: 5.4743212, lon: 10.4765092 },
        "cabinet de soins les beatitudes": { lat: 5.4823117, lon: 10.4521507 },
        "centre de santé intégré de bamendzi iii": { lat: 5.4802684, lon: 10.4574825 },
        "centre de santé intégré de batoukop": { lat: 5.4816759, lon: 10.4843025 },
        "centre de soins palliatifs et de maladies de lafe": { lat: 5.5104474, lon: 10.3912276 },
        "centre medico chirurgical maetur": { lat: 5.4954194, lon: 10.4317631 },
        "pharmacie salvia": { lat: 5.4894513, lon: 10.4056805 },
        "centre medical de tyo-ville": { lat: 5.4877804, lon: 10.4091506 },
        "pharmacie du marché b": { lat: 5.4859965, lon: 10.4091119 },
        "hopital king place": { lat: 5.4688504, lon: 10.4276919 },
        "hopital famla": { lat: 5.4770605, lon: 10.4199882 },
        "phamarcie du secours": { lat: 5.4703727, lon: 10.4214663 },
        "pharmacie des montagnes": { lat: 5.4761661, lon: 10.4187008 },
        "pharmacie noubissi (pharmacy 5.4717794, 10.4212428)": { lat: 5.4717794, lon: 10.4212428 },
        "cabinet de soin l'etoile": { lat: 5.4761458, lon: 10.4109396 },
        "pharmacie amienoise": { lat: 5.4700680, lon: 10.4174216 },
        "pharmacie madelon": { lat: 5.4635963, lon: 10.4243995 },
        "centre médical de djeleng(grandes endemies)": { lat: 5.4833528, lon: 10.4155606 },
        "acha annex": { lat: 5.4566776, lon: 10.4232129 },
        "cabinet de soins agapé": { lat: 5.4566196, lon: 10.4359175 },
        "cabinet de soins la prudence": { lat: 5.4587627, lon: 10.4383534 },
        "centre de santé intégré de ndiembou-kam": { lat: 5.4405521, lon: 10.4512608 },
        "centre de santé intégré": { lat: 5.4531401, lon: 10.4094767 },
        "hôpital de la police": { lat: 5.4572948, lon: 10.4306680 },
        "pharmacie sainte monique": { lat: 5.4618517, lon: 10.4277697 },
        "pharmacie noubissi (pharmacy 5.4719666, 10.4215761)": { lat: 5.4719666, lon: 10.4215761 },
        "pharmacie pierre moyo (pharmacy 5.4782911, 10.4189548)": { lat: 5.4782911, lon: 10.4189548 },
        "centre de santé ngom passam": { lat: 5.4723748, lon: 10.4268625 },
        "hopital protestant petit mbouo": { lat: 5.4821879, lon: 10.4208209 },
        "pharmacie la grâce": { lat: 5.4802001, lon: 10.4232115 },
        "polypharma": { lat: 5.4806769, lon: 10.4251086 },
        "mbingo baptist hospital": { lat: 5.4781766, lon: 10.4346322 },
        "cabinet de soins belle idée": { lat: 5.4811365, lon: 10.4308167 },
        "centre de santé islamique": { lat: 5.4832983, lon: 10.4393807 },
        "espace pour la santé": { lat: 5.4718098, lon: 10.4405774 },
        "pharmacie nectar": { lat: 5.4844189, lon: 10.4377372 },
        "polyclinique bienveillence": { lat: 5.4791409, lon: 10.4446065 },
        "centre de santé intégré de demgoug": { lat: 5.4725594, lon: 10.4519477 },
        "sos santé": { lat: 5.4801528, lon: 10.4493514 },
        "centre medical d'arrondissement de lafe baleng": { lat: 5.5079275, lon: 10.3938107 },
        "centre medical la trinite": { lat: 5.5016800, lon: 10.3921784 },
        "centre de sante islamique": { lat: 5.4831858, lon: 10.4393869 },
        "centre de santé intégré de demsiem": { lat: 5.4615192, lon: 10.4616228 },
        // --- COLLÈGES, LYCÉES ET ENSEIGNEMENT SECONDAIRE/TECHNIQUE (189 lieux) ---
        "lycée bilingue de ngouache": { lat: 5.4880008, lon: 10.4003847 },
        "école maternelle les passereaux": { lat: 5.4974202, lon: 10.4268711 },
        "english standard school": { lat: 5.4940692, lon: 10.4299320 },
        "groupe scolaire les supra": { lat: 5.4891060, lon: 10.4267304 },
        "enseignement secondaire bilingue moyopo": { lat: 5.4902650, lon: 10.4336216 },
        "école publique bilingue de koptchou maetur": { lat: 5.4896072, lon: 10.4337750 },
        "école primaire privée": { lat: 5.4796975, lon: 10.4008302 },
        "école primaire": { lat: 5.5183370, lon: 10.4377750 },
        "gsb angra": { lat: 5.5003568, lon: 10.4347718 },
        "collège evangelique (school 5.4812060, 10.4233155)": { lat: 5.4812060, lon: 10.4233155 },
        "lycee classique de bafoussam": { lat: 5.4672731, lon: 10.4203707 },
        "groupe scolaire bilingue la cordialité": { lat: 5.4696002, lon: 10.4094149 },
        "college de la reunification tankou": { lat: 5.4954622, lon: 10.3996364 },
        "institut catholique de bafoussam": { lat: 5.4703325, lon: 10.4022937 },
        "lycée technique de bafoussam": { lat: 5.4638618, lon: 10.3945900 },
        "institut belle idée": { lat: 5.4811679, lon: 10.4258963 },
        "institut universitaire de l'estuaire": { lat: 5.4686759, lon: 10.4215978 },
        "école publique de mvoutsa'a": { lat: 5.4756431, lon: 10.4922135 },
        "claire fontaine": { lat: 5.4571203, lon: 10.4300302 },
        "college la noblesse": { lat: 5.4570687, lon: 10.4293431 },
        "cepca plateau bafoussam": { lat: 5.4812157, lon: 10.4212531 },
        "école publique de ndemsiem": { lat: 5.4659692, lon: 10.4710545 },
        "école saint louis": { lat: 5.4719105, lon: 10.4024367 },
        "college saint-thomas d'aquin": { lat: 5.4709151, lon: 10.4029035 },
        "école maternelle et primaire franco-arabe": { lat: 5.4844307, lon: 10.4385205 },
        "college d'enseignement technique mara": { lat: 5.4541181, lon: 10.4197072 },
        "acha school presbyterian": { lat: 5.4567459, lon: 10.4230138 },
        "école st pierre de badiembou": { lat: 5.4485531, lon: 10.4465832 },
        "école maternelle de lafe ii": { lat: 5.5106922, lon: 10.3903086 },
        "college socrate": { lat: 5.5110189, lon: 10.3921143 },
        "college bilingue le sagittaire": { lat: 5.5044530, lon: 10.3915395 },
        "école catholique st charles": { lat: 5.4883000, lon: 10.4461077 },
        "école sainte-thérèse de baleng": { lat: 5.4889377, lon: 10.4066128 },
        "lycée bilingue de baleng": { lat: 5.5091031, lon: 10.4190776 },
        "école publique de baleng": { lat: 5.5099594, lon: 10.4162862 },
        "école publique de l'évêché": { lat: 5.4730928, lon: 10.4349714 },
        "centre de promotion de la femme": { lat: 5.4723868, lon: 10.4146964 },
        "college sacre coeur": { lat: 5.4691349, lon: 10.4203485 },
        "école primaire maternelle de djeleng 5 groupe a1/a2/b1/b2": { lat: 5.4768531, lon: 10.4145786 },
        "école primaire et maternelle de banengo nbc": { lat: 5.4754509, lon: 10.4106042 },
        "école publique du centre iii b": { lat: 5.4739672, lon: 10.4148843 },
        "école la colombe": { lat: 5.4706533, lon: 10.4229538 },
        "les roitelets": { lat: 5.4751827, lon: 10.4147632 },
        "lycée bilingue de bafoussam": { lat: 5.4718825, lon: 10.4157120 },
        "école publique de famla": { lat: 5.4762208, lon: 10.4237849 },
        "école publique du cenre iii a 1": { lat: 5.4722403, lon: 10.4169668 },
        "c.b.c nursery and primary school": { lat: 5.4762111, lon: 10.4333461 },
        "école maternelle de ndiengso ii": { lat: 5.4531785, lon: 10.4469997 },
        "école maternelle et primaire": { lat: 5.4580114, lon: 10.4375814 },
        "école primaire de ndiengso ii": { lat: 5.4530214, lon: 10.4466008 },
        "école publique de kouop-fo": { lat: 5.4415975, lon: 10.4548930 },
        "école publique de ndiembou medjo": { lat: 5.4274796, lon: 10.4485880 },
        "lycée bilingue de ndiengdam": { lat: 5.4577325, lon: 10.4410134 },
        "(co.bie.baf)": { lat: 5.4497492, lon: 10.4269859 },
        "collége de volontaires du progrés": { lat: 5.4524518, lon: 10.4284099 },
        "collège evangelique (school 5.4558560, 10.4133264)": { lat: 5.4558560, lon: 10.4133264 },
        "complexe polyvalent bilengue tama copobit": { lat: 5.4523395, lon: 10.4174831 },
        "école maternelle alpha bilingual": { lat: 5.4578142, lon: 10.4206004 },
        "école publique de banengo": { lat: 5.4578463, lon: 10.4174708 },
        "cispam": { lat: 5.4589165, lon: 10.4100469 },
        "collège voltaire": { lat: 5.4619136, lon: 10.4125954 },
        "école maternelle bilingue les princes": { lat: 5.4637343, lon: 10.4121242 },
        "école maternelle privée laique de banengo": { lat: 5.4617630, lon: 10.4107416 },
        "école primaire maternelle de banengo ii": { lat: 5.4606853, lon: 10.4084827 },
        "école publique bilingue la rive": { lat: 5.4609360, lon: 10.4128958 },
        "institut supérieur de bafoussam": { lat: 5.4649266, lon: 10.4092613 },
        "collège de l'ethique educative": { lat: 5.4596490, lon: 10.4187022 },
        "collège de la cité de bafoussam": { lat: 5.4651176, lon: 10.4266649 },
        "école primaire de ndiengdam": { lat: 5.4581617, lon: 10.4316416 },
        "école publique bilingue le laboureur": { lat: 5.4623084, lon: 10.4233326 },
        "école publique bilingue les bambinos": { lat: 5.4632439, lon: 10.4198816 },
        "école publique de ndiengdam i": { lat: 5.4586539, lon: 10.4273365 },
        "école publique les moineaux du pont": { lat: 5.4553316, lon: 10.4090516 },
        "saint kisito": { lat: 5.4689906, lon: 10.4188594 },
        "cobilaco": { lat: 5.4657206, lon: 10.4146976 },
        "école publique de la gendarmerie": { lat: 5.4712983, lon: 10.4079747 },
        "penap education": { lat: 5.4693120, lon: 10.4182873 },
        "crèche garderie source vitale": { lat: 5.4702134, lon: 10.4179097 },
        "école maternelle du centre administratif": { lat: 5.4734449, lon: 10.4198283 },
        "école nationale des eaux et forêts": { lat: 5.4714047, lon: 10.4213834 },
        "école primaire bilingue d'application de bafoussam": { lat: 5.4730313, lon: 10.4143890 },
        "école publique bilingue la colombe": { lat: 5.4708193, lon: 10.4229726 },
        "école du centre": { lat: 5.4715792, lon: 10.4169194 },
        "lycee technique de banengo": { lat: 5.4712363, lon: 10.4133408 },
        "collège martin luther king": { lat: 5.4707895, lon: 10.4306356 },
        "école publique internationale le baobab": { lat: 5.4605725, lon: 10.4280260 },
        "enieg st marie": { lat: 5.4699631, lon: 10.4340196 },
        "glory": { lat: 5.4714196, lon: 10.4303650 },
        "promisse bilingual primary school": { lat: 5.4710779, lon: 10.4282782 },
        "école publique de bamendzi ii": { lat: 5.4777023, lon: 10.4276871 },
        "école publique de djemoun i": { lat: 5.4796370, lon: 10.4239594 },
        "enieg les bosons": { lat: 5.4771771, lon: 10.4381805 },
        "école catholique saint-paul (school 5.4772166, 10.4343335)": { lat: 5.4772166, lon: 10.4343335 },
        "école maternelle et primaire le prestige": { lat: 5.4734389, lon: 10.4372413 },
        "école primaire odilias": { lat: 5.4772423, lon: 10.4380726 },
        "école publique maternelle": { lat: 5.4734319, lon: 10.4414555 },
        "école privée laïque les bourgeons": { lat: 5.4766160, lon: 10.4444933 },
        "école maternelle": { lat: 5.4694647, lon: 10.4481227 },
        "école primaire de demgouo": { lat: 5.4722671, lon: 10.4512348 },
        "école publique groupe 1": { lat: 5.4698678, lon: 10.4482145 },
        "école publique groupe 2": { lat: 5.4692399, lon: 10.4485143 },
        "complexe scolaire bilengue charles et julliette": { lat: 5.4774101, lon: 10.4485896 },
        "eniet privée les fermions": { lat: 5.4781695, lon: 10.4492223 },
        "école maternelle st jean baptiste": { lat: 5.4817702, lon: 10.4478624 },
        "école maternelle mambou": { lat: 5.4838216, lon: 10.4453568 },
        "école primaire st jean baptiste": { lat: 5.4823375, lon: 10.4481917 },
        "groupe scolaire laïc mambou": { lat: 5.4837897, lon: 10.4451773 },
        "l'arche des photons": { lat: 5.4824725, lon: 10.4390366 },
        "école primaire groupe a1/a2/b": { lat: 5.4825244, lon: 10.4345871 },
        "école maternelle de bamendzi i": { lat: 5.4824636, lon: 10.4349504 },
        "école maternelle de batoukop": { lat: 5.4731726, lon: 10.4762228 },
        "école primaire bilengue de batoukop": { lat: 5.4730535, lon: 10.4758535 },
        "lycée bilengue de batoukop": { lat: 5.4720874, lon: 10.4767782 },
        "école cebec de tayim": { lat: 5.4739841, lon: 10.4652201 },
        "école maternelle de bamendzi iii": { lat: 5.4825972, lon: 10.4597402 },
        "école primaire de bamendzi iii": { lat: 5.4825850, lon: 10.4592257 },
        "lycée technique de tayim": { lat: 5.4746425, lon: 10.4628165 },
        "école primaire de vava": { lat: 5.4832822, lon: 10.4686255 },
        "école primaire de famtchouet": { lat: 5.5008888, lon: 10.4821913 },
        "lycée bilengue de famtchouet": { lat: 5.5001002, lon: 10.4802367 },
        "école de la cnps de bafoussam": { lat: 5.4675410, lon: 10.4174084 },
        "école catholique saint trinité de toungang": { lat: 5.4885068, lon: 10.4193250 },
        "école primaire eec de toungang": { lat: 5.4913114, lon: 10.4195161 },
        "école publique de toungang village iii": { lat: 5.4974626, lon: 10.4193402 },
        "école primaire de fadaq": { lat: 5.5048191, lon: 10.4343097 },
        "groupe scolaire tyo-village": { lat: 5.5031278, lon: 10.4135359 },
        "école maternelle les alouettes": { lat: 5.5010613, lon: 10.4093866 },
        "college nelson mandela": { lat: 5.5012509, lon: 10.4102824 },
        "école maternelle de toungang ville": { lat: 5.4894463, lon: 10.4151340 },
        "école publique de toungang ville": { lat: 5.4888282, lon: 10.4164457 },
        "école des infirmiers diplômes d'état et des aides-soignants": { lat: 5.4883996, lon: 10.4101036 },
        "école (school 5.4883863, 10.4108210)": { lat: 5.4883863, lon: 10.4108210 },
        "école bilingue lumière": { lat: 5.4885190, lon: 10.4110460 },
        "école st pierre damien": { lat: 5.4880646, lon: 10.4084956 },
        "école publique de djeleng": { lat: 5.4821306, lon: 10.4158012 },
        "école les champs élysées": { lat: 5.4657877, lon: 10.4128710 },
        "complexe bilingue la volonte": { lat: 5.4637451, lon: 10.4162171 },
        "groupe scolaire petit ange": { lat: 5.4574492, lon: 10.4123640 },
        "groupe scolaire fokam": { lat: 5.4576134, lon: 10.4132787 },
        "college technique calasanz": { lat: 5.4464284, lon: 10.4162492 },
        "école maternelle de tocket ii": { lat: 5.4675715, lon: 10.3946151 },
        "lycee bolingue la citadelle": { lat: 5.4656103, lon: 10.3959996 },
        "école bilingue kemtsa de toket": { lat: 5.4610123, lon: 10.3973512 },
        "école (kindergarten 5.4595493, 10.3942270)": { lat: 5.4595493, lon: 10.3942270 },
        "école publique de kouogouo": { lat: 5.4749114, lon: 10.4070999 },
        "école st cecille de kouogouo": { lat: 5.4791914, lon: 10.4050803 },
        "école martenelle de kouogouo": { lat: 5.4810870, lon: 10.4007324 },
        "collège la maitrise de kouogouo": { lat: 5.4835194, lon: 10.4059422 },
        "groupe laic de l'esperance": { lat: 5.4839653, lon: 10.4053414 },
        "enieg de bafoussam": { lat: 5.4888086, lon: 10.4004034 },
        "cetic ste famille de baleng": { lat: 5.4896483, lon: 10.4066181 },
        "lycee bilingue de gouache": { lat: 5.4903971, lon: 10.4005992 },
        "école maternelle tyo-baleng": { lat: 5.4971093, lon: 10.4015274 },
        "collège privé de l'ouest": { lat: 5.4964658, lon: 10.4080263 },
        "école sainte thérèse de tyo": { lat: 5.5012663, lon: 10.4053602 },
        "école primaire magne wabo": { lat: 5.5126557, lon: 10.3998026 },
        "école saint pierre damien": { lat: 5.5059384, lon: 10.3970963 },
        "creche de la goutte d'eau": { lat: 5.5017367, lon: 10.3913202 },
        "école bilingue le petit monde": { lat: 5.5023395, lon: 10.3937865 },
        "école primaire enieg de baleng": { lat: 5.4982357, lon: 10.3956644 },
        "collège bilingue la reussite maak paulo": { lat: 5.4972080, lon: 10.3935507 },
        "école bilingue les colibris": { lat: 5.4966244, lon: 10.3940567 },
        "nursery and primary school les oiselets": { lat: 5.4957730, lon: 10.3943444 },
        "institut moderne tutchouo de ngouache": { lat: 5.4902035, lon: 10.3954012 },
        "école primaire et maternelle la grace": { lat: 5.4870723, lon: 10.3902379 },
        "ces de toket": { lat: 5.4796504, lon: 10.3926613 },
        "école primaire d'application enieg de toket": { lat: 5.4789275, lon: 10.3925615 },
        "école publique de toket-village": { lat: 5.4789066, lon: 10.3928359 },
        "école publique de kouogouo-village": { lat: 5.4774173, lon: 10.3985903 },
        "college mbe so mbe": { lat: 5.5049786, lon: 10.3786239 },
        "école publiqie saint paul batye-lagoueng": { lat: 5.5076538, lon: 10.4384721 },
        "instiut privee tyo-lagoueng iii": { lat: 5.5080357, lon: 10.4335985 },
        "école publique de toungang i": { lat: 5.4989395, lon: 10.4429782 },
        "lycee de toungang ii": { lat: 5.5022635, lon: 10.4515264 },
        "école bilingue chedjou kue": { lat: 5.4970838, lon: 10.4390354 },
        "école de formation lafofani foright": { lat: 5.4880318, lon: 10.4320455 },
        "école ecc de tchitchap": { lat: 5.4854954, lon: 10.4328504 },
        "école bilingue la prudence": { lat: 5.4867609, lon: 10.4298865 },
        "école st pierre de kopchou": { lat: 5.4850712, lon: 10.4366824 },
        "école bilingue odilias": { lat: 5.4772039, lon: 10.4381115 },
        "école bilingue cbc": { lat: 5.4777605, lon: 10.4344986 },
        "école maternelle de ndiengdam": { lat: 5.4559757, lon: 10.4343417 },
        "institut supérieur de gestion d'économie": { lat: 5.4512593, lon: 10.4324467 },
        "école maternelle la citadelle": { lat: 5.4668360, lon: 10.4017474 },
        "centre polyvalent de formation de mbouo": { lat: 5.4352575, lon: 10.4151866 },
        "lycée de djunang": { lat: 5.4439554, lon: 10.3889211 },
        "the genius school": { lat: 5.5073259, lon: 10.3956098 },
        "collège catholique bilingue": { lat: 5.5038573, lon: 10.3976059 },
        "lycée technique de tchada": { lat: 5.5491699, lon: 10.4277548 },
        // --- UNIVERSITÉS ET ENSEIGNEMENT SUPÉRIEUR (8 lieux) ---
        "inssas": { lat: 5.4615822, lon: 10.4280023 },
        "issteco": { lat: 5.4620089, lon: 10.4271556 },
        "institu nanfah": { lat: 5.4702365, lon: 10.4306440 },
        "institut money keng": { lat: 5.4702383, lon: 10.4304943 },
        "complexe 3i santé": { lat: 5.4786883, lon: 10.4445353 },
        "insam": { lat: 5.4743035, lon: 10.4496985 },
        "enieg saint andre": { lat: 5.5013383, lon: 10.4051215 },
        "université evangélique du cameroun (uec)": { lat: 5.4377184, lon: 10.4150926 },
        // --- ROUTES, RUES, AVENUES, BOULEVARDS ET PONTS (219 lieux) ---
        "carrefour ndiengdam (lieu 5.4592476, 10.4278714)": { lat: 5.4592476, lon: 10.4278714 },
        "carrefour madelon": { lat: 5.4641772, lon: 10.4244470 },
        "carrefour explosif": { lat: 5.4668229, lon: 10.4010050 },
        "carrefour pmuc": { lat: 5.4666779, lon: 10.4234650 },
        "carrefour le maire (lieu 5.4632226, 10.4261340)": { lat: 5.4632226, lon: 10.4261340 },
        "3ème carrefour évêché": { lat: 5.4698790, lon: 10.4302378 },
        "2ème carrefour évêché": { lat: 5.4711766, lon: 10.4331138 },
        "carrefour sekem": { lat: 5.4779810, lon: 10.4393265 },
        "carrefour cami toyota": { lat: 5.4805789, lon: 10.4473771 },
        "carrefour mairie rurale": { lat: 5.4971239, lon: 10.3968576 },
        "carrefour tambah": { lat: 5.5106738, lon: 10.4033514 },
        "carrefour feu rouge": { lat: 5.4831356, lon: 10.4117220 },
        "1er carrefour évêché": { lat: 5.4762282, lon: 10.4322347 },
        "carrefour scierie": { lat: 5.4800822, lon: 10.3996005 },
        "carrefour auberge (lieu 5.4806726, 10.4134882)": { lat: 5.4806726, lon: 10.4134882 },
        "carrefour nkam": { lat: 5.4396340, lon: 10.4511486 },
        "carrefour congelcam": { lat: 5.4695906, lon: 10.3928049 },
        "carrefour playboy": { lat: 5.4697438, lon: 10.3952108 },
        "carrefour marché des fruits": { lat: 5.4779413, lon: 10.4196082 },
        "carrefour tpo": { lat: 5.4820254, lon: 10.4442718 },
        "carrefour tseusim": { lat: 5.4726604, lon: 10.4624189 },
        "carrefour ndiengdam (lieu 5.4592482, 10.4279572)": { lat: 5.4592482, lon: 10.4279572 },
        "camp sable": { lat: 5.4822710, lon: 10.4104947 },
        "carrefour marché b": { lat: 5.4863233, lon: 10.4090678 },
        "carrefour petit marché du stade": { lat: 5.4752473, lon: 10.4274104 },
        "carrefour socada": { lat: 5.4649380, lon: 10.4079604 },
        "carrefour omnisports toket": { lat: 5.4694618, lon: 10.4046388 },
        "carr bamougoum (axe carr bamougoum-dschang 'provinciale 17')": { lat: 5.5237475, lon: 10.3403637 },
        "rue motel des tuileries": { lat: 5.4591098, lon: 10.4283036 },
        "rond-point ds total": { lat: 5.4794484, lon: 10.4196846 },
        "rond-point biao (trunk 5.4775360, 10.4176150)": { lat: 5.4775360, lon: 10.4176150 },
        "bafoussam-mbouda (trunk 5.4800840, 10.4165138)": { lat: 5.4800840, lon: 10.4165138 },
        "axe ecole publique de ndiendam i (trunk 5.4586280, 10.4278457)": { lat: 5.4586280, lon: 10.4278457 },
        "avenue du 20 mai (secondary 5.4553762, 10.4045540)": { lat: 5.4553762, lon: 10.4045540 },
        "bafoussam-mbouda (trunk 5.5189053, 10.3544279)": { lat: 5.5189053, lon: 10.3544279 },
        "bafoussam-mbouda (trunk 5.5187365, 10.3548727)": { lat: 5.5187365, lon: 10.3548727 },
        "carrefour marie rurale(entree college binlingue la reussite maak paulo)": { lat: 5.4970971, lon: 10.3958572 },
        "avenue de l'hôtel élysée (tertiary 5.4844836, 10.4136421)": { lat: 5.4844836, lon: 10.4136421 },
        "tournant derrière le stade (tertiary 5.4752660, 10.4312979)": { lat: 5.4752660, lon: 10.4312979 },
        "boulevard de l'évêché (primary 5.4716021, 10.4333994)": { lat: 5.4716021, lon: 10.4333994 },
        "boulevard du renouveau (trunk 5.4836353, 10.4112691)": { lat: 5.4836353, lon: 10.4112691 },
        "carrefour auberge (trunk 5.4807631, 10.4134113)": { lat: 5.4807631, lon: 10.4134113 },
        "entree college st thomas": { lat: 5.4702164, lon: 10.4040004 },
        "rue tennis club de bafoussam (tertiary 5.4736686, 10.4195656)": { lat: 5.4736686, lon: 10.4195656 },
        "route du lycée bilingue de gouache (tertiary 5.4841781, 10.4032653)": { lat: 5.4841781, lon: 10.4032653 },
        "rue du cimetière catholique (tertiary 5.4875976, 10.4090108)": { lat: 5.4875976, lon: 10.4090108 },
        "rue ecole de tchitchap (tertiary 5.4844183, 10.4325646)": { lat: 5.4844183, lon: 10.4325646 },
        "bafoussam-foumban (trunk 5.4805396, 10.4234949)": { lat: 5.4805396, lon: 10.4234949 },
        "rue du depot": { lat: 5.4881474, lon: 10.4397294 },
        "rue de l'espace pour la santé (tertiary 5.4653289, 10.4414448)": { lat: 5.4653289, lon: 10.4414448 },
        "vers le carrefour le maire": { lat: 5.4515011, lon: 10.4407361 },
        "entrer ecole primaire": { lat: 5.4860108, lon: 10.4681036 },
        "rue saint-pierre damien (tertiary 5.5057620, 10.3967243)": { lat: 5.5057620, lon: 10.3967243 },
        "rue saint-charles (tertiary 5.5057217, 10.4614581)": { lat: 5.5057217, lon: 10.4614581 },
        "rue mission du plein évangile": { lat: 5.4714553, lon: 10.4387783 },
        "entrer famleng": { lat: 5.4871182, lon: 10.4665714 },
        "boulevard de l'évêché (primary 5.4739674, 10.4360639)": { lat: 5.4739674, lon: 10.4360639 },
        "route du lycée bilingue de gouache (tertiary 5.4887200, 10.3980133)": { lat: 5.4887200, lon: 10.3980133 },
        "spc (bafoussam-foumban)": { lat: 5.4788397, lon: 10.4582535 },
        "bafoussam-foumban (trunk 5.4799843, 10.4492797)": { lat: 5.4799843, lon: 10.4492797 },
        "avenue du 20 mai (secondary 5.4602779, 10.4074225)": { lat: 5.4602779, lon: 10.4074225 },
        "axe college mifi (bafoussam-foumba)": { lat: 5.4802141, lon: 10.4520663 },
        "axe famleng(bafoussam-foumba) (trunk 5.4861784, 10.4645472)": { lat: 5.4861784, lon: 10.4645472 },
        "axe sacta (bafoussam-foumban) (trunk 5.4864788, 10.4673690)": { lat: 5.4864788, lon: 10.4673690 },
        "avenue wanko (trunk 5.4748396, 10.4193978)": { lat: 5.4748396, lon: 10.4193978 },
        "avenue du 20 mai (secondary 5.4687036, 10.4136468)": { lat: 5.4687036, lon: 10.4136468 },
        "montée de famla (tertiary 5.4694275, 10.4226465)": { lat: 5.4694275, lon: 10.4226465 },
        "avenue du 20 mai (trunk 5.4725846, 10.4198955)": { lat: 5.4725846, lon: 10.4198955 },
        "avenue du 20 mai (trunk 5.4726256, 10.4197669)": { lat: 5.4726256, lon: 10.4197669 },
        "boulevard pachong adolphe (trunk 5.4698243, 10.4213855)": { lat: 5.4698243, lon: 10.4213855 },
        "rond-point du palais de justice (trunk 5.4737608, 10.4200462)": { lat: 5.4737608, lon: 10.4200462 },
        "entrée du stade": { lat: 5.4726866, lon: 10.4248549 },
        "rond-point de l'hôtel de ville (trunk 5.4714899, 10.4196039)": { lat: 5.4714899, lon: 10.4196039 },
        "rue complexe multisport de bafoussam": { lat: 5.4729939, lon: 10.4185533 },
        "axe hotel sekem (nouvelle route eveche)": { lat: 5.4780531, lon: 10.4384869 },
        "route du 1er carrefour évêché (tertiary 5.4758150, 10.4324895)": { lat: 5.4758150, lon: 10.4324895 },
        "tournant derrière le stade (tertiary 5.4760162, 10.4320221)": { lat: 5.4760162, lon: 10.4320221 },
        "montée de famla (tertiary 5.4703047, 10.4227262)": { lat: 5.4703047, lon: 10.4227262 },
        "montée de famla (tertiary 5.4719555, 10.4227725)": { lat: 5.4719555, lon: 10.4227725 },
        "montée de famla (tertiary 5.4713377, 10.4228016)": { lat: 5.4713377, lon: 10.4228016 },
        "montée de famla (tertiary 5.4741495, 10.4220824)": { lat: 5.4741495, lon: 10.4220824 },
        "tournant derrière le stade (tertiary 5.4744707, 10.4285761)": { lat: 5.4744707, lon: 10.4285761 },
        "rue enieg de bafoussam": { lat: 5.4901209, lon: 10.4028586 },
        "route du lycée bilingue de gouache (tertiary 5.4897219, 10.4003588)": { lat: 5.4897219, lon: 10.4003588 },
        "rue du cimetière catholique (tertiary 5.4898169, 10.4071936)": { lat: 5.4898169, lon: 10.4071936 },
        "montée de famla (tertiary 5.4785503, 10.4202516)": { lat: 5.4785503, lon: 10.4202516 },
        "montée de famla (tertiary 5.4769233, 10.4210568)": { lat: 5.4769233, lon: 10.4210568 },
        "route stade omnisport de bafoussam (tertiary 5.4698359, 10.4075444)": { lat: 5.4698359, lon: 10.4075444 },
        "avenue du 20 mai (secondary 5.4667876, 10.4097727)": { lat: 5.4667876, lon: 10.4097727 },
        "avenue du 20 mai (secondary 5.4706222, 10.4180519)": { lat: 5.4706222, lon: 10.4180519 },
        "avenue du 20 mai (secondary 5.4641254, 10.4080886)": { lat: 5.4641254, lon: 10.4080886 },
        "bafoussam-foumban (trunk 5.4806291, 10.4234600)": { lat: 5.4806291, lon: 10.4234600 },
        "boulevard de l'évêché (primary 5.4713946, 10.4333512)": { lat: 5.4713946, lon: 10.4333512 },
        "bafoussam-mbouda (trunk 5.5228607, 10.3417084)": { lat: 5.5228607, lon: 10.3417084 },
        "bafoussam-mbouda (trunk 5.5255025, 10.3399366)": { lat: 5.5255025, lon: 10.3399366 },
        "bafoussam-bamegoum (trunk 5.5172489, 10.3590064)": { lat: 5.5172489, lon: 10.3590064 },
        "bafoussam-mbouda (trunk 5.5202847, 10.3481952)": { lat: 5.5202847, lon: 10.3481952 },
        "axe sacta (bafoussam-foumban) (trunk 5.4841697, 10.4764758)": { lat: 5.4841697, lon: 10.4764758 },
        "entree lycee de batoucop": { lat: 5.4822746, lon: 10.4777163 },
        "axe encient depot brasserie (bafoussam-foumban) (trunk 5.4825079, 10.4432834)": { lat: 5.4825079, lon: 10.4432834 },
        "carr tpo(bafoussam-foumban) (trunk 5.4820340, 10.4442818)": { lat: 5.4820340, lon: 10.4442818 },
        "bafoussam-foumban (trunk 5.4814906, 10.4454366)": { lat: 5.4814906, lon: 10.4454366 },
        "rue saint-charles (tertiary 5.4882159, 10.4464320)": { lat: 5.4882159, lon: 10.4464320 },
        "rue tougang village": { lat: 5.5084261, lon: 10.4593742 },
        "sotuocam (bafoussam-foumba)": { lat: 5.4806056, lon: 10.4544200 },
        "laborex (bafoussam-foumban)": { lat: 5.4797319, lon: 10.4563297 },
        "dépot guinesse (bafoussam-foumba)": { lat: 5.4802832, lon: 10.4554224 },
        "axe famleng (bafoussam-foumba)": { lat: 5.4820416, lon: 10.4615411 },
        "axe banefo (bafoussam-foumban)": { lat: 5.4837625, lon: 10.4955142 },
        "axe coptchou (bafoussam-foumban) (trunk 5.4845992, 10.4357625)": { lat: 5.4845992, lon: 10.4357625 },
        "axe bigmop (bafoussam-foumban) (trunk 5.4840698, 10.4333820)": { lat: 5.4840698, lon: 10.4333820 },
        "axe bigmop (bafoussam-foumban) (trunk 5.4837387, 10.4323727)": { lat: 5.4837387, lon: 10.4323727 },
        "rue ecole de tchitchap (tertiary 5.4854602, 10.4325110)": { lat: 5.4854602, lon: 10.4325110 },
        "rue ecole de formation lafofani": { lat: 5.4887419, lon: 10.4325344 },
        "rue magnetoscope hotel": { lat: 5.4866755, lon: 10.4325103 },
        "axe oilibya (trunk 5.4832234, 10.4310913)": { lat: 5.4832234, lon: 10.4310913 },
        "axe total (bafoussam-foumban) (trunk 5.4821886, 10.4285746)": { lat: 5.4821886, lon: 10.4285746 },
        "entree group 3": { lat: 5.4840197, lon: 10.4342906 },
        "axe qtier haoussa (bafoussam-foumban) (trunk 5.4838422, 10.4394573)": { lat: 5.4838422, lon: 10.4394573 },
        "boulevard de l'évêché (primary 5.4800765, 10.4453263)": { lat: 5.4800765, lon: 10.4453263 },
        "boulevard de l'évêché (primary 5.4774891, 10.4390844)": { lat: 5.4774891, lon: 10.4390844 },
        "boulevard de l'évêché (primary 5.4787507, 10.4412483)": { lat: 5.4787507, lon: 10.4412483 },
        "boulevard de l'évêché (primary 5.4766597, 10.4386907)": { lat: 5.4766597, lon: 10.4386907 },
        "route du 1er carrefour évêché (tertiary 5.4724078, 10.4334297)": { lat: 5.4724078, lon: 10.4334297 },
        "boulevard de l'évêché (primary 5.4707908, 10.4324295)": { lat: 5.4707908, lon: 10.4324295 },
        "boulevard de l'évêché (primary 5.4701420, 10.4309915)": { lat: 5.4701420, lon: 10.4309915 },
        "boulevard de l'évêché (primary 5.4665056, 10.4281756)": { lat: 5.4665056, lon: 10.4281756 },
        "carrefour le maire (trunk 5.4632490, 10.4260084)": { lat: 5.4632490, lon: 10.4260084 },
        "axe gare routiere (trunk 5.4553502, 10.4271899)": { lat: 5.4553502, lon: 10.4271899 },
        "axe (co.bie.baf) (trunk 5.4516333, 10.4261991)": { lat: 5.4516333, lon: 10.4261991 },
        "axe (co.bie.baf) (trunk 5.4491998, 10.4252586)": { lat: 5.4491998, lon: 10.4252586 },
        "axe bansoa voyage (trunk 5.4460705, 10.4224942)": { lat: 5.4460705, lon: 10.4224942 },
        "axe binam voyage (trunk 5.4472256, 10.4240181)": { lat: 5.4472256, lon: 10.4240181 },
        "axe centre climatique de bandjoun": { lat: 5.4233815, lon: 10.4253998 },
        "axe tradex": { lat: 5.4262393, lon: 10.4228563 },
        "rue paroisse sacré-coeur ndiengdam": { lat: 5.4587948, lon: 10.4292581 },
        "rue hôpital de la police": { lat: 5.4580869, lon: 10.4310237 },
        "rue maison religieuse bethanie": { lat: 5.4568900, lon: 10.4332224 },
        "rue cabinet de soins agapé": { lat: 5.4563226, lon: 10.4347573 },
        "rue mairie de bafoussam 1 (tertiary 5.4573399, 10.4368300)": { lat: 5.4573399, lon: 10.4368300 },
        "rue mairie de bafoussam 1 (tertiary 5.4567492, 10.4358497)": { lat: 5.4567492, lon: 10.4358497 },
        "rue ecole primaire de bafoussam 1": { lat: 5.4581262, lon: 10.4379101 },
        "rue express union ndiengdam": { lat: 5.4592603, lon: 10.4391848 },
        "nouvelle route eveche": { lat: 5.4764344, lon: 10.4322488 },
        "route du 1er carrefour évêché (tertiary 5.4745828, 10.4330896)": { lat: 5.4745828, lon: 10.4330896 },
        "expresse union (nouvelle route eveche)": { lat: 5.4770562, lon: 10.4325633 },
        "école catholique saint-paul (tertiary 5.4776756, 10.4334270)": { lat: 5.4776756, lon: 10.4334270 },
        "axe bingo baptist hospital (nouvelle route eveche) (tertiary 5.4781532, 10.4348015)": { lat: 5.4781532, lon: 10.4348015 },
        "axe bingo baptist hospital (nouvelle route eveche) (tertiary 5.4783975, 10.4366301)": { lat: 5.4783975, lon: 10.4366301 },
        "route du 1er carrefour évêché (tertiary 5.4732415, 10.4334665)": { lat: 5.4732415, lon: 10.4334665 },
        "route du 1er carrefour évêché (tertiary 5.4718037, 10.4333270)": { lat: 5.4718037, lon: 10.4333270 },
        "tournant derrière le stade (tertiary 5.4745488, 10.4305254)": { lat: 5.4745488, lon: 10.4305254 },
        "rue ecole primaire groupe a1/a2/b": { lat: 5.4831020, lon: 10.4347500 },
        "rue andré wouking": { lat: 5.5038989, lon: 10.3999899 },
        "boulevard du renouveau (trunk 5.4951953, 10.3952079)": { lat: 5.4951953, lon: 10.3952079 },
        "route du collège bilingue la reussite maak paulo (tertiary 5.4962686, 10.3939841)": { lat: 5.4962686, lon: 10.3939841 },
        "entree nouvelle brigade de bamendzi": { lat: 5.4728958, lon: 10.4369472 },
        "rue de l'espace pour la santé (tertiary 5.4718317, 10.4407065)": { lat: 5.4718317, lon: 10.4407065 },
        "rue de l'école publique maternelle": { lat: 5.4737910, lon: 10.4416502 },
        "rue de la cathédrale": { lat: 5.4767948, lon: 10.4414358 },
        "avenue wanko (trunk 5.4773251, 10.4177117)": { lat: 5.4773251, lon: 10.4177117 },
        "route bandjoun - kouekong": { lat: 5.4572517, lon: 10.4973702 },
        "boulevard de l'évêché (primary 5.4713438, 10.4331932)": { lat: 5.4713438, lon: 10.4331932 },
        "boulevard de l'évêché (primary 5.4740221, 10.4359973)": { lat: 5.4740221, lon: 10.4359973 },
        "boulevard de l'évêché (primary 5.4766944, 10.4386214)": { lat: 5.4766944, lon: 10.4386214 },
        "boulevard de l'évêché (primary 5.4776069, 10.4390886)": { lat: 5.4776069, lon: 10.4390886 },
        "boulevard de l'évêché (primary 5.4788899, 10.4412758)": { lat: 5.4788899, lon: 10.4412758 },
        "boulevard de l'évêché (primary 5.4801390, 10.4452741)": { lat: 5.4801390, lon: 10.4452741 },
        "axe total (bafoussam-foumban) (trunk 5.4822645, 10.4285659)": { lat: 5.4822645, lon: 10.4285659 },
        "axe oilibya (trunk 5.4832904, 10.4310643)": { lat: 5.4832904, lon: 10.4310643 },
        "axe bigmop (bafoussam-foumban) (trunk 5.4838038, 10.4323530)": { lat: 5.4838038, lon: 10.4323530 },
        "axe bigmop (bafoussam-foumban) (trunk 5.4841397, 10.4333707)": { lat: 5.4841397, lon: 10.4333707 },
        "axe coptchou (bafoussam-foumban) (trunk 5.4846714, 10.4357623)": { lat: 5.4846714, lon: 10.4357623 },
        "axe qtier haoussa (bafoussam-foumban) (trunk 5.4839147, 10.4394705)": { lat: 5.4839147, lon: 10.4394705 },
        "axe encient depot brasserie (bafoussam-foumban) (trunk 5.4825743, 10.4433436)": { lat: 5.4825743, lon: 10.4433436 },
        "carr tpo(bafoussam-foumban) (trunk 5.4821076, 10.4443209)": { lat: 5.4821076, lon: 10.4443209 },
        "bafoussam-foumban (trunk 5.4815685, 10.4454601)": { lat: 5.4815685, lon: 10.4454601 },
        "bafoussam-foumban (trunk 5.4803306, 10.4480023)": { lat: 5.4803306, lon: 10.4480023 },
        "montée de famla (tertiary 5.4690012, 10.4225637)": { lat: 5.4690012, lon: 10.4225637 },
        "montée de famla (tertiary 5.4690430, 10.4225315)": { lat: 5.4690430, lon: 10.4225315 },
        "carrefour le maire (trunk 5.4634607, 10.4256082)": { lat: 5.4634607, lon: 10.4256082 },
        "boulevard pachong adolphe (trunk 5.4697920, 10.4213190)": { lat: 5.4697920, lon: 10.4213190 },
        "route du collège bilingue la reussite maak paulo (tertiary 5.4950735, 10.3928622)": { lat: 5.4950735, lon: 10.3928622 },
        "rue saint-pierre damien (tertiary 5.5073815, 10.3936565)": { lat: 5.5073815, lon: 10.3936565 },
        "rue du marché b (tertiary 5.4863551, 10.4091110)": { lat: 5.4863551, lon: 10.4091110 },
        "avenue de l'hôtel élysée (tertiary 5.4844307, 10.4136944)": { lat: 5.4844307, lon: 10.4136944 },
        "boulevard du renouveau (trunk 5.4918118, 10.3980695)": { lat: 5.4918118, lon: 10.3980695 },
        "rue tennis club de bafoussam (tertiary 5.4737533, 10.4195559)": { lat: 5.4737533, lon: 10.4195559 },
        "route stade omnisport de bafoussam (tertiary 5.4699122, 10.4075142)": { lat: 5.4699122, lon: 10.4075142 },
        "avenue wanko (trunk 5.4757699, 10.4187317)": { lat: 5.4757699, lon: 10.4187317 },
        "avenue wanko (trunk 5.4757780, 10.4187456)": { lat: 5.4757780, lon: 10.4187456 },
        "avenue wanko (trunk 5.4748216, 10.4193540)": { lat: 5.4748216, lon: 10.4193540 },
        "avenue wanko (trunk 5.4764973, 10.4182333)": { lat: 5.4764973, lon: 10.4182333 },
        "avenue du 20 mai (secondary 5.4713766, 10.4193521)": { lat: 5.4713766, lon: 10.4193521 },
        "avenue du 20 mai (secondary 5.4713232, 10.4193843)": { lat: 5.4713232, lon: 10.4193843 },
        "avenue wanko (trunk 5.4773217, 10.4176520)": { lat: 5.4773217, lon: 10.4176520 },
        "axe bansoa voyage (trunk 5.4444466, 10.4206689)": { lat: 5.4444466, lon: 10.4206689 },
        "axe bansoa voyage (trunk 5.4447918, 10.4209140)": { lat: 5.4447918, lon: 10.4209140 },
        "axe famleng(bafoussam-foumba) (trunk 5.4864467, 10.4658582)": { lat: 5.4864467, lon: 10.4658582 },
        "axe famleng(bafoussam-foumba) (trunk 5.4858509, 10.4637016)": { lat: 5.4858509, lon: 10.4637016 },
        "pont pacdu": { lat: 5.4916155, lon: 10.3958466 },
        "route du lycée bilingue de gouache (tertiary 5.4826596, 10.4097880)": { lat: 5.4826596, lon: 10.4097880 },
        "route du lycée bilingue de gouache (tertiary 5.4824835, 10.4094785)": { lat: 5.4824835, lon: 10.4094785 },
        "carrefour bamougoum": { lat: 5.5243400, lon: 10.3409419 },
        "axe ecole publique de ndiendam i (trunk 5.4586268, 10.4279350)": { lat: 5.4586268, lon: 10.4279350 },
        "axe gare routiere (trunk 5.4553371, 10.4272650)": { lat: 5.4553371, lon: 10.4272650 },
        "axe (co.bie.baf) (trunk 5.4516071, 10.4262620)": { lat: 5.4516071, lon: 10.4262620 },
        "axe (co.bie.baf) (trunk 5.4491684, 10.4253281)": { lat: 5.4491684, lon: 10.4253281 },
        "axe binam voyage (trunk 5.4471780, 10.4240732)": { lat: 5.4471780, lon: 10.4240732 },
        "axe bansoa voyage (trunk 5.4460396, 10.4225127)": { lat: 5.4460396, lon: 10.4225127 },
        "axe bansoa voyage (trunk 5.4451933, 10.4213101)": { lat: 5.4451933, lon: 10.4213101 },
        "bafoussam-bamegoum (trunk 5.5160064, 10.3634949)": { lat: 5.5160064, lon: 10.3634949 },
        "raccourci vers les carrefour eveche": { lat: 5.4496945, lon: 10.4410372 },
        "route stade omnisport de bafoussam (tertiary 5.4693385, 10.4043169)": { lat: 5.4693385, lon: 10.4043169 },
        "route stade omnisport de bafoussam (tertiary 5.4692637, 10.4043621)": { lat: 5.4692637, lon: 10.4043621 },
        "rue du marché b (tertiary 5.4864840, 10.4092651)": { lat: 5.4864840, lon: 10.4092651 },
        "avenue du 20 mai (secondary 5.4584653, 10.4074066)": { lat: 5.4584653, lon: 10.4074066 },
        "avenue du 20 mai (secondary 5.4617078, 10.4071501)": { lat: 5.4617078, lon: 10.4071501 },
        "axe centre de visite technique": { lat: 5.4399824, lon: 10.4198934 },
        // --- COURS D’EAU, RIVIÈRES ET PLANS D’EAU (22 lieux) ---
        "mlem (river 5.4434140, 10.4205803)": { lat: 5.4434140, lon: 10.4205803 },
        "mifi sud (river 5.4015800, 10.3878009)": { lat: 5.4015800, lon: 10.3878009 },
        "mifi sud (river 5.4955022, 10.3608916)": { lat: 5.4955022, lon: 10.3608916 },
        "tchomfé (river 5.4591582, 10.4718884)": { lat: 5.4591582, lon: 10.4718884 },
        "foumbot": { lat: 5.4515655, lon: 10.5019926 },
        "mabé": { lat: 5.4635254, lon: 10.3522577 },
        "tchounkièt": { lat: 5.4324515, lon: 10.3505298 },
        "meteu": { lat: 5.5065963, lon: 10.3859369 },
        "sa' kwop": { lat: 5.4221382, lon: 10.4098893 },
        "toungwèn (river 5.4556810, 10.4663651)": { lat: 5.4556810, lon: 10.4663651 },
        "che demobinjum": { lat: 5.4195542, lon: 10.4750989 },
        "lac de baleng": { lat: 5.5503272, lon: 10.4212672 },
        "toungwèn (river 5.4526029, 10.4806884)": { lat: 5.4526029, lon: 10.4806884 },
        "toungwèn (river 5.4511701, 10.4786074)": { lat: 5.4511701, lon: 10.4786074 },
        "tchomfé (river 5.4540882, 10.4823333)": { lat: 5.4540882, lon: 10.4823333 },
        "tchomfé (river 5.4541919, 10.4821168)": { lat: 5.4541919, lon: 10.4821168 },
        "toungwèn (river 5.4511673, 10.4787804)": { lat: 5.4511673, lon: 10.4787804 },
        "mlem (river 5.4162983, 10.4353834)": { lat: 5.4162983, lon: 10.4353834 },
        "mlem (river 5.4514459, 10.3950764)": { lat: 5.4514459, lon: 10.3950764 },
        "mifi sud (river 5.4272725, 10.3806035)": { lat: 5.4272725, lon: 10.3806035 },
        "mifi sud (river 5.4257670, 10.3949745)": { lat: 5.4257670, lon: 10.3949745 },
        "mifi sud (river 5.4407484, 10.3954477)": { lat: 5.4407484, lon: 10.3954477 },
        // --- SÉCURITÉ, POLICE, SECOURS ET DÉFENSE CIVILE (21 lieux) ---
        "nouvelle brigade de bamendzi": { lat: 5.4736688, lon: 10.4365839 },
        "brigade de djeleng 5": { lat: 5.4785521, lon: 10.4144478 },
        "brigarde de ndiengdam": { lat: 5.4584516, lon: 10.4309059 },
        "camp militaire": { lat: 5.4990896, lon: 10.3819080 },
        "comisariat central aux renseignements généraux de la mifi": { lat: 5.4741150, lon: 10.4185663 },
        "commissariat de l'emi-immigration": { lat: 5.4710801, lon: 10.4207819 },
        "commissariat du 1er arrondissement": { lat: 5.4722320, lon: 10.4226192 },
        "direction générale de la sureté nationale de l'ouest": { lat: 5.4742705, lon: 10.4194030 },
        "gendarmerie nationale brigade terre": { lat: 5.4732828, lon: 10.4212280 },
        "gendarmerie nationale brigade de recherche": { lat: 5.4729412, lon: 10.4214751 },
        "gendarmerie nationale légion de l'ouest": { lat: 5.4727398, lon: 10.4220092 },
        "police judiciaire": { lat: 5.4753174, lon: 10.4204000 },
        "commisariat du 2éme": { lat: 5.4837112, lon: 10.4389221 },
        "gmi police": { lat: 5.4568148, lon: 10.4311616 },
        "prison centrale de bafoussam": { lat: 5.4725780, lon: 10.4100256 },
        "camp de gendamerie": { lat: 5.4708997, lon: 10.4098044 },
        "commissariat du 3e arrondissement": { lat: 5.4936918, lon: 10.4013342 },
        "brigade de lafe": { lat: 5.5081224, lon: 10.4018009 },
        "dortoir et garage militaire": { lat: 5.5022140, lon: 10.3984455 },
        "commissariat de 2e arrondissement": { lat: 5.4839429, lon: 10.4385956 },
        "groupement de sapeurs-pompiers": { lat: 5.4979795, lon: 10.3963521 },
        // --- ADMINISTRATIONS ET SERVICES PUBLICS (59 lieux) ---
        "socam": { lat: 5.4664354, lon: 10.4232813 },
        "seca secrétariat à l'éducation catholique": { lat: 5.4743348, lon: 10.4329393 },
        "services évêché": { lat: 5.4747452, lon: 10.4327409 },
        "aes sonel": { lat: 5.4809937, lon: 10.4266636 },
        "caisse nationale de prévoyance sociale": { lat: 5.4671554, lon: 10.4174502 },
        "direction régonale minee": { lat: 5.4795341, lon: 10.4223145 },
        "camerounaise des eaux": { lat: 5.4823085, lon: 10.4281016 },
        "centre départemental des impôts": { lat: 5.4771771, lon: 10.4194837 },
        "recette municipale de bafoussam 1er": { lat: 5.4625509, lon: 10.4274846 },
        "dd mindaf": { lat: 5.4828769, lon: 10.4120692 },
        "sous-préfecture de bafoussam ii": { lat: 5.5047170, lon: 10.3981737 },
        "mairie de bafoussam ii": { lat: 5.5060169, lon: 10.4000273 },
        "dr minsante": { lat: 5.4886177, lon: 10.4093939 },
        "mairie de bafoussam iii": { lat: 5.5108436, lon: 10.3709568 },
        "armp": { lat: 5.4744632, lon: 10.4199723 },
        "agence departementale d'elecam": { lat: 5.4701504, lon: 10.4176551 },
        "agence régionale fond national de l'emploi": { lat: 5.4759179, lon: 10.4171402 },
        "direction régionale minefop": { lat: 5.4754710, lon: 10.4163248 },
        "direction régionale mintss": { lat: 5.4743386, lon: 10.4160701 },
        "direction departementale d'elecam": { lat: 5.4710701, lon: 10.4225248 },
        "direction régionale de l'ouest et du nord-ouest eneo": { lat: 5.4750486, lon: 10.4189127 },
        "direction regionale du minefop (piassi)": { lat: 5.4698956, lon: 10.4195489 },
        "direction regionale du minhdu": { lat: 5.4698632, lon: 10.4194895 },
        "direction régionale du minproff": { lat: 5.4698789, lon: 10.4195191 },
        "direction régionale du mintour": { lat: 5.4738703, lon: 10.4187268 },
        "direction régonale minfof": { lat: 5.4743483, lon: 10.4175935 },
        "driection régionale de la chambre de commerce d'industrie des mines et de l'artisanat": { lat: 5.4759559, lon: 10.4187985 },
        "délégation régionale de l'enseignement secondaire": { lat: 5.4706113, lon: 10.4137610 },
        "délégation régionale de l'ouest": { lat: 5.4690867, lon: 10.4228860 },
        "feicom": { lat: 5.4732839, lon: 10.4182637 },
        "communauté urbaine de bafoussam": { lat: 5.4724616, lon: 10.4190440 },
        "minacult": { lat: 5.4747321, lon: 10.4185322 },
        "minader": { lat: 5.4750007, lon: 10.4181447 },
        "minepia": { lat: 5.4749403, lon: 10.4182244 },
        "minjustice": { lat: 5.4748861, lon: 10.4182977 },
        "minmesa": { lat: 5.4748226, lon: 10.4186538 },
        "minmidt": { lat: 5.4746004, lon: 10.4184210 },
        "minsep": { lat: 5.4748085, lon: 10.4183975 },
        "ministère des finances dgt": { lat: 5.4754218, lon: 10.4162603 },
        "palais de justice (courthouse 5.4738718, 10.4206120)": { lat: 5.4738718, lon: 10.4206120 },
        "services du gouverneur": { lat: 5.4730961, lon: 10.4175226 },
        "dr elecam": { lat: 5.4763019, lon: 10.4213283 },
        "bureau de poste de djemoun": { lat: 5.4809873, lon: 10.4256179 },
        "direction départementale minepdep": { lat: 5.4804138, lon: 10.4244160 },
        "direction départementale mintransport": { lat: 5.4803884, lon: 10.4243285 },
        "direction régionale minepdep": { lat: 5.4803658, lon: 10.4242507 },
        "chefferie de badiembou-medjo": { lat: 5.4281954, lon: 10.4482965 },
        "mairie de de bafoussam 1": { lat: 5.4569324, lon: 10.4367390 },
        "direction générale de la douane secteur ouest": { lat: 5.4745672, lon: 10.4152043 },
        "direction régionale du ministère de la recherche scientifique et de l'inovation": { lat: 5.4698935, lon: 10.4120631 },
        "direction régionale du pndp": { lat: 5.4692721, lon: 10.4141889 },
        "direction régionale du minfop": { lat: 5.4695439, lon: 10.4124599 },
        "palais de justice (courthouse 5.4738423, 10.4206098)": { lat: 5.4738423, lon: 10.4206098 },
        "tribunal administratif": { lat: 5.4709629, lon: 10.4150680 },
        "dd minader": { lat: 5.4700105, lon: 10.4114775 },
        "dr mintp": { lat: 5.4648135, lon: 10.4071861 },
        "bur transport": { lat: 5.4672029, lon: 10.4021833 },
        "hôtel des finances": { lat: 5.4707851, lon: 10.4193442 },
        "conseil régional de l'ouest": { lat: 5.4673921, lon: 10.4059979 },
        // --- BANQUES ET SERVICES FINANCIERS (37 lieux) ---
        "express union (bank 5.4663837, 10.4232968)": { lat: 5.4663837, lon: 10.4232968 },
        "express union (bank 5.4769828, 10.4338933)": { lat: 5.4769828, lon: 10.4338933 },
        "scb cameroun": { lat: 5.4797845, lon: 10.4193077 },
        "sgbc": { lat: 5.4791701, lon: 10.4190649 },
        "muffa cameroun": { lat: 5.4773458, lon: 10.4179332 },
        "banque ecobank": { lat: 5.4775307, lon: 10.4170419 },
        "first trust": { lat: 5.4799439, lon: 10.4210121 },
        "cofeci": { lat: 5.4798904, lon: 10.4206482 },
        "express union ndienddam 1": { lat: 5.4590678, lon: 10.4387104 },
        "cbc banque": { lat: 5.4776477, lon: 10.4168547 },
        "final house": { lat: 5.4794396, lon: 10.4213984 },
        "direction régionale fodec": { lat: 5.4795492, lon: 10.4225005 },
        "direction régoionale acep": { lat: 5.4796065, lon: 10.4228541 },
        "scecoc": { lat: 5.4791194, lon: 10.4204470 },
        "rural invest credit": { lat: 5.4677922, lon: 10.4231756 },
        "ccpc finance": { lat: 5.4774307, lon: 10.4193047 },
        "afriland first bank": { lat: 5.4786810, lon: 10.4191000 },
        "express union haoussa": { lat: 5.4833130, lon: 10.4409036 },
        "express exchange (bank 5.4587505, 10.4282621)": { lat: 5.4587505, lon: 10.4282621 },
        "uba": { lat: 5.4816736, lon: 10.4128532 },
        "express union (bank 5.4789729, 10.4148924)": { lat: 5.4789729, lon: 10.4148924 },
        "ubc océanic": { lat: 5.4792102, lon: 10.4146214 },
        "bicec": { lat: 5.4747704, lon: 10.4196456 },
        "community credit company": { lat: 5.4742728, lon: 10.4200945 },
        "banque atlantique": { lat: 5.4754960, lon: 10.4185708 },
        "express union (bank 5.4699069, 10.4212299)": { lat: 5.4699069, lon: 10.4212299 },
        "express exchange (bank 5.4749222, 10.4195327)": { lat: 5.4749222, lon: 10.4195327 },
        "cca": { lat: 5.4764559, lon: 10.4184513 },
        "express union ndiengso": { lat: 5.4526453, lon: 10.4268693 },
        "express union socada": { lat: 5.4661157, lon: 10.4093092 },
        "m c²": { lat: 5.4464427, lon: 10.4236588 },
        "express union (bank 5.4757037, 10.4189794)": { lat: 5.4757037, lon: 10.4189794 },
        "beneficial life": { lat: 5.4800637, lon: 10.4220935 },
        "comeci": { lat: 5.4793990, lon: 10.4203834 },
        "express union (bank 5.4810606, 10.4257407)": { lat: 5.4810606, lon: 10.4257407 },
        "expresse union eveché": { lat: 5.4772496, lon: 10.4327418 },
        "beac agence régional de l'ouest": { lat: 5.4713722, lon: 10.4182879 },
        // --- ZONES INDUSTRIELLES, ENTREPRISES ET SITES DE PRODUCTION (33 lieux) ---
        "proleg sa": { lat: 5.4253509, lon: 10.4284822 },
        "bafoussam dépot pétrolier": { lat: 5.4890981, lon: 10.4403837 },
        "société anonyme des brasseries du cameroun": { lat: 5.4602572, lon: 10.4068129 },
        "caplami": { lat: 5.4676093, lon: 10.4105318 },
        "abattoir municipal": { lat: 5.4662983, lon: 10.4087862 },
        "brasseries du cameroun": { lat: 5.4619927, lon: 10.4079274 },
        "belgocam": { lat: 5.4783332, lon: 10.4199876 },
        "camlait": { lat: 5.4715014, lon: 10.4226386 },
        "camwater (lieu 5.4684455, 10.4220528)": { lat: 5.4684455, lon: 10.4220528 },
        "complexe avicole mvog-betsi": { lat: 5.4809067, lon: 10.4264985 },
        "soticam": { lat: 5.4762352, lon: 10.4213504 },
        "sotuocam": { lat: 5.4799317, lon: 10.4543790 },
        "sté des provenderies du cameroun": { lat: 5.4790346, lon: 10.4584388 },
        "uccao": { lat: 5.4760078, lon: 10.4182562 },
        "mélangeur (lieu 5.4872369, 10.4670905)": { lat: 5.4872369, lon: 10.4670905 },
        "mélangeur (lieu 5.4860769, 10.4668824)": { lat: 5.4860769, lon: 10.4668824 },
        "savonerie giraphe": { lat: 5.4853045, lon: 10.4638667 },
        "mélangeur (lieu 5.4845022, 10.4743412)": { lat: 5.4845022, lon: 10.4743412 },
        "mélangeur (lieu 5.4838970, 10.4725818)": { lat: 5.4838970, lon: 10.4725818 },
        "mélangeur (lieu 5.4834976, 10.4752841)": { lat: 5.4834976, lon: 10.4752841 },
        "sacta": { lat: 5.4816717, lon: 10.4821087 },
        "soc": { lat: 5.4580610, lon: 10.4054236 },
        "union centrale des coopératives agricoles de l’ouest": { lat: 5.4544000, lon: 10.4017411 },
        "matgenie": { lat: 5.4654864, lon: 10.4064761 },
        "garage mintp": { lat: 5.4646796, lon: 10.4046659 },
        "savonnerie scs": { lat: 5.4938359, lon: 10.3855360 },
        "ancienne savonnerie": { lat: 5.4801382, lon: 10.4438220 },
        "usine eneo": { lat: 5.5087808, lon: 10.3748636 },
        "ancienne dépôt brasserie": { lat: 5.4824448, lon: 10.4419904 },
        "décharge de banefo": { lat: 5.4835505, lon: 10.4962590 },
        "laborex-cameroun": { lat: 5.4795525, lon: 10.4574531 },
        "camwater (industrial 5.4529273, 10.4029030)": { lat: 5.4529273, lon: 10.4029030 },
        "centrale thermique de bafoussam": { lat: 5.4418624, lon: 10.3911207 },
        // --- CIMETIÈRES ET LIEUX FUNÉRAIRES (1 lieux) ---
        "cimetière catholique de bafoussam": { lat: 5.4905404, lon: 10.4067356 },
        // --- ENTREPRISES, BUREAUX ET SERVICES PROFESSIONNELS (1 lieux) ---
        "hitech multiservices": { lat: 5.4843802, lon: 10.4134209 },
        // --- LIEUX DE CULTE ET ÉDIFICES RELIGIEUX (70 lieux) ---
        "eec ndiengdam": { lat: 5.4592744, lon: 10.4373350 },
        "petite mosquée (place_of_worship 5.4838287, 10.4395383)": { lat: 5.4838287, lon: 10.4395383 },
        "église presbytérienne": { lat: 5.4911854, lon: 10.4328247 },
        "procure des missions": { lat: 5.4891846, lon: 10.4072063 },
        "paroisse saint fidèle de tyo": { lat: 5.5007958, lon: 10.4054465 },
        "paroisse saint albert le grand de tamdja": { lat: 5.4691527, lon: 10.4196793 },
        "paroisse st damien de lafe": { lat: 5.5068337, lon: 10.3960559 },
        "presbytère gouache": { lat: 5.4881070, lon: 10.3928445 },
        "mission catholique st charles de tougang": { lat: 5.4885081, lon: 10.4462834 },
        "compagnie de jésus (jésuites)": { lat: 5.5174497, lon: 10.3609038 },
        "chantier cathédrale de bafoussam": { lat: 5.4743479, lon: 10.4425706 },
        "paroisse christ-roi de mbouo (place_of_worship 5.4242592, 10.4311002)": { lat: 5.4242592, lon: 10.4311002 },
        "paroisse marie reine des apôtres kamkop": { lat: 5.4971054, lon: 10.3882606 },
        "église evangélique du cameroun (place_of_worship 5.4669087, 10.4186256)": { lat: 5.4669087, lon: 10.4186256 },
        "cathedrale st joseph de baleng": { lat: 5.4885657, lon: 10.4074788 },
        "église évangélique du plateau": { lat: 5.4819843, lon: 10.4215085 },
        "paroisse st bonifasse de kynengo": { lat: 5.4556468, lon: 10.4164289 },
        "paroisse saint barnabe": { lat: 5.4693987, lon: 10.4028614 },
        "église adventiste du 7ème jour": { lat: 5.4686589, lon: 10.4121361 },
        "église évangelique du cameroun (place_of_worship 5.4745393, 10.4312887)": { lat: 5.4745393, lon: 10.4312887 },
        "royaume des témoins de jehova": { lat: 5.4593033, lon: 10.4166316 },
        "la vraie eglise de dieu du cameroun": { lat: 5.4589645, lon: 10.4227452 },
        "maison du curé": { lat: 5.4819528, lon: 10.4486297 },
        "paroisse eec de toungang": { lat: 5.4918780, lon: 10.4197830 },
        "paroisse saint patrick maetur": { lat: 5.4982926, lon: 10.4319333 },
        "eec paroise de kamkop centre": { lat: 5.5005994, lon: 10.3861551 },
        "paroisse christ-roi de mbouo (place_of_worship 5.4243137, 10.4311402)": { lat: 5.4243137, lon: 10.4311402 },
        "paroisse saint philippe de bameka": { lat: 5.4316724, lon: 10.3625058 },
        "maison religieuse bethanie": { lat: 5.4569361, lon: 10.4324719 },
        "diosece de bafoussam": { lat: 5.4777727, lon: 10.4485905 },
        "procure saint trinite de toungang": { lat: 5.4879719, lon: 10.4199733 },
        "paroisse saint trinite de toungang": { lat: 5.4883391, lon: 10.4199663 },
        "presbyterian church": { lat: 5.4572719, lon: 10.4233237 },
        "mosquee de banengo": { lat: 5.4662964, lon: 10.4163249 },
        "église evangélique du cameroun (place_of_worship 5.4557716, 10.4133635)": { lat: 5.4557716, lon: 10.4133635 },
        "église ecc de bamengo": { lat: 5.4563157, lon: 10.4132545 },
        "église evangelique de toket": { lat: 5.4659717, lon: 10.3989595 },
        "église evangelique du cameroun": { lat: 5.4575592, lon: 10.4367621 },
        "église évangelique du cameroun (place_of_worship 5.4384471, 10.4508897)": { lat: 5.4384471, lon: 10.4508897 },
        "foyer eec": { lat: 5.4582130, lon: 10.4369201 },
        "paroisse st pierre de badiembou": { lat: 5.4481897, lon: 10.4466846 },
        "paroisse ecc de tchitchap": { lat: 5.4848089, lon: 10.4328464 },
        "paroisse jean paul ii des brasseries": { lat: 5.4599421, lon: 10.4117522 },
        "paroisse mont carmel": { lat: 5.4541566, lon: 10.4218270 },
        "convention baptiste de cameroun": { lat: 5.4778231, lon: 10.4347625 },
        "église apostholique du cameroun": { lat: 5.4707107, lon: 10.4299916 },
        "église de célébration allegresse matinale": { lat: 5.4759702, lon: 10.4213818 },
        "mission du plein evangile (place_of_worship 5.4713838, 10.4396108)": { lat: 5.4713838, lon: 10.4396108 },
        "mission du plein evangile (place_of_worship 5.4701490, 10.4314910)": { lat: 5.4701490, lon: 10.4314910 },
        "mosquée du stade": { lat: 5.4721688, lon: 10.4257325 },
        "paroisse saint-paul": { lat: 5.4767746, lon: 10.4342243 },
        "royaume des temoins de jehovah": { lat: 5.4704706, lon: 10.4323895 },
        "église apostolique du cameroun": { lat: 5.4834122, lon: 10.4361190 },
        "église évangelique du cameroun (place_of_worship 5.4835500, 10.4459821)": { lat: 5.4835500, lon: 10.4459821 },
        "minner's chapel": { lat: 5.4752015, lon: 10.4155963 },
        "mosquée centrale de bafoussam": { lat: 5.4845450, lon: 10.4386030 },
        "paroisse st jean bosco de l'aumonerie": { lat: 5.4765217, lon: 10.4156019 },
        "petite mosquée (place_of_worship 5.4850284, 10.4369800)": { lat: 5.4850284, lon: 10.4369800 },
        "tabernacle de la voix du 7éme ange": { lat: 5.4769632, lon: 10.4402547 },
        "worldwide mission of cameroon": { lat: 5.4823782, lon: 10.4309998 },
        "saint françois xavier de koptchou": { lat: 5.4854881, lon: 10.4358030 },
        "église catholique st jean baptiste": { lat: 5.4819350, lon: 10.4482841 },
        "église évangelique du cameroun (place_of_worship 5.4740001, 10.4651019)": { lat: 5.4740001, lon: 10.4651019 },
        "église presbytérienne du cameroun": { lat: 5.4860488, lon: 10.4617545 },
        "la vrai eglise de dieu du cameroun": { lat: 5.4831557, lon: 10.4764177 },
        "mission catholique de djingah": { lat: 5.4821512, lon: 10.4780568 },
        "mission du plein evangile (place_of_worship 5.4838354, 10.4747898)": { lat: 5.4838354, lon: 10.4747898 },
        "petite mosquée (place_of_worship 5.4814663, 10.4531928)": { lat: 5.4814663, lon: 10.4531928 },
        "union des eglises baptistes du cameroun": { lat: 5.4802036, lon: 10.4477313 },
        "église sacré-cœur de ndiandam": { lat: 5.4577831, lon: 10.4293198 },
    }
};
