var configBertoua = {
    nom: "Bertoua",
    urlCSV: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSt5Y7cu493wdj40rU2Y6kiF_jweh6928CqlWRXdymim7NbE9jYAaaQ-zFNUWce1JzbosX6sCPhUwTd/pub?output=csv",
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
        "stade (4.57678, 13.69758)": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Équipements sportifs et terrains de sport"
        },
        "complexe sportif de tigaza": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Équipements sportifs et terrains de sport"
        },
        "basket": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Équipements sportifs et terrains de sport"
        },
        "salle de gymnastique": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Équipements sportifs et terrains de sport"
        },
        "stade de handball (4.57768, 13.69816)": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Équipements sportifs et terrains de sport"
        },
        "stade (4.57686, 13.70104)": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Équipements sportifs et terrains de sport"
        },
        "stade de handball (4.57706, 13.70040)": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Équipements sportifs et terrains de sport"
        },
        "stade (4.58056, 13.70185)": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Équipements sportifs et terrains de sport"
        },
        "stade (4.58069, 13.70111)": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Équipements sportifs et terrains de sport"
        },
        "stade (4.58047, 13.70103)": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Équipements sportifs et terrains de sport"
        },
        "stade (4.58027, 13.70099)": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Équipements sportifs et terrains de sport"
        },
        "petit stade": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Équipements sportifs et terrains de sport"
        },
        "stade du 20 mai": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Équipements sportifs et terrains de sport"
        },
        "parc sembe lecco": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Parcs, jardins et sites naturels de loisirs"
        },
        "centre national de la jeunesse et des sports": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Équipements sportifs et terrains de sport"
        },
        "naral voyage": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "voyages plus": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "national voyages": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "manglam": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "over line voyages": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "carrefour bonis": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Gares routières et transport terrestre"
        },
        "danay express": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "touristique express": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Agences de voyage et tourisme"
        },
        "aéroport de bertoua": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "pont sur le dja": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "gare ndoumbi": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Gares routières et transport terrestre"
        },
        "la mie dorée": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "alimentation la référence": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "alimentation du ministère du soya": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "diva est": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "socopral": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "pain d'or": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "bonjour (4.58370, 13.72179)": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "marché ndoumbi": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "petit marché": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "bonjour (4.57548, 13.67949)": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "marché moderne de nkolbikon": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "chez barack obama": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Bars et établissements de nuit"
        },
        "cabaret le krystal": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Bars et établissements de nuit"
        },
        "le selfie": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "belle étoile": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "grand palace": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "massayo bar": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Bars et établissements de nuit"
        },
        "soleil d'epices": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "plume d'or": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "pieds dans l'eau": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "bonis ii": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "nganke": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "bonis": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "kano": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "koumé": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "bodomo": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "tindamba": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "kpokolota": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "nkolbikon": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "enia i": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "communauté urbaine de bertoua": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "campost": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "services du gouverneur de la région est": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "maison du parti rdpc": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "delegation du travail et de la securite social": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "mairie de bertoua 2ème": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations territoriales et collectivités"
        },
        "délégation de la communication": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "hôtel de ville de bertoua 1er": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "ecole des infirmiers": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "ces bertoua2": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "ecole publique bertoua 2": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "ecole catholique de bertoua 2": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "lycée technique de nkolbikon": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "lycée technique bilingue": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "lycée bilingue de bertoua": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "lycée scientifique de bertoua": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "ecole publique d'enia": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "institut le levant": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "lycée de mokolo 4": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "lycée technique de bertoua-kpokolota": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "collège adventiste": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "ecole des sage-femmes": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "government bilingual high school": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "centre linguistique": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "université catholique bertoua": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "pharmacie la générale (4.57464, 13.68187)": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Pharmacies et distribution de médicaments"
        },
        "pharmacie mokolo": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Pharmacies et distribution de médicaments"
        },
        "pharamacie de bertoua": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "pharmacie galien": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Pharmacies et distribution de médicaments"
        },
        "pharmacie la générale (4.57520, 13.68094)": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Pharmacies et distribution de médicaments"
        },
        "sainte thérèse": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "hôpital régional de bertoua": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "kk": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "centre hospitalier régional de bertoua": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "centre de santé intégrée de mokolo 1": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Centres de santé et soins de proximité"
        },
        "centre de vaccination international": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "délégation de la santé publique": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "fonds pour la promotion de la santé": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "eec paroisse d'enia": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "lieu de prière de grand évènement": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "le matinal": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hébergements et résidences touristiques"
        },
        "hotel sun city": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "hôtel la résidence": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "cible": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hébergements et résidences touristiques"
        },
        "hôtel le confluent": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "dr atangana dorine": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hébergements et résidences touristiques"
        },
        "atras sahague": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hébergements et résidences touristiques"
        },
        "hotel mansa": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "hôtel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "hôtel universel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "hôtel de paris": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "christianna hotel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "hôtel neslanne": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "hotel martino": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "société générale": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "scb cameroun": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "banque atlantique": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "afriland first bank": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "express union": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "banques et etablissements fincanciers": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "bicec": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "crédit communautaire d'afrique": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Microfinance et établissements de crédit"
        },
        "mtn cameroon": {
            "categorie": "Télécommunications et numérique",
            "sousCategorie": "Opérateurs télécoms, téléphonie et accès internet"
        },
        "tradex": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "green oil": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "oilibya (4.56605, 13.64995)": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "total bonis": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "africa petroleum": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "mrs (4.57514, 13.68135)": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "oilibya (4.57566, 13.68218)": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "total (4.57578, 13.68291)": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "total (4.57485, 13.67988)": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "total (4.57537, 13.67948)": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "mrs (4.57483, 13.66908)": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "bocom": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "blessing nkolbikon": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "blessing (4.57835, 13.69554)": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "total mandjou": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "blessing (4.58535, 13.72663)": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "radar de la gendarmerie poste de contrôle": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Police et gendarmerie"
        },
        "gendarmerie nationale (4.57880, 13.69844)": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Police et gendarmerie"
        },
        "gendarmerie nationale (4.57864, 13.68807)": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Police et gendarmerie"
        },
        "caserne de pompiers": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Pompiers et services de secours"
        },
        "commissariat": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Sécurité et protection civile"
        },
        "tribunal militaire": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "prison centrale de bertoua": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "dabadji bertoua ets douanla et freres": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "industrie forestiere (4.56044, 13.64483)": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "industrie forestiere (4.56286, 13.64414)": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "industrie forestiere (4.56156, 13.64565)": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "transport, entreposage et communication (4.56390, 13.64298)": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "transport, entreposage et communication (4.56135, 13.64666)": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "industrie forestiere (4.56440, 13.64796)": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        },
        "brasseries du cameroun": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Industrie agroalimentaire et transformation"
        },
        "centrale thermique de mokolo 4": {
            "categorie": "Industrie, BTP et artisanat",
            "sousCategorie": "Sites industriels, ateliers et production"
        }
    },
    lieux: {
        // --- LOISIRS, SPORTS, JARDINS ET LIEUX TOURISTIQUES (15 lieux) ---
        "stade (4.57678, 13.69758)": { lat: 4.5767847, lon: 13.6975791 },
        "complexe sportif de tigaza": { lat: 4.5703941, lon: 13.6787960 },
        "basket": { lat: 4.5776096, lon: 13.6978628 },
        "salle de gymnastique": { lat: 4.5774577, lon: 13.6985853 },
        "stade de handball (4.57768, 13.69816)": { lat: 4.5776764, lon: 13.6981636 },
        "stade (4.57686, 13.70104)": { lat: 4.5768644, lon: 13.7010409 },
        "stade de handball (4.57706, 13.70040)": { lat: 4.5770627, lon: 13.7004039 },
        "stade (4.58056, 13.70185)": { lat: 4.5805646, lon: 13.7018544 },
        "stade (4.58069, 13.70111)": { lat: 4.5806910, lon: 13.7011142 },
        "stade (4.58047, 13.70103)": { lat: 4.5804727, lon: 13.7010308 },
        "stade (4.58027, 13.70099)": { lat: 4.5802747, lon: 13.7009891 },
        "petit stade": { lat: 4.5778548, lon: 13.6985318 },
        "stade du 20 mai": { lat: 4.5788791, lon: 13.6771636 },
        "parc sembe lecco": { lat: 4.5819118, lon: 13.6784653 },
        "centre national de la jeunesse et des sports": { lat: 4.5772165, lon: 13.6976383 },
        // --- AGENCES DE VOYAGE, TRANSPORT, GARES ET INFRASTRUCTURES (11 lieux) ---
        "naral voyage": { lat: 4.5755102, lon: 13.6816293 },
        "voyages plus": { lat: 4.5745893, lon: 13.6717489 },
        "national voyages": { lat: 4.5748979, lon: 13.6715198 },
        "manglam": { lat: 4.5745662, lon: 13.6711785 },
        "over line voyages": { lat: 4.5748521, lon: 13.6707648 },
        "carrefour bonis": { lat: 4.5515606, lon: 13.6171415 },
        "danay express": { lat: 4.5752351, lon: 13.6759857 },
        "touristique express": { lat: 4.5749885, lon: 13.6726715 },
        "aéroport de bertoua": { lat: 4.5506254, lon: 13.7243609 },
        "pont sur le dja": { lat: 4.5780896, lon: 13.6939934 },
        "gare ndoumbi": { lat: 4.5738048, lon: 13.6822599 },
        // --- MARCHÉS, COMMERCES, SUPERMARCHÉS ET ESPACES COMMERCIAUX (11 lieux) ---
        "la mie dorée": { lat: 4.5748676, lon: 13.6762949 },
        "alimentation la référence": { lat: 4.5741260, lon: 13.6817177 },
        "alimentation du ministère du soya": { lat: 4.5738827, lon: 13.6817157 },
        "diva est": { lat: 4.5754857, lon: 13.6820418 },
        "socopral": { lat: 4.5748877, lon: 13.6802520 },
        "pain d'or": { lat: 4.5814955, lon: 13.6819298 },
        "bonjour (4.58370, 13.72179)": { lat: 4.5837018, lon: 13.7217864 },
        "marché ndoumbi": { lat: 4.5743260, lon: 13.6869630 },
        "petit marché": { lat: 4.5779885, lon: 13.7094143 },
        "bonjour (4.57548, 13.67949)": { lat: 4.5754845, lon: 13.6794901 },
        "marché moderne de nkolbikon": { lat: 4.5712338, lon: 13.6666655 },
        // --- RESTAURANTS, BARS, CAFÉS ET RESTAURATION (9 lieux) ---
        "chez barack obama": { lat: 4.5748002, lon: 13.6814124 },
        "cabaret le krystal": { lat: 4.5768270, lon: 13.6845699 },
        "le selfie": { lat: 4.5775126, lon: 13.6870615 },
        "belle étoile": { lat: 4.5799638, lon: 13.6840894 },
        "grand palace": { lat: 4.5748234, lon: 13.6765129 },
        "massayo bar": { lat: 4.5790840, lon: 13.7052612 },
        "soleil d'epices": { lat: 4.5795222, lon: 13.6768195 },
        "plume d'or": { lat: 4.5786250, lon: 13.7008771 },
        "pieds dans l'eau": { lat: 4.5848946, lon: 13.6700620 },
        // --- QUARTIERS, VILLAGES, LOCALITÉS ET SECTEURS HABITÉS (10 lieux) ---
        "bonis ii": { lat: 4.5089645, lon: 13.6163454 },
        "nganke": { lat: 4.4964439, lon: 13.6177969 },
        "bonis": { lat: 4.5519728, lon: 13.6165906 },
        "kano": { lat: 4.5844128, lon: 13.7182874 },
        "koumé": { lat: 4.6360998, lon: 13.6565245 },
        "bodomo": { lat: 4.5764894, lon: 13.6807190 },
        "tindamba": { lat: 4.5818286, lon: 13.6962588 },
        "kpokolota": { lat: 4.5853923, lon: 13.6865240 },
        "nkolbikon": { lat: 4.5739224, lon: 13.6652756 },
        "enia i": { lat: 4.5785371, lon: 13.6999834 },
        // --- ADMINISTRATIONS PUBLIQUES ET INSTITUTIONS (8 lieux) ---
        "communauté urbaine de bertoua": { lat: 4.5778283, lon: 13.6852417 },
        "campost": { lat: 4.5774315, lon: 13.6846700 },
        "services du gouverneur de la région est": { lat: 4.5767355, lon: 13.6830570 },
        "maison du parti rdpc": { lat: 4.5744447, lon: 13.6806317 },
        "delegation du travail et de la securite social": { lat: 4.5754238, lon: 13.6776422 },
        "mairie de bertoua 2ème": { lat: 4.5807595, lon: 13.6868187 },
        "délégation de la communication": { lat: 4.5755720, lon: 13.6765315 },
        "hôtel de ville de bertoua 1er": { lat: 4.5723874, lon: 13.6662309 },
        // --- ÉCOLES, ENSEIGNEMENT ET FORMATION (17 lieux) ---
        "ecole des infirmiers": { lat: 4.5799414, lon: 13.6857896 },
        "ces bertoua2": { lat: 4.5458237, lon: 13.6981919 },
        "ecole publique bertoua 2": { lat: 4.5492106, lon: 13.6942351 },
        "ecole catholique de bertoua 2": { lat: 4.5531268, lon: 13.6860100 },
        "lycée technique de nkolbikon": { lat: 4.5867696, lon: 13.6656438 },
        "lycée technique bilingue": { lat: 4.5812429, lon: 13.7166426 },
        "lycée bilingue de bertoua": { lat: 4.5771304, lon: 13.7012125 },
        "lycée scientifique de bertoua": { lat: 4.5794676, lon: 13.7015917 },
        "ecole publique d'enia": { lat: 4.5783948, lon: 13.7067073 },
        "institut le levant": { lat: 4.5761816, lon: 13.6960167 },
        "lycée de mokolo 4": { lat: 4.6088083, lon: 13.6775505 },
        "lycée technique de bertoua-kpokolota": { lat: 4.5862816, lon: 13.6879999 },
        "collège adventiste": { lat: 4.5743280, lon: 13.6758242 },
        "ecole des sage-femmes": { lat: 4.5799196, lon: 13.6864772 },
        "government bilingual high school": { lat: 4.5477481, lon: 13.6181747 },
        "centre linguistique": { lat: 4.5801572, lon: 13.6844690 },
        "université catholique bertoua": { lat: 4.5780932, lon: 13.6635983 },
        // --- SANTÉ, HÔPITAUX, CLINIQUES ET PHARMACIES (13 lieux) ---
        "pharmacie la générale (4.57464, 13.68187)": { lat: 4.5746379, lon: 13.6818732 },
        "pharmacie mokolo": { lat: 4.5792990, lon: 13.6841366 },
        "pharamacie de bertoua": { lat: 4.5756739, lon: 13.6827337 },
        "pharmacie galien": { lat: 4.5774887, lon: 13.6864220 },
        "pharmacie la générale (4.57520, 13.68094)": { lat: 4.5751983, lon: 13.6809435 },
        "sainte thérèse": { lat: 4.5356657, lon: 13.6145522 },
        "hôpital régional de bertoua": { lat: 4.5728340, lon: 13.6979219 },
        "kk": { lat: 4.5757538, lon: 13.6679835 },
        "centre hospitalier régional de bertoua": { lat: 4.5840973, lon: 13.6713420 },
        "centre de santé intégrée de mokolo 1": { lat: 4.5785559, lon: 13.6851292 },
        "centre de vaccination international": { lat: 4.5788770, lon: 13.6847381 },
        "délégation de la santé publique": { lat: 4.5783247, lon: 13.6853609 },
        "fonds pour la promotion de la santé": { lat: 4.5792031, lon: 13.6849780 },
        // --- LIEUX DE CULTE (2 lieux) ---
        "eec paroisse d'enia": { lat: 4.5837035, lon: 13.7061585 },
        "lieu de prière de grand évènement": { lat: 4.5757014, lon: 13.6972865 },
        // --- HÔTELS ET HÉBERGEMENTS (14 lieux) ---
        "le matinal": { lat: 4.5769639, lon: 13.6781212 },
        "hotel sun city": { lat: 4.5841407, lon: 13.6849682 },
        "hôtel la résidence": { lat: 4.5772715, lon: 13.6915078 },
        "cible": { lat: 4.5738683, lon: 13.6967663 },
        "hôtel le confluent": { lat: 4.5767702, lon: 13.7112570 },
        "dr atangana dorine": { lat: 4.5716062, lon: 13.7008092 },
        "atras sahague": { lat: 4.5837470, lon: 13.6638830 },
        "hotel mansa": { lat: 4.5884883, lon: 13.6825594 },
        "hôtel": { lat: 4.5725171, lon: 13.6573742 },
        "hôtel universel": { lat: 4.5749965, lon: 13.6786420 },
        "hôtel de paris": { lat: 4.5713215, lon: 13.6771920 },
        "christianna hotel": { lat: 4.5812466, lon: 13.6744118 },
        "hôtel neslanne": { lat: 4.5721901, lon: 13.6591741 },
        "hotel martino": { lat: 4.5590555, lon: 13.6397765 },
        // --- BANQUES ET SERVICES FINANCIERS (8 lieux) ---
        "société générale": { lat: 4.5748325, lon: 13.6817670 },
        "scb cameroun": { lat: 4.5754081, lon: 13.6819372 },
        "banque atlantique": { lat: 4.5748306, lon: 13.6749463 },
        "afriland first bank": { lat: 4.5752415, lon: 13.6811068 },
        "express union": { lat: 4.5794743, lon: 13.7069307 },
        "banques et etablissements fincanciers": { lat: 4.5753286, lon: 13.6816971 },
        "bicec": { lat: 4.5730467, lon: 13.6821616 },
        "crédit communautaire d'afrique": { lat: 4.5749827, lon: 13.6768761 },
        // --- TÉLÉCOMMUNICATIONS ET SERVICES NUMÉRIQUES (1 lieux) ---
        "mtn cameroon": { lat: 4.5749682, lon: 13.6819098 },
        // --- STATIONS-SERVICE ET DISTRIBUTION DE CARBURANT (16 lieux) ---
        "tradex": { lat: 4.5613549, lon: 13.6431113 },
        "green oil": { lat: 4.5512514, lon: 13.6210926 },
        "oilibya (4.56605, 13.64995)": { lat: 4.5660531, lon: 13.6499531 },
        "total bonis": { lat: 4.5296054, lon: 13.6115524 },
        "africa petroleum": { lat: 4.5793325, lon: 13.7088856 },
        "mrs (4.57514, 13.68135)": { lat: 4.5751447, lon: 13.6813491 },
        "oilibya (4.57566, 13.68218)": { lat: 4.5756584, lon: 13.6821837 },
        "total (4.57578, 13.68291)": { lat: 4.5757764, lon: 13.6829075 },
        "total (4.57485, 13.67988)": { lat: 4.5748452, lon: 13.6798770 },
        "total (4.57537, 13.67948)": { lat: 4.5753693, lon: 13.6794755 },
        "mrs (4.57483, 13.66908)": { lat: 4.5748315, lon: 13.6690809 },
        "bocom": { lat: 4.5503665, lon: 13.6168124 },
        "blessing nkolbikon": { lat: 4.5739264, lon: 13.6630601 },
        "blessing (4.57835, 13.69554)": { lat: 4.5783511, lon: 13.6955438 },
        "total mandjou": { lat: 4.5836467, lon: 13.7216698 },
        "blessing (4.58535, 13.72663)": { lat: 4.5853521, lon: 13.7266258 },
        // --- SÉCURITÉ, POLICE, SECOURS ET DÉFENSE CIVILE (5 lieux) ---
        "radar de la gendarmerie poste de contrôle": { lat: 4.4604427, lon: 13.6221914 },
        "gendarmerie nationale (4.57880, 13.69844)": { lat: 4.5788020, lon: 13.6984365 },
        "gendarmerie nationale (4.57864, 13.68807)": { lat: 4.5786360, lon: 13.6880681 },
        "caserne de pompiers": { lat: 4.5750405, lon: 13.6839596 },
        "commissariat": { lat: 4.5758360, lon: 13.6776232 },
        // --- JUSTICE ET INSTITUTIONS JUDICIAIRES (2 lieux) ---
        "tribunal militaire": { lat: 4.5785633, lon: 13.6980315 },
        "prison centrale de bertoua": { lat: 4.5834064, lon: 13.6877568 },
        // --- ZONES INDUSTRIELLES, ENTREPRISES ET SITES DE PRODUCTION (9 lieux) ---
        "dabadji bertoua ets douanla et freres": { lat: 4.5621476, lon: 13.6446287 },
        "industrie forestiere (4.56044, 13.64483)": { lat: 4.5604443, lon: 13.6448251 },
        "industrie forestiere (4.56286, 13.64414)": { lat: 4.5628575, lon: 13.6441356 },
        "industrie forestiere (4.56156, 13.64565)": { lat: 4.5615628, lon: 13.6456520 },
        "transport, entreposage et communication (4.56390, 13.64298)": { lat: 4.5638967, lon: 13.6429825 },
        "transport, entreposage et communication (4.56135, 13.64666)": { lat: 4.5613549, lon: 13.6466577 },
        "industrie forestiere (4.56440, 13.64796)": { lat: 4.5644046, lon: 13.6479641 },
        "brasseries du cameroun": { lat: 4.5723556, lon: 13.6730674 },
        "centrale thermique de mokolo 4": { lat: 4.6143525, lon: 13.6736246 },
    }
};
