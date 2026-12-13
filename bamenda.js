var configBamenda = {
    nom: "Bamenda",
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
    classificationEntreprises: {
        "municipal stadium": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Équipements sportifs et terrains de sport"
        },
        "centre de sport": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Équipements sportifs et terrains de sport"
        },
        "cs bayelle soccer field": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Équipements sportifs et terrains de sport"
        },
        "ntumazah hill": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Parcs, jardins et sites naturels de loisirs"
        },
        "bois ville": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Parcs, jardins et sites naturels de loisirs"
        },
        "Atugolah Synthetic Turf Stadium Bamenda I Cameroon": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Équipements sportifs et terrains de sport"
        },
        "Yong Sports Academy Complex Mile 5 Nkwen Bamenda Cameroon": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Équipements sportifs et terrains de sport"
        },
        "Abongphen Cave Kedjom Keku Cameroon": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Parcs, jardins et sites naturels de loisirs"
        },
        "Mankon Sacred Forest Bamenda Cameroon": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Parcs, jardins et sites naturels de loisirs"
        },
        "Bafut Ngemba Forest Reserve Santa Cameroon": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Parcs, jardins et sites naturels de loisirs"
        },
        "Sabga Escarpment Viewpoint Cameroon": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Loisirs, tourisme et attractions"
        },
        "Sananga Scenic Spot Bamenda Cameroon": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Loisirs, tourisme et attractions"
        },
        "vatican express": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "amour mezam company ltd": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "nkwen park": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "psalms 23": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "agence mondial express - motel": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "Guaranti Express Bus Station Food Market Road Bamenda Cameroon": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Gares routières et transport terrestre"
        },
        "Nso Boyz Express Mile 4 Nkwen Bamenda Cameroon": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "bamenda city main market": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "bamenda food market": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "market (santa)": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "mile 4 market": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "nkwen market": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "mr baker (boulangerie)": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "njeiforbi (boulangerie)": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "bonjour (supérette)": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "Mbachongwa Food Market Bamenda Cameroon": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "marche de mile 8 (muwatsu park)": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "samba market": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "njeiforbi supermarket bakery": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "keth shopping complex": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "E-Square Plaza Bamenda Cameroon": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "Khobey Business Center Bamenda Cameroon": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "COPIMAN Express Longrich Stockist Shopping Centre Bamenda Cameroon": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "Agroshopping Enterprise Bamenda Cameroon": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "Akumawah Shopping Center Bamenda Cameroon": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "marche de ntarinkon (site food market)": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "Mankon Livestock Market Bamenda Cameroon": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "oscar shop bamenda": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "menda shopping complex": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "kobi plaza building": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "tassa business center": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "new simplicity building": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "kenwood business center": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "911 mini supermarket": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "Amsterdam Shopping Center Bamenda Cameroon": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "Friendship Business Centre FBC Bamenda Cameroon": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "Roger GPS Shop Bamenda Cameroon": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "Mish Fashion Boutique Bamenda Cameroon": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "Mile 4 Subsidiary Market Bamenda Cameroon": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "Muwatsu Market Mile 8 Mankon Bamenda": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "Commercial Avenue Bamenda Cameroon": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "tarikum market strit": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "marche interne de vatican express": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "marche interne de guaranti express": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "marche interne de moghamo express": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "marche interne de mondial express": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "marche interne de nso boyz express": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "marche interne de symbol of unity express": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "Amour Mezam Express Market Bamenda Cameroon": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "Bamenda Regional Handicraft Village Mile 4 Nkwen": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "Bafut Central Market": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "prescafé": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Cafés, boulangeries et pâtisseries"
        },
        "bamenda handicraft cooperative restaurant": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "black & white snack bar": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Bars et établissements de nuit"
        },
        "new century": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "metropole restaurant": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "mother care cafe restaurant": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Cafés, boulangeries et pâtisseries"
        },
        "the place lounge": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Bars et établissements de nuit"
        },
        "skyline rooftop": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "la baleine snack bar": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Bars et établissements de nuit"
        },
        "ntarinkon": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "musang": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "mulang": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "bamendankwe": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "ntamulung": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "nitop": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "up station": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "akossia": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "akum": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "alatening": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "baba": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "bafreng": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "bafunge": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "balewa": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "balewa (2)": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "bambui": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "chomba": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "foya": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "mankon": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "mboutou": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "mbu": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "nkwen": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "nsongwa": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "bayele": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "ntasen": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "shum laka": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Alatakoh, Bamenda": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Upstation": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "mont lefo": {
            "categorie": "Nature et environnement",
            "sousCategorie": "Montagnes, collines et reliefs naturels"
        },
        "neshele mount": {
            "categorie": "Nature et environnement",
            "sousCategorie": "Montagnes, collines et reliefs naturels"
        },
        "north-west region governor's office": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "délégation minepat": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "bamenda iii townhall": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "bamenda urban council": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations territoriales et collectivités"
        },
        "Governor's Office Bamenda Cameroon": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Mezam Senior Divisional Officer Office Bamenda Cameroon": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Regional Delegation of Public Works MINTP Bamenda Cameroon": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Regional Delegation of Urban Development and Housing MINHDU Bamenda Cameroon": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Regional Delegation of Transport MINTRANSPORT Bamenda Cameroon": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "North West Regional Assembly Bamenda Cameroon": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Taxation Building DGI Bamenda Cameroon": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "North West Regional Delegation National Security Bamenda": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "MINJEC Regional Delegation North West Bamenda Cameroon": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Regional Delegation of Forestry and Wildlife MINFOF Bamenda Cameroon": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Regional Delegation of Tourism and Leisure MINTOUL Bamenda Cameroon": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Regional Delegation of Social Affairs MINAS Bamenda Cameroon": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Regional Delegation of Womens Empowerment and the Family MINPROFF Bamenda Cameroon": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Regional Delegation of Scientific Research and Innovation MINRESI Bamenda Cameroon": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "APME North West Branch Office Bamenda Cameroon": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "ELECAM North West Regional Delegation New Road GRA Bamenda Cameroon": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "ELECAM Mezam Divisional Agency Sonac Street Bamenda Cameroon": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "North West Customs Sector Sonac Street Bamenda Cameroon": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "MINADER Cooperatives Common Initiative Groups Registry Bamenda Cameroon": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "CDENO North West Development Fund Veterinary Junction Bamenda": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "islamic nursery and primary school": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "nursery primary school (musang)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "cbc school musang": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "école primaire privée st agnes": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "gratitude bilingual nursery and primary school": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Government Primary School Ngomgham Bamenda": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Alfred Saker Primary School Sonac Street Bamenda": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "government bilingual primary school bamenda": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "st michael's academy of science and arts (s.m.a.s.a) nkwen": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "government nursery school bamenda station": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "catholic school njimafor": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "cbc primary school mile 3 nkwen": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "government bilingual primary school old town": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "presbyterian school ntamulung": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "pledge bilingual nursery and primary school": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "st joseph primary school big mankon": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "providence kindergarten nursery and primary school": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "islamic nursery and primary school old town": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "government bilingual nursery and primary school mulang": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "educare bilingual nursery and primary school nkwen": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "all saints catholic bilingual nursery and primary school bayelle": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "star multipurpose nursery and primary school": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "saint agnes nursery and primary school": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "angels of bethany bilingual nursery and primary school abangoh": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "standard bilingual nursery and primary school": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Full Gospel Bible Institute Full Gospel Hill Bamenda": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "express union (près de mile 2 junction)": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "express union (près de t-junction)": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "afriland first bank": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "scb cameroun": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "ubc": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "ecobank": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "nfc bank": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "bicec": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "UBA-Commerce Bamenda Cameroon": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "UBA Bank Bamenda Cameroon": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "General Bank of Cameroon Bamenda Commercial Avenue": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "Union Bank of Cameroon Commercial Avenue Bamenda": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "Banque Atlantique Bamenda Commercial Avenue": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "monument aux morts": {
            "categorie": "Médias, culture et communication",
            "sousCategorie": "Patrimoine, monuments et sites historiques"
        },
        "museum (mankon)": {
            "categorie": "Médias, culture et communication",
            "sousCategorie": "Patrimoine, monuments et sites historiques"
        },
        "boa": {
            "categorie": "Médias, culture et communication",
            "sousCategorie": "Patrimoine, monuments et sites historiques"
        },
        "mankon palace": {
            "categorie": "Médias, culture et communication",
            "sousCategorie": "Patrimoine, monuments et sites historiques"
        },
        "nkwen fon's palace": {
            "categorie": "Médias, culture et communication",
            "sousCategorie": "Patrimoine, monuments et sites historiques"
        },
        "Mankon Museum Mankon Palace Bamenda Cameroon": {
            "categorie": "Médias, culture et communication",
            "sousCategorie": "Patrimoine, monuments et sites historiques"
        },
        "Alliance Francaise de Bamenda Cameroon": {
            "categorie": "Médias, culture et communication",
            "sousCategorie": "Patrimoine, monuments et sites historiques"
        },
        "Fons Palace Bamendankwe Bamenda Cameroon": {
            "categorie": "Médias, culture et communication",
            "sousCategorie": "Patrimoine, monuments et sites historiques"
        },
        "Shum Laka Archaeological Site Mbu Baforchu Santa Cameroon": {
            "categorie": "Médias, culture et communication",
            "sousCategorie": "Patrimoine, monuments et sites historiques"
        },
        "Bamenda Regional Handicraft Village": {
            "categorie": "Médias, culture et communication",
            "sousCategorie": "Patrimoine, monuments et sites historiques"
        },
        "crtv": {
            "categorie": "Services professionnels et conseil",
            "sousCategorie": "Entreprises, bureaux et prestations de services"
        },
        "nwt head office": {
            "categorie": "Services professionnels et conseil",
            "sousCategorie": "Entreprises, bureaux et prestations de services"
        },
        "CBC Radio Bamenda FM 97.2 Nkwen Cameroon": {
            "categorie": "Services professionnels et conseil",
            "sousCategorie": "Entreprises, bureaux et prestations de services"
        },
        "CBS Radio Bamenda Cameroon": {
            "categorie": "Services professionnels et conseil",
            "sousCategorie": "Entreprises, bureaux et prestations de services"
        },
        "City FM Radio 88.9 Bamenda Cameroon": {
            "categorie": "Services professionnels et conseil",
            "sousCategorie": "Entreprises, bureaux et prestations de services"
        },
        "Radio Hot Cocoa 94.0 Bamenda Cameroon": {
            "categorie": "Services professionnels et conseil",
            "sousCategorie": "Entreprises, bureaux et prestations de services"
        },
        "STAR TV Bamenda Meta Quarter Cameroon": {
            "categorie": "Services professionnels et conseil",
            "sousCategorie": "Entreprises, bureaux et prestations de services"
        },
        "masjidun nou": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "presbyterian church musang": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "fullgospel mission": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "paroisse catholique st pierre": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "missio community baptist church": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "pcc ntamulung": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "central mosque": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Mosquées et lieux de culte musulmans"
        },
        "musang baptist church": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "our lady queen of peace": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "st michael's parish": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "pcc azire": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "pc ngomgham": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "jubilee gospel centre": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "saint joseph's cathedral": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "all saints parish bayelle": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "full gospel mission": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "Saint Joseph Metropolitan Cathedral Mankon Bamenda": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "St John the Baptist Church Foncha Street Bamenda": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "Azire New Church PC Azire Bamenda Cameroon": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "Presbyterian Church Ngomgham Bamenda Cameroon": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "Hope Baptist Church Ndamukong Bamenda Cameroon": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "Presbyterian Church Ntaghem Ntambese Bamenda Cameroon": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "Full Gospel Mission Cow Street Bamenda": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "Sisters Servants of Mary Ministers to the Sick Alakuma Mankon Bamenda": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "Catholic Church Bambili": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "mawa hotel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "admiralty serviced apartments": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hébergements et résidences touristiques"
        },
        "ambit hotel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "saddle hill ranch": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hébergements et résidences touristiques"
        },
        "awafy hotel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "hotel blue pearl": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "mondial hotel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "top star hôtel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "mansfield plaza hôtel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "hôtel ayaba": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "jua hotel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "skyline (hôtel)": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "Abi Fall Resort": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hébergements et résidences touristiques"
        },
        "Azam Hotel Ghana Street Bamenda Cameroon": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "International Hotel Commercial Avenue Bamenda Cameroon": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "station total (près de hospital roundabout)": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "station mrs (près de hospital roundabout)": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "petrol station santa": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "station oilibya (près de finance junction)": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "station total (près de mile 2 junction)": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "station mrs (près de veterinary junction bamenda cameroon)": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "station oilibya (près de city chemist roundabout)": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "station total (près de city chemist roundabout)": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "station mrs (près de city chemist roundabout)": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "station mrs (près de city chemist roundabout) (2)": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "station oilibya (près de city chemist roundabout) (2)": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "station camoco": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "Bamenda Domestic Gas Filling Plant Bangshie Bamendankwe Cameroon": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "Bamenda LPG Filling Centre CSPH Bangshie Bamendankwe Cameroon": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "Bamenda Congress Hall Bamenda Cameroon": {
            "categorie": "Médias, culture et communication",
            "sousCategorie": "Équipements culturels et communautaires"
        },
        "bamenda nkwen post office": {
            "categorie": "Médias, culture et communication",
            "sousCategorie": "Équipements culturels et communautaires"
        },
        "CAMPOST Post Office Up Station Bamenda Cameroon": {
            "categorie": "Médias, culture et communication",
            "sousCategorie": "Équipements culturels et communautaires"
        },
        "Orange Cameroon Bamenda Shopping Avenue": {
            "categorie": "Médias, culture et communication",
            "sousCategorie": "Équipements culturels et communautaires"
        },
        "mezam clinic": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "st louis clinic": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "doctor azang": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "bamenda regional hospital": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "bamenda polyclinic": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "pmi district hospital bamenda (nkwen)": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "st francis of assisi hospital ntasen": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "the matins hospital": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "the people's health clinic bamenda": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "st blaise catholic hospital": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "saint mary soledad catholic hospital": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "mendankwe district hospital": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "broad green clinic": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "get well medical centre ntambessi": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "medicity health clinic": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "providence polyclinic": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "abii specialist and referral foundation": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "nkwen baptist health centre": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "ntambag integrated health centre": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "azire integrated health centre": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "family foundation clinic and maternity": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "first choice medical clinic": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "mount zion clinic": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "bamenda station polyclinic (adeso clinic)": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "holistic community health centre nkwen": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "immaculate conception catholic medical center": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "senovia clinic": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "st pedro's healthcare clinic bangshie": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "doctor azang clinic": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "excellence health centre": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "global green health complex": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "shalom clinic mile 1 upstation": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "st patrick health centre (food market road)": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Mankon District Hospital Bamenda Cameroon": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "New Vision Medical Laboratory N11 Mankon Bamenda": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Covenant Medical Center Ndamukong Bamenda Cameroon": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Abdiel Specialist Medical Centre Bamenda Cameroon": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Akumlam Integrated Health Centre Bamenda Cameroon": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Atuakom Integrated Health Centre Bamenda Cameroon": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Life Eye Optical Centre Azire New Church Bamenda Cameroon": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Quality Eye Care Mbengwi Road Bamenda Cameroon": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Tunnel Vision Optical Centre Meta Quarter Bamenda Cameroon": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Oxy Dental Clinic Council Market Bamenda Cameroon": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Broadgreen Maternity Azire Bamenda Cameroon": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "CNPS Clinic Ntamba Bamenda Cameroon": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "good news college": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "longla comprehensive college": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "gbhs bamenda": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "sacred heart college mankon": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "presbyterian secondary school": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "nacho bilingual comprehensive high school": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "government bilingual high school santa": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "government technical high school santa": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "presbyterian secondary school nkwen": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "Baptist Comprehensive High School Nkwen Bamenda": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "St Pauls College Nkwen Bamenda": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "National Cooperative College EFSC Bamenda": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "government technical high school bamenda (gths nkwen)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "government bilingual high school bayelle nkwen": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "government bilingual high school nitob": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "cetic government technical college nkeung": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "starlight college nkwen": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "government bilingual high school bamendankwe": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "saint frederick's comprehensive high school bamenda": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "progressive comprehensive high school mankon": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "our lady of lourdes college mankon": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "city college of commerce mankon": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "government bilingual high school mankon": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "government bilingual teachers training college (gbttc) bamenda": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "government teachers training college (gttc) bamenda": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "bamenda airport": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "mile 2 junction": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "nangah junction": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "mile 8 junction": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "t-junction": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "veterinary junction": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "alakuma junction": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "nchoubu junction": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "mile 4 junction": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "city chemist roundabout": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "hospital roundabout": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "ngeng junction": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "finance junction": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "nkwen street": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "sonac street": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "commercial avenue": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "food market road": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "ndamukong street": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "foncha street": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "bamenda-mamfe": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "longla street": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "wum road": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "route de wum": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "mbengwi road": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "mbouda-bamenda": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "new access road": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "airport road": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "mulang (route)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "new lay road": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "bafoussam road": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "up station road": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "muna street": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "che street": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "airport street": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "ngomgham street": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "meta quarter (rue)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "ayaba street": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "treasury street": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "mobile nkwen street": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "Foncha Junction Market Bamenda Cameroon": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "CCA Bank Savannah Junction Bamenda": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "Veterinary Junction Bamenda Cameroon": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "Government school Junction": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "lake bambuluwe": {
            "categorie": "Nature et environnement",
            "sousCategorie": "Rivières, cours d’eau et plans d’eau"
        },
        "lac bambili": {
            "categorie": "Nature et environnement",
            "sousCategorie": "Rivières, cours d’eau et plans d’eau"
        },
        "rivière mezam": {
            "categorie": "Nature et environnement",
            "sousCategorie": "Rivières, cours d’eau et plans d’eau"
        },
        "3rd district police station": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Police et gendarmerie"
        },
        "12e bataillon de comandement et de soutien (près de up station)": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Sécurité et protection civile"
        },
        "bataillon d'intervention rapide (1)": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Sécurité et protection civile"
        },
        "Commissariat Central Central Police Station Bamenda": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Police et gendarmerie"
        },
        "Bamenda Central Prison Cameroon": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Sécurité et protection civile"
        },
        "Comisaría de Policia": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Sécurité et protection civile"
        },
        "12e bataillon de comandement et de soutien (près de up station) (2)": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Sécurité et protection civile"
        },
        "Bataillon d'Intervention Rapide (2)": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Sécurité et protection civile"
        },
        "Bamenda Rescue Center": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Pompiers et services de secours"
        },
        "national polytechnic bamenda": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "taniform university bamenda": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "st louis university institute of health and biomedical sciences": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "saint thomas aquinas major seminary": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "catholic university of cameroon (catuc) big mankon": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "capitol higher institute of health sciences and beauty therapy": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "solidarity higher institute of business science and technology (shibust)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "pauls computer higher institute of technology": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "fonab polytechnic nkwen": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "experiential higher institute of science and technology (exhist) bamenda": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "st jude's higher institute of nursing and biomedical studies": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "laureate higher institute of business and administration (lahiba)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "ifamtech higher institute of professional studies": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "court of appeal": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Bamenda Courthouse Palais de Justice Cameroon": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Court of First Instance Bamenda Cameroon": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Procureur General Chambers Bamenda Cameroon": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "earlybird group international (ebg)": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "Charity Company Ltd Bamenda Cameroon": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "ENEO Bamenda Headquarters Ntarinkon Cameroon": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "ENEO Up Station Office Bafoussam Road Bamenda Cameroon": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "The Empire Group Corporation TEGCO Bamenda Cameroon": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "Bamenda Thermal Power Plant Cameroon": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "Les Brasseries du Cameroun Distribution Centre Bamenda": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Industrie agroalimentaire et transformation"
        },
        "MAGZI Industrial Zone Bamenda Starlight Junction Nkwen Cameroon": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "German Graves Bamenda Cameroon": {
            "categorie": "Services funéraires et lieux de mémoire",
            "sousCategorie": "Cimetières et lieux de sépulture"
        }
    },
    lieux: {
        // --- LOISIRS, SPORTS, JARDINS ET LIEUX TOURISTIQUES (12 lieux) ---
        "municipal stadium": { lat: 5.9563613, lon: 10.1498158 },
        "centre de sport": { lat: 5.9563343, lon: 10.1497911 },
        "cs bayelle soccer field": { lat: 5.9643023, lon: 10.1719149 },
        "ntumazah hill": { lat: 5.9717719, lon: 10.1409063 },
        "bois ville": { lat: 5.9630730, lon: 10.1505357 },
        "Atugolah Synthetic Turf Stadium Bamenda I Cameroon": { lat: 5.956478799999999, lon: 10.1497385 },
        "Yong Sports Academy Complex Mile 5 Nkwen Bamenda Cameroon": { lat: 5.9563507, lon: 10.1498672 },
        "Abongphen Cave Kedjom Keku Cameroon": { lat: 6.131003499999999, lon: 10.2599232 },
        "Mankon Sacred Forest Bamenda Cameroon": { lat: 6.0025024, lon: 10.1044822 },
        "Bafut Ngemba Forest Reserve Santa Cameroon": { lat: 6.0895579, lon: 10.091924299999999 },
        "Sabga Escarpment Viewpoint Cameroon": { lat: 6.0134729, lon: 10.3203215 },
        "Sananga Scenic Spot Bamenda Cameroon": { lat: 5.9190362, lon: 10.177969299999999 },
        // --- AGENCES DE VOYAGE ET TRANSPORT (7 lieux) ---
        "vatican express": { lat: 5.9614336, lon: 10.1522772 },
        "amour mezam company ltd": { lat: 5.9677802, lon: 10.1715808 },
        "nkwen park": { lat: 5.9927030, lon: 10.1848591 },
        "psalms 23": { lat: 5.9819398, lon: 10.1799683 },
        "agence mondial express - motel": { lat: 5.9620437, lon: 10.1510627 },
        "Guaranti Express Bus Station Food Market Road Bamenda Cameroon": { lat: 5.961602699999999, lon: 10.1528049 },
        "Nso Boyz Express Mile 4 Nkwen Bamenda Cameroon": { lat: 5.9892303, lon: 10.183313499999999 },
        // --- MARCHÉS, COMMERCES, SUPERMARCHÉS ET ESPACES COMMERCIAUX (44 lieux) ---
        "bamenda city main market": { lat: 5.9538261, lon: 10.1509023 },
        "bamenda food market": { lat: 5.9576644, lon: 10.1475504 },
        "market (santa)": { lat: 5.8008551, lon: 10.1614632 },
        "mile 4 market": { lat: 5.9928625, lon: 10.1843645 },
        "nkwen market": { lat: 5.9613880, lon: 10.1690991 },
        "mr baker (boulangerie)": { lat: 5.9686115, lon: 10.1727887 },
        "njeiforbi (boulangerie)": { lat: 5.9691935, lon: 10.1750197 },
        "bonjour (supérette)": { lat: 5.9627629, lon: 10.1680659 },
        "Mbachongwa Food Market Bamenda Cameroon": { lat: 5.957234499999999, lon: 10.147743199999999 },
        "marche de mile 8 (muwatsu park)": { lat: 6.0102778, lon: 10.1333333 },
        "samba market": { lat: 5.9391913, lon: 10.1604355 },
        "njeiforbi supermarket bakery": { lat: 5.9703718, lon: 10.1749868 },
        "keth shopping complex": { lat: 5.9735928, lon: 10.1762619 },
        "E-Square Plaza Bamenda Cameroon": { lat: 5.9557321, lon: 10.1475937 },
        "Khobey Business Center Bamenda Cameroon": { lat: 5.9562735, lon: 10.1523188 },
        "COPIMAN Express Longrich Stockist Shopping Centre Bamenda Cameroon": { lat: 5.959708699999999, lon: 10.151488299999999 },
        "Agroshopping Enterprise Bamenda Cameroon": { lat: 5.9952290999999995, lon: 10.1934585 },
        "Akumawah Shopping Center Bamenda Cameroon": { lat: 5.9688612, lon: 10.1425518 },
        "marche de ntarinkon (site food market)": { lat: 5.9545943, lon: 10.1471323 },
        "Mankon Livestock Market Bamenda Cameroon": { lat: 6.0523717999999995, lon: 10.1526064 },
        "oscar shop bamenda": { lat: 5.9690917, lon: 10.1427109 },
        "menda shopping complex": { lat: 5.9840375, lon: 10.1808906 },
        "kobi plaza building": { lat: 5.9587875, lon: 10.1484844 },
        "tassa business center": { lat: 5.9580375, lon: 10.1483281 },
        "new simplicity building": { lat: 5.9694125, lon: 10.1421719 },
        "kenwood business center": { lat: 5.9805125, lon: 10.1557969 },
        "911 mini supermarket": { lat: 5.9618375, lon: 10.1515469 },
        "Amsterdam Shopping Center Bamenda Cameroon": { lat: 5.961367699999999, lon: 10.152734599999999 },
        "Friendship Business Centre FBC Bamenda Cameroon": { lat: 5.9552135999999996, lon: 10.1517333 },
        "Roger GPS Shop Bamenda Cameroon": { lat: 5.9383995999999994, lon: 10.1318819 },
        "Mish Fashion Boutique Bamenda Cameroon": { lat: 5.973398899999999, lon: 10.176143699999999 },
        "Mile 4 Subsidiary Market Bamenda Cameroon": { lat: 5.9929375, lon: 10.184687499999999 },
        "Muwatsu Market Mile 8 Mankon Bamenda": { lat: 6.0105042, lon: 10.1296983 },
        "Commercial Avenue Bamenda Cameroon": { lat: 5.955472299999999, lon: 10.151565699999999 },
        "tarikum market strit": { lat: 5.9699375, lon: 10.1451875 },
        "marche interne de vatican express": { lat: 5.9615625, lon: 10.1530625 },
        "marche interne de guaranti express": { lat: 5.9605625, lon: 10.1493125 },
        "marche interne de moghamo express": { lat: 5.9595625, lon: 10.1566875 },
        "marche interne de mondial express": { lat: 5.9618125, lon: 10.1508125 },
        "marche interne de nso boyz express": { lat: 5.9890625, lon: 10.1831875 },
        "marche interne de symbol of unity express": { lat: 5.9524375, lon: 10.1470625 },
        "Amour Mezam Express Market Bamenda Cameroon": { lat: 5.9679645, lon: 10.1719267 },
        "Bamenda Regional Handicraft Village Mile 4 Nkwen": { lat: 5.9842454, lon: 10.186185799999999 },
        "Bafut Central Market": { lat: 6.0873433909090915, lon: 10.11758311818182 },
        // --- RESTAURANTS, BARS, CAFÉS ET RESTAURATION (9 lieux) ---
        "prescafé": { lat: 5.9567146, lon: 10.1512369 },
        "bamenda handicraft cooperative restaurant": { lat: 5.9564720, lon: 10.1677246 },
        "black & white snack bar": { lat: 5.9631216, lon: 10.1677697 },
        "new century": { lat: 5.9586915, lon: 10.1509870 },
        "metropole restaurant": { lat: 5.9752633, lon: 10.1776600 },
        "mother care cafe restaurant": { lat: 5.9634366, lon: 10.1442010 },
        "the place lounge": { lat: 5.9537196, lon: 10.1552361 },
        "skyline rooftop": { lat: 5.9530568, lon: 10.1524227 },
        "la baleine snack bar": { lat: 5.9598574, lon: 10.1510751 },
        // --- QUARTIERS, VILLAGES, LOCALITÉS ET SECTEURS HABITÉS (28 lieux) ---
        "ntarinkon": { lat: 5.9675210, lon: 10.1431543 },
        "musang": { lat: 5.9684428, lon: 10.1467511 },
        "mulang": { lat: 5.9784147, lon: 10.1523677 },
        "bamendankwe": { lat: 5.9326578, lon: 10.1970425 },
        "ntamulung": { lat: 5.9596130, lon: 10.1582471 },
        "nitop": { lat: 5.9580977, lon: 10.1376906 },
        "up station": { lat: 5.9499366, lon: 10.1655641 },
        "akossia": { lat: 6.0662336, lon: 10.1995651 },
        "akum": { lat: 5.8876870, lon: 10.1564040 },
        "alatening": { lat: 5.8786674, lon: 10.1483789 },
        "baba": { lat: 5.8656129, lon: 10.1080187 },
        "bafreng": { lat: 5.9736063, lon: 10.1831113 },
        "bafunge": { lat: 6.0581954, lon: 10.2473019 },
        "balewa": { lat: 6.0165864, lon: 10.1974985 },
        "balewa (2)": { lat: 5.9997297, lon: 10.1838121 },
        "bambui": { lat: 6.0146210, lon: 10.2315906 },
        "chomba": { lat: 5.9114350, lon: 10.0959750 },
        "foya": { lat: 6.0398433, lon: 10.1976535 },
        "mankon": { lat: 6.0056298, lon: 10.1038897 },
        "mboutou": { lat: 5.9031932, lon: 10.1311734 },
        "mbu": { lat: 5.8496727, lon: 10.0889192 },
        "nkwen": { lat: 5.9884973, lon: 10.1841260 },
        "nsongwa": { lat: 5.9292011, lon: 10.1245098 },
        "bayele": { lat: 5.9735678, lon: 10.1694713 },
        "ntasen": { lat: 5.9932541, lon: 10.1618982 },
        "shum laka": { lat: 5.8594870, lon: 10.0774938 },
        "Alatakoh, Bamenda": { lat: 5.9634115, lon: 10.0959108 },
        "Upstation": { lat: 5.951071288235294, lon: 10.174167276470587 },
        // --- MONTAGNES, SOMMETS ET RELIEFS NATURELS (2 lieux) ---
        "mont lefo": { lat: 5.8271726, lon: 10.2151632 },
        "neshele mount": { lat: 5.9235879, lon: 10.2359620 },
        // --- ADMINISTRATIONS PUBLIQUES ET INSTITUTIONS (24 lieux) ---
        "north-west region governor's office": { lat: 5.9522187, lon: 10.1673248 },
        "délégation minepat": { lat: 5.9499708, lon: 10.1666979 },
        "bamenda iii townhall": { lat: 5.9801289, lon: 10.1894796 },
        "bamenda urban council": { lat: 5.9735599, lon: 10.1364346 },
        "Governor's Office Bamenda Cameroon": { lat: 5.9521216, lon: 10.1677454 },
        "Mezam Senior Divisional Officer Office Bamenda Cameroon": { lat: 5.952353899999999, lon: 10.1652527 },
        "Regional Delegation of Public Works MINTP Bamenda Cameroon": { lat: 5.9513365, lon: 10.1663681 },
        "Regional Delegation of Urban Development and Housing MINHDU Bamenda Cameroon": { lat: 5.9493224, lon: 10.1669475 },
        "Regional Delegation of Transport MINTRANSPORT Bamenda Cameroon": { lat: 5.9454629, lon: 10.169069799999999 },
        "North West Regional Assembly Bamenda Cameroon": { lat: 5.9495594999999994, lon: 10.1669219 },
        "Taxation Building DGI Bamenda Cameroon": { lat: 5.9565472999999995, lon: 10.158985099999999 },
        "North West Regional Delegation National Security Bamenda": { lat: 5.9512979999999995, lon: 10.165240899999999 },
        "MINJEC Regional Delegation North West Bamenda Cameroon": { lat: 5.9524938, lon: 10.1579135 },
        "Regional Delegation of Forestry and Wildlife MINFOF Bamenda Cameroon": { lat: 5.9500715, lon: 10.1659141 },
        "Regional Delegation of Tourism and Leisure MINTOUL Bamenda Cameroon": { lat: 5.9496018, lon: 10.1668711 },
        "Regional Delegation of Social Affairs MINAS Bamenda Cameroon": { lat: 5.9447358, lon: 10.1713372 },
        "Regional Delegation of Womens Empowerment and the Family MINPROFF Bamenda Cameroon": { lat: 5.954714399999999, lon: 10.1583399 },
        "Regional Delegation of Scientific Research and Innovation MINRESI Bamenda Cameroon": { lat: 5.9486528, lon: 10.1669448 },
        "APME North West Branch Office Bamenda Cameroon": { lat: 5.9539947, lon: 10.1616236 },
        "ELECAM North West Regional Delegation New Road GRA Bamenda Cameroon": { lat: 5.9603889, lon: 10.1544024 },
        "ELECAM Mezam Divisional Agency Sonac Street Bamenda Cameroon": { lat: 5.9607898, lon: 10.1533088 },
        "North West Customs Sector Sonac Street Bamenda Cameroon": { lat: 5.960119499999999, lon: 10.1542076 },
        "MINADER Cooperatives Common Initiative Groups Registry Bamenda Cameroon": { lat: 5.948982399999999, lon: 10.1682319 },
        "CDENO North West Development Fund Veterinary Junction Bamenda": { lat: 5.9564875, lon: 10.1601719 },
        // --- ÉCOLES, ENSEIGNEMENT PRIMAIRE ET FORMATION (26 lieux) ---
        "islamic nursery and primary school": { lat: 5.9575284, lon: 10.1542962 },
        "nursery primary school (musang)": { lat: 5.9672959, lon: 10.1471373 },
        "cbc school musang": { lat: 5.9674720, lon: 10.1470032 },
        "école primaire privée st agnes": { lat: 5.9581321, lon: 10.1586294 },
        "gratitude bilingual nursery and primary school": { lat: 5.9818765, lon: 10.1776866 },
        "Government Primary School Ngomgham Bamenda": { lat: 5.9750245, lon: 10.137950799999999 },
        "Alfred Saker Primary School Sonac Street Bamenda": { lat: 5.9594233999999995, lon: 10.1569886 },
        "government bilingual primary school bamenda": { lat: 5.9553125, lon: 10.1588125 },
        "st michael's academy of science and arts (s.m.a.s.a) nkwen": { lat: 5.9638750, lon: 10.1765313 },
        "government nursery school bamenda station": { lat: 5.9565000, lon: 10.1598125 },
        "catholic school njimafor": { lat: 5.9360625, lon: 10.1366875 },
        "cbc primary school mile 3 nkwen": { lat: 5.9793125, lon: 10.1805625 },
        "government bilingual primary school old town": { lat: 5.9553625, lon: 10.1561375 },
        "presbyterian school ntamulung": { lat: 5.9686375, lon: 10.1521375 },
        "pledge bilingual nursery and primary school": { lat: 5.9549125, lon: 10.1480750 },
        "st joseph primary school big mankon": { lat: 5.9481875, lon: 10.1553563 },
        "providence kindergarten nursery and primary school": { lat: 5.9724875, lon: 10.1626375 },
        "islamic nursery and primary school old town": { lat: 5.9570625, lon: 10.1445625 },
        "government bilingual nursery and primary school mulang": { lat: 5.9729375, lon: 10.1539188 },
        "educare bilingual nursery and primary school nkwen": { lat: 5.9684375, lon: 10.1719375 },
        "all saints catholic bilingual nursery and primary school bayelle": { lat: 5.9643125, lon: 10.1716875 },
        "star multipurpose nursery and primary school": { lat: 5.9533125, lon: 10.1406875 },
        "saint agnes nursery and primary school": { lat: 5.9595625, lon: 10.1568125 },
        "angels of bethany bilingual nursery and primary school abangoh": { lat: 5.9395625, lon: 10.1493125 },
        "standard bilingual nursery and primary school": { lat: 5.9447875, lon: 10.1422344 },
        "Full Gospel Bible Institute Full Gospel Hill Bamenda": { lat: 5.9800661999999996, lon: 10.1806515 },
        // --- BANQUES, FINANCES ET SERVICES DE TRANSFERT D’ARGENT (13 lieux) ---
        "express union (près de mile 2 junction)": { lat: 5.9632644, lon: 10.1680745 },
        "express union (près de t-junction)": { lat: 5.9498949, lon: 10.1528505 },
        "afriland first bank": { lat: 5.9572860, lon: 10.1517933 },
        "scb cameroun": { lat: 5.9574767, lon: 10.1517772 },
        "ubc": { lat: 5.9587087, lon: 10.1514027 },
        "ecobank": { lat: 5.9586955, lon: 10.1517871 },
        "nfc bank": { lat: 5.9600462, lon: 10.1513896 },
        "bicec": { lat: 5.9576745, lon: 10.1513672 },
        "UBA-Commerce Bamenda Cameroon": { lat: 5.9994818, lon: 10.1967012 },
        "UBA Bank Bamenda Cameroon": { lat: 5.9516553, lon: 10.1524193 },
        "General Bank of Cameroon Bamenda Commercial Avenue": { lat: 5.9557262, lon: 10.1517691 },
        "Union Bank of Cameroon Commercial Avenue Bamenda": { lat: 5.9587416, lon: 10.151584399999999 },
        "Banque Atlantique Bamenda Commercial Avenue": { lat: 5.9591544999999995, lon: 10.1518897 },
        // --- MONUMENTS, PATRIMOINE ET SITES HISTORIQUES (10 lieux) ---
        "monument aux morts": { lat: 5.9462591, lon: 10.1633652 },
        "museum (mankon)": { lat: 6.0031518, lon: 10.1046988 },
        "boa": { lat: 5.9832990, lon: 10.1808905 },
        "mankon palace": { lat: 6.0027764, lon: 10.1043212 },
        "nkwen fon's palace": { lat: 5.9944160, lon: 10.1916731 },
        "Mankon Museum Mankon Palace Bamenda Cameroon": { lat: 6.0031479999999995, lon: 10.1044017 },
        "Alliance Francaise de Bamenda Cameroon": { lat: 5.9577582, lon: 10.1603573 },
        "Fons Palace Bamendankwe Bamenda Cameroon": { lat: 5.9292105, lon: 10.197226899999999 },
        "Shum Laka Archaeological Site Mbu Baforchu Santa Cameroon": { lat: 5.8581091, lon: 10.076700299999999 },
        "Bamenda Regional Handicraft Village": { lat: 5.984007833333333, lon: 10.186088933333334 },
        // --- ENTREPRISES, BUREAUX ET TÉLÉCOMMUNICATIONS (7 lieux) ---
        "crtv": { lat: 5.9502934, lon: 10.1672594 },
        "nwt head office": { lat: 5.9520147, lon: 10.1523190 },
        "CBC Radio Bamenda FM 97.2 Nkwen Cameroon": { lat: 5.9605118, lon: 10.1660004 },
        "CBS Radio Bamenda Cameroon": { lat: 5.9636225, lon: 10.1586777 },
        "City FM Radio 88.9 Bamenda Cameroon": { lat: 5.9646089, lon: 10.1438208 },
        "Radio Hot Cocoa 94.0 Bamenda Cameroon": { lat: 5.9490697, lon: 10.1431512 },
        "STAR TV Bamenda Meta Quarter Cameroon": { lat: 5.9511081, lon: 10.152175399999999 },
        // --- LIEUX DE CULTE ET ÉTABLISSEMENTS RELIGIEUX (25 lieux) ---
        "masjidun nou": { lat: 5.9574377, lon: 10.1544584 },
        "presbyterian church musang": { lat: 5.9701239, lon: 10.1497715 },
        "fullgospel mission": { lat: 5.9729781, lon: 10.1457801 },
        "paroisse catholique st pierre": { lat: 6.0218408, lon: 10.2326242 },
        "missio community baptist church": { lat: 5.9900254, lon: 10.1796927 },
        "pcc ntamulung": { lat: 5.9588588, lon: 10.1593004 },
        "central mosque": { lat: 5.9562496, lon: 10.1568503 },
        "musang baptist church": { lat: 5.9680770, lon: 10.1473394 },
        "our lady queen of peace": { lat: 5.9396735, lon: 10.1393899 },
        "st michael's parish": { lat: 5.9950659, lon: 10.1955124 },
        "pcc azire": { lat: 5.9505251, lon: 10.1460102 },
        "pc ngomgham": { lat: 5.9742480, lon: 10.1291737 },
        "jubilee gospel centre": { lat: 5.9523951, lon: 10.1594563 },
        "saint joseph's cathedral": { lat: 5.9477247, lon: 10.1566214 },
        "all saints parish bayelle": { lat: 5.9644146, lon: 10.1705229 },
        "full gospel mission": { lat: 5.9905859, lon: 10.1845050 },
        "Saint Joseph Metropolitan Cathedral Mankon Bamenda": { lat: 5.9477582, lon: 10.1566229 },
        "St John the Baptist Church Foncha Street Bamenda": { lat: 5.9788393, lon: 10.1675227 },
        "Azire New Church PC Azire Bamenda Cameroon": { lat: 5.949212999999999, lon: 10.1464707 },
        "Presbyterian Church Ngomgham Bamenda Cameroon": { lat: 5.9741661, lon: 10.129281899999999 },
        "Hope Baptist Church Ndamukong Bamenda Cameroon": { lat: 5.9741111, lon: 10.1628742 },
        "Presbyterian Church Ntaghem Ntambese Bamenda Cameroon": { lat: 5.9717037, lon: 10.1696508 },
        "Full Gospel Mission Cow Street Bamenda": { lat: 5.9637768, lon: 10.1661557 },
        "Sisters Servants of Mary Ministers to the Sick Alakuma Mankon Bamenda": { lat: 5.9629901, lon: 10.133080399999999 },
        "Catholic Church Bambili": { lat: 6.0097115, lon: 10.2598796 },
        // --- HÔTELS, HÉBERGEMENTS ET RÉSIDENCES (15 lieux) ---
        "mawa hotel": { lat: 6.0020845, lon: 10.2069531 },
        "admiralty serviced apartments": { lat: 5.9507246, lon: 10.1720135 },
        "ambit hotel": { lat: 5.9561254, lon: 10.1474565 },
        "saddle hill ranch": { lat: 6.0519264, lon: 10.1582466 },
        "awafy hotel": { lat: 6.0191499, lon: 10.2334231 },
        "hotel blue pearl": { lat: 5.9721663, lon: 10.1764869 },
        "mondial hotel": { lat: 5.9560069, lon: 10.1608060 },
        "top star hôtel": { lat: 5.9637323, lon: 10.1629796 },
        "mansfield plaza hôtel": { lat: 5.9569482, lon: 10.1586464 },
        "hôtel ayaba": { lat: 5.9513883, lon: 10.1585223 },
        "jua hotel": { lat: 5.9553337, lon: 10.1684594 },
        "skyline (hôtel)": { lat: 5.9491542, lon: 10.1631715 },
        "Abi Fall Resort": { lat: 6.003312500000001, lon: 10.017312500000001 },
        "Azam Hotel Ghana Street Bamenda Cameroon": { lat: 5.9431375, lon: 10.1347344 },
        "International Hotel Commercial Avenue Bamenda Cameroon": { lat: 5.9592078, lon: 10.1511657 },
        // --- STATIONS-SERVICE ET CARBURANT (14 lieux) ---
        "station total (près de hospital roundabout)": { lat: 5.9543583, lon: 10.1466441 },
        "station mrs (près de hospital roundabout)": { lat: 5.9543965, lon: 10.1473163 },
        "petrol station santa": { lat: 5.8062582, lon: 10.1613318 },
        "station oilibya (près de finance junction)": { lat: 5.9622193, lon: 10.1680385 },
        "station total (près de mile 2 junction)": { lat: 5.9628371, lon: 10.1681274 },
        "station mrs (près de veterinary junction bamenda cameroon)": { lat: 5.9578481, lon: 10.1596679 },
        "station oilibya (près de city chemist roundabout)": { lat: 5.9570903, lon: 10.1513249 },
        "station total (près de city chemist roundabout)": { lat: 5.9579965, lon: 10.1518244 },
        "station mrs (près de city chemist roundabout)": { lat: 5.9592790, lon: 10.1513707 },
        "station mrs (près de city chemist roundabout) (2)": { lat: 5.9606362, lon: 10.1519413 },
        "station oilibya (près de city chemist roundabout) (2)": { lat: 5.9615864, lon: 10.1512929 },
        "station camoco": { lat: 5.9323179, lon: 10.1582035 },
        "Bamenda Domestic Gas Filling Plant Bangshie Bamendankwe Cameroon": { lat: 5.9388308, lon: 10.2061034 },
        "Bamenda LPG Filling Centre CSPH Bangshie Bamendankwe Cameroon": { lat: 5.9742048, lon: 10.1807213 },
        // --- BIBLIOTHÈQUES, CULTURE ET ÉQUIPEMENTS COMMUNAUTAIRES (1 lieu) ---
        "Bamenda Congress Hall Bamenda Cameroon": { lat: 5.9549088, lon: 10.150193699999999 },
        // --- POSTES ET SERVICES DE COMMUNICATION (3 lieux) ---
        "bamenda nkwen post office": { lat: 5.9595140, lon: 10.1673217 },
        "CAMPOST Post Office Up Station Bamenda Cameroon": { lat: 5.9466193999999994, lon: 10.1638995 },
        "Orange Cameroon Bamenda Shopping Avenue": { lat: 5.9534156, lon: 10.1520234 },
        // --- SANTÉ, HÔPITAUX, CLINIQUES, PHARMACIES ET SERVICES MÉDICO-SOCIAUX (45 lieux) ---
        "mezam clinic": { lat: 5.9488860, lon: 10.1451702 },
        "st louis clinic": { lat: 5.9811709, lon: 10.1794409 },
        "doctor azang": { lat: 5.9836417, lon: 10.1353450 },
        "bamenda regional hospital": { lat: 5.9554835, lon: 10.1441495 },
        "bamenda polyclinic": { lat: 5.9459002, lon: 10.1393678 },
        "pmi district hospital bamenda (nkwen)": { lat: 5.9676649, lon: 10.1728875 },
        "st francis of assisi hospital ntasen": { lat: 5.9903558, lon: 10.1547022 },
        "the matins hospital": { lat: 5.9735789, lon: 10.1785116 },
        "the people's health clinic bamenda": { lat: 5.9630513, lon: 10.1591213 },
        "st blaise catholic hospital": { lat: 5.9491875, lon: 10.1569375 },
        "saint mary soledad catholic hospital": { lat: 5.9704375, lon: 10.1311875 },
        "mendankwe district hospital": { lat: 5.9350625, lon: 10.1380625 },
        "broad green clinic": { lat: 5.9628125, lon: 10.1441875 },
        "get well medical centre ntambessi": { lat: 5.9715625, lon: 10.1703125 },
        "medicity health clinic": { lat: 5.9676875, lon: 10.1425625 },
        "providence polyclinic": { lat: 5.9719375, lon: 10.1736875 },
        "abii specialist and referral foundation": { lat: 5.9628125, lon: 10.1460625 },
        "nkwen baptist health centre": { lat: 5.9593125, lon: 10.1664375 },
        "ntambag integrated health centre": { lat: 5.9530625, lon: 10.1586875 },
        "azire integrated health centre": { lat: 5.9593125, lon: 10.1440625 },
        "family foundation clinic and maternity": { lat: 5.9471875, lon: 10.1470625 },
        "first choice medical clinic": { lat: 5.9354375, lon: 10.1439375 },
        "mount zion clinic": { lat: 5.9606875, lon: 10.1490625 },
        "bamenda station polyclinic (adeso clinic)": { lat: 5.9524375, lon: 10.1691875 },
        "holistic community health centre nkwen": { lat: 5.9639375, lon: 10.1635625 },
        "immaculate conception catholic medical center": { lat: 5.9404375, lon: 10.1398125 },
        "senovia clinic": { lat: 5.9765625, lon: 10.1765625 },
        "st pedro's healthcare clinic bangshie": { lat: 5.9665625, lon: 10.1803125 },
        "doctor azang clinic": { lat: 5.9728125, lon: 10.1578125 },
        "excellence health centre": { lat: 5.9484375, lon: 10.1365625 },
        "global green health complex": { lat: 5.9928125, lon: 10.1840625 },
        "shalom clinic mile 1 upstation": { lat: 5.9630625, lon: 10.1590625 },
        "st patrick health centre (food market road)": { lat: 5.9585625, lon: 10.1493125 },
        "Mankon District Hospital Bamenda Cameroon": { lat: 6.0046548, lon: 10.1062257 },
        "New Vision Medical Laboratory N11 Mankon Bamenda": { lat: 5.9594396, lon: 10.1457195 },
        "Covenant Medical Center Ndamukong Bamenda Cameroon": { lat: 5.9697637, lon: 10.1643095 },
        "Abdiel Specialist Medical Centre Bamenda Cameroon": { lat: 5.9529067, lon: 10.1763204 },
        "Akumlam Integrated Health Centre Bamenda Cameroon": { lat: 5.960346299999999, lon: 10.1148093 },
        "Atuakom Integrated Health Centre Bamenda Cameroon": { lat: 5.9449251, lon: 10.1465724 },
        "Life Eye Optical Centre Azire New Church Bamenda Cameroon": { lat: 5.949745399999999, lon: 10.146848799999999 },
        "Quality Eye Care Mbengwi Road Bamenda Cameroon": { lat: 5.9550103, lon: 10.1377737 },
        "Tunnel Vision Optical Centre Meta Quarter Bamenda Cameroon": { lat: 5.9533993999999995, lon: 10.1489243 },
        "Oxy Dental Clinic Council Market Bamenda Cameroon": { lat: 5.9415629, lon: 10.1714152 },
        "Broadgreen Maternity Azire Bamenda Cameroon": { lat: 5.9522721999999995, lon: 10.1430173 },
        "CNPS Clinic Ntamba Bamenda Cameroon": { lat: 5.9593725, lon: 10.1664841 },
        // --- COLLÈGES, LYCÉES ET ENSEIGNEMENT SECONDAIRE/TECHNIQUE (25 lieux) ---
        "good news college": { lat: 5.9891176, lon: 10.1787229 },
        "longla comprehensive college": { lat: 5.9708040, lon: 10.1465774 },
        "gbhs bamenda": { lat: 5.9691594, lon: 10.1572500 },
        "sacred heart college mankon": { lat: 5.9753337, lon: 10.1329477 },
        "presbyterian secondary school": { lat: 5.9445365, lon: 10.1451004 },
        "nacho bilingual comprehensive high school": { lat: 5.9423871, lon: 10.1501858 },
        "government bilingual high school santa": { lat: 5.8152829, lon: 10.1583095 },
        "government technical high school santa": { lat: 5.8516666, lon: 10.1603898 },
        "presbyterian secondary school nkwen": { lat: 5.9964378, lon: 10.1613175 },
        "Baptist Comprehensive High School Nkwen Bamenda": { lat: 5.960541399999999, lon: 10.164644599999999 },
        "St Pauls College Nkwen Bamenda": { lat: 5.9741507, lon: 10.1807222 },
        "National Cooperative College EFSC Bamenda": { lat: 5.9453719, lon: 10.1344849 },
        "government technical high school bamenda (gths nkwen)": { lat: 5.9863125, lon: 10.1678125 },
        "government bilingual high school bayelle nkwen": { lat: 5.9671875, lon: 10.1786875 },
        "government bilingual high school nitob": { lat: 5.9611875, lon: 10.1400625 },
        "cetic government technical college nkeung": { lat: 5.9685625, lon: 10.1945625 },
        "starlight college nkwen": { lat: 5.9951750, lon: 10.2184375 },
        "government bilingual high school bamendankwe": { lat: 5.9385125, lon: 10.1709219 },
        "saint frederick's comprehensive high school bamenda": { lat: 5.9507625, lon: 10.1543594 },
        "progressive comprehensive high school mankon": { lat: 5.9571625, lon: 10.1615438 },
        "our lady of lourdes college mankon": { lat: 5.9450375, lon: 10.1551688 },
        "city college of commerce mankon": { lat: 5.9593125, lon: 10.1440438 },
        "government bilingual high school mankon": { lat: 6.0029353, lon: 10.1163628 },
        "government bilingual teachers training college (gbttc) bamenda": { lat: 5.9686625, lon: 10.1816406 },
        "government teachers training college (gttc) bamenda": { lat: 5.9826625, lon: 10.1707969 },
        // --- TRANSPORT, GARES ET STATIONS (1 lieu) ---
        "bamenda airport": { lat: 6.0393155, lon: 10.1220857 },
        // --- ROUTES, RUES, AVENUES, BOULEVARDS ET PONTS (42 lieux) ---
        "mile 2 junction": { lat: 5.9657723, lon: 10.1695625 },
        "nangah junction": { lat: 5.9434958, lon: 10.1379786 },
        "mile 8 junction": { lat: 5.9902398, lon: 10.1282797 },
        "t-junction": { lat: 5.9502640, lon: 10.1524458 },
        "veterinary junction": { lat: 5.9582398, lon: 10.1600790 },
        "alakuma junction": { lat: 5.9710628, lon: 10.1343097 },
        "nchoubu junction": { lat: 5.9735196, lon: 10.1279791 },
        "mile 4 junction": { lat: 5.9909210, lon: 10.1853700 },
        "city chemist roundabout": { lat: 5.9614328, lon: 10.1516604 },
        "hospital roundabout": { lat: 5.9542041, lon: 10.1470623 },
        "ngeng junction": { lat: 5.9611786, lon: 10.1619465 },
        "finance junction": { lat: 5.9591847, lon: 10.1670353 },
        "nkwen street": { lat: 5.9593993, lon: 10.1671318 },
        "sonac street": { lat: 5.9614376, lon: 10.1518679 },
        "commercial avenue": { lat: 5.9557894, lon: 10.1519432 },
        "food market road": { lat: 5.9587935, lon: 10.1494549 },
        "ndamukong street": { lat: 5.9714757, lon: 10.1659298 },
        "foncha street": { lat: 5.9757964, lon: 10.1687013 },
        "bamenda-mamfe": { lat: 5.9539598, lon: 10.1470270 },
        "longla street": { lat: 5.9681536, lon: 10.1491479 },
        "wum road": { lat: 5.9542017, lon: 10.1467050 },
        "route de wum": { lat: 5.9583801, lon: 10.1454240 },
        "mbengwi road": { lat: 5.9645198, lon: 10.1115022 },
        "mbouda-bamenda": { lat: 5.9166862, lon: 10.1595216 },
        "new access road": { lat: 5.9589814, lon: 10.1801576 },
        "airport road": { lat: 6.0207787, lon: 10.1242756 },
        "mulang (route)": { lat: 5.9778248, lon: 10.1444664 },
        "new lay road": { lat: 5.9601231, lon: 10.1643937 },
        "bafoussam road": { lat: 5.9611274, lon: 10.1620639 },
        "up station road": { lat: 5.9528942, lon: 10.1655299 },
        "muna street": { lat: 5.9611303, lon: 10.1618047 },
        "che street": { lat: 5.9652314, lon: 10.1437336 },
        "airport street": { lat: 5.9767652, lon: 10.1350833 },
        "ngomgham street": { lat: 5.9813152, lon: 10.1356054 },
        "meta quarter (rue)": { lat: 5.9522336, lon: 10.1503913 },
        "ayaba street": { lat: 5.9522932, lon: 10.1554154 },
        "treasury street": { lat: 5.9561974, lon: 10.1584592 },
        "mobile nkwen street": { lat: 5.9613311, lon: 10.1678458 },
        "Foncha Junction Market Bamenda Cameroon": { lat: 5.970498999999999, lon: 10.174968999999999 },
        "CCA Bank Savannah Junction Bamenda": { lat: 5.9535073, lon: 10.1554068 },
        "Veterinary Junction Bamenda Cameroon": { lat: 5.9575982, lon: 10.160075599999999 },
        "Government school Junction": { lat: 6.0086246, lon: 10.2607462 },
        // --- COURS D’EAU, RIVIÈRES ET PLANS D’EAU (3 lieux) ---
        "lake bambuluwe": { lat: 5.8619665, lon: 10.1977230 },
        "lac bambili": { lat: 5.9350032, lon: 10.2438654 },
        "rivière mezam": { lat: 5.9851254, lon: 10.1357881 },
        // --- SÉCURITÉ, POLICE, SECOURS ET DÉFENSE CIVILE (9 lieux) ---
        "3rd district police station": { lat: 5.9542097, lon: 10.1484395 },
        "12e bataillon de comandement et de soutien (près de up station)": { lat: 5.9501769, lon: 10.1684896 },
        "bataillon d'intervention rapide (1)": { lat: 6.0332406, lon: 10.1179817 },
        "Commissariat Central Central Police Station Bamenda": { lat: 5.9553306, lon: 10.1566177 },
        "Bamenda Central Prison Cameroon": { lat: 5.9425048, lon: 10.1654251 },
        "Comisaría de Policia": { lat: 5.908909275000001, lon: 10.036752425 },
        "12e bataillon de comandement et de soutien (près de up station) (2)": { lat: 5.950445376923076, lon: 10.168659426923076 },
        "Bataillon d'Intervention Rapide (2)": { lat: 6.033065376470589, lon: 10.117764211764708 },
        "Bamenda Rescue Center": { lat: 5.972973675, lon: 10.15446605 },
        // --- UNIVERSITÉS ET ENSEIGNEMENT SUPÉRIEUR (13 lieux) ---
        "national polytechnic bamenda": { lat: 6.0080450, lon: 10.2170954 },
        "taniform university bamenda": { lat: 5.9823191, lon: 10.2001801 },
        "st louis university institute of health and biomedical sciences": { lat: 5.9814898, lon: 10.1789343 },
        "saint thomas aquinas major seminary": { lat: 6.0211233, lon: 10.2320668 },
        "catholic university of cameroon (catuc) big mankon": { lat: 5.9495644, lon: 10.1560185 },
        "capitol higher institute of health sciences and beauty therapy": { lat: 5.9627135, lon: 10.1689404 },
        "solidarity higher institute of business science and technology (shibust)": { lat: 5.9526250, lon: 10.1409375 },
        "pauls computer higher institute of technology": { lat: 5.9913125, lon: 10.1201875 },
        "fonab polytechnic nkwen": { lat: 5.9836875, lon: 10.1819375 },
        "experiential higher institute of science and technology (exhist) bamenda": { lat: 5.9536875, lon: 10.1581875 },
        "st jude's higher institute of nursing and biomedical studies": { lat: 5.9457125, lon: 10.1392969 },
        "laureate higher institute of business and administration (lahiba)": { lat: 5.9515875, lon: 10.1519844 },
        "ifamtech higher institute of professional studies": { lat: 5.9629077, lon: 10.1657865 },
        // --- JUSTICE ET INSTITUTIONS JUDICIAIRES (4 lieux) ---
        "court of appeal": { lat: 5.9495272, lon: 10.1674998 },
        "Bamenda Courthouse Palais de Justice Cameroon": { lat: 5.949475199999999, lon: 10.1675034 },
        "Court of First Instance Bamenda Cameroon": { lat: 5.948087999999999, lon: 10.1707404 },
        "Procureur General Chambers Bamenda Cameroon": { lat: 5.9516868, lon: 10.169764299999999 },
        // --- ZONES INDUSTRIELLES, ENTREPRISES ET SITES DE PRODUCTION (8 lieux) ---
        "earlybird group international (ebg)": { lat: 5.9894321, lon: 10.1816152 },
        "Charity Company Ltd Bamenda Cameroon": { lat: 5.9619373, lon: 10.1674232 },
        "ENEO Bamenda Headquarters Ntarinkon Cameroon": { lat: 5.9695366, lon: 10.1377782 },
        "ENEO Up Station Office Bafoussam Road Bamenda Cameroon": { lat: 5.9465008, lon: 10.1630332 },
        "The Empire Group Corporation TEGCO Bamenda Cameroon": { lat: 5.9466830999999996, lon: 10.176433399999999 },
        "Bamenda Thermal Power Plant Cameroon": { lat: 5.9692381999999995, lon: 10.1379182 },
        "Les Brasseries du Cameroun Distribution Centre Bamenda": { lat: 5.962057799999999, lon: 10.1464819 },
        "MAGZI Industrial Zone Bamenda Starlight Junction Nkwen Cameroon": { lat: 5.9999535999999996, lon: 10.205434799999999 },
        // --- CIMETIÈRES ET LIEUX FUNÉRAIRES (1 lieu) ---
        "German Graves Bamenda Cameroon": { lat: 5.953087399999999, lon: 10.166703199999999 }
    }
};
