var configBuea = {
    nom: "Buéa",
    urlCSV: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRvWNxEDeWycTb5jmVTf--_GfWOV4wRgST5Praj08zWCOMjgw1uDVpMOsnFxKbdAkPBUi3C0mNjbRBq/pub?output=csv",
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
        "Entrée du parc national": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Parcs, jardins et sites naturels de loisirs"
        },
        "Monument des Cinquantenaires": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Loisirs, tourisme et attractions"
        },
        "CHRDA": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Loisirs, tourisme et attractions"
        },
        "Chrd": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Loisirs, tourisme et attractions"
        },
        "Reach out": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Loisirs, tourisme et attractions"
        },
        "SPARKLANS": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Loisirs, tourisme et attractions"
        },
        "Monuments Qqs": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Loisirs, tourisme et attractions"
        },
        "Ancienne tribune a la place du defile": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Loisirs, tourisme et attractions"
        },
        "Findo&Edna Land": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Loisirs, tourisme et attractions"
        },
        "HIMS BUEA": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Loisirs, tourisme et attractions"
        },
        "Landmark Estate": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Loisirs, tourisme et attractions"
        },
        "Old Presidential Palace": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Loisirs, tourisme et attractions"
        },
        "Tennis Court": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Équipements sportifs et terrains de sport"
        },
        "Toefl and ielts": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Loisirs, tourisme et attractions"
        },
        "Alliance franco_ camerounaise": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Loisirs, tourisme et attractions"
        },
        "Molyko Stadium": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Équipements sportifs et terrains de sport"
        },
        "Buea Town Stadium": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Équipements sportifs et terrains de sport"
        },
        "Parc National du Mont Cameroun": {
            "categorie": "Loisirs, sport et espaces verts",
            "sousCategorie": "Parcs, jardins et sites naturels de loisirs"
        },
        "Mile 17": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "AGENCE DE VOYAGE AMOUR MEZAM": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Agences de voyage et tourisme"
        },
        "Musango": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "Bright rock limited": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "Automatic travel tourism": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Agences de voyage et tourisme"
        },
        "Grand Jeannot": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "Modial voyage": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "Ndiffsco travels": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Agences de voyage et tourisme"
        },
        "Sunny travel": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Agences de voyage et tourisme"
        },
        "GARE ROUTIÈRE MILE 17": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Gares routières et transport terrestre"
        },
        "Exteps travel & events": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Agences de voyage et tourisme"
        },
        "Bishop Rogan Collage": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "Njeiforbi Bakery": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "Bilingual Commercial and Business Centre": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "Bishop Jules Peter High School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "Universal Business Commercial Centre": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "Alpha provision gold store": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "Boulangerie (4.15869, 9.27198)": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "Chez André": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "Provision (4.15181, 9.24212)": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "Provision (4.15209, 9.24203)": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "SHOP CENTER": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "Nice cream njeiforbi": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "Boulangerie (4.15855, 9.28223)": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "BOULANGERIE NJEIFORBI CAMPER STREET": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "Njeiforbi bakery": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "NJEIFORBI": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "Beignetariat": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "Merci shop": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "Destiny Centre": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "Favour Shopping Centre": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "Canada shop": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "Oliver stwist supermarket": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "Njeiforbi": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "SUPERMARCHÉ ET BOULANGERIE NJEIFORBI": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "Fish master provision": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "Rock n roll wine shop": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "Fred modern fourniture": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "Qwin Henriette’s Hub": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Commerces, boutiques et centres commerciaux"
        },
        "Market Road": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "Marché de buéa": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "Small market": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "Marché de Muea": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "UB Market (4.14839, 9.28517)": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "UB Market (4.14868, 9.28539)": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "UB Market (4.14869, 9.28545)": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "UB Market (4.14851, 9.28542)": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "UB Market (4.14837, 9.28549)": {
            "categorie": "Commerce et distribution",
            "sousCategorie": "Marchés et halles commerciales"
        },
        "Snack": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "Tasty Fried Chicken": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "IYA": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "CURELF": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "Chicken place": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "\"Rhema Restaurant, Buea.\"": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "FRANKIE'S FOOD": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "Psalm23": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "Enjoy quality": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "SNACK BAR DREAM LOUNGE MOLYKOE": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Bars et établissements de nuit"
        },
        "Dream lounge(cabaret)": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Bars et établissements de nuit"
        },
        "Foot print": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "The lounge": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Bars et établissements de nuit"
        },
        "33 export bar": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Bars et établissements de nuit"
        },
        "Dolly complex": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "Suprême ebony": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "Burj khalifa": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "Las vegas": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "Afo-Akom bar": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Bars et établissements de nuit"
        },
        "Vip snack bar": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Bars et établissements de nuit"
        },
        "Bijoux snack": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "Network bar lamama": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Bars et établissements de nuit"
        },
        "Buel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "Roben iceland": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "Boisson": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "White House": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "Sa majeste bar": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Bars et établissements de nuit"
        },
        "Ton pieds mon pieds": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "Galaxy": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "WhatsApp": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "Soft hill": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "Feedwell garden": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "Chill": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "Wizzy restau": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "Food is ready": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "Ulis restaurant": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "Rotisserie": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "New approach restaurant": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "Brokwe's chill": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "Break fast lunch": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "Soft hill restaurant": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "Obama restaurant": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "Restaurant la reference": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "Prime cateres restaurant": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "Talking Stage": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "BIT Restau (4.16020, 9.29139)": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "ebude restorant": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "Propz Bistro Buea": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "ali khalil": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "Taste of Life": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "Restaurant IYA": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "Staff Canteen": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "Ten11 Seafood House By Chef Rash": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "BIT Restau (4.16017, 9.29141)": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Restaurants et restauration"
        },
        "UB Junction (4.15415, 9.29110)": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Malingo Junction (4.15607, 9.28806)": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Small-Soppo": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Blessing Station": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Chefferie de Lower Muea": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Villages et chefferies traditionnelles"
        },
        "Lower Muea": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Musaka": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Station BOCOM Muea": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "Wona Ma Vio": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Bokoko": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Bokwai": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Bolifamba (4.13622, 9.31136)": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Bonakanda": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Boniamavio": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Bova": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Bowanda": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Bwassa": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Ewonda": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Likombe": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Lissoka": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Mamu": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Muea": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Sasse": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Small Sopo": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Tole": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Bokwango": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Bolifamba (4.14800, 9.30250)": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Molyko": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Village Academique": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Villages et chefferies traditionnelles"
        },
        "Bokova": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Bitingui": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Mile 16": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Biaka Junction": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Bulu": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Malingo Junction (4.15611, 9.28812)": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "UB Junction (4.15424, 9.29112)": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Plusieurs tombes...": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "CARREFOUR MARCHÉ CENTRAL BUEA": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "PONT": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Bokwango junction": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "CARREFOUR BOKOAI": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Carrefour malingo": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "ROND POINT MILE 17": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Carrefour biaka": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "CARREFOUR STREET 7": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Carrefour Police": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "Carrefour bakweri": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "CARREFOUR STREET 2": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Carrefour long street": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Carrefour Mermoz": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Carrefour camp sic": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Carrefour greatsoppo": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Salma Square": {
            "categorie": "Quartiers et secteurs",
            "sousCategorie": "Quartiers, secteurs et zones habitées"
        },
        "Government Secondary School BOLIFAMBA": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "Government Nursery School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Government Primary School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Government Secondary School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "The Life Transformers Ministries Int'l": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Regional delegation of public health": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Consulate of Nigeria": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "\"Lycée technique (government technical high school, GTHS)\"": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "Government school likoko buea": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "Rédemption Rock ministries": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Minader": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Centre de coordination du plan dassistance humanitaire d' urgence": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Buea council service technique": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations territoriales et collectivités"
        },
        "Affaire sociale": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Service du gouverneur sud ouest": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Chambre dagriculture des peches de lelevage et des forets du cameroun": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Agence Nationale de Radioprotection": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Ministère de la justice délégation régionale": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations territoriales et collectivités"
        },
        "ELECAM délégation regionale": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Ministère des forêts et de la faune": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations territoriales et collectivités"
        },
        "SOWEDA Buea": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Environment et protection de la nature": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Service regional du cadastre sud ouest": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Ministère des arts et de la culture delegation regionale": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations territoriales et collectivités"
        },
        "Camtel buea": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Delegation regional minfof": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Armp": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Delegation regionale de l'habitat et du developement urbain": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "MINEPAT delegation regionale": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Mindcaf": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "MINMAP delegation regionale": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Minhdu": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Delegation regionale de l administration penitentiere": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Cefam buea": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Delegation regional minjec": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Delegation regional du travail et de la securite sociale": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Chefferie": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Delegation regionale de l'emploi et de la formation profesionelle": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Ministère de la decentralisation et du developement local": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations territoriales et collectivités"
        },
        "Ministère de communication buea": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations territoriales et collectivités"
        },
        "Delegation regionale du transport buea": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Ministère de l'elevage des peches et des industries animales Buea": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations territoriales et collectivités"
        },
        "Ministère de l'agriculture et du developement rural delegation regionale": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations territoriales et collectivités"
        },
        "CEFAM Buea": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Ministère de l'education de base delegation regionale": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations territoriales et collectivités"
        },
        "Hotel des finances buea": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Ministère de la fonction publique et de la reforme administrative delegation regionale": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations territoriales et collectivités"
        },
        "Ministère des enseignement secondaires delegation regionale": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations territoriales et collectivités"
        },
        "Ministère de sports et d'education physique delegation regionale": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations territoriales et collectivités"
        },
        "Inspection generale des enseignement s": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Ministry of finance Regional Taxes Centre": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations territoriales et collectivités"
        },
        "DÉLÉGATION MINTP": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "MINSEP (4.15440, 9.23913)": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Délégation MINTP": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "MINSEP (4.15198, 9.24176)": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Bokoko traditional council": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations territoriales et collectivités"
        },
        "GCE BOARD buea": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "CNPS": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "Prison central de buea": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "sous préfecture": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations territoriales et collectivités"
        },
        "Government High School Buea Town": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "Buea State Council": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations territoriales et collectivités"
        },
        "Social Affairs": {
            "categorie": "Administration, institutions et organismes publics",
            "sousCategorie": "Administrations et services publics"
        },
        "PAIDWA Panafrican institute of developement": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Bonadive Academic": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Ecole Publique Bilingue de Muea": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "Future Hope International Bilingual Nursery": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "St. Francis International Bilingual College": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "ACHAS University": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Achas University 1": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Achas University": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Advanced Regional Institute of Social Security (IRESSS)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Anchas Institut Of Higher Education": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Application Nursery School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "BEBS International Bilingual School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "Baptist Church and Baptist School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "Blessing Bilingual International Nursery and Primary School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Bo Centre": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Bonandive Academic Center": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Parents Mountain School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "CEC School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "CEFAM (4.15131, 9.23521)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "CEFAM (4.15254, 9.23587)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "CETIC": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Cambridge Institut": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Catholic Primary School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Centre d'Appui a l'Action Pedagogique": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Champions Comprehensive College": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "Charity Comprehensive Academic High School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "City Bilingual Nursery and Primary School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Comfort Educational Center": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Cradel Bilingual Nursery and Primary School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "ENAP": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Environemental Gorvenance Institut": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Faith Bilingual Academy": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Flexible Driving School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "Fomic Polytechnic": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Formal Deft School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "Francois Foundation": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Govenement Bilingual Nursery Primary School MUEA": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Governement High School Bolifamba": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "Governement High School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "Governement Pratice and Nursery School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Governement Primary School Bolifamba": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Governement Primary school Molyko": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Governement Secondary School LIONGO": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "High School Of Sisters therese": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "High School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "Higher Institut of Buisiness Management and Technology": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Higher Institut of Management Studies": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Higher Institut of Professionnal Studies - Cameroon": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Higher Institut of Professionnal Studies": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Holy Child Bilingual and Comprehensive College": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "IBiNS Institut of Biodiversity": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Institut Of Language": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Institut of Language for Interational Intergration (ILANI)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Integrety Nursery and Primary School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Integrity School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "Intercomphensise High School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "International Complex Primary School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "JFS Polytechnic": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Jamadianle Bilingual Nursery": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Kaplan International": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Leading Edge Trainning Centre": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Learning Leader Nursery And Primary School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Linguistic Center": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "MEBINUPS Nursery Bilingual and Primary School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "MINFOPRA": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Macbidol High School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "Mount Carmel Ladies School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "Mountain Kids": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "NCAQ Foundation": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Nursery School (4.12181, 9.24474)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Nursery School (4.14069, 9.24190)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Nursery School (4.14462, 9.24241)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Nursery and Primary School (4.16789, 9.27860)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Nursery and Primary School (4.17781, 9.28256)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Nursery school": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Offer Senator Nursery School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Oxford Nursery and Primary School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Panafrican School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "GPSS Small Soppo": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Primary School (4.15024, 9.23586)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Primary School (4.15209, 9.24685)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Primary School (4.15430, 9.27912)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Princess Diana Nursery and Primary School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Princeway International Bilingual School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "Qidnaps Nursery And Primary School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Redeemer's Bilingual International Nursery And Primary School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Saint Jude Catholic School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "ST. Mary catholic school": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "Saint Monica University": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Salvation Bilingual High School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "Saint Francis International School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "\"St, John Bosco Teacher Training School\"": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "Saint Jude Foundation": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Saint Sylvester Bilingual Nursery Primary School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "\"St, Theresa Bilingual College\"": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "Saint Theresa International School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "\"St, Veronique Bilingual Nursery and Primary school\"": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Summerset Bilingual College": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "Sunday School Day Care Complex": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "Teenage Mothers Institut": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "ZINDATAL Primary School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Zennith Evening High School (G.S.S.)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "GPSS Soppo": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Gps School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "Auto - école": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "Auto ecole midiki": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "Auto école djessa": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "City of god bilingual nursery and primary school": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Community education center": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Rhema skill acquisition center": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Presbyterian comprehensive secondary school": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "Daint joan of arc": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "École d'infirmière biaka": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "Hibmat (4.15792, 9.27757)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "École maternelle d'application": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Nabesk": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Princess diana nursery school": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Kingston memorial bilingual school": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "Gratia plena bilingual nursery primary School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Lady Bird": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "École maternelle de clerks quater": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Cammeroun Baptiste convention": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Garden of wisdom": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "BAMBINO NURSERY SCHOOL": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Hotribis Nursery and Primary School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement préscolaire et primaire"
        },
        "Sarifonpis (4.15087, 9.25855)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Sarifonpis (4.15400, 9.26065)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Christ centred": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Gs bokoko bonduma": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Rhema Skill Acquisition Centre": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "C.O.IC": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Buea Institute of Technology": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "St. Joseph's College": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "École Nationale Supérieure des Travaux Publics": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "University Of Buea": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Youth Aglow / Betthel Atlanta School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "Saint Cornelius School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "Lycee de molyko": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "Governement Teacher's Trainning Center": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Bokova High School": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement secondaire"
        },
        "Hibmat (4.15871, 9.28065)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "C.U.I.B": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Andankeng university (4.15527, 9.28923)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Andankeng university (4.15420, 9.28990)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Trust tech": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Faculty of Health and Medical Science": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "RHIBMS": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "CHITECHMA": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Catholic University Institute of Buea": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Biaka University Institute Buea (BUIB)": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "SUP'PTIC Buea": {
            "categorie": "Éducation, recherche et formation",
            "sousCategorie": "Enseignement supérieur et universitaire"
        },
        "Express Union": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "Unics PLC": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "BICEC": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "SGC": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "Banque Atlantique": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "Nfc bank": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "Eco bank": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "Bicec buea": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "CCA bank": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "Mtn vente de crédit": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Microfinance et établissements de crédit"
        },
        "Express Union Great soppo": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "Express exchange (4.16375, 9.23856)": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "Express Exchange": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "Buea P &T co-operative credit union ltd (4.16309, 9.23377)": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Microfinance et établissements de crédit"
        },
        "Express exchange (4.16960, 9.24028)": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "Micro finance (4.15790, 9.24330)": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "Microfinance (4.16959, 9.24030)": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Microfinance et établissements de crédit"
        },
        "1st trust (4.15707, 9.23903)": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "Mitaccul (4.15284, 9.29268)": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "BUEA P&T COOPERATIVE CREDIT UNUON": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Microfinance et établissements de crédit"
        },
        "Coopérative credit union": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Microfinance et établissements de crédit"
        },
        "Express union (4.15310, 9.29324)": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "Mitaccul (4.15384, 9.29119)": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "Renaprov": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "Christian development group": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "Express union (4.15864, 9.28063)": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "Credit union ltd": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Microfinance et établissements de crédit"
        },
        "Microfinance (4.15359, 9.25538)": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Microfinance et établissements de crédit"
        },
        "EXPRESS EXCHANGE (4.15262, 9.24164)": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "1st trust (4.15415, 9.25828)": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "Buea P &T co-operative credit union ltd (4.15724, 9.23205)": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Microfinance et établissements de crédit"
        },
        "Micro finance (4.15205, 9.24158)": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "Microfinance (4.16374, 9.23858)": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Microfinance et établissements de crédit"
        },
        "ntarinkon cooperative crédit union": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Microfinance et établissements de crédit"
        },
        "Express union (4.14969, 9.30069)": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "Muffa cameroun": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "EXPRESS EXCHANGE (4.14989, 9.30076)": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "Bomakak cooperative": {
            "categorie": "Banque, finance et assurance",
            "sousCategorie": "Banques et services financiers"
        },
        "BEBETA MEMORIAL COMMUNITY CLINIC BOKOAI": {
            "categorie": "Médias, culture et communication",
            "sousCategorie": "Patrimoine, monuments et sites historiques"
        },
        "PANUS Software Company": {
            "categorie": "Services professionnels et conseil",
            "sousCategorie": "Entreprises, bureaux et prestations de services"
        },
        "7Tech": {
            "categorie": "Services professionnels et conseil",
            "sousCategorie": "Entreprises, bureaux et prestations de services"
        },
        "Camtel (4.15402, 9.25830)": {
            "categorie": "Télécommunications et numérique",
            "sousCategorie": "Opérateurs télécoms, téléphonie et accès internet"
        },
        "Express exchange Buea iv branch": {
            "categorie": "Services professionnels et conseil",
            "sousCategorie": "Entreprises, bureaux et prestations de services"
        },
        "Eneo": {
            "categorie": "Services professionnels et conseil",
            "sousCategorie": "Entreprises, bureaux et prestations de services"
        },
        "Hysacam": {
            "categorie": "Services professionnels et conseil",
            "sousCategorie": "Entreprises, bureaux et prestations de services"
        },
        "Camwater": {
            "categorie": "Services professionnels et conseil",
            "sousCategorie": "Entreprises, bureaux et prestations de services"
        },
        "Pmuc": {
            "categorie": "Services professionnels et conseil",
            "sousCategorie": "Entreprises, bureaux et prestations de services"
        },
        "Zanu assurrances": {
            "categorie": "Services professionnels et conseil",
            "sousCategorie": "Entreprises, bureaux et prestations de services"
        },
        "Kenmarts graphic design & printing services": {
            "categorie": "Services professionnels et conseil",
            "sousCategorie": "Entreprises, bureaux et prestations de services"
        },
        "DHL express": {
            "categorie": "Services professionnels et conseil",
            "sousCategorie": "Entreprises, bureaux et prestations de services"
        },
        "Emmanuel entreprise": {
            "categorie": "Services professionnels et conseil",
            "sousCategorie": "Entreprises, bureaux et prestations de services"
        },
        "ORANGE": {
            "categorie": "Télécommunications et numérique",
            "sousCategorie": "Opérateurs télécoms, téléphonie et accès internet"
        },
        "MTN": {
            "categorie": "Télécommunications et numérique",
            "sousCategorie": "Opérateurs télécoms, téléphonie et accès internet"
        },
        "Multiline uk-cameroon": {
            "categorie": "Services professionnels et conseil",
            "sousCategorie": "Entreprises, bureaux et prestations de services"
        },
        "BTP": {
            "categorie": "Services professionnels et conseil",
            "sousCategorie": "Entreprises, bureaux et prestations de services"
        },
        "Camtel (4.15701, 9.28664)": {
            "categorie": "Télécommunications et numérique",
            "sousCategorie": "Opérateurs télécoms, téléphonie et accès internet"
        },
        "Cameroon Native Baptist Church": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "Full Gospel Church": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "Full Gospel Mission": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "Perfect Light Church": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "Presbyterian Church Health Service Dispensary": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "Adventist": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "AGCOM": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "Buea town mosque": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Mosquées et lieux de culte musulmans"
        },
        "Kingdom hall of jehovah": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "Presbyterian Church": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "World wide mission (4.15867, 9.28166)": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "Église baptiste (ndongo buea)": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "Full gospel bokoaï": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "CHRIST GOSPEL MISSION": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "City of God's delight assembly": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "Gethsemane baptist church": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "Christian missionary fellowship": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "Pcc": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "The apostolic church cameroon": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "\"REVIVAL CHAPEL INT\"\"L\"": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "Pcc _ cbc": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "Presbyterian church Great soppo": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "EEC paroisse de buea": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "PRESBYTERIAN CHURCH IN CAMEROON": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "Eglise adventiste": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "Témoin de jehovah": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "Kingdom hall of Jéhovah's Witness": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "PCC": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "Full gospel mission": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "The appostolique church": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "World wide mission (4.14045, 9.24196)": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "The chosen generation chapel": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "The redeemed christian church of god": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "Bokwaongo parish buea": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "Apostolic church bokwango": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "Bender baptist Church bokwaongo": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "Presbyterian church in cameroon": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "Kingdom Hall of Jehovah's Witnesses": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "Baptist Church": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "St. Charles Lwanga Parish": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Autres lieux de culte"
        },
        "Presbyterian Church Bomaka": {
            "categorie": "Religion et lieux de culte",
            "sousCategorie": "Églises et lieux de culte chrétiens"
        },
        "Hotel Mermoz": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "Lady L Hotel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "Executive Hotel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "Synode Office": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hébergements et résidences touristiques"
        },
        "Mariton Hotel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "Paramount": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hébergements et résidences touristiques"
        },
        "Mbahs": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hébergements et résidences touristiques"
        },
        "Nchos": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hébergements et résidences touristiques"
        },
        "Nhà công vụ SWT": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hébergements et résidences touristiques"
        },
        "Capitol Hotel Residence": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "White House Cité": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hébergements et résidences touristiques"
        },
        "Willy motel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "Hotel BA7": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "Silicon hotel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "ETA palace": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hébergements et résidences touristiques"
        },
        "El palacio": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hébergements et résidences touristiques"
        },
        "The pavilion": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hébergements et résidences touristiques"
        },
        "Hôtel venmark": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "Hotel Mermoz hall": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "Mandy guest house": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Auberges, lodges et maisons d’hôtes"
        },
        "Parlementeria flat hotel buea": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "Toilcam": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hébergements et résidences touristiques"
        },
        "\"Panus Software Ltd, Head Office\"": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hébergements et résidences touristiques"
        },
        "ebude hostel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hébergements et résidences touristiques"
        },
        "Presbyterian Mission Guest House": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Auberges, lodges et maisons d’hôtes"
        },
        "Blue Empire Hotel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "Deluxe Mansion": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hébergements et résidences touristiques"
        },
        "MelCaLes GUEST HOUSE": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Auberges, lodges et maisons d’hôtes"
        },
        "Fakoship Plaza": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hébergements et résidences touristiques"
        },
        "A1 Complex": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hébergements et résidences touristiques"
        },
        "Mountain hotel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "Chariot Hotel": {
            "categorie": "Tourisme, hôtellerie et restauration",
            "sousCategorie": "Hôtels et établissements hôteliers"
        },
        "Campost": {
            "categorie": "Médias, culture et communication",
            "sousCategorie": "Équipements culturels et communautaires"
        },
        "Campost Buea": {
            "categorie": "Médias, culture et communication",
            "sousCategorie": "Équipements culturels et communautaires"
        },
        "Maternity": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Amazing Pharmacy": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Pharmacies et distribution de médicaments"
        },
        "Manyemen Hospital": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Doctor Danbaba": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Good Sheperd Clinic": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Grosmelf Lab": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Health Centre": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Health District": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Kahwa Sumbele Medical Center": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Pharmacy Enamen": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Pharmacies et distribution de médicaments"
        },
        "Restoration Health Centre": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Royal Pharmacy": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Pharmacies et distribution de médicaments"
        },
        "Salvation Pharmacy": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Pharmacies et distribution de médicaments"
        },
        "Seven Day Health Center": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Centres de santé et soins de proximité"
        },
        "Winner's Pharmacy": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Pharmacies et distribution de médicaments"
        },
        "Revival power foundation clinic": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Morgue de buea": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Centre de dialyse": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "7th Days Adventist": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Garnison millitaire": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Enamen pharmacie": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Pharmacies et distribution de médicaments"
        },
        "Dr Chuwaga clinique": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "St albert": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Health for all foundation": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Mere thetesa": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Hope outreach": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Mount mary hospital": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Integrated Health Centre": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Fako heart center": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Buea health district and cross health center": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Centres de santé et soins de proximité"
        },
        "Buea Regional Hospital": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Health center": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Centres de santé et soins de proximité"
        },
        "Mountain Pharmacy": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Pharmacies et distribution de médicaments"
        },
        "Police Medical Center": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Medicare": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Medicare health Center": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Centres de santé et soins de proximité"
        },
        "Integrated health Center": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Centres de santé et soins de proximité"
        },
        "Military Hospital": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Saint Lukes Medical Centre": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Sainte Veronica Medical Centre": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Integrated Health Center": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Centres de santé et soins de proximité"
        },
        "Heart Land": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Saint John Heal Centre": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Compationate Health Center": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Centres de santé et soins de proximité"
        },
        "Dr FRU health Center": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Centres de santé et soins de proximité"
        },
        "Integrated Health Centre Molyko": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "KEBAH Health Center": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Centres de santé et soins de proximité"
        },
        "Molyko Hospital (INCOREHCC)": {
            "categorie": "Santé et action sanitaire",
            "sousCategorie": "Hôpitaux, cliniques et établissements de soins"
        },
        "Carrefour Check Point": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Carrefours et échangeurs"
        },
        "Paramount (4.15761, 9.28503)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "Paramount (4.15767, 9.28506)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "Kumba-Buea (4.21463, 9.34508)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "Malingo Street (4.15892, 9.29309)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "Mayor Ekema Street (4.15942, 9.28194)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "Bokova Road (4.17315, 9.28010)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "Malingo Street (4.15436, 9.28616)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "Tea Road (4.09449, 9.22737)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "Borstal Street": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "Mayor Ekema Street (4.16084, 9.28864)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "Bokwango Road": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "Bulu Blind Street": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "Molyko Avenue (D61) (4.15451, 9.29034)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "Babuti Street": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "Tea Road (Long Street)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "Tole Malingo Road (4.13536, 9.25755)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "Bokova Road (4.19699, 9.27601)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "National Rd. D-61 (4.15574, 9.25314)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "Bukwai Road": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "Kumba-Buea (4.15736, 9.29897)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "GCE Board Avenue": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "Tea Road(Long Street)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "Tea Road (4.14101, 9.24293)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "Great Soppo-Bukwae Road": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "Molyko Avenue (D61) (4.15463, 9.29034)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "GCE Board Avenue [D61]": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "National Rd. D-61 (4.15583, 9.25318)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "Kumba-Buea (4.15055, 9.29990)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "Kumba-Buea (4.15055, 9.29999)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "Tole Malingo Road (4.14264, 9.27490)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "Tole Malingo Road (4.14236, 9.27433)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "Tole Malingo Road (4.14098, 9.27175)": {
            "categorie": "Infrastructures et voirie",
            "sousCategorie": "Routes, rues et axes de circulation"
        },
        "CDE": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "Stream": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "Mile 18 Stream (4.16633, 9.29466)": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "NDONGO STREAM": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "Mile 18 Stream (4.15991, 9.30648)": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "Mile 18 Stream (4.16400, 9.29893)": {
            "categorie": "Transport, voyages et logistique",
            "sousCategorie": "Transport et services de mobilité"
        },
        "police station": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Police et gendarmerie"
        },
        "Police": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Police et gendarmerie"
        },
        "Commissariat central buea": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Sécurité et protection civile"
        },
        "Commissariat du 1er arrondissemnt buea town": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Sécurité et protection civile"
        },
        "Compagnie de gendarmerie": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Police et gendarmerie"
        },
        "Legion de gendarmerie": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Police et gendarmerie"
        },
        "Brigade de buea": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Sécurité et protection civile"
        },
        "Police Camp": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Police et gendarmerie"
        },
        "Gandarmerie": {
            "categorie": "Sécurité et services de secours",
            "sousCategorie": "Sécurité et protection civile"
        },
        "TOTAL Buéa": {
            "categorie": "Services professionnels et conseil",
            "sousCategorie": "Services de proximité — activité à confirmer"
        },
        "Bocom": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "MRS": {
            "categorie": "Services professionnels et conseil",
            "sousCategorie": "Services de proximité — activité à confirmer"
        },
        "Oilshen": {
            "categorie": "Services professionnels et conseil",
            "sousCategorie": "Services de proximité — activité à confirmer"
        },
        "Tradex": {
            "categorie": "Énergie, eau et environnement",
            "sousCategorie": "Stations-service et distribution de carburant"
        },
        "Blessing": {
            "categorie": "Services professionnels et conseil",
            "sousCategorie": "Services de proximité — activité à confirmer"
        },
        "Capogco Plc": {
            "categorie": "Services professionnels et conseil",
            "sousCategorie": "Services de proximité — activité à confirmer"
        },
        "CRTV": {
            "categorie": "Services professionnels et conseil",
            "sousCategorie": "Services de proximité — activité à confirmer"
        }
    },
    lieux: {
        // --- LOISIRS, SPORTS, JARDINS ET LIEUX TOURISTIQUES (18 lieux) ---
        "Entrée du parc national": { lat: 4.1735876, lon: 9.2107130 },
        "Monument des Cinquantenaires": { lat: 4.1578364, lon: 9.2300847 },
        "CHRDA": { lat: 4.1555822, lon: 9.2606741 },
        "Chrd": { lat: 4.1562027, lon: 9.2608654 },
        "Reach out": { lat: 4.1277775, lon: 9.2481718 },
        "SPARKLANS": { lat: 4.1526854, lon: 9.2931485 },
        "Monuments Qqs": { lat: 4.1539861, lon: 9.2911232 },
        "Ancienne tribune a la place du defile": { lat: 4.1534047, lon: 9.2430170 },
        "Findo&Edna Land": { lat: 4.1362284, lon: 9.2875012 },
        "HIMS BUEA": { lat: 4.1621371, lon: 9.2938041 },
        "Landmark Estate": { lat: 4.1617646, lon: 9.2945472 },
        "Old Presidential Palace": { lat: 4.1570426, lon: 9.2287676 },
        "Tennis Court": { lat: 4.1466506, lon: 9.2896165 },
        "Toefl and ielts": { lat: 4.1554745, lon: 9.2885823 },
        "Alliance franco_ camerounaise": { lat: 4.1538811, lon: 9.2443377 },
        "Molyko Stadium": { lat: 4.1613981, lon: 9.2792737 },
        "Buea Town Stadium": { lat: 4.1614352, lon: 9.2366081 },
        "Parc National du Mont Cameroun": { lat: 4.2181876, lon: 9.1537452 },
        // --- AGENCES DE VOYAGE ET TRANSPORT (11 lieux) ---
        "Mile 17": { lat: 4.1502427, lon: 9.3001245 },
        "AGENCE DE VOYAGE AMOUR MEZAM": { lat: 4.1497996, lon: 9.3013130 },
        "Musango": { lat: 4.1503539, lon: 9.3009838 },
        "Bright rock limited": { lat: 4.1564057, lon: 9.2877968 },
        "Automatic travel tourism": { lat: 4.1573790, lon: 9.2905041 },
        "Grand Jeannot": { lat: 4.1502673, lon: 9.3011855 },
        "Modial voyage": { lat: 4.1504265, lon: 9.3006861 },
        "Ndiffsco travels": { lat: 4.1541546, lon: 9.2589645 },
        "Sunny travel": { lat: 4.1566016, lon: 9.2655491 },
        "GARE ROUTIÈRE MILE 17": { lat: 4.1508047, lon: 9.3005202 },
        "Exteps travel & events": { lat: 4.1561938, lon: 9.2884846 },
        // --- MARCHÉS, COMMERCES, SUPERMARCHÉS ET ESPACES COMMERCIAUX (37 lieux) ---
        "Bishop Rogan Collage": { lat: 4.1293719, lon: 9.2455568 },
        "Njeiforbi Bakery": { lat: 4.1549478, lon: 9.2905640 },
        "Bilingual Commercial and Business Centre": { lat: 4.1551170, lon: 9.2841780 },
        "Bishop Jules Peter High School": { lat: 4.1365242, lon: 9.2202645 },
        "Universal Business Commercial Centre": { lat: 4.1585684, lon: 9.2811468 },
        "Alpha provision gold store": { lat: 4.1531355, lon: 9.2530079 },
        "Boulangerie (4.15869, 9.27198)": { lat: 4.1586882, lon: 9.2719788 },
        "Chez André": { lat: 4.1571794, lon: 9.2677892 },
        "Provision (4.15181, 9.24212)": { lat: 4.1518065, lon: 9.2421206 },
        "Provision (4.15209, 9.24203)": { lat: 4.1520910, lon: 9.2420301 },
        "SHOP CENTER": { lat: 4.1528442, lon: 9.2419078 },
        "Nice cream njeiforbi": { lat: 4.1570338, lon: 9.2855056 },
        "Boulangerie (4.15855, 9.28223)": { lat: 4.1585475, lon: 9.2822312 },
        "BOULANGERIE NJEIFORBI CAMPER STREET": { lat: 4.1539130, lon: 9.2519715 },
        "Njeiforbi bakery": { lat: 4.1527168, lon: 9.2417377 },
        "NJEIFORBI": { lat: 4.1526197, lon: 9.2417492 },
        "Beignetariat": { lat: 4.1454588, lon: 9.2371537 },
        "Merci shop": { lat: 4.1520434, lon: 9.2420468 },
        "Destiny Centre": { lat: 4.1589424, lon: 9.2824144 },
        "Favour Shopping Centre": { lat: 4.1570660, lon: 9.2865141 },
        "Canada shop": { lat: 4.1575041, lon: 9.2856787 },
        "Oliver stwist supermarket": { lat: 4.1566989, lon: 9.2893745 },
        "Njeiforbi": { lat: 4.1498881, lon: 9.3004945 },
        "SUPERMARCHÉ ET BOULANGERIE NJEIFORBI": { lat: 4.1498742, lon: 9.3004599 },
        "Fish master provision": { lat: 4.1520139, lon: 9.2998194 },
        "Rock n roll wine shop": { lat: 4.1656694, lon: 9.2674696 },
        "Fred modern fourniture": { lat: 4.1545764, lon: 9.2993702 },
        "Qwin Henriette’s Hub": { lat: 4.1599334, lon: 9.2849511 },
        "Market Road": { lat: 4.1601710, lon: 9.2352571 },
        "Marché de buéa": { lat: 4.1711006, lon: 9.2797842 },
        "Small market": { lat: 4.1579019, lon: 9.2525341 },
        "Marché de Muea": { lat: 4.1711169, lon: 9.3030172 },
        "UB Market (4.14839, 9.28517)": { lat: 4.1483948, lon: 9.2851729 },
        "UB Market (4.14868, 9.28539)": { lat: 4.1486754, lon: 9.2853918 },
        "UB Market (4.14869, 9.28545)": { lat: 4.1486869, lon: 9.2854474 },
        "UB Market (4.14851, 9.28542)": { lat: 4.1485125, lon: 9.2854218 },
        "UB Market (4.14837, 9.28549)": { lat: 4.1483743, lon: 9.2854866 },
        // --- RESTAURANTS, BARS, CAFÉS ET ÉTABLISSEMENTS DE RESTAURATION (54 lieux) ---
        "Snack": { lat: 4.1507826, lon: 9.2951340 },
        "Tasty Fried Chicken": { lat: 4.1550026, lon: 9.2901721 },
        "IYA": { lat: 4.1535689, lon: 9.2445182 },
        "CURELF": { lat: 4.1553803, lon: 9.2493036 },
        "Chicken place": { lat: 4.1525222, lon: 9.2605910 },
        "\"Rhema Restaurant, Buea.\"": { lat: 4.1579032, lon: 9.2678861 },
        "FRANKIE'S FOOD": { lat: 4.1526089, lon: 9.2417066 },
        "Psalm23": { lat: 4.1503157, lon: 9.2600994 },
        "Enjoy quality": { lat: 4.1497389, lon: 9.3000915 },
        "SNACK BAR DREAM LOUNGE MOLYKOE": { lat: 4.1521610, lon: 9.2938569 },
        "Dream lounge(cabaret)": { lat: 4.1522285, lon: 9.2939428 },
        "Foot print": { lat: 4.1509721, lon: 9.2951137 },
        "The lounge": { lat: 4.1572261, lon: 9.2895893 },
        "33 export bar": { lat: 4.1566157, lon: 9.2891579 },
        "Dolly complex": { lat: 4.1552842, lon: 9.2871909 },
        "Suprême ebony": { lat: 4.1571182, lon: 9.2864176 },
        "Burj khalifa": { lat: 4.1586677, lon: 9.2817387 },
        "Las vegas": { lat: 4.1569619, lon: 9.2854602 },
        "Afo-Akom bar": { lat: 4.1613870, lon: 9.2663602 },
        "Vip snack bar": { lat: 4.1571400, lon: 9.2676499 },
        "Bijoux snack": { lat: 4.1549370, lon: 9.2605254 },
        "Network bar lamama": { lat: 4.1553674, lon: 9.2628445 },
        "Buel": { lat: 4.1562883, lon: 9.2642799 },
        "Roben iceland": { lat: 4.1515454, lon: 9.2608585 },
        "Boisson": { lat: 4.1517542, lon: 9.2424274 },
        "White House": { lat: 4.1525502, lon: 9.2420490 },
        "Sa majeste bar": { lat: 4.1447830, lon: 9.2415838 },
        "Ton pieds mon pieds": { lat: 4.1453318, lon: 9.2414971 },
        "Galaxy": { lat: 4.1451141, lon: 9.2416873 },
        "WhatsApp": { lat: 4.1454169, lon: 9.2370650 },
        "Soft hill": { lat: 4.1409031, lon: 9.2290176 },
        "Feedwell garden": { lat: 4.1524560, lon: 9.2935929 },
        "Chill": { lat: 4.1566356, lon: 9.2873338 },
        "Wizzy restau": { lat: 4.1570223, lon: 9.2865822 },
        "Food is ready": { lat: 4.1622155, lon: 9.2666467 },
        "Ulis restaurant": { lat: 4.1571911, lon: 9.2655234 },
        "Rotisserie": { lat: 4.1525388, lon: 9.2605792 },
        "New approach restaurant": { lat: 4.1546983, lon: 9.2612854 },
        "Brokwe's chill": { lat: 4.1547468, lon: 9.2615472 },
        "Break fast lunch": { lat: 4.1530472, lon: 9.2608623 },
        "Soft hill restaurant": { lat: 4.1536643, lon: 9.2534629 },
        "Obama restaurant": { lat: 4.1540021, lon: 9.2547137 },
        "Restaurant la reference": { lat: 4.1535044, lon: 9.2472714 },
        "Prime cateres restaurant": { lat: 4.1515783, lon: 9.2398998 },
        "Talking Stage": { lat: 4.1536253, lon: 9.2914374 },
        "BIT Restau (4.16020, 9.29139)": { lat: 4.1601986, lon: 9.2913949 },
        "ebude restorant": { lat: 4.1512028, lon: 9.2584280 },
        "Propz Bistro Buea": { lat: 4.1570389, lon: 9.2864004 },
        "ali khalil": { lat: 4.1563167, lon: 9.2321096 },
        "Taste of Life": { lat: 4.1604984, lon: 9.2877781 },
        "Restaurant IYA": { lat: 4.1540520, lon: 9.2447891 },
        "Staff Canteen": { lat: 4.1474253, lon: 9.2862317 },
        "Ten11 Seafood House By Chef Rash": { lat: 4.1598099, lon: 9.2829882 },
        "BIT Restau (4.16017, 9.29141)": { lat: 4.1601735, lon: 9.2914109 },
        // --- QUARTIERS, VILLAGES, LOCALITÉS ET SECTEURS HABITÉS (53 lieux) ---
        "UB Junction (4.15415, 9.29110)": { lat: 4.1541511, lon: 9.2910976 },
        "Malingo Junction (4.15607, 9.28806)": { lat: 4.1560679, lon: 9.2880557 },
        "Small-Soppo": { lat: 4.1469279, lon: 9.2415169 },
        "Blessing Station": { lat: 4.1423535, lon: 9.3070681 },
        "Chefferie de Lower Muea": { lat: 4.1700485, lon: 9.3020026 },
        "Lower Muea": { lat: 4.1704922, lon: 9.2994642 },
        "Musaka": { lat: 4.1709476, lon: 9.3138712 },
        "Station BOCOM Muea": { lat: 4.1691897, lon: 9.3018915 },
        "Wona Ma Vio": { lat: 4.1788716, lon: 9.3034018 },
        "Bokoko": { lat: 4.1543436, lon: 9.2707471 },
        "Bokwai": { lat: 4.1701626, lon: 9.2699715 },
        "Bolifamba (4.13622, 9.31136)": { lat: 4.1362197, lon: 9.3113582 },
        "Bonakanda": { lat: 4.2060835, lon: 9.2737666 },
        "Boniamavio": { lat: 4.1507958, lon: 9.3235425 },
        "Bova": { lat: 4.1871444, lon: 9.2632094 },
        "Bowanda": { lat: 4.1413881, lon: 9.3211494 },
        "Bwassa": { lat: 4.1158514, lon: 9.2116141 },
        "Ewonda": { lat: 4.1769192, lon: 9.2543719 },
        "Likombe": { lat: 4.1063788, lon: 9.1996219 },
        "Lissoka": { lat: 4.2139223, lon: 9.3029847 },
        "Mamu": { lat: 4.2051954, lon: 9.3199298 },
        "Muea": { lat: 4.1703879, lon: 9.3071177 },
        "Sasse": { lat: 4.1140877, lon: 9.2274789 },
        "Small Sopo": { lat: 4.1241065, lon: 9.2528489 },
        "Tole": { lat: 4.1149041, lon: 9.2458106 },
        "Bokwango": { lat: 4.1343413, lon: 9.2211932 },
        "Bolifamba (4.14800, 9.30250)": { lat: 4.1479965, lon: 9.3024995 },
        "Molyko": { lat: 4.1591154, lon: 9.2805172 },
        "Village Academique": { lat: 4.1573510, lon: 9.2850370 },
        "Bokova": { lat: 4.1951481, lon: 9.2780796 },
        "Bitingui": { lat: 4.1742487, lon: 9.2807099 },
        "Mile 16": { lat: 4.1427084, lon: 9.3059618 },
        "Biaka Junction": { lat: 4.1589683, lon: 9.2746595 },
        "Bulu": { lat: 4.1419026, lon: 9.3009848 },
        "Malingo Junction (4.15611, 9.28812)": { lat: 4.1561090, lon: 9.2881157 },
        "UB Junction (4.15424, 9.29112)": { lat: 4.1542396, lon: 9.2911151 },
        "Plusieurs tombes...": { lat: 4.1646658, lon: 9.2421681 },
        "CARREFOUR MARCHÉ CENTRAL BUEA": { lat: 4.1716516, lon: 9.2784590 },
        "PONT": { lat: 4.1545746, lon: 9.2471724 },
        "Bokwango junction": { lat: 4.1400455, lon: 9.2275064 },
        "CARREFOUR BOKOAI": { lat: 4.1684634, lon: 9.2682348 },
        "Carrefour malingo": { lat: 4.1561230, lon: 9.2881373 },
        "ROND POINT MILE 17": { lat: 4.1502674, lon: 9.2999791 },
        "Carrefour biaka": { lat: 4.1586800, lon: 9.2730540 },
        "CARREFOUR STREET 7": { lat: 4.1556920, lon: 9.2486469 },
        "Carrefour Police": { lat: 4.1561909, lon: 9.2317370 },
        "Carrefour bakweri": { lat: 4.1520299, lon: 9.2532851 },
        "CARREFOUR STREET 2": { lat: 4.1541188, lon: 9.2516862 },
        "Carrefour long street": { lat: 4.1502212, lon: 9.2380827 },
        "Carrefour Mermoz": { lat: 4.1465555, lon: 9.2404850 },
        "Carrefour camp sic": { lat: 4.1400529, lon: 9.2353133 },
        "Carrefour greatsoppo": { lat: 4.1392378, lon: 9.2437120 },
        "Salma Square": { lat: 4.1099963, lon: 9.3090088 },
        // --- ADMINISTRATIONS, SERVICES PUBLICS ET INSTITUTIONS (63 lieux) ---
        "Government Secondary School BOLIFAMBA": { lat: 4.1429062, lon: 9.2997393 },
        "Government Nursery School": { lat: 4.1606611, lon: 9.2347750 },
        "Government Primary School": { lat: 4.1568950, lon: 9.2501310 },
        "Government Secondary School": { lat: 4.1382959, lon: 9.2276852 },
        "The Life Transformers Ministries Int'l": { lat: 4.1668692, lon: 9.2970380 },
        "Regional delegation of public health": { lat: 4.1522233, lon: 9.2341302 },
        "Consulate of Nigeria": { lat: 4.1478984, lon: 9.2287165 },
        "\"Lycée technique (government technical high school, GTHS)\"": { lat: 4.1569777, lon: 9.2776259 },
        "Government school likoko buea": { lat: 4.1390942, lon: 9.2275234 },
        "Rédemption Rock ministries": { lat: 4.1511722, lon: 9.2431886 },
        "Minader": { lat: 4.1376651, lon: 9.2443269 },
        "Centre de coordination du plan dassistance humanitaire d' urgence": { lat: 4.1640860, lon: 9.2400384 },
        "Buea council service technique": { lat: 4.1644751, lon: 9.2393088 },
        "Affaire sociale": { lat: 4.1591197, lon: 9.2333114 },
        "Service du gouverneur sud ouest": { lat: 4.1579651, lon: 9.2290736 },
        "Chambre dagriculture des peches de lelevage et des forets du cameroun": { lat: 4.1555015, lon: 9.2339674 },
        "Agence Nationale de Radioprotection": { lat: 4.1545136, lon: 9.2322727 },
        "Ministère de la justice délégation régionale": { lat: 4.1563951, lon: 9.2336209 },
        "ELECAM délégation regionale": { lat: 4.1558209, lon: 9.2330985 },
        "Ministère des forêts et de la faune": { lat: 4.1560900, lon: 9.2326840 },
        "SOWEDA Buea": { lat: 4.1557757, lon: 9.2313267 },
        "Environment et protection de la nature": { lat: 4.1580555, lon: 9.2312392 },
        "Service regional du cadastre sud ouest": { lat: 4.1578200, lon: 9.2313314 },
        "Ministère des arts et de la culture delegation regionale": { lat: 4.1546134, lon: 9.2339017 },
        "Camtel buea": { lat: 4.1573465, lon: 9.2332964 },
        "Delegation regional minfof": { lat: 4.1568434, lon: 9.2328828 },
        "Armp": { lat: 4.1538601, lon: 9.2337258 },
        "Delegation regionale de l'habitat et du developement urbain": { lat: 4.1537294, lon: 9.2336158 },
        "MINEPAT delegation regionale": { lat: 4.1539214, lon: 9.2341479 },
        "Mindcaf": { lat: 4.1537773, lon: 9.2336918 },
        "MINMAP delegation regionale": { lat: 4.1537697, lon: 9.2341556 },
        "Minhdu": { lat: 4.1536986, lon: 9.2336089 },
        "Delegation regionale de l administration penitentiere": { lat: 4.1538230, lon: 9.2341834 },
        "Cefam buea": { lat: 4.1534505, lon: 9.2376167 },
        "Delegation regional minjec": { lat: 4.1543461, lon: 9.2367256 },
        "Delegation regional du travail et de la securite sociale": { lat: 4.1541902, lon: 9.2359584 },
        "Chefferie": { lat: 4.1470458, lon: 9.2445096 },
        "Delegation regionale de l'emploi et de la formation profesionelle": { lat: 4.1519411, lon: 9.2349791 },
        "Ministère de la decentralisation et du developement local": { lat: 4.1520915, lon: 9.2361099 },
        "Ministère de communication buea": { lat: 4.1518987, lon: 9.2363645 },
        "Delegation regionale du transport buea": { lat: 4.1515104, lon: 9.2355134 },
        "Ministère de l'elevage des peches et des industries animales Buea": { lat: 4.1519012, lon: 9.2351457 },
        "Ministère de l'agriculture et du developement rural delegation regionale": { lat: 4.1526212, lon: 9.2359479 },
        "CEFAM Buea": { lat: 4.1522818, lon: 9.2362642 },
        "Ministère de l'education de base delegation regionale": { lat: 4.1514665, lon: 9.2375742 },
        "Hotel des finances buea": { lat: 4.1520579, lon: 9.2380011 },
        "Ministère de la fonction publique et de la reforme administrative delegation regionale": { lat: 4.1520811, lon: 9.2376102 },
        "Ministère des enseignement secondaires delegation regionale": { lat: 4.1517648, lon: 9.2372065 },
        "Ministère de sports et d'education physique delegation regionale": { lat: 4.1515899, lon: 9.2371937 },
        "Inspection generale des enseignement s": { lat: 4.1515534, lon: 9.2368508 },
        "Ministry of finance Regional Taxes Centre": { lat: 4.1522585, lon: 9.2372528 },
        "DÉLÉGATION MINTP": { lat: 4.1531424, lon: 9.2402709 },
        "MINSEP (4.15440, 9.23913)": { lat: 4.1544049, lon: 9.2391286 },
        "Délégation MINTP": { lat: 4.1507214, lon: 9.2428995 },
        "MINSEP (4.15198, 9.24176)": { lat: 4.1519839, lon: 9.2417572 },
        "Bokoko traditional council": { lat: 4.1585975, lon: 9.2685416 },
        "GCE BOARD buea": { lat: 4.1599876, lon: 9.2755012 },
        "CNPS": { lat: 4.1492519, lon: 9.3017151 },
        "Prison central de buea": { lat: 4.1561437, lon: 9.2380690 },
        "sous préfecture": { lat: 4.1563636, lon: 9.2309086 },
        "Government High School Buea Town": { lat: 4.1621006, lon: 9.2376814 },
        "Buea State Council": { lat: 4.1571767, lon: 9.2341906 },
        "Social Affairs": { lat: 4.1524872, lon: 9.2443161 },
        // --- ÉTABLISSEMENTS SCOLAIRES, UNIVERSITÉS ET FORMATION (152 lieux) ---
        "PAIDWA Panafrican institute of developement": { lat: 4.1513696, lon: 9.2348373 },
        "Bonadive Academic": { lat: 4.1680220, lon: 9.3035224 },
        "Ecole Publique Bilingue de Muea": { lat: 4.1694443, lon: 9.3046828 },
        "Future Hope International Bilingual Nursery": { lat: 4.1387863, lon: 9.3073738 },
        "St. Francis International Bilingual College": { lat: 4.1717098, lon: 9.3050359 },
        "ACHAS University": { lat: 4.1539930, lon: 9.2740400 },
        "Achas University 1": { lat: 4.1596075, lon: 9.2732788 },
        "Achas University": { lat: 4.1583793, lon: 9.2744174 },
        "Advanced Regional Institute of Social Security (IRESSS)": { lat: 4.1572371, lon: 9.2998304 },
        "Anchas Institut Of Higher Education": { lat: 4.1553940, lon: 9.2870250 },
        "Application Nursery School": { lat: 4.1518342, lon: 9.2364444 },
        "BEBS International Bilingual School": { lat: 4.1622152, lon: 9.2988185 },
        "Baptist Church and Baptist School": { lat: 4.1381540, lon: 9.3086492 },
        "Blessing Bilingual International Nursery and Primary School": { lat: 4.1725023, lon: 9.2836358 },
        "Bo Centre": { lat: 4.1553789, lon: 9.2891423 },
        "Bonandive Academic Center": { lat: 4.1682578, lon: 9.3033406 },
        "Parents Mountain School": { lat: 4.1451593, lon: 9.2352033 },
        "CEC School": { lat: 4.1565530, lon: 9.2602530 },
        "CEFAM (4.15131, 9.23521)": { lat: 4.1513083, lon: 9.2352148 },
        "CEFAM (4.15254, 9.23587)": { lat: 4.1525449, lon: 9.2358697 },
        "CETIC": { lat: 4.1762726, lon: 9.2554660 },
        "Cambridge Institut": { lat: 4.1526306, lon: 9.2889708 },
        "Catholic Primary School": { lat: 4.1153280, lon: 9.2404070 },
        "Centre d'Appui a l'Action Pedagogique": { lat: 4.1514867, lon: 9.2368232 },
        "Champions Comprehensive College": { lat: 4.1476078, lon: 9.3104147 },
        "Charity Comprehensive Academic High School": { lat: 4.1426269, lon: 9.3090633 },
        "City Bilingual Nursery and Primary School": { lat: 4.1585659, lon: 9.2806880 },
        "Comfort Educational Center": { lat: 4.1702280, lon: 9.3035265 },
        "Cradel Bilingual Nursery and Primary School": { lat: 4.1568969, lon: 9.2773858 },
        "ENAP": { lat: 4.1548145, lon: 9.2417911 },
        "Environemental Gorvenance Institut": { lat: 4.1580770, lon: 9.2862600 },
        "Faith Bilingual Academy": { lat: 4.1547814, lon: 9.3031016 },
        "Flexible Driving School": { lat: 4.1557011, lon: 9.2623120 },
        "Fomic Polytechnic": { lat: 4.1548430, lon: 9.2605690 },
        "Formal Deft School": { lat: 4.1577965, lon: 9.3034212 },
        "Francois Foundation": { lat: 4.1570690, lon: 9.2658920 },
        "Govenement Bilingual Nursery Primary School MUEA": { lat: 4.1740341, lon: 9.2997902 },
        "Governement High School Bolifamba": { lat: 4.1406200, lon: 9.3045390 },
        "Governement High School": { lat: 4.1410790, lon: 9.2303510 },
        "Governement Pratice and Nursery School": { lat: 4.1528304, lon: 9.3083006 },
        "Governement Primary School Bolifamba": { lat: 4.1451093, lon: 9.3060494 },
        "Governement Primary school Molyko": { lat: 4.1577185, lon: 9.2938048 },
        "Governement Secondary School LIONGO": { lat: 4.1778146, lon: 9.3069557 },
        "High School Of Sisters therese": { lat: 4.1553490, lon: 9.2869970 },
        "High School": { lat: 4.1118690, lon: 9.2452970 },
        "Higher Institut of Buisiness Management and Technology": { lat: 4.1622834, lon: 9.2832638 },
        "Higher Institut of Management Studies": { lat: 4.1527467, lon: 9.2926652 },
        "Higher Institut of Professionnal Studies - Cameroon": { lat: 4.1526470, lon: 9.2903530 },
        "Higher Institut of Professionnal Studies": { lat: 4.1585920, lon: 9.2908658 },
        "Holy Child Bilingual and Comprehensive College": { lat: 4.1546130, lon: 9.3001620 },
        "IBiNS Institut of Biodiversity": { lat: 4.1627153, lon: 9.2990250 },
        "Institut Of Language": { lat: 4.1563110, lon: 9.2843920 },
        "Institut of Language for Interational Intergration (ILANI)": { lat: 4.1545548, lon: 9.2900214 },
        "Integrety Nursery and Primary School": { lat: 4.1614317, lon: 9.2669465 },
        "Integrity School": { lat: 4.1613728, lon: 9.2667105 },
        "Intercomphensise High School": { lat: 4.1544460, lon: 9.2500480 },
        "International Complex Primary School": { lat: 4.1536360, lon: 9.2499760 },
        "JFS Polytechnic": { lat: 4.1571583, lon: 9.2996347 },
        "Jamadianle Bilingual Nursery": { lat: 4.1583730, lon: 9.2823660 },
        "Kaplan International": { lat: 4.1553460, lon: 9.2901857 },
        "Leading Edge Trainning Centre": { lat: 4.1572860, lon: 9.2898240 },
        "Learning Leader Nursery And Primary School": { lat: 4.1509810, lon: 9.2389110 },
        "Linguistic Center": { lat: 4.1481430, lon: 9.2397840 },
        "MEBINUPS Nursery Bilingual and Primary School": { lat: 4.1622774, lon: 9.3053499 },
        "MINFOPRA": { lat: 4.1522338, lon: 9.2372999 },
        "Macbidol High School": { lat: 4.1546495, lon: 9.2535870 },
        "Mount Carmel Ladies School": { lat: 4.1662784, lon: 9.3087082 },
        "Mountain Kids": { lat: 4.1312820, lon: 9.2212690 },
        "NCAQ Foundation": { lat: 4.1562363, lon: 9.3053543 },
        "Nursery School (4.12181, 9.24474)": { lat: 4.1218139, lon: 9.2447432 },
        "Nursery School (4.14069, 9.24190)": { lat: 4.1406890, lon: 9.2418970 },
        "Nursery School (4.14462, 9.24241)": { lat: 4.1446240, lon: 9.2424150 },
        "Nursery and Primary School (4.16789, 9.27860)": { lat: 4.1678850, lon: 9.2786002 },
        "Nursery and Primary School (4.17781, 9.28256)": { lat: 4.1778140, lon: 9.2825641 },
        "Nursery school": { lat: 4.1529757, lon: 9.2412923 },
        "Offer Senator Nursery School": { lat: 4.1405555, lon: 9.3113736 },
        "Oxford Nursery and Primary School": { lat: 4.1667889, lon: 9.3067884 },
        "Panafrican School": { lat: 4.1518561, lon: 9.2352145 },
        "GPSS Small Soppo": { lat: 4.1392569, lon: 9.2438484 },
        "Primary School (4.15024, 9.23586)": { lat: 4.1502367, lon: 9.2358569 },
        "Primary School (4.15209, 9.24685)": { lat: 4.1520873, lon: 9.2468518 },
        "Primary School (4.15430, 9.27912)": { lat: 4.1542950, lon: 9.2791210 },
        "Princess Diana Nursery and Primary School": { lat: 4.1484920, lon: 9.2253380 },
        "Princeway International Bilingual School": { lat: 4.1671222, lon: 9.2432712 },
        "Qidnaps Nursery And Primary School": { lat: 4.1497150, lon: 9.2385180 },
        "Redeemer's Bilingual International Nursery And Primary School": { lat: 4.1590548, lon: 9.2907369 },
        "Saint Jude Catholic School": { lat: 4.1398359, lon: 9.3084740 },
        "ST. Mary catholic school": { lat: 4.1148510, lon: 9.2409010 },
        "Saint Monica University": { lat: 4.1824700, lon: 9.3102580 },
        "Salvation Bilingual High School": { lat: 4.1561732, lon: 9.2795139 },
        "Saint Francis International School": { lat: 4.1719840, lon: 9.3045530 },
        "\"St, John Bosco Teacher Training School\"": { lat: 4.1597089, lon: 9.2422168 },
        "Saint Jude Foundation": { lat: 4.1535234, lon: 9.2900084 },
        "Saint Sylvester Bilingual Nursery Primary School": { lat: 4.1674053, lon: 9.3007802 },
        "\"St, Theresa Bilingual College\"": { lat: 4.1504596, lon: 9.2951174 },
        "Saint Theresa International School": { lat: 4.1537619, lon: 9.2894943 },
        "\"St, Veronique Bilingual Nursery and Primary school\"": { lat: 4.1426798, lon: 9.3085497 },
        "Summerset Bilingual College": { lat: 4.1579127, lon: 9.2825723 },
        "Sunday School Day Care Complex": { lat: 4.1650382, lon: 9.2425091 },
        "Teenage Mothers Institut": { lat: 4.1606986, lon: 9.2667984 },
        "ZINDATAL Primary School": { lat: 4.1522350, lon: 9.3040101 },
        "Zennith Evening High School (G.S.S.)": { lat: 4.1510631, lon: 9.3015833 },
        "GPSS Soppo": { lat: 4.1520764, lon: 9.2507256 },
        "Gps School": { lat: 4.1293920, lon: 9.2196476 },
        "Auto - école": { lat: 4.1578491, lon: 9.2840611 },
        "Auto ecole midiki": { lat: 4.1585052, lon: 9.2820809 },
        "Auto école djessa": { lat: 4.1516600, lon: 9.2552567 },
        "City of god bilingual nursery and primary school": { lat: 4.1557558, lon: 9.2610312 },
        "Community education center": { lat: 4.1569145, lon: 9.2601893 },
        "Affaire sociale": { lat: 4.1429474, lon: 9.2365730 },
        "Rhema skill acquisition center": { lat: 4.1513290, lon: 9.2612803 },
        "Presbyterian comprehensive secondary school": { lat: 4.1621953, lon: 9.2339565 },
        "Daint joan of arc": { lat: 4.1575281, lon: 9.2910758 },
        "École d'infirmière biaka": { lat: 4.1564405, lon: 9.2714477 },
        "Hibmat (4.15792, 9.27757)": { lat: 4.1579201, lon: 9.2775699 },
        "École maternelle d'application": { lat: 4.1510198, lon: 9.2358501 },
        "Nabesk": { lat: 4.1549975, lon: 9.2668558 },
        "Princess diana nursery school": { lat: 4.1395857, lon: 9.2276142 },
        "Kingston memorial bilingual school": { lat: 4.1424753, lon: 9.2313454 },
        "Gratia plena bilingual nursery primary School": { lat: 4.1508560, lon: 9.2314319 },
        "Lady Bird": { lat: 4.1517882, lon: 9.2417496 },
        "École maternelle de clerks quater": { lat: 4.1511182, lon: 9.2390782 },
        "Cammeroun Baptiste convention": { lat: 4.1396846, lon: 9.2438747 },
        "Garden of wisdom": { lat: 4.1434420, lon: 9.2495224 },
        "BAMBINO NURSERY SCHOOL": { lat: 4.1546714, lon: 9.2504252 },
        "Hotribis Nursery and Primary School": { lat: 4.1530864, lon: 9.2553431 },
        "Sarifonpis (4.15087, 9.25855)": { lat: 4.1508673, lon: 9.2585483 },
        "Sarifonpis (4.15400, 9.26065)": { lat: 4.1540000, lon: 9.2606512 },
        "Christ centred": { lat: 4.1570021, lon: 9.2694057 },
        "Gs bokoko bonduma": { lat: 4.1602746, lon: 9.2686826 },
        "Rhema Skill Acquisition Centre": { lat: 4.1578629, lon: 9.2678891 },
        "C.O.IC": { lat: 4.1544915, lon: 9.2560358 },
        "Buea Institute of Technology": { lat: 4.1601315, lon: 9.2912564 },
        "St. Joseph's College": { lat: 4.1113902, lon: 9.2284579 },
        "École Nationale Supérieure des Travaux Publics": { lat: 4.1500996, lon: 9.2423692 },
        "University Of Buea": { lat: 4.1488335, lon: 9.2888520 },
        "Youth Aglow / Betthel Atlanta School": { lat: 4.1511467, lon: 9.2391320 },
        "Saint Cornelius School": { lat: 4.1590456, lon: 9.2528809 },
        "Lycee de molyko": { lat: 4.1611950, lon: 9.2767454 },
        "Governement Teacher's Trainning Center": { lat: 4.1515928, lon: 9.2986585 },
        "Bokova High School": { lat: 4.1868431, lon: 9.2787101 },
        "Hibmat (4.15871, 9.28065)": { lat: 4.1587089, lon: 9.2806470 },
        "C.U.I.B": { lat: 4.1580318, lon: 9.2755183 },
        "Andankeng university (4.15527, 9.28923)": { lat: 4.1552652, lon: 9.2892292 },
        "Andankeng university (4.15420, 9.28990)": { lat: 4.1542041, lon: 9.2899039 },
        "Trust tech": { lat: 4.1536005, lon: 9.2924025 },
        "Faculty of Health and Medical Science": { lat: 4.1550455, lon: 9.2961871 },
        "RHIBMS": { lat: 4.1572343, lon: 9.2905919 },
        "CHITECHMA": { lat: 4.1569744, lon: 9.2870020 },
        "Catholic University Institute of Buea": { lat: 4.1584150, lon: 9.2782773 },
        "Biaka University Institute Buea (BUIB)": { lat: 4.1569614, lon: 9.2739009 },
        "SUP'PTIC Buea": { lat: 4.1495514, lon: 9.2460824 },
        // --- BANQUES, FINANCES ET SERVICES DE TRANSFERT D’ARGENT (38 lieux) ---
        "Express Union": { lat: 4.1416206, lon: 9.3078684 },
        "Unics PLC": { lat: 4.1553966, lon: 9.2897866 },
        "BICEC": { lat: 4.1544336, lon: 9.2910982 },
        "SGC": { lat: 4.1548908, lon: 9.2905210 },
        "Banque Atlantique": { lat: 4.1567334, lon: 9.2873012 },
        "Nfc bank": { lat: 4.1577815, lon: 9.2851906 },
        "Eco bank": { lat: 4.1556875, lon: 9.2895512 },
        "Bicec buea": { lat: 4.1550513, lon: 9.2320119 },
        "CCA bank": { lat: 4.1568733, lon: 9.2861470 },
        "Mtn vente de crédit": { lat: 4.1521538, lon: 9.2415111 },
        "Express Union Great soppo": { lat: 4.1539205, lon: 9.2525458 },
        "Express exchange (4.16375, 9.23856)": { lat: 4.1637468, lon: 9.2385635 },
        "Express Exchange": { lat: 4.1584707, lon: 9.2433573 },
        "Buea P &T co-operative credit union ltd (4.16309, 9.23377)": { lat: 4.1630902, lon: 9.2337694 },
        "Express exchange (4.16960, 9.24028)": { lat: 4.1695974, lon: 9.2402804 },
        "Micro finance (4.15790, 9.24330)": { lat: 4.1578965, lon: 9.2433004 },
        "Microfinance (4.16959, 9.24030)": { lat: 4.1695906, lon: 9.2402958 },
        "1st trust (4.15707, 9.23903)": { lat: 4.1570709, lon: 9.2390332 },
        "Mitaccul (4.15284, 9.29268)": { lat: 4.1528360, lon: 9.2926774 },
        "BUEA P&T COOPERATIVE CREDIT UNUON": { lat: 4.1549538, lon: 9.2898401 },
        "Coopérative credit union": { lat: 4.1563303, lon: 9.2879862 },
        "Express union (4.15310, 9.29324)": { lat: 4.1530974, lon: 9.2932420 },
        "Mitaccul (4.15384, 9.29119)": { lat: 4.1538418, lon: 9.2911934 },
        "Renaprov": { lat: 4.1568704, lon: 9.2861170 },
        "Christian development group": { lat: 4.1584744, lon: 9.2822426 },
        "Express union (4.15864, 9.28063)": { lat: 4.1586414, lon: 9.2806327 },
        "Credit union ltd": { lat: 4.1575996, lon: 9.2854853 },
        "Microfinance (4.15359, 9.25538)": { lat: 4.1535869, lon: 9.2553803 },
        "EXPRESS EXCHANGE (4.15262, 9.24164)": { lat: 4.1526199, lon: 9.2416402 },
        "1st trust (4.15415, 9.25828)": { lat: 4.1541538, lon: 9.2582838 },
        "Buea P &T co-operative credit union ltd (4.15724, 9.23205)": { lat: 4.1572394, lon: 9.2320524 },
        "Micro finance (4.15205, 9.24158)": { lat: 4.1520457, lon: 9.2415833 },
        "Microfinance (4.16374, 9.23858)": { lat: 4.1637399, lon: 9.2385787 },
        "ntarinkon cooperative crédit union": { lat: 4.1501590, lon: 9.2983976 },
        "Express union (4.14969, 9.30069)": { lat: 4.1496854, lon: 9.3006882 },
        "Muffa cameroun": { lat: 4.1506310, lon: 9.2975072 },
        "EXPRESS EXCHANGE (4.14989, 9.30076)": { lat: 4.1498914, lon: 9.3007585 },
        "Bomakak cooperative": { lat: 4.1519456, lon: 9.2998186 },
        // --- MONUMENTS, PATRIMOINE ET SITES HISTORIQUES (1 lieux) ---
        "BEBETA MEMORIAL COMMUNITY CLINIC BOKOAI": { lat: 4.1690371, lon: 9.2786454 },
        // --- ENTREPRISES, BUREAUX ET TÉLÉCOMMUNICATIONS (17 lieux) ---
        "PANUS Software Company": { lat: 4.1526885, lon: 9.2905398 },
        "7Tech": { lat: 4.1521392, lon: 9.2417362 },
        "Camtel (4.15402, 9.25830)": { lat: 4.1540249, lon: 9.2582981 },
        "Express exchange Buea iv branch": { lat: 4.1637118, lon: 9.2387459 },
        "Eneo": { lat: 4.1529377, lon: 9.2424493 },
        "Hysacam": { lat: 4.1479092, lon: 9.2414914 },
        "Camwater": { lat: 4.1533707, lon: 9.2454089 },
        "Pmuc": { lat: 4.1537876, lon: 9.2559516 },
        "Zanu assurrances": { lat: 4.1540518, lon: 9.2571860 },
        "Kenmarts graphic design & printing services": { lat: 4.1539601, lon: 9.2543194 },
        "DHL express": { lat: 4.1578699, lon: 9.2841594 },
        "Emmanuel entreprise": { lat: 4.1564395, lon: 9.2869769 },
        "ORANGE": { lat: 4.1531689, lon: 9.2931663 },
        "MTN": { lat: 4.1533115, lon: 9.2915166 },
        "Multiline uk-cameroon": { lat: 4.1521133, lon: 9.2998154 },
        "BTP": { lat: 4.1504648, lon: 9.2607160 },
        "Camtel (4.15701, 9.28664)": { lat: 4.1570059, lon: 9.2866406 },
        // --- LIEUX DE CULTE ET ÉTABLISSEMENTS RELIGIEUX (41 lieux) ---
        "Cameroon Native Baptist Church": { lat: 4.1678558, lon: 9.3029322 },
        "Full Gospel Church": { lat: 4.1729244, lon: 9.3054672 },
        "Full Gospel Mission": { lat: 4.1403455, lon: 9.3070080 },
        "Perfect Light Church": { lat: 4.1422868, lon: 9.3071738 },
        "Presbyterian Church Health Service Dispensary": { lat: 4.1600700, lon: 9.2326857 },
        "Adventist": { lat: 4.1541293, lon: 9.2469340 },
        "AGCOM": { lat: 4.1443840, lon: 9.2342611 },
        "Buea town mosque": { lat: 4.1595268, lon: 9.2382695 },
        "Kingdom hall of jehovah": { lat: 4.1578431, lon: 9.2904628 },
        "Presbyterian Church": { lat: 4.1562561, lon: 9.2866500 },
        "World wide mission (4.15867, 9.28166)": { lat: 4.1586735, lon: 9.2816628 },
        "Église baptiste (ndongo buea)": { lat: 4.1552846, lon: 9.2781399 },
        "Full gospel bokoaï": { lat: 4.1692964, lon: 9.2705941 },
        "CHRIST GOSPEL MISSION": { lat: 4.1633720, lon: 9.2661098 },
        "City of God's delight assembly": { lat: 4.1614171, lon: 9.2667850 },
        "Gethsemane baptist church": { lat: 4.1581128, lon: 9.2683224 },
        "Christian missionary fellowship": { lat: 4.1573026, lon: 9.2671474 },
        "Pcc": { lat: 4.1609712, lon: 9.2336543 },
        "The apostolic church cameroon": { lat: 4.1548530, lon: 9.2595920 },
        "\"REVIVAL CHAPEL INT\"\"L\"": { lat: 4.1538400, lon: 9.2519960 },
        "Pcc _ cbc": { lat: 4.1537881, lon: 9.2491687 },
        "Presbyterian church Great soppo": { lat: 4.1549428, lon: 9.2495810 },
        "EEC paroisse de buea": { lat: 4.1538176, lon: 9.2451331 },
        "PRESBYTERIAN CHURCH IN CAMEROON": { lat: 4.1543665, lon: 9.2466026 },
        "Eglise adventiste": { lat: 4.1541066, lon: 9.2469411 },
        "Témoin de jehovah": { lat: 4.1483885, lon: 9.2438043 },
        "Kingdom hall of Jéhovah's Witness": { lat: 4.1488893, lon: 9.2434286 },
        "PCC": { lat: 4.1442248, lon: 9.2447054 },
        "Full gospel mission": { lat: 4.1457268, lon: 9.2384348 },
        "The appostolique church": { lat: 4.1359739, lon: 9.2454357 },
        "World wide mission (4.14045, 9.24196)": { lat: 4.1404481, lon: 9.2419582 },
        "The chosen generation chapel": { lat: 4.1400820, lon: 9.2278217 },
        "The redeemed christian church of god": { lat: 4.1404063, lon: 9.2276110 },
        "Bokwaongo parish buea": { lat: 4.1373573, lon: 9.2271990 },
        "Apostolic church bokwango": { lat: 4.1377297, lon: 9.2272761 },
        "Bender baptist Church bokwaongo": { lat: 4.1343112, lon: 9.2237235 },
        "Presbyterian church in cameroon": { lat: 4.1343623, lon: 9.2206008 },
        "Kingdom Hall of Jehovah's Witnesses": { lat: 4.1683819, lon: 9.3005250 },
        "Baptist Church": { lat: 4.1527410, lon: 9.2489961 },
        "St. Charles Lwanga Parish": { lat: 4.1587636, lon: 9.2787763 },
        "Presbyterian Church Bomaka": { lat: 4.1507561, lon: 9.3024655 },
        // --- HÔTELS, HÉBERGEMENTS ET RÉSIDENCES (32 lieux) ---
        "Hotel Mermoz": { lat: 4.1462360, lon: 9.2408645 },
        "Lady L Hotel": { lat: 4.1545317, lon: 9.2871069 },
        "Executive Hotel": { lat: 4.1276031, lon: 9.2599881 },
        "Synode Office": { lat: 4.1604473, lon: 9.2324127 },
        "Mariton Hotel": { lat: 4.1482732, lon: 9.2432168 },
        "Paramount": { lat: 4.1573939, lon: 9.2859349 },
        "Mbahs": { lat: 4.1710116, lon: 9.2746673 },
        "Nchos": { lat: 4.1671888, lon: 9.2724678 },
        "Nhà công vụ SWT": { lat: 4.1575005, lon: 9.2704126 },
        "Capitol Hotel Residence": { lat: 4.1511855, lon: 9.2423476 },
        "White House Cité": { lat: 4.1535842, lon: 9.2832595 },
        "Willy motel": { lat: 4.1564092, lon: 9.2870624 },
        "Hotel BA7": { lat: 4.1589653, lon: 9.2923719 },
        "Silicon hotel": { lat: 4.1517075, lon: 9.2999116 },
        "ETA palace": { lat: 4.1528909, lon: 9.2938202 },
        "El palacio": { lat: 4.1530597, lon: 9.2934284 },
        "The pavilion": { lat: 4.1545729, lon: 9.2574047 },
        "Hôtel venmark": { lat: 4.1431138, lon: 9.2444531 },
        "Hotel Mermoz hall": { lat: 4.1488269, lon: 9.2390573 },
        "Mandy guest house": { lat: 4.1516467, lon: 9.2294788 },
        "Parlementeria flat hotel buea": { lat: 4.1526194, lon: 9.2278480 },
        "Toilcam": { lat: 4.1541821, lon: 9.2414124 },
        "\"Panus Software Ltd, Head Office\"": { lat: 4.1581350, lon: 9.2895050 },
        "ebude hostel": { lat: 4.1500810, lon: 9.2578264 },
        "Presbyterian Mission Guest House": { lat: 4.1613304, lon: 9.2330484 },
        "Blue Empire Hotel": { lat: 4.1636475, lon: 9.2798562 },
        "Deluxe Mansion": { lat: 4.1658162, lon: 9.2809681 },
        "MelCaLes GUEST HOUSE": { lat: 4.1400544, lon: 9.2274304 },
        "Fakoship Plaza": { lat: 4.1544071, lon: 9.2322822 },
        "A1 Complex": { lat: 4.1530855, lon: 9.2853598 },
        "Mountain hotel": { lat: 4.1506849, lon: 9.2291309 },
        "Chariot Hotel": { lat: 4.1591121, lon: 9.2970370 },
        // --- POSTES ET SERVICES DE COMMUNICATION (2 lieux) ---
        "Campost": { lat: 4.1567215, lon: 9.2873805 },
        "Campost Buea": { lat: 4.1511656, lon: 9.2379744 },
        // --- SANTÉ, HÔPITAUX, CLINIQUES, PHARMACIES ET SERVICES MÉDICO-SOCIAUX (48 lieux) ---
        "Maternity": { lat: 4.1417272, lon: 9.3028147 },
        "Amazing Pharmacy": { lat: 4.1562157, lon: 9.2881471 },
        "Manyemen Hospital": { lat: 4.1576696, lon: 9.2400113 },
        "Doctor Danbaba": { lat: 4.1540438, lon: 9.3018335 },
        "Good Sheperd Clinic": { lat: 4.1542410, lon: 9.2943620 },
        "Grosmelf Lab": { lat: 4.1548001, lon: 9.2896447 },
        "Health Centre": { lat: 4.1570421, lon: 9.2846496 },
        "Health District": { lat: 4.1631179, lon: 9.2374763 },
        "Kahwa Sumbele Medical Center": { lat: 4.1554530, lon: 9.3005370 },
        "Pharmacy Enamen": { lat: 4.1593564, lon: 9.2825108 },
        "Restoration Health Centre": { lat: 4.1524285, lon: 9.2914466 },
        "Royal Pharmacy": { lat: 4.1535901, lon: 9.2526120 },
        "Salvation Pharmacy": { lat: 4.1544231, lon: 9.2603165 },
        "Seven Day Health Center": { lat: 4.1540682, lon: 9.2594057 },
        "Winner's Pharmacy": { lat: 4.1539871, lon: 9.2574073 },
        "Revival power foundation clinic": { lat: 4.1592459, lon: 9.2677456 },
        "Morgue de buea": { lat: 4.1488037, lon: 9.2380502 },
        "Centre de dialyse": { lat: 4.1486962, lon: 9.2376331 },
        "7th Days Adventist": { lat: 4.1456641, lon: 9.2482352 },
        "Garnison millitaire": { lat: 4.1539545, lon: 9.2473997 },
        "Enamen pharmacie": { lat: 4.1589210, lon: 9.2825413 },
        "Dr Chuwaga clinique": { lat: 4.1480206, lon: 9.2425223 },
        "St albert": { lat: 4.1529177, lon: 9.2997009 },
        "Health for all foundation": { lat: 4.1533478, lon: 9.2919495 },
        "Mere thetesa": { lat: 4.1564546, lon: 9.2650051 },
        "Hope outreach": { lat: 4.1538575, lon: 9.2605455 },
        "Mount mary hospital": { lat: 4.1575360, lon: 9.2403567 },
        "Integrated Health Centre": { lat: 4.1541704, lon: 9.2333573 },
        "Fako heart center": { lat: 4.1483858, lon: 9.2302899 },
        "Buea health district and cross health center": { lat: 4.1345045, lon: 9.2212974 },
        "Buea Regional Hospital": { lat: 4.1481972, lon: 9.2365336 },
        "Health center": { lat: 4.1140226, lon: 9.2458663 },
        "Mountain Pharmacy": { lat: 4.1537017, lon: 9.2430409 },
        "Police Medical Center": { lat: 4.1522919, lon: 9.2445482 },
        "Medicare": { lat: 4.1539258, lon: 9.2542208 },
        "Medicare health Center": { lat: 4.1538722, lon: 9.2540858 },
        "Integrated health Center": { lat: 4.1544514, lon: 9.2518763 },
        "Military Hospital": { lat: 4.1540535, lon: 9.2473669 },
        "Saint Lukes Medical Centre": { lat: 4.1657304, lon: 9.2734078 },
        "Sainte Veronica Medical Centre": { lat: 4.1567824, lon: 9.2740749 },
        "Integrated Health Center": { lat: 4.1407643, lon: 9.3055243 },
        "Heart Land": { lat: 4.1588266, lon: 9.2835592 },
        "Saint John Heal Centre": { lat: 4.1561948, lon: 9.2840558 },
        "Compationate Health Center": { lat: 4.1738152, lon: 9.3031822 },
        "Dr FRU health Center": { lat: 4.1654827, lon: 9.3018473 },
        "Integrated Health Centre Molyko": { lat: 4.1605754, lon: 9.2852711 },
        "KEBAH Health Center": { lat: 4.1766511, lon: 9.3021905 },
        "Molyko Hospital (INCOREHCC)": { lat: 4.1633243, lon: 9.2886508 },
        // --- ROUTES, CARREFOURS, PONTS ET INFRASTRUCTURES ROUTIÈRES (34 lieux) ---
        "Carrefour Check Point": { lat: 4.1588794, lon: 9.2808455 },
        "Paramount (4.15761, 9.28503)": { lat: 4.1576053, lon: 9.2850298 },
        "Paramount (4.15767, 9.28506)": { lat: 4.1576669, lon: 9.2850566 },
        "Kumba-Buea (4.21463, 9.34508)": { lat: 4.2146299, lon: 9.3450766 },
        "Malingo Street (4.15892, 9.29309)": { lat: 4.1589209, lon: 9.2930928 },
        "Mayor Ekema Street (4.15942, 9.28194)": { lat: 4.1594245, lon: 9.2819392 },
        "Bokova Road (4.17315, 9.28010)": { lat: 4.1731544, lon: 9.2801005 },
        "Malingo Street (4.15436, 9.28616)": { lat: 4.1543551, lon: 9.2861629 },
        "Tea Road (4.09449, 9.22737)": { lat: 4.0944919, lon: 9.2273694 },
        "Borstal Street": { lat: 4.1432359, lon: 9.2339458 },
        "Mayor Ekema Street (4.16084, 9.28864)": { lat: 4.1608395, lon: 9.2886425 },
        "Carrefour Police": { lat: 4.1562058, lon: 9.2317498 },
        "Bokwango Road": { lat: 4.1454272, lon: 9.2277230 },
        "Bulu Blind Street": { lat: 4.1399704, lon: 9.2877613 },
        "Molyko Avenue (D61) (4.15451, 9.29034)": { lat: 4.1545129, lon: 9.2903436 },
        "Babuti Street": { lat: 4.1629475, lon: 9.2402135 },
        "Tea Road (Long Street)": { lat: 4.1462594, lon: 9.2404968 },
        "Tole Malingo Road (4.13536, 9.25755)": { lat: 4.1353639, lon: 9.2575519 },
        "Bokova Road (4.19699, 9.27601)": { lat: 4.1969939, lon: 9.2760142 },
        "National Rd. D-61 (4.15574, 9.25314)": { lat: 4.1557442, lon: 9.2531447 },
        "Bukwai Road": { lat: 4.1657104, lon: 9.2661956 },
        "Kumba-Buea (4.15736, 9.29897)": { lat: 4.1573591, lon: 9.2989694 },
        "GCE Board Avenue": { lat: 4.1590881, lon: 9.2776557 },
        "Tea Road(Long Street)": { lat: 4.1357434, lon: 9.2444742 },
        "Tea Road (4.14101, 9.24293)": { lat: 4.1410062, lon: 9.2429326 },
        "Great Soppo-Bukwae Road": { lat: 4.1620622, lon: 9.2502454 },
        "Molyko Avenue (D61) (4.15463, 9.29034)": { lat: 4.1546292, lon: 9.2903380 },
        "GCE Board Avenue [D61]": { lat: 4.1591660, lon: 9.2776483 },
        "National Rd. D-61 (4.15583, 9.25318)": { lat: 4.1558314, lon: 9.2531752 },
        "Kumba-Buea (4.15055, 9.29990)": { lat: 4.1505450, lon: 9.2999049 },
        "Kumba-Buea (4.15055, 9.29999)": { lat: 4.1505535, lon: 9.2999946 },
        "Tole Malingo Road (4.14264, 9.27490)": { lat: 4.1426425, lon: 9.2748960 },
        "Tole Malingo Road (4.14236, 9.27433)": { lat: 4.1423596, lon: 9.2743265 },
        "Tole Malingo Road (4.14098, 9.27175)": { lat: 4.1409791, lon: 9.2717515 },
        // --- COURS D’EAU ET INFRASTRUCTURES HYDRAULIQUES (6 lieux) ---
        "CDE": { lat: 4.1534471, lon: 9.2461481 },
        "Stream": { lat: 4.1484954, lon: 9.2429504 },
        "Mile 18 Stream (4.16633, 9.29466)": { lat: 4.1663341, lon: 9.2946592 },
        "NDONGO STREAM": { lat: 4.1531163, lon: 9.2817894 },
        "Mile 18 Stream (4.15991, 9.30648)": { lat: 4.1599070, lon: 9.3064841 },
        "Mile 18 Stream (4.16400, 9.29893)": { lat: 4.1639983, lon: 9.2989318 },
        // --- SÉCURITÉ, POLICE, SECOURS ET DÉFENSE CIVILE (9 lieux) ---
        "police station": { lat: 4.1557997, lon: 9.2881851 },
        "Police": { lat: 4.1672710, lon: 9.2437648 },
        "Commissariat central buea": { lat: 4.1570369, lon: 9.2309276 },
        "Commissariat du 1er arrondissemnt buea town": { lat: 4.1662274, lon: 9.2431216 },
        "Compagnie de gendarmerie": { lat: 4.1480166, lon: 9.2376271 },
        "Legion de gendarmerie": { lat: 4.1537900, lon: 9.2388401 },
        "Brigade de buea": { lat: 4.1541872, lon: 9.2471932 },
        "Police Camp": { lat: 4.1499569, lon: 9.2403220 },
        "Gandarmerie": { lat: 4.1600044, lon: 9.2932648 },
        // --- AUTRES SERVICES ET ÉQUIPEMENTS DE PROXIMITÉ (8 lieux) ---
        "TOTAL Buéa": { lat: 4.1521084, lon: 9.2942288 },
        "Bocom": { lat: 4.1458258, lon: 9.3033220 },
        "MRS": { lat: 4.1531671, lon: 9.2420744 },
        "Oilshen": { lat: 4.1559009, lon: 9.2635160 },
        "Tradex": { lat: 4.1590125, lon: 9.2758219 },
        "Blessing": { lat: 4.1577916, lon: 9.2986925 },
        "Capogco Plc": { lat: 4.1093532, lon: 9.3091248 },
        "CRTV": { lat: 4.1438816, lon: 9.2289052 },
    }
};
